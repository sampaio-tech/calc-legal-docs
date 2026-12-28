import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdtemp, readFile, rm, writeFile, mkdir} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {extname, join, resolve} from 'node:path';
import {createServer} from 'node:http';


const types={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.png':'image/png','.webp':'image/webp'};
let legacyPage=true;
const legacyRoute='/calc-legal-docs/en/calculators/hp-12c/';
const legacyRequests=[];
const server=createServer(async(request,response)=>{
  const path=new URL(request.url,'http://localhost').pathname;
  if (path===legacyRoute && legacyPage) {
    response.writeHead(200,{'content-type':'text/html','cache-control':'no-cache'}).end(
      '<h1>Cached version</h1><link rel="stylesheet" href="../../../assets/site.css"><script src="../../../assets/calculator/preview.js"></script>'
    );
    return;
  }
  if (request.url===path && (path.endsWith('/site.css') || path.endsWith('/preview.js'))) {
    legacyRequests.push(path);
    response.writeHead(200,{'content-type':types[extname(path)],'cache-control':'max-age=3600'}).end(
      path.endsWith('/site.css') ? '.calculator-key-face{display:none}' : 'window.legacyPreview=true'
    );
    return;
  }
  const file=resolve('docs',path.slice('/calc-legal-docs/'.length)+(path.endsWith('/')?'index.html':''));
  if (!path.startsWith('/calc-legal-docs/') || !file.startsWith(resolve('docs')+'/')) return response.writeHead(404).end();
  try {
    const content=await readFile(file);
    response.writeHead(200,{'content-type':types[extname(file)] || 'application/octet-stream'}).end(content);
  } catch {
    response.writeHead(404).end();
  }
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const pageUrl=route=>new URL(route.replace(/\/?$/,'/').replace(/^\//,''),'http://127.0.0.1:'+server.address().port+'/calc-legal-docs/').href;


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
    await evaluate(`Promise.all([...document.images].filter(image=>image.getBoundingClientRect().top<innerHeight).map(image=>image.decode())).then(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve(true)))))`);
    await mkdir(screenshots,{recursive:true});
    const capture=await command('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});
    await writeFile(join(screenshots,name+'.png'),Buffer.from(capture.data,'base64'));
  }
  async function navigate(route,width,height) {
    await command('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<600,screenWidth:width,screenHeight:height});
    const url=pageUrl(route);
    await command('Page.navigate',{url});
    await waitUntil(()=>evaluate('document.readyState==="complete" && location.href==='+JSON.stringify(url)));
    assert.equal(await evaluate('document.querySelectorAll("h1").length'),1,route);
    assert.ok(await evaluate('document.documentElement.scrollWidth<=document.documentElement.clientWidth+1'),route+' overflows viewport');
  }
  await command('Page.enable');
  await command('Runtime.enable');
  await navigate('en/calculators/hp-12c',1440,1000);
  assert.equal(await evaluate('window.legacyPreview'),true);
  assert.equal(legacyRequests.length,2);
  legacyPage=false;
  await command('Page.reload',{ignoreCache:false});
  await waitUntil(()=>evaluate('document.readyState==="complete" && !!document.querySelector(".calculator-key-face")'));
  assert.ok(await evaluate('!window.legacyPreview && document.querySelector(".calculator-reset svg").clientWidth===19'));
  assert.equal(legacyRequests.length,2);
  await screen('hp-12c-english');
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
    await evaluate('document.querySelector(".calculator-shell").scrollIntoView({block:"center"})');
    await screen(slug+'-mobile');
    if (slug==='scientific-991') {
      const profiles=await evaluate(`(() => {
        const select=document.querySelector('.calculator-profile');
        return [...select.options].map(option=>{
          select.value=option.value;
          select.dispatchEvent(new Event('change'));
          const groups=['.scientific-functions','.scientific-numbers'].map(name=>document.querySelector(name));
          const columns=groups.map(group=>getComputedStyle(group).gridTemplateColumns.split(' ').length);
          const count=groups.map(group=>group.childElementCount);
          const result=Number(${expression});
          return {profile:select.value,columns,count,result};
        });
      })()`);
      assert.equal(new Set(profiles.map(item=>item.profile)).size,58);
      for(const item of profiles){
        assert.deepEqual(item.columns,[6,5],item.profile);
        assert.deepEqual(item.count,[28,20],item.profile);
        assert.equal(item.result,11,item.profile);
      }
      console.log('58 scientific profiles verified');
    }
    await evaluate('document.querySelector(".calculator-reset").click();document.querySelector(".calculator-preview").focus()');
    await command('Input.dispatchKeyEvent',{type:'keyDown',key:'7',code:'Digit7',windowsVirtualKeyCode:55});
    await command('Input.dispatchKeyEvent',{type:'keyUp',key:'7',code:'Digit7',windowsVirtualKeyCode:55});
    if (slug==="scientific-991") await command("Input.dispatchKeyEvent",{type:"keyDown",key:"Enter",code:"Enter",windowsVirtualKeyCode:13});
    assert.equal(Number(await evaluate('document.querySelector(".calculator-value").textContent')),7,slug);
    const faces=await evaluate('[...document.querySelectorAll(".calculator-key")].map(key=>key.dataset.face).sort()');
    await command('Emulation.setDeviceMetricsOverride',{width:1440,height:1000,deviceScaleFactor:1,mobile:false});
    await waitUntil(()=>evaluate('document.querySelector(".calculator-key-grid").clientWidth>556'));
    await evaluate('document.activeElement.blur();window.scrollTo(0,0)');
    await screen(slug+'-wide');
    assert.deepEqual(await evaluate('[...document.querySelectorAll(".calculator-key")].map(key=>key.dataset.face).sort()'),faces,slug);
    assert.equal(Number(await evaluate('document.querySelector(".calculator-value").textContent')),7,slug);
    await evaluate('document.querySelector(".calculator-reset").click()');
    assert.equal(Number(await evaluate(expression)),11,slug);
    for (const [width,height] of [[320,680],[667,375],[834,1112]]) {
      await command('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:true});
      await evaluate('new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve(true))))');
      assert.deepEqual(await evaluate('[...document.querySelectorAll(".calculator-key")].filter(key=>key.scrollWidth>key.clientWidth+2 || key.clientHeight<44).map(key=>key.dataset.face)'),[],slug+' '+width);
      assert.deepEqual(await evaluate('[...document.querySelectorAll(".calculator-key")].map(key=>key.dataset.face).sort()'),faces,slug);
    }
  }
  await navigate('calculadoras/hp-12c',1440,1000);
  await waitUntil(()=>evaluate('document.querySelectorAll(".calculator-key").length>15'));
  await screen('calculator-desktop');
  await navigate('privacy-policy',390,844);
  assert.ok(await evaluate('document.body.textContent.includes("não coleta dados pessoais")'));
  await screen('privacy-mobile');
  await navigate('',834,1112);
  await screen('home-tablet');
  await navigate('guias/como-usar-calculadora-rpn',1440,1000);
  await screen('guide-desktop');
  await navigate('guias',834,1112);
  await screen('guides-tablet');
  await navigate('guias',390,844);
  await screen('guides-mobile');
  await navigate('guias',1440,1250);
  await screen('guides-desktop');
  for (const width of [390,1440]){
    await navigate('guias/juros-compostos-calculadora',width,900);
    assert.ok(await evaluate('document.querySelectorAll("article kbd").length>=7 && !!document.querySelector("article code")'));
    await evaluate('document.querySelector("article kbd").scrollIntoView({block:"center"})');
    await screen('article-'+width);
  }
  await navigate('calculadoras',390,844);
  await screen('models-mobile');
  await navigate('guias/tabela-price-sac',390,844);
  await screen('article-mobile');
  await navigate('baixar',390,844);
  await screen('download-mobile');
  await navigate('calculadoras/hp-12c',834,1112);
  await screen('calculator-tablet');

  async function tap(selector) {
    const point=await evaluate(`(() => {
      const target=document.querySelector(${JSON.stringify(selector)});
      target.scrollIntoView({block:'center'});
      const bounds=target.getBoundingClientRect();
      return {x:bounds.x+bounds.width/2,y:bounds.y+bounds.height/2};
    })()`);
    await command('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[point]});
    await command('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
    await sleep(100);
  }
  await navigate('',1440,1000);
  await command('Input.dispatchKeyEvent',{type:'keyDown',key:'Tab',code:'Tab',windowsVirtualKeyCode:9});
  await command('Input.dispatchKeyEvent',{type:'keyUp',key:'Tab',code:'Tab',windowsVirtualKeyCode:9});
  assert.ok(await evaluate('document.activeElement.matches(".skip-link:focus-visible") && getComputedStyle(document.activeElement).outlineStyle!=="none"'));
  await command('Emulation.setTouchEmulationEnabled',{enabled:true});
  await navigate('guias/como-usar-calculadora-rpn',390,844);
  await tap('.compact-contents summary');
  await tap('.compact-contents a');
  await waitUntil(()=>evaluate('location.hash==="#section-1" && document.querySelector("#section-1").getBoundingClientRect().top<100'));
  await navigate('',390,844);
  await tap('.compact-nav summary');
  assert.ok(await evaluate('document.querySelector(".compact-nav").open'));
  await tap('.compact-nav nav a');
  await waitUntil(()=>evaluate('!!document.querySelector(".list-page .model-card")'));
  await tap('.model-card');
  await waitUntil(()=>evaluate('!!document.querySelector(".calculator-key")'));
  await tap('.calculator-key[data-command="zero"]');
  await tap('.calculator-key[data-command="one"]');
  assert.equal(Number(await evaluate('document.querySelector(".calculator-value").textContent')),1);
  await tap('.nav-language');
  await waitUntil(()=>evaluate('document.documentElement.lang==="en" && !!document.querySelector(".calculator-key")'));
  await command('Emulation.setTouchEmulationEnabled',{enabled:false});
  function textContrastFailures() {
    function luminance(values) {
      const channels=values.slice(0,3).map(value=>value/255).map(value=>value<=0.04045?value/12.92:((value+0.055)/1.055)**2.4);
      return channels[0]*0.2126+channels[1]*0.7152+channels[2]*0.0722;
    }
    const colors=value=>value.match(/[0-9.]+/g).map(Number);
    function contrast(element) {
      const foreground=luminance(colors(getComputedStyle(element).color));
      let surface=element;
      while (surface && getComputedStyle(surface).backgroundColor==='rgba(0, 0, 0, 0)') surface=surface.parentElement;
      const background=surface?luminance(colors(getComputedStyle(surface).backgroundColor)):1;
      return (Math.max(foreground,background)+0.05)/(Math.min(foreground,background)+0.05);
    }
    return [...document.querySelectorAll('body *')].filter(element=>
      element.getClientRects().length && [...element.childNodes].some(node=>node.nodeType===Node.TEXT_NODE && node.textContent.trim())
      && contrast(element)<4.5
    ).map(element=>element.className+' '+element.textContent.slice(0,15));
  }
  const routes=[...(await readFile('docs/sitemap.xml','utf8')).matchAll(/<loc>(.*?)<\/loc>/g)].map(match=>new URL(match[1]).pathname.replace(/^\/calc-legal-docs\//,'').replace(/^\//,''));
  assert.equal(routes.length,60);
  for(const width of [390,834,1440]){
    let displays=0;
    for(const route of routes){
      await navigate(route,width,950);
      if (route==='' || route==='en/') {
        const lineup=await evaluate(`[...document.querySelectorAll('.hero-art img')].map(image=>{
          const bounds=image.getBoundingClientRect();
          const visible=image.complete && image.naturalWidth && bounds.left>=0 && bounds.right<=innerWidth &&
            document.elementFromPoint(bounds.x+bounds.width/2,bounds.y+bounds.height/2)===image;
          return visible ? image.alt : null;
        })`);
        assert.deepEqual(lineup,['HP 15C','HP 12C','HP 12C Platinum','Scientific 991','BA II Plus'],route+' at '+width);
      }
      assert.ok(await evaluate(`document.querySelector("header nav a") && document.querySelector("footer a") && [...document.querySelectorAll("link[rel=stylesheet],link[rel=icon],script[src],img")].every(node=>new URL(node.src||node.href).searchParams.has("v"))`),route);
      if(await evaluate('!!document.querySelector(".calculator-mount")')){
        const geometry=await evaluate(`(() => {
          const reset=document.querySelector('.calculator-reset');
          const icon=reset.querySelector('svg');
          const colors=['f','g'].map(label=>document.querySelector('[data-face="'+label+'"] .calculator-key-face')).filter(Boolean).map(face=>getComputedStyle(face).backgroundColor);
          const separate=[...document.querySelectorAll('.calculator-key')].every(key=>{
            const face=key.querySelector('.calculator-key-face');
            const upper=key.querySelector('.calculator-key-upper');
            const lower=face.querySelector('.calculator-key-lower');
            return face.clientWidth>0 && (!upper || upper.getBoundingClientRect().bottom<=face.getBoundingClientRect().top+1)
              && (!lower || lower.getBoundingClientRect().top>=face.querySelector('.calculator-key-label').getBoundingClientRect().bottom-1);
          });
          const scientific=!!document.querySelector('.calculator-profile');
          const algebraic=scientific||!!document.querySelector('[data-face="CPT"]');
          const sequence=algebraic?['8','+','3','=']:['8','ENTER','3','+'];
          for(const label of sequence)document.querySelector('[data-face="'+label+'"]').click();
          const result=Number(document.querySelector('.calculator-value').textContent);
          reset.click();
          return {colors,separate,result,reset:Number(document.querySelector('.calculator-value').textContent),
            size:[icon.clientWidth,icon.clientHeight],profiles:document.querySelectorAll('.calculator-profile option').length};
        })()`);
        assert.deepEqual(geometry.size,[19,19],route);
        assert.equal(geometry.separate,true,route);
        assert.equal(geometry.result,11,route);
        assert.equal(geometry.reset,0,route);
        if(route.includes('hp-'))assert.deepEqual(geometry.colors,['rgb(239, 149, 84)','rgb(98, 178, 237)'],route);
        if(route.includes('scientific-991'))assert.equal(geometry.profiles,58,route);
      }
      const panels=await evaluate(`[...document.querySelectorAll('.example-display')].map(panel=>{
        const result=panel.querySelector('output');
        const caption=panel.querySelector('figcaption');
        const visible=result.clientWidth>0 && result.scrollWidth<=result.clientWidth+1 &&
          result.offsetHeight<=parseFloat(getComputedStyle(result).lineHeight)+1;
        return {visible,caption:caption.textContent,model:panel.dataset.display,value:result.textContent};
      })`);
      if(/^(en\/guides|guias|calculadoras|en\/calculators)\/.+/.test(route))assert.ok(panels.length,route);
      for(const panel of panels){
        assert.ok(panel.visible && panel.caption && panel.model && panel.value,route);
        displays++;
      }
      if(width===390) assert.deepEqual(await evaluate('('+textContrastFailures.toString()+')()'),[],route+' text contrast');
      assert.deepEqual(await evaluate(`[...document.querySelectorAll('button,a,summary,h1,.calculator-key-label,.calculator-key-upper,.calculator-key-lower')].filter(element=>element.clientWidth>0 && element.scrollWidth>element.clientWidth+2).map(element=>element.className+' '+element.textContent.slice(0,25))`),[],route+' at '+width);
    }
    assert.equal(displays,84);
  }
  for(const width of [320,390,1440]){
    for(const slug of ['parcela-fixa-pmt-hp-12c','fracao-decimal-scientific-991','como-usar-calculadora-rpn','poupanca-meta-aporte-ba-ii-plus','hipotenusa-hp-15c','modo-alg-rpn-hp-12c-platinum','hp-12c-gold-ou-platinum']){
      await navigate('guias/'+slug,width,width===1440?1000:844);
      await evaluate('document.querySelector(".worked,.display-group").scrollIntoView({block:"center"})');
      assert.ok(await evaluate('[...document.querySelectorAll(".display-result,.display-expression,figcaption")].every(node=>node.scrollWidth<=node.clientWidth+1)'));
      if(slug.includes('gold-ou-platinum')){
        await evaluate('document.querySelector(".table-scroll").scrollIntoView({block:"center"})');
        assert.ok(await evaluate('document.querySelector(".table-scroll").scrollWidth<=document.querySelector(".table-scroll").clientWidth+1'));
        await screen('table-'+width);
        await evaluate('document.querySelector(".worked").scrollIntoView({block:"center"})');
      }
      await screen(slug+'-'+width);
      if(slug.includes('platinum')){
        await evaluate('document.querySelector(".portraits,.key-detail").scrollIntoView({block:"center"})');
        await screen(slug+'-intro-'+width);
      }
    }
  }
  let sequences=0;
  for(const index of ['guias','en/guides']){
    await navigate(index,1440,1000);
    const paths=await evaluate('[...document.querySelectorAll(".topic .article-card")].map(link=>link.pathname.split("/calc-legal-docs/")[1])');
    assert.equal(new Set(paths).size,19);
    for(const path of paths){
      await navigate(path,390,844);
      const article=await evaluate(`JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent)`);
      assert.equal(article['@type'],'Article');
      assert.equal(article.mainEntityOfPage.breadcrumb.itemListElement.length,3);
      const examples=await evaluate(`[...document.querySelectorAll('.worked')].map(block=>({
        model:block.querySelector('.example-display').dataset.display,
        keys:[...block.querySelectorAll('kbd')].map(node=>node.textContent),
        result:block.querySelector('.display-result').textContent,
        expression:block.querySelector('.display-expression')?.textContent||'',
        indicator:block.querySelector('.calculator-indicators')?.textContent||''
      }))`);
      if(!examples.length) continue;
      if(path.includes('parcela-fixa')) await screen('payment-guide');
      const links=await evaluate('[...document.querySelectorAll(".practice")].map(link=>[link.dataset.model,link.href])');
      let current;
      for(const {keys,result,expression,indicator,model} of examples){
        if(current!==model){
          const destination=new Map(links).get(model);
          assert.ok(destination,path);
          await command('Page.navigate',{url:destination});
          await waitUntil(()=>evaluate('document.querySelector(".calculator-preview")?.dataset.calculatorModel==='+JSON.stringify(model)));
          current=model;
        }
        const labels=keys.flatMap(key=>/^\d+$/.test(key)?[...key]:[key]);
        const value=await evaluate(`(() => {
          document.querySelector('.calculator-reset').click();
          for(const label of ${JSON.stringify(labels)}){
            const button=[...document.querySelectorAll('.calculator-key')].find(key=>key.dataset.face===label);
            if(!button)throw new Error('Missing key '+label);
            button.click();
          }
          return [document.querySelector('.calculator-value').textContent.replaceAll(',',''),
            document.querySelector('.calculator-expression-input')?.value||'',
            document.querySelector('.calculator-preview .calculator-indicators').textContent.trim()];
        })()`);
        assert.equal(value[0],result,path);
        assert.equal(value[1],expression,path);
        if(indicator)assert.equal(value[2],indicator,path);
        sequences++;
      }
    }
  }
  assert.equal(sequences,54);
  console.log('Verified',sequences,'localized examples through the linked calculators');
  await command('Emulation.setScriptExecutionDisabled',{value:true});
  const pairs=[['guias/como-usar-calculadora-rpn','en/guides/rpn-calculator-basics'],['privacy-policy','en/privacy-policy'],['terms-of-use','en/terms-of-use']];
  for (const pair of pairs) {
    for (const route of pair) {
      const url=pageUrl(route);
      await command('Page.navigate',{url});
      const root=await waitUntil(async()=>{
        const {root}=await command('DOM.getDocument');
        return root.documentURL===url && (await command('DOM.querySelector',{nodeId:root.nodeId,selector:'.prose h2'})).nodeId && root;
      });
      const {outerHTML}=await command('DOM.getOuterHTML',{nodeId:root.nodeId});
      for(const path of pair) assert.ok(outerHTML.includes('href="https://sampaio-tech.github.io/calc-legal-docs/'+path+'/"'));
      assert.ok(outerHTML.includes('rel="canonical" href="https://sampaio-tech.github.io/calc-legal-docs/'+route+'/"'));
      const tree=await command('Accessibility.getFullAXTree');
      assert.ok(tree.nodes.filter(node=>node.role.value==='heading' && !node.ignored).length>=4);
      assert.ok(tree.nodes.some(node=>node.role.value==='link' && !node.ignored));
    }
  }
  console.log('Passed 60 routes at 390, 834 and 1440, touch navigation and six script-disabled documents.');
} finally {
  server.close();
  if (socket) socket.close();
  browser.kill('SIGTERM');
  await new Promise(resolve=>{if(browser.exitCode!==null) resolve();else browser.once('exit',resolve);});
  await rm(profile,{recursive:true,force:true});
}
