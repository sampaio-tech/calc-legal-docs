(function dartProgram(){function copyProperties(a,b){var t=Object.keys(a)
for(var s=0;s<t.length;s++){var r=t[s]
b[r]=a[r]}}function mixinPropertiesHard(a,b){var t=Object.keys(a)
for(var s=0;s<t.length;s++){var r=t[s]
if(!b.hasOwnProperty(r)){b[r]=a[r]}}}function mixinPropertiesEasy(a,b){Object.assign(b,a)}var z=function(){var t=function(){}
t.prototype={p:{}}
var s=new t()
if(!(Object.getPrototypeOf(s)&&Object.getPrototypeOf(s).p===t.prototype.p))return false
try{if(typeof navigator!="undefined"&&typeof navigator.userAgent=="string"&&navigator.userAgent.indexOf("Chrome/")>=0)return true
if(typeof version=="function"&&version.length==0){var r=version()
if(/^\d+\.\d+\.\d+\.\d+$/.test(r))return true}}catch(q){}return false}()
function inherit(a,b){a.prototype.constructor=a
a.prototype["$i"+a.name]=a
if(b!=null){if(z){Object.setPrototypeOf(a.prototype,b.prototype)
return}var t=Object.create(b.prototype)
copyProperties(a.prototype,t)
a.prototype=t}}function inheritMany(a,b){for(var t=0;t<b.length;t++){inherit(b[t],a)}}function mixinEasy(a,b){mixinPropertiesEasy(b.prototype,a.prototype)
a.prototype.constructor=a}function mixinHard(a,b){mixinPropertiesHard(b.prototype,a.prototype)
a.prototype.constructor=a}function lazy(a,b,c,d){var t=a
a[b]=t
a[c]=function(){if(a[b]===t){a[b]=d()}a[c]=function(){return this[b]}
return a[b]}}function lazyFinal(a,b,c,d){var t=a
a[b]=t
a[c]=function(){if(a[b]===t){var s=d()
if(a[b]!==t){A.rD(b)}a[b]=s}var r=a[b]
a[c]=function(){return r}
return r}}function makeConstList(a,b){if(b!=null)A.i(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var t=0;t<a.length;++t){convertToFastObject(a[t])}}var y=0
function instanceTearOffGetter(a,b){var t=null
return a?function(c){if(t===null)t=A.mR(b)
return new t(c,this)}:function(){if(t===null)t=A.mR(b)
return new t(this,null)}}function staticTearOffGetter(a){var t=null
return function(){if(t===null)t=A.mR(a).prototype
return t}}var x=0
function tearOffParameters(a,b,c,d,e,f,g,h,i,j){if(typeof h=="number"){h+=x}return{co:a,iS:b,iI:c,rC:d,dV:e,cs:f,fs:g,fT:h,aI:i||0,nDA:j}}function installStaticTearOff(a,b,c,d,e,f,g,h){var t=tearOffParameters(a,true,false,c,d,e,f,g,h,false)
var s=staticTearOffGetter(t)
a[b]=s}function installInstanceTearOff(a,b,c,d,e,f,g,h,i,j){c=!!c
var t=tearOffParameters(a,false,c,d,e,f,g,h,i,!!j)
var s=instanceTearOffGetter(c,t)
a[b]=s}function setOrUpdateInterceptorsByTag(a){var t=v.interceptorsByTag
if(!t){v.interceptorsByTag=a
return}copyProperties(a,t)}function setOrUpdateLeafTags(a){var t=v.leafTags
if(!t){v.leafTags=a
return}copyProperties(a,t)}function updateTypes(a){var t=v.types
var s=t.length
t.push.apply(t,a)
return s}function updateHolder(a,b){copyProperties(b,a)
return a}var hunkHelpers=function(){var t=function(a,b,c,d,e){return function(f,g,h,i){return installInstanceTearOff(f,g,a,b,c,d,[h],i,e,false)}},s=function(a,b,c,d){return function(e,f,g,h){return installStaticTearOff(e,f,a,b,c,[g],h,d)}}
return{inherit:inherit,inheritMany:inheritMany,mixin:mixinEasy,mixinHard:mixinHard,installStaticTearOff:installStaticTearOff,installInstanceTearOff:installInstanceTearOff,_instance_0u:t(0,0,null,["$0"],0),_instance_1u:t(0,1,null,["$1"],0),_instance_2u:t(0,2,null,["$2"],0),_instance_0i:t(1,0,null,["$0"],0),_instance_1i:t(1,1,null,["$1"],0),_instance_2i:t(1,2,null,["$2"],0),_static_0:s(0,null,["$0"],0),_static_1:s(1,null,["$1"],0),_static_2:s(2,null,["$2"],0),makeConstList:makeConstList,lazy:lazy,lazyFinal:lazyFinal,updateHolder:updateHolder,convertToFastObject:convertToFastObject,updateTypes:updateTypes,setOrUpdateInterceptorsByTag:setOrUpdateInterceptorsByTag,setOrUpdateLeafTags:setOrUpdateLeafTags}}()
function initializeDeferredHunk(a){x=v.types.length
a(hunkHelpers,v,w,$)}var J={
mW(a,b,c,d){return{i:a,p:b,e:c,x:d}},
fB(a){var t,s,r,q,p,o=a[v.dispatchPropertyName]
if(o==null)if($.mU==null){A.rf()
o=a[v.dispatchPropertyName]}if(o!=null){t=o.p
if(!1===t)return o.i
if(!0===t)return a
s=Object.getPrototypeOf(a)
if(t===s)return o.i
if(o.e===s)throw A.d(A.nG("Return interceptor for "+A.w(t(a,o))))}r=a.constructor
if(r==null)q=null
else{p=$.li
if(p==null)p=$.li=v.getIsolateTag("_$dart_js")
q=r[p]}if(q!=null)return q
q=A.rl(a)
if(q!=null)return q
if(typeof a=="function")return B.dz
t=Object.getPrototypeOf(a)
if(t==null)return B.cD
if(t===Object.prototype)return B.cD
if(typeof r=="function"){p=$.li
if(p==null)p=$.li=v.getIsolateTag("_$dart_js")
Object.defineProperty(r,p,{value:B.bO,enumerable:false,writable:true,configurable:true})
return B.bO}return B.bO},
mr(a,b){if(a<0||a>4294967295)throw A.d(A.a8(a,0,4294967295,"length",null))
return J.pp(new Array(a),b)},
np(a,b){if(a<0)throw A.d(A.b3("Length must be a non-negative integer: "+a,null))
return A.i(new Array(a),b.h("H<0>"))},
cL(a,b){if(a<0)throw A.d(A.b3("Length must be a non-negative integer: "+a,null))
return A.i(new Array(a),b.h("H<0>"))},
pp(a,b){var t=A.i(a,b.h("H<0>"))
t.$flags=1
return t},
pq(a,b){var t=u.e8
return J.oZ(t.a(a),t.a(b))},
pr(a,b,c){var t,s,r,q,p,o,n,m,l=1
for(;;){if(!((a&1)===0&&(b&1)===0))break
a=B.b.C(a,2)
b=B.b.C(b,2)
l*=2}if((b&1)===1){t=b
b=a
a=t}s=(a&1)===0
r=b
q=a
p=1
o=0
n=0
m=1
do{while((q&1)===0){q=B.b.C(q,2)
if(s){if((p&1)!==0||(o&1)!==0){p+=b
o-=a}p=B.b.C(p,2)}else if((o&1)!==0)o-=a
o=B.b.C(o,2)}while((r&1)===0){r=B.b.C(r,2)
if(s){if((n&1)!==0||(m&1)!==0){n+=b
m-=a}n=B.b.C(n,2)}else if((m&1)!==0)m-=a
m=B.b.C(m,2)}if(q>=r){q-=r
if(s)p-=n
o-=m}else{r-=q
if(s)n-=p
m-=o}}while(q!==0)
return l*r},
nq(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
pt(a,b){var t,s
for(t=a.length;b<t;){s=a.charCodeAt(b)
if(s!==32&&s!==13&&!J.nq(s))break;++b}return b},
pu(a,b){var t,s,r
for(t=a.length;b>0;b=s){s=b-1
if(!(s<t))return A.c(a,s)
r=a.charCodeAt(s)
if(r!==32&&r!==13&&!J.nq(r))break}return b},
cq(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.cM.prototype
return J.dx.prototype}if(typeof a=="string")return J.bw.prototype
if(a==null)return J.dw.prototype
if(typeof a=="boolean")return J.eX.prototype
if(Array.isArray(a))return J.H.prototype
if(typeof a!="object"){if(typeof a=="function")return J.b4.prototype
if(typeof a=="symbol")return J.c5.prototype
if(typeof a=="bigint")return J.c4.prototype
return a}if(a instanceof A.Q)return a
return J.fB(a)},
r9(a){if(typeof a=="number")return J.bI.prototype
if(typeof a=="string")return J.bw.prototype
if(a==null)return a
if(Array.isArray(a))return J.H.prototype
if(typeof a!="object"){if(typeof a=="function")return J.b4.prototype
if(typeof a=="symbol")return J.c5.prototype
if(typeof a=="bigint")return J.c4.prototype
return a}if(a instanceof A.Q)return a
return J.fB(a)},
a5(a){if(typeof a=="string")return J.bw.prototype
if(a==null)return a
if(Array.isArray(a))return J.H.prototype
if(typeof a!="object"){if(typeof a=="function")return J.b4.prototype
if(typeof a=="symbol")return J.c5.prototype
if(typeof a=="bigint")return J.c4.prototype
return a}if(a instanceof A.Q)return a
return J.fB(a)},
aM(a){if(a==null)return a
if(Array.isArray(a))return J.H.prototype
if(typeof a!="object"){if(typeof a=="function")return J.b4.prototype
if(typeof a=="symbol")return J.c5.prototype
if(typeof a=="bigint")return J.c4.prototype
return a}if(a instanceof A.Q)return a
return J.fB(a)},
eB(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.cM.prototype
return J.dx.prototype}if(a==null)return a
if(!(a instanceof A.Q))return J.bC.prototype
return a},
oj(a){if(typeof a=="number")return J.bI.prototype
if(a==null)return a
if(!(a instanceof A.Q))return J.bC.prototype
return a},
ra(a){if(typeof a=="number")return J.bI.prototype
if(typeof a=="string")return J.bw.prototype
if(a==null)return a
if(!(a instanceof A.Q))return J.bC.prototype
return a},
ok(a){if(typeof a=="string")return J.bw.prototype
if(a==null)return a
if(!(a instanceof A.Q))return J.bC.prototype
return a},
rb(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.b4.prototype
if(typeof a=="symbol")return J.c5.prototype
if(typeof a=="bigint")return J.c4.prototype
return a}if(a instanceof A.Q)return a
return J.fB(a)},
eD(a,b){if(typeof a=="number"&&typeof b=="number")return a+b
return J.r9(a).p(a,b)},
oV(a,b){if(typeof a=="number"&&typeof b=="number")return a/b
return J.oj(a).I(a,b)},
a6(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.cq(a).a5(a,b)},
oW(a){if(typeof a=="number")return-a
return J.eB(a).m(a)},
n(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.rj(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.a5(a).i(a,b)},
ah(a,b,c){return J.aM(a).D(a,b,c)},
fF(a){if(typeof a==="number")return Math.abs(a)
return J.eB(a).ek(a)},
oX(a,b){return J.aM(a).H(a,b)},
oY(a,b){return J.aM(a).O(a,b)},
n3(a,b){return J.ok(a).bw(a,b)},
n4(a){return J.rb(a).el(a)},
oZ(a,b){return J.ra(a).K(a,b)},
fG(a,b){return J.aM(a).R(a,b)},
n5(a,b,c,d){return J.aM(a).J(a,b,c,d)},
Z(a){return J.aM(a).gB(a)},
b0(a){return J.cq(a).gT(a)},
n6(a){return J.a5(a).gV(a)},
n7(a){return J.a5(a).gaG(a)},
aJ(a){return J.aM(a).gL(a)},
p_(a){return J.aM(a).gA(a)},
b1(a){return J.a5(a).gn(a)},
p0(a){return J.cq(a).ga4(a)},
J(a){if(typeof a==="number")return a>0?1:a<0?-1:a
return J.eB(a).gaq(a)},
p1(a,b){return J.a5(a).sn(a,b)},
n8(a,b,c){return J.aM(a).aL(a,b,c)},
mi(a,b,c,d,e){return J.aM(a).ap(a,b,c,d,e)},
eE(a,b){return J.aM(a).ae(a,b)},
n9(a,b){return J.aM(a).bF(a,b)},
p2(a,b){return J.ok(a).a6(a,b)},
b2(a){return J.oj(a).N(a)},
bF(a){return J.cq(a).j(a)},
eU:function eU(){},
eX:function eX(){},
dw:function dw(){},
dy:function dy(){},
bL:function bL(){},
fc:function fc(){},
bC:function bC(){},
b4:function b4(){},
c4:function c4(){},
c5:function c5(){},
H:function H(a){this.$ti=a},
eW:function eW(){},
jg:function jg(a){this.$ti=a},
dg:function dg(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bI:function bI(){},
cM:function cM(){},
dx:function dx(){},
bw:function bw(){}},A={ms:function ms(){},
mk(a,b,c){if(u.X.b(a))return new A.e8(a,b.h("@<0>").Z(c).h("e8<1,2>"))
return new A.c2(a,b.h("@<0>").Z(c).h("c2<1,2>"))},
nt(a){return new A.dA("Field '"+a+"' has been assigned during initialization.")},
bA(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
kM(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
fA(a,b,c){return a},
mV(a){var t,s
for(t=$.aZ.length,s=0;s<t;++s)if(a===$.aZ[s])return!0
return!1},
aR(a,b,c,d){A.aH(b,"start")
if(c!=null){A.aH(c,"end")
if(b>c)A.C(A.a8(b,0,c,"start",null))}return new A.dW(a,b,c,d.h("dW<0>"))},
c9(a,b,c,d){if(u.X.b(a))return new A.dn(a,b,c.h("@<0>").Z(d).h("dn<1,2>"))
return new A.a3(a,b,c.h("@<0>").Z(d).h("a3<1,2>"))},
pM(a,b,c){var t="takeCount"
A.cx(b,t,u.S)
A.aH(b,t)
if(u.X.b(a))return new A.dp(a,b,c.h("dp<0>"))
return new A.cj(a,b,c.h("cj<0>"))},
nC(a,b,c){var t="count"
if(u.X.b(a)){A.cx(b,t,u.S)
A.aH(b,t)
return new A.cF(a,b,c.h("cF<0>"))}A.cx(b,t,u.S)
A.aH(b,t)
return new A.bz(a,b,c.h("bz<0>"))},
bv(a,b,c){return new A.cE(a,b,c.h("cE<0>"))},
a1(){return new A.ci("No element")},
pm(){return new A.ci("Too many elements")},
no(){return new A.ci("Too few elements")},
bT:function bT(){},
dk:function dk(a,b){this.a=a
this.$ti=b},
c2:function c2(a,b){this.a=a
this.$ti=b},
e8:function e8(a,b){this.a=a
this.$ti=b},
e7:function e7(){},
dl:function dl(a,b){this.a=a
this.$ti=b},
dA:function dA(a){this.a=a},
ky:function ky(){},
A:function A(){},
r:function r(){},
dW:function dW(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
bx:function bx(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
a3:function a3(a,b,c){this.a=a
this.b=b
this.$ti=c},
dn:function dn(a,b,c){this.a=a
this.b=b
this.$ti=c},
dE:function dE(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
l:function l(a,b,c){this.a=a
this.b=b
this.$ti=c},
K:function K(a,b,c){this.a=a
this.b=b
this.$ti=c},
e4:function e4(a,b,c){this.a=a
this.b=b
this.$ti=c},
bt:function bt(a,b,c){this.a=a
this.b=b
this.$ti=c},
dr:function dr(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
cj:function cj(a,b,c){this.a=a
this.b=b
this.$ti=c},
dp:function dp(a,b,c){this.a=a
this.b=b
this.$ti=c},
dX:function dX(a,b,c){this.a=a
this.b=b
this.$ti=c},
dY:function dY(a,b,c){this.a=a
this.b=b
this.$ti=c},
dZ:function dZ(a,b,c){var _=this
_.a=a
_.b=b
_.c=!1
_.$ti=c},
bz:function bz(a,b,c){this.a=a
this.b=b
this.$ti=c},
cF:function cF(a,b,c){this.a=a
this.b=b
this.$ti=c},
dS:function dS(a,b,c){this.a=a
this.b=b
this.$ti=c},
bf:function bf(a,b,c){this.a=a
this.b=b
this.$ti=c},
dT:function dT(a,b,c){var _=this
_.a=a
_.b=b
_.c=!1
_.$ti=c},
bs:function bs(a){this.$ti=a},
dq:function dq(a){this.$ti=a},
b6:function b6(a,b){this.a=a
this.$ti=b},
dJ:function dJ(a,b){this.a=a
this.b=null
this.$ti=b},
c3:function c3(a,b,c){this.a=a
this.b=b
this.$ti=c},
cE:function cE(a,b,c){this.a=a
this.b=b
this.$ti=c},
dv:function dv(a,b,c){var _=this
_.a=a
_.b=b
_.c=-1
_.$ti=c},
a_:function a_(){},
O:function O(a,b){this.a=a
this.$ti=b},
ey:function ey(){},
nk(a,b,c){var t,s,r,q,p,o,n,m=A.v(a),l=A.mw(new A.dB(a,m.h("dB<1>")),!0,b),k=l.length,j=0
for(;;){if(!(j<k)){t=!0
break}s=l[j]
if(typeof s!="string"||"__proto__"===s){t=!1
break}++j}if(t){r={}
for(q=0,j=0;j<l.length;l.length===k||(0,A.fC)(l),++j,q=p){s=l[j]
c.a(a.i(0,s))
p=q+1
r[s]=q}o=A.mw(new A.dD(a,m.h("dD<2>")),!0,c)
n=new A.bq(r,o,b.h("@<0>").Z(c).h("bq<1,2>"))
n.$keys=l
return n}return new A.dm(A.py(a,b,c),b.h("@<0>").Z(c).h("dm<1,2>"))},
oB(a){var t=v.mangledGlobalNames[a]
if(t!=null)return t
return"minified:"+a},
rj(a,b){var t
if(b!=null){t=b.x
if(t!=null)return t}return u.ez.b(a)},
w(a){var t
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
t=J.bF(a)
return t},
cU(a){var t,s=$.ny
if(s==null)s=$.ny=Symbol("identityHashCode")
t=a[s]
if(t==null){t=Math.random()*0x3fffffff|0
a[s]=t}return t},
dN(a,b){var t,s=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(s==null)return null
if(3>=s.length)return A.c(s,3)
t=s[3]
if(t!=null)return parseInt(a,10)
if(s[2]!=null)return parseInt(a,16)
return null},
bQ(a){var t,s
if(!/^\s*[+-]?(?:Infinity|NaN|(?:\.\d+|\d+(?:\.\d*)?)(?:[eE][+-]?\d+)?)\s*$/.test(a))return null
t=parseFloat(a)
if(isNaN(t)){s=B.d.eU(a)
if(s==="NaN"||s==="+NaN"||s==="-NaN")return t
return null}return t},
ff(a){var t,s,r,q
if(a instanceof A.Q)return A.aL(A.b_(a),null)
t=J.cq(a)
if(t===B.dy||t===B.dA||u.ak.b(a)){s=B.cc(a)
if(s!=="Object"&&s!=="")return s
r=a.constructor
if(typeof r=="function"){q=r.name
if(typeof q=="string"&&q!=="Object"&&q!=="")return q}}return A.aL(A.b_(a),null)},
nz(a){var t,s,r
if(a==null||typeof a=="number"||A.mO(a))return J.bF(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.aK)return a.j(0)
if(a instanceof A.M)return a.eg(!0)
t=$.oU()
for(s=0;s<1;++s){r=t[s].i7(a)
if(r!=null)return r}return"Instance of '"+A.ff(a)+"'"},
nx(a){var t,s,r,q,p=a.length
if(p<=500)return String.fromCharCode.apply(null,a)
for(t="",s=0;s<p;s=r){r=s+500
q=r<p?r:p
t+=String.fromCharCode.apply(null,a.slice(s,q))}return t},
pH(a){var t,s,r,q=A.i([],u.t)
for(t=a.length,s=0;s<a.length;a.length===t||(0,A.fC)(a),++s){r=a[s]
if(!A.ez(r))throw A.d(A.bZ(r))
if(r<=65535)B.a.H(q,r)
else if(r<=1114111){B.a.H(q,55296+(B.b.aW(r-65536,10)&1023))
B.a.H(q,56320+(r&1023))}else throw A.d(A.bZ(r))}return A.nx(q)},
pG(a){var t,s,r
for(t=a.length,s=0;s<t;++s){r=a[s]
if(!A.ez(r))throw A.d(A.bZ(r))
if(r<0)throw A.d(A.bZ(r))
if(r>65535)return A.pH(a)}return A.nx(a)},
aw(a){var t
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){t=a-65536
return String.fromCharCode((B.b.aW(t,10)|55296)>>>0,t&1023|56320)}throw A.d(A.a8(a,0,1114111,null,null))},
pI(a,b,c,d,e,f,g,h,i){var t,s,r,q=b-1
if(0<=a&&a<100){a+=400
q-=4800}t=B.b.k(h,1000)
s=Date.UTC(a,q,c,d,e,f,g+B.b.C(h-t,1000))
r=!0
if(!isNaN(s))if(!(s<-864e13))if(!(s>864e13))r=s===864e13&&t!==0
if(r)return null
return s},
cc(a){if(a.date===void 0)a.date=new Date(a.a)
return a.date},
Y(a){var t=A.cc(a).getUTCFullYear()+0
return t},
W(a){var t=A.cc(a).getUTCMonth()+1
return t},
T(a){var t=A.cc(a).getUTCDate()+0
return t},
pC(a){var t=A.cc(a).getUTCHours()+0
return t},
pE(a){var t=A.cc(a).getUTCMinutes()+0
return t},
pF(a){var t=A.cc(a).getUTCSeconds()+0
return t},
pD(a){var t=A.cc(a).getUTCMilliseconds()+0
return t},
mx(a){var t=A.cc(a).getUTCDay()+0
return B.b.k(t+6,7)+1},
aq(a){throw A.d(A.bZ(a))},
c(a,b){if(a==null)J.b1(a)
throw A.d(A.lI(a,b))},
lI(a,b){var t,s="index",r=null
if(!A.ez(b))return new A.bo(!0,b,s,r)
t=J.b1(a)
if(b<0||b>=t)return A.eR(b,t,a,r,s)
return new A.dO(r,r,!0,b,s,"Value not in range")},
bZ(a){return new A.bo(!0,a,null,null)},
d(a){return A.an(a,new Error())},
an(a,b){var t
if(a==null)a=new A.e0()
b.dartException=a
t=A.rE
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:t})
b.name=""}else b.toString=t
return b},
rE(){return J.bF(this.dartException)},
C(a,b){throw A.an(a,b==null?new Error():b)},
R(a,b,c){var t
if(b==null)b=0
if(c==null)c=0
t=Error()
A.C(A.qn(a,b,c),t)},
qn(a,b,c){var t,s,r,q,p,o,n,m,l
if(typeof b=="string")t=b
else{s="[]=;add;removeWhere;retainWhere;removeRange;setRange;setInt8;setInt16;setInt32;setUint8;setUint16;setUint32;setFloat32;setFloat64".split(";")
r=s.length
q=b
if(q>r){c=q/r|0
q%=r}t=s[q]}p=typeof c=="string"?c:"modify;remove from;add to".split(";")[c]
o=u.j.b(a)?"list":"ByteData"
n=a.$flags|0
m="a "
if((n&4)!==0)l="constant "
else if((n&2)!==0){l="unmodifiable "
m="an "}else l=(n&1)!==0?"fixed-length ":""
return new A.e2("'"+t+"': Cannot "+p+" "+m+l+o)},
fC(a){throw A.d(A.ad(a))},
bB(a){var t,s,r,q,p,o
a=A.ou(a.replace(String({}),"$receiver$"))
t=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(t==null)t=A.i([],u.s)
s=t.indexOf("\\$arguments\\$")
r=t.indexOf("\\$argumentsExpr\\$")
q=t.indexOf("\\$expr\\$")
p=t.indexOf("\\$method\\$")
o=t.indexOf("\\$receiver\\$")
return new A.l3(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),s,r,q,p,o)},
l4(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(t){return t.message}}(a)},
nF(a){return function($expr$){try{$expr$.$method$}catch(t){return t.message}}(a)},
mt(a,b){var t=b==null,s=t?null:b.method
return new A.eY(a,s,t?null:b.receiver)},
c_(a){if(a==null)return new A.jV(a)
if(typeof a!=="object")return a
if("dartException" in a)return A.cu(a,a.dartException)
return A.qO(a)},
cu(a,b){if(u.bU.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
qO(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
if(!("message" in a))return a
t=a.message
if("number" in a&&typeof a.number=="number"){s=a.number
r=s&65535
if((B.b.aW(s,16)&8191)===10)switch(r){case 438:return A.cu(a,A.mt(A.w(t)+" (Error "+r+")",null))
case 445:case 5007:A.w(t)
return A.cu(a,new A.dL())}}if(a instanceof TypeError){q=$.oH()
p=$.oI()
o=$.oJ()
n=$.oK()
m=$.oN()
l=$.oO()
k=$.oM()
$.oL()
j=$.oQ()
i=$.oP()
h=q.aH(t)
if(h!=null)return A.cu(a,A.mt(A.az(t),h))
else{h=p.aH(t)
if(h!=null){h.method="call"
return A.cu(a,A.mt(A.az(t),h))}else if(o.aH(t)!=null||n.aH(t)!=null||m.aH(t)!=null||l.aH(t)!=null||k.aH(t)!=null||n.aH(t)!=null||j.aH(t)!=null||i.aH(t)!=null){A.az(t)
return A.cu(a,new A.dL())}}return A.cu(a,new A.fo(typeof t=="string"?t:""))}if(a instanceof RangeError){if(typeof t=="string"&&t.indexOf("call stack")!==-1)return new A.dU()
t=function(b){try{return String(b)}catch(g){}return null}(a)
return A.cu(a,new A.bo(!1,null,null,typeof t=="string"?t.replace(/^RangeError:\s*/,""):t))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof t=="string"&&t==="too much recursion")return new A.dU()
return a},
mX(a){if(a==null)return J.b0(a)
if(typeof a=="object")return A.cU(a)
return J.b0(a)},
qZ(a){if(typeof a=="number")return B.c.gT(a)
if(a instanceof A.fy)return A.cU(a)
if(a instanceof A.M)return a.gT(a)
return A.mX(a)},
oh(a,b){var t,s,r,q=a.length
for(t=0;t<q;t=r){s=t+1
r=s+1
b.D(0,a[t],a[s])}return b},
qw(a,b,c,d,e,f){u.Z.a(a)
switch(A.D(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.d(A.pf("Unsupported number of arguments for wrapped closure"))},
r_(a,b){var t=a.$identity
if(!!t)return t
t=A.r0(a,b)
a.$identity=t
return t},
r0(a,b){var t
switch(b){case 0:t=a.$0
break
case 1:t=a.$1
break
case 2:t=a.$2
break
case 3:t=a.$3
break
case 4:t=a.$4
break
default:t=null}if(t!=null)return t.bind(a)
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.qw)},
pd(a1){var t,s,r,q,p,o,n,m,l,k,j=a1.co,i=a1.iS,h=a1.iI,g=a1.nDA,f=a1.aI,e=a1.fs,d=a1.cs,c=e[0],b=d[0],a=j[c],a0=a1.fT
a0.toString
t=i?Object.create(new A.fj().constructor.prototype):Object.create(new A.cy(null,null).constructor.prototype)
t.$initialize=t.constructor
s=i?function static_tear_off(){this.$initialize()}:function tear_off(a2,a3){this.$initialize(a2,a3)}
t.constructor=s
s.prototype=t
t.$_name=c
t.$_target=a
r=!i
if(r)q=A.nj(c,a,h,g)
else{t.$static_name=c
q=a}t.$S=A.p9(a0,i,h)
t[b]=q
for(p=q,o=1;o<e.length;++o){n=e[o]
if(typeof n=="string"){m=j[n]
l=n
n=m}else l=""
k=d[o]
if(k!=null){if(r)n=A.nj(l,n,h,g)
t[k]=n}if(o===f)p=n}t.$C=p
t.$R=a1.rC
t.$D=a1.dV
return s},
p9(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.d("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.p3)}throw A.d("Error in functionType of tearoff")},
pa(a,b,c,d){var t=A.nd
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,t)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,t)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,t)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,t)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,t)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,t)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,t)}},
nj(a,b,c,d){if(c)return A.pc(a,b,d)
return A.pa(b.length,d,a,b)},
pb(a,b,c,d){var t=A.nd,s=A.p4
switch(b?-1:a){case 0:throw A.d(new A.fi("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,s,t)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,s,t)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,s,t)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,s,t)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,s,t)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,s,t)
default:return function(e,f,g){return function(){var r=[g(this)]
Array.prototype.push.apply(r,arguments)
return e.apply(f(this),r)}}(d,s,t)}},
pc(a,b,c){var t,s
if($.nb==null)$.nb=A.na("interceptor")
if($.nc==null)$.nc=A.na("receiver")
t=b.length
s=A.pb(t,c,a,b)
return s},
mR(a){return A.pd(a)},
p3(a,b){return A.ew(v.typeUniverse,A.b_(a.a),b)},
nd(a){return a.a},
p4(a){return a.b},
na(a){var t,s,r,q=new A.cy("receiver","interceptor"),p=Object.getOwnPropertyNames(q)
p.$flags=1
t=p
for(p=t.length,s=0;s<p;++s){r=t[s]
if(q[r]===a)return r}throw A.d(A.b3("Field name "+a+" not found.",null))},
ol(a){return v.getIsolateTag(a)},
ti(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
rl(a){var t,s,r,q,p,o=A.az($.om.$1(a)),n=$.lJ[o]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.lU[o]
if(t!=null)return t
s=v.interceptorsByTag[o]
if(s==null){r=A.o6($.oe.$2(a,o))
if(r!=null){n=$.lJ[r]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.lU[r]
if(t!=null)return t
s=v.interceptorsByTag[r]
o=r}}if(s==null)return null
t=s.prototype
q=o[0]
if(q==="!"){n=A.lW(t)
$.lJ[o]=n
Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}if(q==="~"){$.lU[o]=t
return t}if(q==="-"){p=A.lW(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}if(q==="+")return A.os(a,t)
if(q==="*")throw A.d(A.nG(o))
if(v.leafTags[o]===true){p=A.lW(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}else return A.os(a,t)},
os(a,b){var t=Object.getPrototypeOf(a)
Object.defineProperty(t,v.dispatchPropertyName,{value:J.mW(b,t,null,null),enumerable:false,writable:true,configurable:true})
return b},
lW(a){return J.mW(a,!1,null,!!a.$iaU)},
rn(a,b,c){var t=b.prototype
if(v.leafTags[a]===true)return A.lW(t)
else return J.mW(t,c,null,null)},
rf(){if(!0===$.mU)return
$.mU=!0
A.rg()},
rg(){var t,s,r,q,p,o,n,m
$.lJ=Object.create(null)
$.lU=Object.create(null)
A.re()
t=v.interceptorsByTag
s=Object.getOwnPropertyNames(t)
if(typeof window!="undefined"){window
r=function(){}
for(q=0;q<s.length;++q){p=s[q]
o=$.ot.$1(p)
if(o!=null){n=A.rn(p,t[p],o)
if(n!=null){Object.defineProperty(o,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
r.prototype=o}}}}for(q=0;q<s.length;++q){p=s[q]
if(/^[A-Za-z_]/.test(p)){m=t[p]
t["!"+p]=m
t["~"+p]=m
t["-"+p]=m
t["+"+p]=m
t["*"+p]=m}}},
re(){var t,s,r,q,p,o,n=B.dr()
n=A.db(B.ds,A.db(B.dt,A.db(B.cd,A.db(B.cd,A.db(B.du,A.db(B.dv,A.db(B.dw(B.cc),n)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){t=dartNativeDispatchHooksTransformer
if(typeof t=="function")t=[t]
if(Array.isArray(t))for(s=0;s<t.length;++s){r=t[s]
if(typeof r=="function")n=r(n)||n}}q=n.getTag
p=n.getUnknownTag
o=n.prototypeForTag
$.om=new A.lR(q)
$.oe=new A.lS(p)
$.ot=new A.lT(o)},
db(a,b){return a(b)||b},
q4(a,b){var t,s
for(t=0;t<a.length;++t){s=a[t]
if(!(t<b.length))return A.c(b,t)
if(!J.a6(s,b[t]))return!1}return!0},
r4(a,b){var t=b.length,s=v.rttc[""+t+";"+a]
if(s==null)return null
if(t===0)return s
if(t===s.length)return s.apply(null,b)
return s(b)},
nr(a,b,c,d,e,f){var t=b?"m":"",s=c?"":"i",r=d?"u":"",q=e?"s":"",p=function(g,h){try{return new RegExp(g,h)}catch(o){return o}}(a,t+s+r+q+f)
if(p instanceof RegExp)return p
throw A.d(A.iB("Illegal RegExp pattern ("+String(p)+")",a))},
rx(a,b,c){var t
if(typeof b=="string")return a.indexOf(b,c)>=0
else if(b instanceof A.cN){t=B.d.ah(a,c)
return b.b.test(t)}else return!J.n3(b,B.d.ah(a,c)).gV(0)},
mS(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
rA(a,b,c,d){var t=b.dO(a,d)
if(t==null)return a
return A.oA(a,t.b.index,t.gc0(),c)},
ou(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
as(a,b,c){var t
if(typeof b=="string")return A.rz(a,b,c)
if(b instanceof A.cN){t=b.gdW()
t.lastIndex=0
return a.replace(t,A.mS(c))}return A.ry(a,b,c)},
ry(a,b,c){var t,s,r,q
for(t=J.n3(b,a),t=t.gL(t),s=0,r="";t.u();){q=t.gt()
r=r+a.substring(s,q.gdu())+c
s=q.gc0()}t=r+a.substring(s)
return t.charCodeAt(0)==0?t:t},
rz(a,b,c){var t,s,r
if(b===""){if(a==="")return c
t=a.length
for(s=c,r=0;r<t;++r)s=s+a[r]+c
return s.charCodeAt(0)==0?s:s}if(a.indexOf(b,0)<0)return a
if(a.length<500||c.indexOf("$",0)>=0)return a.split(b).join(c)
return a.replace(new RegExp(A.ou(b),"g"),A.mS(c))},
rB(a,b,c,d){return d===0?a.replace(b.b,A.mS(c)):A.rA(a,b,c,d)},
oA(a,b,c,d){return a.substring(0,b)+d+a.substring(c)},
y:function y(a,b){this.a=a
this.b=b},
bU:function bU(a,b){this.a=a
this.b=b},
cY:function cY(a,b){this.a=a
this.b=b},
eh:function eh(a,b){this.a=a
this.b=b},
bm:function bm(a,b){this.a=a
this.b=b},
cZ:function cZ(a,b){this.a=a
this.b=b},
ei:function ei(a,b){this.a=a
this.b=b},
d_:function d_(a,b){this.a=a
this.b=b},
ej:function ej(a,b){this.a=a
this.b=b},
d0:function d0(a,b){this.a=a
this.b=b},
d1:function d1(a,b){this.a=a
this.b=b},
d2:function d2(a,b){this.a=a
this.b=b},
ek:function ek(a,b){this.a=a
this.b=b},
d3:function d3(a,b){this.a=a
this.b=b},
bV:function bV(a,b){this.a=a
this.b=b},
d4:function d4(a,b){this.a=a
this.b=b},
b7:function b7(a,b){this.a=a
this.b=b},
ap:function ap(a,b,c){this.a=a
this.b=b
this.c=c},
cn:function cn(a,b,c){this.a=a
this.b=b
this.c=c},
d5:function d5(a,b,c){this.a=a
this.b=b
this.c=c},
co:function co(a,b,c){this.a=a
this.b=b
this.c=c},
d6:function d6(a,b,c){this.a=a
this.b=b
this.c=c},
el:function el(a,b,c){this.a=a
this.b=b
this.c=c},
em:function em(a){this.a=a},
en:function en(a){this.a=a},
eo:function eo(a){this.a=a},
ep:function ep(a){this.a=a},
eq:function eq(a){this.a=a},
er:function er(a){this.a=a},
dm:function dm(a,b){this.a=a
this.$ti=b},
cB:function cB(){},
bq:function bq(a,b,c){this.a=a
this.b=b
this.$ti=c},
cl:function cl(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
du:function du(a,b){this.a=a
this.$ti=b},
cC:function cC(){},
ak:function ak(a,b,c){this.a=a
this.b=b
this.$ti=c},
a0:function a0(a,b){this.a=a
this.$ti=b},
eS:function eS(){},
bH:function bH(a,b){this.a=a
this.$ti=b},
dQ:function dQ(){},
l3:function l3(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
dL:function dL(){},
eY:function eY(a,b,c){this.a=a
this.b=b
this.c=c},
fo:function fo(a){this.a=a},
jV:function jV(a){this.a=a},
aK:function aK(){},
eI:function eI(){},
eJ:function eJ(){},
fm:function fm(){},
fj:function fj(){},
cy:function cy(a,b){this.a=a
this.b=b},
fi:function fi(a){this.a=a},
bb:function bb(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
jh:function jh(a){this.a=a},
jA:function jA(a,b){this.a=a
this.b=b
this.c=null},
dB:function dB(a,b){this.a=a
this.$ti=b},
c7:function c7(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
dD:function dD(a,b){this.a=a
this.$ti=b},
dC:function dC(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
c6:function c6(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
lR:function lR(a){this.a=a},
lS:function lS(a){this.a=a},
lT:function lT(a){this.a=a},
M:function M(){},
a9:function a9(){},
bg:function bg(){},
bh:function bh(){},
cN:function cN(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
ea:function ea(a){this.b=a},
fq:function fq(a,b,c){this.a=a
this.b=b
this.c=c},
fr:function fr(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
dV:function dV(a,b){this.a=a
this.c=b},
fw:function fw(a,b,c){this.a=a
this.b=b
this.c=c},
fx:function fx(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
rD(a){throw A.an(A.nt(a),new Error())},
bn(){throw A.an(A.nt(""),new Error())},
lg(a){var t=new A.lf(a)
return t.b=t},
lf:function lf(a){this.a=a
this.b=null},
pz(a,b,c){var t=new DataView(a,b)
return t},
pA(a){return new Uint8Array(a)},
bD(a,b,c){if(a>>>0!==a||a>=c)throw A.d(A.lI(b,a))},
ca:function ca(){},
dG:function dG(){},
lw:function lw(a){this.a=a},
f0:function f0(){},
au:function au(){},
bN:function bN(){},
aY:function aY(){},
f1:function f1(){},
f2:function f2(){},
f3:function f3(){},
f4:function f4(){},
f5:function f5(){},
f6:function f6(){},
f7:function f7(){},
dH:function dH(){},
dI:function dI(){},
eb:function eb(){},
ec:function ec(){},
ed:function ed(){},
ee:function ee(){},
my(a,b){var t=b.c
return t==null?b.c=A.eu(a,"nn",[b.x]):t},
nB(a){var t=a.w
if(t===6||t===7)return A.nB(a.x)
return t===11||t===12},
pK(a){return a.as},
eC(a,b){var t,s=b.length
for(t=0;t<s;++t)if(!a[t].b(b[t]))return!1
return!0},
am(a){return A.lv(v.typeUniverse,a,!1)},
ri(a,b){var t,s,r,q,p
if(a==null)return null
t=b.y
s=a.Q
if(s==null)s=a.Q=new Map()
r=b.as
q=s.get(r)
if(q!=null)return q
p=A.bY(v.typeUniverse,a.x,t,0)
s.set(r,p)
return p},
bY(a0,a1,a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a1.w
switch(a){case 5:case 1:case 2:case 3:case 4:return a1
case 6:t=a1.x
s=A.bY(a0,t,a2,a3)
if(s===t)return a1
return A.o_(a0,s,!0)
case 7:t=a1.x
s=A.bY(a0,t,a2,a3)
if(s===t)return a1
return A.nZ(a0,s,!0)
case 8:r=a1.y
q=A.da(a0,r,a2,a3)
if(q===r)return a1
return A.eu(a0,a1.x,q)
case 9:p=a1.x
o=A.bY(a0,p,a2,a3)
n=a1.y
m=A.da(a0,n,a2,a3)
if(o===p&&m===n)return a1
return A.mI(a0,o,m)
case 10:l=a1.x
k=a1.y
j=A.da(a0,k,a2,a3)
if(j===k)return a1
return A.o0(a0,l,j)
case 11:i=a1.x
h=A.bY(a0,i,a2,a3)
g=a1.y
f=A.qL(a0,g,a2,a3)
if(h===i&&f===g)return a1
return A.nY(a0,h,f)
case 12:e=a1.y
a3+=e.length
d=A.da(a0,e,a2,a3)
p=a1.x
o=A.bY(a0,p,a2,a3)
if(d===e&&o===p)return a1
return A.mJ(a0,o,d,!0)
case 13:c=a1.x
if(c<a3)return a1
b=a2[c-a3]
if(b==null)return a1
return b
default:throw A.d(A.eG("Attempted to substitute unexpected RTI kind "+a))}},
da(a,b,c,d){var t,s,r,q,p=b.length,o=A.lx(p)
for(t=!1,s=0;s<p;++s){r=b[s]
q=A.bY(a,r,c,d)
if(q!==r)t=!0
o[s]=q}return t?o:b},
qM(a,b,c,d){var t,s,r,q,p,o,n=b.length,m=A.lx(n)
for(t=!1,s=0;s<n;s+=3){r=b[s]
q=b[s+1]
p=b[s+2]
o=A.bY(a,p,c,d)
if(o!==p)t=!0
m.splice(s,3,r,q,o)}return t?m:b},
qL(a,b,c,d){var t,s=b.a,r=A.da(a,s,c,d),q=b.b,p=A.da(a,q,c,d),o=b.c,n=A.qM(a,o,c,d)
if(r===s&&p===q&&n===o)return b
t=new A.fv()
t.a=r
t.b=p
t.c=n
return t},
i(a,b){a[v.arrayRti]=b
return a},
lB(a){var t=a.$S
if(t!=null){if(typeof t=="number")return A.rd(t)
return a.$S()}return null},
rh(a,b){var t
if(A.nB(b))if(a instanceof A.aK){t=A.lB(a)
if(t!=null)return t}return A.b_(a)},
b_(a){if(a instanceof A.Q)return A.v(a)
if(Array.isArray(a))return A.o(a)
return A.mN(J.cq(a))},
o(a){var t=a[v.arrayRti],s=u.gn
if(t==null)return s
if(t.constructor!==s.constructor)return s
return t},
v(a){var t=a.$ti
return t!=null?t:A.mN(a)},
mN(a){var t=a.constructor,s=t.$ccache
if(s!=null)return s
return A.qu(a,t)},
qu(a,b){var t=a instanceof A.aK?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,s=A.qd(v.typeUniverse,t.name)
b.$ccache=s
return s},
rd(a){var t,s=v.types,r=s[a]
if(typeof r=="string"){t=A.lv(v.typeUniverse,r,!1)
s[a]=t
return t}return r},
rc(a){return A.bE(A.v(a))},
mT(a){var t=A.lB(a)
return A.bE(t==null?A.b_(a):t)},
mP(a){var t
if(a instanceof A.M)return A.r6(a.$r,a.bO())
t=a instanceof A.aK?A.lB(a):null
if(t!=null)return t
if(u.dm.b(a))return J.p0(a).a
if(Array.isArray(a))return A.o(a)
return A.b_(a)},
bE(a){var t=a.r
return t==null?a.r=new A.fy(a):t},
r6(a,b){var t,s,r=b,q=r.length
if(q===0)return u.bQ
if(0>=q)return A.c(r,0)
t=A.ew(v.typeUniverse,A.mP(r[0]),"@<0>")
for(s=1;s<q;++s){if(!(s<r.length))return A.c(r,s)
t=A.o1(v.typeUniverse,t,A.mP(r[s]))}return A.ew(v.typeUniverse,t,a)},
bj(a){return A.bE(A.lv(v.typeUniverse,a,!1))},
qt(a){var t=this
t.b=A.qK(t)
return t.b(a)},
qK(a){var t,s,r,q,p
if(a===u.K)return A.qC
if(A.ct(a))return A.qG
t=a.w
if(t===6)return A.qr
if(t===1)return A.oc
if(t===7)return A.qx
s=A.qJ(a)
if(s!=null)return s
if(t===8){r=a.x
if(a.y.every(A.ct)){a.f="$i"+r
if(r==="B")return A.qA
if(a===u.m)return A.qz
return A.qF}}else if(t===10){q=A.r4(a.x,a.y)
p=q==null?A.oc:q
return p==null?A.mK(p):p}return A.qp},
qJ(a){if(a.w===8){if(a===u.S)return A.ez
if(a===u.i||a===u.H)return A.qB
if(a===u.R)return A.qE
if(a===u.y)return A.mO}return null},
qs(a){var t=this,s=A.qo
if(A.ct(t))s=A.qi
else if(t===u.K)s=A.mK
else if(A.dd(t)){s=A.qq
if(t===u.h6)s=A.qg
else if(t===u.dk)s=A.o6
else if(t===u.a6)s=A.qf
else if(t===u.cg)s=A.o5
else if(t===u.I)s=A.fz
else if(t===u.an)s=A.qh}else if(t===u.S)s=A.D
else if(t===u.R)s=A.az
else if(t===u.y)s=A.o4
else if(t===u.H)s=A.bX
else if(t===u.i)s=A.t
else if(t===u.m)s=A.ly
t.a=s
return t.a(a)},
qp(a){var t=this
if(a==null)return A.dd(t)
return A.op(v.typeUniverse,A.rh(a,t),t)},
qr(a){if(a==null)return!0
return this.x.b(a)},
qF(a){var t,s=this
if(a==null)return A.dd(s)
t=s.f
if(a instanceof A.Q)return!!a[t]
return!!J.cq(a)[t]},
qA(a){var t,s=this
if(a==null)return A.dd(s)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
t=s.f
if(a instanceof A.Q)return!!a[t]
return!!J.cq(a)[t]},
qz(a){var t=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.Q)return!!a[t.f]
return!0}if(typeof a=="function")return!0
return!1},
ob(a){if(typeof a=="object"){if(a instanceof A.Q)return u.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
qo(a){var t=this
if(a==null){if(A.dd(t))return a}else if(t.b(a))return a
throw A.an(A.o7(a,t),new Error())},
qq(a){var t=this
if(a==null||t.b(a))return a
throw A.an(A.o7(a,t),new Error())},
o7(a,b){return new A.d7("TypeError: "+A.nR(a,A.aL(b,null)))},
qY(a,b,c,d){if(A.op(v.typeUniverse,a,b))return a
throw A.an(A.q5("The type argument '"+A.aL(a,null)+"' is not a subtype of the type variable bound '"+A.aL(b,null)+"' of type variable '"+c+"' in '"+d+"'."),new Error())},
nR(a,b){return A.eO(a)+": type '"+A.aL(A.mP(a),null)+"' is not a subtype of type '"+b+"'"},
q5(a){return new A.d7("TypeError: "+a)},
b8(a,b){return new A.d7("TypeError: "+A.nR(a,b))},
qx(a){var t=this
return t.x.b(a)||A.my(v.typeUniverse,t).b(a)},
qC(a){return a!=null},
mK(a){if(a!=null)return a
throw A.an(A.b8(a,"Object"),new Error())},
qG(a){return!0},
qi(a){return a},
oc(a){return!1},
mO(a){return!0===a||!1===a},
o4(a){if(!0===a)return!0
if(!1===a)return!1
throw A.an(A.b8(a,"bool"),new Error())},
qf(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.an(A.b8(a,"bool?"),new Error())},
t(a){if(typeof a=="number")return a
throw A.an(A.b8(a,"double"),new Error())},
fz(a){if(typeof a=="number")return a
if(a==null)return a
throw A.an(A.b8(a,"double?"),new Error())},
ez(a){return typeof a=="number"&&Math.floor(a)===a},
D(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.an(A.b8(a,"int"),new Error())},
qg(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.an(A.b8(a,"int?"),new Error())},
qB(a){return typeof a=="number"},
bX(a){if(typeof a=="number")return a
throw A.an(A.b8(a,"num"),new Error())},
o5(a){if(typeof a=="number")return a
if(a==null)return a
throw A.an(A.b8(a,"num?"),new Error())},
qE(a){return typeof a=="string"},
az(a){if(typeof a=="string")return a
throw A.an(A.b8(a,"String"),new Error())},
o6(a){if(typeof a=="string")return a
if(a==null)return a
throw A.an(A.b8(a,"String?"),new Error())},
ly(a){if(A.ob(a))return a
throw A.an(A.b8(a,"JSObject"),new Error())},
qh(a){if(a==null)return a
if(A.ob(a))return a
throw A.an(A.b8(a,"JSObject?"),new Error())},
od(a,b){var t,s,r
for(t="",s="",r=0;r<a.length;++r,s=", ")t+=s+A.aL(a[r],b)
return t},
qI(a,b){var t,s,r,q,p,o,n=a.x,m=a.y
if(""===n)return"("+A.od(m,b)+")"
t=m.length
s=n.split(",")
r=s.length-t
for(q="(",p="",o=0;o<t;++o,p=", "){q+=p
if(r===0)q+="{"
q+=A.aL(m[o],b)
if(r>=0)q+=" "+s[r];++r}return q+"})"},
o8(a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=", ",a1=null
if(a4!=null){t=a4.length
if(a3==null)a3=A.i([],u.s)
else a1=a3.length
s=a3.length
for(r=t;r>0;--r)B.a.H(a3,"T"+(s+r))
for(q=u.U,p="<",o="",r=0;r<t;++r,o=a0){n=a3.length
m=n-1-r
if(!(m>=0))return A.c(a3,m)
p=p+o+a3[m]
l=a4[r]
k=l.w
if(!(k===2||k===3||k===4||k===5||l===q))p+=" extends "+A.aL(l,a3)}p+=">"}else p=""
q=a2.x
j=a2.y
i=j.a
h=i.length
g=j.b
f=g.length
e=j.c
d=e.length
c=A.aL(q,a3)
for(b="",a="",r=0;r<h;++r,a=a0)b+=a+A.aL(i[r],a3)
if(f>0){b+=a+"["
for(a="",r=0;r<f;++r,a=a0)b+=a+A.aL(g[r],a3)
b+="]"}if(d>0){b+=a+"{"
for(a="",r=0;r<d;r+=3,a=a0){b+=a
if(e[r+1])b+="required "
b+=A.aL(e[r+2],a3)+" "+e[r]}b+="}"}if(a1!=null){a3.toString
a3.length=a1}return p+"("+b+") => "+c},
aL(a,b){var t,s,r,q,p,o,n,m=a.w
if(m===5)return"erased"
if(m===2)return"dynamic"
if(m===3)return"void"
if(m===1)return"Never"
if(m===4)return"any"
if(m===6){t=a.x
s=A.aL(t,b)
r=t.w
return(r===11||r===12?"("+s+")":s)+"?"}if(m===7)return"FutureOr<"+A.aL(a.x,b)+">"
if(m===8){q=A.qN(a.x)
p=a.y
return p.length>0?q+("<"+A.od(p,b)+">"):q}if(m===10)return A.qI(a,b)
if(m===11)return A.o8(a,b,null)
if(m===12)return A.o8(a.x,b,a.y)
if(m===13){o=a.x
n=b.length
o=n-1-o
if(!(o>=0&&o<n))return A.c(b,o)
return b[o]}return"?"},
qN(a){var t=v.mangledGlobalNames[a]
if(t!=null)return t
return"minified:"+a},
qe(a,b){var t=a.tR[b]
while(typeof t=="string")t=a.tR[t]
return t},
qd(a,b){var t,s,r,q,p,o=a.eT,n=o[b]
if(n==null)return A.lv(a,b,!1)
else if(typeof n=="number"){t=n
s=A.ev(a,5,"#")
r=A.lx(t)
for(q=0;q<t;++q)r[q]=s
p=A.eu(a,b,r)
o[b]=p
return p}else return n},
qc(a,b){return A.o2(a.tR,b)},
qb(a,b){return A.o2(a.eT,b)},
lv(a,b,c){var t,s=a.eC,r=s.get(b)
if(r!=null)return r
t=A.nV(A.nT(a,null,b,!1))
s.set(b,t)
return t},
ew(a,b,c){var t,s,r=b.z
if(r==null)r=b.z=new Map()
t=r.get(c)
if(t!=null)return t
s=A.nV(A.nT(a,b,c,!0))
r.set(c,s)
return s},
o1(a,b,c){var t,s,r,q=b.Q
if(q==null)q=b.Q=new Map()
t=c.as
s=q.get(t)
if(s!=null)return s
r=A.mI(a,b,c.w===9?c.y:[c])
q.set(t,r)
return r},
bW(a,b){b.a=A.qs
b.b=A.qt
return b},
ev(a,b,c){var t,s,r=a.eC.get(c)
if(r!=null)return r
t=new A.be(null,null)
t.w=b
t.as=c
s=A.bW(a,t)
a.eC.set(c,s)
return s},
o_(a,b,c){var t,s=b.as+"?",r=a.eC.get(s)
if(r!=null)return r
t=A.q9(a,b,s,c)
a.eC.set(s,t)
return t},
q9(a,b,c,d){var t,s,r
if(d){t=b.w
s=!0
if(!A.ct(b))if(!(b===u.f||b===u.T))if(t!==6)s=t===7&&A.dd(b.x)
if(s)return b
else if(t===1)return u.f}r=new A.be(null,null)
r.w=6
r.x=b
r.as=c
return A.bW(a,r)},
nZ(a,b,c){var t,s=b.as+"/",r=a.eC.get(s)
if(r!=null)return r
t=A.q7(a,b,s,c)
a.eC.set(s,t)
return t},
q7(a,b,c,d){var t,s
if(d){t=b.w
if(A.ct(b)||b===u.K)return b
else if(t===1)return A.eu(a,"nn",[b])
else if(b===u.f||b===u.T)return u.eH}s=new A.be(null,null)
s.w=7
s.x=b
s.as=c
return A.bW(a,s)},
qa(a,b){var t,s,r=""+b+"^",q=a.eC.get(r)
if(q!=null)return q
t=new A.be(null,null)
t.w=13
t.x=b
t.as=r
s=A.bW(a,t)
a.eC.set(r,s)
return s},
et(a){var t,s,r,q=a.length
for(t="",s="",r=0;r<q;++r,s=",")t+=s+a[r].as
return t},
q6(a){var t,s,r,q,p,o=a.length
for(t="",s="",r=0;r<o;r+=3,s=","){q=a[r]
p=a[r+1]?"!":":"
t+=s+q+p+a[r+2].as}return t},
eu(a,b,c){var t,s,r,q=b
if(c.length>0)q+="<"+A.et(c)+">"
t=a.eC.get(q)
if(t!=null)return t
s=new A.be(null,null)
s.w=8
s.x=b
s.y=c
if(c.length>0)s.c=c[0]
s.as=q
r=A.bW(a,s)
a.eC.set(q,r)
return r},
mI(a,b,c){var t,s,r,q,p,o
if(b.w===9){t=b.x
s=b.y.concat(c)}else{s=c
t=b}r=t.as+(";<"+A.et(s)+">")
q=a.eC.get(r)
if(q!=null)return q
p=new A.be(null,null)
p.w=9
p.x=t
p.y=s
p.as=r
o=A.bW(a,p)
a.eC.set(r,o)
return o},
o0(a,b,c){var t,s,r="+"+(b+"("+A.et(c)+")"),q=a.eC.get(r)
if(q!=null)return q
t=new A.be(null,null)
t.w=10
t.x=b
t.y=c
t.as=r
s=A.bW(a,t)
a.eC.set(r,s)
return s},
nY(a,b,c){var t,s,r,q,p,o=b.as,n=c.a,m=n.length,l=c.b,k=l.length,j=c.c,i=j.length,h="("+A.et(n)
if(k>0){t=m>0?",":""
h+=t+"["+A.et(l)+"]"}if(i>0){t=m>0?",":""
h+=t+"{"+A.q6(j)+"}"}s=o+(h+")")
r=a.eC.get(s)
if(r!=null)return r
q=new A.be(null,null)
q.w=11
q.x=b
q.y=c
q.as=s
p=A.bW(a,q)
a.eC.set(s,p)
return p},
mJ(a,b,c,d){var t,s=b.as+("<"+A.et(c)+">"),r=a.eC.get(s)
if(r!=null)return r
t=A.q8(a,b,c,s,d)
a.eC.set(s,t)
return t},
q8(a,b,c,d,e){var t,s,r,q,p,o,n,m
if(e){t=c.length
s=A.lx(t)
for(r=0,q=0;q<t;++q){p=c[q]
if(p.w===1){s[q]=p;++r}}if(r>0){o=A.bY(a,b,s,0)
n=A.da(a,c,s,0)
return A.mJ(a,o,n,c!==n)}}m=new A.be(null,null)
m.w=12
m.x=b
m.y=c
m.as=d
return A.bW(a,m)},
nT(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
nV(a){var t,s,r,q,p,o,n,m=a.r,l=a.s
for(t=m.length,s=0;s<t;){r=m.charCodeAt(s)
if(r>=48&&r<=57)s=A.q_(s+1,r,m,l)
else if((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124)s=A.nU(a,s,m,l,!1)
else if(r===46)s=A.nU(a,s,m,l,!0)
else{++s
switch(r){case 44:break
case 58:l.push(!1)
break
case 33:l.push(!0)
break
case 59:l.push(A.cm(a.u,a.e,l.pop()))
break
case 94:l.push(A.qa(a.u,l.pop()))
break
case 35:l.push(A.ev(a.u,5,"#"))
break
case 64:l.push(A.ev(a.u,2,"@"))
break
case 126:l.push(A.ev(a.u,3,"~"))
break
case 60:l.push(a.p)
a.p=l.length
break
case 62:A.q1(a,l)
break
case 38:A.q0(a,l)
break
case 63:q=a.u
l.push(A.o_(q,A.cm(q,a.e,l.pop()),a.n))
break
case 47:q=a.u
l.push(A.nZ(q,A.cm(q,a.e,l.pop()),a.n))
break
case 40:l.push(-3)
l.push(a.p)
a.p=l.length
break
case 41:A.pZ(a,l)
break
case 91:l.push(a.p)
a.p=l.length
break
case 93:p=l.splice(a.p)
A.nW(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-1)
break
case 123:l.push(a.p)
a.p=l.length
break
case 125:p=l.splice(a.p)
A.q3(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-2)
break
case 43:o=m.indexOf("(",s)
l.push(m.substring(s,o))
l.push(-4)
l.push(a.p)
a.p=l.length
s=o+1
break
default:throw"Bad character "+r}}}n=l.pop()
return A.cm(a.u,a.e,n)},
q_(a,b,c,d){var t,s,r=b-48
for(t=c.length;a<t;++a){s=c.charCodeAt(a)
if(!(s>=48&&s<=57))break
r=r*10+(s-48)}d.push(r)
return a},
nU(a,b,c,d,e){var t,s,r,q,p,o,n=b+1
for(t=c.length;n<t;++n){s=c.charCodeAt(n)
if(s===46){if(e)break
e=!0}else{if(!((((s|32)>>>0)-97&65535)<26||s===95||s===36||s===124))r=s>=48&&s<=57
else r=!0
if(!r)break}}q=c.substring(b,n)
if(e){t=a.u
p=a.e
if(p.w===9)p=p.x
o=A.qe(t,p.x)[q]
if(o==null)A.C('No "'+q+'" in "'+A.pK(p)+'"')
d.push(A.ew(t,p,o))}else d.push(q)
return n},
q1(a,b){var t,s=a.u,r=A.nS(a,b),q=b.pop()
if(typeof q=="string")b.push(A.eu(s,q,r))
else{t=A.cm(s,a.e,q)
switch(t.w){case 11:b.push(A.mJ(s,t,r,a.n))
break
default:b.push(A.mI(s,t,r))
break}}},
pZ(a,b){var t,s,r,q=a.u,p=b.pop(),o=null,n=null
if(typeof p=="number")switch(p){case-1:o=b.pop()
break
case-2:n=b.pop()
break
default:b.push(p)
break}else b.push(p)
t=A.nS(a,b)
p=b.pop()
switch(p){case-3:p=b.pop()
if(o==null)o=q.sEA
if(n==null)n=q.sEA
s=A.cm(q,a.e,p)
r=new A.fv()
r.a=t
r.b=o
r.c=n
b.push(A.nY(q,s,r))
return
case-4:b.push(A.o0(q,b.pop(),t))
return
default:throw A.d(A.eG("Unexpected state under `()`: "+A.w(p)))}},
q0(a,b){var t=b.pop()
if(0===t){b.push(A.ev(a.u,1,"0&"))
return}if(1===t){b.push(A.ev(a.u,4,"1&"))
return}throw A.d(A.eG("Unexpected extended operation "+A.w(t)))},
nS(a,b){var t=b.splice(a.p)
A.nW(a.u,a.e,t)
a.p=b.pop()
return t},
cm(a,b,c){if(typeof c=="string")return A.eu(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.q2(a,b,c)}else return c},
nW(a,b,c){var t,s=c.length
for(t=0;t<s;++t)c[t]=A.cm(a,b,c[t])},
q3(a,b,c){var t,s=c.length
for(t=2;t<s;t+=3)c[t]=A.cm(a,b,c[t])},
q2(a,b,c){var t,s,r=b.w
if(r===9){if(c===0)return b.x
t=b.y
s=t.length
if(c<=s)return t[c-1]
c-=s
b=b.x
r=b.w}else if(c===0)return b
if(r!==8)throw A.d(A.eG("Indexed base must be an interface type"))
t=b.y
if(c<=t.length)return t[c-1]
throw A.d(A.eG("Bad index "+c+" for "+b.j(0)))},
op(a,b,c){var t,s=b.d
if(s==null)s=b.d=new Map()
t=s.get(c)
if(t==null){t=A.ag(a,b,null,c,null)
s.set(c,t)}return t},
ag(a,b,c,d,e){var t,s,r,q,p,o,n,m,l,k,j
if(b===d)return!0
if(A.ct(d))return!0
t=b.w
if(t===4)return!0
if(A.ct(b))return!1
if(b.w===1)return!0
s=t===13
if(s)if(A.ag(a,c[b.x],c,d,e))return!0
r=d.w
q=u.f
if(b===q||b===u.T){if(r===7)return A.ag(a,b,c,d.x,e)
return d===q||d===u.T||r===6}if(d===u.K){if(t===7)return A.ag(a,b.x,c,d,e)
return t!==6}if(t===7){if(!A.ag(a,b.x,c,d,e))return!1
return A.ag(a,A.my(a,b),c,d,e)}if(t===6)return A.ag(a,q,c,d,e)&&A.ag(a,b.x,c,d,e)
if(r===7){if(A.ag(a,b,c,d.x,e))return!0
return A.ag(a,b,c,A.my(a,d),e)}if(r===6)return A.ag(a,b,c,q,e)||A.ag(a,b,c,d.x,e)
if(s)return!1
q=t!==11
if((!q||t===12)&&d===u.Z)return!0
p=t===10
if(p&&d===u.fl)return!0
if(r===12){if(b===u.cj)return!0
if(t!==12)return!1
o=b.y
n=d.y
m=o.length
if(m!==n.length)return!1
c=c==null?o:o.concat(c)
e=e==null?n:n.concat(e)
for(l=0;l<m;++l){k=o[l]
j=n[l]
if(!A.ag(a,k,c,j,e)||!A.ag(a,j,e,k,c))return!1}return A.oa(a,b.x,c,d.x,e)}if(r===11){if(b===u.cj)return!0
if(q)return!1
return A.oa(a,b,c,d,e)}if(t===8){if(r!==8)return!1
return A.qy(a,b,c,d,e)}if(p&&r===10)return A.qD(a,b,c,d,e)
return!1},
oa(a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
if(!A.ag(a2,a3.x,a4,a5.x,a6))return!1
t=a3.y
s=a5.y
r=t.a
q=s.a
p=r.length
o=q.length
if(p>o)return!1
n=o-p
m=t.b
l=s.b
k=m.length
j=l.length
if(p+k<o+j)return!1
for(i=0;i<p;++i){h=r[i]
if(!A.ag(a2,q[i],a6,h,a4))return!1}for(i=0;i<n;++i){h=m[i]
if(!A.ag(a2,q[p+i],a6,h,a4))return!1}for(i=0;i<j;++i){h=m[n+i]
if(!A.ag(a2,l[i],a6,h,a4))return!1}g=t.c
f=s.c
e=g.length
d=f.length
for(c=0,b=0;b<d;b+=3){a=f[b]
for(;;){if(c>=e)return!1
a0=g[c]
c+=3
if(a<a0)return!1
a1=g[c-2]
if(a0<a){if(a1)return!1
continue}h=f[b+1]
if(a1&&!h)return!1
h=g[c-1]
if(!A.ag(a2,f[b+2],a6,h,a4))return!1
break}}while(c<e){if(g[c+1])return!1
c+=3}return!0},
qy(a,b,c,d,e){var t,s,r,q,p,o=b.x,n=d.x
while(o!==n){t=a.tR[o]
if(t==null)return!1
if(typeof t=="string"){o=t
continue}s=t[n]
if(s==null)return!1
r=s.length
q=r>0?new Array(r):v.typeUniverse.sEA
for(p=0;p<r;++p)q[p]=A.ew(a,b,s[p])
return A.o3(a,q,null,c,d.y,e)}return A.o3(a,b.y,null,c,d.y,e)},
o3(a,b,c,d,e,f){var t,s=b.length
for(t=0;t<s;++t)if(!A.ag(a,b[t],d,e[t],f))return!1
return!0},
qD(a,b,c,d,e){var t,s=b.y,r=d.y,q=s.length
if(q!==r.length)return!1
if(b.x!==d.x)return!1
for(t=0;t<q;++t)if(!A.ag(a,s[t],c,r[t],e))return!1
return!0},
dd(a){var t=a.w,s=!0
if(!(a===u.f||a===u.T))if(!A.ct(a))if(t!==6)s=t===7&&A.dd(a.x)
return s},
ct(a){var t=a.w
return t===2||t===3||t===4||t===5||a===u.U},
o2(a,b){var t,s,r=Object.keys(b),q=r.length
for(t=0;t<q;++t){s=r[t]
a[s]=b[s]}},
lx(a){return a>0?new Array(a):v.typeUniverse.sEA},
be:function be(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
fv:function fv(){this.c=this.b=this.a=null},
fy:function fy(a){this.a=a},
fu:function fu(){},
d7:function d7(a){this.a=a},
nX(a,b,c){return 0},
es:function es(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
cp:function cp(a,b){this.a=a
this.$ti=b},
nu(a,b){return new A.bb(a.h("@<0>").Z(b).h("bb<1,2>"))},
mv(a,b,c){return b.h("@<0>").Z(c).h("mu<1,2>").a(A.oh(a,new A.bb(b.h("@<0>").Z(c).h("bb<1,2>"))))},
px(a,b){return new A.bb(a.h("@<0>").Z(b).h("bb<1,2>"))},
eV(a,b){var t=a.gL(a)
if(t.u())return t.gt()
return null},
pn(a,b){if(a.length===0)return null
return B.a.gA(a)},
py(a,b,c){var t=A.nu(b,c)
a.ab(0,new A.jB(t,b,c))
return t},
jC(a){var t,s
if(A.mV(a))return"{...}"
t=new A.cV("")
try{s={}
B.a.H($.aZ,a)
t.a+="{"
s.a=!0
a.ab(0,new A.jD(s,t))
t.a+="}"}finally{if(0>=$.aZ.length)return A.c($.aZ,-1)
$.aZ.pop()}s=t.a
return s.charCodeAt(0)==0?s:s},
jB:function jB(a,b,c){this.a=a
this.b=b
this.c=c},
L:function L(){},
cP:function cP(){},
jD:function jD(a,b){this.a=a
this.b=b},
ex:function ex(){},
cQ:function cQ(){},
e1:function e1(){},
ch:function ch(){},
d8:function d8(){},
ns(a,b,c){return new A.dz(a,b)},
qm(a){return a.ih()},
pX(a,b){return new A.lj(a,[],A.r1())},
pY(a,b,c){var t,s=new A.cV(""),r=A.pX(s,b)
r.c9(a)
t=s.a
return t.charCodeAt(0)==0?t:t},
eK:function eK(){},
eM:function eM(){},
dz:function dz(a,b){this.a=a
this.b=b},
eZ:function eZ(a,b){this.a=a
this.b=b},
ji:function ji(){},
jj:function jj(a){this.b=a},
lk:function lk(){},
ll:function ll(a,b){this.a=a
this.b=b},
lj:function lj(a,b,c){this.c=a
this.a=b
this.b=c},
e6(a,b){var t=A.pV(a,b)
if(t==null)throw A.d(A.iB("Could not parse BigInt",a))
return t},
nP(a,b){var t,s,r=$.S(),q=a.length,p=4-q%4
if(p===4)p=0
for(t=0,s=0;s<q;++s){t=t*10+a.charCodeAt(s)-48;++p
if(p===4){r=r.q(0,$.n1()).p(0,A.bS(t))
t=0
p=0}}if(b)return r.m(0)
return r},
mG(a){if(48<=a&&a<=57)return a-48
return(a|32)-97+10},
nQ(a,b,c){var t,s,r,q,p,o,n,m=a.length,l=m-b,k=B.c.hw(l/4),j=new Uint16Array(k),i=k-1,h=l-i*4
for(t=b,s=0,r=0;r<h;++r,t=q){q=t+1
if(!(t<m))return A.c(a,t)
p=A.mG(a.charCodeAt(t))
if(p>=16)return null
s=s*16+p}o=i-1
if(!(i>=0&&i<k))return A.c(j,i)
j[i]=s
for(;t<m;o=n){for(s=0,r=0;r<4;++r,t=q){q=t+1
if(!(t>=0&&t<m))return A.c(a,t)
p=A.mG(a.charCodeAt(t))
if(p>=16)return null
s=s*16+p}n=o-1
if(!(o>=0&&o<k))return A.c(j,o)
j[o]=s}if(k===1){if(0>=k)return A.c(j,0)
m=j[0]===0}else m=!1
if(m)return $.S()
m=A.ay(k,j)
return new A.a4(m===0?!1:c,j,m)},
pT(a,b,c){var t,s,r,q=$.S(),p=A.bS(b)
for(t=a.length,s=0;s<t;++s){r=A.mG(a.charCodeAt(s))
if(r>=b)return null
q=q.q(0,p).p(0,A.bS(r))}if(c)return q.m(0)
return q},
pV(a,b){var t,s,r,q,p,o,n,m=null
if(a==="")return m
t=$.oS().ex(a)
if(t==null)return m
s=t.b
r=s.length
if(1>=r)return A.c(s,1)
q=s[1]==="-"
if(4>=r)return A.c(s,4)
p=s[4]
o=s[3]
if(5>=r)return A.c(s,5)
n=s[5]
if(b==null){if(p!=null)return A.nP(p,q)
if(o!=null)return A.nQ(o,2,q)
return m}if(b<2||b>36)throw A.d(A.a8(b,2,36,"radix",m))
if(b===10&&p!=null)return A.nP(p,q)
if(b===16)s=p!=null||n!=null
else s=!1
if(s){if(p==null){n.toString
s=n}else s=p
return A.nQ(s,0,q)}s=p==null?n:p
if(s==null){o.toString
s=o}return A.pT(s,b,q)},
ay(a,b){var t,s=b.length
for(;;){if(a>0){t=a-1
if(!(t<s))return A.c(b,t)
t=b[t]===0}else t=!1
if(!t)break;--a}return a},
mF(a,b,c,d){var t,s,r,q=new Uint16Array(d),p=c-b
for(t=a.length,s=0;s<p;++s){r=b+s
if(!(r>=0&&r<t))return A.c(a,r)
r=a[r]
if(!(s<d))return A.c(q,s)
q[s]=r}return q},
V(a){var t
if(a===0)return $.S()
if(a===1)return $.ao()
if(a===2)return $.oT()
if(Math.abs(a)<4294967296)return A.bS(B.b.N(a))
t=A.pQ(a)
return t},
bS(a){var t,s,r,q,p=a<0
if(p){if(a===-9223372036854776e3){t=new Uint16Array(4)
t[3]=32768
s=A.ay(4,t)
return new A.a4(s!==0,t,s)}a=-a}if(a<65536){t=new Uint16Array(1)
t[0]=a
s=A.ay(1,t)
return new A.a4(s===0?!1:p,t,s)}if(a<=4294967295){t=new Uint16Array(2)
t[0]=a&65535
t[1]=B.b.aW(a,16)
s=A.ay(2,t)
return new A.a4(s===0?!1:p,t,s)}s=B.b.C(B.b.gb8(a)-1,16)+1
t=new Uint16Array(s)
for(r=0;a!==0;r=q){q=r+1
if(!(r<s))return A.c(t,r)
t[r]=a&65535
a=B.b.C(a,65536)}s=A.ay(s,t)
return new A.a4(s===0?!1:p,t,s)},
pQ(a){var t,s,r,q,p,o,n,m
if(isNaN(a)||a==1/0||a==-1/0)throw A.d(A.b3("Value must be finite: "+a,null))
t=a<0
if(t)a=-a
a=Math.floor(a)
if(a===0)return $.S()
s=$.oR()
for(r=s.$flags|0,q=0;q<8;++q){r&2&&A.R(s)
if(!(q<8))return A.c(s,q)
s[q]=0}r=J.n4(B.by.gen(s))
r.$flags&2&&A.R(r,13)
r.setFloat64(0,a,!0)
p=(s[7]<<4>>>0)+(s[6]>>>4)-1075
o=new Uint16Array(4)
o[0]=(s[1]<<8>>>0)+s[0]
o[1]=(s[3]<<8>>>0)+s[2]
o[2]=(s[5]<<8>>>0)+s[4]
o[3]=s[6]&15|16
n=new A.a4(!1,o,4)
if(p<0)m=n.b0(0,-p)
else m=p>0?n.ak(0,p):n
if(t)return m.m(0)
return m},
mH(a,b,c,d){var t,s,r,q,p
if(b===0)return 0
if(c===0&&d===a)return b
for(t=b-1,s=a.length,r=d.$flags|0;t>=0;--t){q=t+c
if(!(t<s))return A.c(a,t)
p=a[t]
r&2&&A.R(d)
if(!(q>=0&&q<d.length))return A.c(d,q)
d[q]=p}for(t=c-1;t>=0;--t){r&2&&A.R(d)
if(!(t<d.length))return A.c(d,t)
d[t]=0}return b+c},
nN(a,b,c,d){var t,s,r,q,p,o,n,m=B.b.C(c,16),l=B.b.k(c,16),k=16-l,j=B.b.ak(1,k)-1
for(t=b-1,s=a.length,r=d.$flags|0,q=0;t>=0;--t){if(!(t<s))return A.c(a,t)
p=a[t]
o=t+m+1
n=B.b.cK(p,k)
r&2&&A.R(d)
if(!(o>=0&&o<d.length))return A.c(d,o)
d[o]=(n|q)>>>0
q=B.b.ak(p&j,l)}r&2&&A.R(d)
if(!(m>=0&&m<d.length))return A.c(d,m)
d[m]=q},
nI(a,b,c,d){var t,s,r,q=B.b.C(c,16)
if(B.b.k(c,16)===0)return A.mH(a,b,q,d)
t=b+q+1
A.nN(a,b,c,d)
for(s=d.$flags|0,r=q;--r,r>=0;){s&2&&A.R(d)
if(!(r<d.length))return A.c(d,r)
d[r]=0}s=t-1
if(!(s>=0&&s<d.length))return A.c(d,s)
if(d[s]===0)t=s
return t},
pU(a,b,c,d){var t,s,r,q,p,o,n=B.b.C(c,16),m=B.b.k(c,16),l=16-m,k=B.b.ak(1,m)-1,j=a.length
if(!(n>=0&&n<j))return A.c(a,n)
t=B.b.cK(a[n],m)
s=b-n-1
for(r=d.$flags|0,q=0;q<s;++q){p=q+n+1
if(!(p<j))return A.c(a,p)
o=a[p]
p=B.b.ak(o&k,l)
r&2&&A.R(d)
if(!(q<d.length))return A.c(d,q)
d[q]=(p|t)>>>0
t=B.b.cK(o,m)}r&2&&A.R(d)
if(!(s>=0&&s<d.length))return A.c(d,s)
d[s]=t},
la(a,b,c,d){var t,s,r,q,p=b-d
if(p===0)for(t=b-1,s=a.length,r=c.length;t>=0;--t){if(!(t<s))return A.c(a,t)
q=a[t]
if(!(t<r))return A.c(c,t)
p=q-c[t]
if(p!==0)return p}return p},
pR(a,b,c,d,e){var t,s,r,q,p,o
for(t=a.length,s=c.length,r=e.$flags|0,q=0,p=0;p<d;++p){if(!(p<t))return A.c(a,p)
o=a[p]
if(!(p<s))return A.c(c,p)
q+=o+c[p]
r&2&&A.R(e)
if(!(p<e.length))return A.c(e,p)
e[p]=q&65535
q=q>>>16}for(p=d;p<b;++p){if(!(p>=0&&p<t))return A.c(a,p)
q+=a[p]
r&2&&A.R(e)
if(!(p<e.length))return A.c(e,p)
e[p]=q&65535
q=q>>>16}r&2&&A.R(e)
if(!(b>=0&&b<e.length))return A.c(e,b)
e[b]=q},
fs(a,b,c,d,e){var t,s,r,q,p,o
for(t=a.length,s=c.length,r=e.$flags|0,q=0,p=0;p<d;++p){if(!(p<t))return A.c(a,p)
o=a[p]
if(!(p<s))return A.c(c,p)
q+=o-c[p]
r&2&&A.R(e)
if(!(p<e.length))return A.c(e,p)
e[p]=q&65535
q=0-(B.b.aW(q,16)&1)}for(p=d;p<b;++p){if(!(p>=0&&p<t))return A.c(a,p)
q+=a[p]
r&2&&A.R(e)
if(!(p<e.length))return A.c(e,p)
e[p]=q&65535
q=0-(B.b.aW(q,16)&1)}},
nO(a,b,c,d,e,f){var t,s,r,q,p,o,n,m,l
if(a===0)return
for(t=b.length,s=d.length,r=d.$flags|0,q=0;--f,f>=0;e=m,c=p){p=c+1
if(!(c<t))return A.c(b,c)
o=b[c]
if(!(e>=0&&e<s))return A.c(d,e)
n=a*o+d[e]+q
m=e+1
r&2&&A.R(d)
d[e]=n&65535
q=B.b.C(n,65536)}for(;q!==0;e=m){if(!(e>=0&&e<s))return A.c(d,e)
l=d[e]+q
m=e+1
r&2&&A.R(d)
d[e]=l&65535
q=B.b.C(l,65536)}},
pS(a,b,c){var t,s,r,q=b.length
if(!(c>=0&&c<q))return A.c(b,c)
t=b[c]
if(t===a)return 65535
s=c-1
if(!(s>=0&&s<q))return A.c(b,s)
r=B.b.U((t<<16|b[s])>>>0,a)
if(r>65535)return 65535
return r},
cs(a){var t=A.dN(a,null)
if(t!=null)return t
throw A.d(A.iB(a,null))},
G(a){var t=A.bQ(a)
if(t!=null)return t
throw A.d(A.iB("Invalid double",a))},
bM(a,b,c,d){var t,s=J.mr(a,d)
if(a!==0&&b!=null)for(t=0;t<a;++t)s[t]=b
return s},
mw(a,b,c){var t,s=A.i([],c.h("H<0>"))
for(t=J.aJ(a);t.u();)B.a.H(s,c.a(t.gt()))
if(b)return s
s.$flags=1
return s},
x(a,b){var t,s
if(Array.isArray(a))return A.i(a.slice(0),b.h("H<0>"))
t=A.i([],b.h("H<0>"))
for(s=J.aJ(a);s.u();)B.a.H(t,s.gt())
return t},
nv(a,b,c){var t,s=J.np(a,c)
for(t=0;t<a;++t)B.a.D(s,t,b.$1(t))
return s},
c8(a,b){var t=A.mw(a,!1,b)
t.$flags=3
return t},
nE(a){var t
A.aH(0,"start")
t=A.x(a,u.S)
return A.pG(t)},
bd(a,b){return new A.cN(a,A.nr(a,!1,b,!1,!1,""))},
nD(a,b,c){var t=J.aJ(b)
if(!t.u())return a
if(c.length===0){do a+=A.w(t.gt())
while(t.u())}else{a+=A.w(t.gt())
while(t.u())a=a+c+A.w(t.gt())}return a},
aT(a,b,c){var t=A.pI(a,b,c,0,0,0,0,0,!0)
return new A.aD(t==null?new A.hP(a,b,c,0,0,0,0,0).$0():t,0,!0)},
pe(a){var t=Math.abs(a),s=a<0?"-":""
if(t>=1000)return""+a
if(t>=100)return s+"0"+t
if(t>=10)return s+"00"+t
return s+"000"+t},
nl(a){if(a>=100)return""+a
if(a>=10)return"0"+a
return"00"+a},
eN(a){if(a>=10)return""+a
return"0"+a},
i2(a,b,c){return new A.br(b+1000*c+864e8*a)},
nm(a,b,c){var t,s,r
for(t=a.length,s=0;s<t;++s){r=a[s]
if(r.b===b)return r}throw A.d(A.h0(b,"name","No enum value with that name"))},
eO(a){if(typeof a=="number"||A.mO(a)||a==null)return J.bF(a)
if(typeof a=="string")return JSON.stringify(a)
return A.nz(a)},
eG(a){return new A.eF(a)},
b3(a,b){return new A.bo(!1,null,b,a)},
h0(a,b,c){return new A.bo(!0,a,b,c)},
cx(a,b,c){return a},
a8(a,b,c,d,e){return new A.dO(b,c,!0,a,d,"Invalid value")},
nA(a,b,c,d){if(a<b||a>c)throw A.d(A.a8(a,b,c,d,null))
return a},
dP(a,b,c){if(0>a||a>c)throw A.d(A.a8(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.d(A.a8(b,a,c,"end",null))
return b}return c},
aH(a,b){if(a<0)throw A.d(A.a8(a,0,null,b,null))
return a},
eR(a,b,c,d,e){return new A.eQ(b,!0,a,e,"Index out of range")},
ck(a){return new A.e2(a)},
nG(a){return new A.fn(a)},
mA(a){return new A.ci(a)},
ad(a){return new A.eL(a)},
pf(a){return new A.lh(a)},
iB(a,b){return new A.iA(a,b)},
P(a,b,c){if(a<=0)return new A.bs(c.h("bs<0>"))
if(b==null){if(!c.h("0(b)").b(A.og()))throw A.d(A.b3("Generator must be supplied or element type must allow integers","generator"))
b=A.og()}return new A.e9(a,b,c.h("e9<0>"))},
po(a,b,c){var t,s
if(A.mV(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}t=A.i([],u.s)
B.a.H($.aZ,a)
try{A.qH(a,t)}finally{if(0>=$.aZ.length)return A.c($.aZ,-1)
$.aZ.pop()}s=A.nD(b,u.hf.a(t),", ")+c
return s.charCodeAt(0)==0?s:s},
mq(a,b,c){var t,s
if(A.mV(a))return b+"..."+c
t=new A.cV(b)
B.a.H($.aZ,a)
try{s=t
s.a=A.nD(s.a,a,", ")}finally{if(0>=$.aZ.length)return A.c($.aZ,-1)
$.aZ.pop()}t.a+=c
s=t.a
return s.charCodeAt(0)==0?s:s},
pW(a){return A.D(a)},
qH(a,b){var t,s,r,q,p,o,n,m=a.gL(a),l=0,k=0
for(;;){if(!(l<80||k<3))break
if(!m.u())return
t=A.w(m.gt())
B.a.H(b,t)
l+=t.length+2;++k}if(!m.u()){if(k<=5)return
if(0>=b.length)return A.c(b,-1)
s=b.pop()
if(0>=b.length)return A.c(b,-1)
r=b.pop()}else{q=m.gt();++k
if(!m.u()){if(k<=4){B.a.H(b,A.w(q))
return}s=A.w(q)
if(0>=b.length)return A.c(b,-1)
r=b.pop()
l+=s.length+2}else{p=m.gt();++k
for(;m.u();q=p,p=o){o=m.gt();++k
if(k>100){for(;;){if(!(l>75&&k>3))break
if(0>=b.length)return A.c(b,-1)
l-=b.pop().length+2;--k}B.a.H(b,"...")
return}}r=A.w(q)
s=A.w(p)
l+=s.length+r.length+4}}if(k>b.length+2){l+=5
n="..."}else n=null
for(;;){if(!(l>80&&b.length>3))break
if(0>=b.length)return A.c(b,-1)
l-=b.pop().length+2
if(n==null){l+=5
n="..."}}if(n!=null)B.a.H(b,n)
B.a.H(b,r)
B.a.H(b,s)},
nw(a,b,c){var t=A.px(b,c)
t.hp(a)
return t},
fa(a,b,c,d){var t
if(B.a4===c){t=J.b0(a)
b=J.b0(b)
return A.kM(A.bA(A.bA($.fE(),t),b))}if(B.a4===d){t=J.b0(a)
b=J.b0(b)
c=J.b0(c)
return A.kM(A.bA(A.bA(A.bA($.fE(),t),b),c))}t=J.b0(a)
b=J.b0(b)
c=J.b0(c)
d=J.b0(d)
d=A.kM(A.bA(A.bA(A.bA(A.bA($.fE(),t),b),c),d))
return d},
pB(a){var t,s,r=$.fE()
for(t=a.length,s=0;s<a.length;a.length===t||(0,A.fC)(a),++s)r=A.bA(r,J.b0(a[s]))
return A.kM(r)},
a4:function a4(a,b,c){this.a=a
this.b=b
this.c=c},
lb:function lb(){},
lc:function lc(){},
ld:function ld(a,b){this.a=a
this.b=b},
le:function le(a){this.a=a},
hP:function hP(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
aD:function aD(a,b,c){this.a=a
this.b=b
this.c=c},
br:function br(a){this.a=a},
ft:function ft(){},
X:function X(){},
eF:function eF(a){this.a=a},
e0:function e0(){},
bo:function bo(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
dO:function dO(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
eQ:function eQ(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
e2:function e2(a){this.a=a},
fn:function fn(a){this.a=a},
ci:function ci(a){this.a=a},
eL:function eL(a){this.a=a},
fb:function fb(){},
dU:function dU(){},
lh:function lh(a){this.a=a},
iA:function iA(a,b){this.a=a
this.b=b},
eT:function eT(){},
e:function e(){},
e9:function e9(a,b,c){this.a=a
this.b=b
this.$ti=c},
aW:function aW(a,b,c){this.a=a
this.b=b
this.$ti=c},
dK:function dK(){},
Q:function Q(){},
cV:function cV(a){this.a=a},
cG:function cG(){},
h:function h(a,b){this.a=a
this.$ti=b},
aV:function aV(a,b){this.a=a
this.$ti=b},
bi(a){if(!isFinite(a))A.C(B.e)
if(a===0)return"0"
return B.d.dj(B.c.j(A.G(B.c.bo(a,12))),A.bd("\\.0$",!0),"")},
dc(a){var t,s,r=Math.abs(a)
if(r>1e10||B.c.k(a,1)===0||r<1e-10)return A.bi(a)
t=u.S
s=A.eV(A.P(1000,new A.lL(),t).aK(0,new A.lM(a)),t)
if(s==null||s===1)return A.bi(a)
t=a<0?"-":""
return t+"\\frac{"+B.c.a2(r*s)+"}{"+A.w(s)+"}"},
rv(a,b){var t,s,r,q,p,o,n,m,l=b==null?A.dc(a):A.bi(a),k=new A.m_(b)
if(B.d.v(l,".")){t=Math.abs(a)
t=t>1e5||t<0.0001}else t=!0
if(t)return l
s=B.c.N(a)
r=Math.abs(a-s)
q=1/(r*r)
if(q<1000){t=B.c.a2(q)
t=Math.abs(q-t)<1e-8&&k.$4$reciprocal(s,t,a<0,!0)}else t=!1
if(t){k=s===0
t=A.w(k?"":s)
if(a<0)k="-"
else k=k?"":"+"
return t+k+"\\frac{1}{\\sqrt{"+B.c.a2(q)+"}}"}p=a*a
t=B.c.a2(p)
if(Math.abs(p-t)>1e-8){t=u.S
o=A.eV(A.P(101,new A.lY(),t).aK(0,new A.lZ(a,k)),t)
if(o==null)return l
n=a-o
k=n<0?"-":"+"
return A.w(o)+k+A.md(B.c.a2(n*n))}m=a<0
if(!k.$3(0,t,m))return l
k=m?"-":""
return k+A.md(t)},
md(a){var t,s,r
if(a===0)return"0"
t=A.P(Math.min(1000,B.c.d9(Math.sqrt(a))),new A.me(),u.S).aK(0,new A.mf(a))
s=t.gA(t)
r=B.b.U(a,s*s)
if(r===1)return B.b.j(s)
return A.w(s===1?"":s)+"\\sqrt{"+r+"}"},
by(a){var t,s,r=A.o(a).h("O<1>")
r=new A.O(a,r).cf(0,r.h("k(r.E)").a(new A.k0()))
r=A.x(r,r.$ti.h("e.E"))
t=A.o(r).h("O<1>")
s=t.h("l<r.E,a>")
r=A.x(new A.l(new A.O(r,t),t.h("a(r.E)").a(A.r7()),s),s.h("r.E"))
return new A.bP(r)},
k4(a,b){var t,s,r,q
if(!a.gdq())return A.by(A.i([b.b5(a,null).ai().gag()],u.n))
t=a.a
if(t==="x")return A.by(A.i([0,1],u.n))
s=a.b
r=A.k4(B.a.gB(s),b)
if(t==="group")return r
if(t==="neg")return r.aI(A.by(A.i([-1],u.n)))
q=A.k4(B.a.gA(s),b)
A:{if("+"===t){t=r.eq(q,1)
break A}if("-"===t){t=r.eq(q,-1)
break A}if("*"===t||"implicit"===t){t=r.aI(q)
break A}if("/"===t&&q.a.length-1===0){t=r.aI(A.by(A.i([1/q.P(0)],u.n)))
break A}if("^"===t&&q.a.length-1<=0&&B.c.k(q.P(0),1)===0&&q.P(0)>=0&&q.P(0)<=4){t=A.P(B.c.N(q.P(0)),null,u.z).J(0,A.by(A.i([1],u.n)),new A.k5(r),u.aD)
break A}t=A.C(B.ag)}return t},
lL:function lL(){},
lM:function lM(a){this.a=a},
m_:function m_(a){this.a=a},
m0:function m0(a){this.a=a},
lY:function lY(){},
lZ:function lZ(a,b){this.a=a
this.b=b},
me:function me(){},
mf:function mf(a){this.a=a},
bP:function bP(a){this.a=a},
k0:function k0(){},
k1:function k1(a){this.a=a},
k2:function k2(){},
k3:function k3(a,b,c){this.a=a
this.b=b
this.c=c},
k5:function k5(a){this.a=a},
kj:function kj(a){this.a=a},
kh:function kh(a){this.a=a},
ki:function ki(a){this.a=a},
k6:function k6(a){this.a=a},
k7:function k7(a){this.a=a},
k8:function k8(a){this.a=a},
kc:function kc(a){this.a=a},
ka:function ka(a){this.a=a},
kb:function kb(a){this.a=a},
k9:function k9(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
kd:function kd(){},
kg:function kg(a){this.a=a},
ke:function ke(a,b,c){this.a=a
this.b=b
this.c=c},
kf:function kf(a,b,c){this.a=a
this.b=b
this.c=c},
cw:function cw(a){this.a=a},
fI:function fI(a,b){this.a=a
this.b=b},
fJ:function fJ(a,b){this.a=a
this.b=b},
fH:function fH(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
h_:function h_(){},
fK:function fK(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
fY:function fY(a){this.a=a},
fZ:function fZ(a){this.a=a},
fL:function fL(){},
fM:function fM(){},
fQ:function fQ(){},
fR:function fR(a){this.a=a},
fS:function fS(a){this.a=a},
fT:function fT(){},
fU:function fU(){},
fV:function fV(){},
fW:function fW(){},
fX:function fX(){},
fN:function fN(a){this.a=a},
fO:function fO(a){this.a=a},
fP:function fP(a,b){this.a=a
this.b=b},
rF(a,b,c,d,e){var t,s,r,q,p,o,n,m,l,k,j,i,h=null
if(c){t=Math.exp(b)
s=Math.exp(-b)
A:{r=0===a
q=r
p=h
if(q){p=!d
q=p
o=d
n=!0
m=!0}else{o=h
n=!1
m=!1
q=!1}if(q){q=(t-s)/2
break A}l=1===a
q=l
if(q)if(n)q=p
else{if(m)q=o
else{q=d
o=q
m=!0}p=!1===q
q=p
n=!0}else q=!1
if(q){q=(t+s)/2
break A}if(n)q=p
else{if(m)q=o
else{q=d
o=q
m=!0}p=!1===q
q=p}if(q){q=(t-s)/(t+s)
break A}k=h
if(r){if(m)q=o
else{q=d
o=q
m=!0}k=!0===q
q=k
j=!0}else{j=!1
q=!1}if(q){q=Math.log(b+Math.sqrt(b*b+1))
break A}if(l){if(j)q=k
else{if(m)q=o
else{q=d
o=q
m=!0}k=!0===q
q=k
j=!0}q=q&&b>=1}else q=!1
if(q){q=Math.log(b+Math.sqrt(b*b-1))
break A}if(2===a){if(j)q=k
else{k=!0===(m?o:d)
q=k}q=q&&Math.abs(b)<1}else q=!1
if(q){q=Math.log((1+b)/(1-b))/2
break A}q=A.C(B.W)}return A.al(q)}i=e?1:0.017453292519943295
if(d){q=[A.rp(),A.ro(),A.rq()]
if(!(a>=0&&a<3))return A.c(q,a)
q=q[a].$1(b)
if(typeof q!=="number")return q.I()
return A.al(q/i)}if(a===2&&Math.abs(Math.cos(b*i))<1e-14)throw A.d(B.W)
q=[A.rs(),A.rr(),A.rt()]
if(!(a>=0&&a<3))return A.c(q,a)
return A.al(q[a].$1(b*i))},
av:function av(a,b,c){this.c=a
this.a=b
this.b=c},
jW:function jW(a,b){this.a=a
this.b=b},
ig:function ig(a){this.a=a
this.b=null
this.c=!1},
ij:function ij(){},
ik:function ik(a,b,c){this.a=a
this.b=b
this.c=c},
il:function il(){},
oi(a){var t=u.at
t=A.x(new A.l(B.eJ,u.fQ.a(new A.lK(a)),t),t.h("r.E"))
t.$flags=1
return t},
qV(a){var t,s
u.h.a(a)
t=a.c
if(B.bN.v(0,t))t=""
s=a.d
if(B.bN.v(0,s))s=""
return new A.m(a.a,a.b,t,s)},
ov(a){var t,s,r=A.x(A.pw(a),u.h)
B.a.O(r,A.pv(a))
t=A.o(r)
s=t.h("a3<1,m>")
r=A.x(new A.a3(new A.K(r,t.h("k(1)").a(new A.m1()),t.h("K<1>")),t.h("m(1)").a(A.qS()),s),s.h("e.E"))
r.$flags=1
return r},
of(a){return B.a.ez(B.cr,new A.lz(a),new A.lA())},
r5(a,b){var t,s,r
A:{if("hp12c"===a){t=A.oi(!1)
break A}if("hp12c-platinum"===a){t=A.oi(!0)
break A}if("hp15c"===a){t=u.da
s=t.h("a3<e.E,a2>")
t=A.x(new A.a3(new A.K(new A.b6(B.eS,t),t.h("k(e.E)").a(new A.lD()),t.h("K<e.E>")),t.h("a2(e.E)").a(new A.lE()),s),s.h("e.E"))
t.$flags=1
t=t
break A}if("ba-ii-plus"===a){t=u.aa
t=A.x(new A.a3(new A.K(B.cl,u.b0.a(new A.lF()),u.bg),u.gN.a(new A.lG()),t),t.h("e.E"))
t.$flags=1
t=t
break A}if("scientific-991"===a){t=A.ov(A.of(b))
s=A.o(t)
r=s.h("l<1,a2>")
t=A.x(new A.l(t,s.h("a2(1)").a(new A.lH()),r),r.h("r.E"))
t.$flags=1
t=t
break A}t=A.C(A.h0(a,null,null))}return t},
r3(a,b){var t,s,r
A.az(a)
A.az(b)
A:{if("hp12c"===a){t=new A.fe(new A.h8(B.cq),new A.kH(),new A.im(),A.bM(20,0,!1,u.i),new A.ds())
t=new A.eP(t,t.gl())
break A}if("hp12c-platinum"===a){t=new A.fd(B.ce,new A.h9(B.cq),new A.kI(),new A.io(),new A.dt(),B.aB)
t=new A.eP(t,t.gl())
break A}if("ba-ii-plus"===a){t=A.i([],u.eL)
s=A.nH()
t=new A.h7(new A.h4(s,new A.ig(t),B.h,B.bB))
break A}if("scientific-991"===a){t=A.of(b)
t=new A.kv(new A.l5(t,B.bQ,B.bz,t.ghR(),B.aD,B.au,B.au,B.au,B.ao,B.eZ,B.aU))
break A}t=A.C(A.h0(A.ps(a),null,null))}t=new A.lC(t)
if(typeof t=="function")A.C(A.b3("Attempting to rewrap a JS function.",null))
r=function(c,d){return function(e){return c(d,e,arguments.length)}}(A.qk,t)
r[$.fD()]=t
return r},
rk(a,b){var t=A.r5(A.az(a),A.az(b)),s=A.o(t),r=s.h("l<1,ac<j,j>>")
t=A.x(new A.l(t,s.h("ac<j,j>(1)").a(new A.lV()),r),r.h("r.E"))
return B.bu.d6(t,null)},
ru(){var t=u.aB
t=A.x(new A.l(B.cr,u.bD.a(new A.lX()),t),t.h("r.E"))
return B.bu.d6(t,null)},
rm(){var t,s=v.G
A.ly(s.globalThis).rpnKitCreateEngine=A.o9(A.qT())
A.ly(s.globalThis).rpnKitKeys=A.o9(A.qU())
s=A.ly(s.globalThis)
if(typeof A.mQ()=="function")A.C(A.b3("Attempting to rewrap a JS function.",null))
t=function(a,b){return function(){return a(b)}}(A.qj,A.mQ())
t[$.fD()]=A.mQ()
s.rpnKitProfiles=t},
a2:function a2(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
e3:function e3(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
eP:function eP(a,b){this.a=a
this.b=b},
is:function is(){},
it:function it(){},
h7:function h7(a){this.a=a},
lK:function lK(a){this.a=a},
m1:function m1(){},
lz:function lz(a){this.a=a},
lA:function lA(){},
kv:function kv(a){this.a=a},
kw:function kw(a){this.a=a},
kx:function kx(a){this.a=a},
lD:function lD(){},
lE:function lE(){},
lF:function lF(){},
lG:function lG(){},
lH:function lH(){},
lC:function lC(a){this.a=a},
lV:function lV(){},
lX:function lX(){},
cb:function cb(a,b){this.a=a
this.b=b},
h4:function h4(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=$
_.d=c
_.f=_.e=0
_.w=_.r=""
_.Q=_.z=_.y=_.x=!1
_.as=d
_.ax=_.at=null},
h6:function h6(a){this.a=a},
h5:function h5(){},
jS:function jS(a){this.a=a},
jT:function jT(a,b){this.a=a
this.b=b},
jU:function jU(a,b,c){this.a=a
this.b=b
this.c=c},
z:function z(a,b,c,d){var _=this
_.c=a
_.d=b
_.a=c
_.b=d},
h8:function h8(a){this.a=a},
hc:function hc(a){this.a=a},
hd:function hd(a,b){this.a=a
this.b=b},
hf:function hf(a,b){this.a=a
this.b=b},
hh:function hh(a,b){this.a=a
this.b=b},
h9:function h9(a){this.a=a},
ha:function ha(a){this.a=a},
hb:function hb(a,b){this.a=a
this.b=b},
he:function he(a,b){this.a=a
this.b=b},
hg:function hg(a,b){this.a=a
this.b=b},
u:function u(a,b,c,d,e){var _=this
_.c=a
_.d=b
_.e=c
_.a=d
_.b=e},
ba(a){return Math.abs(a)<1e-99?0:B.c.cW(a,-9999999999e90,9999999999e90)},
aB(a,b){var t,s,r=a*b,q=!0
if(r!==0)if(isFinite(r))q=Math.abs(r)<=9007199254740991&&B.c.k(a,1)===0&&B.c.k(b,1)===0
if(q)return r
t=A.dh(a)
s=A.dh(b)
return A.nf(A.G(t.a.q(0,s.a).j(0)+"e"+(t.b+s.b)))},
ng(a,b){if(b===0)return 0/0
return A.nf(a/b)},
nf(a){var t
if(!isFinite(a)||Math.abs(a)>=1e10)return a
t=B.c.c6(a)
return t!==0&&Math.abs(a-t)<=Math.abs(a)*23e-17?t:a},
ni(a){var t,s,r,q,p,o
A.t(a)
if(isNaN(a))return a
if(!isFinite(a)||a===0)return A.ba(a)
t=A.dh(a)
s=t.a
r=s.a
q=(r?s.m(0):s).j(0).length-10
if(q<=0)return A.ba(a)
p=A.V(10).ad(q)
if(r)s=s.m(0)
o=A.G(s.p(0,p.b0(0,1)).U(0,p).j(0)+"e"+(t.b+q))
return A.ba(J.J(a)*o)},
p5(a,b){var t=A.aS(a,b),s=A.dh(t),r=s.a,q=(r.a?r.m(0):r).j(0).length-13
if(q<=0)return t
return A.G(r.U(0,A.V(10).ad(q)).j(0)+"e"+(s.b+q))},
aS(a,b){var t,s,r,q,p=a+b
if(p===0||a===0||b===0||!isFinite(p))return p
if(Math.abs(a)<1e14&&Math.abs(b)<1e14&&B.c.k(a,1)===0&&B.c.k(b,1)===0)return p
t=A.dh(a)
s=A.dh(b)
r=Math.min(t.b,s.b)
q=new A.hk(r)
return A.G(J.eD(q.$1(t),q.$1(s)).j(0)+"e"+A.w(r))},
dh(a){var t=B.c.c8(a).split("e"),s=A.i(B.a.gB(t).split("."),u.s),r=A.e6(B.a.aT(s),null),q=A.cs(B.a.gA(t))
return new A.d_(r,q-(s.length===1?0:B.a.gA(s).length))},
hl(a,b){var t,s,r,q=B.c.j(Math.abs(a)).split(".")
if(q.length!==2||B.a.gA(q).length!==b+1||!B.d.aX(B.a.gA(q),"5")||B.d.v(B.a.gA(q),"e"))return B.c.bD(a,b)
t=B.d.ac(A.e6(B.a.gB(q)+B.d.Y(B.a.gA(q),0,b),null).p(0,$.ao()).j(0),b+1,"0")
s=a<0?"-":""
if(b===0)return s+t
r=t.length-b
return s+B.d.Y(t,0,r)+"."+B.d.ah(t,r)},
p7(a,b,c){var t,s,r,q,p,o,n,m,l=Math.abs(a),k=!0
if(!c)if(!(l>=1e10))k=a!==0&&l<5e-10
if(k){t=B.c.bn(a,9).split("e")
k=B.a.gB(t)
s=B.d.Y(k,0,a<0?9:8)
r=A.cs(B.a.gA(t))
q=r<0?"-":""
return s+"E"+q+B.d.ac(B.b.j(Math.abs(r)),2,"0")}p=10-B.b.j(B.c.N(l)).length
o=l===0||l>=0.5?0:A.P(10,null,u.z).ey(0,new A.hm(l))
k=a===0?0:a
n=A.hl(k,Math.min(Math.max(b,A.D(o)),p))
k=a<0?1:0
m=B.d.v(n,".")?1:0
if(n.length-k-m<=10)return n
return A.hl(a,Math.max(0,p-1))},
hk:function hk(a){this.a=a},
hm:function hm(a){this.a=a},
p8(a){return Math.abs(A.t(a))>9999999999e90},
di(a){return Math.abs(a)<1e-99?0:B.c.cW(a,-9999999999e90,9999999999e90)},
bl(a,b){var t,s,r=a*b,q=!0
if(r!==0)if(isFinite(r))q=B.c.k(a,1)===0&&B.c.k(b,1)===0
if(q)return r
t=A.hi(a)
s=A.hi(b)
return A.ne(A.G(t.a.q(0,s.a).j(0)+"e"+(t.b+s.b)))},
p6(a,b){if(b===0)return 0/0
return A.ne(a/b)},
ne(a){var t
if(!isFinite(a)||Math.abs(a)>=1e10)return a
t=B.c.c6(a)
return t!==0&&Math.abs(a-t)<=Math.abs(a)*23e-17?t:a},
bG(a,b){var t,s,r,q,p=a+b
if(p===0||a===0||b===0||!isFinite(p))return p
if(Math.abs(a)<1e14&&Math.abs(b)<1e14&&B.c.k(a,1)===0&&B.c.k(b,1)===0)return p
t=A.hi(a)
s=A.hi(b)
r=Math.min(t.b,s.b)
q=new A.hj(r)
return A.G(J.eD(q.$1(t),q.$1(s)).j(0)+"e"+A.w(r))},
hi(a){var t=B.c.c8(a).split("e"),s=A.i(B.a.gB(t).split("."),u.s),r=A.e6(B.a.aT(s),null),q=A.cs(B.a.gA(t))
return new A.d_(r,q-(s.length===1?0:B.a.gA(s).length))},
mj(a,b){var t,s,r,q=B.c.j(Math.abs(a)).split(".")
if(q.length!==2||B.a.gA(q).length!==b+1||!B.d.aX(B.a.gA(q),"5")||B.d.v(B.a.gA(q),"e"))return B.c.bD(a,b)
t=B.d.ac(A.e6(B.a.gB(q)+B.d.Y(B.a.gA(q),0,b),null).p(0,$.ao()).j(0),b+1,"0")
s=a<0?"-":""
if(b===0)return s+t
r=t.length-b
return s+B.d.Y(t,0,r)+"."+B.d.ah(t,r)},
nh(a,b,c){var t,s,r,q,p,o,n,m=Math.abs(a),l=!0
if(!c)if(!(m>=1e10))l=a!==0&&m<Math.pow(10,-b)/2
if(l){t=B.c.bn(a,9).split("e")
l=B.a.gB(t)
s=B.d.Y(l,0,a<0?9:8)
r=A.cs(B.a.gA(t))
q=r<0?"-":""
return s+"E"+q+B.d.ac(B.b.j(Math.abs(r)),2,"0")}p=10-B.b.j(B.c.N(m)).length
l=a===0?0:a
o=A.mj(l,Math.min(b,p))
l=a<0?1:0
n=B.d.v(o,".")?1:0
if(o.length-l-n<=10)return o
return A.mj(a,Math.max(0,p-1))},
hj:function hj(a){this.a=a},
hn:function hn(){},
bk:function bk(a){this.a=a},
h2:function h2(a,b){this.a=a
this.b=b},
h3:function h3(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
h1:function h1(a,b){this.a=a
this.b=b},
im:function im(){this.a=!1},
ir:function ir(a){this.a=a},
eH:function eH(a,b){this.a=a
this.b=b},
io:function io(){this.a=!1},
ip:function ip(a){this.a=a},
iq:function iq(a,b,c){this.a=a
this.b=b
this.c=c},
dj:function dj(a){this.a=a},
hG:function hG(){},
hH:function hH(){},
hI:function hI(){},
hJ:function hJ(){},
hK:function hK(){},
hL:function hL(a,b,c){this.a=a
this.b=b
this.c=c},
hM:function hM(){},
hN:function hN(a){this.a=a},
hO:function hO(){},
hA:function hA(a,b){this.a=a
this.b=b},
hC:function hC(a){this.a=a},
hE:function hE(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hF:function hF(a,b){this.a=a
this.b=b},
hB:function hB(a){this.a=a},
hD:function hD(a,b,c){this.a=a
this.b=b
this.c=c},
hQ:function hQ(a){this.a=a},
hY:function hY(a){this.a=a},
hS:function hS(a,b){this.a=a
this.b=b},
hZ:function hZ(a){this.a=a},
hR:function hR(){},
hT:function hT(a,b){this.a=a
this.b=b},
hU:function hU(){},
hV:function hV(){},
hW:function hW(){},
hX:function hX(a){this.a=a},
aP:function aP(){},
bc:function bc(a,b,c){this.a=a
this.b=b
this.c=c},
aO:function aO(a){this.a=a},
ce:function ce(a,b){this.a=a
this.b=b},
ow(a,b,c){var t=a.$1(b),s=new A.m2(b,a,t),r=(b===0?1:Math.abs(b))*0.0001,q=c?Math.min(r,0.0009765625):r,p=Math.pow(2,B.c.d9(Math.log(q)/0.6931471805599453)),o=s.$2(p,18)
if(o===0&&t!==0&&p<0.0001)return s.$2(0.0001,18)
return o},
dM:function dM(a,b){this.a=a
this.b=b},
i3:function i3(a,b,c,d,e,f,g,h,i,j){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j},
i5:function i5(a,b,c){this.a=a
this.b=b
this.c=c},
i6:function i6(){},
i9:function i9(a,b){this.a=a
this.b=b},
i4:function i4(a,b){this.a=a
this.b=b},
i7:function i7(a){this.a=a},
i8:function i8(){},
ic:function ic(a,b){this.a=a
this.b=b},
id:function id(a){this.a=a},
ia:function ia(a,b){this.a=a
this.b=b},
ib:function ib(a,b){this.a=a
this.b=b},
ie:function ie(a,b){this.a=a
this.b=b},
m2:function m2(a,b,c){this.a=a
this.b=b
this.c=c},
m3:function m3(a,b,c){this.a=a
this.b=b
this.c=c},
aE(a,b){var t,s,r,q,p,o,n,m=$.oD().ex(a)
if(m==null)throw A.d(B.l)
t=m.b
s=t.length
if(2>=s)return A.c(t,2)
r=t[2]
r.toString
q=B.d.dc(r,".")
p=q<0?0:r.length-q-1
if(3>=s)return A.c(t,3)
s=t[3]
o=A.dN(s==null?"0":s,null)
if(o==null||Math.abs(o)>1000)throw A.d(B.a1)
n=A.e6(A.as(r,".",""),10)
if(1>=t.length)return A.c(t,1)
t=t[1]==="-"?n.m(0):n
t=new A.f(t,o-p,b)
return t.M(t.gG()-b+1)},
r8(a){A.bX(a)
if(!isFinite(a))throw A.d(B.e)
return a},
aF(a,b){return new A.aa(a,b)},
pg(a){var t,s,r,q
if(a.length>300)throw A.d(B.M)
t=A.bd("\\s+",!0)
t=A.as(a,t,"")
t=A.as(t,"\xd7","*")
t=A.as(t,"\xf7","/")
t=A.as(t,"\u2212","-")
t=A.as(t,"\u221a","sqrt")
t=A.as(t,"\u221b","cbrt")
t=A.as(t,">=","\u2265")
t=A.as(t,"<=","\u2264")
s=A.as(t,"**","^")
t=$.oE().bw(0,s)
r=A.v(t)
r=A.c9(t,r.h("j(e.E)").a(new A.ii()),r.h("e.E"),u.R)
q=A.x(r,A.v(r).h("e.E"))
if(q.length===0||B.a.aT(q)!==s)throw A.d(B.l)
if(q.length>150)throw A.d(B.M)
return q},
mz(a){return new A.f(A.V(a),0,52)},
f:function f(a,b,c){this.a=a
this.b=b
this.c=c},
i_:function i_(a){this.a=a},
i0:function i0(a,b){this.a=a
this.b=b},
i1:function i1(a){this.a=a},
f9:function f9(a,b){this.a=a
this.b=b},
f8:function f8(a){this.b=a},
at:function at(a,b){this.a=a
this.b=b},
c1:function c1(a,b,c,d){var _=this
_.c=a
_.d=b
_.a=c
_.b=d},
p:function p(a,b,c){this.a=a
this.b=b
this.c=c},
ko:function ko(){},
kp:function kp(){},
aa:function aa(a,b){var _=this
_.a=a
_.b=b
_.w=_.r=_.f=_.e=_.d=_.c=$},
iI:function iI(){},
iH:function iH(){},
iC:function iC(){},
iD:function iD(){},
iE:function iE(){},
iG:function iG(){},
iF:function iF(){},
ih:function ih(a){this.a=a
this.b=0},
ii:function ii(){},
kq:function kq(a,b){this.a=a
this.b=b},
ku:function ku(a){this.a=a},
kt:function kt(a){this.a=a},
ks:function ks(a){this.a=a},
kr:function kr(){},
oo(a){var t=J.aM(a)
return t.X(a,new A.lP())&&t.X(a,new A.lQ())},
oy(a){var t=u.i,s=A.bv(B.at,0,t).ae(0,1),r=A.v(s)
r=A.c9(s,r.h("a(e.E)").a(new A.m6(a)),r.h("e.E"),t)
s=A.v(r)
t=A.eV(new A.K(r,s.h("k(e.E)").a(new A.m7()),s.h("K<e.E>")),t)
return t==null?0/0:t},
mM(a,b,c){var t,s,r,q=a.$1(b),p=a.$1(c)
if(p===0)return c*100
t=J.eB(q)
if(t.gaq(q)*J.J(p)!==-1)return 0/0
if(c-b<1e-13)return(b+c)*50
s=(b+c)/2
if(s===b||s===c)return s*100
r=a.$1(s)
if(r===0)return s*100
return J.J(r)===t.gaq(q)?A.mM(a,s,c):A.mM(a,b,s)},
lP:function lP(){},
lQ:function lQ(){},
m6:function m6(a){this.a=a},
m7:function m7(){},
ds:function ds(){var _=this
_.e=_.d=_.c=_.b=_.a=0
_.r=_.f=!1},
iz:function iz(a){this.a=a},
iw:function iw(a,b,c){this.a=a
this.b=b
this.c=c},
ix:function ix(){},
on(a){var t=J.aM(a)
return t.X(a,new A.lN())&&t.X(a,new A.lO())},
ox(a){var t=u.i,s=A.bv(B.at,0,t).ae(0,1),r=A.v(s)
r=A.c9(s,r.h("a(e.E)").a(new A.m4(a)),r.h("e.E"),t)
s=A.v(r)
t=A.eV(new A.K(r,s.h("k(e.E)").a(new A.m5()),s.h("K<e.E>")),t)
return t==null?0/0:t},
mL(a,b,c){var t,s,r,q=a.$1(b),p=a.$1(c)
if(p===0)return c*100
t=J.eB(q)
if(t.gaq(q)*J.J(p)!==-1)return 0/0
if(c-b<1e-13)return(b+c)*50
s=(b+c)/2
if(s===b||s===c)return s*100
r=a.$1(s)
if(r===0)return s*100
return J.J(r)===t.gaq(q)?A.mL(a,s,c):A.mL(a,b,s)},
lN:function lN(){},
lO:function lO(){},
m4:function m4(a){this.a=a},
m5:function m5(){},
dt:function dt(){var _=this
_.e=_.d=_.c=_.b=_.a=0
_.r=_.f=!1},
iy:function iy(a){this.a=a},
iu:function iu(a,b,c){this.a=a
this.b=b
this.c=c},
iv:function iv(){},
bJ:function bJ(a,b){this.a=a
this.b=b},
cK:function cK(a,b){this.a=a
this.b=b},
iK:function iK(a){this.a=a},
iL:function iL(){},
iJ:function iJ(a){this.a=a},
iM:function iM(){},
iV:function iV(){},
iW:function iW(){},
iU:function iU(){},
iX:function iX(a){this.a=a},
iY:function iY(a){this.a=a},
iZ:function iZ(a){this.a=a},
j_:function j_(a){this.a=a},
jc:function jc(){},
jd:function jd(){},
je:function je(){},
jf:function jf(){},
j3:function j3(){},
j4:function j4(){},
j5:function j5(){},
j6:function j6(){},
j7:function j7(a){this.a=a},
iP:function iP(a){this.a=a},
iR:function iR(a){this.a=a},
iT:function iT(a){this.a=a},
eg:function eg(a){this.a=a},
ln:function ln(a){this.a=a},
lq:function lq(a){this.a=a},
lt:function lt(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
lr:function lr(){},
iN:function iN(){},
j0:function j0(){},
j1:function j1(){},
j2:function j2(){},
j8:function j8(){},
j9:function j9(){},
ja:function ja(){},
jb:function jb(a){this.a=a},
iO:function iO(a){this.a=a},
iQ:function iQ(a){this.a=a},
iS:function iS(a){this.a=a},
ef:function ef(a){this.a=a},
lm:function lm(a){this.a=a},
lo:function lo(a){this.a=a},
ls:function ls(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
lp:function lp(){},
pv(a){var t=u.ay
t=A.x(new A.l(B.eU,u.h4.a(new A.jk(a)),t),t.h("r.E"))
t.$flags=1
return t},
pw(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=a.d,f=g===B.q
switch(g.a){case 2:t="HOME"
break
case 0:t="MODE"
break
case 1:t="MENU"
break
default:t=null}s=u.C
r=A.i([B.dJ,B.ee,B.e8,B.dQ,new A.m(t,"catalog","",""),B.em],s)
t=A.af(a).v(0,B.N)?"CALC":"Abs"
q=A.af(a).v(0,B.N)?"at(":"abs("
p=a.geB()?"solve":"Rnd("
o=A.af(a).v(0,B.I)?"=":""
n=A.af(a).v(0,B.N)?"\u222bdx":"x\xb3"
m=A.af(a).v(0,B.N)?"integral(":"\xb3"
l=A.af(a).v(0,B.N)?"diff(":"cbrt("
k=A.af(a).v(0,B.a3)?"sum(":""
j=A.af(a).v(0,B.av)?"product(":""
i=A.i([new A.m(t,q,p,o),new A.m(n,m,l,""),new A.m("x","",k,""),new A.m("\u03c0","",j,""),B.dP,B.dE],s)
h=A.af(a).v(0,B.O)?B.cn:new A.l(B.cn,u.h4.a(new A.jl()),u.ay)
t=A.x(r,u.h)
if(!f)B.a.O(t,i)
B.a.O(t,B.eF)
if(f)B.a.O(t,i)
g=g===B.i
if(g)B.a.O(t,h)
B.a.O(t,B.eN)
if(!g)B.a.O(t,h)
return t},
m:function m(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
jk:function jk(a){this.a=a},
jl:function jl(){},
cO:function cO(a,b,c){this.a=a
this.b=b
this.c=c},
jr:function jr(a){this.a=a},
jo:function jo(a,b,c){this.a=a
this.b=b
this.c=c},
jp:function jp(a,b){this.a=a
this.b=b},
jq:function jq(){},
jn:function jn(){},
jz:function jz(a,b){this.a=a
this.b=b},
jy:function jy(a,b,c){this.a=a
this.b=b
this.c=c},
jt:function jt(a){this.a=a},
jx:function jx(a){this.a=a},
ju:function ju(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
jv:function jv(a,b,c){this.a=a
this.b=b
this.c=c},
jw:function jw(){},
js:function js(a,b,c){this.a=a
this.b=b
this.c=c},
f_:function f_(a,b,c){this.a=a
this.b=b
this.c=c},
jL:function jL(a){this.a=a},
jE:function jE(a){this.a=a},
jF:function jF(){},
jG:function jG(){},
jH:function jH(){},
jI:function jI(){},
jJ:function jJ(a){this.a=a},
jK:function jK(a){this.a=a},
dF(a,b,c){var t=A.c8(c,u.a)
if(a<1||b<1||a>4||b>4||t.length!==a*b)A.C(B.af)
return new A.a7(a,b,t)},
aX:function aX(a,b,c){this.c=a
this.a=b
this.b=c},
jM:function jM(){},
b5:function b5(){},
aG:function aG(a){this.a=a},
a7:function a7(a,b,c){this.a=a
this.b=b
this.c=c},
jR:function jR(a){this.a=a},
jN:function jN(a,b){this.a=a
this.b=b},
jO:function jO(a,b){this.a=a
this.b=b},
jP:function jP(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
jQ:function jQ(){},
cW:function cW(a,b){this.a=a
this.b=b},
ho:function ho(a){this.a=a
this.b=$},
hq:function hq(a,b){this.a=a
this.b=b},
hr:function hr(){},
hw:function hw(a){this.a=a},
hy:function hy(a){this.a=a},
hs:function hs(){},
jY:function jY(a){this.a=a
this.b=null},
jZ:function jZ(a){this.a=a},
fd:function fd(a,b,c,d,e,f){var _=this
_.a=$
_.b=a
_.c=b
_.e=_.d=$
_.f=c
_.r=d
_.x=_.w=$
_.y=e
_.z=2
_.Q=!1
_.as=f
_.ay=_.ax=_.at=""
_.ch=!0
_.db=_.cy=_.cx=_.CW=!1},
kk:function kk(a,b){this.a=a
this.b=b
this.c=0},
dR:function dR(a){this.a=a},
kz:function kz(a){this.a=a},
kF:function kF(a,b,c){this.a=a
this.b=b
this.c=c},
kG:function kG(a,b){this.a=a
this.b=b},
kB:function kB(){},
aQ(a){if(a<=8)return 0
return B.b.C(a-8+7-1,7)},
k_:function k_(a,b,c,d,e,f,g){var _=this
_.w=a
_.y=b
_.a=c
_.b=d
_.c=e
_.d=f
_.e=g},
cI:function cI(a,b){this.a=a
this.b=b},
cH:function cH(){},
bR:function bR(){},
aA:function aA(a,b,c){this.a=a
this.b=b
this.c=c},
cX:function cX(a,b){this.a=a
this.b=b},
hp:function hp(a,b){this.a=a
this.b=b},
ht:function ht(a,b){this.a=a
this.b=b},
hu:function hu(){},
hx:function hx(a){this.a=a},
hz:function hz(a){this.a=a},
hv:function hv(){},
fe:function fe(a,b,c,d,e){var _=this
_.a=a
_.c=_.b=$
_.d=b
_.e=c
_.f=$
_.r=d
_.w=e
_.x=2
_.y=!1
_.as=_.Q=_.z=""
_.at=!0
_.CW=_.ch=_.ay=_.ax=!1},
kl:function kl(a,b){this.a=a
this.b=b
this.c=0},
kA:function kA(a){this.a=a},
kE:function kE(a,b,c){this.a=a
this.b=b
this.c=c},
kD:function kD(a,b,c){this.a=a
this.b=b
this.c=c},
kC:function kC(){},
cd:function cd(){},
bp:function bp(a){this.a=a},
bK:function bK(a,b){this.a=a
this.b=b},
jm:function jm(){},
km:function km(a){this.a=a},
kn:function kn(a,b,c){this.a=a
this.b=b
this.c=c},
kH:function kH(){var _=this
_.e=_.d=_.c=_.b=_.a=0
_.f=!1},
aj:function aj(a,b){this.a=a
this.b=b},
fg:function fg(){},
kI:function kI(){var _=this
_.e=_.d=_.c=_.b=_.a=0
_.f=!1},
ai:function ai(a,b){this.a=a
this.b=b},
fh:function fh(){},
F:function F(a,b,c,d,e,f){var _=this
_.c=a
_.d=b
_.e=c
_.f=d
_.a=e
_.b=f},
fl:function fl(a){this.a=a},
kK:function kK(a,b){this.a=a
this.b=b},
kL:function kL(a){this.a=a},
fk:function fk(a){this.a=a},
kJ:function kJ(a,b){this.a=a
this.b=b},
oz(a){var t,s={},r=A.P(321,new A.m8(),u.i)
s.a=null
t=A.i([],u.c0)
r.ab(0,new A.mc(s,a,t))
if(t.length===0)throw A.d(B.X)
return new A.l(t,u.bO.a(new A.m9(new A.mb(a))),u.cP).aj(0,new A.ma())},
d9(a){var t=1+a
return t===1?a:Math.log(t)*(a/(t-1))},
cr(a,b){var t,s
if(a<=-1)return Math.pow(1+a,b)-1
t=b*A.d9(a)
if(Math.abs(t)>0.01)return Math.exp(t)-1
s=Math.exp(t)
return s===1?t:(s-1)*(t/Math.log(s))},
eA(a,b){return a===0?b:-A.cr(a,-b)/a},
m8:function m8(){},
mc:function mc(a,b,c){this.a=a
this.b=b
this.c=c},
mb:function mb(a){this.a=a},
m9:function m9(a){this.a=a},
ma:function ma(){},
e_:function e_(a){this.a=a},
l1:function l1(a){this.a=a},
kZ:function kZ(a,b){this.a=a
this.b=b},
l_:function l_(){},
l0:function l0(){},
l2:function l2(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
kN:function kN(){},
kO:function kO(){},
kP:function kP(a){this.a=a},
kQ:function kQ(){},
kR:function kR(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
kS:function kS(a){this.a=a},
kT:function kT(a,b){this.a=a
this.b=b},
kU:function kU(a,b){this.a=a
this.b=b},
kV:function kV(a){this.a=a},
kW:function kW(){},
kX:function kX(){},
kY:function kY(a){this.a=a},
af(a){var t
A:{if(B.dc===a||B.df===a||B.cQ===a){t=B.hP
break A}if(B.bK===a||B.bD===a||B.bI===a){t=B.hG
break A}if(B.b1===a){t=B.hO
break A}if(B.b3===a){t=B.hB
break A}if(B.bM===a||B.bC===a||B.bJ===a||B.bL===a){t=B.hD
break A}if(B.d2===a){t=B.hJ
break A}if(B.cT===a){t=B.hz
break A}if(B.bF===a){t=B.hR
break A}if(B.b5===a){t=B.hN
break A}if(B.b2===a||B.b_===a){t=B.hS
break A}if(B.bH===a){t=B.hK
break A}if(B.cH===a||B.d_===a||B.cN===a||B.cS===a||B.d1===a||B.cR===a||B.cF===a||B.cY===a||B.da===a||B.cU===a||B.de===a){t=B.hx
break A}if(B.bE===a){t=B.hL
break A}if(B.b4===a||B.bG===a){t=B.hC
break A}if(B.d7===a||B.d5===a||B.d8===a||B.cO===a||B.dg===a||B.cL===a||B.d0===a||B.cI===a||B.cM===a||B.cX===a||B.cZ===a||B.d3===a||B.cW===a||B.d6===a||B.cG===a||B.cK===a||B.d4===a||B.dd===a||B.db===a||B.cJ===a||B.cV===a||B.cP===a||B.d9===a||B.b6===a||B.b0===a){t=B.hv
break A}t=null}return t},
ax:function ax(a,b){this.a=a
this.b=b},
cJ:function cJ(a,b){this.a=a
this.b=b},
bO:function bO(a,b){this.a=a
this.b=b},
cS:function cS(a,b){this.a=a
this.b=b},
q:function q(a,b,c,d){var _=this
_.c=a
_.d=b
_.a=c
_.b=d},
cT:function cT(){},
cD:function cD(){},
cg:function cg(a){this.a=a},
aI:function aI(a,b,c){this.a=a
this.b=b
this.c=c},
l5:function l5(a,b,c,d,e,f,g,h,i,j,k){var _=this
_.a=a
_.c=b
_.d=c
_.e=d
_.f=e
_.r=""
_.w=0
_.x=f
_.y=g
_.z=h
_.Q=i
_.as=j
_.at=k},
l7:function l7(a){this.a=a},
l6:function l6(a){this.a=a},
nH(){return new A.fp(A.nw(new A.l(B.eR,u.bJ.a(new A.l8()),u.cs),u.ca,u.dg))},
al(a){if(isNaN(a))throw A.d(B.W)
if(!isFinite(a)||Math.abs(a)>=1e100)throw A.d(B.an)
return Math.abs(a)<1e-99?0:a},
de(a,b){var t=A.G("1e"+b),s=a*t
if(!isFinite(s)||Math.abs(s)>=1e13)return a
return B.c.c6(A.G(B.c.bo(s,13)))/t},
I:function I(a,b,c,d){var _=this
_.c=a
_.d=b
_.a=c
_.b=d},
l9:function l9(){},
fp:function fp(a){var _=this
_.a=a
_.e=_.d=_.c=_.b=0
_.f=1
_.r=0},
l8:function l8(){},
aN:function aN(a){this.a=a},
ps(a){return a},
o9(a){var t
if(typeof a=="function")throw A.d(A.b3("Attempting to rewrap a JS function.",null))
t=function(b,c){return function(d,e){return b(c,d,e,arguments.length)}}(A.ql,a)
t[$.fD()]=a
return t},
qj(a){return u.Z.a(a).$0()},
qk(a,b,c){u.Z.a(a)
if(A.D(c)>=1)return a.$1(b)
return a.$0()},
ql(a,b,c,d){u.Z.a(a)
A.D(d)
if(d>=2)return a.$2(b,c)
if(d===1)return a.$1(b)
return a.$0()},
or(a,b,c){A.qY(c,u.H,"T","max")
return Math.max(c.a(a),c.a(b))},
rw(a){return Math.sin(A.bX(a))},
r2(a){return Math.cos(A.bX(a))},
rC(a){return Math.tan(A.bX(a))},
qP(a){return Math.acos(a)},
qQ(a){return Math.asin(a)},
qR(a){return Math.atan(a)},
mm(a){var t=1+a
if(t===1)return a
return Math.log(t)*(a/(t-1))},
cA(a,b){var t=b*A.mm(a)
if(Math.abs(t)>0.0001)return Math.exp(t)-1
return t*(1+t*(0.5+t*(0.16666666666666666+t/24)))},
mo(a,b){var t
if(b===1)return 1
if(a===1)return b
t=a-1
if(Math.abs(t)<0.0001)return A.cA(t,b)/t
return(1-Math.pow(a,b))/(1-a)},
ml(a){var t=1+a
if(t===1)return a
return Math.log(t)*(a/(t-1))},
cz(a,b){var t=b*A.ml(a)
if(Math.abs(t)>0.0001)return Math.exp(t)-1
return t*(1+t*(0.5+t*(0.16666666666666666+t/24)))},
mn(a,b){var t
if(b===1)return 1
if(a===1)return b
t=a-1
if(Math.abs(t)<0.0001)return A.cz(t,b)/t
return(1-Math.pow(a,b))/(1-a)}},B={}
var w=[A,J,B]
var $={}
A.ms.prototype={}
J.eU.prototype={
a5(a,b){return a===b},
gT(a){return A.cU(a)},
j(a){return"Instance of '"+A.ff(a)+"'"},
ga4(a){return A.bE(A.mN(this))}}
J.eX.prototype={
j(a){return String(a)},
gT(a){return a?519018:218159},
ga4(a){return A.bE(u.y)},
$iU:1,
$ik:1}
J.dw.prototype={
a5(a,b){return null==b},
j(a){return"null"},
gT(a){return 0},
$iU:1}
J.dy.prototype={$iab:1}
J.bL.prototype={
gT(a){return 0},
j(a){return String(a)}}
J.fc.prototype={}
J.bC.prototype={}
J.b4.prototype={
j(a){var t=a[$.oC()]
if(t==null)t=a[$.fD()]
if(t==null)return this.f8(a)
return"JavaScript function for "+J.bF(t)},
$ibu:1}
J.c4.prototype={
gT(a){return 0},
j(a){return String(a)}}
J.c5.prototype={
gT(a){return 0},
j(a){return String(a)}}
J.H.prototype={
H(a,b){A.o(a).c.a(b)
a.$flags&1&&A.R(a,29)
a.push(b)},
aL(a,b,c){var t,s,r
A.o(a).h("e<1>").a(c)
a.$flags&2&&A.R(a,"setAll")
A.nA(b,0,a.length,"index")
for(t=J.aJ(c);t.u();b=r){s=t.gt()
r=b+1
if(!(b>=0&&b<a.length))return A.c(a,b)
a[b]=s}},
O(a,b){var t
A.o(a).h("e<1>").a(b)
a.$flags&1&&A.R(a,"addAll",2)
if(Array.isArray(b)){this.fe(a,b)
return}for(t=J.aJ(b);t.u();)a.push(t.gt())},
fe(a,b){var t,s
u.gn.a(b)
t=b.length
if(t===0)return
if(a===b)throw A.d(A.ad(a))
for(s=0;s<t;++s)a.push(b[s])},
aE(a){a.$flags&1&&A.R(a,"clear","clear")
a.length=0},
c4(a,b,c){var t=A.o(a)
return new A.l(a,t.Z(c).h("1(2)").a(b),t.h("@<1>").Z(c).h("l<1,2>"))},
W(a,b){var t,s=A.bM(a.length,"",!1,u.R)
for(t=0;t<a.length;++t)this.D(s,t,A.w(a[t]))
return s.join(b)},
aT(a){return this.W(a,"")},
ae(a,b){return A.aR(a,b,null,A.o(a).c)},
bF(a,b){var t=A.o(a)
return new A.bf(a,t.h("k(1)").a(b),t.h("bf<1>"))},
aj(a,b){var t,s,r
A.o(a).h("1(1,1)").a(b)
t=a.length
if(t===0)throw A.d(A.a1())
if(0>=t)return A.c(a,0)
s=a[0]
for(r=1;r<t;++r){s=b.$2(s,a[r])
if(t!==a.length)throw A.d(A.ad(a))}return s},
J(a,b,c,d){var t,s,r
d.a(b)
A.o(a).Z(d).h("1(1,2)").a(c)
t=a.length
for(s=b,r=0;r<t;++r){s=c.$2(s,a[r])
if(a.length!==t)throw A.d(A.ad(a))}return s},
ez(a,b,c){var t,s,r,q=A.o(a)
q.h("k(1)").a(b)
q.h("1()?").a(c)
t=a.length
for(s=0;s<t;++s){r=a[s]
if(b.$1(r))return r
if(a.length!==t)throw A.d(A.ad(a))}q=c.$0()
return q},
R(a,b){if(!(b>=0&&b<a.length))return A.c(a,b)
return a[b]},
ce(a,b,c){if(b<0||b>a.length)throw A.d(A.a8(b,0,a.length,"start",null))
if(c==null)c=a.length
else if(c<b||c>a.length)throw A.d(A.a8(c,b,a.length,"end",null))
if(b===c)return A.i([],A.o(a))
return A.i(a.slice(b,c),A.o(a))},
dA(a,b){return this.ce(a,b,null)},
gB(a){if(a.length>0)return a[0]
throw A.d(A.a1())},
gA(a){var t=a.length
if(t>0)return a[t-1]
throw A.d(A.a1())},
gcb(a){var t=a.length
if(t===1){if(0>=t)return A.c(a,0)
return a[0]}if(t===0)throw A.d(A.a1())
throw A.d(A.pm())},
i2(a,b,c){a.$flags&1&&A.R(a,18)
A.dP(b,c,a.length)
a.splice(b,c-b)},
ap(a,b,c,d,e){var t,s,r,q,p
A.o(a).h("e<1>").a(d)
a.$flags&2&&A.R(a,5)
A.dP(b,c,a.length)
t=c-b
if(t===0)return
A.aH(e,"skipCount")
if(u.j.b(d)){s=d
r=e}else{s=J.eE(d,e).aJ(0,!1)
r=0}q=J.a5(s)
if(r+t>q.gn(s))throw A.d(A.no())
if(r<b)for(p=t-1;p>=0;--p)a[b+p]=q.i(s,r+p)
else for(p=0;p<t;++p)a[b+p]=q.i(s,r+p)},
b_(a,b,c,d){return this.ap(a,b,c,d,0)},
bj(a,b,c,d){var t
A.o(a).h("1?").a(d)
a.$flags&2&&A.R(a,"fillRange")
A.dP(b,c,a.length)
for(t=b;t<c;++t)a[t]=d},
X(a,b){var t,s
A.o(a).h("k(1)").a(b)
t=a.length
for(s=0;s<t;++s){if(b.$1(a[s]))return!0
if(a.length!==t)throw A.d(A.ad(a))}return!1},
eu(a,b){var t,s
A.o(a).h("k(1)").a(b)
t=a.length
for(s=0;s<t;++s){if(!b.$1(a[s]))return!1
if(a.length!==t)throw A.d(A.ad(a))}return!0},
dt(a,b){var t,s,r,q,p,o=A.o(a)
o.h("b(1,1)?").a(b)
a.$flags&2&&A.R(a,"sort")
t=a.length
if(t<2)return
if(b==null)b=J.qv()
if(t===2){s=a[0]
r=a[1]
o=b.$2(s,r)
if(typeof o!=="number")return o.ca()
if(o>0){a[0]=r
a[1]=s}return}q=0
if(o.c.b(null))for(p=0;p<a.length;++p)if(a[p]===void 0){a[p]=null;++q}a.sort(A.r_(b,2))
if(q>0)this.hb(a,q)},
ds(a){return this.dt(a,null)},
hb(a,b){var t,s=a.length
for(;t=s-1,s>0;s=t)if(a[t]===null){a[t]=void 0;--b
if(b===0)break}},
dc(a,b){var t,s=a.length
if(0>=s)return-1
for(t=0;t<s;++t){if(!(t<a.length))return A.c(a,t)
if(J.a6(a[t],b))return t}return-1},
v(a,b){var t
for(t=0;t<a.length;++t)if(J.a6(a[t],b))return!0
return!1},
gV(a){return a.length===0},
gaG(a){return a.length!==0},
j(a){return A.mq(a,"[","]")},
gL(a){return new J.dg(a,a.length,A.o(a).h("dg<1>"))},
gT(a){return A.cU(a)},
gn(a){return a.length},
sn(a,b){a.$flags&1&&A.R(a,"set length","change the length of")
if(b<0)throw A.d(A.a8(b,0,null,"newLength",null))
if(b>a.length)A.o(a).c.a(null)
a.length=b},
i(a,b){if(!(b>=0&&b<a.length))throw A.d(A.lI(a,b))
return a[b]},
D(a,b,c){A.o(a).c.a(c)
a.$flags&2&&A.R(a)
if(!(b>=0&&b<a.length))throw A.d(A.lI(a,b))
a[b]=c},
p(a,b){var t=A.o(a)
t.h("B<1>").a(b)
t=A.x(a,t.c)
this.O(t,b)
return t},
hQ(a,b){var t
A.o(a).h("k(1)").a(b)
if(0>=a.length)return-1
for(t=0;t<a.length;++t)if(b.$1(a[t]))return t
return-1},
hZ(a,b){var t,s
A.o(a).h("k(1)").a(b)
t=a.length-1
if(t<0)return-1
for(s=t;s>=0;--s){if(!(s<a.length))return A.c(a,s)
if(b.$1(a[s]))return s}return-1},
sB(a,b){var t
A.o(a).c.a(b)
t=a.length
if(t===0)throw A.d(A.a1())
a.$flags&2&&A.R(a)
if(0>=t)return A.c(a,0)
a[0]=b},
sA(a,b){var t,s
A.o(a).c.a(b)
t=a.length
if(t===0)throw A.d(A.a1())
s=t-1
a.$flags&2&&A.R(a)
if(!(s>=0))return A.c(a,s)
a[s]=b},
$iA:1,
$ie:1,
$iB:1}
J.eW.prototype={
i7(a){var t,s,r
if(!Array.isArray(a))return null
t=a.$flags|0
if((t&4)!==0)s="const, "
else if((t&2)!==0)s="unmodifiable, "
else s=(t&1)!==0?"fixed, ":""
r="Instance of '"+A.ff(a)+"'"
if(s==="")return r
return r+" ("+s+"length: "+a.length+")"}}
J.jg.prototype={}
J.dg.prototype={
gt(){var t=this.d
return t==null?this.$ti.c.a(t):t},
u(){var t,s=this,r=s.a,q=r.length
if(s.b!==q){r=A.fC(r)
throw A.d(r)}t=s.c
if(t>=q){s.d=null
return!1}s.d=r[t]
s.c=t+1
return!0},
$iN:1}
J.bI.prototype={
K(a,b){var t
A.bX(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){t=this.gbl(b)
if(this.gbl(a)===t)return 0
if(this.gbl(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gbl(a){return a===0?1/a<0:a<0},
ek(a){return Math.abs(a)},
gaq(a){var t
if(a>0)t=1
else t=a<0?-1:a
return t},
N(a){var t
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){t=a<0?Math.ceil(a):Math.floor(a)
return t+0}throw A.d(A.ck(""+a+".toInt()"))},
hw(a){var t,s
if(a>=0){if(a<=2147483647){t=a|0
return a===t?t:t+1}}else if(a>=-2147483648)return a|0
s=Math.ceil(a)
if(isFinite(s))return s
throw A.d(A.ck(""+a+".ceil()"))},
d9(a){var t,s
if(a>=0){if(a<=2147483647)return a|0}else if(a>=-2147483648){t=a|0
return a===t?t:t-1}s=Math.floor(a)
if(isFinite(s))return s
throw A.d(A.ck(""+a+".floor()"))},
a2(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.d(A.ck(""+a+".round()"))},
c6(a){if(a<0)return-Math.round(-a)
else return Math.round(a)},
cW(a,b,c){if(B.b.K(b,c)>0)throw A.d(A.bZ(b))
if(this.K(a,b)<0)return b
if(this.K(a,c)>0)return c
return a},
bD(a,b){var t
if(b<0||b>20)throw A.d(A.a8(b,0,20,"fractionDigits",null))
t=a.toFixed(b)
if(a===0&&this.gbl(a))return"-"+t
return t},
bn(a,b){var t
if(b!=null){if(b>20)throw A.d(A.a8(b,0,20,"fractionDigits",null))
t=a.toExponential(b)}else t=a.toExponential()
if(a===0&&this.gbl(a))return"-"+t
return t},
c8(a){return this.bn(a,null)},
bo(a,b){var t
if(b<1||b>21)throw A.d(A.a8(b,1,21,"precision",null))
t=a.toPrecision(b)
if(a===0&&this.gbl(a))return"-"+t
return t},
dm(a,b){var t,s,r,q,p
if(b<2||b>36)throw A.d(A.a8(b,2,36,"radix",null))
t=a.toString(b)
s=t.length
r=s-1
if(!(r>=0))return A.c(t,r)
if(t.charCodeAt(r)!==41)return t
q=/^([\da-z]+)(?:\.([\da-z]+))?\(e\+(\d+)\)$/.exec(t)
if(q==null)A.C(A.ck("Unexpected toString result: "+t))
s=q.length
if(1>=s)return A.c(q,1)
t=q[1]
if(3>=s)return A.c(q,3)
p=+q[3]
s=q[2]
if(s!=null){t+=s
p-=s.length}return t+B.d.q("0",p)},
j(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gT(a){var t,s,r,q,p=a|0
if(a===p)return p&536870911
t=Math.abs(a)
s=Math.log(t)/0.6931471805599453|0
r=Math.pow(2,s)
q=t<1?t/r:r/t
return((q*9007199254740992|0)+(q*3542243181176521|0))*599197+s*1259&536870911},
m(a){return-a},
p(a,b){return a+b},
k(a,b){var t=a%b
if(t===0)return 0
if(t>0)return t
if(b<0)return t-b
else return t+b},
U(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.ef(a,b)},
C(a,b){return(a|0)===a?a/b|0:this.ef(a,b)},
ef(a,b){var t=a/b
if(t>=-2147483648&&t<=2147483647)return t|0
if(t>0){if(t!==1/0)return Math.floor(t)}else if(t>-1/0)return Math.ceil(t)
throw A.d(A.ck("Result of truncating division is "+A.w(t)+": "+A.w(a)+" ~/ "+b))},
ak(a,b){if(b<0)throw A.d(A.bZ(b))
return b>31?0:a<<b>>>0},
b0(a,b){var t
if(b<0)throw A.d(A.bZ(b))
if(a>0)t=this.cJ(a,b)
else{t=b>31?31:b
t=a>>t>>>0}return t},
aW(a,b){var t
if(a>0)t=this.cJ(a,b)
else{t=b>31?31:b
t=a>>t>>>0}return t},
cK(a,b){if(0>b)throw A.d(A.bZ(b))
return this.cJ(a,b)},
cJ(a,b){return b>31?0:a>>>b},
ga4(a){return A.bE(u.H)},
$iaC:1,
$ia:1,
$iar:1}
J.cM.prototype={
ek(a){return Math.abs(a)},
gaq(a){var t
if(a>0)t=1
else t=a<0?-1:a
return t},
m(a){return-a},
gb8(a){var t,s=a<0?-a-1:a,r=s
for(t=32;r>=4294967296;){r=this.C(r,4294967296)
t+=32}return t-Math.clz32(r)},
dr(a,b){var t=Math.abs(a),s=Math.abs(b)
if(t===0)return s
if(s===0)return t
if(t===1||s===1)return 1
return J.pr(t,s,!1)},
ga4(a){return A.bE(u.S)},
$iU:1,
$ib:1}
J.dx.prototype={
ga4(a){return A.bE(u.i)},
$iU:1}
J.bw.prototype={
cP(a,b,c){var t=b.length
if(c>t)throw A.d(A.a8(c,0,t,null,null))
return new A.fw(b,a,c)},
bw(a,b){return this.cP(a,b,0)},
p(a,b){A.az(b)
return a+b},
aX(a,b){var t=b.length,s=a.length
if(t>s)return!1
return b===this.ah(a,s-t)},
dj(a,b,c){A.nA(0,0,a.length,"startIndex")
return A.rB(a,b,c,0)},
c5(a,b,c,d){var t=A.dP(b,c,a.length)
return A.oA(a,b,t,d)},
dv(a,b,c){var t
if(c<0||c>a.length)throw A.d(A.a8(c,0,a.length,null,null))
t=c+b.length
if(t>a.length)return!1
return b===a.substring(c,t)},
a6(a,b){return this.dv(a,b,0)},
Y(a,b,c){return a.substring(b,A.dP(b,c,a.length))},
ah(a,b){return this.Y(a,b,null)},
eU(a){var t,s,r,q=a.trim(),p=q.length
if(p===0)return q
if(0>=p)return A.c(q,0)
if(q.charCodeAt(0)===133){t=J.pt(q,1)
if(t===p)return""}else t=0
s=p-1
if(!(s>=0))return A.c(q,s)
r=q.charCodeAt(s)===133?J.pu(q,s):p
if(t===0&&r===p)return q
return q.substring(t,r)},
q(a,b){var t,s
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.d(B.dx)
for(t=a,s="";;){if((b&1)===1)s=t+s
b=b>>>1
if(b===0)break
t+=t}return s},
ac(a,b,c){var t=b-a.length
if(t<=0)return a
return this.q(c,t)+a},
eI(a,b,c){var t=b-a.length
if(t<=0)return a
return a+this.q(c,t)},
dc(a,b){var t=a.indexOf(b,0)
return t},
v(a,b){return A.rx(a,b,0)},
K(a,b){var t
A.az(b)
if(a===b)t=0
else t=a<b?-1:1
return t},
j(a){return a},
gT(a){var t,s,r
for(t=a.length,s=0,r=0;r<t;++r){s=s+a.charCodeAt(r)&536870911
s=s+((s&524287)<<10)&536870911
s^=s>>6}s=s+((s&67108863)<<3)&536870911
s^=s>>11
return s+((s&16383)<<15)&536870911},
ga4(a){return A.bE(u.R)},
gn(a){return a.length},
$iU:1,
$iaC:1,
$ijX:1,
$ij:1}
A.bT.prototype={
gL(a){return new A.dk(J.aJ(this.gaC()),A.v(this).h("dk<1,2>"))},
gn(a){return J.b1(this.gaC())},
gV(a){return J.n6(this.gaC())},
gaG(a){return J.n7(this.gaC())},
ae(a,b){var t=A.v(this)
return A.mk(J.eE(this.gaC(),b),t.c,t.y[1])},
R(a,b){return A.v(this).y[1].a(J.fG(this.gaC(),b))},
gB(a){return A.v(this).y[1].a(J.Z(this.gaC()))},
gA(a){return A.v(this).y[1].a(J.p_(this.gaC()))},
j(a){return J.bF(this.gaC())}}
A.dk.prototype={
u(){return this.a.u()},
gt(){return this.$ti.y[1].a(this.a.gt())},
$iN:1}
A.c2.prototype={
gaC(){return this.a}}
A.e8.prototype={$iA:1}
A.e7.prototype={
i(a,b){return this.$ti.y[1].a(J.n(this.a,b))},
D(a,b,c){var t=this.$ti
J.ah(this.a,b,t.c.a(t.y[1].a(c)))},
sn(a,b){J.p1(this.a,b)},
H(a,b){var t=this.$ti
J.oX(this.a,t.c.a(t.y[1].a(b)))},
aL(a,b,c){var t=this.$ti
J.n8(this.a,b,A.mk(t.h("e<2>").a(c),t.y[1],t.c))},
ap(a,b,c,d,e){var t=this.$ti
J.mi(this.a,b,c,A.mk(t.h("e<2>").a(d),t.y[1],t.c),e)},
b_(a,b,c,d){return this.ap(0,b,c,d,0)},
$iA:1,
$iB:1}
A.dl.prototype={
gaC(){return this.a}}
A.dA.prototype={
j(a){return"LateInitializationError: "+this.a}}
A.ky.prototype={}
A.A.prototype={}
A.r.prototype={
gL(a){var t=this
return new A.bx(t,t.gn(t),A.v(t).h("bx<r.E>"))},
ab(a,b){var t,s,r=this
A.v(r).h("~(r.E)").a(b)
t=r.gn(r)
for(s=0;s<t;++s){b.$1(r.R(0,s))
if(t!==r.gn(r))throw A.d(A.ad(r))}},
gV(a){return this.gn(this)===0},
gB(a){if(this.gn(this)===0)throw A.d(A.a1())
return this.R(0,0)},
gA(a){var t=this
if(t.gn(t)===0)throw A.d(A.a1())
return t.R(0,t.gn(t)-1)},
X(a,b){var t,s,r=this
A.v(r).h("k(r.E)").a(b)
t=r.gn(r)
for(s=0;s<t;++s){if(b.$1(r.R(0,s)))return!0
if(t!==r.gn(r))throw A.d(A.ad(r))}return!1},
ey(a,b){var t,s,r,q=this
A.v(q).h("k(r.E)").a(b)
t=q.gn(q)
for(s=0;s<t;++s){r=q.R(0,s)
if(b.$1(r))return r
if(t!==q.gn(q))throw A.d(A.ad(q))}throw A.d(A.a1())},
W(a,b){var t,s,r,q=this,p=q.gn(q)
if(b.length!==0){if(p===0)return""
t=A.w(q.R(0,0))
if(p!==q.gn(q))throw A.d(A.ad(q))
for(s=t,r=1;r<p;++r){s=s+b+A.w(q.R(0,r))
if(p!==q.gn(q))throw A.d(A.ad(q))}return s.charCodeAt(0)==0?s:s}else{for(r=0,s="";r<p;++r){s+=A.w(q.R(0,r))
if(p!==q.gn(q))throw A.d(A.ad(q))}return s.charCodeAt(0)==0?s:s}},
aT(a){return this.W(0,"")},
aK(a,b){return this.f7(0,A.v(this).h("k(r.E)").a(b))},
aj(a,b){var t,s,r,q=this
A.v(q).h("r.E(r.E,r.E)").a(b)
t=q.gn(q)
if(t===0)throw A.d(A.a1())
s=q.R(0,0)
for(r=1;r<t;++r){s=b.$2(s,q.R(0,r))
if(t!==q.gn(q))throw A.d(A.ad(q))}return s},
J(a,b,c,d){var t,s,r,q=this
d.a(b)
A.v(q).Z(d).h("1(1,r.E)").a(c)
t=q.gn(q)
for(s=b,r=0;r<t;++r){s=c.$2(s,q.R(0,r))
if(t!==q.gn(q))throw A.d(A.ad(q))}return s},
ae(a,b){return A.aR(this,b,null,A.v(this).h("r.E"))},
aJ(a,b){var t=A.v(this).h("r.E")
if(b)t=A.x(this,t)
else{t=A.x(this,t)
t.$flags=1
t=t}return t}}
A.dW.prototype={
gfv(){var t=J.b1(this.a),s=this.c
if(s==null||s>t)return t
return s},
ghk(){var t=J.b1(this.a),s=this.b
if(s>t)return t
return s},
gn(a){var t,s=J.b1(this.a),r=this.b
if(r>=s)return 0
t=this.c
if(t==null||t>=s)return s-r
return t-r},
R(a,b){var t=this,s=t.ghk()+b
if(b<0||s>=t.gfv())throw A.d(A.eR(b,t.gn(0),t,null,"index"))
return J.fG(t.a,s)},
ae(a,b){var t,s,r=this
A.aH(b,"count")
t=r.b+b
s=r.c
if(s!=null&&t>=s)return new A.bs(r.$ti.h("bs<1>"))
return A.aR(r.a,t,s,r.$ti.c)},
i5(a,b){var t,s,r,q=this
A.aH(b,"count")
t=q.c
s=q.b
r=s+b
if(t==null)return A.aR(q.a,s,r,q.$ti.c)
else{if(t<r)return q
return A.aR(q.a,s,r,q.$ti.c)}},
aJ(a,b){var t,s,r,q=this,p=q.b,o=q.a,n=J.a5(o),m=n.gn(o),l=q.c
if(l!=null&&l<m)m=l
t=m-p
if(t<=0){o=J.mr(0,q.$ti.c)
return o}s=A.bM(t,n.R(o,p),!1,q.$ti.c)
for(r=1;r<t;++r){B.a.D(s,r,n.R(o,p+r))
if(n.gn(o)<m)throw A.d(A.ad(q))}return s}}
A.bx.prototype={
gt(){var t=this.d
return t==null?this.$ti.c.a(t):t},
u(){var t,s=this,r=s.a,q=J.a5(r),p=q.gn(r)
if(s.b!==p)throw A.d(A.ad(r))
t=s.c
if(t>=p){s.d=null
return!1}s.d=q.R(r,t);++s.c
return!0},
$iN:1}
A.a3.prototype={
gL(a){var t=this.a
return new A.dE(t.gL(t),this.b,A.v(this).h("dE<1,2>"))},
gn(a){var t=this.a
return t.gn(t)},
gV(a){var t=this.a
return t.gV(t)},
gB(a){var t=this.a
return this.b.$1(t.gB(t))},
gA(a){var t=this.a
return this.b.$1(t.gA(t))},
R(a,b){var t=this.a
return this.b.$1(t.R(t,b))}}
A.dn.prototype={$iA:1}
A.dE.prototype={
u(){var t=this,s=t.b
if(s.u()){t.a=t.c.$1(s.gt())
return!0}t.a=null
return!1},
gt(){var t=this.a
return t==null?this.$ti.y[1].a(t):t},
$iN:1}
A.l.prototype={
gn(a){return J.b1(this.a)},
R(a,b){return this.b.$1(J.fG(this.a,b))}}
A.K.prototype={
gL(a){return new A.e4(J.aJ(this.a),this.b,this.$ti.h("e4<1>"))},
c4(a,b,c){var t=this.$ti
return new A.a3(this,t.Z(c).h("1(2)").a(b),t.h("@<1>").Z(c).h("a3<1,2>"))}}
A.e4.prototype={
u(){var t,s
for(t=this.a,s=this.b;t.u();)if(s.$1(t.gt()))return!0
return!1},
gt(){return this.a.gt()},
$iN:1}
A.bt.prototype={
gL(a){return new A.dr(J.aJ(this.a),this.b,B.ca,this.$ti.h("dr<1,2>"))}}
A.dr.prototype={
gt(){var t=this.d
return t==null?this.$ti.y[1].a(t):t},
u(){var t,s,r=this,q=r.c
if(q==null)return!1
for(t=r.a,s=r.b;!q.u();){r.d=null
if(t.u()){r.c=null
q=J.aJ(s.$1(t.gt()))
r.c=q}else return!1}r.d=r.c.gt()
return!0},
$iN:1}
A.cj.prototype={
gL(a){var t=this.a
return new A.dX(t.gL(t),this.b,A.v(this).h("dX<1>"))}}
A.dp.prototype={
gn(a){var t=this.a,s=t.gn(t)
t=this.b
if(s>t)return t
return s},
$iA:1}
A.dX.prototype={
u(){if(--this.b>=0)return this.a.u()
this.b=-1
return!1},
gt(){if(this.b<0){this.$ti.c.a(null)
return null}return this.a.gt()},
$iN:1}
A.dY.prototype={
gL(a){return new A.dZ(J.aJ(this.a),this.b,this.$ti.h("dZ<1>"))}}
A.dZ.prototype={
u(){var t,s=this
if(s.c)return!1
t=s.a
if(!t.u()||!s.b.$1(t.gt())){s.c=!0
return!1}return!0},
gt(){if(this.c){this.$ti.c.a(null)
return null}return this.a.gt()},
$iN:1}
A.bz.prototype={
ae(a,b){A.cx(b,"count",u.S)
A.aH(b,"count")
return new A.bz(this.a,this.b+b,A.v(this).h("bz<1>"))},
gL(a){var t=this.a
return new A.dS(t.gL(t),this.b,A.v(this).h("dS<1>"))}}
A.cF.prototype={
gn(a){var t=this.a,s=t.gn(t)-this.b
if(s>=0)return s
return 0},
ae(a,b){A.cx(b,"count",u.S)
A.aH(b,"count")
return new A.cF(this.a,this.b+b,this.$ti)},
$iA:1}
A.dS.prototype={
u(){var t,s
for(t=this.a,s=0;s<this.b;++s)t.u()
this.b=0
return t.u()},
gt(){return this.a.gt()},
$iN:1}
A.bf.prototype={
gL(a){return new A.dT(J.aJ(this.a),this.b,this.$ti.h("dT<1>"))}}
A.dT.prototype={
u(){var t,s,r=this
if(!r.c){r.c=!0
for(t=r.a,s=r.b;t.u();)if(!s.$1(t.gt()))return!0}return r.a.u()},
gt(){return this.a.gt()},
$iN:1}
A.bs.prototype={
gL(a){return B.ca},
ab(a,b){this.$ti.h("~(1)").a(b)},
gV(a){return!0},
gn(a){return 0},
gB(a){throw A.d(A.a1())},
gA(a){throw A.d(A.a1())},
R(a,b){throw A.d(A.a8(b,0,0,"index",null))},
ey(a,b){this.$ti.h("k(1)").a(b)
throw A.d(A.a1())},
W(a,b){return""},
aT(a){return this.W(0,"")},
aK(a,b){this.$ti.h("k(1)").a(b)
return this},
c4(a,b,c){this.$ti.Z(c).h("1(2)").a(b)
return new A.bs(c.h("bs<0>"))},
aj(a,b){this.$ti.h("1(1,1)").a(b)
throw A.d(A.a1())},
J(a,b,c,d){d.a(b)
this.$ti.Z(d).h("1(1,2)").a(c)
return b},
ae(a,b){A.aH(b,"count")
return this},
aJ(a,b){var t=this.$ti.c
return b?J.np(0,t):J.mr(0,t)},
eR(a){return this.aJ(0,!0)}}
A.dq.prototype={
u(){return!1},
gt(){throw A.d(A.a1())},
$iN:1}
A.b6.prototype={
gbN(){var t,s
for(t=J.aJ(this.a);t.u();){s=t.gt()
if(s!=null)return s}return null},
gV(a){return this.gbN()==null},
gaG(a){return this.gbN()!=null},
gB(a){var t=this.gbN()
return t==null?A.C(A.a1()):t},
gL(a){return new A.dJ(J.aJ(this.a),this.$ti.h("dJ<1>"))}}
A.dJ.prototype={
u(){var t,s
this.b=null
for(t=this.a;t.u();){s=t.gt()
if(s!=null){this.b=s
return!0}}return!1},
gt(){var t=this.b
return t==null?A.C(A.a1()):t},
$iN:1}
A.c3.prototype={
gn(a){return J.b1(this.a)},
gV(a){return J.n6(this.a)},
gaG(a){return J.n7(this.a)},
gB(a){return new A.y(this.b,J.Z(this.a))},
R(a,b){return new A.y(b+this.b,J.fG(this.a,b))},
ae(a,b){A.cx(b,"count",u.S)
A.aH(b,"count")
return new A.c3(J.eE(this.a,b),b+this.b,A.v(this).h("c3<1>"))},
gL(a){return new A.dv(J.aJ(this.a),this.b,A.v(this).h("dv<1>"))}}
A.cE.prototype={
gA(a){var t,s=this.a,r=J.a5(s),q=r.gn(s)
if(q<=0)throw A.d(A.a1())
t=r.gA(s)
if(q!==r.gn(s))throw A.d(A.ad(this))
return new A.y(q-1+this.b,t)},
ae(a,b){A.cx(b,"count",u.S)
A.aH(b,"count")
return new A.cE(J.eE(this.a,b),this.b+b,this.$ti)},
$iA:1}
A.dv.prototype={
u(){if(++this.c>=0&&this.a.u())return!0
this.c=-2
return!1},
gt(){var t=this.c
return t>=0?new A.y(this.b+t,this.a.gt()):A.C(A.a1())},
$iN:1}
A.a_.prototype={
sn(a,b){throw A.d(A.ck("Cannot change the length of a fixed-length list"))},
H(a,b){A.b_(a).h("a_.E").a(b)
throw A.d(A.ck("Cannot add to a fixed-length list"))}}
A.O.prototype={
gn(a){return J.b1(this.a)},
R(a,b){var t=this.a,s=J.a5(t)
return s.R(t,s.gn(t)-1-b)}}
A.ey.prototype={}
A.y.prototype={$r:"+(1,2)",$s:1}
A.bU.prototype={$r:"+amount,frequency(1,2)",$s:2}
A.cY.prototype={$r:"+amount,period(1,2)",$s:3}
A.eh.prototype={$r:"+coefficient,places(1,2)",$s:4}
A.bm.prototype={$r:"+coefficient,power(1,2)",$s:5}
A.cZ.prototype={$r:"+count,value(1,2)",$s:6}
A.ei.prototype={$r:"+denominator,numerator(1,2)",$s:7}
A.d_.prototype={$r:"+digits,exponent(1,2)",$s:8}
A.ej.prototype={$r:"+error,rate(1,2)",$s:9}
A.d0.prototype={$r:"+expression,value(1,2)",$s:10}
A.d1.prototype={$r:"+gauss,kronrod(1,2)",$s:11}
A.d2.prototype={$r:"+left,operation(1,2)",$s:12}
A.ek.prototype={$r:"+left,operator(1,2)",$s:13}
A.d3.prototype={$r:"+left,right(1,2)",$s:14}
A.bV.prototype={$r:"+magnitude,value(1,2)",$s:15}
A.d4.prototype={$r:"+remaining,value(1,2)",$s:16}
A.b7.prototype={$r:"+scale,value(1,2)",$s:17}
A.ap.prototype={$r:"+(1,2,3)",$s:18}
A.cn.prototype={$r:"+balance,elapsed,expense(1,2,3)",$s:19}
A.d5.prototype={$r:"+balance,interest,principal(1,2,3)",$s:20}
A.co.prototype={$r:"+changes,sign,sum(1,2,3)",$s:21}
A.d6.prototype={$r:"+displayed,expression,result(1,2,3)",$s:22}
A.el.prototype={$r:"+operation,relative,right(1,2,3)",$s:23}
A.em.prototype={$r:"+accrued,fraction,price,redemption(1,2,3,4)",$s:24}
A.en.prototype={$r:"+indicators,label,number,second(1,2,3,4)",$s:25}
A.eo.prototype={$r:"+canStore,dayFirst,entry,precision,scientific(1,2,3,4,5)",$s:26}
A.ep.prototype={$r:"+first,horizontal,second,vertical,weight(1,2,3,4,5)",$s:27}
A.eq.prototype={$r:"+last,lift,t,x,y,z(1,2,3,4,5,6)",$s:28}
A.er.prototype={$r:"+beginning,compoundStub,future,interest,payment,periods,present(1,2,3,4,5,6,7)",$s:29}
A.dm.prototype={}
A.cB.prototype={
gV(a){return this.gn(this)===0},
j(a){return A.jC(this)},
$iac:1}
A.bq.prototype={
gn(a){return this.b.length},
gfR(){var t=this.$keys
if(t==null){t=Object.keys(this.a)
this.$keys=t}return t},
d_(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
i(a,b){if(!this.d_(b))return null
return this.b[this.a[b]]},
ab(a,b){var t,s,r,q
this.$ti.h("~(1,2)").a(b)
t=this.gfR()
s=this.b
for(r=t.length,q=0;q<r;++q)b.$2(t[q],s[q])}}
A.cl.prototype={
gt(){var t=this.d
return t==null?this.$ti.c.a(t):t},
u(){var t=this,s=t.c
if(s>=t.b){t.d=null
return!1}t.d=t.a[s]
t.c=s+1
return!0},
$iN:1}
A.du.prototype={
bs(){var t=this,s=t.$map
if(s==null){s=new A.c6(t.$ti.h("c6<1,2>"))
A.oh(t.a,s)
t.$map=s}return s},
i(a,b){return this.bs().i(0,b)},
ab(a,b){this.$ti.h("~(1,2)").a(b)
this.bs().ab(0,b)},
gn(a){return this.bs().a}}
A.cC.prototype={}
A.ak.prototype={
gn(a){return this.b},
gV(a){return this.b===0},
gaG(a){return this.b!==0},
gL(a){var t,s=this,r=s.$keys
if(r==null){r=Object.keys(s.a)
s.$keys=r}t=r
return new A.cl(t,t.length,s.$ti.h("cl<1>"))},
v(a,b){if(typeof b!="string")return!1
if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.a0.prototype={
gn(a){return this.a.length},
gV(a){return this.a.length===0},
gaG(a){return this.a.length!==0},
gL(a){var t=this.a
return new A.cl(t,t.length,this.$ti.h("cl<1>"))},
bs(){var t,s,r,q,p=this,o=p.$map
if(o==null){o=new A.c6(p.$ti.h("c6<1,1>"))
for(t=p.a,s=t.length,r=0;r<t.length;t.length===s||(0,A.fC)(t),++r){q=t[r]
o.D(0,q,q)}p.$map=o}return o},
v(a,b){return this.bs().d_(b)}}
A.eS.prototype={
a5(a,b){if(b==null)return!1
return b instanceof A.bH&&this.a.a5(0,b.a)&&A.mT(this)===A.mT(b)},
gT(a){return A.fa(this.a,A.mT(this),B.a4,B.a4)},
j(a){var t=B.a.W([A.bE(this.$ti.c)],", ")
return this.a.j(0)+" with "+("<"+t+">")}}
A.bH.prototype={
$2(a,b){return this.a.$1$2(a,b,this.$ti.y[0])},
$S(){return A.ri(A.lB(this.a),this.$ti)}}
A.dQ.prototype={}
A.l3.prototype={
aH(a){var t,s,r=this,q=new RegExp(r.a).exec(a)
if(q==null)return null
t=Object.create(null)
s=r.b
if(s!==-1)t.arguments=q[s+1]
s=r.c
if(s!==-1)t.argumentsExpr=q[s+1]
s=r.d
if(s!==-1)t.expr=q[s+1]
s=r.e
if(s!==-1)t.method=q[s+1]
s=r.f
if(s!==-1)t.receiver=q[s+1]
return t}}
A.dL.prototype={
j(a){return"Null check operator used on a null value"}}
A.eY.prototype={
j(a){var t,s=this,r="NoSuchMethodError: method not found: '",q=s.b
if(q==null)return"NoSuchMethodError: "+s.a
t=s.c
if(t==null)return r+q+"' ("+s.a+")"
return r+q+"' on '"+t+"' ("+s.a+")"}}
A.fo.prototype={
j(a){var t=this.a
return t.length===0?"Error":"Error: "+t}}
A.jV.prototype={
j(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.aK.prototype={
j(a){var t=this.constructor,s=t==null?null:t.name
return"Closure '"+A.oB(s==null?"unknown":s)+"'"},
$ibu:1,
gie(){return this},
$C:"$1",
$R:1,
$D:null}
A.eI.prototype={$C:"$0",$R:0}
A.eJ.prototype={$C:"$2",$R:2}
A.fm.prototype={}
A.fj.prototype={
j(a){var t=this.$static_name
if(t==null)return"Closure of unknown static method"
return"Closure '"+A.oB(t)+"'"}}
A.cy.prototype={
a5(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.cy))return!1
return this.$_target===b.$_target&&this.a===b.a},
gT(a){return(A.mX(this.a)^A.cU(this.$_target))>>>0},
j(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.ff(this.a)+"'")}}
A.fi.prototype={
j(a){return"RuntimeError: "+this.a}}
A.bb.prototype={
gn(a){return this.a},
gV(a){return this.a===0},
d_(a){var t,s
if(typeof a=="string"){t=this.b
if(t==null)return!1
return t[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){s=this.c
if(s==null)return!1
return s[a]!=null}else return this.hU(a)},
hU(a){var t=this.d
if(t==null)return!1
return this.c2(t[this.c1(a)],a)>=0},
O(a,b){A.v(this).h("ac<1,2>").a(b).ab(0,new A.jh(this))},
i(a,b){var t,s,r,q,p=null
if(typeof b=="string"){t=this.b
if(t==null)return p
s=t[b]
r=s==null?p:s.b
return r}else if(typeof b=="number"&&(b&0x3fffffff)===b){q=this.c
if(q==null)return p
s=q[b]
r=s==null?p:s.b
return r}else return this.hV(b)},
hV(a){var t,s,r=this.d
if(r==null)return null
t=r[this.c1(a)]
s=this.c2(t,a)
if(s<0)return null
return t[s].b},
D(a,b,c){var t,s,r=this,q=A.v(r)
q.c.a(b)
q.y[1].a(c)
if(typeof b=="string"){t=r.b
r.dD(t==null?r.b=r.cA():t,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){s=r.c
r.dD(s==null?r.c=r.cA():s,b,c)}else r.hX(b,c)},
hX(a,b){var t,s,r,q,p=this,o=A.v(p)
o.c.a(a)
o.y[1].a(b)
t=p.d
if(t==null)t=p.d=p.cA()
s=p.c1(a)
r=t[s]
if(r==null)t[s]=[p.cB(a,b)]
else{q=p.c2(r,a)
if(q>=0)r[q].b=b
else r.push(p.cB(a,b))}},
ab(a,b){var t,s,r=this
A.v(r).h("~(1,2)").a(b)
t=r.e
s=r.r
while(t!=null){b.$2(t.a,t.b)
if(s!==r.r)throw A.d(A.ad(r))
t=t.c}},
dD(a,b,c){var t,s=A.v(this)
s.c.a(b)
s.y[1].a(c)
t=a[b]
if(t==null)a[b]=this.cB(b,c)
else t.b=c},
cB(a,b){var t=this,s=A.v(t),r=new A.jA(s.c.a(a),s.y[1].a(b))
if(t.e==null)t.e=t.f=r
else t.f=t.f.c=r;++t.a
t.r=t.r+1&1073741823
return r},
c1(a){return J.b0(a)&1073741823},
c2(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.a6(a[s].a,b))return s
return-1},
j(a){return A.jC(this)},
cA(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
$imu:1}
A.jh.prototype={
$2(a,b){var t=this.a,s=A.v(t)
t.D(0,s.c.a(a),s.y[1].a(b))},
$S(){return A.v(this.a).h("~(1,2)")}}
A.jA.prototype={}
A.dB.prototype={
gn(a){return this.a.a},
gV(a){return this.a.a===0},
gL(a){var t=this.a
return new A.c7(t,t.r,t.e,this.$ti.h("c7<1>"))}}
A.c7.prototype={
gt(){return this.d},
u(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.d(A.ad(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=t.a
s.c=t.c
return!0}},
$iN:1}
A.dD.prototype={
gn(a){return this.a.a},
gV(a){return this.a.a===0},
gL(a){var t=this.a
return new A.dC(t,t.r,t.e,this.$ti.h("dC<1>"))}}
A.dC.prototype={
gt(){return this.d},
u(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.d(A.ad(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=t.b
s.c=t.c
return!0}},
$iN:1}
A.c6.prototype={
c1(a){return A.qZ(a)&1073741823},
c2(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.a6(a[s].a,b))return s
return-1}}
A.lR.prototype={
$1(a){return this.a(a)},
$S:22}
A.lS.prototype={
$2(a,b){return this.a(a,b)},
$S:91}
A.lT.prototype={
$1(a){return this.a(A.az(a))},
$S:50}
A.M.prototype={
j(a){return this.eg(!1)},
eg(a){var t,s,r,q,p,o=this.fC(),n=this.bO(),m=(a?"Record ":"")+"("
for(t=o.length,s="",r=0;r<t;++r,s=", "){m+=s
q=o[r]
if(typeof q=="string")m=m+q+": "
if(!(r<n.length))return A.c(n,r)
p=n[r]
m=a?m+A.nz(p):m+A.w(p)}m+=")"
return m.charCodeAt(0)==0?m:m},
fC(){var t,s=this.$s
while($.lu.length<=s)B.a.H($.lu,null)
t=$.lu[s]
if(t==null){t=this.fn()
B.a.D($.lu,s,t)}return t},
fn(){var t,s,r,q=this.$r,p=q.indexOf("("),o=q.substring(1,p),n=q.substring(p),m=n==="()"?0:n.replace(/[^,]/g,"").length+1,l=u.K,k=J.cL(m,l)
for(t=0;t<m;++t)k[t]=t
if(o!==""){s=o.split(",")
t=s.length
for(r=m;t>0;){--r;--t
B.a.D(k,r,s[t])}}return A.c8(k,l)}}
A.a9.prototype={
bO(){return[this.a,this.b]},
a5(a,b){if(b==null)return!1
return b instanceof A.a9&&this.$s===b.$s&&J.a6(this.a,b.a)&&J.a6(this.b,b.b)},
gT(a){return A.fa(this.$s,this.a,this.b,B.a4)}}
A.bg.prototype={
bO(){return[this.a,this.b,this.c]},
a5(a,b){var t=this
if(b==null)return!1
return b instanceof A.bg&&t.$s===b.$s&&J.a6(t.a,b.a)&&J.a6(t.b,b.b)&&J.a6(t.c,b.c)},
gT(a){var t=this
return A.fa(t.$s,t.a,t.b,t.c)}}
A.bh.prototype={
bO(){return this.a},
a5(a,b){if(b==null)return!1
return b instanceof A.bh&&this.$s===b.$s&&A.q4(this.a,b.a)},
gT(a){return A.fa(this.$s,A.pB(this.a),B.a4,B.a4)}}
A.cN.prototype={
j(a){return"RegExp/"+this.a+"/"+this.b.flags},
gdW(){var t=this,s=t.c
if(s!=null)return s
s=t.b
return t.c=A.nr(t.a,s.multiline,!s.ignoreCase,s.unicode,s.dotAll,"g")},
ex(a){var t=this.b.exec(a)
if(t==null)return null
return new A.ea(t)},
cP(a,b,c){var t=b.length
if(c>t)throw A.d(A.a8(c,0,t,null,null))
return new A.fq(this,b,c)},
bw(a,b){return this.cP(0,b,0)},
dO(a,b){var t,s=this.gdW()
if(s==null)s=A.mK(s)
s.lastIndex=b
t=s.exec(a)
if(t==null)return null
return new A.ea(t)},
$ijX:1,
$ipJ:1}
A.ea.prototype={
gdu(){return this.b.index},
gc0(){var t=this.b
return t.index+t[0].length},
$icR:1,
$icf:1}
A.fq.prototype={
gL(a){return new A.fr(this.a,this.b,this.c)}}
A.fr.prototype={
gt(){var t=this.d
return t==null?u.cz.a(t):t},
u(){var t,s,r,q,p,o,n=this,m=n.b
if(m==null)return!1
t=n.c
s=m.length
if(t<=s){r=n.a
q=r.dO(m,t)
if(q!=null){n.d=q
p=q.gc0()
if(q.b.index===p){t=!1
if(r.b.unicode){r=n.c
o=r+1
if(o<s){if(!(r>=0&&r<s))return A.c(m,r)
r=m.charCodeAt(r)
if(r>=55296&&r<=56319){if(!(o>=0))return A.c(m,o)
t=m.charCodeAt(o)
t=t>=56320&&t<=57343}}}p=(t?p+1:p)+1}n.c=p
return!0}}n.b=n.d=null
return!1},
$iN:1}
A.dV.prototype={
gc0(){return this.a+this.c.length},
$icR:1,
gdu(){return this.a}}
A.fw.prototype={
gL(a){return new A.fx(this.a,this.b,this.c)},
gB(a){var t=this.b,s=this.a.indexOf(t,this.c)
if(s>=0)return new A.dV(s,t)
throw A.d(A.a1())}}
A.fx.prototype={
u(){var t,s,r=this,q=r.c,p=r.b,o=p.length,n=r.a,m=n.length
if(q+o>m){r.d=null
return!1}t=n.indexOf(p,q)
if(t<0){r.c=m+1
r.d=null
return!1}s=t+o
r.d=new A.dV(t,p)
r.c=s===r.c?s+1:s
return!0},
gt(){var t=this.d
t.toString
return t},
$iN:1}
A.lf.prototype={
av(){var t=this.b
if(t===this)throw A.d(new A.dA("Field '"+this.a+"' has not been initialized."))
return t}}
A.ca.prototype={
ga4(a){return B.hT},
hs(a,b,c){var t=new DataView(a,b)
return t},
el(a){return this.hs(a,0,null)},
$iU:1,
$ica:1}
A.dG.prototype={
gen(a){if(((a.$flags|0)&2)!==0)return new A.lw(a.buffer)
else return a.buffer},
fO(a,b,c,d){var t=A.a8(b,0,c,d,null)
throw A.d(t)},
dK(a,b,c,d){if(b>>>0!==b||b>c)this.fO(a,b,c,d)}}
A.lw.prototype={
el(a){var t=A.pz(this.a,0,null)
t.$flags=3
return t}}
A.f0.prototype={
ga4(a){return B.hU},
$iU:1}
A.au.prototype={
gn(a){return a.length},
ee(a,b,c,d,e){var t,s,r=a.length
this.dK(a,b,r,"start")
this.dK(a,c,r,"end")
if(b>c)throw A.d(A.a8(b,0,c,null,null))
t=c-b
if(e<0)throw A.d(A.b3(e,null))
s=d.length
if(s-e<t)throw A.d(A.mA("Not enough elements"))
if(e!==0||s!==t)d=d.subarray(e,e+t)
a.set(d,b)},
$iaU:1}
A.bN.prototype={
i(a,b){A.bD(b,a,a.length)
return a[b]},
D(a,b,c){A.t(c)
a.$flags&2&&A.R(a)
A.bD(b,a,a.length)
a[b]=c},
ap(a,b,c,d,e){u.bM.a(d)
a.$flags&2&&A.R(a,5)
if(u.aS.b(d)){this.ee(a,b,c,d,e)
return}this.dB(a,b,c,d,e)},
b_(a,b,c,d){return this.ap(a,b,c,d,0)},
$iA:1,
$ie:1,
$iB:1}
A.aY.prototype={
D(a,b,c){A.D(c)
a.$flags&2&&A.R(a)
A.bD(b,a,a.length)
a[b]=c},
ap(a,b,c,d,e){u.hb.a(d)
a.$flags&2&&A.R(a,5)
if(u.bc.b(d)){this.ee(a,b,c,d,e)
return}this.dB(a,b,c,d,e)},
b_(a,b,c,d){return this.ap(a,b,c,d,0)},
$iA:1,
$ie:1,
$iB:1}
A.f1.prototype={
ga4(a){return B.hV},
$iU:1}
A.f2.prototype={
ga4(a){return B.hW},
$iU:1}
A.f3.prototype={
ga4(a){return B.hX},
i(a,b){A.bD(b,a,a.length)
return a[b]},
$iU:1}
A.f4.prototype={
ga4(a){return B.hY},
i(a,b){A.bD(b,a,a.length)
return a[b]},
$iU:1}
A.f5.prototype={
ga4(a){return B.hZ},
i(a,b){A.bD(b,a,a.length)
return a[b]},
$iU:1}
A.f6.prototype={
ga4(a){return B.i0},
i(a,b){A.bD(b,a,a.length)
return a[b]},
$iU:1,
$imB:1}
A.f7.prototype={
ga4(a){return B.i1},
i(a,b){A.bD(b,a,a.length)
return a[b]},
$iU:1}
A.dH.prototype={
ga4(a){return B.i2},
gn(a){return a.length},
i(a,b){A.bD(b,a,a.length)
return a[b]},
$iU:1}
A.dI.prototype={
ga4(a){return B.i3},
gn(a){return a.length},
i(a,b){A.bD(b,a,a.length)
return a[b]},
$iU:1}
A.eb.prototype={}
A.ec.prototype={}
A.ed.prototype={}
A.ee.prototype={}
A.be.prototype={
h(a){return A.ew(v.typeUniverse,this,a)},
Z(a){return A.o1(v.typeUniverse,this,a)}}
A.fv.prototype={}
A.fy.prototype={
j(a){return A.aL(this.a,null)}}
A.fu.prototype={
j(a){return this.a}}
A.d7.prototype={}
A.es.prototype={
gt(){var t=this.b
return t==null?this.$ti.c.a(t):t},
he(a,b){var t,s,r
a=A.D(a)
b=b
t=this.a
for(;;)try{s=t(this,a,b)
return s}catch(r){b=r
a=1}},
u(){var t,s,r,q,p=this,o=null,n=0
for(;;){t=p.d
if(t!=null)try{if(t.u()){p.b=t.gt()
return!0}else p.d=null}catch(s){o=s
n=1
p.d=null}r=p.he(n,o)
if(1===r)return!0
if(0===r){p.b=null
q=p.e
if(q==null||q.length===0){p.a=A.nX
return!1}if(0>=q.length)return A.c(q,-1)
p.a=q.pop()
n=0
o=null
continue}if(2===r){n=0
o=null
continue}if(3===r){o=p.c
p.c=null
q=p.e
if(q==null||q.length===0){p.b=null
p.a=A.nX
throw o
return!1}if(0>=q.length)return A.c(q,-1)
p.a=q.pop()
n=1
continue}throw A.d(A.mA("sync*"))}return!1},
ej(a){var t,s,r=this
if(a instanceof A.cp){t=a.a()
s=r.e
if(s==null)s=r.e=[]
B.a.H(s,r.a)
r.a=t
return 2}else{r.d=J.aJ(a)
return 2}},
$iN:1}
A.cp.prototype={
gL(a){return new A.es(this.a(),this.$ti.h("es<1>"))}}
A.jB.prototype={
$2(a,b){this.a.D(0,this.b.a(a),this.c.a(b))},
$S:71}
A.L.prototype={
gL(a){return new A.bx(a,this.gn(a),A.b_(a).h("bx<L.E>"))},
R(a,b){return this.i(a,b)},
gV(a){return this.gn(a)===0},
gaG(a){return!this.gV(a)},
gB(a){if(this.gn(a)===0)throw A.d(A.a1())
return this.i(a,0)},
gA(a){if(this.gn(a)===0)throw A.d(A.a1())
return this.i(a,this.gn(a)-1)},
ae(a,b){return A.aR(a,b,null,A.b_(a).h("L.E"))},
bF(a,b){var t=A.b_(a)
return new A.bf(a,t.h("k(L.E)").a(b),t.h("bf<L.E>"))},
H(a,b){var t
A.b_(a).h("L.E").a(b)
t=this.gn(a)
this.sn(a,t+1)
this.D(a,t,b)},
p(a,b){var t=A.b_(a)
t.h("B<L.E>").a(b)
t=A.x(a,t.h("L.E"))
B.a.O(t,b)
return t},
ap(a,b,c,d,e){var t,s,r,q,p
A.b_(a).h("e<L.E>").a(d)
A.dP(b,c,this.gn(a))
t=c-b
if(t===0)return
A.aH(e,"skipCount")
if(u.j.b(d)){s=e
r=d}else{r=J.eE(d,e).aJ(0,!1)
s=0}q=J.a5(r)
if(s+t>q.gn(r))throw A.d(A.no())
if(s<b)for(p=t-1;p>=0;--p)this.D(a,b+p,q.i(r,s+p))
else for(p=0;p<t;++p)this.D(a,b+p,q.i(r,s+p))},
b_(a,b,c,d){return this.ap(a,b,c,d,0)},
aL(a,b,c){var t,s
A.b_(a).h("e<L.E>").a(c)
if(u.j.b(c))this.b_(a,b,b+c.length,c)
else for(t=J.aJ(c);t.u();b=s){s=b+1
this.D(a,b,t.gt())}},
j(a){return A.mq(a,"[","]")}}
A.cP.prototype={
ab(a,b){var t,s,r,q=this,p=A.v(q)
p.h("~(1,2)").a(b)
for(t=new A.c7(q,q.r,q.e,p.h("c7<1>")),p=p.y[1];t.u();){s=t.d
r=q.i(0,s)
b.$2(s,r==null?p.a(r):r)}},
hp(a){var t,s,r
A.v(this).h("e<aW<1,2>>").a(a)
for(t=a.$ti,s=new A.bx(a,a.gn(0),t.h("bx<r.E>")),t=t.h("r.E");s.u();){r=s.d
if(r==null)r=t.a(r)
this.D(0,r.a,r.b)}},
gn(a){return this.a},
gV(a){return this.a===0},
j(a){return A.jC(this)},
$iac:1}
A.jD.prototype={
$2(a,b){var t,s=this.a
if(!s.a)this.b.a+=", "
s.a=!1
s=this.b
t=A.w(a)
s.a=(s.a+=t)+": "
t=A.w(b)
s.a+=t},
$S:36}
A.ex.prototype={}
A.cQ.prototype={
i(a,b){return this.a.i(0,b)},
ab(a,b){this.a.ab(0,this.$ti.h("~(1,2)").a(b))},
gV(a){return this.a.a===0},
gn(a){return this.a.a},
j(a){return A.jC(this.a)},
$iac:1}
A.e1.prototype={}
A.ch.prototype={
gV(a){return this.gn(this)===0},
gaG(a){return this.gn(this)!==0},
j(a){return A.mq(this,"{","}")},
ae(a,b){return A.nC(this,b,A.v(this).c)},
gB(a){var t=this.gL(this)
if(!t.u())throw A.d(A.a1())
return t.gt()},
gA(a){var t,s=this.gL(this)
if(!s.u())throw A.d(A.a1())
do t=s.gt()
while(s.u())
return t},
R(a,b){var t,s
A.aH(b,"index")
t=this.gL(this)
for(s=b;t.u();){if(s===0)return t.gt();--s}throw A.d(A.eR(b,b-s,this,null,"index"))},
$iA:1,
$ie:1}
A.d8.prototype={}
A.eK.prototype={}
A.eM.prototype={}
A.dz.prototype={
j(a){var t=A.eO(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+t}}
A.eZ.prototype={
j(a){return"Cyclic error in JSON stringify"}}
A.ji.prototype={
d6(a,b){var t=A.pY(a,this.ghH().b,null)
return t},
ghH(){return B.dB}}
A.jj.prototype={}
A.lk.prototype={
eY(a){var t,s,r,q,p,o,n=a.length
for(t=this.c,s=0,r=0;r<n;++r){q=a.charCodeAt(r)
if(q>92){if(q>=55296){p=q&64512
if(p===55296){o=r+1
o=!(o<n&&(a.charCodeAt(o)&64512)===56320)}else o=!1
if(!o)if(p===56320){p=r-1
p=!(p>=0&&(a.charCodeAt(p)&64512)===55296)}else p=!1
else p=!0
if(p){if(r>s)t.a+=B.d.Y(a,s,r)
s=r+1
p=A.aw(92)
t.a+=p
p=A.aw(117)
t.a+=p
p=A.aw(100)
t.a+=p
p=q>>>8&15
p=A.aw(p<10?48+p:87+p)
t.a+=p
p=q>>>4&15
p=A.aw(p<10?48+p:87+p)
t.a+=p
p=q&15
p=A.aw(p<10?48+p:87+p)
t.a+=p}}continue}if(q<32){if(r>s)t.a+=B.d.Y(a,s,r)
s=r+1
p=A.aw(92)
t.a+=p
switch(q){case 8:p=A.aw(98)
t.a+=p
break
case 9:p=A.aw(116)
t.a+=p
break
case 10:p=A.aw(110)
t.a+=p
break
case 12:p=A.aw(102)
t.a+=p
break
case 13:p=A.aw(114)
t.a+=p
break
default:p=A.aw(117)
t.a+=p
p=A.aw(48)
t.a=(t.a+=p)+p
p=q>>>4&15
p=A.aw(p<10?48+p:87+p)
t.a+=p
p=q&15
p=A.aw(p<10?48+p:87+p)
t.a+=p
break}}else if(q===34||q===92){if(r>s)t.a+=B.d.Y(a,s,r)
s=r+1
p=A.aw(92)
t.a+=p
p=A.aw(q)
t.a+=p}}if(s===0)t.a+=a
else if(s<n)t.a+=B.d.Y(a,s,n)},
ck(a){var t,s,r,q
for(t=this.a,s=t.length,r=0;r<s;++r){q=t[r]
if(a==null?q==null:a===q)throw A.d(new A.eZ(a,null))}B.a.H(t,a)},
c9(a){var t,s,r,q,p=this
if(p.eX(a))return
p.ck(a)
try{t=p.b.$1(a)
if(!p.eX(t)){r=A.ns(a,null,p.ge_())
throw A.d(r)}r=p.a
if(0>=r.length)return A.c(r,-1)
r.pop()}catch(q){s=A.c_(q)
r=A.ns(a,s,p.ge_())
throw A.d(r)}},
eX(a){var t,s,r=this
if(typeof a=="number"){if(!isFinite(a))return!1
r.c.a+=B.c.j(a)
return!0}else if(a===!0){r.c.a+="true"
return!0}else if(a===!1){r.c.a+="false"
return!0}else if(a==null){r.c.a+="null"
return!0}else if(typeof a=="string"){t=r.c
t.a+='"'
r.eY(a)
t.a+='"'
return!0}else if(u.j.b(a)){r.ck(a)
r.ib(a)
t=r.a
if(0>=t.length)return A.c(t,-1)
t.pop()
return!0}else if(u.eO.b(a)){r.ck(a)
s=r.ic(a)
t=r.a
if(0>=t.length)return A.c(t,-1)
t.pop()
return s}else return!1},
ib(a){var t,s,r=this.c
r.a+="["
t=J.a5(a)
if(t.gaG(a)){this.c9(t.i(a,0))
for(s=1;s<t.gn(a);++s){r.a+=","
this.c9(t.i(a,s))}}r.a+="]"},
ic(a){var t,s,r,q,p,o,n=this,m={}
if(a.gV(a)){n.c.a+="{}"
return!0}t=a.gn(a)*2
s=A.bM(t,null,!1,u.U)
r=m.a=0
m.b=!0
a.ab(0,new A.ll(m,s))
if(!m.b)return!1
q=n.c
q.a+="{"
for(p='"';r<t;r+=2,p=',"'){q.a+=p
n.eY(A.az(s[r]))
q.a+='":'
o=r+1
if(!(o<t))return A.c(s,o)
n.c9(s[o])}q.a+="}"
return!0}}
A.ll.prototype={
$2(a,b){var t,s
if(typeof a!="string")this.a.b=!1
t=this.b
s=this.a
B.a.D(t,s.a++,a)
B.a.D(t,s.a++,b)},
$S:36}
A.lj.prototype={
ge_(){var t=this.c.a
return t.charCodeAt(0)==0?t:t}}
A.a4.prototype={
m(a){var t,s,r=this,q=r.c
if(q===0)return r
t=!r.a
s=r.b
q=A.ay(q,s)
return new A.a4(q===0?!1:t,s,q)},
fs(a){var t,s,r,q,p,o,n,m=this.c
if(m===0)return $.S()
t=m+a
s=this.b
r=new Uint16Array(t)
for(q=m-1,p=s.length;q>=0;--q){o=q+a
if(!(q<p))return A.c(s,q)
n=s[q]
if(!(o>=0&&o<t))return A.c(r,o)
r[o]=n}p=this.a
o=A.ay(t,r)
return new A.a4(o===0?!1:p,r,o)},
ft(a){var t,s,r,q,p,o,n,m,l=this,k=l.c
if(k===0)return $.S()
t=k-a
if(t<=0)return l.a?$.n2():$.S()
s=l.b
r=new Uint16Array(t)
for(q=s.length,p=a;p<k;++p){o=p-a
if(!(p>=0&&p<q))return A.c(s,p)
n=s[p]
if(!(o<t))return A.c(r,o)
r[o]=n}o=l.a
n=A.ay(t,r)
m=new A.a4(n===0?!1:o,r,n)
if(o)for(p=0;p<a;++p){if(!(p<q))return A.c(s,p)
if(s[p]!==0)return m.a1(0,$.ao())}return m},
ak(a,b){var t,s,r,q,p,o=this
if(b<0)throw A.d(A.b3("shift-amount must be posititve "+b,null))
t=o.c
if(t===0)return o
s=B.b.C(b,16)
if(B.b.k(b,16)===0)return o.fs(s)
r=t+s+1
q=new Uint16Array(r)
A.nN(o.b,t,b,q)
t=o.a
p=A.ay(r,q)
return new A.a4(p===0?!1:t,q,p)},
b0(a,b){var t,s,r,q,p,o,n,m,l,k=this
if(b<0)throw A.d(A.b3("shift-amount must be posititve "+b,null))
t=k.c
if(t===0)return k
s=B.b.C(b,16)
r=B.b.k(b,16)
if(r===0)return k.ft(s)
q=t-s
if(q<=0)return k.a?$.n2():$.S()
p=k.b
o=new Uint16Array(q)
A.pU(p,t,b,o)
t=k.a
n=A.ay(q,o)
m=new A.a4(n===0?!1:t,o,n)
if(t){t=p.length
if(!(s>=0&&s<t))return A.c(p,s)
if((p[s]&B.b.ak(1,r)-1)!==0)return m.a1(0,$.ao())
for(l=0;l<s;++l){if(!(l<t))return A.c(p,l)
if(p[l]!==0)return m.a1(0,$.ao())}}return m},
K(a,b){var t,s
u.p.a(b)
t=this.a
if(t===b.a){s=A.la(this.b,this.c,b.b,b.c)
return t?0-s:s}return t?-1:1},
bG(a,b){var t,s,r,q=this,p=q.c,o=a.c
if(p<o)return a.bG(q,b)
if(p===0)return $.S()
if(o===0)return q.a===b?q:q.m(0)
t=p+1
s=new Uint16Array(t)
A.pR(q.b,p,a.b,o,s)
r=A.ay(t,s)
return new A.a4(r===0?!1:b,s,r)},
b2(a,b){var t,s,r,q=this,p=q.c
if(p===0)return $.S()
t=a.c
if(t===0)return q.a===b?q:q.m(0)
s=new Uint16Array(p)
A.fs(q.b,p,a.b,t,s)
r=A.ay(p,s)
return new A.a4(r===0?!1:b,s,r)},
fb(a,b){var t,s,r,q,p,o,n,m,l=this.c,k=a.c
l=l<k?l:k
t=this.b
s=a.b
r=new Uint16Array(l)
for(q=t.length,p=s.length,o=0;o<l;++o){if(!(o<q))return A.c(t,o)
n=t[o]
if(!(o<p))return A.c(s,o)
m=s[o]
if(!(o<l))return A.c(r,o)
r[o]=n&m}q=A.ay(l,r)
return new A.a4(!1,r,q)},
fa(a,b){var t,s,r,q,p,o=this.c,n=this.b,m=a.b,l=new Uint16Array(o),k=a.c
if(o<k)k=o
for(t=n.length,s=m.length,r=0;r<k;++r){if(!(r<t))return A.c(n,r)
q=n[r]
if(!(r<s))return A.c(m,r)
p=m[r]
if(!(r<o))return A.c(l,r)
l[r]=q&~p}for(r=k;r<o;++r){if(!(r>=0&&r<t))return A.c(n,r)
s=n[r]
if(!(r<o))return A.c(l,r)
l[r]=s}t=A.ay(o,l)
return new A.a4(!1,l,t)},
fc(a,b){var t,s,r,q,p,o,n,m,l=this.c,k=a.c,j=l>k?l:k,i=this.b,h=a.b,g=new Uint16Array(j)
if(l<k){t=l
s=a}else{t=k
s=this}for(r=i.length,q=h.length,p=0;p<t;++p){if(!(p<r))return A.c(i,p)
o=i[p]
if(!(p<q))return A.c(h,p)
n=h[p]
if(!(p<j))return A.c(g,p)
g[p]=o|n}m=s.b
for(r=m.length,p=t;p<j;++p){if(!(p>=0&&p<r))return A.c(m,p)
q=m[p]
if(!(p<j))return A.c(g,p)
g[p]=q}r=A.ay(j,g)
return new A.a4(r!==0,g,r)},
bE(a,b){var t,s,r,q=this
u.p.a(b)
if(q.c===0||b.c===0)return $.S()
t=q.a
if(t===b.a){if(t){t=$.ao()
return q.b2(t,!0).fc(b.b2(t,!0),!0).bG(t,!0)}return q.fb(b,!1)}if(t){s=q
r=b}else{s=b
r=q}return r.fa(s.b2($.ao(),!1),!1)},
p(a,b){var t,s,r,q=this
u.p.a(b)
t=q.c
if(t===0)return b
s=b.c
if(s===0)return q
r=q.a
if(r===b.a)return q.bG(b,r)
if(A.la(q.b,t,b.b,s)>=0)return q.b2(b,r)
return b.b2(q,!r)},
a1(a,b){var t,s,r=this,q=r.c
if(q===0)return b.m(0)
t=b.c
if(t===0)return r
s=r.a
if(s!==b.a)return r.bG(b,s)
if(A.la(r.b,q,b.b,t)>=0)return r.b2(b,s)
return b.b2(r,!s)},
q(a,b){var t,s,r,q,p,o,n,m=this.c,l=b.c
if(m===0||l===0)return $.S()
t=m+l
s=this.b
r=b.b
q=new Uint16Array(t)
for(p=r.length,o=0;o<l;){if(!(o<p))return A.c(r,o)
A.nO(r[o],s,0,q,o,m);++o}p=this.a!==b.a
n=A.ay(t,q)
return new A.a4(n===0?!1:p,q,n)},
cm(a){var t,s,r,q
if(this.c<a.c)return $.S()
this.dN(a)
t=$.mD.av()-$.e5.av()
s=A.mF($.mC.av(),$.e5.av(),$.mD.av(),t)
r=A.ay(t,s)
q=new A.a4(!1,s,r)
return this.a!==a.a&&r>0?q.m(0):q},
cG(a){var t,s,r,q=this
if(q.c<a.c)return q
q.dN(a)
t=A.mF($.mC.av(),0,$.e5.av(),$.e5.av())
s=A.ay($.e5.av(),t)
r=new A.a4(!1,t,s)
if($.mE.av()>0)r=r.b0(0,$.mE.av())
return q.a&&r.c>0?r.m(0):r},
dN(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=d.c
if(c===$.nK&&a.c===$.nM&&d.b===$.nJ&&a.b===$.nL)return
t=a.b
s=a.c
r=s-1
if(!(r>=0&&r<t.length))return A.c(t,r)
q=16-B.b.gb8(t[r])
if(q>0){p=new Uint16Array(s+5)
o=A.nI(t,s,q,p)
n=new Uint16Array(c+5)
m=A.nI(d.b,c,q,n)}else{n=A.mF(d.b,0,c,c+2)
o=s
p=t
m=c}r=o-1
if(!(r>=0&&r<p.length))return A.c(p,r)
l=p[r]
k=m-o
j=new Uint16Array(m)
i=A.mH(p,o,k,j)
h=m+1
r=n.$flags|0
if(A.la(n,m,j,i)>=0){r&2&&A.R(n)
if(!(m>=0&&m<n.length))return A.c(n,m)
n[m]=1
A.fs(n,h,j,i,n)}else{r&2&&A.R(n)
if(!(m>=0&&m<n.length))return A.c(n,m)
n[m]=0}r=o+2
g=new Uint16Array(r)
if(!(o>=0&&o<r))return A.c(g,o)
g[o]=1
A.fs(g,o+1,p,o,g)
f=m-1
for(r=n.length;k>0;){e=A.pS(l,n,f);--k
A.nO(e,g,0,n,k,o)
if(!(f>=0&&f<r))return A.c(n,f)
if(n[f]<e){i=A.mH(g,o,k,j)
A.fs(n,h,j,i,n)
while(--e,n[f]<e)A.fs(n,h,j,i,n)}--f}$.nJ=d.b
$.nK=c
$.nL=t
$.nM=s
$.mC.b=n
$.mD.b=h
$.e5.b=o
$.mE.b=q},
gT(a){var t,s,r,q,p=new A.lb(),o=this.c
if(o===0)return 6707
t=this.a?83585:429689
for(s=this.b,r=s.length,q=0;q<o;++q){if(!(q<r))return A.c(s,q)
t=p.$2(t,s[q])}return new A.lc().$1(t)},
a5(a,b){if(b==null)return!1
return b instanceof A.a4&&this.K(0,b)===0},
gb8(a){var t,s,r,q,p,o,n=this.c
if(n===0)return 0
t=this.b
s=n-1
r=t.length
if(!(s>=0&&s<r))return A.c(t,s)
q=t[s]
p=16*s+B.b.gb8(q)
if(!this.a)return p
if((q&q-1)!==0)return p
for(o=n-2;o>=0;--o){if(!(o<r))return A.c(t,o)
if(t[o]!==0)return p}return p-1},
U(a,b){if(b.c===0)throw A.d(B.aR)
return this.cm(b)},
k(a,b){var t
if(b.c===0)throw A.d(B.aR)
t=this.cG(b)
if(t.a)t=b.a?t.a1(0,b):t.p(0,b)
return t},
gaq(a){if(this.c===0)return 0
return this.a?-1:1},
ad(a){var t,s
if(a<0)throw A.d(A.b3("Exponent must not be negative: "+a,null))
if(a===0)return $.ao()
t=$.ao()
for(s=this;a!==0;){if((a&1)===1)t=t.q(0,s)
a=B.b.aW(a,1)
if(a!==0)s=s.q(0,s)}return t},
N(a){var t,s,r,q
for(t=this.c-1,s=this.b,r=s.length,q=0;t>=0;--t){if(!(t<r))return A.c(s,t)
q=q*65536+s[t]}return this.a?-q:q},
eQ(a){var t,s,r,q,p,o,n,m,l=this,k={},j=l.c
if(j===0)return 0
t=new Uint8Array(8);--j
s=l.b
r=s.length
if(!(j>=0&&j<r))return A.c(s,j)
q=16*j+B.b.gb8(s[j])
if(q>1024)return l.a?-1/0:1/0
if(l.a)t[7]=128
p=q-53+1075
t[6]=(p&15)<<4
t[7]=(t[7]|B.b.aW(p,4))>>>0
k.a=k.b=0
k.c=j
o=new A.ld(k,l)
j=o.$1(5)
if(typeof j!=="number")return j.bE()
t[6]=t[6]|j&15
for(n=5;n>=0;--n)B.by.D(t,n,o.$1(8))
m=new A.le(t)
if(J.a6(o.$1(1),1))if((t[0]&1)===1)m.$0()
else if(k.b!==0)m.$0()
else for(n=k.c;n>=0;--n){if(!(n<r))return A.c(s,n)
if(s[n]!==0){m.$0()
break}}return J.n4(B.by.gen(t)).getFloat64(0,!0)},
j(a){var t,s,r,q,p,o=this,n=o.c
if(n===0)return"0"
if(n===1){if(o.a){n=o.b
if(0>=n.length)return A.c(n,0)
return B.b.j(-n[0])}n=o.b
if(0>=n.length)return A.c(n,0)
return B.b.j(n[0])}t=A.i([],u.s)
n=o.a
s=n?o.m(0):o
while(s.c>1){r=$.n1()
if(r.c===0)A.C(B.aR)
q=s.cG(r).j(0)
B.a.H(t,q)
p=q.length
if(p===1)B.a.H(t,"000")
if(p===2)B.a.H(t,"00")
if(p===3)B.a.H(t,"0")
s=s.cm(r)}r=s.b
if(0>=r.length)return A.c(r,0)
B.a.H(t,B.b.j(r[0]))
if(n)B.a.H(t,"-")
return new A.O(t,u.bp).aT(0)},
cM(a){if(a<10)return 48+a
return 97+a-10},
dm(a,b){var t,s,r,q,p,o,n,m=this
if(b<2||b>36)throw A.d(A.a8(b,2,36,null,null))
t=m.c
if(t===0)return"0"
if(t===1){t=m.b
if(0>=t.length)return A.c(t,0)
s=B.b.dm(t[0],b)
if(m.a)return"-"+s
return s}if(b===16)return m.hl()
r=A.bS(b)
q=A.i([],u.t)
t=m.a
p=t?m.m(0):m
for(o=r.c===0;p.c!==0;){if(o)A.C(B.aR)
n=p.cG(r).N(0)
p=p.cm(r)
B.a.H(q,m.cM(n))}s=A.nE(new A.O(q,u.c5))
if(t)return"-"+s
return s},
hl(){var t,s,r,q,p,o,n,m=this,l=A.i([],u.t)
for(t=m.c-1,s=m.b,r=s.length,q=0;q<t;++q){if(!(q<r))return A.c(s,q)
p=s[q]
for(o=0;o<4;++o){B.a.H(l,m.cM(p&15))
p=p>>>4}}if(!(t>=0&&t<r))return A.c(s,t)
n=s[t]
while(n!==0){B.a.H(l,m.cM(n&15))
n=n>>>4}if(m.a)B.a.H(l,45)
return A.nE(new A.O(l,u.c5))},
$iE:1,
$iaC:1}
A.lb.prototype={
$2(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
$S:49}
A.lc.prototype={
$1(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
$S:3}
A.ld.prototype={
$1(a){var t,s,r,q,p,o,n,m
for(t=this.a,s=this.b,r=s.c-1,s=s.b,q=s.length;p=t.a,p<a;){p=t.c
if(p<0){t.c=p-1
o=0
n=16}else{if(!(p<q))return A.c(s,p)
o=s[p]
n=p===r?B.b.gb8(o):16;--t.c}t.b=B.b.ak(t.b,n)+o
t.a+=n}s=t.b
p-=a
m=B.b.b0(s,p)
t.b=s-B.b.ak(m,p)
t.a=p
return m},
$S:3}
A.le.prototype={
$0(){var t,s,r,q,p
for(t=this.a,s=t.$flags|0,r=1,q=0;q<8;++q){if(r===0)break
p=t[q]+r
s&2&&A.R(t)
t[q]=p&255
r=p>>>8}},
$S:30}
A.hP.prototype={
$0(){var t=this
return A.C(A.b3("("+t.a+", "+t.b+", "+t.c+", "+t.d+", "+t.e+", "+t.f+", "+t.r+", "+t.w+")",null))},
$S:72}
A.aD.prototype={
cg(a){var t=1000,s=B.b.k(a,t),r=B.b.C(a-s,t),q=this.b+s,p=B.b.k(q,t),o=this.a+B.b.C(q-p,t)+r
if(o<-864e13||o>864e13)A.C(A.a8(o,-864e13,864e13,"millisecondsSinceEpoch",null))
if(o===864e13&&p!==0)A.C(A.h0(p,"microsecond","Time including microseconds is outside valid range"))
A.fA(!0,"isUtc",u.y)
return new A.aD(o,p,!0)},
ba(a){return A.i2(0,this.b-a.b,this.a-a.a)},
a5(a,b){var t
if(b==null)return!1
t=!1
if(b instanceof A.aD)if(this.a===b.a)t=this.b===b.b
return t},
gT(a){return A.fa(this.a,this.b,B.a4,B.a4)},
bk(a){var t=this.a,s=a.a
if(t>=s)t=t===s&&this.b<a.b
else t=!0
return t},
aS(a){var t=this.a,s=a.a
if(t<=s)t=t===s&&this.b>a.b
else t=!0
return t},
K(a,b){var t
u.dy.a(b)
t=B.b.K(this.a,b.a)
if(t!==0)return t
return B.b.K(this.b,b.b)},
j(a){var t=this,s=A.pe(A.Y(t)),r=A.eN(A.W(t)),q=A.eN(A.T(t)),p=A.eN(A.pC(t)),o=A.eN(A.pE(t)),n=A.eN(A.pF(t)),m=A.nl(A.pD(t)),l=t.b,k=l===0?"":A.nl(l)
return s+"-"+r+"-"+q+" "+p+":"+o+":"+n+"."+m+k+"Z"},
$iaC:1}
A.br.prototype={
p(a,b){return new A.br(B.b.p(this.a,u.fu.a(b).gig()))},
a5(a,b){if(b==null)return!1
return b instanceof A.br&&this.a===b.a},
gT(a){return B.b.gT(this.a)},
K(a,b){return B.b.K(this.a,u.fu.a(b).a)},
j(a){var t,s,r,q,p,o=this.a,n=B.b.C(o,36e8),m=o%36e8
if(o<0){n=0-n
o=0-m
t="-"}else{o=m
t=""}s=B.b.C(o,6e7)
o%=6e7
r=s<10?"0":""
q=B.b.C(o,1e6)
p=q<10?"0":""
return t+n+":"+r+s+":"+p+q+"."+B.d.ac(B.b.j(o%1e6),6,"0")},
m(a){return new A.br(0-this.a)},
$iaC:1}
A.ft.prototype={
j(a){return this.a_()},
$iae:1}
A.X.prototype={}
A.eF.prototype={
j(a){var t=this.a
if(t!=null)return"Assertion failed: "+A.eO(t)
return"Assertion failed"}}
A.e0.prototype={}
A.bo.prototype={
gcq(){return"Invalid argument"+(!this.a?"(s)":"")},
gcp(){return""},
j(a){var t=this,s=t.c,r=s==null?"":" ("+s+")",q=t.d,p=q==null?"":": "+A.w(q),o=t.gcq()+r+p
if(!t.a)return o
return o+t.gcp()+": "+A.eO(t.gdf())},
gdf(){return this.b}}
A.dO.prototype={
gdf(){return A.o5(this.b)},
gcq(){return"RangeError"},
gcp(){var t,s=this.e,r=this.f
if(s==null)t=r!=null?": Not less than or equal to "+A.w(r):""
else if(r==null)t=": Not greater than or equal to "+A.w(s)
else if(r>s)t=": Not in inclusive range "+A.w(s)+".."+A.w(r)
else t=r<s?": Valid value range is empty":": Only valid value is "+A.w(s)
return t}}
A.eQ.prototype={
gdf(){return A.D(this.b)},
gcq(){return"RangeError"},
gcp(){if(A.D(this.b)<0)return": index must not be negative"
var t=this.f
if(t===0)return": no indices are valid"
return": index should be less than "+t},
gn(a){return this.f}}
A.e2.prototype={
j(a){return"Unsupported operation: "+this.a}}
A.fn.prototype={
j(a){return"UnimplementedError: "+this.a}}
A.ci.prototype={
j(a){return"Bad state: "+this.a}}
A.eL.prototype={
j(a){var t=this.a
if(t==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.eO(t)+"."}}
A.fb.prototype={
j(a){return"Out of Memory"},
$iX:1}
A.dU.prototype={
j(a){return"Stack Overflow"},
$iX:1}
A.lh.prototype={
j(a){return"Exception: "+this.a}}
A.iA.prototype={
j(a){var t=this.a,s=""!==t?"FormatException: "+t:"FormatException",r=this.b
if(typeof r=="string"){if(r.length>78)r=B.d.Y(r,0,75)+"..."
return s+"\n"+r}else return s}}
A.eT.prototype={
j(a){return"IntegerDivisionByZeroException"},
$iX:1}
A.e.prototype={
aK(a,b){var t=A.v(this)
return new A.K(this,t.h("k(e.E)").a(b),t.h("K<e.E>"))},
ab(a,b){var t
A.v(this).h("~(e.E)").a(b)
for(t=this.gL(this);t.u();)b.$1(t.gt())},
J(a,b,c,d){var t,s
d.a(b)
A.v(this).Z(d).h("1(1,e.E)").a(c)
for(t=this.gL(this),s=b;t.u();)s=c.$2(s,t.gt())
return s},
W(a,b){var t,s,r=this.gL(this)
if(!r.u())return""
t=J.bF(r.gt())
if(!r.u())return t
if(b.length===0){s=t
do s+=J.bF(r.gt())
while(r.u())}else{s=t
do s=s+b+J.bF(r.gt())
while(r.u())}return s.charCodeAt(0)==0?s:s},
aT(a){return this.W(0,"")},
X(a,b){var t
A.v(this).h("k(e.E)").a(b)
for(t=this.gL(this);t.u();)if(b.$1(t.gt()))return!0
return!1},
aJ(a,b){var t=A.v(this).h("e.E")
if(b)t=A.x(this,t)
else{t=A.x(this,t)
t.$flags=1
t=t}return t},
eR(a){return this.aJ(0,!0)},
gn(a){var t,s=this.gL(this)
for(t=0;s.u();)++t
return t},
gV(a){return!this.gL(this).u()},
gaG(a){return!this.gV(this)},
i6(a,b){var t=A.v(this)
return new A.dY(this,t.h("k(e.E)").a(b),t.h("dY<e.E>"))},
ae(a,b){return A.nC(this,b,A.v(this).h("e.E"))},
bF(a,b){var t=A.v(this)
return new A.bf(this,t.h("k(e.E)").a(b),t.h("bf<e.E>"))},
gB(a){var t=this.gL(this)
if(!t.u())throw A.d(A.a1())
return t.gt()},
gA(a){var t,s=this.gL(this)
if(!s.u())throw A.d(A.a1())
do t=s.gt()
while(s.u())
return t},
R(a,b){var t,s
A.aH(b,"index")
t=this.gL(this)
for(s=b;t.u();){if(s===0)return t.gt();--s}throw A.d(A.eR(b,b-s,this,null,"index"))},
j(a){return A.po(this,"(",")")}}
A.e9.prototype={
R(a,b){var t=this.a
if(0>b||b>=t)A.C(A.eR(b,t,this,null,"index"))
return this.b.$1(b)},
gn(a){return this.a}}
A.aW.prototype={
j(a){return"MapEntry("+A.w(this.a)+": "+A.w(this.b)+")"}}
A.dK.prototype={
gT(a){return A.Q.prototype.gT.call(this,0)},
j(a){return"null"}}
A.Q.prototype={$iQ:1,
a5(a,b){return this===b},
gT(a){return A.cU(this)},
j(a){return"Instance of '"+A.ff(this)+"'"},
ga4(a){return A.rc(this)},
toString(){return this.j(this)}}
A.cV.prototype={
gn(a){return this.a.length},
j(a){var t=this.a
return t.charCodeAt(0)==0?t:t},
$ipL:1}
A.cG.prototype={
J(a,b,c,d){var t=this,s=A.v(t).Z(d)
s.h("1(2)").a(b)
s.h("1(3)").a(c)
A:{if(t instanceof A.aV){s=b.$1(t.a)
break A}if(t instanceof A.h){s=c.$1(t.a)
break A}s=null}return s}}
A.h.prototype={
a5(a,b){if(b==null)return!1
if(this===b)return!0
return this.$ti.b(b)&&b.a.a5(0,this.a)},
gT(a){var t=this.a
return t.gT(t)}}
A.aV.prototype={
a5(a,b){if(b==null)return!1
if(this===b)return!0
return this.$ti.b(b)&&b.a===this.a},
gT(a){return A.cU(this.a)}}
A.lL.prototype={
$1(a){return A.D(a)+1},
$S:3}
A.lM.prototype={
$1(a){var t=this.a*A.D(a)
return Math.abs(t-B.c.a2(t))<1e-9},
$S:11}
A.m_.prototype={
$4$reciprocal(a,b,c,d){var t,s,r,q,p,o,n,m
if(b<=0)return!1
t=this.a
if(t==null)return!0
s=new A.m0(t)
r=s.$1(b).ar()
q=d?J.oV(s.$1(1),r):r
s=s.$1(a)
p=J.eD(s,c?new A.f(q.a.m(0),q.b,q.c):q)
s=t.a.m(0)
o=t.b
n=t.c
m=p.p(0,new A.f(s,o,n))
s=m.a.K(0,$.S())
return s===0||m.gG()<=t.gG()-n+1},
$3(a,b,c){return this.$4$reciprocal(a,b,c,!1)},
$S:107}
A.m0.prototype={
$1(a){return A.aE(B.b.j(a),this.a.c+6)},
$S:4}
A.lY.prototype={
$1(a){return A.D(a)-50},
$S:3}
A.lZ.prototype={
$1(a){var t,s,r
A.D(a)
t=this.a-a
s=t*t
r=!1
if(s>1)if(s<1e4){r=B.c.a2(s)
r=Math.abs(s-r)<1e-10&&this.b.$3(a,r,t<0)}return r},
$S:11}
A.me.prototype={
$1(a){return A.D(a)+1},
$S:3}
A.mf.prototype={
$1(a){A.D(a)
return B.b.k(this.a,a*a)===0},
$S:11}
A.bP.prototype={
P(a){var t=this.a,s=t.length
if(a<s){if(!(a>=0))return A.c(t,a)
t=t[a]}else t=0
return t},
an(a){var t=this.a
return new A.O(t,A.o(t).h("O<1>")).J(0,0,new A.k1(a),u.i)},
eq(a,b){var t,s,r,q,p=this.a,o=a.a,n=Math.max(p.length-1,o.length-1)+1,m=J.cL(n,u.i)
for(t=o.length,s=p.length,r=0;r<n;++r){q=r<s?p[r]:0
m[r]=q+b*(r<t?o[r]:0)}return A.by(m)},
aI(a){var t,s,r,q,p,o=this.a.length-1
if(o<0||a.a.length-1<0)return A.by(A.i([],u.n))
o+=a.a.length-1
if(o>4)throw A.d(B.ag)
t=o+1
o=u.i
s=J.cL(t,o)
for(r=u.S,q=0;q<t;q=p){p=q+1
s[q]=A.P(p,new A.k2(),r).J(0,0,new A.k3(this,a,q),o)}return A.by(s)},
gc7(){var t=this,s=t.a.length-1
if(s<0)return"0"
return A.P(s+1,new A.kh(t),u.S).aK(0,new A.ki(t)).c4(0,new A.kj(t),u.R).aT(0)},
gam(){var t=this
return t.P(1)*t.P(1)-4*t.P(2)*t.P(0)},
gdl(){var t,s,r,q,p,o,n,m,l,k=this,j=k.a,i=j.length-1
if(i<1)return A.i([],u.n)
if(i===1)return A.i([-k.P(0)/k.P(1)],u.n)
if(i===2){if(k.gam()<0)return A.i([],u.n)
if(k.gam()===0)return A.i([-k.P(1)/(2*k.P(2))],u.n)
j=k.P(1)
i=k.P(1)<0?-1:1
t=-0.5*(j+i*Math.sqrt(k.gam()))
i=A.i([t/k.P(2),k.P(0)/t],u.n)
B.a.ds(i)
return i}if(k.P(i)!==1){i=A.o(j)
s=i.h("l<1,a>")
j=A.x(new A.l(j,i.h("a(1)").a(new A.k6(k)),s),s.h("r.E"))
return A.by(j).gdl()}r=j.length-1
q=J.cL(r,u.i)
for(i=j.length,p=0;p<r;p=o){o=p+1
q[p]=o*(o<i?j[o]:0)}n=A.by(q)
j=A.aR(j,0,A.fA(j.length-1,"count",u.S),A.o(j).c)
i=j.$ti
m=1+new A.l(j,i.h("a(r.E)").a(new A.k7(k)),i.h("l<r.E,a>")).aj(0,B.dp)
i=A.i([-m],u.n)
j=n.gdl()
s=A.o(j)
B.a.O(i,new A.K(j,s.h("k(1)").a(new A.k8(m)),s.h("K<1>")))
i.push(m)
s=A.P(i.length-1,null,u.z)
j=A.v(s)
l=j.h("bt<e.E,a>")
j=A.x(new A.bt(s,j.h("e<a>(e.E)").a(new A.k9(k,i,new A.ka(k),new A.kc(k))),l),l.h("e.E"))
return j},
b1(a){var t,s,r,q,p,o,n,m,l,k,j=this,i="x\\in\\mathbb{R}",h="\\varnothing",g=j.gdl()
if(a==="="){t=j.a.length-1
if(t<0)return i
if(t===2){if(!(j.gam()<0))t=B.c.k(j.gam(),1)===0&&B.c.k(Math.sqrt(j.gam()),1)!==0
else t=!0
t=t&&Math.abs(j.gam())<1e9}else t=!1
if(t){s=-j.P(1)/(2*j.P(2))
r=2*Math.abs(j.P(2))
q=Math.abs(j.gam())/(r*r)
if(B.c.k(q,1)===0)p=A.md(B.c.N(q))
else{t=B.c.k(Math.abs(j.gam()),1)===0?A.md(B.c.N(Math.abs(j.gam()))):A.bi(Math.sqrt(Math.abs(j.gam())))
p="\\frac{"+t+"}{"+A.bi(r)+"}"}t=s===0?"":A.dc(s)
o=j.gam()<0?"i":""
return"x="+t+"\\pm "+p+o}if(g.length===0)return h
t=A.o(g)
return new A.l(g,t.h("j(1)").a(new A.kd()),t.h("l<1,j>")).W(0,",\\quad ")}n=a==="\u2265"||a==="\u2264"
t=new A.kg(a)
if(g.length===0)return t.$1(j.P(0))?i:h
o=A.i([-1/0],u.n)
B.a.O(o,g)
o.push(1/0)
m=u.y
l=A.nv(o.length-1,new A.ke(j,o,t),m)
m=A.bv(l,0,m)
t=A.v(m)
k=new A.bt(m,t.h("e<j>(e.E)").a(new A.kf(o,n,l)),t.h("bt<e.E,j>")).W(0,"\\cup ")
return k.length===0?h:"x\\in "+k}}
A.k0.prototype={
$1(a){return A.t(a)===0},
$S:1}
A.k1.prototype={
$2(a,b){return A.t(a)*this.a+A.t(b)},
$S:8}
A.k2.prototype={
$1(a){return A.D(a)},
$S:3}
A.k3.prototype={
$2(a,b){A.t(a)
A.D(b)
return a+this.a.P(b)*this.b.P(this.c-b)},
$S:9}
A.k5.prototype={
$2(a,b){return u.aD.a(a).aI(this.a)},
$S:76}
A.kj.prototype={
$1(a){var t,s,r,q
A.D(a)
t=this.a
s=t.P(a)
if(s<0)r="-"
else r=a===t.a.length-1?"":"+"
q=a>0&&Math.abs(s)===1?"":A.dc(Math.abs(s))
A:{if(0===a){t=""
break A}if(1===a){t="x"
break A}t="x^{"+a+"}"
break A}return r+q+t},
$S:14}
A.kh.prototype={
$1(a){A.D(a)
return this.a.a.length-1-a},
$S:3}
A.ki.prototype={
$1(a){return this.a.P(A.D(a))!==0},
$S:11}
A.k6.prototype={
$1(a){var t=this.a
return A.t(a)/t.P(t.a.length-1)},
$S:0}
A.k7.prototype={
$1(a){var t=this.a
return Math.abs(A.t(a)/t.P(t.a.length-1))},
$S:0}
A.k8.prototype={
$1(a){return Math.abs(A.t(a))<this.a},
$S:1}
A.kc.prototype={
$3(a,b,c){var t,s,r=this,q=(a+b)/2
if(c===0||r.a.an(q)===0)return q
t=r.a
s=c-1
return J.J(t.an(a))===J.J(t.an(q))?r.$3(q,b,s):r.$3(a,q,s)},
$S:25}
A.ka.prototype={
$1(a){var t=this.a,s=t.a,r=new A.O(s,A.o(s).h("O<1>")).J(0,0,new A.kb(a),u.i)
return Math.abs(t.an(a))<=r*2e-15},
$S:1}
A.kb.prototype={
$2(a,b){return A.t(a)*Math.abs(this.a)+Math.abs(A.t(b))},
$S:8}
A.k9.prototype={
$1(a){var t,s,r,q,p=this,o=p.b
A.D(a)
t=o.length
if(!(a>=0&&a<t))return A.c(o,a)
s=o[a]
r=a+1
if(!(r<t))return A.c(o,r)
q=o[r]
o=p.c
if(o.$1(s))return A.i([s],u.n)
if(!o.$1(q)){o=p.a
o=J.J(o.an(s))===J.J(o.an(q))}else o=!0
if(o)return A.i([],u.n)
if(s<0&&q>0&&p.a.P(0)===0)return A.i([0],u.n)
return A.i([p.d.$3(s,q,80)],u.n)},
$S:29}
A.kd.prototype={
$1(a){return"x="+A.dc(A.t(a))},
$S:51}
A.kg.prototype={
$1(a){var t,s=this.a
A:{if(">"===s){t=a>0
break A}if("<"===s){t=a<0
break A}if("\u2265"===s){t=a>=0
break A}t=a<=0
break A}return t},
$S:1}
A.ke.prototype={
$1(a){var t,s,r,q=this.b,p=q.length
if(!(a<p))return A.c(q,a)
t=q[a]
s=a+1
if(!(s<p))return A.c(q,s)
r=q[s]
if(t==1/0||t==-1/0)q=r-1
else q=r==1/0||r==-1/0?t+1:(t+r)/2
return this.c.$1(this.a.an(q))},
$S:11}
A.kf.prototype={
$1(a){var t,s,r,q,p,o,n,m,l=this
u.d3.a(a)
t=a.a
s=l.a
r=s.length
if(!(t>=0&&t<r))return A.c(s,t)
q=s[t]
p=t+1
if(!(p<r))return A.c(s,p)
o=s[p]
if(!a.b){s=!1
if(l.b)if(t>0){s=l.c
r=t-1
if(!(r<s.length))return A.c(s,r)
r=!s[r]
s=r}if(s)return A.i(["\\{"+A.dc(q)+"\\}"],u.s)
return A.i([],u.s)}if(q==1/0||q==-1/0)n="(-\\infty"
else{s=l.b?"[":"("
n=s+A.dc(q)}if(o==1/0||o==-1/0)m="\\infty)"
else{s=A.dc(o)
m=s+(l.b?"]":")")}return A.i([n+","+m],u.s)},
$S:52}
A.cw.prototype={
hD(){var t,s,r,q,p,o,n,m,l,k,j,i=this.a,h=i.a,g=h.i(0,B.E)
g.toString
t=J.a5(g)
s=t.i(g,1)
r=t.i(g,3)
q=h.i(0,B.f)
q.toString
if(!(J.b2(J.Z(q))===9)){q=h.i(0,B.f)
q.toString
r=A.de(r,J.b2(J.Z(q)))}p=t.i(g,4)
q=h.i(0,B.f)
q.toString
if(!(J.b2(J.Z(q))===9)){h=h.i(0,B.f)
h.toString
p=A.de(p,J.b2(J.Z(h)))}o=B.c.a2(t.i(g,5))
if(p>r)throw A.d(B.W)
n=i.d
m=n===4?new A.bk(i).a0(t.i(g,2)):null
l=m==null?(13-t.i(g,2))/12:(360-(A.W(m)-1)*30-Math.min(30,A.T(m)-1))/360
k=r-p
j=A.P(o,null,u.z).J(0,new A.cn(r,0,0),new A.fH(this,s,l,p,g,n,new A.fI(k,s),new A.fJ(k,s)),u.gz)
i=j.a
t.aL(g,6,A.i([j.c,i,i-p],u.n))},
dw(a2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=this.a
if(a1.b===0)throw A.d(B.W)
t=a1.a
s=t.i(0,B.U)
s.toString
t=t.i(0,B.a7)
t.toString
r=a1.c
q=r===1||r===3
p=r===2
o=p||r===3
n=new A.h_()
m=new A.fY(A.P(a1.b,new A.fK(t,r,n,q,o),u.eF).aJ(0,!1))
l=m.$1(new A.fL())
a1=J.aM(s)
a1.D(s,1,l)
t=m.$1(new A.fM())
if(typeof t!=="number")return t.I()
k=t/l
t=m.$1(new A.fQ())
if(typeof t!=="number")return t.I()
j=t/l
i=m.$1(new A.fR(k))
h=m.$1(new A.fS(j))
if(l<=1)t=a2===3||a2===6
else t=!1
if(t)throw A.d(B.W)
t=Math.max(l-1,1)
g=u.n
a1.aL(s,2,A.i([k,Math.sqrt(i/t),Math.sqrt(i/l),j,Math.sqrt(h/t),Math.sqrt(h/l)],g))
a1.aL(s,13,A.i([k*l,m.$1(new A.fT()),j*l,m.$1(new A.fU()),m.$1(new A.fV())],g))
if(a2<8||a2>12)return
t=m.$1(new A.fW())
if(typeof t!=="number")return t.I()
f=t/l
t=m.$1(new A.fX())
if(typeof t!=="number")return t.I()
e=t/l
d=m.$1(new A.fN(f))
c=m.$1(new A.fO(e))
b=m.$1(new A.fP(f,e))
if(d===0||c===0)throw A.d(B.an)
a=b/d
a0=e-a*f
A:{if(8===a2){t=o?Math.exp(a0):a0
break A}if(9===a2){t=p?Math.exp(a):a
break A}if(10===a2){t=b/Math.sqrt(d*c)
break A}if(11===a2){t=n.$2(a1.i(s,12),o)
if(typeof t!=="number")return t.a1()
t=(t-a0)/a
if(q)t=Math.exp(t)
break A}t=n.$2(a1.i(s,11),q)
if(typeof t!=="number")return A.aq(t)
t=a0+a*t
if(o)t=Math.exp(t)
break A}a1.D(s,a2,A.al(t))},
f4(a1,a2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=null,a0=this.a.a.i(0,a1)
a0.toString
t=J.a5(a0)
s=t.i(a0,0)
r=t.i(a0,1)
q=t.i(a0,2)
A:{p=B.aG===a1
o=p
n=a
if(o){n=0===a2
o=n
m=a2
l=!0
k=!0}else{m=a
l=!1
k=!1
o=!1}if(o){a0=r/Math.pow(1+q/100,t.i(a0,3))
break A}j=a
if(p){if(k)o=m
else{o=a2
m=o
k=!0}j=1===o
o=j
i=!0}else{i=!1
o=!1}if(o){a0=s*Math.pow(1+q/100,t.i(a0,3))
break A}h=a
if(p){if(k)o=m
else{o=a2
m=o
k=!0}h=2===o
o=h
g=!0}else{g=!1
o=!1}if(o){a0=(Math.pow(r/s,1/t.i(a0,3))-1)*100
break A}f=a
if(p){if(k)o=m
else{o=a2
m=o
k=!0}f=3===o
o=f
e=!0}else{e=!1
o=!1}if(o){a0=Math.log(r/s)/Math.log(1+q/100)
break A}d=B.aw===a1
o=d
if(o)if(l)o=n
else{if(k)o=m
else{o=a2
m=o
k=!0}n=0===o
o=n
l=!0}else o=!1
if(o){a0=A.cr(r/100,1/q)*100*q
break A}if(d)if(i)o=j
else{if(k)o=m
else{o=a2
m=o
k=!0}j=1===o
o=j
i=!0}else o=!1
if(o){a0=A.cr(s/(100*q),q)*100
break A}c=B.aI===a1
o=c
if(o)if(l)o=n
else{if(k)o=m
else{o=a2
m=o
k=!0}n=0===o
o=n
l=!0}else o=!1
if(o){a0=r*(1-q/100)
break A}if(c)if(i)o=j
else{if(k)o=m
else{o=a2
m=o
k=!0}j=1===o
o=j
i=!0}else o=!1
if(o){a0=s/(1-q/100)
break A}if(c)if(g)o=h
else{if(k)o=m
else{o=a2
m=o
k=!0}h=2===o
o=h
g=!0}else o=!1
if(o){a0=100*(r-s)/r
break A}b=B.aH===a1
o=b
if(o)if(l)o=n
else{if(k)o=m
else{o=a2
m=o
k=!0}n=0===o
o=n}else o=!1
if(o){a0=(q-r)*t.i(a0,4)-t.i(a0,3)
break A}if(b)if(i)o=j
else{if(k)o=m
else{o=a2
m=o
k=!0}j=1===o
o=j}else o=!1
if(o){a0=q-(s+t.i(a0,3))/t.i(a0,4)
break A}if(b)if(g)o=h
else{if(k)o=m
else{o=a2
m=o
k=!0}h=2===o
o=h}else o=!1
if(o){a0=r+(s+t.i(a0,3))/t.i(a0,4)
break A}if(b)if(e)o=f
else{if(k)o=m
else{o=a2
m=o
k=!0}f=3===o
o=f}else o=!1
if(o){a0=(q-r)*t.i(a0,4)-s
break A}if(b)o=4===(k?m:a2)
else o=!1
if(o){a0=(s+t.i(a0,3))/(q-r)
break A}a0=A.C(B.W)}return A.al(a0)}}
A.fI.prototype={
$1(a){return this.a*a/this.b},
$S:0}
A.fJ.prototype={
$1(a){var t=B.c.d9(a),s=this.b
return this.a*(t*(2*s-t+1)/2+(a-t)*(s-t))/(s*(s+1)/2)},
$S:0}
A.fH.prototype={
$2(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
u.gz.a(a)
t=g.b
s=a.b
r=t-s
if(r<=0)return new A.cn(a.a,t,0)
q=J.a6(b,0)?g.c:1
p=Math.min(r,q)
o=s+p
q=a.a
n=q-g.d
m=g.a.a.a
l=m.i(0,B.f)
l.toString
if(J.b2(J.Z(l))===9)k=n
else{l=m.i(0,B.f)
l.toString
k=A.de(n,J.b2(J.Z(l)))}j=Math.min(k,q*J.n(g.e,0)/100/t)*p
i=g.f
A:{if(0===i||4===i){t=g.r
l=t.$1(o)
s=t.$1(s)
if(typeof l!=="number")return l.a1()
if(typeof s!=="number")return A.aq(s)
s=l-s
t=s
break A}if(1===i){t=g.w
l=t.$1(o)
s=t.$1(s)
if(typeof l!=="number")return l.a1()
if(typeof s!=="number")return A.aq(s)
s=l-s
t=s
break A}if(3===i||5===i){t=Math.max(n/r*p,j)
break A}t=j
break A}if(r<=p)h=k
else{s=m.i(0,B.f)
s.toString
if(!(J.b2(J.Z(s))===9)){s=m.i(0,B.f)
s.toString
s=A.de(t,J.b2(J.Z(s)))
t=s}h=Math.min(k,t)}t=q-h
s=m.i(0,B.f)
s.toString
if(!(J.b2(J.Z(s))===9)){s=m.i(0,B.f)
s.toString
s=A.de(t,J.b2(J.Z(s)))
t=s}return new A.cn(t,o,h)},
$S:54}
A.h_.prototype={
$2(a,b){return b?A.al(Math.log(a)):a},
$S:57}
A.fK.prototype={
$1(a){var t=this,s=t.a,r=2*A.D(a),q=J.a5(s),p=q.i(s,r),o=q.i(s,r+1)
s=t.b===4
if(s)r=o<1||B.c.k(o,1)!==0
else r=!1
if(r)throw A.d(B.a8)
s=s?o:1
r=t.c
return new A.ep([p,r.$2(p,t.d),o,r.$2(o,t.e),s])},
$S:66}
A.fY.prototype={
$1(a){return B.a.J(this.a,0,new A.fZ(u.fC.a(a)),u.i)},
$S:68}
A.fZ.prototype={
$2(a,b){var t,s
A.t(a)
u.eF.a(b)
t=this.a.$1(b)
s=b.a[4]
if(typeof t!=="number")return t.q()
return a+t*s},
$S:70}
A.fL.prototype={
$1(a){return 1},
$S:2}
A.fM.prototype={
$1(a){return a.a[0]},
$S:2}
A.fQ.prototype={
$1(a){return a.a[2]},
$S:2}
A.fR.prototype={
$1(a){return Math.pow(a.a[0]-this.a,2)},
$S:2}
A.fS.prototype={
$1(a){return Math.pow(a.a[2]-this.a,2)},
$S:2}
A.fT.prototype={
$1(a){var t=a.a[0]
return t*t},
$S:2}
A.fU.prototype={
$1(a){var t=a.a[2]
return t*t},
$S:2}
A.fV.prototype={
$1(a){var t=a.a
return t[0]*t[2]},
$S:2}
A.fW.prototype={
$1(a){return a.a[1]},
$S:2}
A.fX.prototype={
$1(a){return a.a[3]},
$S:2}
A.fN.prototype={
$1(a){return Math.pow(a.a[1]-this.a,2)},
$S:2}
A.fO.prototype={
$1(a){return Math.pow(a.a[3]-this.a,2)},
$S:2}
A.fP.prototype={
$1(a){var t=a.a
return(t[1]-this.a)*(t[3]-this.b)},
$S:2}
A.av.prototype={
a_(){return"Operation."+this.b},
bX(a,b){var t,s,r,q=this
A:{if(B.aW===q){t=a+b
break A}if(B.aX===q){t=a-b
break A}if(B.cx===q){t=a*b
break A}s=B.cy===q
t=s&&b===0?A.C(B.an):null
if(s){t=a/b
break A}r=B.cz===q
if(r&&a<0&&B.c.k(1/b,2)===1){t=-Math.pow(-a,b)
break A}if(r){t=Math.pow(a,b)
break A}if(B.cA===q||B.aY===q){t=q.fh(a,b)
break A}if(B.aV===q){t=b
break A}}return A.al(t)},
fh(a,b){var t
if(B.c.k(a,1)!==0||B.c.k(b,1)!==0||b<=0||a<b)throw A.d(B.W)
t=this===B.aY?Math.min(b,a-b):b
if(t>1000)throw A.d(B.an)
return A.P(B.c.N(t),null,u.z).J(0,1,new A.jW(this,a),u.i)}}
A.jW.prototype={
$2(a,b){var t
A.t(a)
A.bX(b)
t=this.a===B.aY?b+1:1
return A.al(a*(this.b-b)/t)},
$S:32}
A.ig.prototype={
dz(a,b){var t,s=this.c=!1,r=this.a
if(r.length===0)return
t=B.a.gA(r).b
if(b)s=t===B.aW||t===B.aX
this.b=new A.el(t,s,a)},
f5(a){return this.dz(a,!1)},
gd1(){var t=this.a,s=A.o(t)
return new A.K(t,s.h("k(1)").a(new A.ij()),s.h("K<1>")).gn(0)},
aE(a){B.a.aE(this.a)
this.b=null
this.c=!1},
d7(a,b,c,d){var t,s,r,q,p=d==null
if(p)t=0
else t=b?d.c:1
s=this.a
r=A.o(s).h("O<1>")
q=new A.O(s,r).f6(0,r.h("k(r.E)").a(new A.ik(t,c,d))).J(0,new A.cZ(0,a),new A.il(),u.eb)
p=!p
if(p&&s.length-q.a-this.gd1()>=8)throw A.d(B.bR)
r=s.length
B.a.i2(s,r-q.a,r)
if(c&&s.length!==0){if(0>=s.length)return A.c(s,-1)
s.pop()}if(p)B.a.H(s,new A.d2(q.b,d))
return q.b},
hL(a,b){return this.d7(a,!1,b,null)},
hM(a,b,c){return this.d7(a,b,!1,c)},
an(a){return this.d7(a,!1,!1,null)}}
A.ij.prototype={
$1(a){return u.O.a(a).b===B.aV},
$S:34}
A.ik.prototype={
$1(a){var t=u.O.a(a).b
if(t.c>=this.a)t=!(this.b||this.c!=null)||t!==B.aV
else t=!1
return t},
$S:34}
A.il.prototype={
$2(a,b){u.eb.a(a)
u.O.a(b)
return new A.cZ(a.a+1,b.b.bX(b.a,a.b))},
$S:84}
A.a2.prototype={}
A.e3.prototype={}
A.eP.prototype={
bB(a){var t,s,r,q,p,o,n,m=this
if(a.length!==0){t=m.a
t=a==="tick"?t.aD():t.$1(A.nm(B.bx,a,u.P))
m.b=t.J(0,new A.is(),new A.it(),u.aj)}s=m.b
A:{if(s instanceof A.bc){t=new A.ap(s.a,s.b+" "+s.c,!1)
break A}if(s instanceof A.aO){t=new A.ap("Error "+s.a,"",!0)
break A}if(s instanceof A.ce){t=new A.ap(""+s.a+"-"+s.b,"PRGM",!1)
break A}t=null}r=t.a
q=t.b
p=t.c
t=B.d.eU(q)
o=m.a
n=o.geP()
return new A.e3(r,t,"",n,o.geJ()?1000:60,p)}}
A.is.prototype={
$1(a){return u.dY.a(a)},
$S:85}
A.it.prototype={
$1(a){return u.aj.a(a)},
$S:86}
A.h7.prototype={
bB(a){var t,s,r,q
if(a.length!==0)this.a.bB(A.nm(B.cl,a,u.l))
t=this.a
s=t.gd4().a
r=s[2]
q=s[1]
return new A.e3(r,s[0],q,!1,60,t.ax!=null)}}
A.lK.prototype={
$1(a){var t,s
u.P.a(a)
if(this.a){A:{if(B.J===a){t="RPN"
break A}if(B.k===a){t="ALG"
break A}t=a.d
break A}s=t}else s=a.d
return new A.a2(a.b,a.c,s,a.e)},
$S:90}
A.m1.prototype={
$1(a){var t
u.h.a(a)
t=a.b
return!B.bN.v(0,t.length===0?a.a:t)},
$S:46}
A.lz.prototype={
$1(a){return u.cD.a(a).b===this.a},
$S:94}
A.lA.prototype={
$0(){return B.b4},
$S:95}
A.kv.prototype={
bB(a){var t,s,r,q,p,o,n,m,l,k,j=this
if(B.d.a6(a,"text:"))j.a.di(B.d.ah(a,5))
else if(a.length!==0){t=j.a
s=B.a.ez(A.ov(t.a),new A.kw(a),new A.kx(a))
r=t.f
q=s.hy(r)
p=q==="SHIFT"
if(p||q==="ALPHA"){o=p?B.cu:B.cv
t.f=r===o?B.aD:o}else j.hO(q)}t=j.a
n=t.Q
A:{if(n instanceof A.aI){r=new A.y(n.hF(t.d,t.c,t.e),!1)
break A}if(n instanceof A.cg){r=new A.y("Error: "+n.a.b,!0)
break A}r=B.fq
break A}m=r.a
p=m.length===0&&t.r.length===0?"0":m
l=t.r
k=A.i([t.c.c],u.s)
t=t.f
if(t!==B.aD)k.push(t.b.toUpperCase())
return new A.e3(p,B.a.W(k,"  "),l,!1,60,r.b)},
hO(a){var t,s=this.a
s.f=B.aD
A:{if("left"===a){s.bA(-1)
break A}if("right"===a){s.bA(1)
break A}if("DEL"===a){t=s.w
if(t>0){s.bA(-1)
s.r=B.d.c5(s.r,s.w,t,"")}s.Q=B.ao
break A}if("AC"===a){s.di("")
break A}if("angle"===a){s.c=B.eT[(s.c.a+1)%3]
s.Q=B.ao
break A}if("evaluate"===a||"solve"===a){s.ep(a==="solve")
break A}t="dms"===a
if(t||"eng"===a||"fraction"===a||"format"===a){if(s.Q instanceof A.cD&&s.r.length!==0)s.eo()
B:{if(t){t=B.cB
break B}if("eng"===a){t=B.cC
break B}if("fraction"===a){t=B.bA
break B}t=s.d===B.bz?B.bA:B.bz
break B}s.d=t
break A}if("add"===a||"subtract"===a||"store"===a){s.ia(a)
break A}s.hS(0,a)}}}
A.kw.prototype={
$1(a){return u.h.a(a).a===this.a},
$S:46}
A.kx.prototype={
$0(){return new A.m(this.a,"","","")},
$S:96}
A.lD.prototype={
$1(a){return u.ev.a(a)!==B.dj},
$S:98}
A.lE.prototype={
$1(a){u.ev.a(a)
return new A.a2(a.c,a.d,a.e,a.f)},
$S:99}
A.lF.prototype={
$1(a){return u.l.a(a)!==B.bq},
$S:100}
A.lG.prototype={
$1(a){u.l.a(a)
return new A.a2(a.b,a.c,a.d,"")},
$S:101}
A.lH.prototype={
$1(a){var t
u.h.a(a)
t=a.a
return new A.a2(t,t,a.c,a.d)},
$S:102}
A.lC.prototype={
$1(a){var t=this.a.bB(A.az(a))
return B.bu.d6(A.mv(["value",t.a,"indicators",t.b,"expression",t.c,"running",t.d,"delay",t.e,"rejected",t.f],u.R,u.K),null)},
$S:104}
A.lV.prototype={
$1(a){var t
u.fZ.a(a)
t=u.R
return A.mv(["command",a.a,"label",a.b,"upper",a.c,"lower",a.d],t,t)},
$S:106}
A.lX.prototype={
$1(a){var t
u.cD.a(a)
t=u.R
return A.mv(["value",a.b,"label",a.c],t,t)},
$S:47}
A.cb.prototype={
a_(){return"Prefix."+this.b}}
A.h4.prototype={
ga9(){var t=this.c
return t===$?this.c=new A.jS(this):t},
da(a){var t,s,r=this.a.a.i(0,B.f)
r.toString
t=J.b2(J.Z(r))
r=Math.abs(a)
if(!(r>=9999999999.5))r=a!==0&&r<1e-9
else r=!0
if(r)return B.c.bn(a,6).toUpperCase()
if(t===9)return B.d.dj(B.c.j(A.G(B.c.bo(a,10))),A.bd("\\.0$",!0),"")
r=new A.h6(t)
s=A.de(a,r.$1(a))
return B.c.bD(s,r.$1(s))},
gd4(){var t,s,r,q,p,o,n,m=this,l=m.r.length===0,k=!l||m.d===B.h||m.w.length!==0
if(!l)t=""
else if(m.d!==B.h&&m.w.length===0){l=m.ga9()
s=l.gbc()
if(s==null){s=l.a
r=s.d
l=r===B.E&&l.gbZ()?"DT1":r.hY(s.e)}else l=s
t=l}else{l=m.w
t=l}q=m.r
if(!(q.length!==0))q=!k?m.ga9().ghP():m.da(m.f)
l=m.ax
s=l==null
r=s?t:""
if(s)l=q
else l="Error "+A.w(l.a)
s=m.x
p=A.i([],u.s)
if(m.x)p.push("2ND")
if(m.y)p.push("INV")
if(m.z)p.push("HYP")
o=m.as
if(o!==B.bB){o=o.a
if(!(o<4))return A.c(B.cs,o)
p.push(B.cs[o])}o=m.b
if(o.b!=null||o.c)p.push("K")
if(m.Q&&m.d===B.V&&m.e<2){n=A.mx(new A.bk(m.a).a0(m.f))-1
if(!(n>=0&&n<7))return A.c(B.cm,n)
p.push(B.cm[n])}n=m.a.a.i(0,B.Z)
n.toString
if(J.a6(J.Z(n),1))p.push("BGN")
n=m.a.a.i(0,B.f)
n.toString
if(J.n(n,1)===1)p.push("RAD")
if(o.gd1()>0)p.push("( )")
if(m.d!==B.h)B.a.O(p,m.ga9().gdd())
if(m.Q)p.push("\u2731")
return new A.en([B.a.W(p,"  "),r,l,s])},
bB(a){var t,s,r,q=this
try{if(q.ax!=null){q.ax=null
q.r=""
q.b.aE(0)
q.aN()
s=q.d
if(s!==B.h){s=q.a.a.i(0,s)
s.toString
s=J.n(s,q.e)}else s=0
q.aV(s)
if(a===B.aP){s=q.gd4()
return new A.h(s,u.h8)}}q.Q=!1
q.h0(a)
s=q.gd4()
return new A.h(s,u.h8)}catch(r){s=A.c_(r)
if(s instanceof A.aN){t=s
q.ax=t
q.aN()
return new A.aV(t,u.f8)}else throw r}},
aN(){var t=this
t.x=t.y=t.z=!1
t.as=B.bB
t.at=null},
a8(a,b,c){var t=this,s=A.al(a)
t.f=s
t.r=""
t.w=c
if(b)t.a.r=s},
aV(a){return this.a8(a,!1,"")},
bV(a,b){return this.a8(a,!1,b)},
cI(a,b){return this.a8(a,b,"")},
dJ(a){var t,s,r,q,p=this,o=a==="."
if(o&&B.d.v(p.r,"."))return
t=!o
if(t){s=p.r
r=A.bd("\\D",!0)
s=A.as(s,r,"").length>=10}else s=!1
if(s)return
q=p.r
if(q==="0"&&t)q=""
o=q.length===0&&o?"0.":q+a
p.r=o
p.f=A.G(o)
p.w=""},
b3(a){var t,s=this,r=s.as
if(r===B.aE||r===B.aZ){s.at=a
return}r=s.f
t=s.a.a.i(0,B.f)
t.toString
t=s.b.hM(r,J.n(t,4)===1,a)
s.bV(t,s.d!==B.h?" ":"")},
cw(){var t,s,r,q,p=this,o=p.b
if(o.c)o.f5(p.f)
t=o.b
s=o.a.length===0&&t!=null
r=p.f
if(s){o=t.a
s=t.c
q=o.bX(r,s*(t.b?r:1))}else q=o.an(r)
p.a8(q,!0,p.d!==B.h?" ":"")},
h0(a){var t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=" "
if(a===B.bq)return
t=i.b
if(t.b!=null&&A.dN(a.c,h)==null&&a!==B.aN&&a!==B.aL)t.b=null
if(a===B.bT){i.x=!i.x
return}s=i.x
i.x=!1
if(s&&a.d.length!==0){i.hh(a)
return}if(a===B.bf){i.y=!i.y
return}if((i.y||i.z)&&B.hw.v(0,a)){i.eh(a)
return}r=a.c
q=A.dN(r,h)
if(A.ez(q)){t=i.as
if(t===B.aE||t===B.aZ){t=i.a.a.i(0,B.bP)
t.toString
r=i.as
p=i.at
if(r===B.aE){r=p==null?h:p.bX(J.n(t,q),i.f)
J.ah(t,q,r==null?i.f:r)
i.r=""}else{r=p==null?h:p.bX(i.f,J.n(t,q))
t=r==null?J.n(t,q):r
i.bV(t,i.d!==B.h?g:"")}i.aN()
return}i.dJ(r)
return}o=a.gi8()
if(A.ez(o)){p=i.a.a.i(0,B.Q)
p.toString
n=i.as
m=n===B.cE
if(m)J.ah(p,o,new A.e_(i.a).b1(o))
else if(n!==B.aZ){if(t.a.length!==0)i.cw()
J.ah(p,o,i.f)}i.aN()
t=J.n(p,o)
i.a8(t,m,i.d!==B.h?g:r)
i.Q=m
return}A:{if(B.bd===a){if(i.d!==B.h)i.ga9().hz()
else i.as=B.cE
break A}if(B.be===a){if(i.d!==B.h)i.ga9().hI()
break A}if(B.aQ===a||B.aM===a){if(i.d!==B.h){t=i.ga9()
t.bA(a===B.aQ?-1:1)}break A}if(B.c1===a){i.ga9().aY(B.P)
break A}if(B.c5===a){i.ga9().aY(B.ax)
break A}if(B.c_===a){i.ga9().aY(B.ay)
break A}if(B.bl===a){i.as=B.aE
break A}if(B.c9===a){i.as=B.aZ
break A}if(B.aP===a){if(i.d===B.ak){i.ga9().aY(B.h)
return}if(i.r.length===0)t.aE(0)
i.aN()
t=i.d
if(t!==B.h){t=i.a.a.i(0,t)
t.toString
t=J.n(t,i.e)}else t=0
i.aV(t)
break A}if(B.aN===a){i.dJ(".")
break A}if(B.bc===a){t=i.r
if(t.length!==0){i.r=B.d.a6(t,"-")?B.d.ah(t,1):"-"+t
i.f=-i.f}else{t=i.f
r=i.d!==B.h?g:""
i.bV(-t,r)}break A}if(B.bW===a){t=i.r
r=t.length
if(r===0)return
t=i.r=B.d.Y(t,0,r-1)
t=A.bQ(t==="-"?i.r="":t)
i.f=t==null?0:t
break A}if(B.bm===a){i.b3(B.aW)
break A}if(B.bp===a){i.b3(B.aX)
break A}if(B.bs===a){i.b3(B.cx)
break A}if(B.bg===a){i.b3(B.cy)
break A}if(B.aK===a){i.b3(B.cz)
break A}if(B.aJ===a){if(t.gd1()>=15)throw A.d(B.bR)
B.a.H(t.a,B.fy)
i.aV(0)
break A}if(B.aO===a){i.aV(t.hL(i.f,!0))
break A}if(B.aL===a){i.cw()
break A}if(B.bi===a){l=A.pn(t.a,u.O)
B:{r=!1
if(u.e_.b(l)){k=l.a
j=l.b
if(B.aW!==j)r=B.aX===j
else r=!0}else k=h
if(r){r=k
break B}r=1
break B}if(t.c)t.dz(i.f/100,!0)
t=i.f
p=i.d!==B.h?g:""
i.a8(r*t/100,!0,p)
break A}if(B.bn===a){t=i.f
if(t<=0)throw A.d(B.W)
t=Math.log(t)
i.a8(t,!0,i.d!==B.h?g:"")
break A}if(B.c2===a){t=Math.sqrt(i.f)
i.a8(t,!0,i.d!==B.h?g:"")
break A}if(B.c7===a){t=i.f
r=i.d!==B.h?g:""
i.a8(t*t,!0,r)
break A}if(B.bS===a){t=i.f
r=i.d!==B.h?g:""
i.a8(1/t,!0,r)
break A}break A}},
eh(a){var t,s=this,r=s.f,q=s.y,p=s.z,o=s.a.a.i(0,B.f)
o.toString
t=A.rF(a.a-21,r,p,q,J.n(o,1)===1)
s.aN()
s.a8(t,!0,s.d!==B.h?" ":"")},
hh(a){var t,s,r,q=this,p=" ",o=2147483647
A:{if(B.bd===a){t=B.h
break A}if(B.bo===a){t=B.n
break A}if(B.bk===a){t=B.aj
break A}if(B.bj===a){t=B.Z
break A}if(B.bU===a){t=B.a7
break A}if(B.c0===a){t=B.U
break A}if(B.c4===a){t=B.G
break A}if(B.c3===a){t=B.E
break A}if(B.bX===a){t=B.aG
break A}if(B.c6===a){t=B.aH
break A}if(B.bZ===a){t=B.V
break A}if(B.c8===a){t=B.aw
break A}if(B.bY===a){t=B.aI
break A}if(B.bV===a){t=B.bP
break A}if(B.aN===a){t=B.f
break A}if(B.bc===a){t=B.ak
break A}t=null
break A}if(t!=null){q.ga9().aY(t)
return}B:{if(B.be===a){q.ga9().eS()
break B}if(B.aQ===a||B.aM===a){q.ga9().hG(a===B.aM)
break B}if(B.aP===a){q.ga9().aE(0)
break B}if(B.bh===a){q.a.cX(0,B.Q)
q.ga9().aY(B.h)
break B}if(B.br===a){t=q.f
s=q.a.a.i(0,B.n)
s.toString
s=J.n(s,0)
r=q.d!==B.h?p:""
q.a8(t*s,!0,r)
break B}if(B.aL===a){t=q.a.r
q.bV(t,q.d!==B.h?p:"")
break B}if(B.bf===a){q.z=!q.z
break B}if(B.aJ===a||B.aO===a||B.aK===a){q.eh(a)
break B}if(B.bn===a){t=Math.exp(q.f)
q.a8(t,!0,q.d!==B.h?p:"")
break B}if(B.bl===a){t=A.G(q.da(q.f))
q.a8(t,!0,q.d!==B.h?p:"")
break B}if(B.bs===a){t=q.f
if(t<0||t>69||B.c.k(t,1)!==0)throw A.d(B.W)
t=A.P(B.c.N(t),null,u.z).J(0,1,new A.h5(),u.i)
q.a8(t,!0,q.d!==B.h?p:"")
break B}if(B.bp===a){q.b3(B.cA)
break B}if(B.bm===a){q.b3(B.aY)
break B}if(B.bg===a){if(q.as===B.aE){q.a.sf2(Math.max(1,B.b.k(B.c.a2(Math.abs(q.f)),o)))
q.aN()
return}t=q.a
s=B.b.k(t.f*48271,o)
t.f=s
t=q.d!==B.h?p:""
q.a8(s/2147483647,!0,t)
break B}if(B.bi===a){t=q.b
t.c=t.a.length!==0
break B}break B}}}
A.h6.prototype={
$1(a){return Math.min(this.a,10-B.b.j(B.c.N(Math.abs(a))).length)},
$S:119}
A.h5.prototype={
$2(a,b){return A.t(a)*A.bX(J.eD(b,1))},
$S:32}
A.jS.prototype={
gdd(){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,c=this.a,b=c.d
A:{if(B.P===b){t=c.e
t=t>0&&t<=c.a.e*2
break A}if(B.a7===b){t=c.e<c.a.b*2
break A}t=!1
break A}s=c.e
B:{r=B.aj===b
q=d
if(r){q=0===s
p=q
o=s}else{o=d
p=!1}n=!0
if(!p){if(B.E===b){if(r){p=o
m=r}else{p=s
o=p
m=!0}p=5===p}else{m=r
p=!1}if(!p){if(B.G===b){l=!0
if(m)p=o
else{p=s
m=l
o=p}if(6!==p){if(m)p=o
else{p=s
m=l
o=p}p=7===p}else p=!0}else p=!1
if(!p){k=B.ax===b
j=d
if(k){if(m)p=o
else{p=s
o=p
m=!0}j=1===p
p=j}else p=!1
if(!p){if(B.U===b){l=!0
if(m)p=o
else{p=s
m=l
o=p}if(11!==p){if(m)p=o
else{p=s
m=l
o=p}p=12===p}else p=!0}else p=!1
if(!p){if(B.aw===b){if(r)p=q
else{if(m)p=o
else{p=s
o=p
m=!0}q=0===p
p=q}if(!p)if(k)p=j
else{j=1===(m?o:s)
p=j}else p=!0}else p=!1
if(!p)if(B.ay!==b)if(B.aG!==b)if(B.aI!==b)p=B.aH===b
else p=n
else p=n
else p=n
else p=n}else p=n}else p=n}else p=n}else p=n}else p=n
n=!0
if(p){p=n
break B}if(B.V===b){if(s!==2)if(s<2){p=c.a.a.i(0,b)
p.toString
p=J.n(p,3)===0}else p=!1
else p=n
break B}p=!1
break B}i=c.d
h=c.e
C:{if(B.ak===i){n=!0
break C}n=!0
if(B.ay!==i){g=B.ax===i
if(g){f=1===h
e=h}else{e=d
f=!1}if(!f)if(B.G===i)n=8===(g?e:h)
else n=!1}if(n){n=!1
break C}if(B.aj===i){n=h<2
break C}if(B.E===i){n=h===0?B.a.v(A.i([2,3,5],u.t),c.a.d):h<6
break C}if(B.U===i){n=h===11||h===12
break C}n=this.gbc()==null
break C}f=A.i([],u.s)
if(n)f.push("ENTER")
if(p)f.push("COMPUTE")
if(this.gbc()!=null&&c.d!==B.ak)f.push("SET")
if(c.d.gcc()>1)f.push("\u2191\u2193")
if(t)f.push("DEL")
if(t){t=c.d
c=c.a
c=t===B.P?c.e<24:c.b<50}else c=!1
if(c)f.push("INS")
return f},
gbZ(){var t,s,r,q,p,o,n,m,l,k=null,j=this.a,i=j.d,h=j.e
A:{t=B.V===i
s=k
if(t){s=0===h
r=s
if(!r)r=1===h
else r=!0
q=h}else{q=k
r=!1}p=k
o=!1
n=!0
if(!r){m=!0
if(B.G===i){if(t){r=s
l=t}else{s=0===h
r=s
l=m
q=h}o=!r
if(o){if(l){r=q
m=l}else{r=h
q=r}p=2===r
r=p}else{r=n
m=l}}else{m=t
r=!1}}else{r=n
m=t}if(r){j=!0
break A}if(B.E===i)if(o)r=p
else{p=2===(m?q:h)
r=p}else r=!1
if(r){j=j.a.d===4
break A}j=!1
break A}return j},
gbc(){var t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=this.a,f=g.d,e=g.e
A:{t=B.Z===f
s=h
if(t){s=0===e
r=s
q=e}else{q=h
r=!1}if(r){g=g.a.a.i(0,B.Z)
g.toString
g=J.a6(J.Z(g),1)?"BGN":"END"
break A}p=B.V===f
o=h
if(p){if(t){r=q
n=t}else{r=e
q=r
n=!0}o=3===r
r=o}else{n=t
r=!1}m=!r
l=h
k=h
j=!1
if(m){l=B.G===f
r=l
if(r){if(n)r=q
else{r=e
q=r
n=!0}k=4===r
r=k
j=!0}else r=!1}else r=!0
if(r){r=g.a.a.i(0,f)
r.toString
g=J.n(r,g.e)===0?"ACT":"360"
break A}if(m)r=l
else{l=B.G===f
r=l}if(r){if(n)r=q
else{r=e
q=r
n=!0}r=5===r}else r=!1
if(r){r=g.a.a.i(0,f)
r.toString
g=J.n(r,g.e)===0?"2/Y":"1/Y"
break A}if(B.E===f)if(t)r=s
else{if(n)r=q
else{r=e
q=r
n=!0}s=0===r
r=s
t=!0}else r=!1
if(r){g=g.a.d
if(!(g<6))return A.c(B.co,g)
g=B.co[g]
break A}if(B.U===f)if(t)r=s
else{if(n)r=q
else{r=e
q=r
n=!0}s=0===r
r=s
t=!0}else r=!1
if(r){g=g.a.c
if(!(g<5))return A.c(B.cp,g)
g=B.cp[g]
break A}i=B.f===f
r=i
if(r){if(n)r=q
else{r=e
q=r
n=!0}r=1===r}else r=!1
if(r){g=g.a.a.i(0,f)
g.toString
g=J.n(g,1)===0?"DEG":"RAD"
break A}if(i){if(n)r=q
else{r=e
q=r
n=!0}r=2===r}else r=!1
if(r){g=g.a.a.i(0,B.f)
g.toString
g=J.n(g,2)===1?"Eur":"US"
break A}if(i)if(p)r=o
else{if(n)r=q
else{r=e
q=r
n=!0}o=3===r
r=o}else r=!1
if(r){g=g.a.a.i(0,f)
g.toString
g=J.n(g,3)===0?"US":"Eur"
break A}if(i)if(j)r=k
else{if(n)r=q
else{r=e
q=r
n=!0}k=4===r
r=k}else r=!1
if(r){g=g.a.a.i(0,B.f)
g.toString
g=J.n(g,4)===1?"AOS":"Chn"
break A}if(B.ak===f)if(t)g=s
else{s=0===(n?q:e)
g=s}else g=!1
if(g){g="RST?"
break A}g=h
break A}return g},
ghP(){var t,s,r,q,p,o=this
if(o.gbc()!=null){t=o.a
t=!(t.d===B.E&&B.a.v(A.i([2,3,5],u.t),t.a.d))}else t=!1
if(t)return""
if(o.gbZ()){t=o.a
s=t.a
r=s.a.i(0,t.d)
r.toString
q=new A.bk(s).a0(J.n(r,t.e))
s=t.a.a.i(0,B.f)
s.toString
p=J.n(s,2)===1?A.T(q):A.W(q)
t=t.a.a.i(0,B.f)
t.toString
return""+p+"-"+B.d.ac(B.b.j(J.n(t,2)===1?A.W(q):A.T(q)),2,"0")+"-"+A.Y(q)}t=o.a
s=t.a.a.i(0,t.d)
s.toString
return t.da(J.n(s,t.e))},
aY(a){var t,s=this.a
s.d=a
t=s.e=0
s.b.aE(0)
s.aN()
if(!(a===B.h)){t=s.a.a.i(0,s.d)
t.toString
t=J.Z(t)}s.aV(t)},
aE(a){var t,s,r=this.a,q=r.d
if(q===B.h)return
if(q===B.f){q=r.a.a.i(0,B.f)
q.toString
q=J.n(q,2)===1}else q=!1
if(q){r.e=2
this.eS()}q=r.a.a.i(0,r.d)
q.toString
r.a.cX(0,r.d)
t=r.a.a.i(0,B.f)
t.toString
if(J.n(t,2)===1){t=r.d
t=t===B.V||t===B.G}else t=!1
if(t){t=r.a.a.i(0,r.d)
t.toString
s=r.a.a.i(0,r.d)
s.toString
J.ah(s,r.d===B.V?1:2,31.129)
J.ah(t,0,31.129)}t=r.d
switch(t.a){case 10:q=r.a
q.b=0
q.cX(0,B.U)
break
case 5:r.a.e=0
break
case 11:r.a.c=0
break
case 9:t=r.a.a.i(0,t)
t.toString
s=J.a5(q)
J.ah(t,0,s.i(q,0))
t=r.a.a.i(0,r.d)
t.toString
J.ah(t,2,s.i(q,2))
break
case 14:t=r.a.a.i(0,t)
t.toString
J.ah(t,3,J.n(q,3))
break
case 13:t=r.a.a.i(0,t)
t.toString
J.ah(t,2,J.n(q,2))
break
default:break}this.aY(r.d)},
eS(){var t,s,r,q,p,o,n,m,l=this
if(l.gbc()==null)return
t=l.a
s=t.d
if(s===B.U){s=t.a
s.c=(s.c+1)%5}else if(s===B.E){s=t.a.a.i(0,B.f)
s.toString
if(J.n(s,2)!==1){s=t.a.a.i(0,B.f)
s.toString
s=J.n(s,3)===1}else s=!0
r=s?6:4
s=t.a
s.d=(s.d+1)%r
s=s.a.i(0,t.d)
s.toString
q=t.a
if(q.d===4){q=q.a.i(0,B.f)
q.toString
q=J.n(q,2)===1?31.129:12.319}else q=1
J.ah(s,2,q)}else if(s===B.f&&t.e===2){p=new A.bk(t.a)
s=A.i([B.fw,B.ft,B.fs,B.fv],u.fN)
if(t.a.d===4)s.push(B.fz)
q=u.ed
o=A.x(new A.l(s,u.aU.a(new A.jT(l,p)),q),q.h("r.E"))
q=t.a.a.i(0,t.d)
q.toString
n=t.e
m=t.a.a.i(0,t.d)
m.toString
J.ah(q,n,1-J.n(m,t.e))
A.bv(s,0,u.ah).ab(0,new A.jU(l,p,o))}else if(s!==B.ak){s=t.a.a.i(0,s)
s.toString
q=t.e
n=t.a.a.i(0,t.d)
n.toString
J.ah(s,q,1-J.n(n,t.e))}s=t.a.a.i(0,t.d)
s.toString
t.aV(J.n(s,t.e))},
bA(a){var t,s,r=this.a,q=r.d,p=q===B.U&&r.a.c===4?B.eu:null
if(q===B.E&&r.e===8&&a===1)q=5
else{t=r.e
q=p==null?B.b.k(t+a,q.gcc()):p[B.b.k(B.a.dc(p,t)+a,p.length)]}r.e=q
r.b.aE(0)
r.aN()
q=r.a.a.i(0,r.d)
q.toString
r.aV(J.n(q,r.e))
A:{s=r.d
if(B.aj===s&&r.e>=2){new A.e_(r.a).hq()
break A}if(B.E===s&&r.e>=6){new A.cw(r.a).hD()
break A}if(B.G===s&&r.e===8){new A.bk(r.a).em(r.e)
break A}if(B.U===s){q=r.e
q=q>0&&q!==11&&q!==12}else q=!1
if(q){new A.cw(r.a).dw(r.e)
break A}return}q=r.a.a.i(0,r.d)
q.toString
r.cI(J.n(q,r.e),!0)},
hG(a){var t,s,r,q,p,o,n,m,l=this.a,k=l.d,j=k===B.P
if(!j&&k!==B.a7)return
if(j&&l.e===0)return
t=j?24:50
s=l.a
r=j?s.e:s.b
q=l.e
p=B.b.C(q-(j?1:0),2)
if(p>=r)return
if(a&&r===t)throw A.d(B.a8)
q=j?1:0
o=p*2+q
q=o+2
s=s.a
if(a){k=s.i(0,k)
k.toString
s=l.a.a.i(0,l.d)
s.toString
s=J.b1(s)
n=l.a.a.i(0,l.d)
n.toString
J.mi(k,q,s,n,o)}else{k=s.i(0,k)
k.toString
s=l.a.a.i(0,l.d)
s.toString
s=J.b1(s)
n=l.a.a.i(0,l.d)
n.toString
J.mi(k,o,s-2,n,q)}k=l.a.a.i(0,l.d)
k.toString
if(a)s=o
else{s=l.a.a.i(0,l.d)
s.toString
s=J.b1(s)-2}J.n8(k,s,A.i([0,1],u.n))
m=r+(a?1:-1)
k=l.a
if(j)k.e=m
else k.b=m
l.e=o
k=k.a.i(0,l.d)
k.toString
l.aV(J.n(k,l.e))},
hI(){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=this,a3=null,a4=a2.a
if(a4.d===B.ak){a4.a=A.nH()
a2.aY(B.h)
return}if(a4.b.a.length!==0)a4.cw()
t=a4.f
if(a2.gbc()!=null)s=!(a4.d===B.E&&B.a.v(A.i([2,3,5],u.t),a4.a.d))
else s=!1
if(s)return
if(a2.gbZ())new A.bk(a4.a).a0(t)
r=a4.d
q=a4.e
A:{p=B.f===r
o=a3
if(p){o=0===q
s=o
n=q}else{n=a3
s=!1}m=!1
if(s){s=t>=0&&t<=9&&B.c.k(t,1)===0
break A}l=B.aj===r
s=l
k=a3
if(s){j=!0
if(p){s=o
i=p}else{o=0===q
s=o
i=j
n=q
p=!0}h=!s
if(h){if(i){s=n
j=i}else{s=q
n=s}k=1===s
s=k}else{j=i
s=!0}}else{j=p
h=!1
s=!1}if(s){s=t>=1&&t<=9999&&B.c.k(t,1)===0
break A}g=a3
f=!1
s=!0
if(!l){i=!0
if(B.ay!==r){if(B.ax===r)if(h)e=k
else{if(j)e=n
else{e=q
j=i
n=e}k=1===e
e=k
h=!0}else e=!1
f=!e
if(f){g=B.G===r
s=g
if(s){if(j)s=n
else{s=q
j=i
n=s}s=8===s}else s=!1}}}if(s){s=m
break A}d=a3
if(B.n!==r){c=B.aw===r
if(c){if(j)s=n
else{s=q
n=s
j=!0}d=2===s
s=d}else s=!1}else{c=!1
s=!0}if(s){s=t>0&&t<=9999
break A}if(B.P===r){if(j)b=n
else{b=q
n=b
j=!0}s=b>0&&(b&1)===0}else s=!1
if(s){s=t>=0.5&&t<=9999
break A}if(B.U===r){s=q===11||q===12
break A}if(f)s=g
else{g=B.G===r
s=g}a=a3
if(s){i=!0
s=!0
if(h)e=k
else{if(j)e=n
else{e=q
j=i
n=e}k=1===e
e=k
h=!0}a0=!e
if(a0){if(j)e=n
else{e=q
j=i
n=e}a=3===e
e=a
if(!e){if(j)s=n
else{s=q
j=i
n=s}s=7===s}}}else{a0=!1
s=!1}if(s){s=t>0
break A}a1=B.E===r
s=a1
if(s){i=!0
if(p)s=o
else{if(j)s=n
else{s=q
j=i
n=s}o=0===s
s=o}if(!s)if(h)s=k
else{if(j)s=n
else{s=q
j=i
n=s}k=1===s
s=k}else s=!0}else s=!1
if(s){if(t>0)if(q!==0){s=a4.a.d
s=s===0||s===4||B.c.k(t,1)===0}else s=!0
else s=m
break A}if(a1)if(c)s=d
else{if(j)s=n
else{s=q
n=s
j=!0}d=2===s
s=d}else s=!1
if(s){if(!a2.gbZ())s=t>=1&&t<13
else s=!0
break A}if(a1){i=!0
if(a0)s=a
else{if(j)s=n
else{s=q
j=i
n=s}a=3===s
s=a}if(!s){if(j)s=n
else{s=q
j=i
n=s}s=4===s}else s=!0}else s=!1
if(s){s=t>=0
break A}if(a1)s=5===(j?n:q)
else s=!1
if(s){s=t>=1&&t<=9999&&B.c.k(t,1)===0
break A}if(a1){s=m
break A}s=!0
break A}if(!s)throw A.d(B.a8)
s=a4.a.a.i(0,r)
s.toString
m=a4.e
J.ah(s,m,a4.d===B.P&&m>0&&(m&1)===0?B.c.c6(t):t)
if(a4.d===B.P){s=a4.a
s.shv(Math.max(s.e,B.b.C(a4.e+1,2)))}if(a4.d===B.a7){s=a4.a
s.si1(Math.max(s.b,B.b.C(a4.e,2)+1))}s=a4.d
if(s===B.n&&a4.e===0){s=a4.a.a.i(0,s)
s.toString
J.ah(s,1,t)}s=a4.a.a.i(0,a4.d)
s.toString
a4.cI(J.n(s,a4.e),!0)},
hz(){var t,s,r,q=this.a,p=q.a,o=new A.e_(p)
A:{t=q.d
if(B.E===t&&q.e===5){p=p.a.i(0,t)
p.toString
if(J.n(p,5)>=9999)throw A.d(B.a8)
p=q.a.a.i(0,q.d)
p.toString
s=J.a5(p)
s.D(p,5,s.i(p,5)+1)
break A}if(B.aj===t&&q.e===0){p=p.a.i(0,t)
p.toString
p=J.n(p,1)
s=q.a.a.i(0,q.d)
s.toString
r=p-J.n(s,0)+1
if(!(r<1)){p=q.a.a.i(0,q.d)
p.toString
p=J.n(p,1)+r>9999}else p=!0
if(p)throw A.d(B.a8)
p=q.a.a.i(0,q.d)
p.toString
s=J.a5(p)
s.D(p,0,s.i(p,0)+r)
p=q.a.a.i(0,q.d)
p.toString
s=J.a5(p)
s.D(p,1,s.i(p,1)+r)
break A}if(B.ax===t&&q.e===1){p=p.a.i(0,t)
p.toString
s=q.a.a.i(0,q.d)
s.toString
J.ah(p,1,A.al(o.hE(J.n(s,0)/100)))
break A}if(B.ay===t){p=p.a.i(0,t)
p.toString
J.ah(p,0,o.hW())
break A}if(B.V===t&&q.e<3){p=p.a.i(0,t)
p.toString
s=q.e
J.ah(p,s,new A.bk(q.a).hC(s))
break A}if(B.G===t){s=q.e
s=s===6||s===7}else s=!1
if(s){new A.bk(p).em(q.e)
break A}if(B.U===t){s=q.e
s=s===11||s===12}else s=!1
if(s){new A.cw(p).dw(q.e)
break A}if(B.aG===t||B.aw===t||B.aI===t||B.aH===t){p=p.a.i(0,t)
p.toString
s=q.e
J.ah(p,s,new A.cw(q.a).f4(q.d,s))
break A}return}p=q.a.a.i(0,q.d)
p.toString
q.cI(J.n(p,q.e),!0)
q.Q=!0}}
A.jT.prototype={
$1(a){var t
u.ah.a(a)
t=this.a.a.a.a.i(0,a.a)
t.toString
return this.b.a0(J.n(t,a.b))},
$S:133}
A.jU.prototype={
$1(a){var t,s,r,q
u.gD.a(a)
t=a.b
s=this.a.a.a.a.i(0,t.a)
s.toString
r=this.c
q=a.a
if(!(q>=0&&q<r.length))return A.c(r,q)
J.ah(s,t.b,this.b.es(r[q]))},
$S:48}
A.z.prototype={
a_(){return"BusinessKey."+this.b},
gi8(){var t,s=this
A:{if(B.br===s){t=0
break A}if(B.bo===s){t=1
break A}if(B.bk===s){t=2
break A}if(B.bj===s){t=3
break A}if(B.bh===s){t=4
break A}t=null
break A}return t}}
A.h8.prototype={
aP(a){var t=B.c.j(a)
return B.d.aX(t,".0")?B.d.Y(t,0,t.length-2):t},
d2(a7,a8,a9,b0,b1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=this,a6=null
if(a7.length===0&&a8.gaz()&&!b1){t=new A.a3(new A.K(B.bx,u.x.a(new A.hc(a8)),u.dL),u.fE.a(new A.hd(a5,b0)),u.gO).W(0,"  ")
s=b0.f?"BEG":"END"
return a8.c+" \xb7 "+s+" \xb7 "+t}r=new A.hf(a5,a9)
q=new A.hh(a5,a9)
A:{p=""===a7
s=p
o=a6
n=!1
m=a6
l=!1
k=a6
j=!1
if(s){s=!0
if(B.S!==a8)if(B.R!==a8)if(B.Y!==a8){n=B.T!==a8
if(n){o=B.p===a8
i=o
l=!i
if(l){m=B.v===a8
i=m
j=!i
if(j){k=B.r===a8
s=k}}}}h=a8
g=!0}else{h=a6
g=!1
s=!1}if(s){s=A.w(r.$0())+" "+a8.c+" "+A.w(q.$0())
break A}f=a6
if(p){if(g)s=h
else{s=a8
h=s
g=!0}f=B.A===s
s=f
e=!0}else{e=!1
s=!1}if(s){s=A.w(r.$0())+" ^ "+A.w(q.$0())
break A}d=a6
if(p){if(g)s=h
else{s=a8
h=s
g=!0}d=B.u===s
s=d
c=!0}else{c=!1
s=!1}if(s){s="1 \xf7 "+A.w(q.$0())
break A}b="f"===a7
s=b
if(s){if(g)s=h
else{s=a8
h=s
g=!0}s=B.y===s}else s=!1
if(s){s="NPV \xb7 i="+a5.aP(b0.b)+"% \xb7 n="+a5.aP(b0.a)
break A}if(b){if(g)s=h
else{s=a8
h=s
g=!0}s=B.w===s}else s=!1
if(!s)if("RCL g"===a7){if(g)s=h
else{s=a8
h=s
g=!0}s=B.o===s}else s=!1
else s=!0
if(s){s="IRR \xb7 n="+a5.aP(b0.a)
break A}a=a6
if(b){if(g)s=h
else{s=a8
h=s
g=!0}a=B.z===s
s=a
a0=!0}else{a0=!1
s=!1}if(s){s="INT \xb7 PV="+a5.aP(b0.c)+" \xb7 i="+a5.aP(b0.b)+"% \xb7 n="+a5.aP(b0.a)
break A}if(b){a1=!0
if(e)s=f
else{if(g)s=h
else{s=a8
g=a1
h=s}f=B.A===s
s=f
e=!0}if(!s)if(c)s=d
else{if(g)s=h
else{s=a8
g=a1
h=s}d=B.u===s
s=d
c=!0}else s=!0}else s=!1
if(s){s=a8.d+" \xb7 "+A.w(r.$0())+" \u2192 "+A.w(q.$0())
break A}a2=a6
if(b){a1=!0
s=!0
if(g)i=h
else{i=a8
g=a1
h=i}a2=B.x===i
i=a2
if(!i){if(g)i=h
else{i=a8
g=a1
h=i}if(B.t!==i){if(j)i=k
else{if(g)i=h
else{i=a8
g=a1
h=i}k=B.r===i
i=k
j=!0}if(!i){if(l)i=m
else{if(g)i=h
else{i=a8
g=a1
h=i}m=B.v===i
i=m
l=!0}if(!i)if(n)s=o
else{if(g)s=h
else{s=a8
g=a1
h=s}o=B.p===s
s=o
n=!0}}}}a3=!0}else{a3=!1
s=!1}if(s){s=a8.d+" \xb7 "+A.w(q.$0())
break A}a4="g"===a7
s=a4
if(s){a1=!0
if(g)s=h
else{s=a8
g=a1
h=s}if(B.J!==s){if(g)s=h
else{s=a8
g=a1
h=s}s=B.k===s}else s=!0}else s=!1
if(s){s=a8.e+" \xb7 "+A.w(r.$0())+" \xb7 "+A.w(q.$0())
break A}if(a4){a1=!0
s=!0
if(e)i=f
else{if(g)i=h
else{i=a8
g=a1
h=i}f=B.A===i
i=f}if(!i){if(c)i=d
else{if(g)i=h
else{i=a8
g=a1
h=i}d=B.u===i
i=d}if(!i){if(j)i=k
else{if(g)i=h
else{i=a8
g=a1
h=i}k=B.r===i
i=k}if(!i){if(l)i=m
else{if(g)i=h
else{i=a8
g=a1
h=i}m=B.v===i
i=m}if(!i){if(n)i=o
else{if(g)i=h
else{i=a8
g=a1
h=i}o=B.p===i
i=o}if(!i){if(g)i=h
else{i=a8
g=a1
h=i}if(B.aq!==i){if(g)i=h
else{i=a8
g=a1
h=i}if(B.a0!==i){if(g)i=h
else{i=a8
g=a1
h=i}if(B.a_!==i){if(a3)i=a2
else{if(g)i=h
else{i=a8
g=a1
h=i}a2=B.x===i
i=a2}if(!i)if(a0)s=a
else{if(g)s=h
else{s=a8
g=a1
h=s}a=B.z===s
s=a}}}}}}}}}}else s=!1
if(s){s=a8.e+" \xb7 "+A.w(q.$0())
break A}if(a4){s=!0
if(g)i=h
else{i=a8
h=i
g=!0}if(B.ac!==i){if(g)i=h
else{i=a8
h=i
g=!0}if(B.j!==i)s=B.ad===(g?h:a8)}}else s=!1
if(s){s=a8.e
break A}s=a6
break A}return s}}
A.hc.prototype={
$1(a){u.P.a(a)
return a.gaz()&&a!==this.a},
$S:23}
A.hd.prototype={
$1(a){u.P.a(a)
return a.c+"="+this.a.aP(this.b.bC(a))},
$S:24}
A.hf.prototype={
$0(){return this.a.aP(this.b.b)},
$S:12}
A.hh.prototype={
$0(){return this.a.aP(this.b.a)},
$S:12}
A.h9.prototype={
bv(a,b,c,d){var t,s=A.i([new A.d6(d,b,c)],u.Q)
B.a.O(s,this.a)
t=u.dX
this.a=A.c8(A.aR(u.eg.a(s),0,A.fA(20,"count",u.S),t),t)},
ao(a){var t=B.c.j(a)
return B.d.aX(t,".0")?B.d.Y(t,0,t.length-2):t},
d2(a7,a8,a9,b0,b1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=this,a6=null
if(a7.length===0&&a8.gaz()&&!b1){t=new A.a3(new A.K(B.bx,u.x.a(new A.ha(a8)),u.dL),u.fE.a(new A.hb(a5,b0)),u.gO).W(0,"  ")
s=b0.f?"BEG":"END"
return a8.c+" \xb7 "+s+" \xb7 "+t}r=new A.he(a5,a9)
q=new A.hg(a5,a9)
A:{p=""===a7
s=p
o=a6
n=!1
m=a6
l=!1
k=a6
j=!1
if(s){s=!0
if(B.S!==a8)if(B.R!==a8)if(B.Y!==a8){n=B.T!==a8
if(n){o=B.p===a8
i=o
l=!i
if(l){m=B.v===a8
i=m
j=!i
if(j){k=B.r===a8
s=k}}}}h=a8
g=!0}else{h=a6
g=!1
s=!1}if(s){s=A.w(r.$0())+" "+a8.c+" "+A.w(q.$0())
break A}f=a6
if(p){if(g)s=h
else{s=a8
h=s
g=!0}f=B.A===s
s=f
e=!0}else{e=!1
s=!1}if(s){s=A.w(r.$0())+" ^ "+A.w(q.$0())
break A}d=a6
if(p){if(g)s=h
else{s=a8
h=s
g=!0}d=B.u===s
s=d
c=!0}else{c=!1
s=!1}if(s){s="1 \xf7 "+A.w(q.$0())
break A}b="f"===a7
s=b
if(s){if(g)s=h
else{s=a8
h=s
g=!0}s=B.y===s}else s=!1
if(s){s="NPV \xb7 i="+a5.ao(b0.b)+"% \xb7 n="+a5.ao(b0.a)
break A}if(b){if(g)s=h
else{s=a8
h=s
g=!0}s=B.w===s}else s=!1
if(!s)if("RCL g"===a7){if(g)s=h
else{s=a8
h=s
g=!0}s=B.o===s}else s=!1
else s=!0
if(s){s="IRR \xb7 n="+a5.ao(b0.a)
break A}a=a6
if(b){if(g)s=h
else{s=a8
h=s
g=!0}a=B.z===s
s=a
a0=!0}else{a0=!1
s=!1}if(s){s="INT \xb7 PV="+a5.ao(b0.c)+" \xb7 i="+a5.ao(b0.b)+"% \xb7 n="+a5.ao(b0.a)
break A}if(b){a1=!0
if(e)s=f
else{if(g)s=h
else{s=a8
g=a1
h=s}f=B.A===s
s=f
e=!0}if(!s)if(c)s=d
else{if(g)s=h
else{s=a8
g=a1
h=s}d=B.u===s
s=d
c=!0}else s=!0}else s=!1
if(s){s=a8.d+" \xb7 "+A.w(r.$0())+" \u2192 "+A.w(q.$0())
break A}a2=a6
if(b){a1=!0
s=!0
if(g)i=h
else{i=a8
g=a1
h=i}a2=B.x===i
i=a2
if(!i){if(g)i=h
else{i=a8
g=a1
h=i}if(B.t!==i){if(j)i=k
else{if(g)i=h
else{i=a8
g=a1
h=i}k=B.r===i
i=k
j=!0}if(!i){if(l)i=m
else{if(g)i=h
else{i=a8
g=a1
h=i}m=B.v===i
i=m
l=!0}if(!i)if(n)s=o
else{if(g)s=h
else{s=a8
g=a1
h=s}o=B.p===s
s=o
n=!0}}}}a3=!0}else{a3=!1
s=!1}if(s){s=a8.d+" \xb7 "+A.w(q.$0())
break A}a4="g"===a7
s=a4
if(s){a1=!0
if(g)s=h
else{s=a8
g=a1
h=s}if(B.J!==s){if(g)s=h
else{s=a8
g=a1
h=s}s=B.k===s}else s=!0}else s=!1
if(s){s=a8.e+" \xb7 "+A.w(r.$0())+" \xb7 "+A.w(q.$0())
break A}if(a4){a1=!0
s=!0
if(e)i=f
else{if(g)i=h
else{i=a8
g=a1
h=i}f=B.A===i
i=f}if(!i){if(c)i=d
else{if(g)i=h
else{i=a8
g=a1
h=i}d=B.u===i
i=d}if(!i){if(j)i=k
else{if(g)i=h
else{i=a8
g=a1
h=i}k=B.r===i
i=k}if(!i){if(l)i=m
else{if(g)i=h
else{i=a8
g=a1
h=i}m=B.v===i
i=m}if(!i){if(n)i=o
else{if(g)i=h
else{i=a8
g=a1
h=i}o=B.p===i
i=o}if(!i){if(g)i=h
else{i=a8
g=a1
h=i}if(B.aq!==i){if(g)i=h
else{i=a8
g=a1
h=i}if(B.a0!==i){if(g)i=h
else{i=a8
g=a1
h=i}if(B.a_!==i){if(a3)i=a2
else{if(g)i=h
else{i=a8
g=a1
h=i}a2=B.x===i
i=a2}if(!i)if(a0)s=a
else{if(g)s=h
else{s=a8
g=a1
h=s}a=B.z===s
s=a}}}}}}}}}}else s=!1
if(s){s=a8.e+" \xb7 "+A.w(q.$0())
break A}if(a4){s=!0
if(g)i=h
else{i=a8
h=i
g=!0}if(B.ac!==i){if(g)i=h
else{i=a8
h=i
g=!0}if(B.j!==i)s=B.ad===(g?h:a8)}}else s=!1
if(s){s=a8.e
break A}s=a6
break A}return s}}
A.ha.prototype={
$1(a){u.P.a(a)
return a.gaz()&&a!==this.a},
$S:23}
A.hb.prototype={
$1(a){u.P.a(a)
return a.c+"="+this.a.ao(this.b.bC(a))},
$S:24}
A.he.prototype={
$0(){return this.a.ao(this.b.b)},
$S:12}
A.hg.prototype={
$0(){return this.a.ao(this.b.a)},
$S:12}
A.u.prototype={
a_(){return"CalculatorKey."+this.b},
gaz(){var t=this.a
return t>=10&&t<=14}}
A.hk.prototype={
$1(a){return a.a.q(0,A.V(10).ad(a.b-this.a))},
$S:26}
A.hm.prototype={
$1(a){return this.a>=Math.pow(10,A.bX(J.oW(a)))/2},
$S:53}
A.hj.prototype={
$1(a){return a.a.q(0,A.V(10).ad(a.b-this.a))},
$S:26}
A.hn.prototype={}
A.bk.prototype={
a0(a){var t,s,r,q,p,o,n,m,l,k
if(a<1||a>=32)throw A.d(B.bb)
t=a*1e4
s=B.c.a2(t)
r=B.b.C(s,1e4)
q=B.b.k(B.b.C(s,100),100)
p=B.b.k(s,100)
o=this.a.a
n=o.i(0,B.f)
n.toString
m=J.n(n,2)===1?q:r
o=o.i(0,B.f)
o.toString
l=J.n(o,2)===1?r:q
k=A.aT(p+(p>=80?1900:2000),m,l)
if(A.W(k)!==m||A.T(k)!==l||Math.abs(s-t)>0.000001)throw A.d(B.bb)
return k},
es(a){var t,s,r,q
if(A.Y(a)<1980||A.Y(a)>2079)throw A.d(B.a8)
t=this.a.a
s=t.i(0,B.f)
s.toString
r=J.n(s,2)===1?A.T(a):A.W(a)
t=t.i(0,B.f)
t.toString
q=J.n(t,2)===1?A.W(a):A.T(a)
return(r*1e4+q*100+B.b.k(A.Y(a),100))/1e4},
c_(a,b,c){var t,s
if(!c)return B.b.C(b.ba(a).a,864e8)
t=Math.min(A.T(a),30)
s=t===30?Math.min(30,A.T(b)):A.T(b)
return 360*(A.Y(b)-A.Y(a))+30*(A.W(b)-A.W(a))+s-t},
hC(a){var t,s,r=this,q=r.a.a.i(0,B.V)
q.toString
if(a===2){t=J.a5(q)
return r.c_(r.a0(t.i(q,0)),r.a0(t.i(q,1)),t.i(q,3)===1)}t=J.a5(q)
if(t.i(q,3)===1||Math.abs(t.i(q,2))>36600)throw A.d(B.a8)
s=r.a0(t.i(q,1-a))
q=B.c.a2(t.i(q,2))
return r.es(s.cg(A.i2(q*(a===0?-1:1),0,0).a))},
em(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b=c.a.a.i(0,B.G)
b.toString
t=J.a5(b)
s=c.a0(t.i(b,0))
r=c.a0(t.i(b,2))
if(!r.aS(s))throw A.d(B.bb)
q=t.i(b,5)===0?2:1
p=t.i(b,4)===1
o=t.i(b,1)/q
n=t.i(b,3)
m=new A.h2(r,q)
l=B.b.U((A.Y(r)-A.Y(s))*12+A.W(r)-A.W(s),B.b.U(12,q))
k=l+(m.$1(l).aS(s)?1:0)
j=m.$1(k)
i=m.$1(k-1)
h=p?B.b.U(360,q):c.c_(j,i,!1)
g=o*c.c_(j,s,p)/h
f=c.c_(s,i,p)/h
m=new A.h3(k,o,n,f,g)
t.D(b,8,A.al(g))
if(a===8)return
if(a===6){if(t.i(b,7)<=0)throw A.d(B.a8)
if(k===1){if(f===0)throw A.d(B.an)
m=t.i(b,7)
t.D(b,6,A.al(100*q*(n-t.i(b,7)+(o-g))/(m+g)/f))
return}t.D(b,6,A.al(A.oz(new A.h1(m,b))*100*q))
return}e=t.i(b,6)/100/q
if(k===1){d=1+f*e
if(d===0)throw A.d(B.an)
t.D(b,7,A.al((n+o)/d-g))
return}if(e<=-1)throw A.d(B.X)
t.D(b,7,A.al(m.$1(e)))}}
A.h2.prototype={
$1(a){var t=this.a,s=A.W(t)-a*B.b.U(12,this.b)
return A.aT(A.Y(t),s,Math.min(A.T(A.aT(A.Y(t),s+1,0)),A.T(t)))},
$S:27}
A.h3.prototype={
$1(a){var t=this,s=1+a,r=t.a
return(t.b*A.eA(a,r)+t.c*Math.pow(s,-r))*Math.pow(s,1-t.d)-t.e},
$S:0}
A.h1.prototype={
$1(a){var t=this.a.$1(a),s=J.n(this.b,7)
if(typeof t!=="number")return t.a1()
return t-s},
$S:0}
A.im.prototype={
a0(a){var t,s,r,q,p,o,n,m,l=null
if(a<=0||a>=32)return l
t=B.c.a2(a*1e6)
if(t/1e6!==A.G(B.c.bo(a,10)))return l
s=B.b.C(t,1e6)
r=B.b.k(B.b.C(t,1e4),100)
q=B.b.k(t,1e4)
p=this.a?new A.y(s,r):new A.y(r,s)
o=p.a
n=p.b
if(q<1582||q>4046)return l
m=A.aT(q,n,o)
if(!(!m.bk($.mZ())&&!m.aS($.n0()))||A.T(m)!==o||A.W(m)!==n)return l
return m},
f1(a,b){var t,s,r,q,p,o,n,m=null,l=864e8
if(!a.bk(b))return m
t=new A.ir(b)
if(t.$1(1)==null)return m
s=B.b.C((A.Y(b)-A.Y(a))*12+A.W(b)-A.W(a),6)
r=t.$1(s)
if(r==null)return m
q=r.aS(a)?s+1:s
if(q<=999)p=q===999&&r.a5(0,a)
else p=!0
if(p)return m
if(r.a5(0,a)){if(t.$1(s+1)==null)return m
return new A.eH(q,1)}o=t.$1(q)
n=t.$1(q-1)
if(o==null||n==null)return m
return new A.eH(q,B.b.C(n.ba(a).a,l)/B.b.C(n.ba(o).a,l))}}
A.ir.prototype={
$1(a){var t=this.a,s=A.aT(A.Y(t),A.W(t)-6*a,A.T(t))
return A.T(s)===A.T(t)?s:null},
$S:55}
A.eH.prototype={
eM(a,b){var t,s,r,q,p,o=a/2,n=this.b,m=o*(1-n),l=b/200,k=this.a
if(k===1)return new A.y((100+o)/(1+l*n)-m,m)
t=k-1
k=1+l
s=-t
r=Math.pow(k,s)
q=l===0?t:-A.cA(l,s)/l
p=100*r
p=a===0?p:p+o*q
return new A.y((p+o)/Math.pow(k,n)-m,m)}}
A.io.prototype={
eW(a,b){if(!a.bk(b))return!1
return!b.aS(A.aT(A.Y(a)+500,A.W(a),A.T(a)))&&A.T(A.aT(A.Y(b),A.W(b)-6,A.T(b)))===A.T(b)},
a0(a){var t,s,r,q,p,o,n,m
if(a<=0||a>=32)return null
t=B.c.a2(a*1e6)
s=B.b.C(t,1e6)
r=B.b.k(B.b.C(t,1e4),100)
q=B.b.k(t,1e4)
p=this.a?new A.y(s,r):new A.y(r,s)
o=p.a
n=p.b
if(q<1582||q>4046)return null
m=A.aT(q,n,o)
if(!(!m.bk($.mY())&&!m.aS($.n_()))||A.T(m)!==o||A.W(m)!==n)return null
return m},
hu(a,b,c,d){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=864e8
if(!this.eW(a,b)||d<=-200||c<0)return null
t=new A.ip(b)
s=B.b.C((A.Y(b)-A.Y(a))*12+A.W(b)-A.W(a),6)
r=s+(t.$1(s).aS(a)?1:0)
q=t.$1(r)
p=r-1
o=t.$1(p)
n=B.b.C(o.ba(a).a,g)/B.b.C(o.ba(q).a,g)
t=c/2
m=t*(1-n)
l=d/200
k=new A.iq(m,n,c)
if(r===1)return k.$1((100+t)/(1+l*n)-m)
j=1+l
i=-p
h=Math.pow(j,i)
p=l===0?p:-A.cz(l,i)/l
return k.$1((100*h+t*p+t)/Math.pow(j,n)-m)}}
A.ip.prototype={
$1(a){var t=this.a,s=A.W(t)-6*a
return A.aT(A.Y(t),s,Math.min(A.T(A.aT(A.Y(t),s+1,0)),A.T(t)))},
$S:27}
A.iq.prototype={
$1(a){return new A.em([this.a,this.b,a,100+this.c/2])},
$S:56}
A.dj.prototype={
cY(){var t,s,r,q,p=this,o=p.a,n=B.a.hQ(o,new A.hG()),m=B.a.hZ(o,new A.hH())
if(n<=0)t=m>=0&&m<o.length-1
else t=!0
if(t)return new A.dj(B.a.ce(o,n,m+1)).cY()
if(B.a.J(o,0,new A.hI(),u.i)===0)return 0
s=B.a.J(o,A.i([0],u.t),new A.hJ(),u.bW)
r=B.a.X(o,new A.hK())
o=p.ed(A.P(J.b1(s),new A.hL(p,r,s),u.J).aK(0,new A.hM()).eR(0),r)
t=A.o(o)
q=new A.l(o,t.h("a(1)").a(new A.hN(p)),t.h("l<1,a>"))
if(q.gn(0)===0)throw A.d(B.dn)
return A.al(100*q.aj(0,new A.hO()))},
ct(a){if(Math.abs(a)>0.0001)return Math.exp(a)-1
return a*(1+a*(0.5+a*(0.16666666666666666+a/24)))},
fK(a){var t,s=this.a
s=a>0?s:new A.O(s,A.o(s).h("O<1>"))
t=J.n5(s,new A.bV(0,0),new A.hA(this,-Math.abs(a)),u.r)
return t.b/t.a},
ed(a,b){var t,s,r,q,p,o,n,m
u.c1.a(a)
if(a.length<2)return B.D
t=B.a.gB(a).b
s=A.aR(a,1,null,A.o(a).c)
r=s.$ti
q=r.h("l<r.E,+amount,period(a,b)>")
p=A.x(new A.l(s,r.h("+amount,period(a,b)(r.E)").a(new A.hC(t)),q),q.h("r.E"))
s=A.i([-232],u.n)
B.a.O(s,this.hf(p))
if(b)s.push(0)
s.push(462)
B.a.ds(s)
r=new A.hE(this,b,a,t)
q=u.w
o=A.x(new A.l(s,u.e.a(r),q),q.h("r.E"))
q=A.P(s.length-1,null,u.z)
n=A.v(q)
m=n.h("bt<e.E,a>")
s=A.x(new A.bt(q,n.h("e<a>(e.E)").a(new A.hD(s,o,new A.hB(r))),m),m.h("e.E"))
return s},
hf(a){return this.ed(a,!1)}}
A.hG.prototype={
$1(a){return u._.a(a).a!==0},
$S:16}
A.hH.prototype={
$1(a){return u._.a(a).a!==0},
$S:16}
A.hI.prototype={
$2(a,b){A.t(a)
u._.a(b)
return a+b.b*b.a},
$S:58}
A.hJ.prototype={
$2(a,b){var t,s
u.bW.a(a)
u._.a(b)
t=J.aM(a)
s=t.gA(a)
if(typeof s!=="number")return s.p()
t.H(a,s+b.b)
return a},
$S:59}
A.hK.prototype={
$1(a){return u._.a(a).b>1},
$S:16}
A.hL.prototype={
$1(a){var t,s,r,q,p
A.D(a)
t=this.a.a
s=t.length
if(a<s){if(!(a>=0))return A.c(t,a)
r=t[a].a}else r=0
if(a>0&&this.b){q=a-1
if(!(q>=0&&q<s))return A.c(t,q)
p=t[q].a}else p=0
return new A.cY(r-p,J.n(this.c,a))},
$S:60}
A.hM.prototype={
$1(a){return u.J.a(a).a!==0},
$S:61}
A.hN.prototype={
$1(a){return this.a.ct(-A.t(a))},
$S:0}
A.hO.prototype={
$2(a,b){A.t(a)
A.t(b)
return Math.abs(a)<Math.abs(b)?a:b},
$S:8}
A.hA.prototype={
$2(a,b){var t,s,r,q,p,o
u.r.a(a)
u._.a(b)
t=this.b
s=b.b
r=t*s
q=Math.exp(r)
if(!(t===0)){p=this.a
s=p.ct(r)/p.ct(t)}o=b.a*s
return new A.bV(a.a*q+Math.abs(o),a.b*q+o)},
$S:62}
A.hC.prototype={
$1(a){var t
u.J.a(a)
t=a.b-this.a
return new A.cY(a.a*t,t)},
$S:63}
A.hE.prototype={
$1(a){var t,s,r=this
A.t(a)
if(r.b)return r.a.fK(a)
t=a>0?B.a.gA(r.c).b:r.d
s=B.a.J(r.c,new A.bV(0,0),new A.hF(t,a),u.r)
return s.b/s.a},
$S:0}
A.hF.prototype={
$2(a,b){var t
u.r.a(a)
u.J.a(b)
t=b.a*Math.exp((b.b-this.a)*this.b)
return new A.bV(a.a+Math.abs(t),a.b+t)},
$S:64}
A.hB.prototype={
$4(a,b,c,d){var t,s=(a+b)/2,r=this.a.$1(s)
if(r===0||d===0||s===a||s===b)return s
t=d-1
return J.J(r)===c?this.$4(s,b,c,t):this.$4(a,s,c,t)},
$S:65}
A.hD.prototype={
$1(a){var t,s,r,q,p,o,n=this.a
A.D(a)
t=n.length
if(!(a>=0&&a<t))return A.c(n,a)
s=n[a]
r=a+1
if(!(r<t))return A.c(n,r)
q=n[r]
n=this.b
t=n.length
if(!(a<t))return A.c(n,a)
p=n[a]
if(!(r<t))return A.c(n,r)
o=n[r]
if(Math.abs(p)<1e-14)return A.i([s],u.n)
if(Math.abs(o)<1e-14||J.J(p)===J.J(o))return B.D
return A.i([this.c.$4(s,q,J.J(p),80)],u.n)},
$S:29}
A.hQ.prototype={
hA(a,b){var t,s,r,q,p,o,n,m,l,k
u.V.a(b)
t=2*this.a+6
s=new A.hY(t)
r=A.o(b)
q=r.h("l<1,f>")
r=A.x(new A.l(b,r.h("f(1)").a(new A.hS(this,t)),q),q.h("r.E"))
r.$flags=1
p=r
r=p.length
if(r===0)throw A.d(B.l)
q=new A.hZ(this)
o=new A.hR()
if(a==="dot"){if(r!==4&&r!==6)throw A.d(B.l)
n=r/2|0
return q.$1(A.P(n,new A.hT(p,n),u.a).aj(0,o))}if(a==="min")return q.$1(B.a.aj(p,new A.hU()))
if(a==="max")return q.$1(B.a.aj(p,new A.hV()))
if(a==="median"){B.a.dt(p,new A.hW())
r=p.length
o=B.b.C(r-1,2)
if(!(o>=0&&o<r))return A.c(p,o)
o=p[o]
m=r/2|0
if(!(m<r))return A.c(p,m)
return q.$1(o.p(0,p[m]).I(0,s.$1(2)))}l=B.a.aj(p,o).I(0,s.$1(p.length))
if(a==="mean")return q.$1(l)
r=a==="sample"?1:0
k=p.length-r
if(k===0)throw A.d(B.e)
r=A.o(p)
return q.$1(new A.l(p,r.h("f(1)").a(new A.hX(l)),r.h("l<1,f>")).aj(0,o).I(0,s.$1(k)).ar())}}
A.hY.prototype={
$1(a){return A.aE(B.b.j(a),this.a)},
$S:4}
A.hS.prototype={
$1(a){var t=u.Y.a(a).S(this.a.a),s=this.b
t=new A.f(t.a,t.b,s)
return t.M(t.gG()-s+1)},
$S:28}
A.hZ.prototype={
$1(a){var t=this.a.a,s=new A.f(a.a,a.b,t)
t=s.M(s.gG()-t+1)
return new A.p(t,A.G(t.a.j(0)+"E"+t.b),0)},
$S:67}
A.hR.prototype={
$2(a,b){var t=u.a
return t.a(a).p(0,t.a(b))},
$S:13}
A.hT.prototype={
$1(a){var t,s,r,q
A.D(a)
t=this.a
s=t.length
if(!(a>=0&&a<s))return A.c(t,a)
r=t[a]
q=a+this.b
if(!(q<s))return A.c(t,q)
return r.q(0,t[q])},
$S:4}
A.hU.prototype={
$2(a,b){var t=u.a
t.a(a)
t.a(b)
return a.p(0,new A.f(b.a.m(0),b.b,b.c)).a.a?a:b},
$S:13}
A.hV.prototype={
$2(a,b){var t=u.a
t.a(a)
t.a(b)
return a.p(0,new A.f(b.a.m(0),b.b,b.c)).a.a?b:a},
$S:13}
A.hW.prototype={
$2(a,b){var t=u.a
t.a(a)
t.a(b)
return a.p(0,new A.f(b.a.m(0),b.b,b.c)).a.gaq(0)},
$S:69}
A.hX.prototype={
$1(a){var t=this.a
return u.a.a(a).p(0,new A.f(t.a.m(0),t.b,t.c)).bm(2)},
$S:5}
A.aP.prototype={}
A.bc.prototype={}
A.aO.prototype={}
A.ce.prototype={}
A.dM.prototype={
a_(){return"PowerDomain."+this.b}}
A.i3.prototype={
e9(a){var t
switch(this.d.a){case 0:t=!0
break
case 1:t=!a.gew()
break
case 2:t=!1
break
default:t=null}return t},
cs(b1,b2,b3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8=new A.i5(a6,b2,b3),a9=b1.a,b0=b1.b
if(b0.length===0){A:{t="\u03c0"===a9
if(t&&b2==null){s=A.aE("3.141592653589793238462643",a6.e)
s=new A.p(s,A.G(s.a.j(0)+"E"+s.b),0)
break A}r="e"===a9
if(r&&b2==null){s=A.aE("2.718281828459045235360287",a6.e)
s=new A.p(s,A.G(s.a.j(0)+"E"+s.b),0)
break A}if(t){s=B.fL
break A}if(r){s=B.fM
break A}if("i"===a9){s=B.fN
break A}if("Ans"===a9){s=a6.w
break A}if("PreAns"===a9){s=a6.x
break A}if("M"===a9){s=a6.y
break A}if("x"===a9){if(b3==null)s=new A.p(a7,b2==null?A.C(B.l):b2,0)
else s=b3
break A}if(b2==null){s=A.aE(a9,a6.e)
s=new A.p(s,A.G(s.a.j(0)+"E"+s.b),0)
break A}s=A.bQ(a9)
s=new A.p(a7,s==null?A.C(B.l):s,0)
break A}return s}if(B.hs.v(0,a9)){q=a9==="sum"||a9==="product"
if(q&&a6.c&&B.a.X(b0,new A.i6()))throw A.d(B.l)
if(B.a.gB(b0).gd8())throw A.d(B.M)
if(a9==="at"&&b2==null&&b0.length===2){p=a8.$1(B.a.gA(b0))
if(p.c!==0)throw A.d(B.e)
o=a6.cs(B.a.gB(b0),a7,p)
if(o.c!==0)throw A.d(B.e)
return o}n=new A.i9(a6,b0)
if(q){s=b0.length
if(s!==3)throw A.d(B.l)
m=new A.i4(a6,a8)
if(1>=s)return A.c(b0,1)
s=m.$1(b0[1])
if(2>=b0.length)return A.c(b0,2)
m=a6.hi(a9,n,s,m.$1(b0[2]))
if(!isFinite(m))A.C(B.e)
return new A.p(a7,m,0)}s=A.aR(b0,1,a7,A.o(b0).c)
m=s.$ti
l=m.h("l<r.E,a>")
k=A.x(new A.l(s,m.h("a(r.E)").a(new A.i7(a8)),l),l.h("r.E"))
B:{j="diff"===a9
i=a7
h=a7
g=a7
if(j){h=k.length
s=h
i=s===1
s=i
g=k}else s=!1
if(s){s=j?g:k
if(0>=s.length)return A.c(s,0)
f=s[0]
e=f
s=A.ow(n,e,B.a.gB(b0).geV())
break B}if("integral"===a9){if(j){s=h
d=j
c=d}else{h=k.length
s=h
g=k
c=!0
d=!0}s=s===2}else{d=j
c=d
s=!1}if(s){if(d)s=g
else{s=k
g=s
d=!0}if(0>=s.length)return A.c(s,0)
f=s[0]
b=f
s=d?g:k
if(1>=s.length)return A.c(s,1)
s=new A.km(n).hT(b,s[1])
break B}if("limit"===a9)if(j)s=i
else{if(c)s=h
else{if(d)s=g
else{s=k
g=s
d=!0}h=s.length
s=h
c=!0}i=s===1
s=i
j=!0}else s=!1
if(s){s=d?g:k
if(0>=s.length)return A.c(s,0)
f=s[0]
e=f
s=a6.fS(n,e)
break B}if("solve"===a9)if(j)s=i
else{if(c)s=h
else{if(d)s=g
else{s=k
g=s
d=!0}h=s.length
s=h
c=!0}i=s===1
s=i
j=!0}else s=!1
if(s){s=d?g:k
if(0>=s.length)return A.c(s,0)
f=s[0]
e=f
s=a6.fV(n,e,80)
break B}if("at"===a9)if(j)s=i
else{if(c)s=h
else{if(d)s=g
else{s=k
g=s
d=!0}h=s.length
s=h}i=s===1
s=i}else s=!1
if(s){s=d?g:k
if(0>=s.length)return A.c(s,0)
f=s[0]
e=f
s=n.$1(e)
break B}s=A.C(B.l)}if(!isFinite(s))A.C(B.e)
return new A.p(a7,s,0)}s=A.o(b0)
m=s.h("l<1,p>")
a=A.x(new A.l(b0,s.h("p(1)").a(a8),m),m.h("r.E"))
s=a6.e
a0=new A.cK(s,a6.b).hK(a9,a)
if(a0!=null)return a0
if(a9==="det"){m=new A.cO(B.cw,s,a6.f)
m=m.b4(m.bJ(u.V.a(a)))
m=new A.f(m.a,m.b,s)
s=m.M(m.gG()-s+1)
return new A.p(s,A.G(s.a.j(0)+"E"+s.b),0)}if(B.hE.v(0,a9))return new A.hQ(s).hA(a9,a)
a1=B.a.gB(a)
a2=B.a.gA(a)
m=a6.a
a3=new A.kq(s,m)
if(a.length===1)l=b2==null||B.hF.v(0,a9)
else l=!1
if(l){a4=a3.i9(a9,a1)
if(a4!=null)return a4}l=a.length
if(l===2){if("+"===a9)return a1.p(0,a2)
if("-"===a9)return a1.a1(0,a2)
if("*"===a9||"implicit"===a9)return a1.q(0,a2)
if("/"===a9)return a1.I(0,a2)
if("log"===a9&&b2==null){m=a2.S(s)
m=new A.f(m.a,m.b,52)
m=a3.aO(m.M(m.gG()-52+1))
l=a1.S(s)
l=new A.f(l.a,l.b,52)
l=m.I(0,a3.aO(l.M(l.gG()-52+1)))
l=new A.f(l.a,l.b,s)
s=l.M(l.gG()-s+1)
return new A.p(s,A.G(s.a.j(0)+"E"+s.b),0)}if("root"===a9&&b2==null){m=a1.S(s)
m=new A.f(m.a,m.b,52)
m=m.M(m.gG()-52+1)
l=a2.S(s)
l=new A.f(l.a,l.b,52)
l=a3.ec(m,l.M(l.gG()-52+1))
l=new A.f(l.a,l.b,s)
s=l.M(l.gG()-s+1)
return new A.p(s,A.G(s.a.j(0)+"E"+s.b),0)}if("^"===a9){m=!1
if(b2==null)if(a1.c===0)if(a1.b>0)m=B.c.k(a2.gag(),1)!==0||Math.abs(a2.gag())>100
if(m){m=a1.S(s)
m=new A.f(m.a,m.b,52)
m=a3.aO(m.M(m.gG()-52+1))
l=a2.S(s)
l=new A.f(l.a,l.b,52)
l=a3.br(m.q(0,l.M(l.gG()-52+1)))
l=new A.f(l.a,l.b,s)
s=l.M(l.gG()-s+1)
return new A.p(s,A.G(s.a.j(0)+"E"+s.b),0)}if(a1.c===0&&a1.b<0&&B.c.k(a2.gag(),1)!==0){a5=a6.h9(B.a.gA(b0))
if(a5!=null)return new A.p(a7,a5*Math.pow(-a1.b,a2.gag()),0)
if(a6.e9(B.a.gB(b0)))throw A.d(B.e)}return a1.bm(a2.gag())}if("polar"===a9)return new A.p(a7,a1.gag()*a6.cN("cos",a2.gag()),a1.gag()*a6.cN("sin",a2.gag()))}if(l===1){if("Rnd"===a9||"rnd"===a9){s=a6.r.eO(0,a1.S(s))
return new A.p(s,A.G(s.a.j(0)+"E"+s.b),0)}if("group"===a9)return a1
if("neg"===a9)return B.au.a1(0,a1)
if("sqrt"===a9){if(a1.c===0&&a1.b<0&&a6.e9(B.a.gB(b0)))throw A.d(B.e)
return a1.bm(0.5)}if("abs"===a9)return new A.p(a7,a1.gc3(),0)
if("conj"===a9)return new A.p(a7,a1.b,-a1.c)
if("arg"===a9)return new A.p(a7,Math.atan2(a1.c,a1.b)/m.d,0)
if("real"===a9)return new A.p(a7,a1.b,0)
if("imag"===a9)return new A.p(a7,a1.c,0)}s=A.o(a)
m=s.h("l<1,a>")
s=A.x(new A.l(a,s.h("a(1)").a(new A.i8()),m),m.h("r.E"))
s=a6.fH(a9,s)
if(!isFinite(s))A.C(B.e)
return new A.p(a7,s,0)},
b5(a,b){return this.cs(a,b,null)},
fH(a,b){var t,s,r,q,p,o,n,m,l=this
u.dg.a(b)
t=B.a.gB(b)
s=B.a.gA(b)
r=b.length
if(r===3&&a==="normal"){if(s<=0)throw A.d(B.e)
if(1>=r)return A.c(b,1)
return Math.exp(-Math.pow((t-b[1])/s,2)/2)/(s*Math.sqrt(6.283185307179586))}if(r===2){A:{q="log"===a
if(q)r=t<=0||t===1||s<=0
else r=!1
if(r)A.C(B.e)
if(q){r=Math.log(s)/Math.log(t)
break A}if("mod"===a){r=B.c.k(t,s)
break A}p="root"===a
if(p&&t===0)A.C(B.e)
if(p){r=s<0&&B.c.k(t,2)===1
o=1/t
r=r?-Math.pow(-s,o):Math.pow(s,o)
break A}r=A.C(B.l)}return r}if(r!==1)throw A.d(B.l)
if((a==="sinh"||a==="cosh")&&Math.abs(t)>230.2585092)throw A.d(B.a1)
if(B.dl.v(0,a))return l.cN(a,t)
B:{if("%"===a){r=t/100
break B}if("log"===a){r=Math.log(t)/2.302585092994046
break B}if("ln"===a){r=Math.log(t)
break B}if("exp"===a){r=Math.exp(t)
break B}if("cbrt"===a){r=J.J(t)*Math.pow(Math.abs(t),0.3333333333333333)
break B}if("asin"===a){r=Math.asin(t)/l.a.d
break B}if("acos"===a){r=Math.acos(t)/l.a.d
break B}if("atan"===a){r=Math.atan(t)/l.a.d
break B}n="sinh"===a
if(n&&Math.abs(t)<0.001){r=t*(1+t*t/6)
break B}m="tanh"===a
if(m&&Math.abs(t)<0.001){r=t*(1-t*t/3)
break B}if(n){r=(Math.exp(t)-Math.exp(-t))/2
break B}if("cosh"===a){r=(Math.exp(t)+Math.exp(-t))/2
break B}if(m){r=-2*Math.abs(t)
r=J.J(t)*(1-Math.exp(r))/(1+Math.exp(r))
break B}if("kmmi"===a){r=t/1.609344
break B}if("mikm"===a){r=t*1.609344
break B}if("ctof"===a){r=t*1.8+32
break B}if("ftoc"===a){r=(t-32)/1.8
break B}r=A.C(B.ag)}return r},
bW(a){var t,s=a.a
A:{if("group"===s||"neg"===s){t=this.bW(B.a.gcb(a.b))
break A}t=a
break A}return t},
h9(a){var t,s,r,q,p=null,o=this.bW(a)
if(o.a!=="/")return p
t=o.b
s=A.dN(this.bW(B.a.gB(t)).a,p)
r=A.dN(this.bW(B.a.gA(t)).a,p)
if(s==null||r==null||r===0)return p
q=B.b.dr(s,r)
if((B.b.U(r,q)&1)===0)return p
return(B.b.U(s,q)&1)===1?-1:1},
cN(a,b){var t,s,r,q,p,o,n,m=this.a
switch(m.a){case 0:t=B.fu
break
case 2:t=B.fr
break
case 1:t=B.fx
break
default:t=null}s=t.a
r=t.b
if(Math.abs(b)>=s)throw A.d(B.e)
q=B.c.a2(b/r)
t=m===B.b9
p=t&&this.e===15&&b===A.G(B.c.bo(q*r,15))
if(b===q*r||p){o=B.b.k(q,4)
A:{if("sin"===a){m=B.ep[o]
break A}if("cos"===a){m=B.eq[o]
break A}if((o&1)===1)A.C(B.e)
m=0
break A}return m}n=t?b:b%(4*r)*m.d
B:{if("sin"===a){m=Math.sin(n)
break B}if("cos"===a){m=Math.cos(n)
break B}m=Math.tan(n)
break B}return m},
hi(a,b,c,d){var t
u.e.a(b)
if(c<=-1e10||d>=1e10||c>d)throw A.d(B.e)
t=d-c+1
if(t>1e4)throw A.d(B.M)
return A.P(t,new A.ic(b,c),u.i).aj(0,new A.id(a))},
fS(a,b){return new A.ib(b,new A.ia(u.e.a(a),b)).$4(Math.max(1,Math.abs(b))/16,null,0,36)},
hj(a,b,c){var t,s,r,q,p,o,n,m,l,k
u.e.a(a)
t=(b===0?1:Math.abs(b))*0.00001
s=new A.ie(a,b)
r=s.$1(-t)
q=s.$1(t)
A:{p=r!=null
o=!1
if(p){o=q!=null
n=r
m=q}else{m=null
n=null}if(o){l=p?m:q
if(l==null)l=A.t(l)
if(typeof n!=="number")return A.aq(n)
o=(l-n)/(2*t)
break A}o=r==null
if(o){if(p)k=m
else{k=q
m=k
p=!0}k=k!=null}else k=!1
if(k){l=p?m:q
o=((l==null?A.t(l):l)-c)/t
break A}k=!1
if(!o){o=(p?m:q)==null
n=r}else{o=k
n=null}if(o){if(typeof n!=="number")return A.aq(n)
o=(c-n)/t
break A}o=A.C(B.e)}if(o===0&&Math.abs(b)<1)return A.ow(a,b,!1)
return o},
dX(a,b,c,d){var t,s,r,q,p,o,n
u.e.a(a)
t=a.$1(b)
if(t===0)return b
if(c===0){if(Math.abs(b)<1e-15&&J.a6(a.$1(0),0))return 0
throw A.d(B.M)}s=d==null?Math.abs(t):d
r=this.hj(a,b,t)
if(r===0)throw A.d(B.e)
q=t/r
if(!isFinite(q))A.C(B.e)
p=Math.abs(q)
o=Math.abs(b)
if(!(p<=4e-16*o))p=p<=1e-12*o&&Math.abs(t)<=s*1e-10
else p=!0
if(p)return b
n=b-q
if(!isFinite(n))A.C(B.e)
if(n===b)throw A.d(B.M)
return this.dX(a,n,c-1,s)},
fV(a,b,c){return this.dX(a,b,c,null)}}
A.i5.prototype={
$1(a){return this.a.cs(u.b.a(a),this.b,this.c).ai()},
$S:31}
A.i6.prototype={
$1(a){return u.b.a(a).ger()},
$S:7}
A.i9.prototype={
$1(a){A.t(a)
return this.a.b5(B.a.gB(this.b),a).ai().gag()},
$S:0}
A.i4.prototype={
$1(a){var t=this.a
return new A.cK(t.e,t.b).aF(this.b.$1(a))},
$S:73}
A.i7.prototype={
$1(a){return this.a.$1(u.b.a(a)).gag()},
$S:74}
A.i8.prototype={
$1(a){return u.Y.a(a).gag()},
$S:75}
A.ic.prototype={
$1(a){return this.a.$1(this.b+A.D(a))},
$S:18}
A.id.prototype={
$2(a,b){A.t(a)
A.t(b)
return this.a==="sum"?a+b:a*b},
$S:8}
A.ia.prototype={
$1(a){var t=this.a,s=this.b
return(t.$1(s+a)-6*t.$1(s+a/2)+8*t.$1(s+a/4))/3},
$S:0}
A.ib.prototype={
$4(a,b,c,d){var t,s,r,q,p,o,n
if(d!==0){t=this.a
s=a/4
t=t+s===t||t-s===t}else t=!0
if(t)throw A.d(B.e)
t=this.b
r=t.$1(-a)
q=t.$1(a)
p=(r+q)/2
o=Math.max(Math.abs(r),Math.abs(q))
n=o*1e-9
t=b!=null
if(t&&o<1e-13&&o<c/2)return 0
if(t&&Math.abs(r-q)<=n&&Math.abs(p-b)<=n)return p
return this.$4(a/2,p,o,d-1)},
$S:77}
A.ie.prototype={
$1(a){var t,s,r
try{s=this.a.$1(this.b+a)
return s}catch(r){s=A.c_(r)
if(s instanceof A.at){t=s
if(t!==B.e)throw r
return null}else throw r}},
$S:78}
A.m2.prototype={
$2(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(b!==0){j=d.a
j=j+a===j||j-a===j}else j=!0
if(j)throw A.d(B.e)
j=d.c
t=new A.m3(d.b,d.a,j)
try{s=t.$1(-a)
r=t.$1(a)
q=t.$1(-2*a)
p=t.$1(2*a)
i=r
h=s
if(typeof i!=="number")return i.a1()
if(typeof h!=="number")return A.aq(h)
o=i-h
h=p
i=q
if(typeof h!=="number")return h.a1()
if(typeof i!=="number")return A.aq(i)
n=h-i
if(J.a6(o,0)&&J.a6(n,0)&&J.fF(p)>2.0001*J.fF(r))return 0
i=s
h=r
if(typeof i!=="number")return i.p()
if(typeof h!=="number")return A.aq(h)
g=q
f=p
if(typeof g!=="number")return g.p()
if(typeof f!=="number")return A.aq(f)
m=Math.abs(4*(i+h)-(g+f))
l=0.000001*Math.max(J.fF(o),J.fF(n))+1e-14*Math.abs(j)
j=m
i=l
if(typeof j!=="number")return j.f0()
if(typeof i!=="number")return A.aq(i)
if(j<=i){j=o
if(typeof j!=="number")return A.aq(j)
i=n
if(typeof i!=="number")return A.aq(i)
return(8*j-i)/(12*a)}}catch(e){j=A.c_(e)
if(j instanceof A.at){k=j
if(k!==B.e)throw e}else throw e}return d.$2(a/4,b-1)},
$S:9}
A.m3.prototype={
$1(a){var t=this.a.$1(this.b+a)
if(typeof t!=="number")return t.a1()
return t-this.c},
$S:0}
A.f.prototype={
gG(){var t=this.a,s=t.K(0,$.S())
if(s===0)t=0
else t=(t.a?t.m(0):t).j(0).length+this.b-1
return t},
ghN(){var t,s
if(this.gG()!==99)return this.gG()>99
t=this.a
s=(t.a?t.m(0):t).j(0)
return s.length>10&&B.d.a6(s,"9999999999")&&B.d.v(B.d.ah(s,10),A.bd("[1-9]",!0))},
M(a){var t,s,r=this,q=r.a,p=$.S(),o=q.K(0,p)
if(o===0)return new A.f(p,0,r.c)
p=r.b
if(a<=p)return r
t=$.cv().ad(a-p)
p=q.a
if(p)q=q.m(0)
s=q.p(0,t.b0(0,1)).U(0,t)
q=p?s.m(0):s
return new A.f(q,a,r.c)},
m(a){return new A.f(this.a.m(0),this.b,this.c)},
p(a,b){var t,s,r
u.a.a(b)
t=Math.min(this.b,b.b)
s=new A.i_(t)
r=this.c
s=new A.f(J.eD(s.$1(this),s.$1(b)),t,r)
return s.M(s.gG()-r+1)},
q(a,b){var t=this.c,s=new A.f(this.a.q(0,b.a),this.b+b.b,t)
return s.M(s.gG()-t+1)},
I(a,b){var t,s=b.a,r=s.K(0,$.S())
if(r===0)throw A.d(B.e)
r=this.c
t=r+(s.a?s.m(0):s).j(0).length+1
s=new A.f(this.a.q(0,$.cv().ad(t)).U(0,s),this.b-b.b-t,r)
return s.M(s.gG()-r+1)},
eA(){var t,s=this.f3()
if(s==null)return null
t=this.a.a?"-":""
return t+"\\frac{"+s.b.j(0)+"}{"+s.a.j(0)+"}"},
f3(){var t,s,r,q,p=this,o=p.b
if(o<0){t=p.a.K(0,$.S())
t=t===0||p.gG()>=10}else t=!0
if(t)return null
s=A.V(1000)
t=p.a
if(t.a)t=t.m(0)
o=$.cv().ad(-o)
r=$.S()
q=$.ao()
return new A.i0(p,s).$6(t,o,r,q,q,r)},
eE(a){var t,s,r,q=this.b
if(q>=0)return this.a.q(0,$.cv().ad(q))
t=$.cv().ad(-q)
q=this.a
s=q.U(0,t)
r=q.k(0,t).K(0,$.S())
if(r===0)return s
if(a==null)throw A.d(B.e)
q=q.a
if(a===q)return s
return q?s.a1(0,$.ao()):s.p(0,$.ao())},
eD(){return this.eE(null)},
ar(){var t,s,r,q=this,p=q.a,o=p.K(0,$.S())
if(o===0)return q
o=q.c
t=q.b
s=o*2+B.b.k(t,2)
r=p.q(0,$.cv().ad(s))
t=new A.f(new A.i1(r).$1($.ao().ak(0,B.b.C(r.gb8(0)+1,2))),B.b.C(t-s,2),o)
return t.M(t.gG()-o+1)},
bm(a){var t,s,r,q=this
if(a<=0)t=q.a.K(0,$.S())===0
else t=!1
if(t)throw A.d(B.e)
t=Math.abs(a)
s=q.c
r=new A.f(q.a.ad(t),q.b*t,s)
if(a<0)return new A.f($.ao(),0,s).I(0,r)
return r.M(r.gG()-s+1)},
eK(a,b){var t,s,r,q,p,o=this.a,n=o.a,m=(n?o.m(0):o).j(0)
o=m.length
t=o+this.b-b
s=t<=0
r=s?"0":B.d.Y(B.d.eI(m,t,"0"),0,t)
if(t>=o)q=""
else q=s?B.d.q("0",-t)+m:B.d.ah(m,t)
p=a==null?B.d.dj(q,A.bd("0+$",!0),""):B.d.Y(B.d.eI(q,a,"0"),0,a)
o=n?"-":""
n=p.length===0?"":"."+p
return o+r+n},
i0(a){return this.eK(a,0)}}
A.i_.prototype={
$1(a){return a.a.q(0,$.cv().ad(a.b-this.a))},
$S:79}
A.i0.prototype={
$6(a,b,c,d,e,f){var t,s,r,q,p,o,n=a.U(0,b),m=n.q(0,f).p(0,e)
if(m.K(0,this.b)>0)return null
t=n.q(0,d).p(0,c)
s=this.a
r=s.c
q=new A.f(t,0,r).I(0,new A.f(m,0,r))
p=s.a
if(p.a)s=new A.f(p.m(0),s.b,r)
s=q.p(0,new A.f(s.a.m(0),s.b,s.c))
r=$.S()
s=s.a.K(0,r)
if(s===0){s=m.K(0,$.ao())
return s===0?null:new A.ei(m,t)}o=a.k(0,b)
s=o.K(0,r)
if(s===0)return null
return this.$6(b,o,d,t,f,m)},
$S:80}
A.i1.prototype={
$1(a){var t=a.p(0,this.a.U(0,a)).b0(0,1)
return t.K(0,a)>=0?a:this.$1(t)},
$S:81}
A.f9.prototype={
a_(){return"NumberStyle."+this.b}}
A.f8.prototype={
eO(a,b){var t
switch(0){case 0:t=b.M(b.gG()-10+1)
break}return t},
d5(a){var t=a.a,s=this.eO(0,t==null?A.aE(B.c.j(a.b),23):t),r=s.gG()
t=!0
if(r<10)t=r<(this.b===1?-2:-9)
if(t)return s.eK(null,r)+"\\times10^{"+r+"}"
return s.i0(null)}}
A.at.prototype={
a_(){return"MathFailure."+this.b}}
A.c1.prototype={
a_(){return"Angle."+this.b}}
A.p.prototype={
S(a){var t=this.a
return t==null?A.aE(B.c.j(this.gag()),a):t},
bQ(a){var t
if(this.c===0&&a.c===0){t=this.a
t=t==null?null:t.c
if(t==null){t=a.a
t=t==null?null:t.c}}else t=null
return t},
gag(){if(this.c!==0)throw A.d(B.e)
var t=this.b
if(!isFinite(t))A.C(B.e)
return t},
gc3(){var t=Math.abs(this.b),s=Math.abs(this.c),r=Math.max(t,s)
if(r===0)return 0
return r*Math.sqrt(1+Math.pow(Math.min(t,s)/r,2))},
p(a,b){var t,s,r=this
u.Y.a(b)
t=r.bQ(b)
if(t==null)return new A.p(null,r.b+b.b,r.c+b.c)
s=r.S(t).p(0,b.S(t))
return new A.p(s,A.G(s.a.j(0)+"E"+s.b),0)},
a1(a,b){var t,s,r=this,q=r.bQ(b)
if(q==null)return new A.p(null,r.b-b.b,r.c-b.c)
t=r.S(q)
s=b.S(q)
s=t.p(0,new A.f(s.a.m(0),s.b,s.c))
return new A.p(s,A.G(s.a.j(0)+"E"+s.b),0)},
q(a,b){var t,s,r,q,p=this,o=p.bQ(b)
if(o!=null){t=p.S(o).q(0,b.S(o))
return new A.p(t,A.G(t.a.j(0)+"E"+t.b),0)}t=p.b
s=b.b
r=p.c
q=b.c
return new A.p(null,t*s-r*q,t*q+r*s)},
I(a,b){var t,s,r,q,p,o,n=this,m=n.bQ(b)
if(m!=null){t=n.S(m).I(0,b.S(m))
return new A.p(t,A.G(t.a.j(0)+"E"+t.b),0)}t=n.c
if(t===0&&b.c===0){t=n.b/b.b
if(!isFinite(t))A.C(B.e)
return new A.p(null,t,0)}s=b.b
r=b.c
q=s*s+r*r
p=n.b
o=(p*s+t*r)/q
if(!isFinite(o))A.C(B.e)
t=(t*s-p*r)/q
if(!isFinite(t))A.C(B.e)
return new A.p(null,o,t)},
ai(){var t,s,r,q,p,o=this,n=o.a
if(n!=null){if(n.ghN())throw A.d(B.a1)
if(n.gG()<-99)return B.au
return o}t=new A.ko()
s=o.b
r=t.$1(s)
q=o.c
p=t.$1(q)
if(r===s&&p===q)return o
return new A.p(null,r,p)},
bm(a){var t,s,r,q,p,o,n,m=this,l=null,k=m.b
if(k===0&&m.c===0&&a<=0)throw A.d(B.e)
t=m.a
s=t!=null
if(s){r=a===0.5&&k>=0
q=t}else{q=l
r=!1}if(r){k=q.ar()
return new A.p(k,A.G(k.a.j(0)+"E"+k.b),0)}if(s){s=B.c.k(a,1)===0&&Math.abs(a)<=100
p=t}else{p=l
s=!1}if(s){k=p.bm(B.c.N(a))
return new A.p(k,A.G(k.a.j(0)+"E"+k.b),0)}s=m.c
if(s===0)r=k>=0||B.c.k(a,1)===0
else r=!1
if(r)return new A.p(l,Math.pow(k,a),0)
o=Math.atan2(s,k)*a
n=Math.pow(m.gc3(),a)
if(!isFinite(n))A.C(B.e)
k=new A.kp()
s=k.$1(Math.cos(o))
if(typeof s!=="number")return A.aq(s)
k=k.$1(Math.sin(o))
if(typeof k!=="number")return A.aq(k)
return new A.p(l,n*s,n*k)}}
A.ko.prototype={
$1(a){var t
if(isNaN(a))throw A.d(B.e)
t=Math.abs(a)
if(t>9999999999e90)throw A.d(B.a1)
return t<1e-99?0:a},
$S:0}
A.kp.prototype={
$1(a){return Math.abs(a)<1e-14?0:a},
$S:0}
A.aa.prototype={
gdq(){var t,s=this,r=s.c
if(r===$){t=s.a==="x"||B.a.X(s.b,new A.iI())
s.c!==$&&A.bn()
r=s.c=t}return r},
geV(){var t,s=this,r=s.d
if(r===$){t=B.dl.v(0,s.a)||B.a.X(s.b,new A.iH())
s.d!==$&&A.bn()
r=s.d=t}return r},
ger(){var t,s=this,r=s.e
if(r===$){t=B.hA.v(0,s.a)||B.a.X(s.b,new A.iC())
s.e!==$&&A.bn()
r=s.e=t}return r},
gd8(){var t,s=this,r=s.f
if(r===$){t=B.hq.v(0,s.a)||B.a.X(s.b,new A.iD())
s.f!==$&&A.bn()
r=s.f=t}return r},
gew(){var t,s,r=this,q=r.r
if(q===$){t=r.a
s=t==="i"||t==="polar"||B.a.X(r.b,new A.iE())
r.r!==$&&A.bn()
q=r.r=s}return q},
gdn(){var t,s,r=this,q=r.w
if(q===$){t=r.a
s=B.d.a6(t,"Mat")||B.hM.v(0,t)||B.a.X(r.b,new A.iG())
r.w!==$&&A.bn()
q=r.w=s}return q},
gc7(){var t,s,r,q,p=this.b,o=A.o(p),n=o.h("l<1,j>"),m=A.x(new A.l(p,o.h("j(1)").a(new A.iF()),n),n.h("r.E"))
if(m.length===0){p=this.a
if(B.d.v(p,"E")){t=p.split("E")
return B.a.gB(t)+"\\times10^{"+B.a.gA(t)+"}"}A:{if("\u03c0"===p){p="\\pi "
break A}if("Ans"===p||"PreAns"===p){p="\\mathrm{"+p+"}"
break A}break A}return p}s=B.a.gB(m)
r=B.a.gA(m)
q=this.a
B:{if("group"===q){p="("+s+")"
break B}if("neg"===q){p="-"+s
break B}if("!"===q){p=s+"!"
break B}if("%"===q){p=s+"\\%"
break B}if("sqrt"===q){p="\\sqrt{"+s+"}"
break B}if("cbrt"===q){p="\\sqrt[3]{"+s+"}"
break B}if("root"===q&&m.length===2){p="\\sqrt["+s+"]{"+r+"}"
break B}if("^"===q){p="{"+s+"}^{"+r+"}"
break B}if("/"===q){p="\\frac{"+s+"}{"+r+"}"
break B}if("*"===q){p=s+"\\times "+r
break B}if("implicit"===q){p=s+"\\,"+r
break B}if("+"===q||"-"===q||"="===q||"<"===q||">"===q){p=s+q+r
break B}if("\u2265"===q){p=s+"\\geq "+r
break B}if("\u2264"===q){p=s+"\\leq "+r
break B}if("integral"===q&&m.length===3){if(1>=m.length)return A.c(m,1)
p="\\int_{"+m[1]+"}^{"+r+"} "+s+"\\,dx"
break B}if("diff"===q&&m.length===2){p="\\frac{d}{dx}("+s+")\\big|_{x="+r+"}"
break B}if("abs"===q){p="|"+s+"|"
break B}if("log"===q&&m.length===2){p="\\log_{"+s+"}("+r+")"
break B}p="\\mathrm{"+q+"}("+B.a.W(m,",")+")"
break B}return p}}
A.iI.prototype={
$1(a){return u.b.a(a).gdq()},
$S:7}
A.iH.prototype={
$1(a){return u.b.a(a).geV()},
$S:7}
A.iC.prototype={
$1(a){return u.b.a(a).ger()},
$S:7}
A.iD.prototype={
$1(a){return u.b.a(a).gd8()},
$S:7}
A.iE.prototype={
$1(a){return u.b.a(a).gew()},
$S:7}
A.iG.prototype={
$1(a){return u.b.a(a).gdn()},
$S:7}
A.iF.prototype={
$1(a){return u.b.a(a).gc7()},
$S:82}
A.ih.prototype={
gt(){var t=this.b,s=this.a
return t<s.length?s[t]:""},
bu(a){if(this.gt()!==a)return!1;++this.b
return!0},
au(a,b){var t,s=this,r=s.gt()
A:{if(""===r||")"===r||","===r||"="===r||">"===r||"<"===r||"\u2264"===r||"\u2265"===r){t=-1
break A}if("+"===r||"-"===r){t=1
break A}if("*"===r||"/"===r){t=2
break A}if("^"===r){t=5
break A}if("!"===r||"%"===r||"\xb2"===r||"\xb3"===r||"\u207b\xb9"===r){t=6
break A}t=3
break A}if(t<b)return a
if(t===3){if(A.bQ(r)!=null&&A.bQ(a.a)!=null)throw A.d(B.l)
return s.au(A.aF("implicit",A.i([a,s.au(s.aQ(),t+1)],u.k)),b)}++s.b
B:{if("!"===r||"%"===r){t=A.aF(r,A.i([a],u.k))
break B}if("\xb2"===r){t=s.bK(a,A.aF("2",B.aC))
break B}if("\xb3"===r){t=s.bK(a,A.aF("3",B.aC))
break B}if("\u207b\xb9"===r){t=s.bK(a,A.aF("neg",A.i([A.aF("1",B.aC)],u.k)))
break B}if("^"===r){t=s.bK(a,s.au(s.aQ(),t))
break B}t=A.aF(r,A.i([a,s.au(s.aQ(),t+1)],u.k))
break B}return s.au(t,b)},
bK(a,b){var t=a.a
return A.aF("^",A.i([t==="^"||B.d.v(t,"E")?A.aF("group",A.i([a],u.k)):a,b],u.k))},
aQ(){var t,s,r,q=this,p=q.gt()
if(p.length===0)throw A.d(B.l);++q.b
if(p==="-")return A.aF("neg",A.i([q.au(q.aQ(),4)],u.k))
if(p==="+")return q.au(q.aQ(),4)
if(p==="("){t=q.au(q.aQ(),0)
if(!q.bu(")"))throw A.d(B.l)
return A.aF("group",A.i([t],u.k))}s=A.bd("^Mat(?:Ans|[A-D])$",!0)
if(s.b.test(p)||A.bQ(p)!=null||B.hQ.v(0,p))return A.aF(p,B.aC)
s=A.bd("^[A-Za-z]+$",!0)
if(!s.b.test(p)||!q.bu("("))throw A.d(B.l)
r=q.dG()
if(!q.bu(")"))throw A.d(B.l)
A:{if("Det"===p){s="det"
break A}if("Trn"===p){s="transpose"
break A}if("Identity"===p){s="identity"
break A}if("Abs"===p){s="abs"
break A}s=p
break A}return A.aF(s,r)},
dG(){var t=this,s=A.i([t.au(t.aQ(),0)],u.k)
if(t.bu(","))B.a.O(s,t.dG())
return s}}
A.ii.prototype={
$1(a){var t=u.cz.a(a).b
if(0>=t.length)return A.c(t,0)
t=t[0]
t.toString
return t},
$S:83}
A.kq.prototype={
i9(a,b){var t,s,r,q=this
if(b.c!==0||!B.ht.v(0,a))return null
t=q.a
s=b.S(t)
s=new A.f(s.a,s.b,52)
r=s.M(s.gG()-52+1)
A:{if("sin"===a||"cos"===a||"tan"===a){s=q.fl(a,r)
break A}if("asin"===a||"acos"===a||"atan"===a){s=q.fP(a,r)
break A}if("asinh"===a||"acosh"===a||"atanh"===a){s=q.fQ(a,r)
break A}if("sinh"===a||"cosh"===a||"tanh"===a){s=q.fL(a,r)
break A}if("ln"===a){s=q.aO(r)
break A}if("log"===a){s=q.aO(r).I(0,$.mg())
break A}if("exp"===a){s=q.br(r)
break A}if("abs"===a){s=r.a
s=s.a?new A.f(s.m(0),r.b,r.c):r
break A}if("%"===a){s=r.I(0,new A.f(A.V(100),0,52))
break A}if("cbrt"===a){s=q.ec(new A.f(A.V(3),0,52),r)
break A}s=A.C(B.ag)}s=new A.f(s.a,s.b,t)
t=s.M(s.gG()-t+1)
return new A.p(t,A.G(t.a.j(0)+"E"+t.b),0)},
ec(a,b){var t,s=a.a,r=$.S(),q=s.K(0,r)
if(q===0)throw A.d(B.e)
q=b.a
r=q.K(0,r)
if(r===0){if(s.a)throw A.d(B.e)
return $.mh()}r=q.a
if(r&&B.c.k(A.G(s.j(0)+"E"+a.b),2)!==1)throw A.d(B.e)
t=this.br(this.aO(r?new A.f(q.m(0),b.b,b.c):b).I(0,a))
return r?new A.f(t.a.m(0),t.b,t.c):t},
aO(a){var t,s,r,q,p=a.a
if(!p.a)t=p.K(0,$.S())===0
else t=!0
if(t)throw A.d(B.e)
s=a.gG()
r=new A.f(p,a.b-s,52).ar().ar().ar().ar()
p=$.b9()
q=r.p(0,new A.f(p.a.m(0),p.b,p.c)).I(0,r.p(0,p))
return new A.f(A.V(s),0,52).q(0,$.mg()).p(0,new A.f(A.V(32),0,52).q(0,this.dY(q,!1)))},
dY(a,b){var t=a.q(0,a)
return new A.ku(b?new A.f(t.a.m(0),t.b,t.c):t).$3(3,a,a)},
br(a){var t,s,r,q=a.a,p=""+a.b
if(A.G(q.j(0)+"E"+p)>231)throw A.d(B.a1)
if(A.G(q.j(0)+"E"+p)<-231)return $.mh()
t=B.c.a2(A.G(q.j(0)+"E"+p)/2.302585092994046)
q=new A.f(A.V(t),0,52).q(0,$.mg())
s=a.p(0,new A.f(q.a.m(0),q.b,q.c))
q=$.b9()
r=new A.kt(s).$3(1,q,q)
return new A.f(r.a,r.b+t,52)},
fQ(a,b){var t,s=b.a,r=s.a,q=r?new A.f(s.m(0),b.b,b.c):b,p=a==="atanh"
if(A.aE(p?"0.9999999999":"4.999999999E99",52).p(0,new A.f(q.a.m(0),q.b,q.c)).a.a)throw A.d(B.e)
if(a==="acosh"){s=$.b9()
r=s.a
p=s.b
s=s.c
if(b.p(0,new A.f(r.m(0),p,s)).a.a)throw A.d(B.e)
return this.aO(b.p(0,b.q(0,b).p(0,new A.f(r.m(0),p,s)).ar()))}if(b.gG()<-14)return b
if(p){r=$.b9()
return this.aO(r.p(0,b).I(0,r.p(0,new A.f(s.m(0),b.b,b.c)))).I(0,$.c0())}t=this.aO(q.p(0,q.q(0,q).p(0,$.b9()).ar()))
return r?new A.f(t.a.m(0),t.b,t.c):t},
fL(a,b){var t,s,r,q
if(a==="tanh"&&b.gG()>=2){if(b.a.a){t=$.b9()
t=new A.f(t.a.m(0),t.b,t.c)}else t=$.b9()
return t}t=b.a
s=b.b
if(Math.abs(A.G(t.j(0)+"E"+s))>230.2585092)throw A.d(B.a1)
if(b.gG()<-14)return a==="cosh"?$.b9():b
r=this.br(b)
q=this.br(new A.f(t.m(0),s,b.c))
A:{if("sinh"===a){t=r.p(0,new A.f(q.a.m(0),q.b,q.c)).I(0,$.c0())
break A}if("cosh"===a){t=r.p(0,q).I(0,$.c0())
break A}t=r.p(0,new A.f(q.a.m(0),q.b,q.c)).I(0,r.p(0,q))
break A}return t},
gbg(){switch(this.b.a){case 0:var t=new A.f(A.V(90),0,52)
break
case 2:t=new A.f(A.V(100),0,52)
break
case 1:t=$.df().I(0,$.c0())
break
default:t=null}return t},
fl(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this.b
switch(f.a){case 0:t=new A.f(A.V(9e9),0,52)
break
case 2:t=new A.f(A.V(1e10),0,52)
break
case 1:t=A.aE("157079632.7",52)
break
default:t=null}s=b.a
r=s.a?new A.f(s.m(0),b.b,b.c):b
if(!r.p(0,new A.f(t.a.m(0),t.b,t.c)).a.a)throw A.d(B.e)
q=this.gbg()
p=B.c.a2(A.G(s.j(0)+"E"+b.b)/A.G(q.a.j(0)+"E"+q.b))
o=q.q(0,new A.f(A.V(p),0,52))
t=o.M(o.gG()-this.a+1)
t=b.p(0,new A.f(t.a.m(0),t.b,t.c)).a.K(0,$.S())
n=t===0?$.mh():b.p(0,new A.f(o.a.m(0),o.b,o.c))
m=f===B.b9?n:n.q(0,$.df()).I(0,$.c0().q(0,q))
f=m.q(0,m)
l=new A.ks(new A.f(f.a.m(0),f.b,f.c))
k=l.$3(3,m,m)
f=$.b9()
j=l.$3(2,f,f)
i=B.b.k(p,4)
A:{if(0===i){f=new A.y(k,j)
break A}if(1===i){f=new A.y(j,new A.f(k.a.m(0),k.b,k.c))
break A}if(2===i){f=new A.y(new A.f(k.a.m(0),k.b,k.c),new A.f(j.a.m(0),j.b,j.c))
break A}f=new A.y(new A.f(j.a.m(0),j.b,j.c),k)
break A}h=f.a
g=f.b
B:{if("sin"===a){f=h
break B}if("cos"===a){f=g
break B}f=h.I(0,g)
break B}return f},
bH(a){var t,s,r,q=a.a
if(q.a){q=this.bH(new A.f(q.m(0),a.b,a.c))
return new A.f(q.a.m(0),q.b,q.c)}q=$.b9()
t=q.a
s=q.b
r=q.c
if(!a.p(0,new A.f(t.m(0),s,r)).a.a){t=a.p(0,new A.f(t.m(0),s,r)).a.K(0,$.S())
if(t===0)return $.df().I(0,new A.f(A.V(4),0,52))
t=$.df().I(0,$.c0())
q=this.bH(q.I(0,a))
return t.p(0,new A.f(q.a.m(0),q.b,q.c))}q=new A.kr()
return new A.f(A.V(8),0,52).q(0,this.dY(q.$1(q.$1(q.$1(a))),!0))},
fP(a,b){var t,s,r,q,p=this
if(a==="atan")return p.bH(b).q(0,$.c0()).q(0,p.gbg()).I(0,$.df())
t=$.b9()
s=b.q(0,b)
r=t.p(0,new A.f(s.a.m(0),s.b,s.c))
t=r.a
if(t.a)throw A.d(B.e)
t=t.K(0,$.S())
if(t===0)if(b.a.a){t=p.gbg()
t=new A.f(t.a.m(0),t.b,t.c)
q=t}else{t=p.gbg()
q=t}else q=p.bH(b.I(0,r.ar())).q(0,$.c0()).q(0,p.gbg()).I(0,$.df())
return a==="asin"?q:p.gbg().p(0,new A.f(q.a.m(0),q.b,q.c))}}
A.ku.prototype={
$3(a,b,c){var t,s
if(a>100)throw A.d(B.M)
t=b.q(0,this.a)
s=t.a.K(0,$.S())
if(s===0||t.gG()<-52)return c
return this.$3(a+2,t,c.p(0,t.I(0,new A.f(A.V(a),0,52))))},
$S:17}
A.kt.prototype={
$3(a,b,c){var t,s
if(a>80)throw A.d(B.M)
t=b.q(0,this.a).I(0,new A.f(A.V(a),0,52))
s=t.a.K(0,$.S())
if(s===0||t.gG()<-52)return c
return this.$3(a+1,t,c.p(0,t))},
$S:17}
A.ks.prototype={
$3(a,b,c){var t,s
if(a>80)throw A.d(B.M)
t=b.q(0,this.a).I(0,new A.f(A.V(a*(a-1)),0,52))
s=t.a.K(0,$.S())
if(s===0||t.gG()<-52)return c
return this.$3(a+2,t,c.p(0,t))},
$S:17}
A.kr.prototype={
$1(a){var t=$.b9()
return a.I(0,t.p(0,t.p(0,a.q(0,a)).ar()))},
$S:5}
A.lP.prototype={
$1(a){return A.t(a)>0},
$S:1}
A.lQ.prototype={
$1(a){return A.t(a)<0},
$S:1}
A.m6.prototype={
$1(a){var t
u.W.a(a)
t=a.a-1
if(!(t>=0&&t<16))return A.c(B.at,t)
return A.mM(this.a,B.at[t],a.b)},
$S:15}
A.m7.prototype={
$1(a){return isFinite(A.t(a))},
$S:1}
A.ds.prototype={
bC(a){var t,s=this
A:{if(B.x===a){t=s.a
break A}if(B.z===a){t=s.b
break A}if(B.y===a){t=s.c
break A}if(B.t===a){t=s.d
break A}if(B.w===a){t=s.e
break A}t=0/0
break A}return t},
bp(a,b){var t=this
switch(a.a){case 10:t.a=b
break
case 11:t.b=b
break
case 12:t.c=b
break
case 13:t.d=b
break
case 14:t.e=b
break
default:return}},
gbM(){var t=this.f,s=this.c
return t?A.aS(s,this.d):s},
gcu(){var t=this.f,s=this.e
return t?s:A.aS(s,this.d)},
fD(){var t,s,r,q=this.gbM(),p=this.gcu()
if(q*p>=0)return 0/0
t=-A.aS(q,p)/q
s=this.a
A:{if(1===s){r=t
break A}if(Math.abs(t)<0.5){r=A.cA(t,1/s)
break A}r=Math.pow(-p/q,1/s)-1
break A}return A.ba(r*100)},
fF(){var t,s,r,q,p,o=this,n=o.b/100
if(n===0)return-(o.c+o.e)/o.d
t=o.d
s=A.aB(t,o.f?1+n:1)
r=s+A.aB(o.c,o.b/100)
q=-(o.b/100)*A.aS(o.c,o.e)/r
p=Math.abs(q)<0.5?A.mm(q):Math.log((s-A.aB(o.e,o.b/100))/r)
return p/A.mm(o.b/100)},
b1(a){var t,s,r,q,p,o,n,m,l,k,j=this
if(a===B.z){t=j.a
if(t<=0||t>=1e10||!A.oo(A.i([j.c,j.d,j.e],u.n)))return 0/0
t=j.a
if(t!==1)if(j.d===0)s=B.c.k(t,1)===0||j.r
else s=!1
else s=!0
if(s)return j.fD()
if(t>=2&&J.J(j.gbM())===J.J(j.gcu())&&j.gbM()!==0)return 0/0
r=A.oy(j.gcS())
if(isFinite(r)||B.c.k(j.a,1)!==0)return r
return B.bt.$1(A.i([new A.aj(j.gcu(),1),new A.aj(j.d,B.c.N(j.a)-1),new A.aj(j.gbM(),1)],u.fx))}t=j.b/100
if(t<=-1)return 0/0
if(a===B.x){q=j.fF()
if(!isFinite(q)||q<0)return 0/0
p=Math.floor(q)
return q-p<0.0049999999000000005?p:p+1}s=j.a
if(!(s<0))s=s===0&&a===B.t
else s=!0
if(s)return 0/0
o=j.bq(t)
n=j.c*o
t=j.d
m=A.aB(t,j.f?1+j.b/100:1)
t=j.b/100
if(t<0){A:{if(B.y===a){t=j.fG(o,m)
break A}if(B.t===a){t=-(n*j.aZ(t)+j.e)/j.b7(j.b/100)
break A}if(B.w===a){t=-(n*j.aZ(t)+j.d*j.b7(j.b/100))
break A}t=0/0
break A}return t}l=j.bb(t)
k=j.bx(j.b/100)
B:{if(B.y===a){t=(-j.d*k-j.e*l)/o
break B}if(B.t===a){t=-(n+j.e*l)/k
break B}if(B.w===a){t=j.fE(n,m)
break B}t=0/0
break B}return t},
fG(a,b){var t,s,r=this,q=A.aB(r.e,r.b/100)-b
if(q===0)return-r.e/a
t=r.b
s=r.a
s=s<0?Math.ceil(s):Math.floor(s)
return(q*(-A.cA(t/100,-s)/(r.b/100))-r.e)/a},
fE(a,b){var t,s,r=this,q=A.aB(a,r.b/100)+b
if(q===0)return-a
t=r.a
s=t<0?Math.ceil(t):Math.floor(t)
t=r.b/100
return-(a+q*(t===0?s:A.cA(t,s)/(r.b/100)))},
cQ(a,b){var t,s,r,q,p,o,n=this
if(a<1||a>9999||B.c.k(a,1)!==0)return null
t=new A.iz(b)
s=t.$1(n.d)
r=A.P(B.c.N(a),null,u.S).J(0,new A.y(t.$1(n.c),0),new A.iw(n,t,s),u.A)
q=r.a
p=r.b
o=t.$1(s*a-p)
if(B.a.X(A.i([q,p,o],u.n),new A.ix()))return null
n.c=t.$1(q)
n.a+=a
return new A.y(t.$1(p),o)},
d0(a,b){var t,s,r,q,p,o,n,m,l,k=this,j=!0
if(B.c.k(b,1)===0)if(!(b<1)){j=k.a
j=j<=0||j>1e10}if(j)return null
t=k.c-k.e
j=k.a
s=j<0?Math.ceil(j):Math.floor(j)
j=k.a
r=(s+1)*(s+2*(j-s))/2
q=b-1
A:{if(B.r===a){j=new A.y(t/j,t*(1-b/j))
break A}if(B.v===a){j=new A.y(t*(j-q)/r,t*(1-b*(2*j-q)/(2*r)))
break A}if(B.p===a){p=k.c
j=Math.pow(1-k.b/100/j,q)
o=k.b/100
n=k.a
n=new A.y(p*j*o/n,k.c*Math.pow(1-o/n,b)-k.e)
j=n
break A}j=B.dh
break A}m=j.a
l=j.b
if(!isFinite(m)||!isFinite(l))return null
return new A.y(m,l)}}
A.iz.prototype={
$1(a){return A.G(A.hl(a,this.a))},
$S:0}
A.iw.prototype={
$2(a,b){var t,s,r,q,p=this
u.A.a(a)
A.D(b)
t=a.a
s=p.a
if(s.f&&s.a+b===0)r=0
else{q=p.b.$1(Math.abs(t*(s.b/100)))
s=J.J(s.d)
if(typeof q!=="number")return q.q()
r=q*s}return new A.y(p.b.$1(t+p.c-r),a.b+r)},
$S:35}
A.ix.prototype={
$1(a){A.t(a)
return!isFinite(a)||Math.abs(a)>9999999999e90},
$S:1}
A.lN.prototype={
$1(a){return A.t(a)>0},
$S:1}
A.lO.prototype={
$1(a){return A.t(a)<0},
$S:1}
A.m4.prototype={
$1(a){var t
u.W.a(a)
t=a.a-1
if(!(t>=0&&t<16))return A.c(B.at,t)
return A.mL(this.a,B.at[t],a.b)},
$S:15}
A.m5.prototype={
$1(a){return isFinite(A.t(a))},
$S:1}
A.dt.prototype={
bC(a){var t,s=this
A:{if(B.x===a){t=s.a
break A}if(B.z===a){t=s.b
break A}if(B.y===a){t=s.c
break A}if(B.t===a){t=s.d
break A}if(B.w===a){t=s.e
break A}t=0/0
break A}return t},
bp(a,b){var t=this
switch(a.a){case 10:t.a=b
break
case 11:t.b=b
break
case 12:t.c=b
break
case 13:t.d=b
break
case 14:t.e=b
break
default:return}},
gdZ(){var t=this.f,s=this.c
return t?A.bG(s,this.d):s},
gdL(){var t=this.f,s=this.e
return t?s:A.bG(s,this.d)},
fw(){var t,s,r,q=this.gdZ(),p=this.gdL()
if(q*p>=0)return 0/0
t=-A.bG(q,p)/q
s=this.a
A:{if(1===s){r=t
break A}if(Math.abs(t)<0.5){r=A.cz(t,1/s)
break A}r=Math.pow(-p/q,1/s)-1
break A}return r<=-1?0/0:r*100},
fX(){var t,s,r,q,p,o=this,n=o.b/100
if(n===0)return-(o.c+o.e)/o.d
t=o.d
s=A.bl(t,o.f?1+n:1)
r=s+A.bl(o.c,o.b/100)
q=-(o.b/100)*A.bG(o.c,o.e)/r
p=Math.abs(q)<0.5?A.ml(q):Math.log((s-A.bl(o.e,o.b/100))/r)
return p/A.ml(o.b/100)},
b1(a){var t,s,r,q,p,o,n,m,l,k,j=this
if(a===B.z){t=j.a
if(t<=0||t>=1e10||!A.on(A.i([j.c,j.d,j.e],u.n)))return 0/0
t=j.a
if(t!==1)if(j.d===0)t=B.c.k(t,1)===0||j.r
else t=!1
else t=!0
if(t)return j.fw()
s=A.ox(j.gcS())
if(isFinite(s)||B.c.k(j.a,1)!==0)return s
return B.cb.$1(A.i([new A.ai(j.gdL(),1),new A.ai(j.d,B.c.N(j.a)-1),new A.ai(j.gdZ(),1)],u.gP))}t=j.b/100
if(t<=-1)return 0/0
if(a===B.x){r=j.fX()
if(!isFinite(r)||r<0)return 0/0
q=Math.floor(r)
return r-q<0.0049999999000000005?q:q+1}p=j.a
if(!(p<0))p=p===0&&a===B.t
else p=!0
if(p)return 0/0
o=j.bq(t)
n=j.c*o
t=j.d
m=A.bl(t,j.f?1+j.b/100:1)
t=j.b/100
if(t<0){A:{if(B.y===a){t=j.h_(o,m)
break A}if(B.t===a){t=-(n*j.aZ(t)+j.e)/j.b7(j.b/100)
break A}if(B.w===a){t=-(n*j.aZ(t)+j.d*j.b7(j.b/100))
break A}t=0/0
break A}return t}l=j.bb(t)
k=j.bx(j.b/100)
B:{if(B.y===a){t=(-j.d*k-j.e*l)/o
break B}if(B.t===a){t=-(n+j.e*l)/k
break B}if(B.w===a){t=j.fI(n,m)
break B}t=0/0
break B}return t},
h_(a,b){var t,s,r=this,q=A.bl(r.e,r.b/100)-b
if(q===0)return-r.e/a
t=r.b
s=r.a
s=s<0?Math.ceil(s):Math.floor(s)
return(q*(-A.cz(t/100,-s)/(r.b/100))-r.e)/a},
fI(a,b){var t,s,r=this,q=A.bl(a,r.b/100)+b
if(q===0)return-a
t=r.a
s=t<0?Math.ceil(t):Math.floor(t)
t=r.b/100
return-(a+q*(t===0?s:A.cz(t,s)/(r.b/100)))},
cQ(a,b){var t,s,r,q,p,o,n=this
if(a<1||a>9999||B.c.k(a,1)!==0)return null
t=new A.iy(b)
s=t.$1(n.d)
r=A.P(B.c.N(a),null,u.S).J(0,new A.y(t.$1(n.c),0),new A.iu(n,t,s),u.A)
q=r.a
p=r.b
o=t.$1(s*a-p)
if(B.a.X(A.i([q,p,o],u.n),new A.iv()))return null
n.c=t.$1(q)
n.a+=a
return new A.y(t.$1(p),o)},
d0(a,b){var t,s,r,q,p,o,n,m,l,k=this,j=!0
if(B.c.k(b,1)===0)if(!(b<1)){j=k.a
j=j<=0||j>1e10}if(j)return null
t=k.c-k.e
j=k.a
s=j<0?Math.ceil(j):Math.floor(j)
j=k.a
r=(s+1)*(s+2*(j-s))/2
q=b-1
A:{if(B.r===a){j=new A.y(t/j,t*(1-b/j))
break A}if(B.v===a){j=new A.y(t*(j-q)/r,t*(1-b*(2*j-q)/(2*r)))
break A}if(B.p===a){p=k.c
j=Math.pow(1-k.b/100/j,q)
o=k.b/100
n=k.a
n=new A.y(p*j*o/n,k.c*Math.pow(1-o/n,b)-k.e)
j=n
break A}j=B.dh
break A}m=j.a
l=j.b
if(!isFinite(m)||!isFinite(l))return null
return new A.y(m,l)}}
A.iy.prototype={
$1(a){return A.G(A.mj(a,this.a))},
$S:0}
A.iu.prototype={
$2(a,b){var t,s,r,q,p=this
u.A.a(a)
A.D(b)
t=a.a
s=p.a
if(s.f&&s.a+b===0)r=0
else{q=p.b.$1(Math.abs(t*(s.b/100)))
s=J.J(s.d)
if(typeof q!=="number")return q.q()
r=q*s}return new A.y(p.b.$1(t+p.c-r),a.b+r)},
$S:35}
A.iv.prototype={
$1(a){A.t(a)
return!isFinite(a)||Math.abs(a)>9999999999e90},
$S:1}
A.bJ.prototype={
a_(){return"KeyHold."+this.b}}
A.cK.prototype={
aF(a){var t,s,r=a.S(this.a)
if(r.gG()>15)throw A.d(B.e)
t=r.eD()
s=t.a?t.m(0):t
if(s.K(0,A.V(1e15))>0)throw A.d(B.e)
return t.N(0)},
hK(a,a0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b=null
u.V.a(a0)
A:{if("floor"!==a)t="ceil"===a
else t=!0
s=b
r=b
q=b
if(t){r=a0.length
p=r
s=p===1
p=s
q=a0}else p=!1
if(p){p=t?q:a0
if(0>=p.length)return A.c(p,0)
o=p[0]
n=o
p=c.a
p=A.aE(n.S(p).eE(a==="ceil").j(0),p)
p=new A.p(p,A.G(p.a.j(0)+"E"+p.b),0)
break A}if("binomial"===a){if(t){p=r
m=t
l=m}else{r=a0.length
p=r
q=a0
l=!0
m=!0}p=p===3}else{m=t
l=m
p=!1}if(p){if(m)p=q
else{p=a0
q=p
m=!0}if(0>=p.length)return A.c(p,0)
o=p[0]
k=o
if(m)p=q
else{p=a0
q=p
m=!0}if(1>=p.length)return A.c(p,1)
j=p[1]
i=j
p=m?q:a0
if(2>=p.length)return A.c(p,2)
h=p[2]
p=c.fj(c.aF(k),c.aF(i),h)
break A}if("!"===a)if(t)p=s
else{if(l)p=r
else{if(m)p=q
else{p=a0
q=p
m=!0}r=p.length
p=r
l=!0}s=p===1
p=s}else p=!1
if(p){p=m?q:a0
if(0>=p.length)return A.c(p,0)
o=p[0]
n=o
p=c.aF(n)
if(p>69)A.C(B.a1)
p=c.dH(p,p,!1)
break A}if("nPr"!==a)g="nCr"===a
else g=!0
f=b
if(g){if(l)p=r
else{if(m)p=q
else{p=a0
q=p
m=!0}r=p.length
p=r
l=!0}f=p===2
p=f}else p=!1
if(p){if(m)p=q
else{p=a0
q=p
m=!0}if(0>=p.length)return A.c(p,0)
o=p[0]
k=o
p=m?q:a0
if(1>=p.length)return A.c(p,1)
j=p[1]
i=j
p=c.dH(c.aF(k),c.aF(i),a==="nCr")
break A}if("gcd"!==a)p="lcm"===a
else p=!0
if(p)if(g)p=f
else{if(l)p=r
else{if(m)p=q
else{p=a0
q=p
m=!0}r=p.length
p=r}f=p===2
p=f}else p=!1
if(p){if(m)p=q
else{p=a0
q=p
m=!0}if(0>=p.length)return A.c(p,0)
o=p[0]
e=o
p=m?q:a0
if(1>=p.length)return A.c(p,1)
j=p[1]
d=j
p=c.fq(a,c.aF(e),c.aF(d))
break A}p=b
break A}return p},
fq(a,b,c){var t,s
if(this.b){t=!0
if(Math.abs(b)<1e10)if(Math.abs(c)<1e10)t=a==="lcm"&&Math.min(b,c)<0}else t=!1
if(t)throw A.d(B.e)
s=A.V(B.b.dr(b,c))
if(a==="gcd"){t=A.aE(s.j(0),this.a)
return new A.p(t,A.G(t.a.j(0)+"E"+t.b),0)}t=s.K(0,$.S())
if(t===0)throw A.d(B.e)
t=A.V(b).U(0,s).q(0,A.V(c))
t=A.aE((t.a?t.m(0):t).j(0),this.a)
return new A.p(t,A.G(t.a.j(0)+"E"+t.b),0)},
ei(a,b){if(a>=1e10||b<0||a<b)throw A.d(B.e)},
bL(a,b){var t=u.dG
return A.P(b,new A.iK(a),t).J(0,$.ao(),new A.iL(),t)},
dH(a,b,c){var t,s,r,q=this
q.ei(a,b)
t=c?Math.min(b,a-b):b
if(t>69)throw A.d(B.a1)
s=q.bL(a,t)
if(s.K(0,$.oF())>=0)throw A.d(B.a1)
r=A.aE((c?s.U(0,q.bL(t,t)):s).j(0),q.a)
return new A.p(r,A.G(r.a.j(0)+"E"+r.b),0)},
fj(a,b,c){var t,s,r,q,p,o,n,m,l,k=this
k.ei(a,b)
t=a-b
s=Math.min(b,t)
if(s>1024)throw A.d(B.M)
r=k.a
q=r+20
p=A.aE("1",q)
o=c.S(r)
o=new A.f(o.a,o.b,q)
n=o.M(o.gG()-q+1)
o=n.a
m=p.p(0,new A.f(o.m(0),n.b,n.c))
if(o.a||m.a.a)throw A.d(B.e)
o=new A.iJ(p)
l=A.aE(k.bL(a,s).U(0,k.bL(s,s)).j(0),q).q(0,o.$2(n,b)).q(0,o.$2(m,t))
if(l.gG()<-99)return B.au
t=new A.f(l.a,l.b,r)
r=t.M(t.gG()-r+1)
return new A.p(r,A.G(r.a.j(0)+"E"+r.b),0)}}
A.iK.prototype={
$1(a){return A.V(this.a-A.D(a))},
$S:87}
A.iL.prototype={
$2(a,b){var t=u.dG
return t.a(a).q(0,t.a(b))},
$S:88}
A.iJ.prototype={
$2(a,b){var t,s
if(b===0)return this.a
t=this.$2(a,B.b.C(b,2))
s=t.q(0,t)
return(b&1)===0?s:s.q(0,a)},
$S:134}
A.iM.prototype={
ht(a){var t,s,r,q,p,o,n,m
u.g.a(a)
t=A.o(a)
s=t.h("a3<1,a>")
t=A.x(new A.a3(new A.K(a,t.h("k(1)").a(new A.iV()),t.h("K<1>")),t.h("a(1)").a(new A.iW()),s),s.h("e.E"))
t.$flags=1
r=t
if(r.length===0)return 7
q=J.J(B.a.gB(r))
p=new A.iU()
if(B.a.J(r,0,p,u.i)===0){t=A.o(r)
return new A.bf(r,t.h("k(1)").a(new A.iX(q)),t.h("bf<1>")).X(0,new A.iY(q))?3:null}o=new A.iZ(p)
n=o.$1(new A.O(r,A.o(r).h("O<1>")))
if(n===1)return null
if(n>1)return 3
m=o.$1(r)
A:{if(0===m){t=7
break A}if(1===m){t=null
break A}t=3
break A}return t},
$3$guess$preferPositive(a,b,c){var t,s,r,q,p,o,n,m,l,k
u.g.a(a)
A.fz(b)
A.o4(c)
t=J.n9(a,new A.jc())
t=A.x(t,t.$ti.h("e.E"))
s=A.o(t).h("O<1>")
s=new A.O(t,s).cf(0,s.h("k(r.E)").a(new A.jd()))
r=A.x(s,s.$ti.h("e.E"))
t=r.length
if(t<2)return 0/0
if(t===2&&B.a.eu(r,new A.je())){q=B.a.gB(r).a
p=B.a.gA(r).a
if(J.J(q)===J.J(p))return 0/0
return-100*A.aS(q,p)/q}t=u.i
o=B.a.J(r,0,new A.jf(),t)
s=A.i([],u.n)
if(o===0)s.push(0)
n=this.dT(r)
m=A.o(n)
B.a.O(s,new A.l(n,m.h("a(1)").a(new A.j3()),m.h("l<1,a>")))
m=A.o(r).h("O<1>")
n=A.x(new A.O(r,m),m.h("r.E"))
n=this.dT(n)
m=A.o(n)
B.a.O(s,new A.l(n,m.h("a(1)").a(new A.j4()),m.h("l<1,a>")))
m=u.v
l=new A.K(s,u.db.a(new A.j5()),m)
if(c){k=A.eV(new A.K(l,m.h("k(e.E)").a(new A.j6()),m.h("K<e.E>")),t)
if(k!=null)return k}t=l.J(0,null,new A.j7(b==null?0:b),u.I)
return t==null?0/0:t},
$1(a){return this.$3$guess$preferPositive(a,null,!1)},
$2$guess(a,b){return this.$3$guess$preferPositive(a,b,!1)},
dT(a){var t
u.g.a(a)
t=new A.iP(a).$3(0,0,0)
t=A.x(t,A.v(t).h("e.E"))
t.$flags=1
return new A.eg(t).bz(new A.iR(a))}}
A.iV.prototype={
$1(a){return u.q.a(a).a!==0},
$S:10}
A.iW.prototype={
$1(a){u.q.a(a)
return A.aB(a.a,a.b)},
$S:37}
A.iU.prototype={
$2(a,b){return A.aS(A.t(a),A.t(b))},
$S:8}
A.iX.prototype={
$1(a){return J.J(A.t(a))===this.a},
$S:1}
A.iY.prototype={
$1(a){return J.J(A.t(a))===this.a},
$S:1}
A.iZ.prototype={
$1(a){return J.n5(u.bM.a(a),new A.co(0,0,0),new A.j_(this.a),u.fI).a},
$S:92}
A.j_.prototype={
$2(a,b){var t,s,r
u.fI.a(a)
t=this.a.$2(a.c,A.t(b))
if(t===0)return new A.co(a.a,a.b,t)
s=J.eB(t)
r=s.gaq(t)
s=s.gaq(t)
r=a.b*r<0?1:0
return new A.co(a.a+r,s,t)},
$S:93}
A.jc.prototype={
$1(a){return u.q.a(a).a===0},
$S:10}
A.jd.prototype={
$1(a){return u.q.a(a).a===0},
$S:10}
A.je.prototype={
$1(a){return u.q.a(a).b===1},
$S:10}
A.jf.prototype={
$2(a,b){A.t(a)
u.q.a(b)
return A.aS(a,A.aB(b.a,b.b))},
$S:38}
A.j3.prototype={
$1(a){return(1/A.t(a)-1)*100},
$S:0}
A.j4.prototype={
$1(a){return(A.t(a)-1)*100},
$S:0}
A.j5.prototype={
$1(a){A.t(a)
return isFinite(a)&&a>-100},
$S:1}
A.j6.prototype={
$1(a){return A.t(a)>0},
$S:1}
A.j7.prototype={
$2(a,b){var t
A.fz(a)
A.t(b)
if(a!=null){t=this.a
t=Math.abs(b-t)<Math.abs(a-t)}else t=!0
return t?b:a},
$S:39}
A.iP.prototype={
f_(a,b,c){var t=this
return function(){var s=a,r=b,q=c
var p=0,o=2,n=[],m,l,k
return function $async$$3(d,e,f){if(e===1){n.push(f)
p=o}for(;;)switch(p){case 0:l=t.a
k=l.length
p=s===k?3:4
break
case 3:p=5
return d.b=new A.bm(-q,r),1
case 5:p=1
break
case 4:if(!(s<k)){A.c(l,s)
p=1
break}m=l[s]
l=m.a
p=l!==q?6:7
break
case 6:p=8
return d.b=new A.bm(l-q,r),1
case 8:case 7:p=9
return d.ej(t.$3(s+1,r+m.b,l))
case 9:case 1:return 0
case 2:return d.c=n.at(-1),3}}}},
$3(a,b,c){return new A.cp(this.f_(a,b,c),u.D)},
$S:40}
A.iR.prototype={
$1(a){var t=this.a,s=new A.O(t,A.o(t).h("O<1>")).J(0,new A.b7(0,0),new A.iT(A.t(a)),u.G)
t=s.b
return Math.abs(t)<=s.a*1e-14?0:t},
$S:0}
A.iT.prototype={
$2(a,b){var t,s,r,q
u.G.a(a)
u.q.a(b)
t=this.a
s=b.b
r=Math.pow(t,s)
q=b.a*A.mo(t,s)
return new A.b7(a.a*r+Math.abs(q),a.b*r+q)},
$S:97}
A.eg.prototype={
fN(a){var t=B.a.J(this.a,new A.b7(0,0),new A.ln(A.t(a)),u.G),s=t.b
return Math.abs(s)<=t.a*1e-14?0:s},
bz(a){var t,s,r,q,p
u.gT.a(a)
t=this.a
if(t.length<2)return B.D
s=t[1]
t=A.aR(t,1,null,A.o(t).c)
r=t.$ti
q=r.h("l<r.E,+coefficient,power(a,b)>")
t=A.x(new A.l(t,r.h("+coefficient,power(a,b)(r.E)").a(new A.lq(s.b)),q),q.h("r.E"))
t.$flags=1
s=A.i([0],u.n)
B.a.O(s,new A.eg(t).de())
s.push(1)
p=a==null?this.gfM():a
t=u.w
t=A.x(new A.l(s,u.e.a(p),t),t.h("r.E"))
t.$flags=1
r=u.cL
q=r.h("K<e.E>")
t=A.x(new A.K(new A.b6(A.P(s.length-1,new A.lt(this,t,s,p),u.I),r),r.h("k(e.E)").a(new A.lr()),q),q.h("e.E"))
t.$flags=1
return t},
de(){return this.bz(null)},
cz(a,b,c,d,e){var t,s,r
u.e.a(a)
t=(b+c)/2
if(t===b||t===c)return t
if(e===0)return 0/0
s=a.$1(t)
if(s===0)return t
r=e-1
return J.J(s)===d?this.cz(a,t,c,d,r):this.cz(a,b,t,d,r)}}
A.ln.prototype={
$2(a,b){var t
u.G.a(a)
u.L.a(b)
t=b.a*Math.pow(this.a,b.b)
return new A.b7(a.a+Math.abs(t),a.b+t)},
$S:41}
A.lq.prototype={
$1(a){var t
u.L.a(a)
t=a.b
return new A.bm(a.a*t,t-this.a)},
$S:42}
A.lt.prototype={
$1(a){var t,s,r,q,p,o,n=this
A.D(a)
t=n.b
s=t.length
if(!(a>=0&&a<s))return A.c(t,a)
r=t[a]
q=a+1
if(!(q<s))return A.c(t,q)
p=t[q]
if(r===0){t=n.c
if(!(a<t.length))return A.c(t,a)
return t[a]}if(p===0||J.J(r)===J.J(p))return null
t=n.c
s=t.length
if(!(a<s))return A.c(t,a)
o=t[a]
if(!(q<s))return A.c(t,q)
return n.a.cz(n.d,o,t[q],J.J(r),400)},
$S:43}
A.lr.prototype={
$1(a){A.t(a)
return a>0&&a<1},
$S:1}
A.iN.prototype={
$2$guess(a,b){var t,s,r,q,p,o
u.bn.a(a)
A.fz(b)
t=J.n9(a,new A.j0())
t=A.x(t,t.$ti.h("e.E"))
s=A.o(t).h("O<1>")
s=new A.O(t,s).cf(0,s.h("k(r.E)").a(new A.j1()))
r=A.x(s,s.$ti.h("e.E"))
if(r.length<2)return 0/0
q=B.a.J(r,0,new A.j2(),u.i)
t=A.i([],u.n)
if(q===0)t.push(0)
s=this.dQ(r)
p=A.o(s)
B.a.O(t,new A.l(s,p.h("a(1)").a(new A.j8()),p.h("l<1,a>")))
p=A.o(r).h("O<1>")
s=A.x(new A.O(r,p),p.h("r.E"))
s=this.dQ(s)
p=A.o(s)
B.a.O(t,new A.l(s,p.h("a(1)").a(new A.j9()),p.h("l<1,a>")))
p=u.db.a(new A.ja())
o=b==null?0:b
t=new A.K(t,p,u.v).J(0,null,new A.jb(o),u.I)
return t==null?0/0:t},
$1(a){return this.$2$guess(a,null)},
dQ(a){var t
u.bn.a(a)
t=new A.iO(a).$3(0,0,0)
t=A.x(t,A.v(t).h("e.E"))
t.$flags=1
return new A.ef(t).bz(new A.iQ(a))}}
A.j0.prototype={
$1(a){return u.d.a(a).a===0},
$S:19}
A.j1.prototype={
$1(a){return u.d.a(a).a===0},
$S:19}
A.j2.prototype={
$2(a,b){A.t(a)
u.d.a(b)
return A.bG(a,A.bl(b.a,b.b))},
$S:44}
A.j8.prototype={
$1(a){return(1/A.t(a)-1)*100},
$S:0}
A.j9.prototype={
$1(a){return(A.t(a)-1)*100},
$S:0}
A.ja.prototype={
$1(a){A.t(a)
return isFinite(a)&&a>-100},
$S:1}
A.jb.prototype={
$2(a,b){var t
A.fz(a)
A.t(b)
if(a!=null){t=this.a
t=Math.abs(b-t)<Math.abs(a-t)}else t=!0
return t?b:a},
$S:39}
A.iO.prototype={
eZ(a,b,c){var t=this
return function(){var s=a,r=b,q=c
var p=0,o=2,n=[],m,l,k
return function $async$$3(d,e,f){if(e===1){n.push(f)
p=o}for(;;)switch(p){case 0:l=t.a
k=l.length
p=s===k?3:4
break
case 3:p=5
return d.b=new A.bm(-q,r),1
case 5:p=1
break
case 4:if(!(s<k)){A.c(l,s)
p=1
break}m=l[s]
l=m.a
p=l!==q?6:7
break
case 6:p=8
return d.b=new A.bm(l-q,r),1
case 8:case 7:p=9
return d.ej(t.$3(s+1,r+m.b,l))
case 9:case 1:return 0
case 2:return d.c=n.at(-1),3}}}},
$3(a,b,c){return new A.cp(this.eZ(a,b,c),u.D)},
$S:40}
A.iQ.prototype={
$1(a){var t=this.a,s=new A.O(t,A.o(t).h("O<1>")).J(0,new A.b7(0,0),new A.iS(A.t(a)),u.G)
t=s.b
return Math.abs(t)<=s.a*1e-14?0:t},
$S:0}
A.iS.prototype={
$2(a,b){var t,s,r,q
u.G.a(a)
u.d.a(b)
t=this.a
s=b.b
r=Math.pow(t,s)
q=b.a*A.mn(t,s)
return new A.b7(a.a*r+Math.abs(q),a.b*r+q)},
$S:103}
A.ef.prototype={
ho(a){var t=B.a.J(this.a,new A.b7(0,0),new A.lm(A.t(a)),u.G),s=t.b
return Math.abs(s)<=t.a*1e-14?0:s},
bz(a){var t,s,r,q,p
u.gT.a(a)
t=this.a
if(t.length<2)return B.D
s=t[1]
t=A.aR(t,1,null,A.o(t).c)
r=t.$ti
q=r.h("l<r.E,+coefficient,power(a,b)>")
t=A.x(new A.l(t,r.h("+coefficient,power(a,b)(r.E)").a(new A.lo(s.b)),q),q.h("r.E"))
t.$flags=1
s=A.i([0],u.n)
B.a.O(s,new A.ef(t).de())
s.push(1)
p=a==null?this.ghn():a
t=u.w
t=A.x(new A.l(s,u.e.a(p),t),t.h("r.E"))
t.$flags=1
r=u.cL
q=r.h("K<e.E>")
t=A.x(new A.K(new A.b6(A.P(s.length-1,new A.ls(this,t,s,p),u.I),r),r.h("k(e.E)").a(new A.lp()),q),q.h("e.E"))
t.$flags=1
return t},
de(){return this.bz(null)},
cj(a,b,c,d,e){var t,s,r
u.e.a(a)
t=(b+c)/2
if(t===b||t===c)return t
if(e===0)return 0/0
s=a.$1(t)
if(s===0)return t
r=e-1
return J.J(s)===d?this.cj(a,t,c,d,r):this.cj(a,b,t,d,r)}}
A.lm.prototype={
$2(a,b){var t
u.G.a(a)
u.L.a(b)
t=b.a*Math.pow(this.a,b.b)
return new A.b7(a.a+Math.abs(t),a.b+t)},
$S:41}
A.lo.prototype={
$1(a){var t
u.L.a(a)
t=a.b
return new A.bm(a.a*t,t-this.a)},
$S:42}
A.ls.prototype={
$1(a){var t,s,r,q,p,o,n=this
A.D(a)
t=n.b
s=t.length
if(!(a>=0&&a<s))return A.c(t,a)
r=t[a]
q=a+1
if(!(q<s))return A.c(t,q)
p=t[q]
if(r===0){t=n.c
if(!(a<t.length))return A.c(t,a)
return t[a]}if(p===0||J.J(r)===J.J(p))return null
t=n.c
s=t.length
if(!(a<s))return A.c(t,a)
o=t[a]
if(!(q<s))return A.c(t,q)
return n.a.cj(n.d,o,t[q],J.J(r),400)},
$S:43}
A.lp.prototype={
$1(a){A.t(a)
return a>0&&a<1},
$S:1}
A.m.prototype={
hy(a){var t,s=this
A:{if(B.cu===a&&s.c.length!==0){t=s.c
break A}if(B.cv===a&&s.d.length!==0){t=s.d
break A}t=s.b
if(t.length===0)t=s.a
break A}return t}}
A.jk.prototype={
$1(a){var t,s,r,q
u.h.a(a)
t=this.a
if(!B.dk.v(0,t)){s=a.d
s=s==="gcd("||s==="lcm("}else s=!1
if(s)return new A.m(a.a,a.b,a.c,"")
if(!A.af(t).v(0,B.am)&&a.a==="Ans")return B.dN
s=a.a
if(s==="="&&!A.af(t).v(0,B.I))return B.ei
r=a.c
A:{q="Rnd("
if("det("===r&&!A.af(t).v(0,B.ai)){q="median("
break A}if("dot("===r&&!A.af(t).v(0,B.a6)){q="sample("
break A}if("system("===r&&!A.af(t).v(0,B.I))break A
if("i"===r&&!A.af(t).v(0,B.O)){q="abs("
break A}if("arg("===r&&!A.af(t).v(0,B.O)){q="max("
break A}if("polar("===r&&!A.af(t).v(0,B.O)){q="min("
break A}if("solve"===r&&!t.geB())break A
if("limit("===r){q="log("
break A}q=r
break A}if(!A.af(t).v(0,B.a5))t=s==="0"||s==="."
else t=!1
if(t){t=s==="0"?"floor(":"ceil("
return new A.m(s,a.b,t,"")}return q===r?a:new A.m(s,a.b,q,a.d)},
$S:20}
A.jl.prototype={
$1(a){u.h.a(a)
return a.a==="ENG"?B.e_:a},
$S:20}
A.cO.prototype={
bJ(a){var t,s
u.V.a(a)
t=A.o(a)
s=t.h("l<1,f>")
t=A.x(new A.l(a,t.h("f(1)").a(new A.jr(this)),s),s.h("r.E"))
t.$flags=1
return t},
b4(a){var t,s,r
u.a2.a(a)
t=a.length
if(t===1)return B.a.gcb(a)
A:{if(4===t){s=2
break A}if(9===t){s=3
break A}if(16===t&&this.c>=4){s=4
break A}s=A.C(B.l)}if(s===2){if(0>=t)return A.c(a,0)
s=a[0]
if(3>=t)return A.c(a,3)
s=s.q(0,a[3])
t=a.length
if(1>=t)return A.c(a,1)
r=a[1]
if(2>=t)return A.c(a,2)
r=r.q(0,a[2])
return s.p(0,new A.f(r.a.m(0),r.b,r.c))}return A.P(s,new A.jo(this,a,s),u.a).aj(0,new A.jn())},
f9(a){var t,s,r=this,q=r.bJ(u.V.a(a)),p=q.length
A:{if(6===p){t=2
break A}if(12===p){t=3
break A}if(20===p&&r.c>=4){t=4
break A}t=A.C(B.l)}s=new A.jz(t,q)
return A.P(t,new A.jy(r,s,r.b4(s.$1(-1))),u.R).W(0,",\\quad ")},
dM(a){var t,s,r
u.a.a(a)
t=this.b
s=new A.f(a.a,a.b,t)
s=s.M(s.gG()-t+1)
r=new A.p(s,A.G(s.a.j(0)+"E"+s.b),0).ai()
t=r.S(t).eA()
return t==null?this.a.d5(r):t},
hB(a){var t=this.bJ(u.V.a(a))
if(t.length!==6)throw A.d(B.l)
return this.dV(A.nv(3,new A.jt(t),u.a),3)},
bY(a,b,c){var t=A.dF(a,b,this.bJ(u.V.a(c))),s=this.c
if(t.a>s||t.b>s)A.C(B.af)
return t},
eH(a){return a.bi(new A.jx(this))},
dg(a){var t,s,r=a.a
if(r!==a.b)throw A.d(B.af)
t=this.b4(a.c)
s=t.a.K(0,$.S())
if(s===0)throw A.d(B.e)
return A.dF(r,r,A.P(r*r,new A.ju(this,r,t,a),u.a))},
dV(a,b){u.a2.a(a)
return"\\begin{bmatrix}"+A.P(B.b.U(a.length,b),new A.js(this,a,b),u.R).W(0,"\\\\")+"\\end{bmatrix}"}}
A.jr.prototype={
$1(a){var t=this.a.b,s=u.Y.a(a).S(t)
t=4*t+4
s=new A.f(s.a,s.b,t)
return s.M(s.gG()-t+1)},
$S:28}
A.jo.prototype={
$1(a){var t,s,r,q,p,o
A.D(a)
t=this.b
s=A.bv(t,0,u.a)
r=A.v(s)
q=r.h("a3<e.E,f>")
p=A.x(new A.a3(new A.K(s,r.h("k(e.E)").a(new A.jp(this.c,a)),r.h("K<e.E>")),r.h("f(e.E)").a(new A.jq()),q),q.h("e.E"))
if(!(a>=0&&a<t.length))return A.c(t,a)
o=t[a].q(0,this.a.b4(p))
return(a&1)===0?o:new A.f(o.a.m(0),o.b,o.c)},
$S:4}
A.jp.prototype={
$1(a){var t=u.u.a(a).a,s=this.a
return t>=s&&B.b.k(t,s)!==this.b},
$S:45}
A.jq.prototype={
$1(a){return u.u.a(a).b},
$S:21}
A.jn.prototype={
$2(a,b){var t=u.a
return t.a(a).p(0,t.a(b))},
$S:13}
A.jz.prototype={
$1(a){var t,s,r,q,p,o=this.a,n=o*o,m=J.cL(n,u.a)
for(t=this.b,s=o+1,r=0;r<n;++r){q=B.b.U(r,o)
p=B.b.k(r,o)
if(p===a)p=o
p=q*s+p
if(!(p<t.length))return A.c(t,p)
m[r]=t[p]}return m},
$S:108}
A.jy.prototype={
$1(a){var t,s
A.D(a)
t=this.a
s=t.b4(this.b.$1(a)).I(0,this.c)
if(!(a>=0&&a<4))return A.c("xyzt",a)
return"xyzt"[a]+"="+t.dM(s)},
$S:14}
A.jt.prototype={
$1(a){var t,s,r,q=(a+1)%3,p=(a+2)%3,o=this.a,n=o.length
if(!(q<n))return A.c(o,q)
t=o[q]
s=3+p
if(!(s<n))return A.c(o,s)
s=t.q(0,o[s])
t=o.length
if(!(p<t))return A.c(o,p)
n=o[p]
r=3+q
if(!(r<t))return A.c(o,r)
r=n.q(0,o[r])
return s.p(0,new A.f(r.a.m(0),r.b,r.c))},
$S:4}
A.jx.prototype={
$1(a){var t,s,r
u.a.a(a)
t=this.a.b
s=new A.f(a.a,a.b,t)
r=s.M(s.gG()-t+1)
return new A.p(r,A.G(r.a.j(0)+"E"+r.b),0).ai().S(t)},
$S:5}
A.ju.prototype={
$1(a){var t,s,r,q,p,o,n,m,l=this
A.D(a)
t=l.b
if(t===1)return l.c.bm(-1)
s=B.b.U(a,t)
r=B.b.k(a,t)
q=A.bv(l.d.c,0,u.a)
p=A.v(q)
o=p.h("a3<e.E,f>")
n=A.x(new A.a3(new A.K(q,p.h("k(e.E)").a(new A.jv(t,r,s)),p.h("K<e.E>")),p.h("f(e.E)").a(new A.jw()),o),o.h("e.E"))
m=l.a.b4(n)
t=(s+r&1)===0?m:new A.f(m.a.m(0),m.b,m.c)
return t.I(0,l.c)},
$S:4}
A.jv.prototype={
$1(a){var t=u.u.a(a).a,s=this.a
return B.b.U(t,s)!==this.b&&B.b.k(t,s)!==this.c},
$S:45}
A.jw.prototype={
$1(a){return u.u.a(a).b},
$S:21}
A.js.prototype={
$1(a){var t=this.b,s=this.c
s=A.aR(t,A.D(a)*s,null,A.o(t).c).i5(0,s)
t=s.$ti
return new A.l(s,t.h("j(r.E)").a(this.a.gfp()),t.h("l<r.E,j>")).W(0,"&")},
$S:14}
A.f_.prototype={
cL(a){var t=this.a,s=new A.cK(t.e,t.b).aF(a)
if(s<1||s>t.f)throw A.d(B.af)
return s},
an(a){var t=this.fT(u.b.a(a))
if(!(t instanceof A.a7))return t
return this.b.eH(t).bi(new A.jL(this))},
fT(b0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9=null
if(!b0.gdn())return new A.aG(a8.a.b5(b0,a9).ai())
t=b0.a
s=$.oG().i(0,t)
if(s!=null){if(b0.b.length!==0)throw A.d(B.l)
r=a8.c.i(0,s)
if(r==null)r=A.C(B.f_)
return r.bi(new A.jE(a8))}q=b0.b
p=A.o(q)
o=p.h("l<1,b5>")
n=A.x(new A.l(q,p.h("b5(1)").a(a8.ghJ()),o),o.h("r.E"))
if(B.a.eu(n,new A.jF())){q=A.o(n).h("dl<1,aG>")
p=q.h("l<L.E,p>")
m=A.x(new A.l(new A.dl(n,q),q.h("p(L.E)").a(new A.jG()),p),p.h("r.E"))
return a8.hg(t,m)}A:{l="group"===t
k=a9
j=a9
i=a9
h=a9
g=!1
q=!1
if(l){j=n.length
p=j
k=p===1
p=k
i=n
if(p){if(0>=i.length)return A.c(i,0)
h=i[0]
q=h
q=q instanceof A.a7
g=!0}}if(q){if(g)q=h
else{q=l?i:n
if(0>=q.length)return A.c(q,0)
h=q[0]
q=h}u.o.a(q)
break A}q=!1
if("neg"===t){f=!0
if(l){p=k
e=l
d=e}else{j=n.length
p=j
k=p===1
p=k
e=f
i=n
l=!0
d=!0}if(p){if(g){q=h
f=e}else{if(e){q=i
f=e}else{q=n
i=q}if(0>=q.length)return A.c(q,0)
h=q[0]
q=h
g=!0}q=q instanceof A.a7}else f=e}else{f=l
d=f}if(q){if(g)q=h
else{q=f?i:n
if(0>=q.length)return A.c(q,0)
h=q[0]
q=h}q=u.o.a(q).bi(new A.jH())
break A}q=!1
if("det"===t){e=!0
if(l)p=k
else{if(d)p=j
else{if(f)p=i
else{p=n
f=e
i=p}j=p.length
p=j
d=!0}k=p===1
p=k
l=!0}if(p){if(g)q=h
else{if(f)q=i
else{q=n
f=e
i=q}if(0>=q.length)return A.c(q,0)
h=q[0]
q=h
g=!0}q=q instanceof A.a7}}if(q){if(g)q=h
else{q=f?i:n
if(0>=q.length)return A.c(q,0)
h=q[0]
q=h}u.o.a(q)
p=a8.b
if(q.a!==q.b)A.C(B.af)
q=p.b4(q.c)
p=p.b
q=new A.f(q.a,q.b,p)
p=q.M(q.gG()-p+1)
p=new A.aG(new A.p(p,A.G(p.a.j(0)+"E"+p.b),0).ai())
q=p
break A}q=!1
if("abs"===t){e=!0
if(l)p=k
else{if(d)p=j
else{if(f)p=i
else{p=n
f=e
i=p}j=p.length
p=j
d=!0}k=p===1
p=k
l=!0}if(p){if(g)q=h
else{if(f)q=i
else{q=n
f=e
i=q}if(0>=q.length)return A.c(q,0)
h=q[0]
q=h
g=!0}q=q instanceof A.a7}}if(q){if(g)q=h
else{q=f?i:n
if(0>=q.length)return A.c(q,0)
h=q[0]
q=h}q=u.o.a(q).bi(new A.jI())
break A}q=!1
if("transpose"===t){e=!0
if(l)p=k
else{if(d)p=j
else{if(f)p=i
else{p=n
f=e
i=p}j=p.length
p=j
d=!0}k=p===1
p=k
l=!0}if(p){if(g)q=h
else{if(f)q=i
else{q=n
f=e
i=q}if(0>=q.length)return A.c(q,0)
h=q[0]
q=h
g=!0}q=q instanceof A.a7}}if(q){if(g)q=h
else{q=f?i:n
if(0>=q.length)return A.c(q,0)
h=q[0]
q=h}q=u.o.a(q).eT()
break A}q=!1
if("inverse"===t){e=!0
if(l)p=k
else{if(d)p=j
else{if(f)p=i
else{p=n
f=e
i=p}j=p.length
p=j
d=!0}k=p===1
p=k}if(p){if(g)q=h
else{if(f)q=i
else{q=n
f=e
i=q}if(0>=q.length)return A.c(q,0)
h=q[0]
q=h
g=!0}q=q instanceof A.a7}}if(q){if(g)q=h
else{q=f?i:n
if(0>=q.length)return A.c(q,0)
h=q[0]
q=h}q=a8.b.dg(u.o.a(q))
break A}if("+"!==t)c="-"===t
else c=!0
b=a9
a=a9
a0=!1
a1=a9
q=!1
if(c){e=!0
a2=!0
if(d)p=j
else{if(f)p=i
else{p=n
f=e
i=p}j=p.length
p=j
d=!0}b=p===2
p=b
if(p){if(g)p=h
else{if(f)p=i
else{p=n
f=e
i=p}if(0>=p.length)return A.c(p,0)
h=p[0]
p=h
g=a2}a0=p instanceof A.a7
if(a0){if(g)p=h
else{if(f)p=i
else{p=n
f=e
i=p}if(0>=p.length)return A.c(p,0)
h=p[0]
p=h
g=a2}u.o.a(p)
if(f)q=i
else{q=n
f=e
i=q}if(1>=q.length)return A.c(q,1)
a=q[1]
q=a
q=q instanceof A.a7
a1=p}}}if(q){if(a0)q=a
else{q=f?i:n
if(1>=q.length)return A.c(q,1)
a=q[1]
q=a}q=a1.hx(u.o.a(q),t==="-")
break A}a3="*"===t
q=a3
a4=!q
a5=a9
q=!0
if(a4){a5="implicit"===t
p=a5
if(!p)q="multiply"===t}a1=a9
p=!1
if(q){e=!0
a2=!0
if(c)q=b
else{if(d)q=j
else{if(f)q=i
else{q=n
f=e
i=q}j=q.length
q=j
d=!0}b=q===2
q=b
c=!0}if(q){if(g)q=h
else{if(f)q=i
else{q=n
f=e
i=q}if(0>=q.length)return A.c(q,0)
h=q[0]
q=h
g=a2}if(q instanceof A.a7){if(g)q=h
else{if(f)q=i
else{q=n
f=e
i=q}if(0>=q.length)return A.c(q,0)
h=q[0]
q=h
g=a2}u.o.a(q)
if(a0)p=a
else{if(f)p=i
else{p=n
f=e
i=p}if(1>=p.length)return A.c(p,1)
a=p[1]
p=a
a0=!0}p=p instanceof A.a7
a1=q
q=p}else q=p}else q=p}else q=p
if(q){if(a0)q=a
else{q=f?i:n
if(1>=q.length)return A.c(q,1)
a=q[1]
q=a}q=a1.aI(u.o.a(q))
break A}q=!a3
if(q)if(a4)p=a5
else{a5="implicit"===t
p=a5
a4=!0}else p=!0
a6=a9
o=!1
if(p){e=!0
a2=!0
if(c)p=b
else{if(d)p=j
else{if(f)p=i
else{p=n
f=e
i=p}j=p.length
p=j
d=!0}b=p===2
p=b
c=!0}if(p){if(g)p=h
else{if(f)p=i
else{p=n
f=e
i=p}if(0>=p.length)return A.c(p,0)
h=p[0]
p=h
g=a2}if(p instanceof A.aG){if(g)p=h
else{if(f)p=i
else{p=n
f=e
i=p}if(0>=p.length)return A.c(p,0)
h=p[0]
p=h
g=a2}u.c.a(p)
if(a0)o=a
else{if(f)o=i
else{o=n
f=e
i=o}if(1>=o.length)return A.c(o,1)
a=o[1]
o=a
a0=!0}o=o instanceof A.a7
a6=p
p=o}else p=o}else p=o}else p=o
if(p){if(a0)q=a
else{q=f?i:n
if(1>=q.length)return A.c(q,1)
a=q[1]
q=a}q=a8.cH(u.o.a(q),a6.a)
break A}if(q)if(a4)q=a5
else{a5="implicit"===t
q=a5}else q=!0
a7=a9
p=!1
if(q){e=!0
a2=!0
if(c)q=b
else{if(d)q=j
else{if(f)q=i
else{q=n
f=e
i=q}j=q.length
q=j
d=!0}b=q===2
q=b
c=!0}if(q){if(g)q=h
else{if(f)q=i
else{q=n
f=e
i=q}if(0>=q.length)return A.c(q,0)
h=q[0]
q=h
g=a2}if(q instanceof A.a7){if(g)q=h
else{if(f)q=i
else{q=n
f=e
i=q}if(0>=q.length)return A.c(q,0)
h=q[0]
q=h
g=a2}u.o.a(q)
if(a0)p=a
else{if(f)p=i
else{p=n
f=e
i=p}if(1>=p.length)return A.c(p,1)
a=p[1]
p=a
a0=!0}p=p instanceof A.aG
a7=q
q=p}else q=p}else q=p}else q=p
if(q){if(a0)q=a
else{q=f?i:n
if(1>=q.length)return A.c(q,1)
a=q[1]
q=a}q=a8.cH(a7,u.c.a(q).a)
break A}a7=a9
q=!1
if("/"===t){e=!0
a2=!0
if(c)p=b
else{if(d)p=j
else{if(f)p=i
else{p=n
f=e
i=p}j=p.length
p=j
d=!0}b=p===2
p=b
c=!0}if(p){if(g)p=h
else{if(f)p=i
else{p=n
f=e
i=p}if(0>=p.length)return A.c(p,0)
h=p[0]
p=h
g=a2}if(p instanceof A.a7){if(g)p=h
else{if(f)p=i
else{p=n
f=e
i=p}if(0>=p.length)return A.c(p,0)
h=p[0]
p=h
g=a2}u.o.a(p)
if(a0)q=a
else{if(f)q=i
else{q=n
f=e
i=q}if(1>=q.length)return A.c(q,1)
a=q[1]
q=a
a0=!0}q=q instanceof A.aG
a7=p}}}if(q){if(a0)q=a
else{q=f?i:n
if(1>=q.length)return A.c(q,1)
a=q[1]
q=a}q=a8.cH(a7,B.fO.I(0,u.c.a(q).a))
break A}a7=a9
q=!1
if("^"===t){e=!0
if(c)p=b
else{if(d)p=j
else{if(f)p=i
else{p=n
f=e
i=p}j=p.length
p=j}b=p===2
p=b}if(p){if(g)p=h
else{if(f)p=i
else{p=n
f=e
i=p}if(0>=p.length)return A.c(p,0)
h=p[0]
p=h
g=!0}if(p instanceof A.a7){if(g)p=h
else{if(f)p=i
else{p=n
f=e
i=p}if(0>=p.length)return A.c(p,0)
h=p[0]
p=h}u.o.a(p)
if(a0)q=a
else{if(f)q=i
else{q=n
f=e
i=q}if(1>=q.length)return A.c(q,1)
a=q[1]
q=a
a0=!0}q=q instanceof A.aG
a7=p}}}if(q){if(a0)q=a
else{q=f?i:n
if(1>=q.length)return A.c(q,1)
a=q[1]
q=a}p=a8.a
q=a8.fZ(a7,new A.cK(p.e,p.b).aF(u.c.a(q).a))
break A}q=A.C(B.ag)}return q},
hg(a,b){var t,s,r,q,p,o,n,m,l,k=this
u.V.a(b)
if(a==="matrix"){if(b.length<3)throw A.d(B.af)
t=k.cL(B.a.gB(b))
if(1>=b.length)return A.c(b,1)
return k.b.bY(t,k.cL(b[1]),B.a.dA(b,2))}if(a==="identity"&&b.length===1){s=k.cL(B.a.gcb(b))
r=s*s
q=J.cL(r,u.Y)
for(t=s+1,p=0;p<r;++p)q[p]=new A.p(null,B.b.k(p,t)===0?1:0,0)
return k.b.bY(s,s,q)}if(B.hr.v(0,a)){o=b.length
if(a==="multiply")o=o/2|0
s=B.c.N(Math.sqrt(o))
t=k.b
n=t.bY(s,s,B.a.ce(b,0,o))
A:{if("transpose"===a){t=n.eT()
break A}if("inverse"===a){t=t.dg(n)
break A}t=n.aI(t.bY(s,s,B.a.dA(b,o)))
break A}return t}t=A.o(b)
m=t.h("l<1,aa>")
l=A.x(new A.l(b,t.h("aa(1)").a(new A.jJ(k)),m),m.h("r.E"))
return new A.aG(k.a.b5(A.aF(a,l),null).ai())},
cH(a,b){var t=this.a.e,s=b.S(t)
t=4*t+4
s=new A.f(s.a,s.b,t)
return a.bi(new A.jK(s.M(s.gG()-t+1)))},
fZ(a,b){var t
A:{if(-1===b){t=this.b.dg(a)
break A}if(2===b){t=a.aI(a)
break A}if(3===b){t=a.aI(a).aI(a)
break A}t=A.C(B.ag)}return t}}
A.jL.prototype={
$1(a){var t,s
u.a.a(a)
t=4*this.a.a.e+4
s=new A.f(a.a,a.b,t)
return s.M(s.gG()-t+1)},
$S:5}
A.jE.prototype={
$1(a){var t,s
u.a.a(a)
t=4*this.a.a.e+4
s=new A.f(a.a,a.b,t)
return s.M(s.gG()-t+1)},
$S:5}
A.jF.prototype={
$1(a){return u.d0.a(a) instanceof A.aG},
$S:110}
A.jG.prototype={
$1(a){return u.c.a(a).a},
$S:111}
A.jH.prototype={
$1(a){u.a.a(a)
return new A.f(a.a.m(0),a.b,a.c)},
$S:5}
A.jI.prototype={
$1(a){var t
u.a.a(a)
t=a.a
return t.a?new A.f(t.m(0),a.b,a.c):a},
$S:5}
A.jJ.prototype={
$1(a){var t=u.Y.a(a).S(this.a.a.e)
return A.aF(t.a.j(0)+"E"+t.b,B.aC)},
$S:112}
A.jK.prototype={
$1(a){return u.a.a(a).q(0,this.a)},
$S:5}
A.aX.prototype={
a_(){return"MatrixRegister."+this.b}}
A.jM.prototype={
$1(a){u.B.a(a)
return new A.aW(a.c,a,u.bz)},
$S:113}
A.b5.prototype={}
A.aG.prototype={}
A.a7.prototype={
cR(a,b){var t=this.c,s=a*this.b+b
if(!(s>=0&&s<t.length))return A.c(t,s)
return t[s]},
bi(a){var t=this.c,s=A.o(t)
return A.dF(this.a,this.b,new A.l(t,s.h("f(1)").a(u.fL.a(a)),s.h("l<1,f>")))},
eT(){var t=this
return A.dF(t.b,t.a,A.P(t.c.length,new A.jR(t),u.a))},
hx(a,b){var t,s,r,q=this,p=q.a
if(p!==a.a||q.b!==a.b)throw A.d(B.af)
t=u.a
s=A.bv(q.c,0,t)
r=A.v(s)
return A.dF(p,q.b,A.c9(s,r.h("f(e.E)").a(new A.jN(b,a)),r.h("e.E"),t))},
aI(a){var t,s
if(this.b!==a.a)throw A.d(B.af)
t=this.a
s=a.b
return A.dF(t,s,A.P(t*s,new A.jO(this,a),u.a))}}
A.jR.prototype={
$1(a){var t,s
A.D(a)
t=this.a
s=t.a
return t.cR(B.b.k(a,s),B.b.U(a,s))},
$S:4}
A.jN.prototype={
$1(a){var t,s,r
u.u.a(a)
t=a.b
s=a.a
r=this.b.c
if(this.a){if(!(s>=0&&s<r.length))return A.c(r,s)
s=r[s]
s=t.p(0,new A.f(s.a.m(0),s.b,s.c))
t=s}else{if(!(s>=0&&s<r.length))return A.c(r,s)
t=t.p(0,r[s])}return t},
$S:21}
A.jO.prototype={
$1(a){var t,s,r
A.D(a)
t=this.b
s=t.b
r=this.a
return A.P(r.b,new A.jP(r,B.b.U(a,s),t,B.b.k(a,s)),u.a).aj(0,new A.jQ())},
$S:4}
A.jP.prototype={
$1(a){var t=this
A.D(a)
return t.a.cR(t.b,a).q(0,t.c.cR(a,t.d))},
$S:4}
A.jQ.prototype={
$2(a,b){var t=u.a
return t.a(a).p(0,t.a(b))},
$S:13}
A.cW.prototype={
a_(){return"_CashEntry."+this.b}}
A.ho.prototype={
gaR(){var t,s=this.b
if(s===$){t=A.bM(81,1,!1,u.S)
this.b!==$&&A.bn()
this.b=t
s=t}return s},
gcl(){var t=this.a,s=t.y.a
if(s<0||s>80-A.aQ(t.gaa().b.length)||B.c.k(s,1)!==0)return null
return B.c.N(s)},
dF(a){var t=this.a
if(a===80)t=t.y.e
else{t=t.gaf()
if(!(a>=0&&a<80))return A.c(t,a)
t=t[a]}return t},
co(a){var t,s=this,r=s.a,q=r.f,p=q.a,o=s.gcl()
switch(a.a){case 0:B.a.D(r.gaf(),0,p)
r.y.a=0
B.a.D(s.gaR(),0,1)
break
case 1:if(o==null||o>=80-A.aQ(r.gaa().b.length))return r.E(6)
t=o+1
if(t===80)r.y.e=p
else B.a.D(r.gaf(),t,p)
B.a.D(s.gaR(),t,1)
r.y.a=t
break
case 2:if(o==null||p<0||p>99||B.c.k(p,1)!==0)return r.E(6)
B.a.D(s.gaR(),o,B.c.N(p))
break}q.f=!0
return new A.h(r.gl(),u.E)},
dk(a){var t,s,r,q=this
if(a===B.o)return q.by(q.a.f.a,!0)
t=q.gcl()
if(t==null)return q.a.E(6)
s=q.a
switch(a.a){case 13:s.f.a3(q.dF(t));--s.y.a
break
case 14:r=q.gaR()
if(t>>>0!==t||t>=81)return A.c(r,t)
s.f.a3(r[t])
break
default:return s.E(4)}s.ch=!0
return new A.h(s.gl(),u.E)},
by(a,b){var t,s,r,q,p,o=this,n=o.gcl()
if(n==null)return o.a.E(6)
t=A.P(n+1,new A.hq(o,n),u.d).aK(0,new A.hr()).aJ(0,!1)
if(b){s=A.o(t)
s=!A.on(new A.l(t,s.h("a(1)").a(new A.hs()),s.h("l<1,a>")))}else s=!1
if(s)return o.a.E(7)
if(!b&&o.a.y.b/100<=-1)return o.a.E(5)
r=b?B.cb.$2$guess(t,a):new A.hw(t).$1(o.a.y.b/100)
if(!isFinite(r)||Math.abs(r)>9999999999e90){s=b?3:5
return o.a.E(s)}q=A.di(A.G(B.c.bo(r,10)))
if(b&&q<=-100)return o.a.E(3)
s=o.a
p=s.y
if(b)p.b=q
else p.c=q
p=s.f
p.a=q
p.f=!0
return new A.h(s.gl(),u.E)},
cU(a){return this.by(null,a)}}
A.hq.prototype={
$1(a){var t=this.b-A.D(a),s=this.a,r=s.dF(t)
s=s.gaR()
if(!(t>=0&&t<81))return A.c(s,t)
return new A.ai(r,s[t])},
$S:114}
A.hr.prototype={
$1(a){return u.d.a(a).b>0},
$S:19}
A.hw.prototype={
$1(a){return B.a.J(this.a,0,new A.hy(a),u.i)},
$S:0}
A.hy.prototype={
$2(a,b){A.t(a)
return u.d.a(b).d3(a,this.a)},
$S:44}
A.hs.prototype={
$1(a){return u.d.a(a).a},
$S:115}
A.jY.prototype={
gdd(){var t,s,r=this.a,q=r.b
A:{if(q instanceof A.bR){t="RPN"
break A}if(q instanceof A.aA){t="ALG"
break A}t=null}t=A.i([t],u.s)
s=r.b
if(s instanceof A.aA)r=s.b.length!==0
else r=!1
if(r)t.push("( )")
if(this.b!=null)t.push("\u21b6")
return t},
ev(a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=null,a1=a.b
a.b=null
t="f"===a2
s=t
if(s){if(B.k!==a3)s=B.J===a3
else s=!0
r=a3
q=!0}else{r=a0
q=!1
s=!1}if(s){s=a.a
s.b=a3===B.k?B.az:B.ce
s.at=""
s.f.f=!0
return new A.h(s.gl(),u.E)}p="g"===a2
s=p
if(s){if(q)s=r
else{s=a3
r=s
q=!0}s=B.T===s}else s=!1
if(s){if(a1!=null){s=a.a
s.b=a1.w
s.as=a1.y
o=s.f
n=a1.a.a
o.a=n[3]
o.b=n[4]
o.c=n[5]
o.d=n[2]
o.e=n[0]
o.f=n[1]
m=a1.b
n=s.y
o=m.a
n.a=o[5]
n.b=o[3]
n.c=o[6]
n.d=o[4]
n.e=o[2]
n.f=o[0]
n.r=o[1]
o=a1.c.a
s.at=o[2]
s.ch=o[0]
s.z=o[3]
s.Q=o[4]
s.r.a=o[1]
B.a.aL(s.gaf(),0,a1.d)
B.a.aL(s.gaM().gaR(),0,a1.e)}return new A.h(a.a.gl(),u.E)}if(p){if(q)s=r
else{s=a3
r=s
q=!0}s=B.R===s}else s=!1
if(s){a.b=new A.dR(a.a).cV(!0)
return a.fi()}l=""===a2
k=a0
if(l){if(q)s=r
else{s=a3
r=s
q=!0}k=B.C===s
s=k}else s=!1
if(s){s=a.a
a.b=new A.dR(s).cV(!0)
j=s.b
if(j instanceof A.aA)s.b=j.c?B.az:new A.aA(j.a,j.b,!0)
return s.bt(a2,a3)}if(t){i=!0
s=!0
if(l)o=k
else{if(q)o=r
else{o=a3
q=i
r=o}k=B.C===o
o=k}if(!o){if(q)o=r
else{o=a3
q=i
r=o}if(B.H!==o){if(q)s=r
else{s=a3
q=i
r=s}s=B.B===s}}}else s=!1
if(s){s=a.a
a.b=new A.dR(s).cV(!0)
if(s.b instanceof A.aA)s.b=B.az
return s.bt(a2,a3)}if(p){if(q)s=r
else{s=a3
r=s
q=!0}s=B.Y===s}else s=!1
if(s){s=a.a
s.at=""
o=s.f
h=o.a
g=s.bT(A.bl(h,h),s.b instanceof A.bR)
f=g instanceof A.h
e=a0
if(f){e=g.a
n=e
n=n instanceof A.bc}else n=!1
if(n){n=f?e:g.a
u.F.a(n)
s=s.c
s.bv(0,"("+s.ao(h)+")\xb2",o.a,n.a)}return g}if(p){if(q)s=r
else{s=a3
r=s
q=!0}s=B.S===s}else s=!1
if(s){s=a.a
s.at=""
d=s.f
o=s.b
n=d.e
if(o instanceof A.aA){d.e=d.a
d.a=n}else d.a3(n)
s.ch=!0
return new A.h(s.gl(),u.E)}if(p)s=B.K===(q?r:a3)
else s=!1
if(s){s=a.a
c=s.b
A:{if(c instanceof A.aA){s=a.fz(c)
break A}if(c instanceof A.bR){s=new A.h(s.gl(),u.E)
break A}s=a0}return s}s=a.a
b=s.b
B:{if(b instanceof A.bR){s=s.bt(a2,a3)
break B}if(b instanceof A.aA){s=a.ff(b,a2,a3)
break B}s=a0}return s},
fi(){var t,s,r,q,p,o,n,m=this.a,l=m.at,k=l.length
if(k===0)return m.bt("",B.C)
t=l.split("E")
A:{s=t.length
r=s===2
q=null
p=!1
if(r){if(0>=s)return A.c(t,0)
o=t[0]
if(1>=s)return A.c(t,1)
q=t[1]
p=m.as===B.bw
n=o}else{o=null
n=null}if(p){k=J.p2(q,"-")?"-":""
s=q.length
p=s-2
if(!(p>=0))return A.c(q,p)
p=A.w(n)+"E"+k+"0"+q[p]
k=p
break A}if(r){n=o
k=n
break A}k=B.d.Y(l,0,k-1)
break A}s=k==="-"?"":k
m.at=s
p=m.f
s=A.bQ(s)
p.a=s==null?0:s
p.f=m.at.length!==0
m.as=B.d.v(k,"E")?B.bv:B.aB
return new A.h(m.gl(),u.E)},
ff(a,b,c){var t,s,r,q,p,o,n,m,l,k,j,i=null,h=this.a,g=h.f
if(a.c)h.b=new A.aA(a.a,a.b,!1)
t=b==="g"
if(t&&c===B.aa){t=a.b
if(t.length>=13)return h.E(4)
t=A.x(t,u.z)
t.push(a.a)
h.b=new A.aA(i,A.c8(t,u.bI),!1)
h.at=""
g.f=!1
return new A.h(h.gl(),u.E)}if(t&&c===B.ab){if(a.b.length===0)return new A.h(h.gl(),u.E)
return this.fA(a,!0)}t=b.length===0
if(t)s=B.hu.v(0,c)||c===B.K
else s=!1
if(s)return this.fB(a,c===B.K?i:c)
if(t&&c===B.p){r=a.a
A:{t=!1
if(u.fb.b(r)){q=r.a
p=r.b
if(B.S!==p)t=B.R===p
else t=!0}else q=i
if(t){t=q
break A}t=1
break A}h.at=""
o=g.a
n=h.bT(A.bl(t,o)/100,!1)
m=n instanceof A.h
l=i
if(m){l=n.a
s=l
s=s instanceof A.bc}else s=!1
if(s){s=m?l:n.a
u.F.a(s)
h.c.bv(0,A.w(t)+" \xd7 "+A.w(o)+"%",g.a,s.a)}return n}if(t)k=c.a<10||c===B.j||c===B.k
else k=!1
if(k&&h.at.length===0)if(a.a==null&&a.b.length===0)g.e=g.a
else g.f=!1
j=g.e
n=h.bt(b,c)
g.e=j
return n},
cr(a,b,c){var t,s,r,q,p=this.a,o=p.f,n=c==null,m=n&&!b,l=A.i([a.a],u.fn)
if(m){t=a.b
B.a.O(l,new A.O(t,A.o(t).h("O<1>")))}s=new A.b6(l,u.bd)
l=o.a
t=p.c
r=s.J(0,new A.d0(t.ao(l),l),new A.jZ(this),u.el)
l=r.b
if(isNaN(l))return p.E(0)
p.at=""
if(Math.abs(l)>9999999999e90){p.b=B.az
q=p.bT(l,!1)
t.bv(0,r.a,o.a,p.gl().a)
return q}p.ch=!0
l=A.di(l)
o.a=l
o.f=m
A:{if(c instanceof A.u){l=new A.aA(new A.ek(l,c),a.b,!1)
break A}if(n&&b){l=a.b
l=new A.aA(B.a.gA(l),A.c8(A.aR(l,0,A.fA(l.length-1,"count",u.S),A.o(l).c),u.bI),!1)
break A}if(n){l=B.az
break A}l=null}p.si_(l)
if(s.gbN()!=null)t.bv(0,r.a,o.a,p.gl().a)
return new A.h(p.gl(),u.E)},
fz(a){return this.cr(a,!1,null)},
fA(a,b){return this.cr(a,b,null)},
fB(a,b){return this.cr(a,!1,b)}}
A.jZ.prototype={
$2(a,b){var t,s,r,q,p,o
u.el.a(a)
u.c6.a(b)
t=a.b
if(isNaN(t)||Math.abs(t)>9999999999e90)return a
s=this.a.a
r=b.a
q=s.c.ao(r)
p=b.b.c
o=s.ci(r,t,p)
t=Math.abs(o)<1e-99?0:o
return new A.d0("("+q+" "+p+" "+a.a+")",t)},
$S:116}
A.fd.prototype={
gb6(){var t=this.a
return t===$?this.a=new A.jY(this):t},
gaa(){var t,s=this,r=s.d
if(r===$){t=A.i([],u.bL)
s.d!==$&&A.bn()
r=s.d=new A.kk(s,t)}return r},
gbU(){var t=this.e
return t===$?this.e=new A.kz(this):t},
aD(){return this.gaa().aD()},
gaM(){var t=this.w
return t===$?this.w=new A.ho(this):t},
gaf(){var t,s=this.x
if(s===$){t=A.bM(80,0,!1,u.i)
this.x!==$&&A.bn()
this.x=t
s=t}return s},
geP(){return this.cy},
dh(a){var t,s=this
s.gb6().b=null
s.ay=s.ax=""
if(B.cg===a)return s.gaa().aD()
if(B.aT===a){s.ay=s.at
s.at=""
s.gaa().eL()
return new A.h(s.gl(),u.E)}if(B.cj===a){s.at=""
return new A.h(s.gl(),u.E)}if(B.ch===a||B.ci===a){t=s.gaa()
return new A.h(t.aU(t.c),u.E)}},
gl(){var t,s,r=this,q=r.ay
if(!(q.length!==0)){q=r.at
if(q.length===0)q=A.nh(r.f.a,r.z,r.Q)}t=r.ax
s=A.x(r.gb6().gdd(),u.R)
if(r.y.f)s.push("BEGIN")
if(r.y.r)s.push("C")
if(r.r.a)s.push("D.MY")
if(r.cy)s.push("RUN")
return new A.bc(q,t,B.a.W(s,"   "))},
E(a){this.CW=!0
this.cy=!1
this.ax=""
return new A.aV(new A.aO(a),u.dT)},
$1(a){var t,s,r,q,p,o=this
u.P.a(a)
t=o.ax
A:{s=""===t
if(s){r=B.a9===a
q=a}else{q=null
r=!1}if(!r)if("g"===t)r=B.T===(s?q:a)
else r=!1
else r=!0
break A}if(!r)o.gb6().b=null
o.ay=""
if(o.CW){o.ch=!0
o.CW=!1
o.f.f=!1
o.at=""
return new A.h(o.gl(),u.E)}if(o.cy){o.gaa().eG()
return new A.h(o.gl(),u.E)}if(a===B.aA||a===B.a9){o.ax=o.ax==="RCL"&&a===B.a9?"RCL g":a.c
return new A.h(o.gl(),u.E)}r=o.ax
if(r==="f"&&a===B.o){o.at=""
r=o.cx
o.cx=!r
if(r)o.gaa().c=0
o.ax=""
r=u.E
if(o.cx){p=o.gaa()
r=new A.h(p.aU(p.c),r)}else r=new A.h(o.gl(),r)
return r}if(o.cx)return o.gaa().ha(a)
if(B.d.a6(r,"GTO"))return o.gaa().dU(a)
p=r==="g"
if(p&&a===B.H)return o.dh(B.aT)
if(p&&a===B.L){o.ax="GTO"
return new A.h(o.gl(),u.E)}if(r.length===0)p=a===B.o||a===B.H
else p=!1
if(p){r=a===B.o
o.cy=r
if(r)o.at=""
return o.gaa().aD()}o.ax=""
return o.gb6().ev(r,a)},
bt(a,b){var t=this,s=null,r=t.c,q=t.f,p=t.y,o=r.d2(a,b,q,p,t.ch||t.at.length!==0),n=t.fg(a,b),m=typeof o=="string",l=s,k=s,j=!1
p=!1
if(m){j=n instanceof A.h
if(j){u.E.a(n)
k=n.a
p=k
l=n
p=p instanceof A.bc}else l=n}else o=s
if(p){if(j)p=k
else{p=m?l:n
k=u.E.a(p).a
p=k}u.F.a(p)
r.bv(0,o,q.a,p.a)}return n},
fg(a,b){var t,s,r,q,p,o,n,m,l=this,k=a.length===0
if(k){t=!0
if(b.a>=10)if(b!==B.j)if(b!==B.k)t=b===B.J&&l.at.length!==0}else t=!1
if(t)return l.hm(b)
if(k)t=b===B.aa||b===B.ab
else t=!1
if(t){l.ax=b.c
return new A.h(l.gl(),u.E)}s=l.ch||l.at.length!==0
l.at=""
A:{if("g"===a)if(B.ae!==b)t=B.as===b
else t=!0
else t=!1
if(t){t=s
break A}t=!0
break A}l.ch=t
if(a==="f")return l.gbU().fJ(b)
if(a==="g")return l.gbU().dI(b)
if(!k)return l.fU(a,b)
if(b.gaz()){r=s?l.f.a:l.y.b1(b)
if(!isFinite(r)||Math.abs(r)>=1e100)return l.E(5)
l.y.bp(b,r)
k=!s
if(k)l.f.a=r
l.f.f=k
l.ch=!1
return new A.h(l.gl(),u.E)}q=l.f
p=q.a
o=q.b
n=q.c
m=q.d
B:{if(B.K===b){q.f=!0
q.a3(p)
q.f=!1
l.ch=!0
break B}if(B.C===b){q.a=0
q.f=!1
break B}if(B.L===b){q.a=o
q.b=n
q.c=m
q.d=p
q.f=!0
break B}if(B.B===b){q.a=o
q.b=p
q.f=!0
break B}if(B.al===b)return l.gbU().dC(1)
if(B.p===b)return l.aw(A.bl(o,p)/100)
if(B.r===b)return o===0?l.E(0):l.aw(p/o*100)
if(B.v===b)return o===0?l.E(0):l.aw(A.bG(p,-o)/o*100)
if(B.u===b)return p===0?l.E(0):l.aw(1/p)
if(B.J===b)return l.bT(-p,!1)
if(B.S===b||B.R===b||B.Y===b||B.T===b||B.A===b)return l.ea(l.ci(o,p,b.c),!0)
return l.E(4)}return new A.h(l.gl(),u.E)},
ci(a,b,c){var t,s
A:{t=0/0
if("+"===c){t=A.bG(a,b)
break A}if("\u2212"===c){t=A.bG(a,-b)
break A}if("\xd7"===c){t=A.bl(a,b)
break A}if("\xf7"===c){t=A.p6(a,b)
break A}s="y\u02e3"===c
if(s&&a===0&&b<=0)break A
if(s){t=Math.pow(a,b)
break A}break A}return t},
bh(a,b,c,d,e){var t,s,r=this
if(!isNaN(a))t=(e==null?null:isFinite(e))===!1
else t=!0
if(t)return r.E(c)
if(Math.abs(a)>9999999999e90){if(c!==0)return r.E(c)
r.cy=!1}t=r.f
s=A.di(a)
if(d)t.e=t.a
t.a=s
if(b){t.b=t.c
t.c=t.d}t.f=!0
if(e!=null)t.b=A.di(e)
r.ch=!0
return new A.h(r.gl(),u.E)},
bT(a,b){return this.bh(a,!1,0,b,null)},
aw(a){return this.bh(a,!1,0,!0,null)},
ea(a,b){return this.bh(a,b,0,!0,null)},
hc(a,b){return this.bh(a,!1,0,!0,b)},
eb(a,b,c,d){return this.bh(a,!1,b,c,d)},
hd(a,b,c){return this.bh(a,!1,0,b,c)},
cv(a,b){var t=this.f,s=t.a,r=t.b
if(!isFinite(a)||!isFinite(b)||Math.abs(a)>9999999999e90||Math.abs(b)>9999999999e90)return this.E(5)
t.d=r
t.c=s
return this.eb(a,5,!1,b)},
hm(a){var t,s,r,q,p,o,n,m,l,k,j=this,i=j.at
if(i.length===0){i=a===B.k
t=i?1:0
j.f.a3(t)
t=j.at=i?"1":""
i=t}s=A.i(i.split("E"),u.s)
r=s.length===2
i=a.a
switch(i){case 26:q=B.a.gA(s)
B.a.sA(s,B.d.a6(q,"-")?B.d.ah(q,1):"-"+q)
break
case 27:if(!r)B.a.H(s,"00")
break
case 33:if(!r&&!B.d.v(B.a.gB(s),"."))B.a.sB(s,B.a.gB(s).length===0?"0.":B.a.gB(s)+".")
break
default:if(r){t=B.a.gA(s)
p=B.a.gA(s)
o=B.a.gA(s)
n=B.a.gA(s).length-1
if(!(n>=0&&n<o.length))return A.c(o,n)
B.a.sA(s,B.d.c5(t,p.length-2,null,o[n]+i))}else{t=B.a.gB(s)
t=A.as(t,"-","")
if(A.as(t,".","").length<10){m=B.a.gB(s)
A:{if("0"===m){t=""
break A}if("-0"===m){t="-"
break A}t=m
break A}B.a.sB(s,t+a.c)}}}l=B.a.W(s,"E")
k=A.bQ(l)
if(k==null||!isFinite(k)||Math.abs(k)>=1e100)return j.E(0)
if(!r)j.as=B.aB
else if(i<10)j.as=j.as.ghr()
j.at=l
j.f.a=k
j.ch=!0
return new A.h(j.gl(),u.E)},
fU(a,b){var t,s,r,q,p,o,n=this
if(a==="RCL g")return n.gaM().dk(b)
t=a==="STO"
if(t&&b===B.k){t=n.y
t.r=!t.r
return new A.h(n.gl(),u.E)}s=B.d.a6(a,"RCL")
if(b.gaz())r=t||a==="RCL"
else r=!1
if(r){t=n.f
r=n.y
if(s){t.a3(r.bC(b))
n.ch=!0}else{r.bp(b,t.a)
n.ch=t.f=!1}return new A.h(n.gl(),u.E)}if(b===B.j&&!B.d.aX(a,".")){n.ax=a+"."
return new A.h(n.gl(),u.E)}if(t&&b.a>=35){n.ax=a+b.c
return new A.h(n.gl(),u.E)}t=b.a
if(t>=10)return n.E(4)
q=t+(B.d.aX(a,".")?10:0)
if(q>=Math.min(20,80-A.aQ(n.gaa().b.length)))return n.E(6)
if(s){t=n.gaf()
if(!(q<80))return A.c(t,q)
n.f.a3(t[q])
n.ch=!0
return new A.h(n.gl(),u.E)}t=B.d.ah(a,3)
p=A.as(t,".","")
t=p.length===0
if(!t&&q>4)return n.E(4)
r=n.f
if(t)o=r.a
else{t=n.gaf()
if(!(q<80))return A.c(t,q)
o=n.ci(t[q],r.a,p)}if(isNaN(o))return n.E(0)
if(Math.abs(o)>9999999999e90)return n.E(1)
B.a.D(n.gaf(),q,A.di(o))
r.f=!0
return new A.h(n.gl(),u.E)},
si_(a){this.b=u.fA.a(a)},
$imp:1,
geJ(){return this.db}}
A.kk.prototype={
eG(){var t,s=this
s.c=s.c===8+7*A.aQ(s.b.length)?0:s.c
t=s.a
t.cy=t.db=!1},
eL(){var t=this,s=t.b
s=B.b.k(t.c+(8+7*A.aQ(s.length)),8+7*A.aQ(s.length)+1)
t.c=s
return new A.h(t.aU(s),u.E)},
aU(a){var t,s,r,q,p
if(a===0)return B.fp
t=this.b
s=t.length
if(a>s)r=B.ba
else{q=a-1
if(!(q>=0))return A.c(t,q)
r=t[q]}A:{if(r instanceof A.bp){t="43,33 "+B.d.ac(B.b.j(r.a),3,"0")
break A}if(r instanceof A.bK){p=r.gcZ()
t=p
break A}t=null}return new A.ce(a,t)},
dU(a){var t,s,r,q,p,o,n=this,m=n.a,l=m.ax
if(a===B.j&&l==="GTO"){m.ax="GTO."
return new A.h(m.gl(),u.E)}if(a.a>=10)return m.E(4)
t=l.split(" ")
s=t.length===1?"":B.a.gA(t)
r=s+a.c
if(r.length<3){m.ax=B.a.gB(t)+" "+r
return new A.h(m.gl(),u.E)}q=A.cs(r)
if(q>400)return m.E(4)
m.ax=""
if(m.cx&&!B.d.a6(l,"GTO."))return n.dS(new A.bp(q))
if(q>8+7*A.aQ(n.b.length))return m.E(4)
m.at=""
s=m.cx
p=s?q:Math.max(0,q-1)
n.c=p
o=u.E
return s?new A.h(n.aU(p),o):new A.h(m.gl(),o)},
dS(a){var t,s,r,q,p=this
if(p.c>=400)return p.a.E(4)
t=p.b
s=80-A.aQ(t.length)
r=p.c
q=t.length
if(r>=q){B.a.O(t,A.bM(r-q,B.ba,!1,u.dB))
B.a.H(t,a)}else B.a.D(t,r,a)
if(80-A.aQ(t.length)<s){t=p.a.gaM()
B.a.D(t.gaR(),s,1)
if(s<80)B.a.D(t.a.gaf(),s,0)}return new A.h(p.aU(++p.c),u.E)},
ha(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.a,d=e.ax
if(B.d.a6(d,"GTO"))return g.dU(a)
e.ax=""
t="g"===d
s=t
r=f
if(s){r=B.L===a
s=r
q=a
p=!0
o=!0}else{q=f
p=!1
o=!1
s=!1}if(s){e.ax="GTO"
return new A.h(e.gl(),u.E)}n="f"===d
s=n
if(s){m=!0
if(o)s=q
else{s=a
o=m
q=s}if(B.C!==s){if(o)s=q
else{s=a
o=m
q=s}s=B.K===s}else s=!0}else s=!1
if(s)return new A.h(g.aU(g.c),u.E)
if(n)if(p)s=r
else{if(o)s=q
else{s=a
q=s
o=!0}r=B.L===s
s=r}else s=!1
if(s){B.a.aE(g.b)
g.c=0
return new A.h(g.aU(0),u.E)}if(t){if(o)s=q
else{s=a
q=s
o=!0}s=B.ap===s}else s=!1
if(s)return e.gbU().dI(a)
l=f
if(t){if(o)s=q
else{s=a
q=s
o=!0}l=B.H===s
s=l
k=!0}else{k=!1
s=!1}if(s)return g.eL()
j=""===d
s=j
if(s)if(k)s=l
else{if(o)s=q
else{s=a
q=s
o=!0}l=B.H===s
s=l}else s=!1
if(s){e=B.b.k(g.c+1,8+7*A.aQ(g.b.length)+1)
g.c=e
return new A.h(g.aU(e),u.E)}if(j){m=!0
if(o)s=q
else{s=a
o=m
q=s}if(B.aa!==s){if(o)s=q
else{s=a
o=m
q=s}s=B.ab===s}else s=!0}else s=!1
if(s){e.ax=a.c
return new A.h(e.gl(),u.E)}i="STO"===d
s=i
if(!s)s="RCL"===d
else s=!0
if(s){if(o)s=q
else{s=a
q=s
o=!0}s=B.j===s}else s=!1
if(s){e.ax=d+"."
return new A.h(e.gl(),u.E)}if(i){m=!0
s=!0
if(o)h=q
else{h=a
o=m
q=h}if(B.S!==h){if(o)h=q
else{h=a
o=m
q=h}if(B.R!==h){if(o)h=q
else{h=a
o=m
q=h}if(B.Y!==h){if(o)s=q
else{s=a
o=m
q=s}s=B.T===s}}}}else s=!1
if(s){e.ax=d+a.c
return new A.h(e.gl(),u.E)}if(i)s=B.k===(o?q:a)
else s=!1
if(s)return e.E(4)
return g.dS(new A.bK(d,a))},
dR(){var t=this.a
t.at=""
this.c=0
t.cy=!1
return new A.h(t.gl(),u.E)},
dE(a){var t=this
u.h5.a(a)
if(a instanceof A.aV||t.a.db||t.c!==8+7*A.aQ(t.b.length))return a
return t.dR()},
cn(){var t=this.a
t.gb6().b=null
t.at=""},
aD(){var t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.a
g.db=!1
g.ay=""
t=i.c
s=i.b
r=s.length
if(t>=r){g.gb6().b=null
return i.dR()}i.c=t+1
if(!(t>=0))return A.c(s,t)
q=s[t]
t=q instanceof A.bp
p=t?q.a:h
if(t){i.cn()
t=A.aQ(s.length)
if(typeof p!=="number")return p.ca()
if(p>8+7*t)return g.E(4)
i.c=Math.max(0,p-1)
if(p===0)g.cy=!1
return new A.h(g.gl(),u.E)}o=q instanceof A.bK
n=h
t=!1
if(o){m=q.a
l=""===m
if(l){n=q.b
t=B.o===n}}else{m=h
l=!1}if(t){i.cn()
i.eG()
return new A.h(g.gl(),u.E)}k=h
t=!1
if(o)if("g"===m){if(l)k=n
else{n=q.b
k=n
l=!0}t=k===B.B||k===B.C}if(t){i.cn()
t=g.f
r=t.a
if(!(k===B.B?r<=t.b:r===0))i.c=Math.min(i.c+1,8+7*A.aQ(s.length))
return i.dE(new A.h(g.gl(),u.E))}k=h
if(o){k=l?n:q.b
j=m}else j=h
if(o){A.az(j)
u.P.a(k)
return i.dE(g.gb6().ev(j,k))}}}
A.dR.prototype={
cV(a4){var t,s,r,q,p=this.a,o=p.f,n=p.y,m=p.b,l=p.CW,k=!l,j=k&&B.d.v(p.at,"E")?p.as:B.aB,i=o.a,h=o.b,g=o.c,f=o.d,e=o.e,d=o.f,c=n.a,b=n.b,a=n.c,a0=n.d,a1=n.e,a2=n.f,a3=n.r
l=l?"":p.at
k=p.ch&&k
t=p.z
s=p.Q
r=p.r.a
q=A.c8(p.gaf(),u.i)
p=A.c8(p.gaM().gaR(),u.S)
return new A.k_(m,j,new A.eq([e,d,f,i,h,g]),new A.er([a2,a3,a1,b,a0,c,a]),new A.eo([k,r,l,t,s]),q,p)}}
A.kz.prototype={
fJ(a){var t,s,r,q,p,o,n,m,l=this.a,k=l.f,j=k.a,i=k.b,h=a.a,g=h<10,f=!g
if(!f||a===B.j){l.Q=f
if(g)l.z=h
return new A.h(l.gl(),u.E)}A:{if(B.C===a){B.a.bj(l.gaf(),0,80,0)
B.a.bj(l.gaM().gaR(),0,81,1)
h=new A.dt()
g=l.y
h.f=g.f
h.r=g.r
l.y=h
k.a=k.b=k.c=k.d=k.e=0
k.f=!1
break A}if(B.B===a){h=new A.dt()
g=l.y
h.f=g.f
h.r=g.r
l.y=h
break A}if(B.H===a){B.a.bj(l.gaf(),1,7,0)
k.a=k.b=k.c=k.d=0
k.f=!1
break A}if(B.L===a){l.gaa().c=0
break A}if(B.K===a){h=B.a.gB(B.c.bn(Math.abs(j),9).split("e"))
l.ay=A.as(h,".","")
break A}if(B.t===a)return l.aw(A.G(A.nh(j,l.z,l.Q)))
if(B.z===a){h=l.y
t=-h.c
s=t*h.a*h.b/100
if(!isFinite(s)||Math.abs(s/360)>9999999999e90)return l.E(5)
k.d=j
k.c=s/365
return l.hd(s/360,!1,t)}if(B.x===a){r=l.y.cQ(j,l.z)
if(r==null)return l.E(5)
return l.cv(r.a,r.b)}if(B.y===a||B.w===a)return l.gaM().cU(a===B.w)
if(B.v===a||B.r===a||B.p===a){r=l.y.d0(a,j)
if(r==null)return l.E(5)
return l.cv(r.a,r.b)}if(B.A===a||B.u===a){h=l.r
q=h.a0(i)
p=h.a0(j)
if(q==null||p==null||!h.eW(q,p))return l.E(8)
h=new A.kF(this,q,p)
o=a===B.u
n=o?2*A.ox(new A.kG(this,h)):l.y.b
if(!isFinite(n))return l.E(5)
m=h.$1(n)
if(m!=null){h=m.a
g=h[2]
h=!isFinite(g)||Math.abs(g)>9999999999e90||Math.abs(h[0])>9999999999e90}else h=!0
if(h)return l.E(5)
h=l.y
g=m.a
h.a=g[1]
h.e=g[3]
if(o){h.b=n
k.f=!0
k.a3(n)
return new A.h(l.gl(),u.E)}f=g[2]
h.c=f
return l.cv(f,g[0])}return l.E(4)}return new A.h(l.gl(),u.E)},
dI(a){var t,s,r,q,p,o,n,m,l,k,j,i=this.a,h=i.f,g=h.a,f=h.b
A:{if(B.ae===a||B.as===a){i.y.f=a===B.ae
break A}if(B.ar===a||B.aS===a){i.r.a=a===B.ar
break A}if(B.ap===a){t=i.gaa().b
i.ay="P-"+B.d.ac(B.b.j(8+7*A.aQ(t.length)),3,"0")+"   r-"+B.d.ac(B.b.j(Math.min(20,80-A.aQ(t.length))),2,"0")
break A}if(B.A===a)return i.aw(Math.sqrt(g))
if(B.u===a)return i.aw(Math.exp(g))
if(B.r===a)return g<=0?i.E(0):i.aw(Math.log(g))
if(B.p===a)return i.aw(g<0?Math.ceil(g):Math.floor(g))
if(B.v===a)return i.aw(A.bG(g,-(g<0?Math.ceil(g):Math.floor(g))))
if(B.aq===a){if(g<0||g>69||B.c.k(g,1)!==0)return i.E(0)
return i.aw(A.P(B.c.N(g),null,u.S).J(0,1,new A.kB(),u.i))}if(B.x===a){t=g*12
if(Math.abs(t)>9999999999e90)return i.E(1)
h.a=i.y.a=t
i.ch=h.f=!1
break A}if(B.z===a){i.y.b=A.di(g/12)
h.a=i.y.b
i.ch=h.f=!1
break A}if(B.y===a)return i.gaM().co(B.i4)
if(B.t===a)return i.gaM().co(B.i6)
if(B.w===a)return i.gaM().co(B.i8)
if(B.J===a||B.k===a){t=i.r
s=t.a0(f)
if(s==null)return i.E(8)
if(a===B.k){r=t.a0(g)
if(r==null)return i.E(8)
t=B.b.C(r.ba(s).a,864e8)
q=Math.min(A.T(s),30)
p=q===30?Math.min(A.T(r),30):A.T(r)
return i.hc(t,(A.Y(r)-A.Y(s))*360+(A.W(r)-A.W(s))*30+p-q)}if(Math.abs(g)>1e6)return i.E(8)
o=s.cg(A.i2(B.c.N(g),0,0).a)
if(!(!o.bk($.mY())&&!o.aS($.n_())))return i.E(8)
h=t.a?new A.y(A.T(o),A.W(o)):new A.y(A.W(o),A.T(o))
n=h.a+h.b/100+A.Y(o)/1e6
if(i.cy)i.db=!0
m=B.c.bD(n,6)
i.ay=B.d.Y(m,0,m.length-4)+"."+A.Y(o)+"  "+A.mx(o)
return i.ea(n,!0)}if(B.al===a)return this.dC(-1)
if(B.ac===a||B.a0===a||B.a_===a||B.ad===a||B.j===a){l=new A.fk(i.gaf()).cd(a,g)
k=a===B.a0||a===B.a_
t=l.a
if(isFinite(t)){j=l.b
j=(j==null?null:isFinite(j))===!1}else j=!0
if(j)return i.E(2)
if(k){h.d=h.c
h.c=f}return i.eb(t,2,k,l.b)}if(B.B===a||B.C===a){i.ay=(a===B.B?g<=f:g===0)?"1":"0"
break A}if(B.o===a){i.db=i.cy
break A}return i.E(4)}return new A.h(i.gl(),u.E)},
dC(a){var t,s,r
if(a<0&&this.a.gaf()[1]<1)return this.a.E(2)
t=this.a
s=t.gaf()
r=t.f
if(!new A.fk(s).cO(r.a,r.b,a))return t.E(1)
r.e=r.a
r.a=s[1]
r.f=!1
return new A.h(t.gl(),u.E)}}
A.kF.prototype={
$1(a){var t=this.a.a
return t.r.hu(this.b,this.c,t.y.d,a)},
$S:117}
A.kG.prototype={
$1(a){var t=this.b.$1(a*200)
t=t==null?null:t.a[2]
if(t==null)t=0/0
return t-this.a.a.y.c},
$S:0}
A.kB.prototype={
$2(a,b){return A.t(a)*(A.D(b)+1)},
$S:9}
A.k_.prototype={}
A.cI.prototype={
a_(){return"ExponentDigits."+this.b},
ghr(){A:{if(B.aB===this){var t=B.bv
break A}if(B.bv===this||B.bw===this){t=B.bw
break A}t=null}return t}}
A.cH.prototype={}
A.bR.prototype={}
A.aA.prototype={}
A.cX.prototype={
a_(){return"_CashEntry."+this.b}}
A.hp.prototype={
gcC(){var t=this.a,s=t.w.a
if(s<0||s>t.ga7().gaA()||B.c.k(s,1)!==0)return null
return B.c.N(s)},
e1(a){var t=this.a
if(a===t.ga7().gaA())t=t.w.e
else{t=t.r
if(!(a>=0&&a<20))return A.c(t,a)
t=t[a]}return t},
cD(a){var t,s=this,r=s.a,q=r.d,p=q.a,o=s.gcC()
switch(a.a){case 0:B.a.D(r.r,0,p)
r.w.a=0
B.a.D(s.b,0,1)
break
case 1:if(o==null||o>=r.ga7().gaA())return r.F(6)
t=o+1
if(t===r.ga7().gaA())r.w.e=p
else B.a.D(r.r,t,p)
B.a.D(s.b,t,1)
r.w.a=t
break
case 2:if(o==null||p<0||p>99||B.c.k(p,1)!==0)return r.F(6)
B.a.D(s.b,o,B.c.N(p))
break}q.f=!0
return new A.h(r.gl(),u.E)},
dk(a){var t,s,r,q=this
if(a===B.o)return q.by(q.a.d.a,!0)
t=q.gcC()
if(t==null)return q.a.F(6)
s=q.a
switch(a.a){case 13:s.d.a3(q.e1(t));--s.w.a
break
case 14:r=q.b
if(t>>>0!==t||t>=21)return A.c(r,t)
s.d.a3(r[t])
break
default:return s.F(4)}s.at=!0
return new A.h(s.gl(),u.E)},
by(a,b){var t,s,r,q,p,o,n=this,m=n.gcC()
if(m==null)return n.a.F(6)
t=A.P(m+1,new A.ht(n,m),u.q).aK(0,new A.hu()).aJ(0,!1)
s=!1
if(b)if(a!=null){s=A.o(t)
s=!A.oo(new A.l(t,s.h("a(1)").a(new A.hv()),s.h("l<1,a>")))}if(s)return n.a.F(7)
if(b&&a==null){r=B.bt.ht(t)
if(r!=null)return n.a.F(r)}if(!b&&n.a.w.b/100<=-1)return n.a.F(5)
q=b?B.bt.$3$guess$preferPositive(t,a,a==null):new A.hx(t).$1(n.a.w.b/100)
if(isNaN(q)){s=b?3:5
return n.a.F(s)}p=A.ba(q)
s=n.a
o=s.w
if(b)o.b=p
else o.c=p
o=s.d
o.a=p
o.f=!0
return new A.h(s.gl(),u.E)},
cU(a){return this.by(null,a)}}
A.ht.prototype={
$1(a){var t=this.b-A.D(a),s=this.a,r=s.e1(t)
s=s.b
if(!(t>=0&&t<21))return A.c(s,t)
return new A.aj(r,s[t])},
$S:118}
A.hu.prototype={
$1(a){return u.q.a(a).b>0},
$S:10}
A.hx.prototype={
$1(a){return A.ni(B.a.J(this.a,0,new A.hz(a),u.i))},
$S:0}
A.hz.prototype={
$2(a,b){var t
A.t(a)
u.q.a(b)
t=this.a
return t===0?A.p5(a,A.aB(b.a,b.b)):b.d3(a,t)},
$S:38}
A.hv.prototype={
$1(a){return u.q.a(a).a},
$S:37}
A.fe.prototype={
ga7(){var t,s=this,r=s.b
if(r===$){t=A.i([],u.bL)
s.b!==$&&A.bn()
r=s.b=new A.kl(s,t)}return r},
gbR(){var t=this.c
return t===$?this.c=new A.kA(this):t},
aD(){return this.ga7().aD()},
gbe(){var t,s=this,r=s.f
if(r===$){t=A.bM(21,1,!1,u.S)
s.f!==$&&A.bn()
r=s.f=new A.hp(s,t)}return r},
geP(){return this.ch},
fu(a){var t,s
if(a===B.cf||B.d.a6(this.Q,"GTO"))return this.Q
t=this.Q
A:{if("f"===t){s=a.a<10||a===B.j||a.d.length!==0
break A}if("g"===t){s=a.e.length!==0
break A}if("RCL g"===t){s=a.gaz()&&a!==B.y||a===B.o
break A}if("STO"===t){s=a.a
s=s<10||a.gaz()||a===B.j||a===B.k||s>=35
break A}if("RCL"===t){s=a.a<10||a.gaz()||a===B.j
break A}if("STO."===t||"RCL."===t){s=a.a<10
break A}s=a.a<10||a===B.j
break A}return s?t:""},
dh(a){var t,s,r=this
r.as=r.Q=""
if(B.cg===a)return r.ga7().aD()
if(B.aT===a){r.z=""
t=r.ga7()
s=t.ge8()
t.c=s
t.aB(s)
return new A.h(r.gl(),u.E)}if(B.cj===a){r.z=""
return new A.h(r.gl(),u.E)}if(B.ch===a||B.ci===a){t=r.ga7()
return new A.h(t.aB(t.c),u.E)}},
gl(){var t,s,r=this,q=r.as
if(!(q.length!==0)){q=r.z
if(q.length===0)q=A.p7(r.d.a,r.x,r.y)}t=r.Q
s=A.i([],u.s)
if(r.w.f)s.push("BEGIN")
if(r.w.r)s.push("C")
if(r.e.a)s.push("D.MY")
if(r.ch)s.push("RUN")
return new A.bc(q,t,B.a.W(s,"   "))},
F(a){this.ax=!0
this.ch=!1
this.Q=""
return new A.aV(new A.aO(a),u.dT)},
$1(a){var t,s,r=this
u.P.a(a)
r.as=""
if(r.ax){r.at=!0
r.ax=!1
r.d.f=!1
r.z=""
return new A.h(r.gl(),u.E)}if(r.ch){r.ch=r.CW=!1
return new A.h(r.gl(),u.E)}if(a===B.aA||a===B.a9){r.Q=r.Q==="RCL"&&a===B.a9?"RCL g":a.c
return new A.h(r.gl(),u.E)}t=r.Q=r.fu(a)
if(t==="f"&&a===B.o){r.z=""
t=r.ay
r.ay=!t
if(t)r.ga7().c=0
r.Q=""
t=u.E
if(r.ay){s=r.ga7()
t=new A.h(s.aB(s.c),t)}else t=new A.h(r.gl(),t)
return t}if(B.hH.v(0,t)&&a.a>4)return r.F(4)
if(r.ay)return r.ga7().h4(a)
t=r.Q
if(B.d.a6(t,"GTO"))return r.ga7().e5(a)
s=t==="g"
if(s&&a===B.H)return r.dh(B.aT)
if(s&&a===B.L){r.Q="GTO"
return new A.h(r.gl(),u.E)}if(t.length===0)s=a===B.o||a===B.H
else s=!1
if(s){t=a===B.o
r.ch=t
if(t)r.z=""
return r.ga7().aD()}r.Q=""
return r.dP(t,a)},
dP(a,b){var t=this,s=null,r=t.a,q=t.d,p=t.w,o=r.d2(a,b,q,p,t.at||t.z.length!==0),n=t.h1(a,b),m=typeof o=="string",l=s,k=s,j=!1
p=!1
if(m){j=n instanceof A.h
if(j){u.E.a(n)
k=n.a
p=k
l=n
p=p instanceof A.bc}else l=n}else o=s
if(p){if(j)p=k
else{p=m?l:n
k=u.E.a(p).a
p=k}u.F.a(p)
q=q.a
q=A.i([new A.d6(p.a,A.az(o),q)],u.Q)
B.a.O(q,r.a)
p=u.dX
r.a=A.c8(A.aR(u.eg.a(q),0,A.fA(20,"count",u.S),p),p)}return n},
h1(a,b){var t,s,r,q,p,o,n,m,l=this,k=a.length===0
if(k){t=!0
if(b.a>=10)if(b!==B.j)if(b!==B.k)t=b===B.J&&l.z.length!==0}else t=!1
if(t)return l.h8(b)
if(k)t=b===B.aa||b===B.ab
else t=!1
if(t){l.Q=b.c
return new A.h(l.gl(),u.E)}s=l.at||l.z.length!==0
l.z=""
A:{if("g"===a)if(B.ae!==b)t=B.as===b
else t=!0
else t=!1
if(t){t=s
break A}t=!0
break A}l.at=t
if(a==="f")return l.gbR().h2(b)
if(a==="g")return l.gbR().e3(b)
if(!k)return l.h3(a,b)
if(b.gaz()){r=s?l.d.a:l.w.b1(b)
if(!isFinite(r)||Math.abs(r)>=1e100)return l.F(5)
l.w.bp(b,r)
k=!s
if(k)l.d.a=r
l.d.f=k
l.at=!1
return new A.h(l.gl(),u.E)}q=l.d
p=q.a
o=q.b
n=q.c
m=q.d
B:{if(B.K===b){q.f=!0
q.a3(p)
q.f=!1
l.at=!0
break B}if(B.C===b){q.a=0
q.f=!1
break B}if(B.L===b){q.a=o
q.b=n
q.c=m
q.d=p
q.f=!0
break B}if(B.B===b){q.a=o
q.b=p
q.f=!0
break B}if(B.al===b)return l.gbR().e0(1)
if(B.p===b)return l.al(A.aB(o,p)/100)
if(B.r===b)return o===0?l.F(0):l.al(p/o*100)
if(B.v===b)return o===0?l.F(0):l.al(A.aS(p,-o)/o*100)
if(B.u===b)return p===0?l.F(0):l.al(1/p)
if(B.J===b)return l.h5(-p,!1)
if(B.S===b||B.R===b||B.Y===b||B.T===b||B.A===b)return l.e6(l.e2(o,p,b.c),!0)
return l.F(4)}return new A.h(l.gl(),u.E)},
e2(a,b,c){var t,s
A:{t=0/0
if("+"===c){t=A.aS(a,b)
break A}if("\u2212"===c){t=A.aS(a,-b)
break A}if("\xd7"===c){t=A.aB(a,b)
break A}if("\xf7"===c){t=A.ng(a,b)
break A}s="y\u02e3"===c
if(s&&a===0&&b<=0)break A
if(s){t=Math.pow(a,b)
break A}break A}return t},
bf(a,b,c,d,e){var t,s,r=this
if(!isNaN(a))t=(e==null?null:isFinite(e))===!1
else t=!0
if(t)return r.F(c)
if(Math.abs(a)>9999999999e90){if(c!==0)return r.F(c)
r.ch=!1}t=r.d
s=A.ba(a)
if(d)t.e=t.a
t.a=s
if(b){t.b=t.c
t.c=t.d}t.f=!0
if(e!=null)t.b=A.ba(e)
r.at=!0
return new A.h(r.gl(),u.E)},
al(a){return this.bf(a,!1,0,!0,null)},
h5(a,b){return this.bf(a,!1,0,b,null)},
e6(a,b){return this.bf(a,b,0,!0,null)},
h6(a,b){return this.bf(a,!1,0,!0,b)},
e7(a,b,c,d){return this.bf(a,!1,b,c,d)},
h7(a,b,c){return this.bf(a,!1,0,b,c)},
cE(a,b){var t=this.d,s=t.a,r=t.b
if(!isFinite(a)||!isFinite(b)||Math.abs(a)>9999999999e90||Math.abs(b)>9999999999e90)return this.F(5)
t.d=r
t.c=s
return this.e7(a,5,!1,b)},
h8(a){var t,s,r,q,p,o,n,m,l,k,j=this,i=j.z
if(i.length===0){i=a===B.k
t=i?1:0
j.d.a3(t)
t=j.z=i?"1":""
i=t}s=A.i(i.split("E"),u.s)
r=s.length===2
i=a.a
switch(i){case 26:q=B.a.gA(s)
B.a.sA(s,B.d.a6(q,"-")?B.d.ah(q,1):"-"+q)
break
case 27:if(!r)B.a.H(s,"00")
break
case 33:if(!r&&!B.d.v(B.a.gB(s),"."))B.a.sB(s,B.a.gB(s).length===0?"0.":B.a.gB(s)+".")
break
default:if(r){t=B.a.gA(s)
p=B.a.gA(s)
o=B.a.gA(s)
n=B.a.gA(s).length-1
if(!(n>=0&&n<o.length))return A.c(o,n)
B.a.sA(s,B.d.c5(t,p.length-2,null,o[n]+i))}else{i=B.a.gB(s)
i=A.as(i,"-","")
if(A.as(i,".","").length<10){m=B.a.gB(s)
A:{if("0"===m){i=""
break A}if("-0"===m){i="-"
break A}i=m
break A}B.a.sB(s,i+a.c)}}}l=B.a.W(s,"E")
k=A.bQ(l)
if(k==null||!isFinite(k)||Math.abs(k)>=1e100)return j.F(0)
j.z=l
j.d.a=k
j.at=!0
return new A.h(j.gl(),u.E)},
h3(a,b){var t,s,r,q,p,o,n=this
if(a==="RCL g"){t=b===B.x
if(t||b===B.z){s=n.w
n.d.a3(A.ba(t?A.ng(s.a,12):A.aB(s.b,12)))
n.at=!0
return new A.h(n.gl(),u.E)}return n.gbe().dk(b)}t=a==="STO"
if(t&&b===B.k){t=n.w
t.r=!t.r
return new A.h(n.gl(),u.E)}r=B.d.a6(a,"RCL")
if(b.gaz())s=t||a==="RCL"
else s=!1
if(s){t=n.d
s=n.w
if(r){t.a3(s.bC(b))
n.at=!0}else{s.bp(b,t.a)
n.at=t.f=!1}return new A.h(n.gl(),u.E)}if(b===B.j&&!B.d.aX(a,".")){n.Q=a+"."
return new A.h(n.gl(),u.E)}if(t&&b.a>=35){n.Q=a+b.c
return new A.h(n.gl(),u.E)}t=b.a
if(t>=10)return n.F(4)
q=t+(B.d.aX(a,".")?10:0)
if(q>=n.ga7().gaA())return n.F(6)
if(r){t=n.r
if(!(q<20))return A.c(t,q)
n.d.a3(t[q])
n.at=!0
return new A.h(n.gl(),u.E)}t=B.d.ah(a,3)
p=A.as(t,".","")
t=p.length===0
if(!t&&q>4)return n.F(4)
s=n.d
o=s.a
if(!t){t=n.r
if(!(q<20))return A.c(t,q)
o=n.e2(t[q],o,p)}if(isNaN(o))return n.F(0)
if(Math.abs(o)>9999999999e90)return n.F(1)
B.a.D(n.r,q,A.ba(o))
s.f=!0
return new A.h(n.gl(),u.E)},
$imp:1,
geJ(){return this.CW}}
A.kl.prototype={
gaA(){return 20-Math.max(0,B.b.C(this.b.length-8+6,7))},
gb9(){return 8+7*(20-this.gaA())},
ge8(){var t=this.c
return t===0?this.gb9():t-1},
bd(a){var t=this,s=B.b.k(a,t.gb9()+1)
t.c=s
if(s!==0||t.a.CW)return
s=t.a
if(s.ch)s.z=""
s.ch=!1},
aB(a){var t,s,r
A:{if(0===a){t=""
break A}t=this.b
s=t.length
if(a>s){t="43,33 "+B.d.ac(B.b.j(0),2,"0")
break A}r=a-1
if(!(r>=0&&r<s))return A.c(t,r)
r=t[r].gcZ()
t=r
break A}return new A.ce(a,t)},
e5(a){var t,s,r=this,q=r.a,p=q.Q
if(a===B.j&&p==="GTO"){q.Q="GTO."
return new A.h(q.gl(),u.E)}t=a.a
if(t>=10)return q.F(4)
if(p==="GTO"||p==="GTO."){q.Q=p+" "+t
return new A.h(q.gl(),u.E)}s=A.cs(B.a.gA(p.split(" ")))*10+t
q.Q=""
if(q.ay&&!B.d.a6(p,"GTO."))return r.e4(new A.bp(s))
if(s>r.gb9())return q.F(4)
r.c=s
q.z=""
t=u.E
return q.ay?new A.h(r.aB(s),t):new A.h(q.gl(),t)},
e4(a){var t,s,r,q,p=this
if(p.c>=99)return p.a.F(4)
t=p.gaA()
s=p.c
r=p.b
q=r.length
if(s>=q){B.a.O(r,A.bM(s-q,B.ba,!1,u.dB))
B.a.H(r,a)}else B.a.D(r,s,a)
if(p.gaA()<t)B.a.D(p.a.r,p.gaA(),0)
return new A.h(p.aB(++p.c),u.E)},
h4(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.a,d=e.Q
if(B.d.a6(d,"GTO"))return g.e5(a)
e.Q=""
t="g"===d
s=t
r=f
if(s){r=B.L===a
s=r
q=a
p=!0
o=!0}else{q=f
p=!1
o=!1
s=!1}if(s){e.Q="GTO"
return new A.h(e.gl(),u.E)}n="f"===d
s=n
if(s){m=!0
if(o)s=q
else{s=a
o=m
q=s}if(B.C!==s){if(o)s=q
else{s=a
o=m
q=s}s=B.K===s}else s=!0}else s=!1
if(s)return new A.h(g.aB(g.c),u.E)
if(n)if(p)s=r
else{if(o)s=q
else{s=a
q=s
o=!0}r=B.L===s
s=r}else s=!1
if(s){B.a.aE(g.b)
g.c=0
return new A.h(g.aB(0),u.E)}if(t){if(o)s=q
else{s=a
q=s
o=!0}s=B.ap===s}else s=!1
if(s)return e.gbR().e3(a)
l=f
if(t){if(o)s=q
else{s=a
q=s
o=!0}l=B.H===s
s=l
k=!0}else{k=!1
s=!1}if(s){e=g.ge8()
g.c=e
return new A.h(g.aB(e),u.E)}j=""===d
s=j
if(s)if(k)s=l
else{if(o)s=q
else{s=a
q=s
o=!0}l=B.H===s
s=l}else s=!1
if(s){e=B.b.k(g.c+1,g.gb9()+1)
g.c=e
return new A.h(g.aB(e),u.E)}if(j){m=!0
if(o)s=q
else{s=a
o=m
q=s}if(B.aa!==s){if(o)s=q
else{s=a
o=m
q=s}s=B.ab===s}else s=!0}else s=!1
if(s){e.Q=a.c
return new A.h(e.gl(),u.E)}i="STO"===d
s=i
if(!s)s="RCL"===d
else s=!0
if(s){if(o)s=q
else{s=a
q=s
o=!0}s=B.j===s}else s=!1
if(s){e.Q=d+"."
return new A.h(e.gl(),u.E)}if(i){m=!0
s=!0
if(o)h=q
else{h=a
o=m
q=h}if(B.S!==h){if(o)h=q
else{h=a
o=m
q=h}if(B.R!==h){if(o)h=q
else{h=a
o=m
q=h}if(B.Y!==h){if(o)s=q
else{s=a
o=m
q=s}s=B.T===s}}}}else s=!1
if(s){e.Q=d+a.c
return new A.h(e.gl(),u.E)}if(i)s=B.k===(o?q:a)
else s=!1
if(s){e=e.w
e.r=!e.r
return new A.h(g.aB(g.c),u.E)}return g.e4(new A.bK(d,a))},
aD(){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=f.a,c=d.CW&&f.c===0
d.CW=!1
d.as=""
if(c){d.ch=!1
return new A.h(d.gl(),u.E)}t=d.ch
s=f.c
if(s===0)s=1
f.c=s
r=f.b
q=r.length
if(s>q){d.z=""
f.bd(0)
return new A.h(d.gl(),u.E)}A:{p=s-1
if(!(p>=0))return A.c(r,p)
o=r[p]
r=o instanceof A.bp
n=r?o.a:e
if(r){d.z=""
s=f.gb9()
if(typeof n!=="number")return n.ca()
if(n>s)s=!(t&&n===f.gb9()+1)
else s=!1
if(s){if(!t)f.bd(f.c+1)
return d.F(4)}f.bd(n)
break A}m=o instanceof A.bK
l=e
r=!1
if(m){k=o.a
j=""===k
if(j){l=o.b
r=B.o===l}}else{k=e
j=!1}if(r){d.z=""
d.ch=!1
f.bd(s+1)
break A}i=e
r=!1
if(m)if("g"===k){if(j)i=l
else{l=o.b
i=l
j=!0}r=i===B.B||i===B.C}if(r){d.z=""
r=d.d
q=r.a
f.bd(s+((i===B.B?q<=r.b:q===0)?1:2))
break A}i=e
if(m){i=j?l:o.b
h=k}else h=e
if(m){g=d.dP(h,i)
if(t&&!d.ch)return g
f.bd(f.c+1)
if(g instanceof A.aV)return g}}return new A.h(d.gl(),u.E)}}
A.kA.prototype={
h2(a){var t,s,r,q=this.a,p=q.d,o=p.a,n=p.b,m=a.a,l=m<10,k=!l
if(!k||a===B.j){q.y=k
if(l)q.x=m
return new A.h(q.gl(),u.E)}A:{if(B.C===a){B.a.bj(q.r,0,20,0)
B.a.bj(q.gbe().b,0,21,1)
m=new A.ds()
l=q.w
m.f=l.f
m.r=l.r
q.w=m
p.a=p.b=p.c=p.d=p.e=0
p.f=!1
break A}if(B.B===a){m=new A.ds()
l=q.w
m.f=l.f
m.r=l.r
q.w=m
break A}if(B.H===a){B.a.bj(q.r,1,7,0)
p.a=p.b=p.c=p.d=0
p.f=!1
break A}if(B.L===a){q.ga7().c=0
break A}if(B.K===a){m=B.a.gB(B.c.bn(Math.abs(o),9).split("e"))
q.as=A.as(m,".","")
break A}if(B.t===a){if(q.y||Math.abs(o)>=1e10)return q.al(o)
return q.al(A.G(A.hl(o,q.x)))}if(B.z===a){m=q.w
t=-m.c
s=t*m.a*m.b/100
if(!isFinite(s)||Math.abs(s/360)>9999999999e90)return q.F(5)
p.d=o
p.c=s/365
return q.h7(s/360,!1,t)}if(B.x===a){r=q.w.cQ(o,q.x)
if(r==null)return q.F(5)
return q.cE(r.a,r.b)}if(B.y===a||B.w===a)return q.gbe().cU(a===B.w)
if(B.v===a||B.r===a||B.p===a){r=q.w.d0(a,o)
if(r==null)return q.F(5)
return q.cE(r.a,r.b)}if(B.A===a||B.u===a)return this.fk(a,n,o)
return q.F(4)}return new A.h(q.gl(),u.E)},
fk(a,b,c){var t,s,r,q,p,o,n,m,l,k,j=this.a,i=j.e,h=i.a0(b),g=i.a0(c)
if(h==null||g==null)return j.F(8)
t=i.f1(h,g)
if(t==null)return j.F(8)
s=j.w
r=s.d
q=a===B.u
if(q&&s.c<=0){i=t.a
p=t.b
s.a=i-1+p
s.e=1-(p===1?0:p)
return j.F(5)}if(!q&&s.b<=-200){s.a=t.a-1+t.b
i=r/2
s.e=100+i
s.b/=2
s.d=i
return j.F(5)}i=new A.kE(s,t,r)
if(q){p=t.a===1
if(p&&s.c+r/2*(1-t.b)===0)return j.F(0)
if(p){p=s.c
o=r/2
n=t.b
m=Math.max(-200,200*(100-p+o*n)/(p+o*(1-n))/n)}else m=2*A.oy(new A.kD(t,r,s))
if(!isFinite(m))return j.F(5)
i.$0()
i=A.ba(m)
s.b=i
p=j.d
p.f=!0
p.a3(i)
return new A.h(j.gl(),u.E)}l=t.eM(r,s.b)
k=l.a
if(isNaN(k))return j.F(5)
i.$0()
i=A.ba(k)
s.c=i
return j.cE(i,l.b)},
e3(a){var t,s,r,q,p,o,n,m,l,k,j,i=this.a,h=i.d,g=h.a,f=h.b
A:{if(B.ae===a||B.as===a){i.w.f=a===B.ae
break A}if(B.ar===a||B.aS===a){i.e.a=a===B.ar
break A}if(B.ap===a){t=i.ga7()
i.as="P-"+B.d.ac(B.b.j(t.gb9()),2,"0")+"   r-"+B.d.ac(B.b.j(t.gaA()),2,"0")
break A}if(B.K===a){h.a3(h.e)
i.at=!0
break A}if(B.A===a)return i.al(Math.sqrt(g))
if(B.u===a)return i.al(Math.exp(g))
if(B.r===a)return g<=0?i.F(0):i.al(Math.log(g))
if(B.p===a)return i.al(g<0?Math.ceil(g):Math.floor(g))
if(B.v===a)return i.al(A.aS(g,-(g<0?Math.ceil(g):Math.floor(g))))
if(B.aq===a){if(g<0||g>69||B.c.k(g,1)!==0)return i.F(0)
return i.al(A.P(B.c.N(g),null,u.S).J(0,1,new A.kC(),u.i))}if(B.x===a){t=g*12
if(Math.abs(t)>9999999999e90)return i.F(1)
h.a=i.w.a=t
i.at=h.f=!1
break A}if(B.z===a){i.w.b=A.ba(g/12)
h.a=i.w.b
i.at=h.f=!1
break A}if(B.y===a)return i.gbe().cD(B.i5)
if(B.t===a)return i.gbe().cD(B.i7)
if(B.w===a)return i.gbe().cD(B.i9)
if(B.J===a||B.k===a){t=i.e
s=t.a0(f)
if(s==null)return i.F(8)
if(a===B.k){r=t.a0(g)
if(r==null)return i.F(8)
t=B.b.C(r.ba(s).a,864e8)
q=Math.min(A.T(s),30)
p=q===30?Math.min(A.T(r),30):A.T(r)
return i.h6(t,(A.Y(r)-A.Y(s))*360+(A.W(r)-A.W(s))*30+p-q)}if(B.c.k(g,1)!==0||Math.abs(g)>1e6)return i.F(8)
o=s.cg(A.i2(B.c.N(g),0,0).a)
if(!(!o.bk($.mZ())&&!o.aS($.n0())))return i.F(8)
h=t.a?new A.y(A.T(o),A.W(o)):new A.y(A.W(o),A.T(o))
n=(h.a*1e6+h.b*1e4+A.Y(o))/1e6
if(i.ch)i.CW=!0
m=B.c.bD(n,6)
i.as=B.d.Y(m,0,m.length-4)+"."+A.Y(o)+"  "+A.mx(o)
return i.e6(n,!0)}if(B.al===a)return this.e0(-1)
if(B.ac===a||B.a0===a||B.a_===a||B.ad===a||B.j===a){l=new A.fl(i.r).cd(a,g)
k=a===B.a0||a===B.a_
t=l.a
if(isFinite(t)){j=l.b
j=(j==null?null:isFinite(j))===!1}else j=!0
if(j)return i.F(2)
if(k){h.d=h.c
h.c=f}return i.e7(t,2,k,l.b)}if(B.B===a||B.C===a){i.as=(a===B.B?g<=f:g===0)?"1":"0"
break A}if(B.o===a){i.CW=i.ch
break A}return i.F(4)}return new A.h(i.gl(),u.E)},
e0(a){var t=this.a,s=t.r,r=t.d
new A.fl(s).cO(r.a,r.b,a)
r.e=r.a
r.a=s[1]
r.f=!1
return new A.h(t.gl(),u.E)}}
A.kE.prototype={
$0(){var t=this.a,s=this.b.b
t.a=s===1?0:s
t.e=100+this.c/2},
$S:30}
A.kD.prototype={
$1(a){return this.a.eM(this.b,a*200).a-this.c.c},
$S:0}
A.kC.prototype={
$2(a,b){return A.t(a)*(A.D(b)+1)},
$S:9}
A.cd.prototype={}
A.bp.prototype={
gcZ(){return"43,33 "+B.d.ac(B.b.j(this.a),2,"0")}}
A.bK.prototype={
gcZ(){var t=B.eY.i(0,this.a),s=this.b,r=s.a
s=r<10?r:B.eX.i(0,s)
r=u.hc
return new A.K(new A.b6(A.i([t,s==null?null:B.b.j(s)],u.d4),r),r.h("k(e.E)").a(new A.jm()),r.h("K<e.E>")).W(0," ")}}
A.jm.prototype={
$1(a){return A.az(a).length!==0},
$S:33}
A.km.prototype={
hT(a,b){if(a===b)return 0
return this.cF(a,b,0,1023).b},
cF(a,b,c,d){var t,s,r,q,p,o,n,m,l=this
if(d<=0||c>80)throw A.d(B.M)
t=(a+b)/2
s=(b-a)/2
if(t===a||t===b)throw A.d(B.M)
r=l.a.$1(t)
q=B.a.J(B.eA,new A.d1(r*0.4179591836734694,r*0.20948214108472782),new A.kn(l,s,t),u.f2)
p=s*q.b
if(!isFinite(p))A.C(B.e)
if(Math.abs(p-s*q.a)<=Math.max(1e-13,1e-11*Math.abs(p)))return new A.d4(d-1,p)
o=c+1
n=l.cF(a,t,o,d-1)
m=l.cF(t,b,o,n.a)
return new A.d4(m.a,n.b+m.b)}}
A.kn.prototype={
$2(a,b){var t,s,r,q,p
u.f2.a(a)
u.ga.a(b)
t=this.b*b.a
s=this.c
r=this.a.a
q=r.$1(s-t)
s=r.$1(s+t)
if(typeof q!=="number")return q.p()
if(typeof s!=="number")return A.aq(s)
p=q+s
return new A.d1(a.a+b.c*p,a.b+b.b*p)},
$S:120}
A.kH.prototype={
a3(a){var t=this
if(t.f){t.d=t.c
t.c=t.b
t.b=t.a}t.a=a
t.f=!0}}
A.aj.prototype={
bS(a,b){var t=a+b,s=Math.max(Math.abs(a),Math.abs(b))
return isFinite(t)&&Math.abs(t)<=4e-16*s?0:t},
d3(a,b){var t,s,r,q,p=this,o=p.b
if(o===1){if(b<0){o=p.a
o=o===(a-o)*b}else o=!1
if(o)return a
return p.bS(p.a,a/(1+b))}if(Math.abs(b)<1e-14)return p.bS(a,p.a*o)
t=1+b
s=1/t
if(b<0){r=p.a
q=J.J(r)===J.J(a)||a===0?r-a*b/t:(r-(a-r)*b)/t
if(q===0)return a
return p.bS(a,q*A.mo(s,o))}return p.bS(a*Math.pow(s,o),p.a*A.mo(s,o))}}
A.fg.prototype={
bq(a){var t=this.a,s=t-(t<0?Math.ceil(t):Math.floor(t))
return this.r?Math.pow(1+a,s):1+s*a},
bb(a){var t=this.a
t=t<0?Math.ceil(t):Math.floor(t)
return Math.pow(1+a,-t)},
bx(a){var t,s,r=this
if(a===0){t=r.a
return t<0?Math.ceil(t):Math.floor(t)}if(Math.abs(a)<0.00001){t=r.a
t=A.cA(a,-(t<0?Math.ceil(t):Math.floor(t)))
s=r.f?1+a:1
return-t/a*s}t=r.bb(a)
s=r.f?1+a:1
return(1-t)/a*s},
aZ(a){var t=this.a
t=t<0?Math.ceil(t):Math.floor(t)
return Math.pow(1+a,t)},
b7(a){var t,s=this.a
s=A.cA(a,s<0?Math.ceil(s):Math.floor(s))
t=this.f?1+a:1
return s/a*t},
cT(a){var t=this,s=t.c*t.bq(a)
if(a<0)return s*t.aZ(a)+t.d*t.b7(a)+t.e
return s+t.d*t.bx(a)+t.e*t.bb(a)}}
A.kI.prototype={
a3(a){var t=this
if(t.f){t.d=t.c
t.c=t.b
t.b=t.a}t.a=a
t.f=!0}}
A.ai.prototype={
bI(a,b){var t=a+b,s=Math.max(Math.abs(a),Math.abs(b))
return isFinite(t)&&Math.abs(t)<=4e-16*s?0:t},
d3(a,b){var t,s,r,q,p=this,o=p.b
if(o===1)return p.bI(p.a,a/(1+b))
if(Math.abs(b)<1e-14)return p.bI(a,p.a*o)
t=1+b
s=1/t
if(b<0){r=p.a
q=J.J(r)===J.J(a)||a===0?r-a*b/t:(r-(a-r)*b)/t
if(q===0)return a
return p.bI(a,q*A.mn(s,o))}return p.bI(a*Math.pow(s,o),p.a*A.mn(s,o))}}
A.fh.prototype={
bq(a){var t=this.a,s=t-(t<0?Math.ceil(t):Math.floor(t))
return this.r?Math.pow(1+a,s):1+s*a},
bb(a){var t=this.a
t=t<0?Math.ceil(t):Math.floor(t)
return Math.pow(1+a,-t)},
bx(a){var t,s,r=this
if(a===0){t=r.a
return t<0?Math.ceil(t):Math.floor(t)}if(Math.abs(a)<0.00001){t=r.a
t=A.cz(a,-(t<0?Math.ceil(t):Math.floor(t)))
s=r.f?1+a:1
return-t/a*s}t=r.bb(a)
s=r.f?1+a:1
return(1-t)/a*s},
aZ(a){var t=this.a
t=t<0?Math.ceil(t):Math.floor(t)
return Math.pow(1+a,t)},
b7(a){var t,s=this.a
s=A.cz(a,s<0?Math.ceil(s):Math.floor(s))
t=this.f?1+a:1
return s/a*t},
cT(a){var t=this,s=t.c*t.bq(a)
if(a<0)return s*t.aZ(a)+t.d*t.b7(a)+t.e
return s+t.d*t.bx(a)+t.e*t.bb(a)}}
A.F.prototype={
a_(){return"ScientificKey."+this.b}}
A.fl.prototype={
cO(a,b,c){var t=u.i,s=A.bv(A.i([1,a,A.aB(a,a),b,A.aB(b,b),A.aB(a,b)],u.n),0,t),r=A.v(s)
r=A.c9(s,r.h("a(e.E)").a(new A.kK(this,c)),r.h("e.E"),t)
s=A.v(r)
t=A.c9(r,s.h("a(e.E)").a(A.qW()),s.h("e.E"),t)
t=A.x(t,A.v(t).h("e.E"))
t.$flags=1
B.a.b_(this.a,1,7,t)},
cd(a,b){var t,s,r,q,p,o=this.a,n=o[1],m=o[2],l=o[4]
if(a===B.ad)return new A.y(o[6]/m,null)
if(n===0)return B.b7
t=new A.kL(n)
s=t.$3(o[3],m,m)
r=t.$3(o[5],l,l)
q=t.$3(o[6],m,l)
p=q/Math.sqrt(s*r)
A:{if(B.ac===a){o=new A.y(m/n,l/n)
break A}if(B.j===a){o=n-1
o=new A.y(Math.sqrt(s/o),Math.sqrt(r/o))
break A}if(B.a0===a){o=new A.y(m/n+s/q*(b-l/n),p)
break A}if(B.a_===a){o=new A.y(l/n+q/s*(b-m/n),p)
break A}o=B.b7
break A}return o}}
A.kK.prototype={
$1(a){var t,s
u.W.a(a)
t=this.a.a
s=a.a+1
if(!(s>=0&&s<20))return A.c(t,s)
return A.aS(t[s],a.b*this.b)},
$S:15}
A.kL.prototype={
$3(a,b,c){var t=this.a
return A.aS(A.aB(a,t),-A.aB(b,c))/t},
$S:121}
A.fk.prototype={
cO(a,b,c){var t,s=u.i,r=A.bv(A.i([1,a,a*a,b,b*b,a*b],u.n),0,s),q=A.v(r)
s=A.c9(r,q.h("a(e.E)").a(new A.kJ(this,c)),q.h("e.E"),s)
s=A.x(s,A.v(s).h("e.E"))
s.$flags=1
t=s
if(B.a.X(t,A.qX()))return!1
B.a.b_(this.a,1,7,t)
return!0},
cd(a,b){var t,s,r,q,p=this.a,o=p[1],n=p[2],m=p[4]
if(a===B.ad)return new A.y(p[6]/n,null)
if(o<1)return B.b7
t=p[3]-n*n/o
s=p[5]-m*m/o
r=p[6]-n*m/o
q=r/Math.sqrt(t*s)
A:{if(B.ac===a){p=new A.y(n/o,m/o)
break A}if(B.j===a){p=o-1
p=new A.y(Math.sqrt(t/p),Math.sqrt(s/p))
break A}if(B.a0===a){p=new A.y(n/o+t/r*(b-m/o),q)
break A}if(B.a_===a){p=new A.y(m/o+r/t*(b-n/o),q)
break A}p=B.b7
break A}return p}}
A.kJ.prototype={
$1(a){var t,s
u.W.a(a)
t=this.a.a
s=a.a+1
if(!(s>=0&&s<80))return A.c(t,s)
return t[s]+a.b*this.b},
$S:15}
A.m8.prototype={
$1(a){return Math.exp((A.D(a)-160)/16)-1},
$S:18}
A.mc.prototype={
$1(a){var t,s,r,q=this
A.t(a)
t=q.b.$1(a)
s=q.a
r=s.a
if(t===0)B.a.H(q.c,new A.d3(a,a))
if(r!=null&&J.J(r.a)*J.J(t)<0)B.a.H(q.c,new A.d3(r.b,a))
s.a=isNaN(t)?null:new A.ej(t,a)},
$S:122}
A.mb.prototype={
$3(a,b,c){var t,s=(a+b)/2,r=this.a,q=r.$1(s)
if(q===0||c===0||s===a||s===b)return s
t=c-1
return J.J(q)===J.J(r.$1(a))?this.$3(s,b,t):this.$3(a,s,t)},
$S:25}
A.m9.prototype={
$1(a){u.cY.a(a)
return this.a.$3(a.a,a.b,90)},
$S:123}
A.ma.prototype={
$2(a,b){A.t(a)
A.t(b)
return Math.abs(a)<Math.abs(b)?a:b},
$S:8}
A.e_.prototype={
geN(){var t,s,r=this.a.a,q=r.i(0,B.Q)
q.toString
q=J.n(q,1)
t=r.i(0,B.n)
t.toString
if(1+q/100/J.n(t,1)<=0)throw A.d(B.X)
q=r.i(0,B.n)
q.toString
q=J.n(q,1)
t=r.i(0,B.n)
t.toString
if(q===J.n(t,0)){q=r.i(0,B.Q)
q.toString
q=J.n(q,1)
r=r.i(0,B.n)
r.toString
r=q/(100*J.n(r,0))}else{q=r.i(0,B.Q)
q.toString
q=J.n(q,1)
t=r.i(0,B.n)
t.toString
t=J.n(t,1)
s=r.i(0,B.n)
s.toString
s=J.n(s,1)
r=r.i(0,B.n)
r.toString
r=A.cr(q/100/t,s/J.n(r,0))}return r},
b1(a5){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=this,a3=a2.a.a,a4=a3.i(0,B.Q)
a4.toString
t=J.n(a4,0)
a4=a3.i(0,B.Q)
a4.toString
s=J.n(a4,2)
a4=a3.i(0,B.Q)
a4.toString
r=J.n(a4,3)
a4=a3.i(0,B.Q)
a4.toString
q=J.n(a4,4)
p=new A.l1(a2)
o=new A.kZ(t,p)
if(a5===1){n=A.i([s,t*r,q],u.n)
if(!B.a.X(n,new A.l_())||!B.a.X(n,new A.l0()))throw A.d(B.X)
if(t===0)throw A.d(B.X)
a4=a3.i(0,B.Z)
a4.toString
m=J.a6(J.Z(a4),1)?s+r:s
a4=a3.i(0,B.Z)
a4.toString
l=J.a6(J.Z(a4),1)?q:q+r
if(r===0||t===1){if(m*l>=0)throw A.d(B.X)
k=-(m+l)/m
a4=a3.i(0,B.n)
a4.toString
a4=J.n(a4,0)
j=a3.i(0,B.n)
j.toString
i=a4/(t*J.n(j,1))
A:{if(1===i){a4=k
break A}if(Math.abs(k)<0.5){a4=A.cr(k,i)
break A}a4=Math.pow(-l/m,i)-1
break A}if(!isFinite(a4)||a4<=-1)throw A.d(B.X)
a3=a3.i(0,B.n)
a3.toString
return A.al(100*J.n(a3,1)*a4)}h=a2.fY(new A.l2(t,s,r,p,q,o),t,m,r,l)
a4=a3.i(0,B.n)
a4.toString
a4=J.n(a4,1)
j=a3.i(0,B.n)
j.toString
j=J.n(j,0)
a3=a3.i(0,B.n)
a3.toString
return A.al(100*a4*A.cr(h,j/J.n(a3,1)))}g=a2.geN()
f=t*A.d9(g)
e=Math.exp(-f)
a3=p.$1(g)
a4=A.eA(g,t)
if(typeof a3!=="number")return a3.q()
d=a3*a4
B:{c=0===a5
if(c&&g===0){a3=-(s+q)/r
break B}if(c){b=a2.bP(s,r,g)
k=-(s+q)*g/b
a=Math.abs(k)<0.5?A.d9(k):Math.log(a2.bP(-q,r,g)/b)
a3=a/A.d9(g)
break B}a0=2===a5
if(a0&&g<0){a3=a2.fo(q,r,g,t)
break B}if(a0){a3=-(q*e+r*d)
break B}a1=3===a5
if(a1&&f>=0){a3=-(q*e+s)/d
break B}if(a1){a3=Math.exp(f)
a4=o.$1(g)
if(typeof a4!=="number")return A.aq(a4)
a4=-(q+s*a3)/a4
a3=a4
break B}if(4===a5&&g>0){a3=a2.fd(s,r,g,t)
break B}a3=Math.exp(f)
a4=o.$1(g)
if(typeof a4!=="number")return A.aq(a4)
a4=-s*a3-r*a4
a3=a4
break B}if(!isFinite(a3))throw A.d(B.X)
return A.al(a3)},
fY(a,b,c,d,e){var t,s
u.e.a(a)
try{t=A.oz(a)
return t}catch(s){if(A.c_(s) instanceof A.aN){if(b<2||B.c.k(b,1)!==0||b>=9007199254740992)throw s}else throw s}try{t=new A.dj(A.i([new A.bU(c,1),new A.bU(d,B.c.N(b)-1),new A.bU(e,1)],u.cM)).cY()
return t/100}catch(s){if(A.c_(s) instanceof A.aN)throw A.d(B.X)
else throw s}},
bP(a,b,c){var t,s,r=a*c,q=this.a.a,p=q.i(0,B.Z)
p.toString
t=J.a6(J.Z(p),1)?b*(1+c):b
if(J.J(r)===J.J(t)||r===0||t===0)return r+t
p=q.i(0,B.n)
p.toString
p=J.n(p,1)
q=q.i(0,B.n)
q.toString
if(p===J.n(q,0))return this.fW(a,b)
s=r+t
return Math.abs(s)<=4e-16*Math.max(Math.abs(r),Math.abs(t))?0:s},
fW(a,b){var t,s,r,q,p,o,n,m,l,k,j,i=null,h=this.a.a,g=h.i(0,B.Q)
g.toString
g=J.n(g,1)
t=h.i(0,B.n)
t.toString
s=u.eB
r=A.x(new A.l(A.i([a,b,g,J.n(t,0)],u.n),u.bH.a(new A.kN()),s),s.h("r.E"))
g=A.o(r)
q=new A.l(r,g.h("b(1)").a(new A.kO()),g.h("l<1,b>")).J(0,0,B.dq,u.S)
p=A.V(10).ad(q)
t=g.h("l<1,E>")
o=A.x(new A.l(r,g.h("E(1)").a(new A.kP(q)),t),t.h("r.E"))
g=o.length
t=g===4
n=i
m=i
l=i
if(t){if(0>=g)return A.c(o,0)
k=o[0]
if(1>=g)return A.c(o,1)
n=o[1]
if(2>=g)return A.c(o,2)
m=o[2]
if(3>=g)return A.c(o,3)
l=o[3]}else k=i
if(!t)throw A.d(A.mA("Pattern matching error"))
j=A.V(100).q(0,l)
h=h.i(0,B.Z)
h.toString
g=(J.a6(J.Z(h),1)?k.p(0,n):k).q(0,m).p(0,n.q(0,j))
t=p.q(0,j)
return g.eQ(0)/t.eQ(0)},
fo(a,b,c,d){var t=this.bP(a,-b,c)
if(t===0)return-a
return t*A.eA(c,d)-a},
fd(a,b,c,d){var t=this.bP(a,b,c)
if(t===0)return-a
return-(a+t*(A.cr(c,d)/c))},
hq(){var t,s,r,q,p,o,n,m=this.a,l=m.a,k=l.i(0,B.aj)
k.toString
t=J.a5(k)
s=B.c.a2(t.i(k,0))
r=B.c.a2(t.i(k,1))
if(r<s)throw A.d(B.W)
q=m.gi3()
m=l.i(0,B.Q)
m.toString
p=q.$1(J.n(m,3))
o=this.geN()
m=A.P(r,new A.kQ(),u.S)
l=l.i(0,B.Q)
l.toString
n=m.J(0,new A.d5(q.$1(J.n(l,2)),0,0),new A.kR(this,q,o,p,s),u.c_)
t.aL(k,2,A.i([n.a,n.c,n.b],u.n))},
hE(a){var t,s,r,q
if(a<=-1)throw A.d(B.X)
t=this.a
s=t.a.i(0,B.P)
s.toString
r=A.P(t.e,new A.kS(this),u.S)
if(a<0){q=r.J(0,0,new A.kT(s,a),u.i)
t=J.Z(s)
if(typeof t!=="number")return t.p()
return t+q/(1+a)}t=J.Z(s)
s=r.J(0,0,new A.kU(s,a),u.i)
if(typeof t!=="number")return t.p()
return t+s},
hW(){var t,s,r=this.a,q=r.a.i(0,B.P)
q.toString
t=A.i([J.Z(q)],u.n)
s=u.i
B.a.O(t,A.P(r.e,new A.kV(q),s))
if(!B.a.X(t,new A.kW())||!B.a.X(t,new A.kX()))throw A.d(B.X)
r=A.bv(t,0,s)
t=A.v(r)
t=A.c9(r,t.h("+amount,frequency(a,b)(e.E)").a(new A.kY(q)),t.h("e.E"),u._)
r=A.x(t,A.v(t).h("e.E"))
return new A.dj(r).cY()}}
A.l1.prototype={
$1(a){var t=this.a.a.a.i(0,B.Z)
t.toString
return J.a6(J.Z(t),1)?1+a:1},
$S:0}
A.kZ.prototype={
$1(a){var t,s=this.a
if(!(a===0)){t=this.b.$1(a)
s=A.cr(a,s)
if(typeof t!=="number")return t.q()
s=t*s/a}return s},
$S:0}
A.l_.prototype={
$1(a){return A.t(a)>0},
$S:1}
A.l0.prototype={
$1(a){return A.t(a)<0},
$S:1}
A.l2.prototype={
$1(a){var t,s=this,r=s.a
if(a*r>0){t=s.d.$1(a)
if(typeof t!=="number")return A.aq(t)
return s.b+s.c*t*A.eA(a,r)+s.e*Math.exp(-r*A.d9(a))}r=Math.exp(r*A.d9(a))
t=s.f.$1(a)
if(typeof t!=="number")return A.aq(t)
return s.b*r+s.c*t+s.e},
$S:0}
A.kN.prototype={
$1(a){var t=B.c.c8(A.t(a)).split("e"),s=A.i(B.a.gB(t).split("."),u.s),r=s.length===1?0:B.a.gA(s).length,q=A.cs(B.a.gA(t))
return new A.eh(A.e6(B.a.aT(s),null),r-q)},
$S:124}
A.kO.prototype={
$1(a){return u.b_.a(a).b},
$S:125}
A.kP.prototype={
$1(a){u.b_.a(a)
return a.a.q(0,A.V(10).ad(this.a-a.b))},
$S:126}
A.kQ.prototype={
$1(a){return A.D(a)+1},
$S:3}
A.kR.prototype={
$2(a,b){var t,s,r,q,p,o=this
u.c_.a(a)
A.D(b)
if(b===1){t=o.a.a.a.i(0,B.Z)
t.toString
t=J.a6(J.Z(t),1)}else t=!1
s=t?0:o.b.$1(-a.a*o.c)
r=o.d-s
t=A.al(o.b.$1(a.a+r))
q=b>=o.e
p=q?r:0
q=q?s:0
return new A.d5(t,a.b+q,a.c+p)},
$S:127}
A.kS.prototype={
$1(a){A.D(a)
return this.a.a.e-a},
$S:3}
A.kT.prototype={
$2(a,b){var t,s,r,q,p,o
A.t(a)
t=this.a
s=2*A.D(b)
r=J.a5(t)
q=r.i(t,s-1)
p=r.i(t,s)
if(p===1)return q+a/(1+this.b)
t=this.b
o=q-(a-q)*t
if(o===0)return a
return a+o*A.eA(t,p)},
$S:9}
A.kU.prototype={
$2(a,b){var t,s,r,q,p,o,n
A.t(a)
t=this.a
s=2*A.D(b)
r=J.a5(t)
q=r.i(t,s)
p=this.b
o=Math.exp(-q*A.d9(p))
n=A.eA(p,q)
return a*o+r.i(t,s-1)*n},
$S:9}
A.kV.prototype={
$1(a){return J.n(this.a,2*A.D(a)+1)},
$S:18}
A.kW.prototype={
$1(a){return A.t(a)<0},
$S:1}
A.kX.prototype={
$1(a){return A.t(a)>0},
$S:1}
A.kY.prototype={
$1(a){var t
u.W.a(a)
t=a.a
t=t===0?1:B.c.N(J.n(this.a,t*2))
return new A.bU(a.b,t)},
$S:128}
A.ax.prototype={
a_(){return"ScientificTool."+this.b}}
A.cJ.prototype={
a_(){return"Family."+this.b}}
A.bO.prototype={
a_(){return"Output."+this.b}}
A.cS.prototype={
a_(){return"Modifier."+this.b}}
A.q.prototype={
a_(){return"Profile."+this.b},
geF(){var t,s=this.d
A:{if(B.m===s||B.i===s){t=15
break A}if(B.q===s){t=23
break A}t=null}return t},
ghR(){var t,s=this
A:{if(B.b1===s||B.b3===s||B.b6===s||B.b0===s||B.b5===s||B.b2===s||B.b_===s){t=B.f4
break A}t=B.cw
break A}return t},
geB(){return A.af(this).v(0,B.I)&&this!==B.bF&&this!==B.b5}}
A.cT.prototype={}
A.cD.prototype={}
A.cg.prototype={}
A.aI.prototype={
hF(a,b,c){var t,s,r,q,p,o,n,m,l,k,j=this.c
if(j==null)return this.b
t=j.b
s=j.c
if(a===B.fm)return A.bi(j.gc3())+"\\angle "+A.bi(Math.atan2(s,t)/b.d)
if(s!==0){r=t===0
q=r?"":A.bi(t)
if(s<0)r="-"
else r=r?"":"+"
p=Math.abs(s)
p=p===1?"":A.bi(p)
return q+r+p+"i"}if(a===B.bA){r=j.a
o=r==null?null:r.eA()
if(o!=null)return o
n=A.rv(t,r)
return n===A.bi(t)?c.d5(j):n}if(a===B.cB&&Math.abs(t)<=9999999.999722222){m=B.c.a2(Math.abs(t)*36e4)
r=t<0?"-":""
return r+B.b.C(m,36e4)+"^{\\circ}"+B.b.k(B.b.C(m,6000),60)+"'"+A.bi(B.b.k(m,6000)/100)+"''"}if(a===B.cC&&t!==0){l=A.cs(B.a.gA(B.c.c8(t).split("e")))
k=l-B.b.k(l,3)
if(k>=-321)return A.bi(t/Math.pow(10,k))+"\\times10^{"+k+"}"}return c.d5(j)}}
A.l5.prototype={
ia(a){var t,s,r,q,p,o,n,m,l,k,j=this
if(j.Q instanceof A.cD&&j.r.length!==0)j.eo()
p=j.Q
t=null
o=p instanceof A.aI
n=null
if(o){n=p.c
m=n
m=m!=null}else m=!1
if(m){l=o?n:p.c
t=l==null?u.Y.a(l):l
try{s=null
r=a
A:{if("add"===r){s=j.z.p(0,t).ai()
break A}if("subtract"===r){s=j.z.a1(0,t).ai()
break A}if("store"===r){s=t
break A}s=A.C(B.ag)}j.z=s}catch(k){s=A.c_(k)
if(s instanceof A.at){q=s
j.Q=new A.cg(q)}else throw k}}},
di(a){var t=this,s=a.length
if(s>300){t.Q=B.di
return}t.r=a
t.w=s
t.f=B.aD
t.Q=B.ao},
hS(a,b){var t,s,r,q,p,o=this,n=o.Q
if(n instanceof A.aI){if(B.hy.v(0,b))t=n.a?"MatAns":"Ans"
else t=""
o.di(t)}A:{s="E"===b
if(s&&o.w===0){t="1E"
break A}if(s){t=A.bd("[0-9.]",!0)
r=o.r
q=o.w-1
if(!(q>=0&&q<r.length))return A.c(r,q)
q=r[q]
t=!t.b.test(q)}else t=!1
if(t){t="\xd71E"
break A}t=b
break A}r=o.r
q=t.length
if(r.length+q>300){o.Q=B.di
return}p=o.w
o.r=B.d.c5(r,p,p,t)
o.w+=q
o.Q=B.ao},
bA(a){var t=this,s=t.w=B.b.cW(t.w+a,0,t.r.length)
if(s>0&&B.d.dv(t.r,"\u207b\xb9",s-1))t.w=s+B.b.gaq(a)
t.Q=B.ao},
ep(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this
try{t=B.d.bw("(",f.r).gn(0)-B.d.bw(")",f.r).gn(0)
m=t
if(typeof m!=="number")return m.ca()
if(m>0){m=t
if(typeof m!=="number")return m.f0()
m=m<=20}else m=!1
if(m){m=f.r+B.d.q(")",t)
f.r=m
f.w=m.length}m=new A.ih(A.pg(f.r))
l=m.au(m.aQ(),0)
k=m.gt()
j=B.b8.v(0,k)&&m.bu(k)?A.aF(k,A.i([l,m.au(m.aQ(),0)],u.k)):l
if(m.gt().length!==0)A.C(B.l)
s=j
r=f.fm(s,a)
q=r.c
p=null
if(q instanceof A.p){p=q
if(!isFinite(p.b))A.C(B.e)
if(!isFinite(p.c))A.C(B.e)
if(!isFinite(p.gc3()))A.C(B.e)
f.y=f.x
f.x=p}f.Q=r
o=A.i([f.r],u.s)
m=f.at
i=A.o(m)
h=i.h("K<1>")
J.oY(o,A.pM(new A.K(m,i.h("k(1)").a(new A.l7(f)),h),29,h.h("e.E")))
f.at=o
return new A.h(r,u.co)}catch(g){o=A.c_(g)
if(o instanceof A.at){n=o
f.Q=new A.cg(n)
return new A.aV(n,u.b5)}else throw g}},
eo(){return this.ep(!1)},
fm(a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.a,d=A.af(e).v(0,B.O)?B.fo:B.fn,c=e.d===B.m,b=c&&A.af(e).v(0,B.N),a=e.geF(),a0=c?3:4,a1=B.dk.v(0,e),a2=new A.i3(g.c,a1,b,d,a,a0,g.e,g.x,g.y,g.z)
if(a3.gdn()){d=a2
b=g.as
a=d.e
a0=d.f
a0=new A.cO(d.r,a,a0)
s=new A.f_(d,a0,b).an(a3)
d=s instanceof A.aG
r=d?s.a:f
if(d)return new A.aI(!1,"",r)
d=s instanceof A.a7
q=d?s:f
if(d){p=a0.eH(q)
e=a0.dV(p.c,p.b)
d=g.as
c=u.z
c=A.nu(c,c)
c.O(0,d)
c.D(0,B.ct,p)
g.as=A.nk(c,u.B,u.o)
return new A.aI(!0,e,f)}}d=a3.a
if(B.hI.v(0,d)){e=a3.b
c=A.o(e)
b=c.h("l<1,p>")
o=A.x(new A.l(e,c.h("p(1)").a(new A.l6(a2)),b),b.h("r.E"))
e=a2.e
c=a2.f
n=new A.cO(a2.r,e,c)
return new A.aI(!1,d==="system"?n.f9(o):n.hB(o),f)}if(d==="bin"||d==="hex"||d==="oct"){b=a3.b
if(b.length!==1)throw A.d(B.l)
r=a2.b5(B.a.gB(b),f).ai()
A:{m="bin"===d
if(m&&c){d=B.fB
break A}if(m){d=B.fC
break A}if("oct"===d){d=B.fF
break A}d=B.fA
break A}l=d.a
k=d.b
j=r.S(e.geF()).eD()
e=$.ao()
i=e.ak(0,k-1)
c=j.bE(0,i.a1(0,e)).a1(0,j.bE(0,i)).K(0,j)
if(c!==0)throw A.d(B.a1)
return new A.aI(!1,"\\mathrm{"+B.d.ac(j.bE(0,e.ak(0,k).a1(0,e)).dm(0,l).toUpperCase(),d.c,"0")+"}_{"+l+"}",f)}if(B.b8.v(0,d)||a4){e=B.b8.v(0,d)?A.aF("-",a3.b):a3
e=A.k4(e,a2)
return new A.aI(!1,e.b1(B.b8.v(0,d)?d:"="),f)}if(a3.gdq()&&!a3.gd8()&&d!=="at")try{e=A.k4(a3,a2).gc7()
return new A.aI(!1,e,f)}catch(h){e=A.c_(h)
if(e instanceof A.at){t=e
if(t!==B.ag)throw h
return new A.aI(!1,a3.gc7(),f)}else throw h}return new A.aI(!1,"",a2.b5(a3,f).ai())}}
A.l7.prototype={
$1(a){return A.az(a)!==this.a.r},
$S:33}
A.l6.prototype={
$1(a){return this.a.b5(u.b.a(a),null).ai()},
$S:31}
A.I.prototype={
a_(){return"Worksheet."+this.b},
gcc(){A:{if(B.P===this){var t=49
break A}if(B.a7===this){t=100
break A}t=this.c.length
break A}return t},
eC(){var t,s,r,q,p,o,n=this,m=n.gcc(),l=J.cL(m,u.i)
for(t=n.d,s=t.length,r=B.a7===n,q=B.P===n,p=0;p<m;++p){A:{o=1
if(q&&p>0&&(p&1)===0)break A
if(r&&(p&1)===1)break A
o=p<s?t[p]:0
break A}l[p]=o}return l},
hY(a){var t,s,r=new A.l9()
A:{t=B.P===this
if(t&&a===0){s="CFo"
break A}if(t){s=(a&1)===1?"C":"F"
s=B.d.p(s,r.$1(B.b.C(a+1,2)))
break A}if(B.a7===this){s=(a&1)===0?"X":"Y"
s=B.d.p(s,r.$1(B.b.C(a,2)+1))
break A}s=this.c
if(!(a>=0&&a<s.length))return A.c(s,a)
s=s[a]
break A}return s}}
A.l9.prototype={
$1(a){return B.d.ac(B.b.j(a),2,"0")},
$S:14}
A.fp.prototype={
cX(a,b){var t=b.eC()
this.a.D(0,b,t)
return t},
i4(a){var t=this.a,s=t.i(0,B.f)
s.toString
if(J.b2(J.Z(s))===9)t=a
else{t=t.i(0,B.f)
t.toString
t=A.de(a,J.b2(J.Z(t)))}return t},
si1(a){this.b=A.D(a)},
shv(a){this.e=A.D(a)},
sf2(a){this.f=A.D(a)}}
A.l8.prototype={
$1(a){u.ca.a(a)
return new A.aW(a,a.eC(),u.cV)},
$S:129}
A.aN.prototype={};(function aliases(){var t=J.bL.prototype
t.f8=t.j
t=A.L.prototype
t.dB=t.ap
t=A.e.prototype
t.f7=t.aK
t.f6=t.i6
t.cf=t.bF})();(function installTearOffs(){var t=hunkHelpers._static_2,s=hunkHelpers._static_1,r=hunkHelpers._static_0,q=hunkHelpers._instance_1u,p=hunkHelpers.installStaticTearOff
t(J,"qv","pq",130)
s(A,"r1","qm",22)
s(A,"og","pW",3)
s(A,"qS","qV",20)
t(A,"qT","r3",131)
t(A,"qU","rk",132)
r(A,"mQ","ru",12)
s(A,"qW","ni",0)
s(A,"qX","p8",1)
s(A,"r7","r8",6)
q(A.eg.prototype,"gfM","fN",0)
q(A.ef.prototype,"ghn","ho",0)
q(A.cO.prototype,"gfp","dM",105)
q(A.f_.prototype,"ghJ","an",109)
q(A.fg.prototype,"gcS","cT",0)
q(A.fh.prototype,"gcS","cT",0)
q(A.fp.prototype,"gi3","i4",0)
p(A,"oq",2,null,["$1$2","$2"],["or",function(a,b){return A.or(a,b,u.H)}],89,0)
s(A,"rs","rw",6)
s(A,"rr","r2",6)
s(A,"rt","rC",6)
s(A,"ro","qP",6)
s(A,"rp","qQ",6)
s(A,"rq","qR",6)})();(function inheritance(){var t=hunkHelpers.mixin,s=hunkHelpers.inherit,r=hunkHelpers.inheritMany
s(A.Q,null)
r(A.Q,[A.ms,J.eU,A.dQ,J.dg,A.e,A.dk,A.X,A.ky,A.bx,A.dE,A.e4,A.dr,A.dX,A.dZ,A.dS,A.dT,A.dq,A.dJ,A.dv,A.a_,A.M,A.cQ,A.cB,A.cl,A.ch,A.aK,A.l3,A.jV,A.cP,A.jA,A.c7,A.dC,A.cN,A.ea,A.fr,A.dV,A.fx,A.lf,A.lw,A.be,A.fv,A.fy,A.es,A.L,A.ex,A.eK,A.eM,A.lk,A.a4,A.aD,A.br,A.ft,A.fb,A.dU,A.lh,A.iA,A.eT,A.aW,A.dK,A.cV,A.cG,A.bP,A.cw,A.ig,A.a2,A.e3,A.eP,A.h7,A.kv,A.h4,A.jS,A.h8,A.h9,A.hn,A.bk,A.im,A.eH,A.io,A.dj,A.hQ,A.aP,A.i3,A.f,A.f8,A.p,A.aa,A.ih,A.kq,A.fg,A.fh,A.cK,A.iM,A.eg,A.iN,A.ef,A.m,A.cO,A.f_,A.b5,A.ho,A.jY,A.fd,A.kk,A.dR,A.kz,A.cH,A.hp,A.fe,A.kl,A.kA,A.cd,A.km,A.kH,A.aj,A.kI,A.ai,A.fl,A.fk,A.e_,A.cT,A.l5,A.fp,A.aN])
r(J.eU,[J.eX,J.dw,J.dy,J.c4,J.c5,J.bI,J.bw])
r(J.dy,[J.bL,J.H,A.ca,A.dG])
r(J.bL,[J.fc,J.bC,J.b4])
s(J.eW,A.dQ)
s(J.jg,J.H)
r(J.bI,[J.cM,J.dx])
r(A.e,[A.bT,A.A,A.a3,A.K,A.bt,A.cj,A.dY,A.bz,A.bf,A.b6,A.c3,A.fq,A.fw,A.cp])
r(A.bT,[A.c2,A.ey])
s(A.e8,A.c2)
s(A.e7,A.ey)
s(A.dl,A.e7)
r(A.X,[A.dA,A.e0,A.eY,A.fo,A.fi,A.fu,A.dz,A.eF,A.bo,A.e2,A.fn,A.ci,A.eL])
r(A.A,[A.r,A.bs,A.dB,A.dD])
r(A.r,[A.dW,A.l,A.O,A.e9])
s(A.dn,A.a3)
s(A.dp,A.cj)
s(A.cF,A.bz)
s(A.cE,A.c3)
r(A.M,[A.a9,A.bg,A.bh])
r(A.a9,[A.y,A.bU,A.cY,A.eh,A.bm,A.cZ,A.ei,A.d_,A.ej,A.d0,A.d1,A.d2,A.ek,A.d3,A.bV,A.d4,A.b7])
r(A.bg,[A.ap,A.cn,A.d5,A.co,A.d6,A.el])
r(A.bh,[A.em,A.en,A.eo,A.ep,A.eq,A.er])
s(A.d8,A.cQ)
s(A.e1,A.d8)
s(A.dm,A.e1)
r(A.cB,[A.bq,A.du])
s(A.cC,A.ch)
r(A.cC,[A.ak,A.a0])
r(A.aK,[A.eS,A.eI,A.eJ,A.fm,A.lR,A.lT,A.lc,A.ld,A.lL,A.lM,A.m_,A.m0,A.lY,A.lZ,A.me,A.mf,A.k0,A.k2,A.kj,A.kh,A.ki,A.k6,A.k7,A.k8,A.kc,A.ka,A.k9,A.kd,A.kg,A.ke,A.kf,A.fI,A.fJ,A.fK,A.fY,A.fL,A.fM,A.fQ,A.fR,A.fS,A.fT,A.fU,A.fV,A.fW,A.fX,A.fN,A.fO,A.fP,A.ij,A.ik,A.is,A.it,A.lK,A.m1,A.lz,A.kw,A.lD,A.lE,A.lF,A.lG,A.lH,A.lC,A.lV,A.lX,A.h6,A.jT,A.jU,A.hc,A.hd,A.ha,A.hb,A.hk,A.hm,A.hj,A.h2,A.h3,A.h1,A.ir,A.ip,A.iq,A.hG,A.hH,A.hK,A.hL,A.hM,A.hN,A.hC,A.hE,A.hB,A.hD,A.hY,A.hS,A.hZ,A.hT,A.hX,A.i5,A.i6,A.i9,A.i4,A.i7,A.i8,A.ic,A.ia,A.ib,A.ie,A.m3,A.i_,A.i0,A.i1,A.ko,A.kp,A.iI,A.iH,A.iC,A.iD,A.iE,A.iG,A.iF,A.ii,A.ku,A.kt,A.ks,A.kr,A.lP,A.lQ,A.m6,A.m7,A.iz,A.ix,A.lN,A.lO,A.m4,A.m5,A.iy,A.iv,A.iK,A.iV,A.iW,A.iX,A.iY,A.iZ,A.jc,A.jd,A.je,A.j3,A.j4,A.j5,A.j6,A.iP,A.iR,A.lq,A.lt,A.lr,A.j0,A.j1,A.j8,A.j9,A.ja,A.iO,A.iQ,A.lo,A.ls,A.lp,A.jk,A.jl,A.jr,A.jo,A.jp,A.jq,A.jz,A.jy,A.jt,A.jx,A.ju,A.jv,A.jw,A.js,A.jL,A.jE,A.jF,A.jG,A.jH,A.jI,A.jJ,A.jK,A.jM,A.jR,A.jN,A.jO,A.jP,A.hq,A.hr,A.hw,A.hs,A.kF,A.kG,A.ht,A.hu,A.hx,A.hv,A.kD,A.jm,A.kK,A.kL,A.kJ,A.m8,A.mc,A.mb,A.m9,A.l1,A.kZ,A.l_,A.l0,A.l2,A.kN,A.kO,A.kP,A.kQ,A.kS,A.kV,A.kW,A.kX,A.kY,A.l7,A.l6,A.l9,A.l8])
s(A.bH,A.eS)
s(A.dL,A.e0)
r(A.fm,[A.fj,A.cy])
s(A.bb,A.cP)
r(A.eJ,[A.jh,A.lS,A.jB,A.jD,A.ll,A.lb,A.k1,A.k3,A.k5,A.kb,A.fH,A.h_,A.fZ,A.jW,A.il,A.h5,A.hI,A.hJ,A.hO,A.hA,A.hF,A.hR,A.hU,A.hV,A.hW,A.id,A.m2,A.iw,A.iu,A.iL,A.iJ,A.iU,A.j_,A.jf,A.j7,A.iT,A.ln,A.j2,A.jb,A.iS,A.lm,A.jn,A.jQ,A.hy,A.jZ,A.kB,A.hz,A.kC,A.kn,A.ma,A.kR,A.kT,A.kU])
s(A.c6,A.bb)
r(A.dG,[A.f0,A.au])
r(A.au,[A.eb,A.ed])
s(A.ec,A.eb)
s(A.bN,A.ec)
s(A.ee,A.ed)
s(A.aY,A.ee)
r(A.bN,[A.f1,A.f2])
r(A.aY,[A.f3,A.f4,A.f5,A.f6,A.f7,A.dH,A.dI])
s(A.d7,A.fu)
s(A.eZ,A.dz)
s(A.ji,A.eK)
s(A.jj,A.eM)
s(A.lj,A.lk)
r(A.eI,[A.le,A.hP,A.lA,A.kx,A.hf,A.hh,A.he,A.hg,A.kE])
r(A.bo,[A.dO,A.eQ])
r(A.cG,[A.h,A.aV])
r(A.ft,[A.av,A.cb,A.z,A.u,A.dM,A.f9,A.at,A.c1,A.bJ,A.aX,A.cW,A.cI,A.cX,A.F,A.ax,A.cJ,A.bO,A.cS,A.q,A.I])
r(A.aP,[A.bc,A.aO,A.ce])
s(A.ds,A.fg)
s(A.dt,A.fh)
r(A.b5,[A.aG,A.a7])
s(A.k_,A.hn)
r(A.cH,[A.bR,A.aA])
r(A.cd,[A.bp,A.bK])
r(A.cT,[A.cD,A.cg,A.aI])
t(A.ey,A.L)
t(A.eb,A.L)
t(A.ec,A.a_)
t(A.ed,A.L)
t(A.ee,A.a_)
t(A.d8,A.ex)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{b:"int",a:"double",ar:"num",j:"String",k:"bool",dK:"Null",B:"List",Q:"Object",ac:"Map",ab:"JSObject"},mangledNames:{},types:["a(a)","k(a)","a(+first,horizontal,second,vertical,weight(a,a,a,a,a))","b(b)","f(b)","f(f)","a(ar)","k(aa)","a(a,a)","a(a,b)","k(aj)","k(b)","j()","f(f,f)","j(b)","a(+(b,a))","k(+amount,frequency(a,b))","f(b,f,f)","a(b)","k(ai)","m(m)","f(+(b,f))","@(@)","k(u)","j(u)","a(a,a,b)","E(+digits,exponent(E,b))","aD(b)","f(p)","B<a>(@)","~()","p(aa)","a(a,@)","k(j)","k(+left,operation(a,av))","+(a,a)(+(a,a),b)","~(Q?,Q?)","a(aj)","a(a,aj)","a(a?,a)","e<+coefficient,power(a,b)>(b,b,a)","+scale,value(a,a)(+scale,value(a,a),+coefficient,power(a,b))","+coefficient,power(a,b)(+coefficient,power(a,b))","a?(b)","a(a,ai)","k(+(b,f))","k(m)","ac<j,j>(q)","~(+(b,+(I,b)))","b(b,b)","@(j)","j(a)","B<j>(+(b,k))","k(@)","+balance,elapsed,expense(a,a,a)(+balance,elapsed,expense(a,a,a),@)","aD?(b)","+accrued,fraction,price,redemption(a,a,a,a)(a)","a(a,k)","a(a,+amount,frequency(a,b))","B<b>(B<b>,+amount,frequency(a,b))","+amount,period(a,b)(b)","k(+amount,period(a,b))","+magnitude,value(a,a)(+magnitude,value(a,a),+amount,frequency(a,b))","+amount,period(a,b)(+amount,period(a,b))","+magnitude,value(a,a)(+magnitude,value(a,a),+amount,period(a,b))","a(a,a,a,b)","+first,horizontal,second,vertical,weight(a,a,a,a,a)(b)","p(f)","a(a(+first,horizontal,second,vertical,weight(a,a,a,a,a)))","b(f,f)","a(a,+first,horizontal,second,vertical,weight(a,a,a,a,a))","~(@,@)","0&()","b(aa)","a(aa)","a(p)","bP(bP,@)","a(a,a?,a,b)","a?(a)","E(f)","+denominator,numerator(E,E)?(E,E,E,E,E,E)","E(E)","j(aa)","j(cf)","+count,value(b,a)(+count,value(b,a),+left,operation(a,av))","aO(aO)","aP(aP)","E(b)","E(E,E)","0^(0^,0^)<ar>","a2(u)","@(@,j)","b(e<a>)","+changes,sign,sum(b,a,a)(+changes,sign,sum(b,a,a),a)","k(q)","q()","m()","+scale,value(a,a)(+scale,value(a,a),aj)","k(F)","a2(F)","k(z)","a2(z)","a2(m)","+scale,value(a,a)(+scale,value(a,a),ai)","j(j)","j(f)","ac<j,j>(a2)","k(b,b,k{reciprocal:k})","B<f>(b)","b5(aa)","k(b5)","p(aG)","aa(p)","aW<@,@>(aX)","ai(b)","a(ai)","+expression,value(j,a)(+expression,value(j,a),+left,operator(a,u))","+accrued,fraction,price,redemption(a,a,a,a)?(a)","aj(b)","b(a)","+gauss,kronrod(a,a)(+gauss,kronrod(a,a),+(a,a,a))","a(a,a,a)","~(a)","a(+left,right(a,a))","+coefficient,places(E,b)(a)","b(+coefficient,places(E,b))","E(+coefficient,places(E,b))","+balance,interest,principal(a,a,a)(+balance,interest,principal(a,a,a),b)","+amount,frequency(a,b)(+(b,a))","aW<I,B<a>>(I)","b(@,@)","b4(j,j)","j(j,j)","aD(+(I,b))","f(f,b)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.y&&a.b(c.a)&&b.b(c.b),"2;amount,frequency":(a,b)=>c=>c instanceof A.bU&&a.b(c.a)&&b.b(c.b),"2;amount,period":(a,b)=>c=>c instanceof A.cY&&a.b(c.a)&&b.b(c.b),"2;coefficient,places":(a,b)=>c=>c instanceof A.eh&&a.b(c.a)&&b.b(c.b),"2;coefficient,power":(a,b)=>c=>c instanceof A.bm&&a.b(c.a)&&b.b(c.b),"2;count,value":(a,b)=>c=>c instanceof A.cZ&&a.b(c.a)&&b.b(c.b),"2;denominator,numerator":(a,b)=>c=>c instanceof A.ei&&a.b(c.a)&&b.b(c.b),"2;digits,exponent":(a,b)=>c=>c instanceof A.d_&&a.b(c.a)&&b.b(c.b),"2;error,rate":(a,b)=>c=>c instanceof A.ej&&a.b(c.a)&&b.b(c.b),"2;expression,value":(a,b)=>c=>c instanceof A.d0&&a.b(c.a)&&b.b(c.b),"2;gauss,kronrod":(a,b)=>c=>c instanceof A.d1&&a.b(c.a)&&b.b(c.b),"2;left,operation":(a,b)=>c=>c instanceof A.d2&&a.b(c.a)&&b.b(c.b),"2;left,operator":(a,b)=>c=>c instanceof A.ek&&a.b(c.a)&&b.b(c.b),"2;left,right":(a,b)=>c=>c instanceof A.d3&&a.b(c.a)&&b.b(c.b),"2;magnitude,value":(a,b)=>c=>c instanceof A.bV&&a.b(c.a)&&b.b(c.b),"2;remaining,value":(a,b)=>c=>c instanceof A.d4&&a.b(c.a)&&b.b(c.b),"2;scale,value":(a,b)=>c=>c instanceof A.b7&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.ap&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;balance,elapsed,expense":(a,b,c)=>d=>d instanceof A.cn&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;balance,interest,principal":(a,b,c)=>d=>d instanceof A.d5&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;changes,sign,sum":(a,b,c)=>d=>d instanceof A.co&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;displayed,expression,result":(a,b,c)=>d=>d instanceof A.d6&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;operation,relative,right":(a,b,c)=>d=>d instanceof A.el&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"4;accrued,fraction,price,redemption":a=>b=>b instanceof A.em&&A.eC(a,b.a),"4;indicators,label,number,second":a=>b=>b instanceof A.en&&A.eC(a,b.a),"5;canStore,dayFirst,entry,precision,scientific":a=>b=>b instanceof A.eo&&A.eC(a,b.a),"5;first,horizontal,second,vertical,weight":a=>b=>b instanceof A.ep&&A.eC(a,b.a),"6;last,lift,t,x,y,z":a=>b=>b instanceof A.eq&&A.eC(a,b.a),"7;beginning,compoundStub,future,interest,payment,periods,present":a=>b=>b instanceof A.er&&A.eC(a,b.a)}}
A.qc(v.typeUniverse,JSON.parse('{"b4":"bL","fc":"bL","bC":"bL","rT":"ca","eX":{"k":[],"U":[]},"dw":{"U":[]},"dy":{"ab":[]},"bL":{"ab":[]},"H":{"B":["1"],"A":["1"],"ab":[],"e":["1"]},"eW":{"dQ":[]},"jg":{"H":["1"],"B":["1"],"A":["1"],"ab":[],"e":["1"]},"dg":{"N":["1"]},"bI":{"a":[],"ar":[],"aC":["ar"]},"cM":{"a":[],"b":[],"ar":[],"aC":["ar"],"U":[]},"dx":{"a":[],"ar":[],"aC":["ar"],"U":[]},"bw":{"j":[],"aC":["j"],"jX":[],"U":[]},"bT":{"e":["2"]},"dk":{"N":["2"]},"c2":{"bT":["1","2"],"e":["2"],"e.E":"2"},"e8":{"c2":["1","2"],"bT":["1","2"],"A":["2"],"e":["2"],"e.E":"2"},"e7":{"L":["2"],"B":["2"],"bT":["1","2"],"A":["2"],"e":["2"]},"dl":{"e7":["1","2"],"L":["2"],"B":["2"],"bT":["1","2"],"A":["2"],"e":["2"],"L.E":"2","e.E":"2"},"dA":{"X":[]},"A":{"e":["1"]},"r":{"A":["1"],"e":["1"]},"dW":{"r":["1"],"A":["1"],"e":["1"],"r.E":"1","e.E":"1"},"bx":{"N":["1"]},"a3":{"e":["2"],"e.E":"2"},"dn":{"a3":["1","2"],"A":["2"],"e":["2"],"e.E":"2"},"dE":{"N":["2"]},"l":{"r":["2"],"A":["2"],"e":["2"],"r.E":"2","e.E":"2"},"K":{"e":["1"],"e.E":"1"},"e4":{"N":["1"]},"bt":{"e":["2"],"e.E":"2"},"dr":{"N":["2"]},"cj":{"e":["1"],"e.E":"1"},"dp":{"cj":["1"],"A":["1"],"e":["1"],"e.E":"1"},"dX":{"N":["1"]},"dY":{"e":["1"],"e.E":"1"},"dZ":{"N":["1"]},"bz":{"e":["1"],"e.E":"1"},"cF":{"bz":["1"],"A":["1"],"e":["1"],"e.E":"1"},"dS":{"N":["1"]},"bf":{"e":["1"],"e.E":"1"},"dT":{"N":["1"]},"bs":{"A":["1"],"e":["1"],"e.E":"1"},"dq":{"N":["1"]},"b6":{"e":["1"],"e.E":"1"},"dJ":{"N":["1"]},"c3":{"e":["+(b,1)"],"e.E":"+(b,1)"},"cE":{"c3":["1"],"A":["+(b,1)"],"e":["+(b,1)"],"e.E":"+(b,1)"},"dv":{"N":["+(b,1)"]},"O":{"r":["1"],"A":["1"],"e":["1"],"r.E":"1","e.E":"1"},"y":{"a9":[],"M":[]},"bU":{"a9":[],"M":[]},"cY":{"a9":[],"M":[]},"eh":{"a9":[],"M":[]},"bm":{"a9":[],"M":[]},"cZ":{"a9":[],"M":[]},"ei":{"a9":[],"M":[]},"d_":{"a9":[],"M":[]},"ej":{"a9":[],"M":[]},"d0":{"a9":[],"M":[]},"d1":{"a9":[],"M":[]},"d2":{"a9":[],"M":[]},"ek":{"a9":[],"M":[]},"d3":{"a9":[],"M":[]},"bV":{"a9":[],"M":[]},"d4":{"a9":[],"M":[]},"b7":{"a9":[],"M":[]},"ap":{"bg":[],"M":[]},"cn":{"bg":[],"M":[]},"d5":{"bg":[],"M":[]},"co":{"bg":[],"M":[]},"d6":{"bg":[],"M":[]},"el":{"bg":[],"M":[]},"em":{"bh":[],"M":[]},"en":{"bh":[],"M":[]},"eo":{"bh":[],"M":[]},"ep":{"bh":[],"M":[]},"eq":{"bh":[],"M":[]},"er":{"bh":[],"M":[]},"dm":{"e1":["1","2"],"d8":["1","2"],"cQ":["1","2"],"ex":["1","2"],"ac":["1","2"]},"cB":{"ac":["1","2"]},"bq":{"cB":["1","2"],"ac":["1","2"]},"cl":{"N":["1"]},"du":{"cB":["1","2"],"ac":["1","2"]},"cC":{"ch":["1"],"A":["1"],"e":["1"]},"ak":{"cC":["1"],"ch":["1"],"A":["1"],"e":["1"]},"a0":{"cC":["1"],"ch":["1"],"A":["1"],"e":["1"]},"eS":{"aK":[],"bu":[]},"bH":{"aK":[],"bu":[]},"dL":{"X":[]},"eY":{"X":[]},"fo":{"X":[]},"aK":{"bu":[]},"eI":{"aK":[],"bu":[]},"eJ":{"aK":[],"bu":[]},"fm":{"aK":[],"bu":[]},"fj":{"aK":[],"bu":[]},"cy":{"aK":[],"bu":[]},"fi":{"X":[]},"bb":{"cP":["1","2"],"mu":["1","2"],"ac":["1","2"]},"dB":{"A":["1"],"e":["1"],"e.E":"1"},"c7":{"N":["1"]},"dD":{"A":["1"],"e":["1"],"e.E":"1"},"dC":{"N":["1"]},"c6":{"bb":["1","2"],"cP":["1","2"],"mu":["1","2"],"ac":["1","2"]},"a9":{"M":[]},"bg":{"M":[]},"bh":{"M":[]},"cN":{"pJ":[],"jX":[]},"ea":{"cf":[],"cR":[]},"fq":{"e":["cf"],"e.E":"cf"},"fr":{"N":["cf"]},"dV":{"cR":[]},"fw":{"e":["cR"],"e.E":"cR"},"fx":{"N":["cR"]},"ca":{"ab":[],"U":[]},"dG":{"ab":[]},"f0":{"ab":[],"U":[]},"au":{"aU":["1"],"ab":[]},"bN":{"L":["a"],"au":["a"],"B":["a"],"aU":["a"],"A":["a"],"ab":[],"e":["a"],"a_":["a"]},"aY":{"L":["b"],"au":["b"],"B":["b"],"aU":["b"],"A":["b"],"ab":[],"e":["b"],"a_":["b"]},"f1":{"bN":[],"L":["a"],"au":["a"],"B":["a"],"aU":["a"],"A":["a"],"ab":[],"e":["a"],"a_":["a"],"U":[],"L.E":"a","a_.E":"a"},"f2":{"bN":[],"L":["a"],"au":["a"],"B":["a"],"aU":["a"],"A":["a"],"ab":[],"e":["a"],"a_":["a"],"U":[],"L.E":"a","a_.E":"a"},"f3":{"aY":[],"L":["b"],"au":["b"],"B":["b"],"aU":["b"],"A":["b"],"ab":[],"e":["b"],"a_":["b"],"U":[],"L.E":"b","a_.E":"b"},"f4":{"aY":[],"L":["b"],"au":["b"],"B":["b"],"aU":["b"],"A":["b"],"ab":[],"e":["b"],"a_":["b"],"U":[],"L.E":"b","a_.E":"b"},"f5":{"aY":[],"L":["b"],"au":["b"],"B":["b"],"aU":["b"],"A":["b"],"ab":[],"e":["b"],"a_":["b"],"U":[],"L.E":"b","a_.E":"b"},"f6":{"aY":[],"mB":[],"L":["b"],"au":["b"],"B":["b"],"aU":["b"],"A":["b"],"ab":[],"e":["b"],"a_":["b"],"U":[],"L.E":"b","a_.E":"b"},"f7":{"aY":[],"L":["b"],"au":["b"],"B":["b"],"aU":["b"],"A":["b"],"ab":[],"e":["b"],"a_":["b"],"U":[],"L.E":"b","a_.E":"b"},"dH":{"aY":[],"L":["b"],"au":["b"],"B":["b"],"aU":["b"],"A":["b"],"ab":[],"e":["b"],"a_":["b"],"U":[],"L.E":"b","a_.E":"b"},"dI":{"aY":[],"L":["b"],"au":["b"],"B":["b"],"aU":["b"],"A":["b"],"ab":[],"e":["b"],"a_":["b"],"U":[],"L.E":"b","a_.E":"b"},"fu":{"X":[]},"d7":{"X":[]},"es":{"N":["1"]},"cp":{"e":["1"],"e.E":"1"},"cP":{"ac":["1","2"]},"cQ":{"ac":["1","2"]},"e1":{"d8":["1","2"],"cQ":["1","2"],"ex":["1","2"],"ac":["1","2"]},"ch":{"A":["1"],"e":["1"]},"dz":{"X":[]},"eZ":{"X":[]},"E":{"aC":["E"]},"aD":{"aC":["aD"]},"a":{"ar":[],"aC":["ar"]},"br":{"aC":["br"]},"b":{"ar":[],"aC":["ar"]},"B":{"A":["1"],"e":["1"]},"ar":{"aC":["ar"]},"cf":{"cR":[]},"j":{"aC":["j"],"jX":[]},"a4":{"E":[],"aC":["E"]},"ft":{"ae":[]},"eF":{"X":[]},"e0":{"X":[]},"bo":{"X":[]},"dO":{"X":[]},"eQ":{"X":[]},"e2":{"X":[]},"fn":{"X":[]},"ci":{"X":[]},"eL":{"X":[]},"fb":{"X":[]},"dU":{"X":[]},"eT":{"X":[]},"e9":{"r":["1"],"A":["1"],"e":["1"],"r.E":"1","e.E":"1"},"cV":{"pL":[]},"h":{"cG":["1","2"]},"aV":{"cG":["1","2"]},"av":{"ae":[]},"cb":{"ae":[]},"z":{"ae":[]},"u":{"ae":[]},"aO":{"aP":[]},"bc":{"aP":[]},"ce":{"aP":[]},"dM":{"ae":[]},"at":{"ae":[]},"c1":{"ae":[]},"f9":{"ae":[]},"bJ":{"ae":[]},"aX":{"ae":[]},"aG":{"b5":[]},"a7":{"b5":[]},"cW":{"ae":[]},"fd":{"mp":[]},"cI":{"ae":[]},"bR":{"cH":[]},"aA":{"cH":[]},"cX":{"ae":[]},"fe":{"mp":[]},"bp":{"cd":[]},"bK":{"cd":[]},"F":{"ae":[]},"ax":{"ae":[]},"q":{"ae":[]},"aI":{"cT":[]},"cJ":{"ae":[]},"bO":{"ae":[]},"cS":{"ae":[]},"cD":{"cT":[]},"cg":{"cT":[]},"I":{"ae":[]},"pl":{"B":["b"],"A":["b"],"e":["b"]},"pP":{"B":["b"],"A":["b"],"e":["b"]},"pO":{"B":["b"],"A":["b"],"e":["b"]},"pj":{"B":["b"],"A":["b"],"e":["b"]},"mB":{"B":["b"],"A":["b"],"e":["b"]},"pk":{"B":["b"],"A":["b"],"e":["b"]},"pN":{"B":["b"],"A":["b"],"e":["b"]},"ph":{"B":["a"],"A":["a"],"e":["a"]},"pi":{"B":["a"],"A":["a"],"e":["a"]}}'))
A.qb(v.typeUniverse,JSON.parse('{"ey":2,"au":1,"eK":2,"eM":2}'))
var u=(function rtii(){var t=A.am
return{dG:t("E"),l:t("z"),dY:t("aO"),P:t("u"),q:t("aj"),d:t("ai"),e8:t("aC<@>"),M:t("ak<j>"),dy:t("aD"),aU:t("aD(+(I,b))"),a:t("f"),fL:t("f(f)"),aj:t("aP"),fu:t("br"),X:t("A<@>"),h5:t("cG<aO,aP>"),fA:t("cH"),bU:t("X"),b:t("aa"),Z:t("bu"),N:t("a0<ax>"),bM:t("e<a>"),hf:t("e<@>"),hb:t("e<b>"),ec:t("H<u>"),fx:t("H<aj>"),gP:t("H<ai>"),k:t("H<aa>"),C:t("H<m>"),bL:t("H<cd>"),fN:t("H<+(I,b)>"),cM:t("H<+amount,frequency(a,b)>"),eL:t("H<+left,operation(a,av)>"),c0:t("H<+left,right(a,a)>"),Q:t("H<+displayed,expression,result(j,j,a)>"),s:t("H<j>"),n:t("H<a>"),gn:t("H<@>"),t:t("H<b>"),fn:t("H<+left,operator(a,u)?>"),d4:t("H<j?>"),T:t("dw"),m:t("ab"),cj:t("b4"),ez:t("aU<@>"),fZ:t("a2"),gN:t("a2(z)"),fQ:t("a2(u)"),h:t("m"),h4:t("m(m)"),dT:t("aV<aO,aP>"),b5:t("aV<at,aI>"),f8:t("aV<aN,+indicators,label,number,second(j,j,j,k)>"),g:t("B<aj>"),bn:t("B<ai>"),a2:t("B<f>"),c1:t("B<+amount,period(a,b)>"),eg:t("B<+displayed,expression,result(j,j,a)>"),V:t("B<p>"),dg:t("B<a>"),j:t("B<@>"),bW:t("B<b>"),bz:t("aW<@,@>"),cV:t("aW<I,B<a>>"),bJ:t("aW<I,B<a>>(I)"),bD:t("ac<j,j>(q)"),eO:t("ac<@,@>"),aa:t("a3<z,a2>"),gO:t("a3<u,j>"),at:t("l<u,a2>"),ay:t("l<m,m>"),w:t("l<a,a>"),aB:t("l<q,ac<j,j>>"),ed:t("l<+(I,b),aD>"),cP:t("l<+left,right(a,a),a>"),cs:t("l<I,aW<I,B<a>>>"),eB:t("l<a,+coefficient,places(E,b)>"),d0:t("b5"),B:t("aX"),c:t("aG"),o:t("a7"),aS:t("bN"),bc:t("aY"),bd:t("b6<+left,operator(a,u)>"),da:t("b6<F>"),hc:t("b6<j>"),cL:t("b6<a>"),f:t("dK"),K:t("Q"),aD:t("bP"),cD:t("q"),dB:t("cd"),F:t("bc"),fl:t("rU"),bQ:t("+()"),b_:t("+coefficient,places(E,b)"),bH:t("+coefficient,places(E,b)(a)"),el:t("+expression,value(j,a)"),ah:t("+(I,b)"),_:t("+amount,frequency(a,b)"),J:t("+amount,period(a,b)"),A:t("+(a,a)"),L:t("+coefficient,power(a,b)"),f2:t("+gauss,kronrod(a,a)"),c6:t("+left,operator(a,u)"),O:t("+left,operation(a,av)"),cY:t("+left,right(a,a)"),r:t("+magnitude,value(a,a)"),G:t("+scale,value(a,a)"),u:t("+(b,f)"),gD:t("+(b,+(I,b))"),d3:t("+(b,k)"),W:t("+(b,a)"),eb:t("+count,value(b,a)"),e_:t("+left,operation(Q?,Q?)"),fb:t("+left,operator(Q?,Q?)"),dX:t("+displayed,expression,result(j,j,a)"),ga:t("+(a,a,a)"),gz:t("+balance,elapsed,expense(a,a,a)"),c_:t("+balance,interest,principal(a,a,a)"),fI:t("+changes,sign,sum(b,a,a)"),eF:t("+first,horizontal,second,vertical,weight(a,a,a,a,a)"),cz:t("cf"),bp:t("O<j>"),c5:t("O<b>"),E:t("h<aO,aP>"),co:t("h<at,aI>"),h8:t("h<aN,+indicators,label,number,second(j,j,j,k)>"),Y:t("p"),ev:t("F"),R:t("j"),fE:t("j(u)"),dm:t("U"),ak:t("bC"),bg:t("K<z>"),dL:t("K<u>"),v:t("K<a>"),ca:t("I"),p:t("a4"),D:t("cp<+coefficient,power(a,b)>"),y:t("k"),b0:t("k(z)"),x:t("k(u)"),db:t("k(a)"),i:t("a"),bO:t("a(+left,right(a,a))"),fC:t("a(+first,horizontal,second,vertical,weight(a,a,a,a,a))"),e:t("a(a)"),z:t("@"),S:t("b"),eH:t("nn<dK>?"),an:t("ab?"),U:t("Q?"),bI:t("+left,operator(a,u)?"),dk:t("j?"),a6:t("k?"),I:t("a?"),gT:t("a(a)?"),h6:t("b?"),cg:t("ar?"),H:t("ar")}})();(function constants(){var t=hunkHelpers.makeConstList
B.dy=J.eU.prototype
B.a=J.H.prototype
B.b=J.cM.prototype
B.c=J.bI.prototype
B.d=J.bw.prototype
B.dz=J.b4.prototype
B.dA=J.dy.prototype
B.by=A.dI.prototype
B.cD=J.fc.prototype
B.bO=J.bC.prototype
B.eM=t([],u.fn)
B.az=new A.aA(null,B.eM,!1)
B.b9=new A.c1("RAD",1,1,"radians")
B.bQ=new A.c1("DEG",0.017453292519943295,0,"degrees")
B.ba=new A.bp(0)
B.an=new A.aN(1)
B.W=new A.aN(2)
B.bR=new A.aN(3)
B.a8=new A.aN(4)
B.X=new A.aN(5)
B.bb=new A.aN(6)
B.dn=new A.aN(7)
B.bS=new A.z("1/x","",18,"reciprocal")
B.aJ=new A.z("(","SIN",21,"open")
B.bc=new A.z("+/\u2212","RESET",43,"sign")
B.aK=new A.z("y\u02e3","TAN",23,"power")
B.bT=new A.z("2ND","",5,"second")
B.aL=new A.z("=","ANS",39,"equals")
B.bU=new A.z("7","DATA",26,"seven")
B.bd=new A.z("CPT","QUIT",0,"compute")
B.bV=new A.z("0","MEM",41,"zero")
B.be=new A.z("ENTER","SET",1,"enter")
B.bW=new A.z("\u2192","",9,"backspace")
B.bX=new A.z("5","\u0394%",32,"five")
B.bf=new A.z("INV","HYP",20,"inverse")
B.bY=new A.z("3","PROFIT",38,"three")
B.bg=new A.z("\xf7","RAND",19,"divide")
B.bh=new A.z("FV","CLR TVM",14,"future")
B.bi=new A.z("%","K",15,"percent")
B.bj=new A.z("PMT","BGN",13,"payment")
B.bk=new A.z("PV","AMORT",12,"present")
B.bl=new A.z("STO","ROUND",30,"store")
B.bZ=new A.z("1","DATE",36,"one")
B.aM=new A.z("\u2193","INS",3,"down")
B.c_=new A.z("IRR","",8,"returnRate")
B.c0=new A.z("8","STAT",27,"eight")
B.aN=new A.z(".","FORMAT",42,"decimal")
B.bm=new A.z("+","nCr",34,"add")
B.aO=new A.z(")","COS",22,"close")
B.c1=new A.z("CF","",6,"cash")
B.bn=new A.z("LN","e\u02e3",25,"logarithm")
B.bo=new A.z("I/Y","P/Y",11,"interest")
B.c2=new A.z("\u221ax","",16,"root")
B.bp=new A.z("\u2212","nPr",29,"subtract")
B.c3=new A.z("4","DEPR",31,"four")
B.c4=new A.z("9","BOND",28,"nine")
B.bq=new A.z("MENU","",4,"menu")
B.c5=new A.z("NPV","",7,"presentValue")
B.c6=new A.z("6","BRKEVN",33,"six")
B.aP=new A.z("CE|C","CLR WORK",40,"clear")
B.c7=new A.z("x\xb2","",17,"square")
B.br=new A.z("N","xP/Y",10,"periods")
B.c8=new A.z("2","ICONV",37,"two")
B.aQ=new A.z("\u2191","DEL",2,"up")
B.bs=new A.z("\xd7","x!",24,"multiply")
B.c9=new A.z("RCL","",35,"recall")
B.dp=new A.bH(A.oq(),A.am("bH<a>"))
B.dq=new A.bH(A.oq(),A.am("bH<b>"))
B.ao=new A.cD()
B.ca=new A.dq(A.am("dq<0&>"))
B.aR=new A.eT()
B.bt=new A.iM()
B.cb=new A.iN()
B.cc=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.dr=function() {
  var toStringFunction = Object.prototype.toString;
  function getTag(o) {
    var s = toStringFunction.call(o);
    return s.substring(8, s.length - 1);
  }
  function getUnknownTag(object, tag) {
    if (/^HTML[A-Z].*Element$/.test(tag)) {
      var name = toStringFunction.call(object);
      if (name == "[object Object]") return null;
      return "HTMLElement";
    }
  }
  function getUnknownTagGenericBrowser(object, tag) {
    if (object instanceof HTMLElement) return "HTMLElement";
    return getUnknownTag(object, tag);
  }
  function prototypeForTag(tag) {
    if (typeof window == "undefined") return null;
    if (typeof window[tag] == "undefined") return null;
    var constructor = window[tag];
    if (typeof constructor != "function") return null;
    return constructor.prototype;
  }
  function discriminator(tag) { return null; }
  var isBrowser = typeof HTMLElement == "function";
  return {
    getTag: getTag,
    getUnknownTag: isBrowser ? getUnknownTagGenericBrowser : getUnknownTag,
    prototypeForTag: prototypeForTag,
    discriminator: discriminator };
}
B.dw=function(getTagFallback) {
  return function(hooks) {
    if (typeof navigator != "object") return hooks;
    var userAgent = navigator.userAgent;
    if (typeof userAgent != "string") return hooks;
    if (userAgent.indexOf("DumpRenderTree") >= 0) return hooks;
    if (userAgent.indexOf("Chrome") >= 0) {
      function confirm(p) {
        return typeof window == "object" && window[p] && window[p].name == p;
      }
      if (confirm("Window") && confirm("HTMLElement")) return hooks;
    }
    hooks.getTag = getTagFallback;
  };
}
B.ds=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.dv=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Firefox") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "GeoGeolocation": "Geolocation",
    "Location": "!Location",
    "WorkerMessageEvent": "MessageEvent",
    "XMLDocument": "!Document"};
  function getTagFirefox(o) {
    var tag = getTag(o);
    return quickMap[tag] || tag;
  }
  hooks.getTag = getTagFirefox;
}
B.du=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Trident/") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "HTMLDDElement": "HTMLElement",
    "HTMLDTElement": "HTMLElement",
    "HTMLPhraseElement": "HTMLElement",
    "Position": "Geoposition"
  };
  function getTagIE(o) {
    var tag = getTag(o);
    var newTag = quickMap[tag];
    if (newTag) return newTag;
    if (tag == "Object") {
      if (window.DataView && (o instanceof window.DataView)) return "DataView";
    }
    return tag;
  }
  function prototypeForTagIE(tag) {
    var constructor = window[tag];
    if (constructor == null) return null;
    return constructor.prototype;
  }
  hooks.getTag = getTagIE;
  hooks.prototypeForTag = prototypeForTagIE;
}
B.dt=function(hooks) {
  var getTag = hooks.getTag;
  var prototypeForTag = hooks.prototypeForTag;
  function getTagFixed(o) {
    var tag = getTag(o);
    if (tag == "Document") {
      if (!!o.xmlVersion) return "!Document";
      return "!HTMLDocument";
    }
    return tag;
  }
  function prototypeForTagFixed(tag) {
    if (tag == "Document") return null;
    return prototypeForTag(tag);
  }
  hooks.getTag = getTagFixed;
  hooks.prototypeForTag = prototypeForTagFixed;
}
B.cd=function(hooks) { return hooks; }

B.bu=new A.ji()
B.dx=new A.fb()
B.ce=new A.bR()
B.a4=new A.ky()
B.J=new A.u("CHS","","DATE",26,"sign")
B.a_=new A.u("2","","\u0177,r",2,"two")
B.r=new A.u("%T","SL","LN",17,"share")
B.x=new A.u("n","AMORT","12\xd7",10,"periods")
B.j=new A.u("\u2022","","s",33,"decimal")
B.t=new A.u("PMT","RND","CF\u2c7c",13,"payment")
B.a0=new A.u("1","","x\u0302,r",1,"one")
B.a9=new A.u("g","","",30,"blue")
B.u=new A.u("1/x","YTM","e\u02e3",16,"reciprocal")
B.R=new A.u("\u2212","","",37,"subtract")
B.aA=new A.u("f","","",29,"gold")
B.al=new A.u("\u03a3+","","\u03a3\u2212",34,"sum")
B.aa=new A.u("STO","","",20,"store")
B.ap=new A.u("9","","MEM",9,"nine")
B.aq=new A.u("3","","n!",3,"three")
B.ab=new A.u("RCL","","",21,"recall")
B.k=new A.u("EEX","","\u0394DYS",27,"exponent")
B.o=new A.u("R/S","P/R","PSE",31,"run")
B.y=new A.u("PV","NPV","CF\u2080",12,"present")
B.ar=new A.u("4","","D.MY",4,"four")
B.z=new A.u("i","INT","12\xf7",11,"interest")
B.ac=new A.u("0","","x\u0304",0,"zero")
B.S=new A.u("+","","",38,"add")
B.T=new A.u("\xf7","","",35,"divide")
B.A=new A.u("y\u02e3","PRICE","\u221ax",15,"power")
B.B=new A.u("x\u21c4y","FIN","x\u2264y",23,"swap")
B.K=new A.u("ENTER","PREFIX","LSTx",25,"enter")
B.as=new A.u("8","","END",8,"eight")
B.p=new A.u("%","DB","INTG",19,"percent")
B.L=new A.u("R\u2193","PRGM","GTO",22,"roll")
B.v=new A.u("\u0394%","SOYD","FRAC",18,"change")
B.w=new A.u("FV","IRR","N\u2c7c",14,"future")
B.ad=new A.u("6","","x\u0304w",6,"six")
B.ae=new A.u("7","","BEG",7,"seven")
B.cf=new A.u("MENU","","",32,"menu")
B.H=new A.u("SST","\u03a3","BST",24,"step")
B.aS=new A.u("5","","M.DY",5,"five")
B.Y=new A.u("\xd7","","",36,"multiply")
B.C=new A.u("CLx","REG","x=0",28,"clear")
B.aB=new A.cI(0,"none")
B.bv=new A.cI(1,"one")
B.bw=new A.cI(2,"two")
B.m=new A.cJ(0,"es")
B.i=new A.cJ(1,"ex")
B.q=new A.cJ(2,"cw")
B.dB=new A.jj(null)
B.dE=new A.m("log\u2090","log(",",","")
B.dJ=new A.m("SHIFT","","","")
B.dN=new A.m("Ans","","","")
B.dP=new A.m("x\u207b\xb9","\u207b\xb9","!","")
B.dQ=new A.m("\u25b6","right","","")
B.e_=new A.m("ENG","eng","%","")
B.e8=new A.m("\u25c0","left","","")
B.ee=new A.m("ALPHA","","","")
B.ei=new A.m("=","evaluate","","")
B.em=new A.m("DRG","angle","","")
B.cg=new A.bJ(0,"step")
B.aT=new A.bJ(1,"back")
B.ch=new A.bJ(2,"forwardReview")
B.ci=new A.bJ(3,"backwardReview")
B.cj=new A.bJ(4,"mantissa")
B.ep=t([0,1,0,-1],u.n)
B.eq=t([1,0,-1,0],u.n)
B.bx=t([B.ac,B.a0,B.a_,B.aq,B.ar,B.aS,B.ad,B.ae,B.as,B.ap,B.x,B.z,B.y,B.t,B.w,B.A,B.u,B.r,B.v,B.p,B.aa,B.ab,B.L,B.B,B.H,B.K,B.J,B.k,B.C,B.aA,B.a9,B.o,B.cf,B.j,B.al,B.T,B.Y,B.R,B.S],u.ec)
B.at=t([-0.999999,-0.9,-0.5,-0.1,0,0.01,0.05,0.1,0.2,0.5,1,2,10,100,1e4,1e9],u.n)
B.eu=t([0,1,2,3,4,13,14],u.t)
B.cl=t([B.bd,B.be,B.aQ,B.aM,B.bq,B.bT,B.c1,B.c5,B.c_,B.bW,B.br,B.bo,B.bk,B.bj,B.bh,B.bi,B.c2,B.c7,B.bS,B.bg,B.bf,B.aJ,B.aO,B.aK,B.bs,B.bn,B.bU,B.c0,B.c4,B.bp,B.bl,B.c3,B.bX,B.c6,B.bm,B.c9,B.bZ,B.c8,B.bY,B.aL,B.aP,B.bV,B.aN,B.bc],A.am("H<z>"))
B.cm=t(["MON","TUE","WED","THU","FRI","SAT","SUN"],u.s)
B.fH=new A.ap(0.9914553711208126,0.022935322010529224,0)
B.fG=new A.ap(0.9491079123427585,0.06309209262997854,0.1294849661688697)
B.fE=new A.ap(0.8648644233597691,0.10479001032225017,0)
B.fI=new A.ap(0.7415311855993945,0.14065325971552592,0.27970539148927664)
B.fJ=new A.ap(0.5860872354676911,0.1690047266392679,0)
B.fD=new A.ap(0.4058451513773972,0.1903505780647854,0.3818300505051189)
B.fK=new A.ap(0.20778495500789848,0.20443294007529889,0)
B.eA=t([B.fH,B.fG,B.fE,B.fI,B.fJ,B.fD,B.fK],A.am("H<+(a,a,a)>"))
B.el=new A.m("RCL","M","store","")
B.dD=new A.m("ENG","eng","i","")
B.e7=new A.m("(","(","%","")
B.dC=new A.m(")",")",",","x")
B.e2=new A.m("S\u21d4D","format","fraction","")
B.ej=new A.m("M+","add","subtract","M")
B.cn=t([B.el,B.dD,B.e7,B.dC,B.e2,B.ej],u.C)
B.dU=new A.m("a/b","/","mod(","")
B.dX=new A.m("\u221a","sqrt(","cbrt(","")
B.e4=new A.m("x\xb2","\xb2","\xb3","")
B.e0=new A.m("x\u02b8","^","root(","")
B.dG=new A.m("log","log(","10^","")
B.eg=new A.m("ln","ln(","exp(","")
B.eF=t([B.dU,B.dX,B.e4,B.e0,B.dG,B.eg],u.C)
B.eJ=t([B.x,B.z,B.y,B.t,B.w,B.A,B.u,B.r,B.v,B.p,B.aa,B.ab,B.L,B.B,B.H,B.K,B.J,B.k,B.C,B.aA,B.ae,B.as,B.ap,B.T,B.a9,B.ar,B.aS,B.ad,B.Y,B.o,B.a0,B.a_,B.aq,B.R,B.ac,B.j,B.al,B.S],u.ec)
B.co=t(["SL","SYD","DB","DBX","SLF","DBF"],u.s)
B.cp=t(["LIN","Ln","EXP","PWR","1-V"],u.s)
B.aC=t([],u.k)
B.aU=t([],u.s)
B.D=t([],u.n)
B.cq=t([],u.Q)
B.b4=new A.q("991LA CW",B.q,0,"la")
B.cY=new A.q("991CW",B.q,1,"cw")
B.dc=new A.q("991ES PLUS",B.m,2,"classic")
B.cH=new A.q("991EX",B.i,3,"ex")
B.d7=new A.q("82ES PLUS",B.m,4,"basic")
B.bI=new A.q("82LA CW",B.q,5,"basicLatin")
B.d5=new A.q("82LA X",B.i,6,"latin")
B.df=new A.q("570ES PLUS",B.m,7,"standard")
B.d8=new A.q("85ES PLUS",B.m,8,"solar")
B.cO=new A.q("350ES PLUS",B.m,9,"compact")
B.cT=new A.q("95ES PLUS",B.m,10,"equation")
B.dg=new A.q("82ES PLUS A",B.m,11,"basicA")
B.bM=new A.q("115ES PLUS",B.m,12,"advanced")
B.bC=new A.q("115ES PLUS B",B.m,13,"advancedB")
B.bJ=new A.q("991ES PLUS C",B.m,14,"canada")
B.bK=new A.q("300ES PLUS",B.m,15,"school")
B.bD=new A.q("300ES PLUS B",B.m,16,"schoolB")
B.bL=new A.q("570VN PLUS",B.m,17,"vietnam")
B.d2=new A.q("991ID PLUS",B.m,18,"indonesia")
B.b1=new A.q("82ZA PLUS II",B.m,19,"south")
B.b3=new A.q("991ZA PLUS II",B.m,20,"southAdvanced")
B.cQ=new A.q("9910NG PLUS",B.m,21,"africa")
B.cL=new A.q("350LA PLUS",B.m,22,"esLatin")
B.d0=new A.q("82LA PLUS",B.m,23,"esBrazil")
B.d_=new A.q("570EX",B.i,24,"standardEx")
B.cI=new A.q("82EX",B.i,25,"basicEx")
B.cM=new A.q("85EX",B.i,26,"solarEx")
B.cX=new A.q("350EX",B.i,27,"compactEx")
B.cN=new A.q("991CE X",B.i,28,"central")
B.cZ=new A.q("82CE X",B.i,29,"basicCentral")
B.d3=new A.q("85CE X",B.i,30,"solarCentral")
B.cW=new A.q("350CE X",B.i,31,"compactCentral")
B.d6=new A.q("83GT X",B.i,32,"britain")
B.cG=new A.q("85GT X",B.i,33,"britainSolar")
B.bH=new A.q("87DE X",B.i,34,"germany")
B.cK=new A.q("82DE X",B.i,35,"germanBasic")
B.d4=new A.q("85DE X",B.i,36,"germanSolar")
B.bE=new A.q("991DE X",B.i,37,"germanAdvanced")
B.cS=new A.q("991AR X",B.i,38,"arabic")
B.d1=new A.q("570AR X",B.i,39,"standardArabic")
B.bF=new A.q("95AR X",B.i,40,"arabicEquation")
B.dd=new A.q("82AR X",B.i,41,"arabicBasic")
B.cR=new A.q("991LA X",B.i,42,"latinEx")
B.cF=new A.q("570LA X",B.i,43,"latinStandard")
B.db=new A.q("350LA X",B.i,44,"latinCompact")
B.da=new A.q("570CW",B.q,45,"standardCw")
B.cJ=new A.q("82CW",B.q,46,"basicCw")
B.cV=new A.q("85CW",B.q,47,"solarCw")
B.cP=new A.q("350CW",B.q,48,"compactCw")
B.bG=new A.q("570LA CW",B.q,49,"latinCw")
B.d9=new A.q("350LA CW",B.q,50,"latinSmall")
B.b6=new A.q("83GT CW",B.q,51,"britishCw")
B.b0=new A.q("85GT CW",B.q,52,"britishSolar")
B.cU=new A.q("570MY CW",B.q,53,"malaysia")
B.b5=new A.q("97SG CW",B.q,54,"singapore")
B.b2=new A.q("8200 AU",B.q,55,"australian")
B.b_=new A.q("8200 AU II",B.q,56,"australianSecond")
B.de=new A.q("9910CW",B.q,57,"extended")
B.cr=t([B.b4,B.cY,B.dc,B.cH,B.d7,B.bI,B.d5,B.df,B.d8,B.cO,B.cT,B.dg,B.bM,B.bC,B.bJ,B.bK,B.bD,B.bL,B.d2,B.b1,B.b3,B.cQ,B.cL,B.d0,B.d_,B.cI,B.cM,B.cX,B.cN,B.cZ,B.d3,B.cW,B.d6,B.cG,B.bH,B.cK,B.d4,B.bE,B.cS,B.d1,B.bF,B.dd,B.cR,B.cF,B.db,B.da,B.cJ,B.cV,B.cP,B.bG,B.d9,B.b6,B.b0,B.cU,B.b5,B.b2,B.b_,B.de],A.am("H<q>"))
B.dF=new A.m("(\u2212)","\u2212","abs(","")
B.e6=new A.m("\xb0 \u2032 \u2033","dms","!","")
B.e3=new A.m("hyp","hyper","%","")
B.e9=new A.m("sin","sin(","asin(","sinh(")
B.e1=new A.m("cos","cos(","acos(","cosh(")
B.ek=new A.m("tan","tan(","atan(","tanh(")
B.eN=t([B.dF,B.e6,B.e3,B.e9,B.e1,B.ek],u.C)
B.f0=new A.aX("MatA",0,"first")
B.f1=new A.aX("MatB",1,"second")
B.f2=new A.aX("MatC",2,"third")
B.f3=new A.aX("MatD",3,"fourth")
B.ct=new A.aX("MatAns",4,"answer")
B.eQ=t([B.f0,B.f1,B.f2,B.f3,B.ct],A.am("H<aX>"))
B.h=new A.I(B.aU,B.D,0,"standard")
B.eE=t(["N","I/Y","PV","PMT","FV"],u.s)
B.Q=new A.I(B.eE,B.D,1,"tvm")
B.eO=t(["P/Y","C/Y"],u.s)
B.ck=t([1,1],u.n)
B.n=new A.I(B.eO,B.ck,2,"periods")
B.ez=t(["END"],u.s)
B.Z=new A.I(B.ez,B.D,3,"timing")
B.ev=t(["P1","P2","BAL","PRN","INT"],u.s)
B.aj=new A.I(B.ev,B.ck,4,"amortization")
B.P=new A.I(B.aU,B.D,5,"cash")
B.eD=t(["I","NPV"],u.s)
B.ax=new A.I(B.eD,B.D,6,"npv")
B.eC=t(["IRR"],u.s)
B.ay=new A.I(B.eC,B.D,7,"irr")
B.eH=t(["SDT","CPN","RDT","RV","ACT","2/Y","YLD","PRI","AI"],u.s)
B.es=t([12.319,0,12.319,100],u.n)
B.G=new A.I(B.eH,B.es,8,"bond")
B.eP=t(["SL","LIF","M01","CST","SAL","YR","DEP","RBV","RDV"],u.s)
B.eV=t([200,1,1,0,0,1],u.n)
B.E=new A.I(B.eP,B.eV,9,"depreciation")
B.a7=new A.I(B.aU,B.D,10,"data")
B.eI=t(["LIN","n","x\u0304","Sx","\u03c3x","\u0233","Sy","\u03c3y","a","b","r","X\u2032","Y\u2032","\u03a3x","\u03a3x\xb2","\u03a3y","\u03a3y\xb2","\u03a3xy"],u.s)
B.U=new A.I(B.eI,B.D,11,"statistics")
B.ew=t(["OLD","NEW","%CH","PD"],u.s)
B.en=t([0,0,0,1],u.n)
B.aG=new A.I(B.ew,B.en,12,"change")
B.et=t(["NOM","EFF","C/Y"],u.s)
B.eo=t([0,0,1],u.n)
B.aw=new A.I(B.et,B.eo,13,"conversion")
B.ey=t(["DT1","DT2","DBD","ACT"],u.s)
B.eB=t([12.319,12.319],u.n)
B.V=new A.I(B.ey,B.eB,14,"date")
B.ex=t(["CST","SEL","MAR"],u.s)
B.aI=new A.I(B.ex,B.D,15,"profit")
B.eK=t(["FC","VC","P","PFT","Q"],u.s)
B.aH=new A.I(B.eK,B.D,16,"breakEven")
B.eW=t(["M0","M1","M2","M3","M4","M5","M6","M7","M8","M9"],u.s)
B.bP=new A.I(B.eW,B.D,17,"memory")
B.eL=t(["DEC","DEG","US","US","Chn"],u.s)
B.er=t([2],u.n)
B.f=new A.I(B.eL,B.er,18,"format")
B.eG=t(["RST?"],u.s)
B.ak=new A.I(B.eG,B.D,19,"reset")
B.eR=t([B.h,B.Q,B.n,B.Z,B.aj,B.P,B.ax,B.ay,B.G,B.E,B.a7,B.U,B.aG,B.aw,B.V,B.aI,B.aH,B.bP,B.f,B.ak],A.am("H<I>"))
B.h9=new A.F("q","\u221ax","A","x\xb2",0,"root")
B.ha=new A.F("E","e\u02e3","B","LN",1,"exponential")
B.hh=new A.F(")","10\u02e3","C","LOG",2,"tenPower")
B.h7=new A.F("^","y\u02e3","D","%",3,"power")
B.h4=new A.F("\\","1/x","E","\u0394%",4,"reciprocal")
B.fY=new A.F("T","SST","LBL","BST",5,"step")
B.h8=new A.F("G","GTO","HYP","HYP\u207b\xb9",6,"goTo")
B.hl=new A.F("s","SIN","DIM","SIN\u207b\xb9",7,"sine")
B.hg=new A.F("c","COS","(i)","COS\u207b\xb9",8,"cosine")
B.hb=new A.F("t","TAN","I","TAN\u207b\xb9",9,"tangent")
B.fW=new A.F("P","R/S","PSE","P/R",10,"run")
B.fQ=new A.F("U","GSB","\u03a3","RTN",11,"subroutine")
B.fU=new A.F("r","R\u2193","PRGM","R\u2191",12,"roll")
B.ho=new A.F("x","x\u21c4y","REG","RND",13,"swap")
B.h1=new A.F("\b","\u2190","PREFIX","CLx",14,"backspace")
B.hm=new A.F("\r","ENTER","RAN #","LSTx",15,"enter")
B.hd=new A.F("e","EEX","RESULT","\u03c0",16,"exponent")
B.hk=new A.F("S","STO","FRAC","INT",17,"store")
B.h2=new A.F("R","RCL","USER","MEM",18,"recall")
B.fX=new A.F("f","f","","",19,"gold")
B.hn=new A.F("7","7","FIX","DEG",20,"seven")
B.hi=new A.F("8","8","SCI","RAD",21,"eight")
B.h6=new A.F("9","9","ENG","GRD",22,"nine")
B.h5=new A.F("/","\xf7","SOLVE","x\u2264y",23,"divide")
B.fV=new A.F("g","g","","",24,"blue")
B.h_=new A.F("4","4","x\u21c4","SF",25,"four")
B.fS=new A.F("5","5","DSE","CF",26,"five")
B.hc=new A.F("6","6","ISG","F?",27,"six")
B.he=new A.F("*","\xd7","\u222bx","x=0",28,"multiply")
B.hj=new A.F("_","CHS","MATRIX","ABS",29,"sign")
B.fZ=new A.F("1","1","\u2192R","\u2192P",30,"one")
B.fT=new A.F("2","2","\u2192H.MS","\u2192H",31,"two")
B.h0=new A.F("3","3","\u2192RAD","\u2192DEG",32,"three")
B.h3=new A.F("-","\u2212","Re\u21c4Im","TEST",33,"subtract")
B.dj=new A.F("","MENU","","",34,"menu")
B.fR=new A.F("0","0","x!","x\u0304",35,"zero")
B.hf=new A.F(".","\u2022","\u0177,r","s",36,"decimal")
B.fP=new A.F(";","\u03a3+","L.R.","\u03a3\u2212",37,"sum")
B.hp=new A.F("+","+","Py,x","Cy,x",38,"add")
B.eS=t([B.h9,B.ha,B.hh,B.h7,B.h4,B.fY,B.h8,B.hl,B.hg,B.hb,B.fW,B.fQ,B.fU,B.ho,B.h1,B.hm,null,B.hd,B.hk,B.h2,B.fX,B.hn,B.hi,B.h6,B.h5,B.fV,B.h_,B.fS,B.hc,B.he,B.hj,B.fZ,B.fT,B.h0,B.h3,B.dj,B.fR,B.hf,B.fP,B.hp],A.am("H<F?>"))
B.dm=new A.c1("GRA",0.015707963267948967,2,"gradians")
B.eT=t([B.bQ,B.b9,B.dm],A.am("H<c1>"))
B.ec=new A.m("7","","const","")
B.dZ=new A.m("8","","conv","")
B.dO=new A.m("9","","limit(","")
B.ea=new A.m("DEL","","copy","")
B.dM=new A.m("AC","","paste","")
B.e5=new A.m("4","","det(","")
B.ed=new A.m("5","","dot(","")
B.dL=new A.m("6","","system(","")
B.dY=new A.m("\xd7","","nPr(","gcd(")
B.dT=new A.m("\xf7","","nCr(","lcm(")
B.ef=new A.m("1","","mean(","")
B.dK=new A.m("2","","i","")
B.dH=new A.m("3","","sd(","")
B.dW=new A.m("+","","polar(","ceil(")
B.dS=new A.m("\u2212","","arg(","floor(")
B.dV=new A.m("0","","<","\u2264")
B.dI=new A.m(".","",">","\u2265")
B.eh=new A.m("\xd710\u02e3","E","\u03c0","e")
B.eb=new A.m("Ans","","PreAns","")
B.dR=new A.m("=","evaluate","solve","=")
B.eU=t([B.ec,B.dZ,B.dO,B.ea,B.dM,B.e5,B.ed,B.dL,B.dY,B.dT,B.ef,B.dK,B.dH,B.dW,B.dS,B.dV,B.dI,B.eh,B.eb,B.dR],u.C)
B.cs=t(["","CPT","STO","RCL"],u.s)
B.eX=new A.du([B.x,11,B.z,12,B.y,13,B.t,14,B.w,15,B.J,16,B.T,10,B.A,21,B.u,22,B.r,23,B.v,24,B.p,25,B.k,26,B.Y,20,B.o,31,B.H,32,B.L,33,B.B,34,B.C,35,B.K,36,B.R,30,B.aA,42,B.a9,43,B.aa,44,B.ab,45,B.j,48,B.al,49,B.S,40],A.am("du<u,b>"))
B.fa={"":0,f:1,g:2,STO:3,RCL:4,"STO.":5,"RCL.":6,"STO+":7,"STO\u2212":8,"STO\xd7":9,"STO\xf7":10,"RCL g":11}
B.eY=new A.bq(B.fa,["","42","43","44","45","44 48","45 48","44 40","44 30","44 20","44 10","45 43"],A.am("bq<j,j>"))
B.ff={}
B.eZ=new A.bq(B.ff,[],A.am("bq<aX,a7>"))
B.l=new A.at(0,"syntax")
B.af=new A.at(1,"dimension")
B.f_=new A.at(2,"undefinedMatrix")
B.e=new A.at(3,"domain")
B.a1=new A.at(4,"overflow")
B.M=new A.at(5,"limit")
B.ag=new A.at(6,"unsupported")
B.aD=new A.cS(0,"normal")
B.cu=new A.cS(1,"shift")
B.cv=new A.cS(2,"alpha")
B.ia=new A.f9(0,"norm")
B.cw=new A.f8(1)
B.f4=new A.f8(2)
B.aV=new A.av(0,7,"group")
B.aW=new A.av(1,0,"add")
B.aX=new A.av(1,1,"subtract")
B.cx=new A.av(2,2,"multiply")
B.cy=new A.av(2,3,"divide")
B.cz=new A.av(3,4,"power")
B.cA=new A.av(4,5,"permutations")
B.aY=new A.av(4,6,"combinations")
B.bz=new A.bO(0,"decimal")
B.bA=new A.bO(1,"fraction")
B.cB=new A.bO(2,"dms")
B.fm=new A.bO(3,"polar")
B.cC=new A.bO(4,"engineering")
B.fn=new A.dM(0,"real")
B.fo=new A.dM(1,"explicitComplex")
B.bB=new A.cb(0,"none")
B.cE=new A.cb(1,"compute")
B.aE=new A.cb(2,"store")
B.aZ=new A.cb(3,"recall")
B.fp=new A.ce(0,"")
B.fq=new A.y("",!1)
B.fr=new A.y(1e10,100)
B.fs=new A.y(B.G,0)
B.ft=new A.y(B.V,1)
B.fu=new A.y(9e9,90)
B.fv=new A.y(B.G,2)
B.fw=new A.y(B.V,0)
B.fx=new A.y(157079632.7,1.5707963267948966)
B.fy=new A.d2(0,B.aV)
B.fz=new A.y(B.E,2)
B.b7=new A.y(0/0,null)
B.dh=new A.y(0/0,0/0)
B.fA=new A.ap(16,32,8)
B.fB=new A.ap(2,16,16)
B.fC=new A.ap(2,32,32)
B.fF=new A.ap(8,32,11)
B.di=new A.cg(B.M)
B.fL=new A.p(null,3.141592653589793,0)
B.fM=new A.p(null,2.718281828459045,0)
B.au=new A.p(null,0,0)
B.fN=new A.p(null,0,1)
B.fO=new A.p(null,1,0)
B.I=new A.ax(1,"equations")
B.a5=new A.ax(2,"inequalities")
B.N=new A.ax(3,"calculus")
B.a3=new A.ax(4,"summation")
B.av=new A.ax(5,"product")
B.am=new A.ax(6,"previousAnswer")
B.ai=new A.ax(7,"matrices")
B.a6=new A.ax(8,"vectors")
B.O=new A.ax(9,"complex")
B.fl={integral:0,diff:1,sum:2,product:3,limit:4,solve:5}
B.hq=new A.ak(B.fl,6,u.M)
B.f9={inverse:0,transpose:1,multiply:2}
B.hr=new A.ak(B.f9,3,u.M)
B.fb={diff:0,integral:1,sum:2,product:3,at:4,limit:5,solve:6}
B.hs=new A.ak(B.fb,7,u.M)
B.fi={sin:0,cos:1,tan:2,asin:3,acos:4,atan:5,asinh:6,acosh:7,atanh:8,sinh:9,cosh:10,tanh:11,ln:12,log:13,exp:14,abs:15,"%":16,cbrt:17}
B.ht=new A.ak(B.fi,18,u.M)
B.dk=new A.a0([B.bM,B.bC,B.bJ,B.bK,B.bD,B.b1,B.b3,B.bL,B.bH,B.bE,B.b4,B.bG,B.bI,B.b6,B.b0,B.b2,B.b_],A.am("a0<q>"))
B.f7={catalog:0,hyper:1,conv:2,const:3,copy:4,paste:5,"det(":6}
B.bN=new A.ak(B.f7,7,u.M)
B.hu=new A.a0([B.S,B.R,B.Y,B.T,B.A],A.am("a0<u>"))
B.F=new A.ax(0,"general")
B.hv=new A.a0([B.F],u.N)
B.fj={"=":0,"<":1,">":2,"\u2264":3,"\u2265":4}
B.b8=new A.ak(B.fj,5,u.M)
B.f6={sin:0,cos:1,tan:2}
B.dl=new A.ak(B.f6,3,u.M)
B.hw=new A.a0([B.aJ,B.aO,B.aK],A.am("a0<z>"))
B.a2=new A.ax(10,"bases")
B.ah=new A.ax(11,"distributions")
B.aF=new A.ax(12,"quartics")
B.hx=new A.a0([B.F,B.I,B.N,B.a3,B.ai,B.a6,B.O,B.a2,B.a5,B.ah,B.aF],u.N)
B.fk={"+":0,"\u2212":1,"\xd7":2,"\xf7":3,"^":4,"\xb2":5,"\xb3":6,"!":7,"%":8,"\u207b\xb9":9,E:10,"/":11}
B.hy=new A.ak(B.fk,12,u.M)
B.hz=new A.a0([B.F,B.I,B.a5],u.N)
B.fh={integral:0,diff:1,sum:2,product:3}
B.hA=new A.ak(B.fh,4,u.M)
B.hB=new A.a0([B.F,B.I,B.N,B.a3,B.ai,B.a6,B.O,B.a2,B.am,B.a5,B.ah],u.N)
B.hC=new A.a0([B.F,B.I,B.N,B.a3,B.ai,B.a6,B.O,B.a2,B.a5,B.ah,B.aF,B.am],u.N)
B.hD=new A.a0([B.F,B.I,B.N,B.a3,B.ai,B.a6,B.O,B.a2,B.av,B.a5,B.ah,B.am],u.N)
B.fg={mean:0,sd:1,sample:2,min:3,max:4,median:5,dot:6}
B.hE=new A.ak(B.fg,7,u.M)
B.f8={asinh:0,acosh:1,atanh:2}
B.hF=new A.ak(B.f8,3,u.M)
B.hG=new A.a0([B.F,B.am],u.N)
B.fe={"STO+":0,"STO\u2212":1,"STO\xd7":2,"STO\xf7":3}
B.hH=new A.ak(B.fe,4,u.M)
B.fd={cross:0,system:1}
B.hI=new A.ak(B.fd,2,u.M)
B.hJ=new A.a0([B.F,B.I,B.N,B.a3,B.ai,B.a6,B.O,B.a2,B.av,B.a5,B.ah],u.N)
B.hK=new A.a0([B.F,B.ah,B.a2,B.a3,B.av],u.N)
B.hL=new A.a0([B.F,B.I,B.N,B.a3,B.ai,B.a6,B.O,B.a2,B.a5,B.ah,B.aF,B.av],u.N)
B.fc={matrix:0,transpose:1,inverse:2,multiply:3,identity:4}
B.hM=new A.ak(B.fc,5,u.M)
B.hN=new A.a0([B.F,B.I,B.a2,B.aF],u.N)
B.hO=new A.a0([B.F,B.am,B.a2],u.N)
B.hP=new A.a0([B.F,B.I,B.N,B.a3,B.ai,B.a6,B.O,B.a2],u.N)
B.f5={x:0,"\u03c0":1,e:2,i:3,M:4,Ans:5,PreAns:6}
B.hQ=new A.ak(B.f5,7,u.M)
B.hR=new A.a0([B.F,B.I,B.a5,B.aF],u.N)
B.hS=new A.a0([B.F,B.ah,B.O,B.av,B.a3,B.am,B.a6],u.N)
B.hT=A.bj("rG")
B.hU=A.bj("rH")
B.hV=A.bj("ph")
B.hW=A.bj("pi")
B.hX=A.bj("pj")
B.hY=A.bj("pk")
B.hZ=A.bj("pl")
B.i_=A.bj("Q")
B.i0=A.bj("mB")
B.i1=A.bj("pN")
B.i2=A.bj("pO")
B.i3=A.bj("pP")
B.i4=new A.cW(0,"initial")
B.i5=new A.cX(0,"initial")
B.i6=new A.cW(1,"payment")
B.i7=new A.cX(1,"payment")
B.i8=new A.cW(2,"repetitions")
B.i9=new A.cX(2,"repetitions")})();(function staticFields(){$.li=null
$.aZ=A.i([],A.am("H<Q>"))
$.ny=null
$.nc=null
$.nb=null
$.om=null
$.oe=null
$.ot=null
$.lJ=null
$.lU=null
$.mU=null
$.lu=A.i([],A.am("H<B<Q>?>"))
$.nJ=null
$.nK=null
$.nL=null
$.nM=null
$.mC=A.lg("_lastQuoRemDigits")
$.mD=A.lg("_lastQuoRemUsed")
$.e5=A.lg("_lastRemUsed")
$.mE=A.lg("_lastRem_nsh")})();(function lazyInitializers(){var t=hunkHelpers.lazyFinal,s=hunkHelpers.lazy
t($,"rJ","oC",()=>A.ol("_$dart_dartClosure"))
t($,"rI","fD",()=>A.ol("_$dart_dartClosure_dartJSInterop"))
t($,"th","oU",()=>A.i([new J.eW()],A.am("H<dQ>")))
t($,"t_","oH",()=>A.bB(A.l4({
toString:function(){return"$receiver$"}})))
t($,"t0","oI",()=>A.bB(A.l4({$method$:null,
toString:function(){return"$receiver$"}})))
t($,"t1","oJ",()=>A.bB(A.l4(null)))
t($,"t2","oK",()=>A.bB(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
t($,"t5","oN",()=>A.bB(A.l4(void 0)))
t($,"t6","oO",()=>A.bB(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
t($,"t4","oM",()=>A.bB(A.nF(null)))
t($,"t3","oL",()=>A.bB(function(){try{null.$method$}catch(r){return r.message}}()))
t($,"t8","oQ",()=>A.bB(A.nF(void 0)))
t($,"t7","oP",()=>A.bB(function(){try{(void 0).$method$}catch(r){return r.message}}()))
t($,"tf","S",()=>A.bS(0))
t($,"td","ao",()=>A.bS(1))
t($,"te","oT",()=>A.bS(2))
t($,"tb","n2",()=>$.ao().m(0))
t($,"t9","n1",()=>A.bS(1e4))
s($,"tc","oS",()=>A.bd("^\\s*([+-]?)((0x[a-f0-9]+)|(\\d+)|([a-z0-9]+))\\s*$",!1))
t($,"ta","oR",()=>A.pA(8))
t($,"tg","fE",()=>A.mX(B.i_))
t($,"rN","mZ",()=>A.aT(1582,10,15))
t($,"rP","n0",()=>A.aT(4046,11,25))
t($,"rO","mY",()=>A.aT(1582,10,15))
t($,"rQ","n_",()=>A.aT(4046,11,25))
t($,"rL","cv",()=>A.V(10))
t($,"rK","oD",()=>A.bd("^([+-]?)(\\d*\\.?\\d+|\\d+\\.)(?:[Ee]([+-]?\\d+))?$",!0))
t($,"rM","oE",()=>A.bd("(?:\\d+\\.?\\d*|\\.\\d+)(?:E[+-]?\\d+)?|[a-zA-Z]+(?=\\()|\u207b\xb9|\xb2|\xb3|MatAns|Mat[A-D]|PreAns|Ans|[a-zA-Z\u03c0]|[()+*/^%,!<>=\u2264\u2265-]",!0))
t($,"rZ","mh",()=>A.mz(0))
t($,"rX","b9",()=>A.mz(1))
t($,"rY","c0",()=>A.mz(2))
t($,"rV","df",()=>A.aE("3.141592653589793238462643383279502884197169399375106",52))
t($,"rW","mg",()=>A.aE("2.302585092994045684017991454684364207601101488628773",52))
t($,"rR","oF",()=>A.V(10).ad(100))
t($,"rS","oG",()=>{var r=u.z
return A.nk(A.nw(B.a.c4(B.eQ,new A.jM(),u.bz),r,r),u.R,u.B)})})();(function nativeSupport(){!function(){var t=function(a){var n={}
n[a]=1
return Object.keys(hunkHelpers.convertToFastObject(n))[0]}
v.getIsolateTag=function(a){return t("___dart_"+a+v.isolateTag)}
var s="___dart_isolate_tags_"
var r=Object[s]||(Object[s]=Object.create(null))
var q="_ZxYxX"
for(var p=0;;p++){var o=t(q+"_"+p+"_")
if(!(o in r)){r[o]=1
v.isolateTag=o
break}}v.dispatchPropertyName=v.getIsolateTag("dispatch_record")}()
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.ca,SharedArrayBuffer:A.ca,ArrayBufferView:A.dG,DataView:A.f0,Float32Array:A.f1,Float64Array:A.f2,Int16Array:A.f3,Int32Array:A.f4,Int8Array:A.f5,Uint16Array:A.f6,Uint32Array:A.f7,Uint8ClampedArray:A.dH,CanvasPixelArray:A.dH,Uint8Array:A.dI})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.au.$nativeSuperclassTag="ArrayBufferView"
A.eb.$nativeSuperclassTag="ArrayBufferView"
A.ec.$nativeSuperclassTag="ArrayBufferView"
A.bN.$nativeSuperclassTag="ArrayBufferView"
A.ed.$nativeSuperclassTag="ArrayBufferView"
A.ee.$nativeSuperclassTag="ArrayBufferView"
A.aY.$nativeSuperclassTag="ArrayBufferView"})()
Function.prototype.$0=function(){return this()}
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
Function.prototype.$1$2=function(a,b){return this(a,b)}
Function.prototype.$6=function(a,b,c,d,e,f){return this(a,b,c,d,e,f)}
Function.prototype.$4=function(a,b,c,d){return this(a,b,c,d)}
Function.prototype.$1$1=function(a){return this(a)}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var t=document.scripts
function onLoad(b){for(var r=0;r<t.length;++r){t[r].removeEventListener("load",onLoad,false)}a(b.target)}for(var s=0;s<t.length;++s){t[s].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var t=A.rm
if(typeof dartMainRunner==="function"){dartMainRunner(t,[])}else{t([])}})})()