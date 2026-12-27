import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdtemp, readFile, rm, writeFile, mkdir} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import {pathToFileURL} from 'node:url';

const executable=process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const profile=await mkdtemp(join(tmpdir(),'rpn-kit-browser-'));
const screenshots=process.env.SCREENSHOT_DIRECTORY;
const browser=spawn(executable,['--headless=new','--disable-gpu','--disable-background-networking','--disable-default-apps','--disable-extensions','--disable-sync','--no-first-run','--no-default-browser-check','--remote-debugging-address=127.0.0.1','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{stdio:'ignore'});
let socket;
const sleep=milliseconds=>new Promise(resolve=>setTimeout(resolve,milliseconds));

async function waitUntil(operation) {
  for (let attempt=0;attempt<40;attempt++) {
    try {
      const result=await operation();
      if (result) return result;
    } catch {}
    await sleep(100);
  }
  throw new Error('Browser did not reach the expected state');
}

try {
  const port=await waitUntil(async()=>Number((await readFile(join(profile,'DevToolsActivePort'),'utf8')).split('\n')[0]));
  const target=await waitUntil(async()=>(await (await fetch('http://127.0.0.1:'+port+'/json/list')).json()).find(item=>item.type==='page'));
  const address=new URL(target.webSocketDebuggerUrl);
  assert.equal(address.hostname,'127.0.0.1');
  socket=new WebSocket(address);
  await new Promise((resolve,reject)=>{socket.addEventListener('open',resolve,{once:true});socket.addEventListener('error',reject,{once:true});});
  let messageId=0;
  const requests=new Map();
  socket.addEventListener('message',event=>{
    const response=JSON.parse(event.data);
    const pending=requests.get(response.id);
    if (!pending) return;
    requests.delete(response.id);
    if (response.error) pending.reject(new Error(JSON.stringify(response.error)));
    else pending.resolve(response.result);
  });
  function command(method,params={}) {
    const id=++messageId;
    return new Promise((resolve,reject)=>{
      const timeout=setTimeout(()=>{requests.delete(id);reject(new Error('DevTools request timed out: '+method));},5000);
      requests.set(id,{resolve:value=>{clearTimeout(timeout);resolve(value);},reject:error=>{clearTimeout(timeout);reject(error);}});
      socket.send(JSON.stringify({id,method,params}));
    });
  }
  async function evaluate(expression) {
    const response=await command('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});
    if (response.exceptionDetails) throw new Error(JSON.stringify(response.exceptionDetails));
    return response.result.value;
  }
  async function screen(name) {
    if (!screenshots) return;
    await mkdir(screenshots,{recursive:true});
    const capture=await command('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});
    await writeFile(join(screenshots,name+'.png'),Buffer.from(capture.data,'base64'));
  }
  async function navigate(route,width,height) {
    await command('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<600,screenWidth:width,screenHeight:height});
    const url=pathToFileURL(resolve('docs',route,'index.html')).href;
    await command('Page.navigate',{url});
    await waitUntil(()=>evaluate('document.readyState==="complete" && location.href==='+JSON.stringify(url)));
    assert.equal(await evaluate('document.querySelectorAll("h1").length'),1,route);
    assert.ok(await evaluate('document.documentElement.scrollWidth<=document.documentElement.clientWidth+1'),route+' overflows viewport');
  }
  await command('Page.enable');
  await command('Runtime.enable');
  await navigate('',1440,1000);
  await screen('home-desktop');
  await navigate('',390,844);
  await screen('home-mobile');
  const models=[
    ['hp-12c',['8','ENTER','3','+']],
    ['hp-12c-platinum',['8','ENTER','3','+']],
    ['hp-15c',['8','ENTER','3','+']],
    ['ba-ii-plus',['8','+','3','=']],
    ['scientific-991',['8','+','3','=']]
  ];
  for (const [slug,keys] of models) {
    await navigate('calculadoras/'+slug,390,844);
    await waitUntil(()=>evaluate('document.querySelectorAll(".calculator-key").length>15'));
    const expression='(() => {const keys='+JSON.stringify(keys)+'; for(const label of keys){const button=[...document.querySelectorAll(".calculator-key")].find(x=>x.querySelector(".calculator-key-label").textContent===label);if(!button)throw new Error("Missing "+label);button.click();}return document.querySelector(".calculator-value").textContent;})()';
    const value=await evaluate(expression);
    assert.equal(Number(value.replaceAll(',','').trim()),11,slug);
    console.log('browser calculation passed:',slug,value);
    if (slug==='scientific-991') await screen('scientific-mobile');
  }
  await navigate('calculadoras/hp-12c',1440,1000);
  await waitUntil(()=>evaluate('document.querySelectorAll(".calculator-key").length>15'));
  await screen('calculator-desktop');
  await navigate('privacy-policy',390,844);
  assert.ok(await evaluate('document.body.textContent.includes("não coleta dados pessoais")'));
  await screen('privacy-mobile');
  console.log('Browser checks passed: desktop/mobile, all five calculators and privacy policy.');
} finally {
  if (socket) socket.close();
  browser.kill('SIGTERM');
  await new Promise(resolve=>{if(browser.exitCode!==null) resolve();else browser.once('exit',resolve);});
  await rm(profile,{recursive:true,force:true});
}
