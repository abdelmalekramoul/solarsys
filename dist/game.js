"use strict";(()=>{var ut,yd,M0,Ki,tu,ta,bd,Ko,Sd,iu,nu,w0,kr=Symbol.for("pv"),na={},ia=[],T0=/^m(i|n|o|s|text|space)$/,Md=Array.isArray,wd=ia.slice,ws=Object.assign;function Ms(i){i&&i.parentNode&&i.remove()}function Qo(i,e,t,n,s){var r={type:i,props:e,key:t,ref:n,__k:null,__:null,__b:0,__e:null,__c:null,constructor:kr,__v:s||++yd,__i:-1,__u:0};return!s&&ut.vnode&&ut.vnode(r),r}function ln(i){return i.children}function jo(i,e){this.props=i,this.context=e,this.__g=0}function Ts(i,e){if(e!=null){for(var t;e<i.__k.length;e++)if((t=i.__k[e])&&t.__e)return t.__e;if(typeof i.type!="function"||i.props.__P)return null}return i.__&&Ts(i.__,i.__i+1)}function xd(i){(8&i.__g||(i.__g|=8,Ki.push(i),ta++))&&tu==ut.debounceRendering||((tu=ut.debounceRendering)||queueMicrotask)(Td)}function Td(){try{for(var i,e,t,n,s,r,o,a=1;Ki.length;)if(ut.__k&&ut.__k(),Ki.length>a&&Ki.sort(bd),i=Ki.shift(),a=Ki.length,i&&8&i.__g&&(s=i.__P)&&(n=(e=i.__v).__e,r=[],o=[],(t=ws({constructor:kr},e)).__v=e.__v+1,ut.vnode&&ut.vnode(t),su(s,t,e,i.__n,s.namespaceURI,32&e.__u?[n]:null,r,n||Ts(e),32&e.__u,o),t.__v=e.__v,t.__.__k[t.__i]=t,Cd(r,t,o),e.__=e.__e=null,t.__e!=n))for(;(t=t.__)&&t.__c&&!t.props.__P;)t.__e=null,t.__k.some(function(l){return l&&(t.__e=l.__e)})}finally{(ta=Ki.length)&&(tu||queueMicrotask)(Td)}}function Ad(i,e,t,n,s,r,o,a,l,c,u){var f,p,d,m,_,g,h,v=n.__k||ia;for(Md(e)||(e=[e]),l=A0(t,e,v,l,g=e.length),f=0;f<g;f++)(d=t.__k[f])!=null&&(p=~d.__i&&v[d.__i]||na,d.__i=f,h=su(i,d,p,s,r,o,a,l,c,u),m=d.__e,(p.ref!=d.ref||8&p.__u)&&(p.ref&&ru(p.ref,null,d,p),d.ref&&u.push(d.ref,d.__c||m,d)),_=_||m,!(4&d.__u)||d.__v&&l&&l==p.__e&&typeof d.type=="function"?typeof d.type=="function"&&h!==void 0?l=h:m&&(l=m.nextSibling):l=Ed(d,l,i,!p.__v),p.__&&(p.__=p.__e=null),d.__u&=-21);return t.__e=_,l}function A0(i,e,t,n,s){var r,o,a,l,c,u,f,p,d,m=t.length,_=m,g=0,h=0,v=i.__k=Array(s);for(r=0;r<s;r++)(o=e[r])!=null&&typeof o!="boolean"&&typeof o!="function"?(typeof o!="object"||o.constructor===String?o=v[r]=Qo(null,o):Md(o)?o=v[r]=Qo(ln,{children:o}):o.constructor===kr&&o.__b?o=v[r]=Qo(o.type,o.props,o.key,o.ref,o.__v):v[r]=o,l=r+g,o.__=i,o.__b=i.__b+1,a=null,~(c=o.__i=E0(o,t,l,_))&&(_--,(a=t[c])&&(a.__u|=2)),a&&a.__v?(o.__u|=16,c==l-1?g--:c==l+1?g++:c!=l&&(c>l?g--:g++,h=1)):(~c||(s>m?g--:s<m&&g++),typeof o.type!="function"&&(o.__u|=4))):v[r]=null;if(h){for(u=[],f=[],r=0;r<s;r++)if((o=v[r])&&16&o.__u){for(g=0,p=u.length;g<p;)u[d=g+p>>1]<o.__i?g=d+1:p=d;u[g]=o.__i,f[r]=g+1}for(g=u.length;r--;)f[r]&&(f[r]==g?g--:v[r].__u|=4)}if(_)for(r=0;r<m;r++)!(a=t[r])||2&a.__u||(a.__e==n&&(n=Ts(a)),ou(a,a));return n}function Ed(i,e,t,n){var s,r,o,a,l;if(typeof i.type=="function"){if(i.props.__P)return e;if(s=i.__k)for(r=0;r<s.length;r++)(o=s[r])&&(o.__=i,e=Ed(o,e,t,!1));return e}for(e&&!e.parentNode&&(e=Ts(i))&&!e.parentNode&&(e=null),a=i.__e,l=e;l&&l.nodeType==8;)l=l.nextSibling;for(a!=l&&(!n&&t.moveBefore&&a.parentNode?t.moveBefore(a,e):t.insertBefore(a,e||null)),e=a;(e=e&&e.nextSibling)&&e.nodeType==8&&!e.data.startsWith("$s"););return e}function E0(i,e,t,n){var s,r=i.key,o=i.type,a=e[t],l=a&&!(2&a.__u);if(a===null&&r==null||l&&r==a.key&&o==a.type)return t;if(n>(l?1:0)){for(s=t-1;s>=0;s--)if((a=e[s])&&!(2&a.__u)&&r==a.key&&o==a.type)return s;for(s=t+1;s<e.length;s++)if((a=e[s])&&!(2&a.__u)&&r==a.key&&o==a.type)return s}return-1}function _d(i,e,t){t==null&&(t=""),e[0]=="-"?i.setProperty(e,t):i[e]=t}function Jo(i,e,t,n,s){var r,o;if(e=="style")if(typeof t=="string")i.style.cssText=t;else{if(typeof n=="string"&&(i.style.cssText=n=""),n)for(e in n)t&&e in t||_d(i.style,e);if(t)for(e in t)n&&t[e]===n[e]||_d(i.style,e,t[e])}else if(e[0]=="o"&&e[1]=="n")typeof t!="function"&&(t=null),(i.__e||(i.__e={}))[e]=t,t&&typeof n=="function"||(o=nu[e]||(nu[e]=R0(e)),(i.__a||(i.__a={}))[e]=iu,r=e!=(e=e.replace(Sd,"$1")),(e=e.slice(2))[0]<"a"&&(e=e.toLowerCase()),t?i.addEventListener(e,o,r):i.removeEventListener(e,o,r));else{if(s=="http://www.w3.org/2000/svg")e=e.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(e!="width"&&e!="height"&&e!="href"&&e!="list"&&e!="form"&&e!="tabIndex"&&e!="download"&&e!="rowSpan"&&e!="colSpan"&&e!="role"&&e!="popover"&&e in i)try{return void(i[e]=t??"")}catch{}if(typeof t=="function")return;t==null||t===!1&&e[4]!="-"?i.removeAttribute(e):i.setAttribute(e,e=="popover"&&t==1?"":t)}}function R0(i){return function(e){var t=this.__e;if(t){if(t=t[i],e[Ko]==null)e[Ko]=iu++;else if(e[Ko]<this.__a[i])return;return t(ut.event?ut.event(e):e)}}}function su(i,e,t,n,s,r,o,a,l,c){var u,f,p,d,m,_,g,h,v,b,y,w,S,x,T,I,R,P,U=e.type;if(e.constructor!==kr)return null;128&t.__u&&(l=32&t.__u,u=t.__c.__z)&&(e.__u|=l,f=r=[],u.nodeType==8?a=ea(u,r):r.push(u),a=r[0]||a),(u=ut.__b)&&u(e);e:if(typeof U=="function"){p=o.length;try{if(h=e.props,v=(u=U.prototype)&&u.render,b=(u=U.contextType)&&n[u.__c],y=u?b?b.props.value:u.__:n,(d=t.__c)?(e.__c=d,2&d.__g&&(d.__g|=1)):(v?e.__c=d=new U(h,y):(e.__c=d=new jo(h,y),d.constructor=U,d.render=P0),b&&b.sub(d),d.state||(d.state={}),d.__n=n,d.__g|=8,d.__h=[],d.__k=[]),v&&(d.__s||(d.__s=d.state),U.getDerivedStateFromProps&&(d.__s==d.state&&(d.__s=ws({},d.__s)),ws(d.__s,U.getDerivedStateFromProps(h,d.__s)))),m=d.props,_=d.state,d.__v=e,t.__c){if(h!==m&&v&&!U.getDerivedStateFromProps&&d.componentWillReceiveProps&&d.componentWillReceiveProps(h,y),e.__v==t.__v&&!(8&d.__g)||!(4&d.__g)&&d.shouldComponentUpdate&&d.shouldComponentUpdate(h,d.__s,y)===!1){e.__v!=t.__v&&(d.props=h,d.state=d.__s,d.__g&=-9),e.__e=t.__e,e.__k=t.__k,e.__k.some(function(D){D&&(D.__=e)}),ia.push.apply(d.__h,d.__k),d.__k=[],d.__h.length&&o.push(d),a=Ts(t);break e}d.componentWillUpdate&&d.componentWillUpdate(h,d.__s,y),v&&d.componentDidUpdate&&d.__h.push(function(){d.componentDidUpdate(m,_,g)})}else v&&!U.getDerivedStateFromProps&&d.componentWillMount&&d.componentWillMount(),v&&d.componentDidMount&&d.__h.push(d.componentDidMount);d.context=y,d.props=h,d.__P=i,d.__g&=-5,w=ut.__r,S=v?1:25;do d.__g&=-9,w&&w(e),u=d.render(d.props,d.state=d.__s,d.context);while(8&d.__g&&--S);v&&(ia.push.apply(d.__h,d.__k),d.__k=[]),d.state=d.__s,d.getChildContext&&(n=ws({},n,d.getChildContext())),v&&t.__c&&d.getSnapshotBeforeUpdate&&(g=d.getSnapshotBeforeUpdate(m,_)),x=u&&u.type===ln&&u.key==null?u.props.children:u,h.__P&&(u=a,s=(i=h.__P).namespaceURI,l=r=null,t.props&&t.props.__P!=i&&(t.__k.some(function(D){D&&ou(D,D)}),t.__k=null),a=t.__k&&Ts(t,0)),a=Ad(i,x,e,t,n,s,r,o,a,l,c),h.__P&&(e.__e=null,a=u),e.__u&=-161,f&&f.some(Ms),d.__h.length&&o.push(d),1&d.__g&&(d.__g&=-4)}catch(D){if(o.length=p,e.__v=null,l||r)if(D&&D.then){if(e.__u|=128|l,r){for(~(R=r.indexOf(a||void 0))||(R=r.length);(P=r[R-1])&&P.nodeType==8;)R--;for(;R<r.length;R++)if(P=r[R])if(r[R]=null,T){if(P==I)break}else{if(P.nodeType!=8)break;P.data.startsWith("$s")&&(I=ea(T=P))}}if(!T){for(;a&&a.nodeType==8&&a.nextSibling;)a=a.nextSibling;T=a}(u=ea(T=e.__c.__z||(e.__c.__z=T)))?(e.__e=T,a=u):e.__e=a,a=a&&a.nextSibling}else r&&r.some(Ms);else e.__e=t.__e;e.__k||(e.__k=t.__k||[]),e.__k.some(function(k){k&&(k.__=e)}),D&&D.then||Rd(e),(u=t.__c)&&u.__v!=e&&((e.__c=u).__v=e),ut.__e(D,e,t)}}else a=e.__e=C0(t.__e,e,t,n,s,r,o,l,c,i);return(u=ut.diffed)&&u(e),a}function ea(i,e){if(i&&i.nodeType==8&&i.data.startsWith("$s"))for(var t=1;i=i.nextSibling;){if(i.nodeType==8){if(i.data.startsWith("$s"))t++;else if(i.data.startsWith("/$s")&&!--t)return i}e&&e.push(i)}}function Rd(i){i&&(i.__c&&(i.__c.__g|=4),i.__k&&i.__k.some(Rd))}function Cd(i,e,t){for(var n=0;n<t.length;)ru(t[n++],t[n++],t[n++]);ut.__c&&ut.__c(e,i),i.some(function(s){try{i=s.__h,s.__h=[],i.some(function(r){r.call(s)})}catch(r){ut.__e(r,s.__v)}})}function C0(i,e,t,n,s,r,o,a,l,c){var u,f,p,d,m,_,g,h,v=t.props||na,b=e.props,y=e.type;if(y=="svg"?s="http://www.w3.org/2000/svg":y=="math"?s="http://www.w3.org/1998/Math/MathML":s||(s="http://www.w3.org/1999/xhtml"),r){for(u=0;u<r.length;u++)if((m=r[u])&&(y?m.localName==y:m.nodeType==3)){i=m,r[u]=null;break}}if(!i){if(h=c.ownerDocument||document,!y)return h.createTextNode(b);i=h.createElementNS(s,y,b.is?b:c),a&&(ut.__m&&ut.__m(e,r),a=!1),r=null}if(y){if(c=y=="template"&&i.content||i,r=y=="textarea"&&b.defaultValue!=null?null:r&&wd.call(c.childNodes),!a&&r)for(v={},u=0;u<i.attributes.length;u++)v[(m=i.attributes[u]).name]=m.value;for(u in v)m=v[u],u=="dangerouslySetInnerHTML"?p=m:u=="children"||u in b||u=="value"&&"defaultValue"in b||u=="checked"&&"defaultChecked"in b||Jo(i,u,null,m,s);for(u in b)m=b[u],u=="children"?d=m:u=="dangerouslySetInnerHTML"?f=m:u=="value"?_=m:u=="checked"?g=m:a&&typeof m!="function"||v[u]===m||Jo(i,u,m,v[u],s);f?(a||p&&(f.__html==p.__html||f.__html==i.innerHTML)||(i.innerHTML=f.__html),e.__k=[]):(p&&(i.textContent=""),(y=="foreignObject"||s=="http://www.w3.org/1998/Math/MathML"&&T0.test(y))&&(s="http://www.w3.org/1999/xhtml"),Ad(c,d,e,t,n,s,r,o,r?r[0]:t.__k&&Ts(t,0),a,l),r&&r.some(Ms)),a&&y!="textarea"||(u="value",y=="progress"&&_==null?i.removeAttribute(u):_==null||_===i[u]&&(y!="progress"||_)||Jo(i,u,_,v[u],s),u="checked",g!=null&&g!=i[u]&&Jo(i,u,g,v[u],s))}else v===b||a&&i.data==b||(i.data=b);return i}function ru(i,e,t,n){try{typeof i=="function"?e?e.__x=i(e)||1:n&&(n=n.__c||n.__e)&&(e=n.__x)&&(n.__x=null,typeof e=="function"?e():i(null)):i.current=e}catch(s){ut.__e(s,t)}}function ou(i,e,t){var n,s,r,o;if(ut.unmount&&ut.unmount(i),!(n=i.ref)||n.current&&n.current!=i.__e||ru(n,null,e,i),n=i.__c){if(n.componentWillUnmount)try{n.componentWillUnmount()}catch(a){ut.__e(a,e)}n.__P=n.__n=null}if(n=i.__k)for(o=0;o<n.length;o++)n[o]&&ou(n[o],e,typeof i.type!="function"||t&&!i.props.__P);t||((n=i.__c)&&(n=n.__z)&&(s=ea(n,r=[]))&&(n==i.__e&&r.some(Ms),Ms(s),Ms(n)),Ms(i.__e)),i.__e=i.__c=i.__=null}function P0(i,e,t){return this.constructor(i,t)}function au(i,e){var t,n,s,r;ut.__&&ut.__(i,e),e.nodeType==9&&(e=e.documentElement),n=(t=i&&32&i.__u)?null:e.__k,e.__k=Qo(ln,{children:[i]}),s=[],r=[],su(e,e.__k,n||na,na,e.namespaceURI,n?null:e.firstChild?wd.call(e.childNodes):null,s,n?n.__e:e.firstChild,t,r),Cd(s,e.__k,r),e.__k.props.children=null}ut={__e:function(i,e,t,n){for(var s,r,o;e=e.__;)if((s=e.__c)&&(e=s.__v)&&!(1&s.__g)){s.__g|=4;try{if((o=(r=s.constructor)&&r.getDerivedStateFromError)&&s.setState(r.getDerivedStateFromError(i)),s.componentDidCatch&&(s.componentDidCatch(i,n||{}),o=1),o&&8&s.__g)return void(s.__g|=2)}catch(a){i=a}}throw ta=0,i}},yd=0,M0=function(i){return i!=null&&i.constructor===kr},jo.prototype.setState=function(i,e){var t=this.__s;t&&t!=this.state||(t=this.__s=ws({},this.state)),typeof i=="function"&&(i=i(ws({},t),this.props)),i&&(ws(t,i),this.__v&&(e&&this.__k.push(e),xd(this)))},jo.prototype.forceUpdate=function(i){this.__v&&(this.__g|=4,i&&this.__h.push(i),xd(this))},jo.prototype.render=ln,Ki=[],ta=0,bd=function(i,e){return i.__v.__b-e.__v.__b},Ko=Symbol(),Sd=/(PointerCapture)$|Capture$/i,iu=0,nu={},w0=0;var cf=0,Bu=1,uf=2;var co=1,hf=2,yr=3,pi=0,hn=1,zt=2,Vi=0,mi=1,Sn=2,zu=3,Vu=4,df=5;var ks=100,ff=101,pf=102,mf=103,gf=104,vf=200,xf=201,_f=202,yf=203,Gu=204,Hu=205,bf=206,Sf=207,Mf=208,wf=209,Tf=210,Af=211,Ef=212,Rf=213,Cf=214,Fa=0,Oa=1,ka=2,dr=3,Ba=4,za=5,Va=6,Ga=7,Wu=0,Pf=1,If=2,Fn=0,qu=1,Xu=2,Yu=3,$u=4,Zu=5,Ju=6,Ku=7;var Qu=300,Gi=301,ls=302,uo=303,ho=304,Ls=1e3,un=1001,Ha=1002,xt=1003,ml=1004;var ju=1005;var pt=1006,Lf=1007;var On=1008;var dn=1009,eh=1010,th=1011,br=1012,gl=1013,Mn=1014,Yt=1015,$t=1016,vl=1017,xl=1018,Bs=1020,nh=35902,ih=35899,sh=1021,rh=1022,It=1023,ci=1026,gi=1027,Sr=1028,_l=1029,cs=1030,yl=1031;var bl=1033,fo=33776,po=33777,mo=33778,go=33779,Sl=35840,Ml=35841,wl=35842,Tl=35843,Al=36196,El=37492,Rl=37496,Cl=37488,Pl=37489,vo=37490,Il=37491,Ll=37808,Dl=37809,Nl=37810,Ul=37811,Fl=37812,Ol=37813,kl=37814,Bl=37815,zl=37816,Vl=37817,Gl=37818,Hl=37819,Wl=37820,ql=37821,Xl=36492,Yl=36494,$l=36495,Zl=36283,Jl=36284,xo=36285,Kl=36286;var Xr=2300,Wa=2301,Na=2302,Lu=2303,Du=2400,Nu=2401,Uu=2402;var Df=3200;var oh=0,Nf=1,wn="",Ut="srgb",Yr="srgb-linear",$r="linear",dt="srgb";var Ua=7680;var Uf=519,Ff=512,Of=513,kf=514,_o=515,Bf=516,zf=517,yo=518,ah=519,Vf=35044;var bt="300 es",Nn=2e3,Zr=2001;function I0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var L0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(L0.Float16Array=Float16Array);function D0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gf(){let i=Jr("canvas");return i.style.display="block",i}var Pd={},fr=null;function lh(...i){let e="THREE."+i.shift();fr?fr("log",e,...i):console.log(e,...i)}function Hf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Oe(...i){i=Hf(i);let e="THREE."+i.shift();if(fr)fr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ve(...i){i=Hf(i);let e="THREE."+i.shift();if(fr)fr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function li(...i){let e=i.join(" ");e in Pd||(Pd[e]=!0,Oe(...i))}function Wf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var qf={[Fa]:Fa,[ka]:Va,[Ba]:Ba,[dr]:za,[Oa]:Oa,[Va]:ka,[Ga]:Ga,[za]:dr},ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var lu=Math.PI/180,qa=180/Math.PI;function bo(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function Qe(i,e,t){return Math.max(e,Math.min(t,i))}function N0(i,e){return(i%e+e)%e}function cu(i,e,t){return(1-t)*i+t*e}function Ql(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ch(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function U0(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=ch(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function F0(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=ch(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ce=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xe=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],p=r[o+0],d=r[o+1],m=r[o+2],_=r[o+3];if(f!==_||l!==p||c!==d||u!==m){let g=l*p+c*d+u*m+f*_;g<0&&(p=-p,d=-d,m=-m,_=-_,g=-g);let h=1-a;if(g<.9995){let v=Math.acos(g),b=Math.sin(v);h=Math.sin(h*v)/b,a=Math.sin(a*v)/b,l=l*h+p*a,c=c*h+d*a,u=u*h+m*a,f=f*h+_*a}else{l=l*h+p*a,c=c*h+d*a,u=u*h+m*a,f=f*h+_*a;let v=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=v,c*=v,u*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[o],p=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+u*f+l*d-c*p,e[t+1]=l*m+u*p+c*f-a*d,e[t+2]=c*m+u*d+a*p-l*f,e[t+3]=u*m-a*f-l*p-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),f=a(r/2),p=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=p*u*f+c*d*m,this._y=c*d*f-p*u*m,this._z=c*u*m+p*d*f,this._w=c*u*f-p*d*m;break;case"YXZ":this._x=p*u*f+c*d*m,this._y=c*d*f-p*u*m,this._z=c*u*m-p*d*f,this._w=c*u*f+p*d*m;break;case"ZXY":this._x=p*u*f-c*d*m,this._y=c*d*f+p*u*m,this._z=c*u*m+p*d*f,this._w=c*u*f-p*d*m;break;case"ZYX":this._x=p*u*f-c*d*m,this._y=c*d*f+p*u*m,this._z=c*u*m-p*d*f,this._w=c*u*f+p*d*m;break;case"YZX":this._x=p*u*f+c*d*m,this._y=c*d*f+p*u*m,this._z=c*u*m-p*d*f,this._w=c*u*f-p*d*m;break;case"XZY":this._x=p*u*f-c*d*m,this._y=c*d*f-p*u*m,this._z=c*u*m+p*d*f,this._w=c*u*f+p*d*m;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],p=n+a+f;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},M=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Id.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Id.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*u,this.y=n+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return uu.copy(this).projectOnVector(e),this.sub(uu)}reflect(e){return this.sub(uu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},uu=new M,Id=new Xe,Ie=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],p=n[2],d=n[5],m=n[8],_=s[0],g=s[3],h=s[6],v=s[1],b=s[4],y=s[7],w=s[2],S=s[5],x=s[8];return r[0]=o*_+a*v+l*w,r[3]=o*g+a*b+l*S,r[6]=o*h+a*y+l*x,r[1]=c*_+u*v+f*w,r[4]=c*g+u*b+f*S,r[7]=c*h+u*y+f*x,r[2]=p*_+d*v+m*w,r[5]=p*g+d*b+m*S,r[8]=p*h+d*y+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,p=a*l-u*r,d=c*r-o*l,m=t*f+n*p+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=f*_,e[1]=(s*c-u*n)*_,e[2]=(a*n-s*o)*_,e[3]=p*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return li("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hu.makeScale(e,t)),this}rotate(e){return li("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hu.makeRotation(-e)),this}translate(e,t){return li("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hu=new Ie,Ld=new Ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dd=new Ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function O0(){let i={enabled:!0,workingColorSpace:Yr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===dt&&(s.r=Ui(s.r),s.g=Ui(s.g),s.b=Ui(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===dt&&(s.r=hr(s.r),s.g=hr(s.g),s.b=hr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===wn?$r:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Yr]:{primaries:e,whitePoint:n,transfer:$r,toXYZ:Ld,fromXYZ:Dd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:Ld,fromXYZ:Dd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),i}var nt=O0();function Ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ks,Xa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ks===void 0&&(Ks=Jr("canvas")),Ks.width=e.width,Ks.height=e.height;let s=Ks.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ks}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Jr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ui(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ui(t[n]/255)*255):t[n]=Ui(t[n]);return{data:t,width:e.width,height:e.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},k0=0,pr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=bo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(du(s[o].image)):r.push(du(s[o]))}else r=du(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function du(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}var B0=0,fu=new M,Xt=class i extends ui{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=un,s=un,r=pt,o=On,a=It,l=dn,c=i.DEFAULT_ANISOTROPY,u=wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=bo(),this.name="",this.source=new pr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fu).x}get height(){return this.source.getSize(fu).y}get depth(){return this.source.getSize(fu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Oe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Oe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ls:e.x=e.x-Math.floor(e.x);break;case un:e.x=e.x<0?0:1;break;case Ha:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ls:e.y=e.y-Math.floor(e.y);break;case un:e.y=e.y<0?0:1;break;case Ha:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=Qu;Xt.DEFAULT_ANISOTROPY=1;var Le=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Qe(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],f=l[8],p=l[1],d=l[5],m=l[9],_=l[2],g=l[6],h=l[10];if(Math.abs(u-p)<.01&&Math.abs(f-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+p)<.1&&Math.abs(f+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,y=(d+1)/2,w=(h+1)/2,S=(u+p)/4,x=(f+_)/4,T=(m+g)/4;return b>y&&b>w?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=S/n,r=x/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=T/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=x/r,s=T/r),this.set(n,s,r,t),this}let v=Math.sqrt((g-m)*(g-m)+(f-_)*(f-_)+(p-u)*(p-u));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(f-_)/v,this.z=(p-u)/v,this.w=Math.acos((c+d+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ya=class extends ui{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Le(0,0,e,t),this.scissorTest=!1,this.viewport=new Le(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Xt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:pt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new pr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ft=class extends Ya{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Kr=class extends Xt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xt,this.minFilter=xt,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $a=class extends Xt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xt,this.minFilter=xt,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ee=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,u,f,p,d,m,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,f,p,d,m,_,g)}set(e,t,n,s,r,o,a,l,c,u,f,p,d,m,_,g){let h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=s,h[1]=r,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=u,h[10]=f,h[14]=p,h[3]=d,h[7]=m,h[11]=_,h[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Qs.setFromMatrixColumn(e,0).length(),r=1/Qs.setFromMatrixColumn(e,1).length(),o=1/Qs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let p=o*u,d=o*f,m=a*u,_=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+m*c,t[5]=p-_*c,t[9]=-a*l,t[2]=_-p*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let p=l*u,d=l*f,m=c*u,_=c*f;t[0]=p+_*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-m,t[6]=_+p*a,t[10]=o*l}else if(e.order==="ZXY"){let p=l*u,d=l*f,m=c*u,_=c*f;t[0]=p-_*a,t[4]=-o*f,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*u,t[9]=_-p*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let p=o*u,d=o*f,m=a*u,_=a*f;t[0]=l*u,t[4]=m*c-d,t[8]=p*c+_,t[1]=l*f,t[5]=_*c+p,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let p=o*l,d=o*c,m=a*l,_=a*c;t[0]=l*u,t[4]=_-p*f,t[8]=m*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*f+m,t[10]=p-_*f}else if(e.order==="XZY"){let p=o*l,d=o*c,m=a*l,_=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=p*f+_,t[5]=o*u,t[9]=d*f-m,t[2]=m*f-d,t[6]=a*u,t[10]=_*f+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(z0,e,V0)}lookAt(e,t,n){let s=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Qi.crossVectors(n,xn),Qi.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Qi.crossVectors(n,xn)),Qi.normalize(),sa.crossVectors(xn,Qi),s[0]=Qi.x,s[4]=sa.x,s[8]=xn.x,s[1]=Qi.y,s[5]=sa.y,s[9]=xn.y,s[2]=Qi.z,s[6]=sa.z,s[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],p=n[9],d=n[13],m=n[2],_=n[6],g=n[10],h=n[14],v=n[3],b=n[7],y=n[11],w=n[15],S=s[0],x=s[4],T=s[8],I=s[12],R=s[1],P=s[5],U=s[9],D=s[13],k=s[2],G=s[6],W=s[10],B=s[14],X=s[3],Y=s[7],ee=s[11],fe=s[15];return r[0]=o*S+a*R+l*k+c*X,r[4]=o*x+a*P+l*G+c*Y,r[8]=o*T+a*U+l*W+c*ee,r[12]=o*I+a*D+l*B+c*fe,r[1]=u*S+f*R+p*k+d*X,r[5]=u*x+f*P+p*G+d*Y,r[9]=u*T+f*U+p*W+d*ee,r[13]=u*I+f*D+p*B+d*fe,r[2]=m*S+_*R+g*k+h*X,r[6]=m*x+_*P+g*G+h*Y,r[10]=m*T+_*U+g*W+h*ee,r[14]=m*I+_*D+g*B+h*fe,r[3]=v*S+b*R+y*k+w*X,r[7]=v*x+b*P+y*G+w*Y,r[11]=v*T+b*U+y*W+w*ee,r[15]=v*I+b*D+y*B+w*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],p=e[10],d=e[14],m=e[3],_=e[7],g=e[11],h=e[15],v=l*d-c*p,b=a*d-c*f,y=a*p-l*f,w=o*d-c*u,S=o*p-l*u,x=o*f-a*u;return t*(_*v-g*b+h*y)-n*(m*v-g*w+h*S)+s*(m*b-_*w+h*x)-r*(m*y-_*S+g*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],p=e[10],d=e[11],m=e[12],_=e[13],g=e[14],h=e[15],v=t*a-n*o,b=t*l-s*o,y=t*c-r*o,w=n*l-s*a,S=n*c-r*a,x=s*c-r*l,T=u*_-f*m,I=u*g-p*m,R=u*h-d*m,P=f*g-p*_,U=f*h-d*_,D=p*h-d*g,k=v*D-b*U+y*P+w*R-S*I+x*T;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/k;return e[0]=(a*D-l*U+c*P)*G,e[1]=(s*U-n*D-r*P)*G,e[2]=(_*x-g*S+h*w)*G,e[3]=(p*S-f*x-d*w)*G,e[4]=(l*R-o*D-c*I)*G,e[5]=(t*D-s*R+r*I)*G,e[6]=(g*y-m*x-h*b)*G,e[7]=(u*x-p*y+d*b)*G,e[8]=(o*U-a*R+c*T)*G,e[9]=(n*R-t*U-r*T)*G,e[10]=(m*S-_*y+h*v)*G,e[11]=(f*y-u*S-d*v)*G,e[12]=(a*I-o*P-l*T)*G,e[13]=(t*P-n*I+s*T)*G,e[14]=(_*b-m*w-g*v)*G,e[15]=(u*w-f*b+p*v)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,f=a+a,p=r*c,d=r*u,m=r*f,_=o*u,g=o*f,h=a*f,v=l*c,b=l*u,y=l*f,w=n.x,S=n.y,x=n.z;return s[0]=(1-(_+h))*w,s[1]=(d+y)*w,s[2]=(m-b)*w,s[3]=0,s[4]=(d-y)*S,s[5]=(1-(p+h))*S,s[6]=(g+v)*S,s[7]=0,s[8]=(m+b)*x,s[9]=(g-v)*x,s[10]=(1-(p+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Qs.set(s[0],s[1],s[2]).length(),a=Qs.set(s[4],s[5],s[6]).length(),l=Qs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),$n.copy(this);let c=1/o,u=1/a,f=1/l;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=u,$n.elements[5]*=u,$n.elements[6]*=u,$n.elements[8]*=f,$n.elements[9]*=f,$n.elements[10]*=f,t.setFromRotationMatrix($n),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Nn,l=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(n-s),p=(t+e)/(t-e),d=(n+s)/(n-s),m,_;if(l)m=r/(o-r),_=o*r/(o-r);else if(a===Nn)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Zr)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Nn,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-s),p=-(t+e)/(t-e),d=-(n+s)/(n-s),m,_;if(l)m=1/(o-r),_=o/(o-r);else if(a===Nn)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===Zr)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Qs=new M,$n=new Ee,z0=new M(0,0,0),V0=new M(1,1,1),Qi=new M,sa=new M,xn=new M,Nd=new Ee,Ud=new Xe,hi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],p=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Nd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ud.setFromEuler(this),this.setFromQuaternion(Ud,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hi.DEFAULT_ORDER="XYZ";var Qr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},G0=0,Fd=new M,js=new Xe,Pi=new Ee,ra=new M,Br=new M,H0=new M,W0=new Xe,Od=new M(1,0,0),kd=new M(0,1,0),Bd=new M(0,0,1),zd={type:"added"},q0={type:"removed"},er={type:"childadded",child:null},pu={type:"childremoved",child:null},mu=!0,gu=!0,Bt=class i extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=bo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new M,t=new hi,n=new Xe,s=new M(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ee},normalMatrix:{value:new Ie}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=mu,this.matrixWorldAutoUpdate=gu,this.matrixWorldNeedsUpdate=!1,this.layers=new Qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.multiply(js),this}rotateOnWorldAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.premultiply(js),this}rotateX(e){return this.rotateOnAxis(Od,e)}rotateY(e){return this.rotateOnAxis(kd,e)}rotateZ(e){return this.rotateOnAxis(Bd,e)}translateOnAxis(e,t){return Fd.copy(e).applyQuaternion(this.quaternion),this.position.add(Fd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Od,e)}translateY(e){return this.translateOnAxis(kd,e)}translateZ(e){return this.translateOnAxis(Bd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ra.copy(e):ra.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(Br,ra,this.up):Pi.lookAt(ra,Br,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),js.setFromRotationMatrix(Pi),this.quaternion.premultiply(js.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ve("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zd),er.child=e,this.dispatchEvent(er),er.child=null):Ve("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(q0),pu.child=e,this.dispatchEvent(pu),pu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zd),er.child=e,this.dispatchEvent(er),er.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,e,H0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,W0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),p=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),gu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),gu=e}};Bt.DEFAULT_UP=new M(0,1,0);var Is=class extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},X0={type:"move"},mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Is,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Is,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new M,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new M),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Is,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new M,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new M,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),h=this._getHandJoint(c,_);g!==null&&(h.matrix.fromArray(g.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=g.radius),h.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=u.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&p>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(X0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Is;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Xf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},As={h:0,s:0,l:0};function vu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=nt.workingColorSpace){if(e=N0(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=vu(o,r,e+1/3),this.g=vu(o,r,e),this.b=vu(o,r,e-1/3)}return nt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ut){function n(r){r!==void 0&&parseFloat(r)<1&&Oe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Oe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let n=Xf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ui(e.r),this.g=Ui(e.g),this.b=Ui(e.b),this}copyLinearToSRGB(e){return this.r=hr(e.r),this.g=hr(e.g),this.b=hr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return nt.workingToColorSpace(sn.copy(this),e),Math.round(Qe(sn.r*255,0,255))*65536+Math.round(Qe(sn.g*255,0,255))*256+Math.round(Qe(sn.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(sn.copy(this),t);let n=sn.r,s=sn.g,r=sn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=Ut){nt.workingToColorSpace(sn.copy(this),e);let t=sn.r,n=sn.g,s=sn.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Zn),this.setHSL(Zn.h+e,Zn.s+t,Zn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Zn),e.getHSL(As),Zn.s===0&&(Zn.h=As.h),As.s===0&&(As.h=Zn.h);let n=cu(Zn.h,As.h,t),s=cu(Zn.s,As.s,t),r=cu(Zn.l,As.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new He;He.NAMES=Xf;var Fi=class extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Jn=new M,Ii=new M,xu=new M,Li=new M,tr=new M,nr=new M,Vd=new M,_u=new M,yu=new M,bu=new M,Su=new Le,Mu=new Le,wu=new Le,jr=class i{constructor(e=new M,t=new M,n=new M){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Jn.subVectors(e,t),s.cross(Jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Jn.subVectors(s,t),Ii.subVectors(n,t),xu.subVectors(e,t);let o=Jn.dot(Jn),a=Jn.dot(Ii),l=Jn.dot(xu),c=Ii.dot(Ii),u=Ii.dot(xu),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let p=1/f,d=(c*l-a*u)*p,m=(o*u-a*l)*p;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Li.x),l.addScaledVector(o,Li.y),l.addScaledVector(a,Li.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Su.setScalar(0),Mu.setScalar(0),wu.setScalar(0),Su.fromBufferAttribute(e,t),Mu.fromBufferAttribute(e,n),wu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Su,r.x),o.addScaledVector(Mu,r.y),o.addScaledVector(wu,r.z),o}static isFrontFacing(e,t,n,s){return Jn.subVectors(n,t),Ii.subVectors(e,t),Jn.cross(Ii).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),Jn.cross(Ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;tr.subVectors(s,n),nr.subVectors(r,n),_u.subVectors(e,n);let l=tr.dot(_u),c=nr.dot(_u);if(l<=0&&c<=0)return t.copy(n);yu.subVectors(e,s);let u=tr.dot(yu),f=nr.dot(yu);if(u>=0&&f<=u)return t.copy(s);let p=l*f-u*c;if(p<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(tr,o);bu.subVectors(e,r);let d=tr.dot(bu),m=nr.dot(bu);if(m>=0&&d<=m)return t.copy(r);let _=d*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(nr,a);let g=u*m-d*f;if(g<=0&&f-u>=0&&d-m>=0)return Vd.subVectors(r,s),a=(f-u)/(f-u+(d-m)),t.copy(s).addScaledVector(Vd,a);let h=1/(g+_+p);return o=_*h,a=p*h,t.copy(n).addScaledVector(tr,o).addScaledVector(nr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},di=class{constructor(e=new M(1/0,1/0,1/0),t=new M(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Kn):Kn.fromBufferAttribute(r,o),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),oa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),oa.copy(n.boundingBox)),oa.applyMatrix4(e.matrixWorld),this.union(oa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(zr),aa.subVectors(this.max,zr),ir.subVectors(e.a,zr),sr.subVectors(e.b,zr),rr.subVectors(e.c,zr),!Tu(Y0,ir,sr,rr,aa)))return!1;ji.subVectors(sr,ir),es.subVectors(rr,sr),Es.subVectors(ir,rr);let t=[0,-ji.z,ji.y,0,-es.z,es.y,0,-Es.z,Es.y,ji.z,0,-ji.x,es.z,0,-es.x,Es.z,0,-Es.x,-ji.y,ji.x,0,-es.y,es.x,0,-Es.y,Es.x,0];return Tu(t,ir,sr,rr,aa)?(la.crossVectors(ji,es),t=[la.x,la.y,la.z],Tu(t,ir,sr,rr,aa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Di=[new M,new M,new M,new M,new M,new M,new M,new M],Kn=new M,oa=new di,ir=new M,sr=new M,rr=new M,ji=new M,es=new M,Es=new M,zr=new M,aa=new M,la=new M,Rs=new M,Y0=[1,0,0,0,1,0,0,0,1];function Tu(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Rs.fromArray(i,r);let a=s.x*Math.abs(Rs.x)+s.y*Math.abs(Rs.y)+s.z*Math.abs(Rs.z),l=e.dot(Rs),c=t.dot(Rs),u=n.dot(Rs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Nt=new M,ca=new Ce,$0=0,it=class extends ui{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Vf,this.updateRanges=[],this.gpuType=Yt,this.version=0,this._normalizationScale=e!==void 0?ch(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ca.fromBufferAttribute(this,t),ca.applyMatrix3(e),this.setXY(t,ca.x,ca.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):U0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):F0(e,this.array)}};var Ds=class extends it{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ns=class extends it{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var rt=class extends it{constructor(e,t,n){super(new Float32Array(e),t,n)}},Z0=new di,Vr=new M,Au=new M,fi=class{constructor(e=new M,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Z0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vr.subVectors(e,this.center);let t=Vr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Vr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Au.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vr.copy(e.center).add(Au)),this.expandByPoint(Vr.copy(e.center).sub(Au))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},J0=0,Dn=new Ee,Eu=new Bt,or=new M,_n=new di,Gr=new di,oi=new M,ua=new M,ha=new M,ot=class i extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=bo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(I0(e)?Ns:Ds)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ie().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Dn.makeRotationFromQuaternion(e),this.applyMatrix4(Dn),this}rotateX(e){return Dn.makeRotationX(e),this.applyMatrix4(Dn),this}rotateY(e){return Dn.makeRotationY(e),this.applyMatrix4(Dn),this}rotateZ(e){return Dn.makeRotationZ(e),this.applyMatrix4(Dn),this}translate(e,t,n){return Dn.makeTranslation(e,t,n),this.applyMatrix4(Dn),this}scale(e,t,n){return Dn.makeScale(e,t,n),this.applyMatrix4(Dn),this}lookAt(e){return Eu.lookAt(e),Eu.updateMatrix(),this.applyMatrix4(Eu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new rt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new M(-1/0,-1/0,-1/0),new M(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];_n.setFromBufferAttribute(r),this.morphTargetsRelative?(ua.addVectors(this.boundingBox.min,_n.min),ha.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(ua),this.boundingBox.expandByPoint(ha)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new M,1/0);return}if(e){let n=this.boundingSphere.center;if(_n.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Gr.setFromBufferAttribute(a),this.morphTargetsRelative?(ua.addVectors(_n.min,Gr.min),ha.addVectors(_n.max,Gr.max),_n.expandByPoint(ua),_n.expandByPoint(ha)):(_n.expandByPoint(Gr.min),_n.expandByPoint(Gr.max))}_n.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)oi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(oi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)oi.fromBufferAttribute(a,c),l&&(or.fromBufferAttribute(e,c),oi.add(or)),s=Math.max(s,n.distanceToSquared(oi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new it(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new M,l[I]=new M;let u=new M,f=new M,p=new M,d=new Ce,m=new Ce,_=new Ce,g=new M,h=new M;function v(I,R,P){c[I]=c[R]=c[P]=1,u.fromBufferAttribute(n,I),f.fromBufferAttribute(n,R),p.fromBufferAttribute(n,P),d.fromBufferAttribute(r,I),m.fromBufferAttribute(r,R),_.fromBufferAttribute(r,P),f.sub(u),p.sub(u),m.sub(d),_.sub(d);let U=1/(m.x*_.y-_.x*m.y);isFinite(U)&&(g.copy(f).multiplyScalar(_.y).addScaledVector(p,-m.y).multiplyScalar(U),h.copy(p).multiplyScalar(m.x).addScaledVector(f,-_.x).multiplyScalar(U),a[I].add(g),a[R].add(g),a[P].add(g),l[I].add(h),l[R].add(h),l[P].add(h))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let I=0,R=b.length;I<R;++I){let P=b[I],U=P.start,D=P.count;for(let k=U,G=Math.min(e.count,U+D);k<G;k+=3)v(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let y=new M,w=new M,S=new M,x=new M;function T(I){S.fromBufferAttribute(s,I),x.copy(S);let R=a[I];y.copy(R),y.sub(S.multiplyScalar(S.dot(R))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),w.crossVectors(x,R);let U=w.dot(l[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,U)}for(let I=0,R=n.count;I<R;++I)c[I]&&T(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new it(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let s=new M,r=new M,o=new M,a=new M,l=new M,c=new M,u=new M,f=new M;if(e)for(let p=0,d=e.count;p<d;p+=3){let m=e.getX(p+0),_=e.getX(p+1),g=e.getX(p+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,d=t.count;p<d;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)oi.fromBufferAttribute(e,t),oi.normalize(),e.setXYZ(t,oi.x,oi.y,oi.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,p=new c.constructor(l.length*u),d=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*u;for(let h=0;h<u;h++)p[m++]=c[d++]}return new it(p,u,f)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let p=c[u],d=e(p,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,p=c.length;f<p;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let p=0,d=f.length;p<d;p++)u.push(f[p].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ru=new M,K0=new M,Q0=new Ie,Qn=class{constructor(e=new M(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ru.subVectors(n,t).cross(K0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ru),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Q0.getNormalMatrix(e),s=this.coplanarPoint(Ru).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},j0=0,Oi=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=bo(),this.name="",this.type="Material",this.blending=mi,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gu,this.blendDst=Hu,this.blendEquation=ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ua,this.stencilZFail=Ua,this.stencilZPass=Ua,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Oe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Oe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new He().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Qn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ce().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ni=new M,Cu=new M,da=new M,fa=new M,gr=class{constructor(e=new M,t=new M(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ni.copy(this.origin).addScaledVector(this.direction,t),Ni.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Cu.copy(e).add(t).multiplyScalar(.5),da.copy(t).sub(e).normalize(),fa.copy(this.origin).sub(Cu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(da),a=fa.dot(this.direction),l=-fa.dot(da),c=fa.lengthSq(),u=Math.abs(1-o*o),f,p,d,m;if(u>0)if(f=o*l-a,p=o*a-l,m=r*u,f>=0)if(p>=-m)if(p<=m){let _=1/u;f*=_,p*=_,d=f*(f+o*p+2*a)+p*(o*f+p+2*l)+c}else p=r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*l)+c;else p<=-m?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+p*(p+2*l)+c):p<=m?(f=0,p=Math.min(Math.max(-r,-l),r),d=p*(p+2*l)+c):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+p*(p+2*l)+c);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Cu).addScaledVector(da,p),d}intersectSphere(e,t){if(e.radius<0)return null;Ni.subVectors(e.center,this.origin);let n=Ni.dot(this.direction),s=Ni.dot(Ni)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),u>=0?(r=(e.min.y-p.y)*u,o=(e.max.y-p.y)*u):(r=(e.max.y-p.y)*u,o=(e.min.y-p.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-p.z)*f,l=(e.max.z-p.z)*f):(a=(e.max.z-p.z)*f,l=(e.min.z-p.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ni)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=e.x-o.x,p=e.y-o.y,d=e.z-o.z,m=t.x-o.x,_=t.y-o.y,g=t.z-o.z,h=n.x-o.x,v=n.y-o.y,b=n.z-o.z,y=Math.abs(l),w=Math.abs(c),S=Math.abs(u),x,T,I,R,P,U,D,k,G,W,B,X;if(y>=w&&y>=S?(I=l,U=f,G=m,X=h,l>=0?(x=c,T=u,R=p,P=d,D=_,k=g,W=v,B=b):(x=u,T=c,R=d,P=p,D=g,k=_,W=b,B=v)):w>=S?(I=c,U=p,G=_,X=v,c>=0?(x=u,T=l,R=d,P=f,D=g,k=m,W=b,B=h):(x=l,T=u,R=f,P=d,D=m,k=g,W=h,B=b)):(I=u,U=d,G=g,X=b,u>=0?(x=l,T=c,R=f,P=p,D=m,k=_,W=h,B=v):(x=c,T=l,R=p,P=f,D=_,k=m,W=v,B=h)),I===0)return null;let Y=x/I,ee=T/I,fe=1/I,be=R-Y*U,Ye=P-ee*U,Z=D-Y*G,me=k-ee*G,Se=W-Y*X,Ne=B-ee*X,_e=Se*me-Ne*Z,qe=be*Ne-Ye*Se,Lt=Z*Ye-me*be;if(s){if(_e<0||qe<0||Lt<0)return null}else if((_e<0||qe<0||Lt<0)&&(_e>0||qe>0||Lt>0))return null;let ke=_e+qe+Lt;if(ke===0)return null;let ft=fe*(_e*U+qe*G+Lt*X);return(ke>0?ft<0:ft>0)?null:this.at(ft/ke,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ns=class extends Oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=Wu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Gd=new Ee,Cs=new gr,pa=new fi,Hd=new M,ma=new M,ga=new M,va=new M,Wd=new M,qd=new M,Xd=new M,xa=new Ce,_a=new Ce,ya=new Ce,Pu=new Le,ba=new Le,Yd=new M,Sa=new M,je=class extends Bt{constructor(e=new ot,t=new ns){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){ba.setScalar(0);for(let c=0,u=o.length;c<u;c++){let f=l[c];f!==0&&(Pu.fromBufferAttribute(o[c],t),a?ba.addScaledVector(Pu,f):ba.addScaledVector(Pu.sub(n),f))}n.add(ba)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(r),Cs.copy(e.ray).recast(e.near),!(pa.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(pa,Hd)===null||Cs.origin.distanceToSquared(Hd)>(e.far-e.near)**2))&&(Gd.copy(r).invert(),Cs.copy(e.ray).applyMatrix4(Gd),!(n.boundingBox!==null&&Cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Cs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,p=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=p.length;m<_;m++){let g=p[m],h=o[g.materialIndex],v=Math.max(g.start,d.start),b=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,w=b;y<w;y+=3){let S=a.getX(y),x=a.getX(y+1),T=a.getX(y+2);s=Ma(this,h,e,n,c,u,f,S,x,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let g=m,h=_;g<h;g+=3){let v=a.getX(g),b=a.getX(g+1),y=a.getX(g+2);s=Ma(this,o,e,n,c,u,f,v,b,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=p.length;m<_;m++){let g=p[m],h=o[g.materialIndex],v=Math.max(g.start,d.start),b=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,w=b;y<w;y+=3){let S=y,x=y+1,T=y+2;s=Ma(this,h,e,n,c,u,f,S,x,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let g=m,h=_;g<h;g+=3){let v=g,b=g+1,y=g+2;s=Ma(this,o,e,n,c,u,f,v,b,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function eg(i,e,t,n,s,r,o,a){let l;if(e.side===hn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===pi,a),l===null)return null;Sa.copy(a),Sa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Sa);return c<t.near||c>t.far?null:{distance:c,point:Sa.clone(),object:i}}function Ma(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,ma),i.getVertexAttribute("position",l,ga),i.getVertexAttribute("position",c,va);let u=eg(i,e,t,n,ma,ga,va,Yd);if(u){let f=new M;jr.getBarycoord(Yd,ma,ga,va,f),s&&(i.getVertexAttribute("uv",a,xa),i.getVertexAttribute("uv",l,_a),i.getVertexAttribute("uv",c,ya),u.uv=new Ce().addScaledVector(xa,f.x).addScaledVector(_a,f.y).addScaledVector(ya,f.z)),r&&(i.getVertexAttribute("uv1",a,xa),i.getVertexAttribute("uv1",l,_a),i.getVertexAttribute("uv1",c,ya),u.uv1=new Ce().addScaledVector(xa,f.x).addScaledVector(_a,f.y).addScaledVector(ya,f.z)),o&&(i.getVertexAttribute("normal",a,Wd),i.getVertexAttribute("normal",l,qd),i.getVertexAttribute("normal",c,Xd),u.normal=new M().addScaledVector(Wd,f.x).addScaledVector(qd,f.y).addScaledVector(Xd,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new M,materialIndex:0};jr.getNormal(ma,ga,va,p.normal),u.face=p,u.barycoord=f}return u}var ki=class extends Xt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=xt,u=xt,f,p){super(null,o,a,l,c,u,s,r,f,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var is=class extends it{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ar=new Ee,$d=new Ee,wa=[],Zd=new di,tg=new Ee,Hr=new je,Wr=new fi,eo=class extends je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new is(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,tg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new di),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ar),Zd.copy(e.boundingBox).applyMatrix4(ar),this.boundingBox.union(Zd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ar),Wr.copy(e.boundingSphere).applyMatrix4(ar),this.boundingSphere.union(Wr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wr.copy(this.boundingSphere),Wr.applyMatrix4(n),e.ray.intersectsSphere(Wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ar),$d.multiplyMatrices(n,ar),Hr.matrixWorld=$d,Hr.raycast(e,wa);for(let o=0,a=wa.length;o<a;o++){let l=wa[o];l.instanceId=r,l.object=this,t.push(l)}wa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new is(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ki(new Float32Array(s*this.count),s,this.count,Sr,Yt));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ps=new fi,ng=new Ce(.5,.5),Ta=new M,Us=class{constructor(e=new Qn,t=new Qn,n=new Qn,s=new Qn,r=new Qn,o=new Qn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Nn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],f=r[5],p=r[6],d=r[7],m=r[8],_=r[9],g=r[10],h=r[11],v=r[12],b=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-o,d-u,h-m,w-v).normalize(),s[1].setComponents(c+o,d+u,h+m,w+v).normalize(),s[2].setComponents(c+a,d+f,h+_,w+b).normalize(),s[3].setComponents(c-a,d-f,h-_,w-b).normalize(),n)s[4].setComponents(l,p,g,y).normalize(),s[5].setComponents(c-l,d-p,h-g,w-y).normalize();else if(s[4].setComponents(c-l,d-p,h-g,w-y).normalize(),t===Nn)s[5].setComponents(c+l,d+p,h+g,w+y).normalize();else if(t===Zr)s[5].setComponents(l,p,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(e){Ps.center.set(0,0,0);let t=ng.distanceTo(e.center);return Ps.radius=.7071067811865476+t,Ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ta.x=s.normal.x>0?e.max.x:e.min.x,Ta.y=s.normal.y>0?e.max.y:e.min.y,Ta.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ta)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Jd=new Ee,Za=class i{constructor(){this.coordinateSystem=Nn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Jd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Us),n[s].setFromProjectionMatrix(Jd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Us),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var vr=class extends Oi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ja=new M,Ka=new M,Kd=new Ee,qr=new gr,Aa=new fi,Iu=new M,Qd=new M,Qa=class extends Bt{constructor(e=new ot,t=new vr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ja.fromBufferAttribute(t,s-1),Ka.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ja.distanceTo(Ka);e.setAttribute("lineDistance",new rt(n,1))}else Oe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Aa.copy(n.boundingSphere),Aa.applyMatrix4(s),Aa.radius+=r,e.ray.intersectsSphere(Aa)===!1)return;Kd.copy(s).invert(),qr.copy(e.ray).applyMatrix4(Kd);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,u=n.index,p=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let _=d,g=m-1;_<g;_+=c){let h=u.getX(_),v=u.getX(_+1),b=Ea(this,e,qr,l,h,v,_);b&&t.push(b)}if(this.isLineLoop){let _=u.getX(m-1),g=u.getX(d),h=Ea(this,e,qr,l,_,g,m-1);h&&t.push(h)}}else{let d=Math.max(0,o.start),m=Math.min(p.count,o.start+o.count);for(let _=d,g=m-1;_<g;_+=c){let h=Ea(this,e,qr,l,_,_+1,_);h&&t.push(h)}if(this.isLineLoop){let _=Ea(this,e,qr,l,m-1,d,m-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ea(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Ja.fromBufferAttribute(a,s),Ka.fromBufferAttribute(a,r),t.distanceSqToSegment(Ja,Ka,Iu,Qd)>n)return;Iu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Iu);if(!(c<e.near||c>e.far))return{distance:c,point:Qd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var jd=new M,ef=new M,Fs=class extends Qa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)jd.fromBufferAttribute(t,s),ef.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+jd.distanceTo(ef);e.setAttribute("lineDistance",new rt(n,1))}else Oe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ja=class extends Oi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},tf=new Ee,Fu=new gr,Ra=new fi,Ca=new M,xr=class extends Bt{constructor(e=new ot,t=new ja){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(s),Ra.radius+=r,e.ray.intersectsSphere(Ra)===!1)return;tf.copy(s).invert(),Fu.copy(e.ray).applyMatrix4(tf);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let p=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=p,_=d;m<_;m++){let g=c.getX(m);Ca.fromBufferAttribute(f,g),nf(Ca,g,l,s,e,t,this)}}else{let p=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let m=p,_=d;m<_;m++)Ca.fromBufferAttribute(f,m),nf(Ca,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function nf(i,e,t,n,s,r,o){let a=Fu.distanceSqToPoint(i);if(a<t){let l=new M;Fu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var to=class extends Xt{constructor(e=[],t=Gi,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Os=class extends Xt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var yn=class extends Xt{constructor(e,t,n=Mn,s,r,o,a=xt,l=xt,c,u=ci,f=1){if(u!==ci&&u!==gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:f};super(p,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},no=class extends yn{constructor(e,t=Mn,n=Gi,s,r,o=xt,a=xt,l,c=ci){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},io=class extends Xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Me=class i extends ot{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],p=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(u,3)),this.setAttribute("uv",new rt(f,2));function m(_,g,h,v,b,y,w,S,x,T,I){let R=y/x,P=w/T,U=y/2,D=w/2,k=S/2,G=x+1,W=T+1,B=0,X=0,Y=new M;for(let ee=0;ee<W;ee++){let fe=ee*P-D;for(let be=0;be<G;be++){let Ye=be*R-U;Y[_]=Ye*v,Y[g]=fe*b,Y[h]=k,c.push(Y.x,Y.y,Y.z),Y[_]=0,Y[g]=0,Y[h]=S>0?1:-1,u.push(Y.x,Y.y,Y.z),f.push(be/x),f.push(1-ee/T),B+=1}}for(let ee=0;ee<T;ee++)for(let fe=0;fe<x;fe++){let be=p+fe+G*ee,Ye=p+fe+G*(ee+1),Z=p+(fe+1)+G*(ee+1),me=p+(fe+1)+G*ee;l.push(be,Ye,me),l.push(Ye,Z,me),X+=6}a.addGroup(d,X,I),d+=X,p+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var De=class i extends ot{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],p=[],d=[],m=0,_=[],g=n/2,h=0;v(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new rt(f,3)),this.setAttribute("normal",new rt(p,3)),this.setAttribute("uv",new rt(d,2));function v(){let y=new M,w=new M,S=0,x=(t-e)/n;for(let T=0;T<=r;T++){let I=[],R=T/r,P=R*(t-e)+e;for(let U=0;U<=s;U++){let D=U/s,k=D*l+a,G=Math.sin(k),W=Math.cos(k);w.x=P*G,w.y=-R*n+g,w.z=P*W,f.push(w.x,w.y,w.z),y.set(G,x,W).normalize(),p.push(y.x,y.y,y.z),d.push(D,1-R),I.push(m++)}_.push(I)}for(let T=0;T<s;T++)for(let I=0;I<r;I++){let R=_[I][T],P=_[I+1][T],U=_[I+1][T+1],D=_[I][T+1];(e>0||I!==0)&&(u.push(R,P,D),S+=3),(t>0||I!==r-1)&&(u.push(P,U,D),S+=3)}c.addGroup(h,S,0),h+=S}function b(y){let w=m,S=new Ce,x=new M,T=0,I=y===!0?e:t,R=y===!0?1:-1;for(let U=1;U<=s;U++)f.push(0,g*R,0),p.push(0,R,0),d.push(.5,.5),m++;let P=m;for(let U=0;U<=s;U++){let k=U/s*l+a,G=Math.cos(k),W=Math.sin(k);x.x=I*W,x.y=g*R,x.z=I*G,f.push(x.x,x.y,x.z),p.push(0,R,0),S.x=G*.5+.5,S.y=W*.5*R+.5,d.push(S.x,S.y),m++}for(let U=0;U<s;U++){let D=w+U,k=P+U;y===!0?u.push(k,k+1,D):u.push(k+1,k,D),T+=3}c.addGroup(h,T,y===!0?1:2),h+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},so=class i extends De{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},el=class i extends ot{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new rt(r,3)),this.setAttribute("normal",new rt(r.slice(),3)),this.setAttribute("uv",new rt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let b=new M,y=new M,w=new M;for(let S=0;S<t.length;S+=3)d(t[S+0],b),d(t[S+1],y),d(t[S+2],w),l(b,y,w,v)}function l(v,b,y,w){let S=w+1,x=[];for(let T=0;T<=S;T++){x[T]=[];let I=v.clone().lerp(y,T/S),R=b.clone().lerp(y,T/S),P=S-T;for(let U=0;U<=P;U++)U===0&&T===S?x[T][U]=I:x[T][U]=I.clone().lerp(R,U/P)}for(let T=0;T<S;T++)for(let I=0;I<2*(S-T)-1;I++){let R=Math.floor(I/2);I%2===0?(p(x[T][R+1]),p(x[T+1][R]),p(x[T][R])):(p(x[T][R+1]),p(x[T+1][R+1]),p(x[T+1][R]))}}function c(v){let b=new M;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(v),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function u(){let v=new M;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];let y=g(v)/2/Math.PI+.5,w=h(v)/Math.PI+.5;o.push(y,1-w)}m(),f()}function f(){for(let v=0;v<o.length;v+=6){let b=o[v+0],y=o[v+2],w=o[v+4],S=Math.max(b,y,w),x=Math.min(b,y,w);S>.9&&x<.1&&(b<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),w<.2&&(o[v+4]+=1))}}function p(v){r.push(v.x,v.y,v.z)}function d(v,b){let y=v*3;b.x=e[y+0],b.y=e[y+1],b.z=e[y+2]}function m(){let v=new M,b=new M,y=new M,w=new M,S=new Ce,x=new Ce,T=new Ce;for(let I=0,R=0;I<r.length;I+=9,R+=6){v.set(r[I+0],r[I+1],r[I+2]),b.set(r[I+3],r[I+4],r[I+5]),y.set(r[I+6],r[I+7],r[I+8]),S.set(o[R+0],o[R+1]),x.set(o[R+2],o[R+3]),T.set(o[R+4],o[R+5]),w.copy(v).add(b).add(y).divideScalar(3);let P=g(w);_(S,R+0,v,P),_(x,R+2,b,P),_(T,R+4,y,P)}}function _(v,b,y,w){w<0&&v.x===1&&(o[b]=v.x-1),y.x===0&&y.z===0&&(o[b]=w/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function h(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var ro=class i extends el{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Bi=class i extends ot{constructor(e=[new Ce(0,-.5),new Ce(.5,0),new Ce(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Qe(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,f=new M,p=new Ce,d=new M,m=new M,_=new M,g=0,h=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,h=e[v+1].y-e[v].y,d.x=h*1,d.y=-g,d.z=h*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:g=e[v+1].x-e[v].x,h=e[v+1].y-e[v].y,d.x=h*1,d.y=-g,d.z=h*0,m.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(m)}for(let v=0;v<=t;v++){let b=n+v*u*s,y=Math.sin(b),w=Math.cos(b);for(let S=0;S<=e.length-1;S++){f.x=e[S].x*y,f.y=e[S].y,f.z=e[S].x*w,o.push(f.x,f.y,f.z),p.x=v/t,p.y=S/(e.length-1),a.push(p.x,p.y);let x=l[3*S+0]*y,T=l[3*S+1],I=l[3*S+0]*w;c.push(x,T,I)}}for(let v=0;v<t;v++)for(let b=0;b<e.length-1;b++){let y=b+v*e.length,w=y,S=y+e.length,x=y+e.length+1,T=y+1;r.push(w,S,T),r.push(x,T,S)}this.setIndex(r),this.setAttribute("position",new rt(o,3)),this.setAttribute("uv",new rt(a,2)),this.setAttribute("normal",new rt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var zi=class i extends ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,f=e/a,p=t/l,d=[],m=[],_=[],g=[];for(let h=0;h<u;h++){let v=h*p-o;for(let b=0;b<c;b++){let y=b*f-r;m.push(y,-v,0),_.push(0,0,1),g.push(b/a),g.push(1-h/l)}}for(let h=0;h<l;h++)for(let v=0;v<a;v++){let b=v+c*h,y=v+c*(h+1),w=v+1+c*(h+1),S=v+1+c*h;d.push(b,y,S),d.push(y,w,S)}this.setIndex(d),this.setAttribute("position",new rt(m,3)),this.setAttribute("normal",new rt(_,3)),this.setAttribute("uv",new rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},oo=class i extends ot{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],f=e,p=(t-e)/s,d=new M,m=new Ce;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){let h=r+g/n*o;d.x=f*Math.cos(h),d.y=f*Math.sin(h),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,u.push(m.x,m.y)}f+=p}for(let _=0;_<s;_++){let g=_*(n+1);for(let h=0;h<n;h++){let v=h+g,b=v,y=v+n+1,w=v+n+2,S=v+1;a.push(b,y,S),a.push(y,w,S)}}this.setIndex(a),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Pt=class i extends ot{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new M,p=new M,d=[],m=[],_=[],g=[];for(let h=0;h<=n;h++){let v=[],b=h/n,y=o+b*a,w=e*Math.cos(y),S=Math.sqrt(e*e-w*w),x=0;h===0&&o===0?x=.5/t:h===n&&l===Math.PI&&(x=-.5/t);for(let T=0;T<=t;T++){let I=T/t,R=s+I*r;f.x=-S*Math.cos(R),f.y=w,f.z=S*Math.sin(R),m.push(f.x,f.y,f.z),p.copy(f).normalize(),_.push(p.x,p.y,p.z),g.push(I+x,1-b),v.push(c++)}u.push(v)}for(let h=0;h<n;h++)for(let v=0;v<t;v++){let b=u[h][v+1],y=u[h][v],w=u[h+1][v],S=u[h+1][v+1];(h!==0||o>0)&&d.push(b,y,S),(h!==n-1||l<Math.PI)&&d.push(y,w,S)}this.setIndex(d),this.setAttribute("position",new rt(m,3)),this.setAttribute("normal",new rt(_,3)),this.setAttribute("uv",new rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Un=class i extends ot{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],f=[],p=new M,d=new M,m=new M;for(let _=0;_<=n;_++){let g=o+_/n*a;for(let h=0;h<=s;h++){let v=h/s*r;d.x=(e+t*Math.cos(g))*Math.cos(v),d.y=(e+t*Math.cos(g))*Math.sin(v),d.z=t*Math.sin(g),c.push(d.x,d.y,d.z),p.x=e*Math.cos(v),p.y=e*Math.sin(v),m.subVectors(d,p).normalize(),u.push(m.x,m.y,m.z),f.push(h/s),f.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){let h=(s+1)*_+g-1,v=(s+1)*(_-1)+g-1,b=(s+1)*(_-1)+g,y=(s+1)*_+g;l.push(h,v,y),l.push(v,b,y)}this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(u,3)),this.setAttribute("uv",new rt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function zs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(sf(s))s.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(sf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function rn(i){let e={};for(let t=0;t<i.length;t++){let n=zs(i[t]);for(let s in n)e[s]=n[s]}return e}function sf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ig(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function uh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var Yf={clone:zs,merge:rn},sg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,lt=class extends Oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sg,this.fragmentShader=rg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zs(e.uniforms),this.uniformsGroups=ig(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new He().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ce().fromArray(s.value);break;case"v3":this.uniforms[n].value=new M().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Le().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ie().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ee().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},tl=class extends lt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var nl=class extends Oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},il=class extends Oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function lr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Pa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ss=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},sl=class extends ss{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Du,endingEnd:Du}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Nu:r=e,a=2*t-n;break;case Uu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Nu:o=e,l=2*n-t;break;case Uu:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),_=m*m,g=_*m,h=-p*g+2*p*_-p*m,v=(1+p)*g+(-1.5-2*p)*_+(-.5+p)*m+1,b=(-1-d)*g+(1.5+d)*_+.5*m,y=d*g-d*_;for(let w=0;w!==a;++w)r[w]=h*o[u+w]+v*o[c+w]+b*o[l+w]+y*o[f+w];return r}},rl=class extends ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),f=1-u;for(let p=0;p!==a;++p)r[p]=o[c+p]*f+o[l+p]*u;return r}},ol=class extends ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},al=class extends ss{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let m=(n-t)/(s-t),_=1-m;for(let g=0;g!==a;++g)r[g]=o[c+g]*_+o[l+g]*m;return r}let p=a*2,d=e-1;for(let m=0;m!==a;++m){let _=o[c+m],g=o[l+m],h=d*p+m*2,v=f[h],b=f[h+1],y=e*p+m*2,w=u[y],S=u[y+1],x=ag(n,t,v,w,s);r[m]=$f(x,_,b,S,g)}return r}};function $f(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function og(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function ag(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=$f(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=og(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var bn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=lr(t,this.TimeBufferType),this.values=lr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:lr(e.times,Array),values:lr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Pa(e.settings)&&(n.settings={inTangents:lr(e.settings.inTangents,Array),outTangents:lr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new al(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Xr:t=this.InterpolantFactoryMethodDiscrete;break;case Wa:t=this.InterpolantFactoryMethodLinear;break;case Na:t=this.InterpolantFactoryMethodSmooth;break;case Lu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Oe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xr;case this.InterpolantFactoryMethodLinear:return Wa;case this.InterpolantFactoryMethodSmooth:return Na;case this.InterpolantFactoryMethodBezier:return Lu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Pa(this.settings)&&(rf(this.settings.inTangents,e),rf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Pa(this.settings)&&(of(this.settings.inTangents,e),of(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ve("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ve("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ve("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ve("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&D0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ve("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Na,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,p=f-n,d=f+n;for(let m=0;m!==n;++m){let _=t[f+m];if(_!==t[p+m]||_!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,p=o*n;for(let d=0;d!==n;++d)t[p+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Pa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function rf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function of(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}bn.prototype.ValueTypeName="";bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=Wa;var rs=class extends bn{constructor(e,t,n){super(e,t,n)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Xr;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}};ll.prototype.ValueTypeName="color";var cl=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}};cl.prototype.ValueTypeName="number";var ul=class extends ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Xe.slerpFlat(r,0,o,c-a,o,c,l);return r}},ao=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ul(this.times,this.values,this.getValueSize(),e)}};ao.prototype.ValueTypeName="quaternion";ao.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends bn{constructor(e,t,n){super(e,t,n)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Xr;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var hl=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}};hl.prototype.ValueTypeName="vector";var dl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,p=c.length;f<p;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Zf=new dl,fl=class{constructor(e){this.manager=e!==void 0?e:Zf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};fl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ia=new M,La=new Xe,ai=new M,lo=class extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ia,La,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ia,La,ai.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ia,La,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ia,La,ai.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ts=new M,af=new Ce,lf=new Ce,cn=class extends lo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(lu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qa*2*Math.atan(Math.tan(lu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ts.x,ts.y).multiplyScalar(-e/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ts.x,ts.y).multiplyScalar(-e/ts.z)}getViewSize(e,t){return this.getViewBounds(e,af,lf),t.subVectors(lf,af)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(lu*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var as=class extends lo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var cr=-90,ur=1,_r=class extends Bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(cr,ur,e,t);s.layers=this.layers,this.add(s);let r=new cn(cr,ur,e,t);r.layers=this.layers,this.add(r);let o=new cn(cr,ur,e,t);o.layers=this.layers,this.add(o);let a=new cn(cr,ur,e,t);a.layers=this.layers,this.add(a);let l=new cn(cr,ur,e,t);l.layers=this.layers,this.add(l);let c=new cn(cr,ur,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Zr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,p,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},pl=class extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var hh="\\[\\]\\.:\\/",lg=new RegExp("["+hh+"]","g"),dh="[^"+hh+"]",cg="[^"+hh.replace("\\.","")+"]",ug=/((?:WC+[\/:])*)/.source.replace("WC",dh),hg=/(WCOD+)?/.source.replace("WCOD",cg),dg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dh),fg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dh),pg=new RegExp("^"+ug+hg+dg+fg+"$"),mg=["material","materials","bones","map"],Da=["__proto__","constructor","prototype"],Ou=class{constructor(e,t,n){let s=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(lg,"")}static parseTrackName(e){let t=pg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);mg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Da.includes(n)||Da.includes(t.objectIndex)||Da.includes(s)||Da.includes(r)){Ve("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Ve("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Ve("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=Ou;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ob=new Float32Array(1);var ku=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function fh(i,e,t,n){let s=gg(n);switch(t){case sh:return i*e;case Sr:return i*e/s.components*s.byteLength;case _l:return i*e/s.components*s.byteLength;case cs:return i*e*2/s.components*s.byteLength;case yl:return i*e*2/s.components*s.byteLength;case rh:return i*e*3/s.components*s.byteLength;case It:return i*e*4/s.components*s.byteLength;case bl:return i*e*4/s.components*s.byteLength;case fo:case po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case mo:case go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ml:case Tl:return Math.max(i,16)*Math.max(e,8)/4;case Sl:case wl:return Math.max(i,8)*Math.max(e,8)/2;case Al:case El:case Cl:case Pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Rl:case vo:case Il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ll:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Nl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case kl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case zl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Wl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ql:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Xl:case Yl:case $l:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Zl:case Jl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case xo:case Kl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function gg(i){switch(i){case dn:case eh:return{byteLength:1,components:1};case br:case th:case $t:return{byteLength:2,components:1};case vl:case xl:return{byteLength:2,components:4};case Mn:case gl:case Yt:return{byteLength:4,components:1};case nh:case ih:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function vp(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function wg(i){let e=new WeakMap;function t(l,c){let u=l.array,f=l.usage,p=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,f),l.onUploadCallback();let m;if(u instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=i.HALF_FLOAT;else if(u instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=i.SHORT;else if(u instanceof Uint32Array)m=i.UNSIGNED_INT;else if(u instanceof Int32Array)m=i.INT;else if(u instanceof Int8Array)m=i.BYTE;else if(u instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,c,u){let f=c.array,p=c.updateRanges;if(i.bindBuffer(u,l),p.length===0)i.bufferSubData(u,0,f);else{p.sort(s);let d=0;for(let m=1;m<p.length;m++){let _=p[d],g=p[m];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,p[d]=g)}p.length=d+1;for(let m=0,_=p.length;m<_;m++){let g=p[m];i.bufferSubData(u,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var Tg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ag=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Eg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ig=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Lg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Ng=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ug=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Og=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,kg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Bg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,zg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,$g=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Zg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Jg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ev="gl_FragColor = linearToOutputTexel( gl_FragColor );",tv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,iv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,sv=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,rv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ov=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,av=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,uv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,dv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pv=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,gv=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,vv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xv=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_v=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yv=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Sv=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Mv=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,wv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Tv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Av=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Ev=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Iv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Nv=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Uv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ov=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kv=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zv=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Vv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Hv=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Wv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Yv=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,$v=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jv=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,ex=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ix=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ox=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,ax=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,lx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,cx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ux=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,dx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,px=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,xx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,_x=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Mx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ex=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Px=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Ix=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Lx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Dx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ux=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ox=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,kx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Bx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Hx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,qx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Xx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Yx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$x=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Zx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Kx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,jx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,e_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,t_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,n_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,i_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Je={alphahash_fragment:Tg,alphahash_pars_fragment:Ag,alphamap_fragment:Eg,alphamap_pars_fragment:Rg,alphatest_fragment:Cg,alphatest_pars_fragment:Pg,aomap_fragment:Ig,aomap_pars_fragment:Lg,batching_pars_vertex:Dg,batching_vertex:Ng,begin_vertex:Ug,beginnormal_vertex:Fg,bsdfs:Og,iridescence_fragment:kg,bumpmap_pars_fragment:Bg,clipping_planes_fragment:zg,clipping_planes_pars_fragment:Vg,clipping_planes_pars_vertex:Gg,clipping_planes_vertex:Hg,color_fragment:Wg,color_pars_fragment:qg,color_pars_vertex:Xg,color_vertex:Yg,common:$g,defaultnormal_vertex:Zg,displacementmap_pars_vertex:Jg,displacementmap_vertex:Kg,emissivemap_fragment:Qg,emissivemap_pars_fragment:jg,colorspace_fragment:ev,colorspace_pars_fragment:tv,envmap_fragment:nv,envmap_common_pars_fragment:iv,envmap_pars_fragment:sv,envmap_pars_vertex:rv,envmap_physical_pars_fragment:gv,envmap_vertex:ov,fog_vertex:av,fog_pars_vertex:lv,fog_fragment:cv,fog_pars_fragment:uv,gradientmap_pars_fragment:hv,lightmap_pars_fragment:dv,lights_lambert_fragment:fv,lights_lambert_pars_fragment:pv,lights_pars_begin:mv,lights_toon_fragment:vv,lights_toon_pars_fragment:xv,lights_phong_fragment:_v,lights_phong_pars_fragment:yv,lights_physical_fragment:bv,lights_physical_pars_fragment:Sv,lights_fragment_begin:Mv,lights_fragment_maps:wv,lights_fragment_end:Tv,lightprobes_pars_fragment:Av,logdepthbuf_fragment:Ev,logdepthbuf_pars_fragment:Rv,logdepthbuf_pars_vertex:Cv,logdepthbuf_vertex:Pv,map_fragment:Iv,map_pars_fragment:Lv,map_particle_fragment:Dv,map_particle_pars_fragment:Nv,metalnessmap_fragment:Uv,metalnessmap_pars_fragment:Fv,morphinstance_vertex:Ov,morphcolor_vertex:kv,morphnormal_vertex:Bv,morphtarget_pars_vertex:zv,morphtarget_vertex:Vv,normal_fragment_begin:Gv,normal_fragment_maps:Hv,normal_pars_fragment:Wv,normal_pars_vertex:qv,normal_vertex:Xv,normalmap_pars_fragment:Yv,clearcoat_normal_fragment_begin:$v,clearcoat_normal_fragment_maps:Zv,clearcoat_pars_fragment:Jv,iridescence_pars_fragment:Kv,opaque_fragment:Qv,packing:jv,premultiplied_alpha_fragment:ex,project_vertex:tx,dithering_fragment:nx,dithering_pars_fragment:ix,roughnessmap_fragment:sx,roughnessmap_pars_fragment:rx,shadowmap_pars_fragment:ox,shadowmap_pars_vertex:ax,shadowmap_vertex:lx,shadowmask_pars_fragment:cx,skinbase_vertex:ux,skinning_pars_vertex:hx,skinning_vertex:dx,skinnormal_vertex:fx,specularmap_fragment:px,specularmap_pars_fragment:mx,tonemapping_fragment:gx,tonemapping_pars_fragment:vx,transmission_fragment:xx,transmission_pars_fragment:_x,uv_pars_fragment:yx,uv_pars_vertex:bx,uv_vertex:Sx,worldpos_vertex:Mx,background_vert:wx,background_frag:Tx,backgroundCube_vert:Ax,backgroundCube_frag:Ex,cube_vert:Rx,cube_frag:Cx,depth_vert:Px,depth_frag:Ix,distance_vert:Lx,distance_frag:Dx,equirect_vert:Nx,equirect_frag:Ux,linedashed_vert:Fx,linedashed_frag:Ox,meshbasic_vert:kx,meshbasic_frag:Bx,meshlambert_vert:zx,meshlambert_frag:Vx,meshmatcap_vert:Gx,meshmatcap_frag:Hx,meshnormal_vert:Wx,meshnormal_frag:qx,meshphong_vert:Xx,meshphong_frag:Yx,meshphysical_vert:$x,meshphysical_frag:Zx,meshtoon_vert:Jx,meshtoon_frag:Kx,points_vert:Qx,points_frag:jx,shadow_vert:e_,shadow_frag:t_,sprite_vert:n_,sprite_frag:i_},wo=class extends Ft{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new to(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Me(5,5,5),r=new lt({name:"CubemapFromEquirect",uniforms:zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:Vi});r.uniforms.tEquirect.value=t;let o=new je(s,r),a=t.minFilter;return t.minFilter===On&&(t.minFilter=pt),new _r(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},tc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new _r(1,10,null),this._boxMesh=new je(new Me(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Gi||e.mapping===ls?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function nc(i,e,t){return new wo(i,{minFilter:On,generateMipmaps:e,type:$t,colorSpace:Yr,depthBuffer:t})}function wr(i,e,t){return new lt({name:i,uniforms:e,vertexShader:Je.cube_vert,fragmentShader:t,side:hn,blending:Vi,depthTest:!1,depthWrite:!1})}function Jf(i){return wr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Kf(i){return wr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var s_=256,Qf=256,r_=512,gh=class{constructor(e){this._cubeMapGenerator=new tc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ql(6/r),16),s_),a=Math.min(2*o,Qf),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=nc(o,!1,!1),n.texture.minFilter=pt);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=o_());let p=this._blurMaterial.uniforms;return p.envMap.value=f.texture,p.falloff.value=-.5/(u*u),p.level.value=Math.log2(f.width/a),p.sourceSize.value=a,p.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Gi||e.mapping===ls?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ql(s),Qf),r_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=nc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function o_(){return wr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var xe={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ie}},envmap:{envMap:{value:null},envMapRotation:{value:new Ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ie},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0},uvTransform:{value:new Ie}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}}},xi={basic:{uniforms:rn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:rn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new He(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:rn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:rn([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:rn([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new He(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:rn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:rn([xe.points,xe.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:rn([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:rn([xe.common,xe.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:rn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:rn([xe.sprite,xe.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ie}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:rn([xe.common,xe.displacementmap,{referencePosition:{value:new M},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:rn([xe.lights,xe.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};xi.physical={uniforms:rn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ie},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ie},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ie},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ie},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ie},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ie}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var jl={r:0,b:0,g:0},a_=new Ee,xp=new Ie;xp.set(-1,0,0,0,1,0,0,0,1);function l_(i,e,t,n,s,r){let o=new He(0),a=s===!0?0:1,l,c,u=null,f=0,p=null,d=new WeakMap,m=null;function _(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){let x=S.mapping;(x===Gi||x===ls||x===uo||x===ho)&&w.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(w):S=e.get(S)}return S}function g(w){let S=w.background,x=d.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(w,x));let T=w.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==T){let I=S.image;if(!(I&&(S.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;m===null&&(m=new gh(i)),x.renderTarget=m.fromTexture(S,T,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=T}return x.renderTarget.texture}function h(w){let S=!1,x=_(w);x===null?b(o,a):x&&x.isColor&&(b(x,1),S=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(w,S){let x=_(S);x&&x.isCubeTexture?(c===void 0&&(c=new je(new Me(1,1,1),new lt({name:"BackgroundCubeMaterial",uniforms:zs(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(a_.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(xp),c.material.toneMapped=nt.getTransfer(x.colorSpace)!==dt,(u!==x||f!==x.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,p=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new je(new zi(2,2),new lt({name:"BackgroundMaterial",uniforms:zs(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=nt.getTransfer(x.colorSpace)!==dt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,f=x.version,p=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function b(w,S){w.getRGB(jl,uh(i)),t.buffers.color.setClear(jl.r,jl.g,jl.b,S,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(w,S=1){o.set(w),a=S,b(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,b(o,a)},render:h,addToRenderList:v,dispose:y}}function c_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(P,U,D,k,G){let W=!1,B=f(P,k,D,U);r!==B&&(r=B,c(r.object)),W=d(P,k,D,G),W&&m(P,k,D,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,y(P,U,D,k),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function f(P,U,D,k){let G=k.wireframe===!0,W=n[U.id];W===void 0&&(W={},n[U.id]=W);let B=P.isInstancedMesh===!0?P.id:0,X=W[B];X===void 0&&(X={},W[B]=X);let Y=X[D.id];Y===void 0&&(Y={},X[D.id]=Y);let ee=Y[G];return ee===void 0&&(ee=p(l()),Y[G]=ee),ee}function p(P){let U=[],D=[],k=[];for(let G=0;G<t;G++)U[G]=0,D[G]=0,k[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:D,attributeDivisors:k,object:P,attributes:{},index:null}}function d(P,U,D,k){let G=r.attributes,W=U.attributes,B=0,X=D.getAttributes();for(let Y in X)if(X[Y].location>=0){let fe=G[Y],be=W[Y];if(be===void 0&&(Y==="instanceMatrix"&&P.instanceMatrix&&(be=P.instanceMatrix),Y==="instanceColor"&&P.instanceColor&&(be=P.instanceColor)),fe===void 0||fe.attribute!==be||be&&fe.data!==be.data)return!0;B++}return r.attributesNum!==B||r.index!==k}function m(P,U,D,k){let G={},W=U.attributes,B=0,X=D.getAttributes();for(let Y in X)if(X[Y].location>=0){let fe=W[Y];fe===void 0&&(Y==="instanceMatrix"&&P.instanceMatrix&&(fe=P.instanceMatrix),Y==="instanceColor"&&P.instanceColor&&(fe=P.instanceColor));let be={};be.attribute=fe,fe&&fe.data&&(be.data=fe.data),G[Y]=be,B++}r.attributes=G,r.attributesNum=B,r.index=k}function _(){let P=r.newAttributes;for(let U=0,D=P.length;U<D;U++)P[U]=0}function g(P){h(P,0)}function h(P,U){let D=r.newAttributes,k=r.enabledAttributes,G=r.attributeDivisors;D[P]=1,k[P]===0&&(i.enableVertexAttribArray(P),k[P]=1),G[P]!==U&&(i.vertexAttribDivisor(P,U),G[P]=U)}function v(){let P=r.newAttributes,U=r.enabledAttributes;for(let D=0,k=U.length;D<k;D++)U[D]!==P[D]&&(i.disableVertexAttribArray(D),U[D]=0)}function b(P,U,D,k,G,W,B){B===!0?i.vertexAttribIPointer(P,U,D,G,W):i.vertexAttribPointer(P,U,D,k,G,W)}function y(P,U,D,k){_();let G=k.attributes,W=D.getAttributes(),B=U.defaultAttributeValues;for(let X in W){let Y=W[X];if(Y.location>=0){let ee=G[X];if(ee===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(ee=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(ee=P.instanceColor)),ee!==void 0){let fe=ee.normalized,be=ee.itemSize,Ye=e.get(ee);if(Ye===void 0)continue;let Z=Ye.buffer,me=Ye.type,Se=Ye.bytesPerElement,Ne=me===i.INT||me===i.UNSIGNED_INT||ee.gpuType===gl;if(ee.isInterleavedBufferAttribute){let _e=ee.data,qe=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,Lt=ee.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let ke=0;ke<Y.locationSize;ke++)h(Y.location+ke,_e.meshPerAttribute);P.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let ke=0;ke<Y.locationSize;ke++)g(Y.location+ke);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let ke=0;ke<Y.locationSize;ke++)b(Y.location+ke,be/Y.locationSize,me,fe,qe*Se,(Lt+be/Y.locationSize*ke)*Se,Ne)}else{if(ee.isInstancedBufferAttribute){for(let _e=0;_e<Y.locationSize;_e++)h(Y.location+_e,ee.meshPerAttribute);P.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let _e=0;_e<Y.locationSize;_e++)g(Y.location+_e);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let _e=0;_e<Y.locationSize;_e++)b(Y.location+_e,be/Y.locationSize,me,fe,be*Se,be/Y.locationSize*_e*Se,Ne)}}else if(B!==void 0){let fe=B[X];if(fe!==void 0)switch(fe.length){case 2:i.vertexAttrib2fv(Y.location,fe);break;case 3:i.vertexAttrib3fv(Y.location,fe);break;case 4:i.vertexAttrib4fv(Y.location,fe);break;default:i.vertexAttrib1fv(Y.location,fe)}}}}v()}function w(){I();for(let P in n){let U=n[P];for(let D in U){let k=U[D];for(let G in k){let W=k[G];for(let B in W)u(W[B].object),delete W[B];delete k[G]}}delete n[P]}}function S(P){if(n[P.id]===void 0)return;let U=n[P.id];for(let D in U){let k=U[D];for(let G in k){let W=k[G];for(let B in W)u(W[B].object),delete W[B];delete k[G]}}delete n[P.id]}function x(P){for(let U in n){let D=n[U];for(let k in D){let G=D[k];if(G[P.id]===void 0)continue;let W=G[P.id];for(let B in W)u(W[B].object),delete W[B];delete G[P.id]}}}function T(P){for(let U in n){let D=n[U],k=P.isInstancedMesh===!0?P.id:0,G=D[k];if(G!==void 0){for(let W in G){let B=G[W];for(let X in B)u(B[X].object),delete B[X];delete G[W]}delete D[k],Object.keys(D).length===0&&delete n[U]}}}function I(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function u_(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let p=0;for(let d=0;d<u;d++)p+=c[d];t.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function h_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==It&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let T=x===$t&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==dn&&x!==Yt&&!T&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Oe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:h,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:y,maxSamples:w,samples:S}}function d_(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Qn,a=new Ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let d=f.length!==0||p||n!==0||s;return s=p,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){t=u(f,p,0)},this.setState=function(f,p,d){let m=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,h=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{let v=r?0:n,b=v*4,y=h.clippingState||null;l.value=y,y=u(m,p,b,d);for(let w=0;w!==b;++w)y[w]=t[w];h.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,p,d,m){let _=f!==null?f.length:0,g=null;if(_!==0){if(g=l.value,m!==!0||g===null){let h=d+_*4,v=p.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<h)&&(g=new Float32Array(h));for(let b=0,y=d;b!==_;++b,y+=4)o.copy(f[b]).applyMatrix4(v,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}var jf=256,f_=3,p_=20,_p=256,yp=16,m_=3,g_=new M,v_=new He,ic=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new tc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=g_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,p=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(v_));let g=new _r(n,s,u);return g.position.copy(a),g.update(l,e),l.autoClear=f,l.autoClearColor=p,l.autoClearDepth=d,l.autoClearStencil=m,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(jf,Ql(e))}_fromTexture(e,t){e.mapping===Gi||e.mapping===ls?this._setSize(e.image.length===0?jf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=nc(e,!1,!1),n=Math.log2(e)-f_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=nc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=x_(),this._integrationMaterial=__());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/yp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-m_)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(_p*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=y_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function x_(){return wr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_p}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function __(){return wr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function y_(){return wr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${p_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function b_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(p,d=!1){return p==null?null:d?o(p):r(p)}function r(p){if(p&&p.isTexture){let d=p.mapping;if(d===uo||d===ho)if(e.has(p)){let m=e.get(p).texture;return a(m,p.mapping)}else{let m=p.image;if(m&&m.height>0){let _=new wo(m.height);return _.fromEquirectangularTexture(i,p),e.set(p,_),p.addEventListener("dispose",c),a(_.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let d=p.mapping,m=d===uo||d===ho,_=d===Gi||d===ls;if(m||_){let g=t.get(p),h=g!==void 0?g.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==h)return n===null&&(n=new ic(i)),g=m?n.fromEquirectangular(p,g):n.fromCubemap(p,g),g.texture.pmremVersion=p.pmremVersion,t.set(p,g),g.texture;if(g!==void 0)return g.texture;{let v=p.image;return m&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new ic(i)),g=m?n.fromEquirectangular(p):n.fromCubemap(p),g.texture.pmremVersion=p.pmremVersion,t.set(p,g),p.addEventListener("dispose",u),g.texture):null}}}return p}function a(p,d){return d===uo?p.mapping=Gi:d===ho&&(p.mapping=ls),p}function l(p){let d=0,m=6;for(let _=0;_<m;_++)p[_]!==void 0&&d++;return d===m}function c(p){let d=p.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(p){let d=p.target;d.removeEventListener("dispose",u);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function S_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&li("WebGLRenderer: "+n+" extension not supported."),s}}}function M_(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let _=r.get(m);_&&(e.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function u(m){let _=m.attributes;for(let g in _)e.update(_[g],i.ARRAY_BUFFER)}function f(m){let _=m.index,g=m.attributes.position,h=0;if(g===void 0)return;let v=_!==null?_.count:g.count-1,b=g.count>=65535?Ns:Ds,y=new b(Math.ceil(v/3)*6,1),w=y.array;if(_!==null){let x=_.array;h=_.version;for(let T=0,I=0;T<v;T+=3){let R=x[T+0],P=x[T+1],U=x[T+2];w[I++]=R,w[I++]=P,w[I++]=P,w[I++]=U,w[I++]=U,w[I++]=R}}else{h=g.version;for(let x=0,T=0;x<v;x+=3){let I=x+0,R=x+1,P=x+2;w[T++]=I,w[T++]=R,w[T++]=R,w[T++]=P,w[T++]=P,w[T++]=I}}y.version=h;let S=r.get(m);S&&e.remove(S),r.set(m,y)}function p(m){let _=r.get(m);if(_){let g=m.index;g!==null&&_.version<g.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let _=s[m].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:p,dispose:d}}function w_(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*o),t.update(p,n,1)}function c(f,p,d){d!==0&&(i.drawElementsInstanced(n,p,r,f*o,d),t.update(p,n,d))}function u(f,p,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,d);let _=0;for(let g=0;g<d;g++)_+=p[g];t.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function T_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Ve("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function A_(i,e,t){let n=new WeakMap,s=new Le;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,p=n.get(a);if(p===void 0||p.count!==f){let I=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",I)};p!==void 0&&p.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],b=0;d===!0&&(b=1),m===!0&&(b=2),_===!0&&(b=3);let y=a.attributes.position.count*b,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*w*4*f),x=new Kr(S,y,w,f);x.type=Yt,x.needsUpdate=!0;let T=b*4;for(let R=0;R<f;R++){let P=g[R],U=h[R],D=v[R],k=y*w*4*R;for(let G=0;G<P.count;G++){let W=G*T;d===!0&&(s.fromBufferAttribute(P,G),S[k+W+0]=s.x,S[k+W+1]=s.y,S[k+W+2]=s.z,S[k+W+3]=0),m===!0&&(s.fromBufferAttribute(U,G),S[k+W+4]=s.x,S[k+W+5]=s.y,S[k+W+6]=s.z,S[k+W+7]=0),_===!0&&(s.fromBufferAttribute(D,G),S[k+W+8]=s.x,S[k+W+9]=s.y,S[k+W+10]=s.z,S[k+W+11]=D.itemSize===4?s.w:1)}}p={count:f,texture:x,size:new Ce(y,w)},n.set(a,p),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function E_(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,f=c.geometry,p=e.get(c,f);if(r.get(p)!==u&&(e.update(p),r.set(p,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return p}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var R_={[qu]:"LINEAR_TONE_MAPPING",[Xu]:"REINHARD_TONE_MAPPING",[Yu]:"CINEON_TONE_MAPPING",[$u]:"ACES_FILMIC_TONE_MAPPING",[Ju]:"AGX_TONE_MAPPING",[Ku]:"NEUTRAL_TONE_MAPPING",[Zu]:"CUSTOM_TONE_MAPPING"};function C_(i,e,t,n,s,r){let o=new Ft(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new ot;u.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new rt([0,2,0,0,2,0],2));let f=new tl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),p=new je(u,f),d=new as(-1,1,1,-1,0,1),m=null,_=null,g=!1,h,v=null,b=[],y=!1,w=performance.now();this.setSize=function(S,x){o.setSize(S,x),a!==null&&a.setSize(S,x),l!==null&&l.setSize(S,x);for(let T=0;T<b.length;T++){let I=b[T];I.setSize&&I.setSize(S,x)}},this.setEffects=function(S){b=S,y=b.length>0&&b[0].isRenderPass===!0;let x=o.width,T=o.height;b.length>0&&a===null&&(a=new Ft(x,T,{type:$t,depthBuffer:!1,stencilBuffer:!1}),l=new Ft(x,T,{type:$t,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&b.some(R=>R.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&c===null&&(c=new yn(x,T),r===!0&&(c.format=gi,c.type=Bs)),o.dispose(),o.depthTexture=I?c:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let R=0;R<b.length;R++){let P=b[R];P.setSize&&P.setSize(x,T),I&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(S,x){if(g||S.toneMapping===Fn&&b.length===0)return!1;if(v=x,x!==null){let T=x.width,I=x.height;(o.width!==T||o.height!==I)&&this.setSize(T,I)}return y===!1&&S.setRenderTarget(o),h=S.toneMapping,S.toneMapping=Fn,!0},this.hasRenderPass=function(){return y},this.end=function(S){S.toneMapping=h,g=!0;let x=performance.now(),T=(x-w)/1e3;w=x;let I=o,R=a;for(let P=0;P<b.length;P++){let U=b[P];U.enabled!==!1&&(U.render(S,R,I,T),U.needsSwap!==!1&&(I=R,R=R===a?l:a))}if(m!==S.outputColorSpace||_!==S.toneMapping){m=S.outputColorSpace,_=S.toneMapping,f.defines={},nt.getTransfer(m)===dt&&(f.defines.SRGB_TRANSFER="");let P=R_[_];P&&(f.defines[P]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=I.texture,S.setRenderTarget(v),S.render(p,d),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var bp=new Xt,Sp=new yn(1,1),Mp=new no(1),wp=new Kr,Tp=new $a,Ap=new to,ep=[],tp=[],np=new Float32Array(16),ip=new Float32Array(9),sp=new Float32Array(4);function Tr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ep[s];if(r===void 0&&(r=new Float32Array(s),ep[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Gt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function rc(i,e){let t=tp[e];t===void 0&&(t=new Int32Array(e),tp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function P_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function I_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2fv(this.addr,e),Gt(t,e)}}function L_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;i.uniform3fv(this.addr,e),Gt(t,e)}}function D_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4fv(this.addr,e),Gt(t,e)}}function N_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,n))return;sp.set(n),i.uniformMatrix2fv(this.addr,!1,sp),Gt(t,n)}}function U_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,n))return;ip.set(n),i.uniformMatrix3fv(this.addr,!1,ip),Gt(t,n)}}function F_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,n))return;np.set(n),i.uniformMatrix4fv(this.addr,!1,np),Gt(t,n)}}function O_(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function k_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2iv(this.addr,e),Gt(t,e)}}function B_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3iv(this.addr,e),Gt(t,e)}}function z_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4iv(this.addr,e),Gt(t,e)}}function V_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function G_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2uiv(this.addr,e),Gt(t,e)}}function H_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3uiv(this.addr,e),Gt(t,e)}}function W_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4uiv(this.addr,e),Gt(t,e)}}function oc(i){return i.version===0&&(i.compareFunction=ah,i.needsUpdate=!0),i}function q_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=oc(Sp):r=bp,t.setTexture2D(e||r,s)}function X_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Tp,s)}function Y_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=oc(Mp):r=Ap,t.setTextureCube(e||r,s)}function $_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||wp,s)}function Z_(i){switch(i){case 5126:return P_;case 35664:return I_;case 35665:return L_;case 35666:return D_;case 35674:return N_;case 35675:return U_;case 35676:return F_;case 5124:case 35670:return O_;case 35667:case 35671:return k_;case 35668:case 35672:return B_;case 35669:case 35673:return z_;case 5125:return V_;case 36294:return G_;case 36295:return H_;case 36296:return W_;case 35678:case 36198:case 36298:case 36306:case 35682:return q_;case 35679:case 36299:case 36307:return X_;case 35680:case 36300:case 36308:case 36293:return Y_;case 36289:case 36303:case 36311:case 36292:return $_}}function J_(i,e){i.uniform1fv(this.addr,e)}function K_(i,e){let t=Tr(e,this.size,2);i.uniform2fv(this.addr,t)}function Q_(i,e){let t=Tr(e,this.size,3);i.uniform3fv(this.addr,t)}function j_(i,e){let t=Tr(e,this.size,4);i.uniform4fv(this.addr,t)}function ey(i,e){let t=Tr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ty(i,e){let t=Tr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ny(i,e){let t=Tr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function iy(i,e){i.uniform1iv(this.addr,e)}function sy(i,e){i.uniform2iv(this.addr,e)}function ry(i,e){i.uniform3iv(this.addr,e)}function oy(i,e){i.uniform4iv(this.addr,e)}function ay(i,e){i.uniform1uiv(this.addr,e)}function ly(i,e){i.uniform2uiv(this.addr,e)}function cy(i,e){i.uniform3uiv(this.addr,e)}function uy(i,e){i.uniform4uiv(this.addr,e)}function hy(i,e,t){let n=this.cache,s=e.length,r=rc(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=oc(Sp):o=bp;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function dy(i,e,t){let n=this.cache,s=e.length,r=rc(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Tp,r[o])}function fy(i,e,t){let n=this.cache,s=e.length,r=rc(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=oc(Mp):o=Ap;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function py(i,e,t){let n=this.cache,s=e.length,r=rc(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||wp,r[o])}function my(i){switch(i){case 5126:return J_;case 35664:return K_;case 35665:return Q_;case 35666:return j_;case 35674:return ey;case 35675:return ty;case 35676:return ny;case 5124:case 35670:return iy;case 35667:case 35671:return sy;case 35668:case 35672:return ry;case 35669:case 35673:return oy;case 5125:return ay;case 36294:return ly;case 36295:return cy;case 36296:return uy;case 35678:case 36198:case 36298:case 36306:case 35682:return hy;case 35679:case 36299:case 36307:return dy;case 35680:case 36300:case 36308:case 36293:return fy;case 36289:case 36303:case 36311:case 36292:return py}}var vh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Z_(t.type)}},xh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=my(t.type)}},_h=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},ph=/(\w+)(\])?(\[|\.)?/g;function rp(i,e){i.seq.push(e),i.map[e.id]=e}function gy(i,e,t){let n=i.name,s=n.length;for(ph.lastIndex=0;;){let r=ph.exec(n),o=ph.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){rp(t,c===void 0?new vh(a,i,e):new xh(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new _h(a),rp(t,f)),t=f}}}var Mr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);gy(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function op(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var vy=37297,xy=0;function _y(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var ap=new Ie;function yy(i){nt._getMatrix(ap,nt.workingColorSpace,i);let e=`mat3( ${ap.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case $r:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function lp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+_y(i.getShaderSource(e),a)}else return r}function by(i,e){let t=yy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Sy={[qu]:"Linear",[Xu]:"Reinhard",[Yu]:"Cineon",[$u]:"ACESFilmic",[Ju]:"AgX",[Ku]:"Neutral",[Zu]:"Custom"};function My(i,e){let t=Sy[e];return t===void 0?(Oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ec=new M;function wy(){nt.getLuminanceCoefficients(ec);let i=ec.x.toFixed(4),e=ec.y.toFixed(4),t=ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ty(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mo).join(`
`)}function Ay(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ey(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Mo(i){return i!==""}function cp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function up(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ry=/^[ \t]*#include +<([\w\d./]+)>/gm;function yh(i){return i.replace(Ry,Cy)}function Cy(i,e){let t=Je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return yh(t)}var Py=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hp(i){return i.replace(Py,Iy)}function Iy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dp(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Ly={[co]:"SHADOWMAP_TYPE_PCF",[yr]:"SHADOWMAP_TYPE_VSM"};function Dy(i){return Ly[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ny={[ls]:"ENVMAP_MODE_REFRACTION"};function Uy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ny[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Fy={[Wu]:"ENVMAP_BLENDING_MULTIPLY",[Pf]:"ENVMAP_BLENDING_MIX",[If]:"ENVMAP_BLENDING_ADD"};function Oy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Fy[i.combine]||"ENVMAP_BLENDING_NONE"}function ky(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Dy(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Uy(t),f=Oy(t),p=Ty(t),d=Ay(r),m=s.createProgram(),_,g,h=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Mo).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Mo).join(`
`),g.length>0&&(g+=`
`)):(_=[dp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mo).join(`
`),g=[dp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fn?"#define TONE_MAPPING":"",t.toneMapping!==Fn?Je.tonemapping_pars_fragment:"",t.toneMapping!==Fn?My("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,by("linearToOutputTexel",t.outputColorSpace),wy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Mo).join(`
`)),o=yh(o),o=cp(o,t),o=up(o,t),a=yh(a),a=cp(a,t),a=up(a,t),o=hp(o),a=hp(a),t.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,_=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===bt?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bt?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=h+_+o,b=h+g+a,y=op(s,s.VERTEX_SHADER,v),w=op(s,s.FRAGMENT_SHADER,b);s.attachShader(m,y),s.attachShader(m,w),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(R){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(m)||"",U=s.getShaderInfoLog(y)||"",D=s.getShaderInfoLog(w)||"",k=P.trim(),G=U.trim(),W=D.trim(),B=!0,X=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,y,w);else{let Y=lp(s,y,"vertex"),ee=lp(s,w,"fragment");Ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+Y+`
`+ee)}else k!==""?Oe("WebGLProgram: Program Info Log:",k):(G===""||W==="")&&(X=!1);X&&(R.diagnostics={runnable:B,programLog:k,vertexShader:{log:G,prefix:_},fragmentShader:{log:W,prefix:g}})}s.deleteShader(y),s.deleteShader(w),x=new Mr(s,m),T=Ey(s,m)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,vy)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xy++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=w,this}var By=0,bh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Sh(e),t.set(e,n)),n}},Sh=class{constructor(e){this.id=By++,this.code=e,this.usedTimes=0}};function zy(i){return i===cs||i===vo||i===xo}function Vy(i,e,t,n,s,r){let o=new Qr,a=new bh,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,T,I,R,P,U){let D=R.fog,k=P.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=e.get(x.envMap||G,W),X=p[x.type],Y=n.precision;x.precision!==null&&(Y=n.getMaxPrecision(x.precision),Y!==x.precision&&Oe("WebGLProgram.getParameters:",x.precision,"not supported, using",Y,"instead."));let ee=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,fe=ee!==void 0?ee.length:0,be=0;k.morphAttributes.position!==void 0&&(be=1),k.morphAttributes.normal!==void 0&&(be=2),k.morphAttributes.color!==void 0&&(be=3);let Ye,Z,me,Se;if(X){let ve=xi[X];Ye=ve.vertexShader,Z=ve.fragmentShader}else{Ye=x.vertexShader,Z=x.fragmentShader;let ve=a.getVertexShaderStage(x),Ze=a.getFragmentShaderStage(x);a.update(x,ve,Ze),me=ve.id,Se=Ze.id}let Ne=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),qe=P.isInstancedMesh===!0,Lt=P.isBatchedMesh===!0,ke=!!x.map,ft=!!x.matcap,St=!!B,et=St&&B.isPMREMTexture===!0,Wt=!!x.aoMap,Rt=!!x.lightMap,Cn=!!x.bumpMap&&x.wireframe===!1,Mt=!!x.normalMap,qn=!!x.displacementMap,qt=!!x.emissiveMap,vn=!!x.metalnessMap,Pn=!!x.roughnessMap,In=x.anisotropy>0,O=x.clearcoat>0,Ln=x.diffuseRoughness>0,wt=x.dispersion>0,Tt=x.retroreflectivity>0,ce=x.iridescence>0,Ot=x.sheen>0,Be=x.transmission>0,We=In&&!!x.anisotropyMap,C=O&&!!x.clearcoatMap,A=O&&!!x.clearcoatNormalMap,z=O&&!!x.clearcoatRoughnessMap,te=Ln&&!!x.diffuseRoughnessMap,j=ce&&!!x.iridescenceMap,ae=ce&&!!x.iridescenceThicknessMap,ue=Ot&&!!x.sheenColorMap,K=Ot&&!!x.sheenRoughnessMap,Q=!!x.specularMap,le=!!x.specularColorMap,we=!!x.specularIntensityMap,N=Be&&!!x.transmissionMap,$=Be&&!!x.thicknessMap,ne=!!x.gradientMap,oe=!!x.alphaMap,pe=x.alphaTest>0,ge=!!x.alphaHash,ze=!!x.extensions,ie=Fn;x.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(ie=i.toneMapping);let $e=et?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Pe={shaderID:X,shaderType:x.type,shaderName:x.name,vertexShader:Ye,fragmentShader:Z,defines:x.defines,customVertexShaderID:me,customFragmentShaderID:Se,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Y,batching:Lt,batchingColor:Lt&&P._colorsTexture!==null,instancing:qe,instancingColor:qe&&P.instanceColor!==null,instancingMorph:qe&&P.morphTexture!==null,outputColorSpace:Ne===null?i.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:nt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ke,matcap:ft,envMap:St,envMapMode:St&&B.mapping,envMapPMREM:et,envMapMaxLod:et?$e.length-1:null,envMapSize:et?$e[0].width:null,aoMap:Wt,lightMap:Rt,bumpMap:Cn,normalMap:Mt,displacementMap:qn,emissiveMap:qt,normalMapObjectSpace:Mt&&x.normalMapType===Nf,normalMapTangentSpace:Mt&&x.normalMapType===oh,packedNormalMap:Mt&&x.normalMapType===oh&&zy(x.normalMap.format),metalnessMap:vn,roughnessMap:Pn,anisotropy:In,anisotropyMap:We,clearcoat:O,clearcoatMap:C,clearcoatNormalMap:A,clearcoatRoughnessMap:z,diffuseRoughness:Ln,diffuseRoughnessMap:te,dispersion:wt,retroreflection:Tt,iridescence:ce,iridescenceMap:j,iridescenceThicknessMap:ae,sheen:Ot,sheenColorMap:ue,sheenRoughnessMap:K,specularMap:Q,specularColorMap:le,specularIntensityMap:we,transmission:Be,transmissionMap:N,thicknessMap:$,gradientMap:ne,opaque:x.transparent===!1&&x.blending===mi&&x.alphaToCoverage===!1,alphaMap:oe,alphaTest:pe,alphaHash:ge,combine:x.combine,mapUv:ke&&d(x.map.channel),aoMapUv:Wt&&d(x.aoMap.channel),lightMapUv:Rt&&d(x.lightMap.channel),bumpMapUv:Cn&&d(x.bumpMap.channel),normalMapUv:Mt&&d(x.normalMap.channel),displacementMapUv:qn&&d(x.displacementMap.channel),emissiveMapUv:qt&&d(x.emissiveMap.channel),metalnessMapUv:vn&&d(x.metalnessMap.channel),roughnessMapUv:Pn&&d(x.roughnessMap.channel),anisotropyMapUv:We&&d(x.anisotropyMap.channel),clearcoatMapUv:C&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:A&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:K&&d(x.sheenRoughnessMap.channel),specularMapUv:Q&&d(x.specularMap.channel),specularColorMapUv:le&&d(x.specularColorMap.channel),specularIntensityMapUv:we&&d(x.specularIntensityMap.channel),transmissionMapUv:N&&d(x.transmissionMap.channel),thicknessMapUv:$&&d(x.thicknessMap.channel),alphaMapUv:oe&&d(x.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Mt||In),vertexNormals:!!k.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!k.attributes.uv&&(ke||oe),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||k.attributes.normal===void 0&&Mt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:_e,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:be,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(ve=>ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,decodeVideoTexture:ke&&x.map.isVideoTexture===!0&&nt.getTransfer(x.map.colorSpace)===dt,decodeVideoTextureEmissive:qt&&x.emissiveMap.isVideoTexture===!0&&nt.getTransfer(x.emissiveMap.colorSpace)===dt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===zt,flipSided:x.side===hn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ze&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&x.extensions.multiDraw===!0||Lt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Pe.vertexUv1s=l.has(1),Pe.vertexUv2s=l.has(2),Pe.vertexUv3s=l.has(3),l.clear(),Pe}function _(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)T.push(I),T.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(g(T,x),h(T,x)),T.push(x.customProgramCacheKey),T.join()}function g(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function h(x,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let T=p[x.type],I;if(T){let R=xi[T];I=Yf.clone(R.uniforms)}else I=x.uniforms;return I}function b(x,T){let I=u.get(T);return I!==void 0?++I.usedTimes:(I=new ky(i,T,x,s),c.push(I),u.set(T,I)),I}function y(x){if(--x.usedTimes===0){let T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function w(x){a.remove(x)}function S(){a.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:v,acquireProgram:b,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:S}}function Gy(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Hy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function fp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function pp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(p){let d=0;return p.isInstancedMesh&&(d+=2),p.isSkinnedMesh&&(d+=1),d}function a(p,d,m,_,g,h){let v=i[e];return v===void 0?(v={id:p.id,object:p,geometry:d,material:m,materialVariant:o(p),groupOrder:_,renderOrder:p.renderOrder,z:g,group:h},i[e]=v):(v.id=p.id,v.object=p,v.geometry=d,v.material=m,v.materialVariant=o(p),v.groupOrder=_,v.renderOrder=p.renderOrder,v.z=g,v.group=h),e++,v}function l(p,d,m,_,g,h,v){v.reversedDepth===!0&&(g=-g);let b=a(p,d,m,_,g,h);m.transmission>0?n.push(b):m.transparent===!0?s.push(b):t.push(b)}function c(p,d,m,_,g,h){let v=a(p,d,m,_,g,h);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):t.unshift(v)}function u(p,d){t.length>1&&t.sort(p||Hy),n.length>1&&n.sort(d||fp),s.length>1&&s.sort(d||fp)}function f(){for(let p=e,d=i.length;p<d;p++){let m=i[p];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function Wy(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new pp,i.set(n,[o])):s>=r.length?(o=new pp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function qy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new M,color:new He};break;case"SpotLight":t={position:new M,direction:new M,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new M,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new M,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new M,halfWidth:new M,halfHeight:new M};break}return i[e.id]=t,t}}}function Xy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Yy=0;function $y(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Zy(i){let e=new qy,t=Xy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new M,r=new Ee,o=new Ee;function a(c){let u=0,f=0,p=0,d=0,m=0,_=0,g=0,h=0,v=0,b=0,y=0,w=0,S=0,x=0,T=0,I=0;c.sort($y);for(let P=0,U=c.length;P<U;P++){let D=c[P],k=D.color,G=D.intensity,W=D.distance,B=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===cs?B=D.shadow.map.texture:B=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=k.r*G,f+=k.g*G,p+=k.b*G;else if(D.isSunLight){let X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Y=D.shadow,ee=t.get(D);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[m]=ee,n.sunShadowMap[m]=B;let fe=Y.getViewportCount();for(let be=0;be<fe;be++)n.sunShadowMatrix[_+be]=Y.getMatrix(be),n.sunShadowCascade[_+be]=Y._cascadeData[be];_+=fe,m++}n.sun[d]=X,d++}else if(D.isDirectionalLight){let X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Y=D.shadow,ee=t.get(D);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,n.directionalShadow[g]=ee,n.directionalShadowMap[g]=B,n.directionalShadowMatrix[g]=D.shadow.matrix,w++}n.directional[g]=X,g++}else if(D.isSpotLight){let X=e.get(D);X.position.setFromMatrixPosition(D.matrixWorld),X.color.copy(k).multiplyScalar(G),X.distance=W,X.coneCos=Math.cos(D.angle),X.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),X.decay=D.decay,n.spot[v]=X;let Y=D.shadow;if(D.map&&(n.spotLightMap[T]=D.map,T++,Y.updateMatrices(D),D.castShadow&&I++),n.spotLightMatrix[v]=Y.matrix,D.castShadow){let ee=t.get(D);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,n.spotShadow[v]=ee,n.spotShadowMap[v]=B,x++}v++}else if(D.isRectAreaLight){let X=e.get(D);X.color.copy(k).multiplyScalar(G),X.halfWidth.set(D.width*.5,0,0),X.halfHeight.set(0,D.height*.5,0),n.rectArea[b]=X,b++}else if(D.isPointLight){let X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),X.distance=D.distance,X.decay=D.decay,D.castShadow){let Y=D.shadow,ee=t.get(D);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,ee.shadowCameraNear=Y.camera.near,ee.shadowCameraFar=Y.camera.far,n.pointShadow[h]=ee,n.pointShadowMap[h]=B,n.pointShadowMatrix[h]=D.shadow.matrix,S++}n.point[h]=X,h++}else if(D.isHemisphereLight){let X=e.get(D);X.skyColor.copy(D.color).multiplyScalar(G),X.groundColor.copy(D.groundColor).multiplyScalar(G),n.hemi[y]=X,y++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=p;let R=n.hash;(R.sunLength!==d||R.directionalLength!==g||R.pointLength!==h||R.spotLength!==v||R.rectAreaLength!==b||R.hemiLength!==y||R.numSunShadows!==m||R.numDirectionalShadows!==w||R.numPointShadows!==S||R.numSpotShadows!==x||R.numSpotMaps!==T)&&(n.sun.length=d,n.directional.length=g,n.spot.length=v,n.rectArea.length=b,n.point.length=h,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+T-I,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=I,R.sunLength=d,R.directionalLength=g,R.pointLength=h,R.spotLength=v,R.rectAreaLength=b,R.hemiLength=y,R.numSunShadows=m,R.numDirectionalShadows=w,R.numPointShadows=S,R.numSpotShadows=x,R.numSpotMaps=T,n.version=Yy++)}function l(c,u){let f=0,p=0,d=0,m=0,_=0,g=0,h=u.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let y=c[v];if(y.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(h),f++}else if(y.isDirectionalLight){let w=n.directional[p];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(h),p++}else if(y.isSpotLight){let w=n.spot[m];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(h),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(h),m++}else if(y.isRectAreaLight){let w=n.rectArea[_];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(h),o.identity(),r.copy(y.matrixWorld),r.premultiply(h),o.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(h),d++}else if(y.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(h),g++}}}return{setup:a,setupView:l,state:n}}function mp(i){let e=new Zy(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),s.sort((f,p)=>f.priority-p.priority||f.id-p.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Jy(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new mp(i),e.set(s,[a])):r>=o.length?(a=new mp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ky=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,jy=[new M(1,0,0),new M(-1,0,0),new M(0,1,0),new M(0,-1,0),new M(0,0,1),new M(0,0,-1)],e1=[new M(0,-1,0),new M(0,-1,0),new M(0,0,1),new M(0,0,-1),new M(0,-1,0),new M(0,-1,0)],gp=new Ee,So=new M,mh=new M;function t1(i,e,t){let n=new Us,s=new Ce,r=new Ce,o=new Le,a=new nl,l=new il,c={},u=t.maxTextureSize,f={[pi]:hn,[hn]:pi,[zt]:zt},p=new lt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:Ky,fragmentShader:Qy}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let m=new ot;m.setAttribute("position",new it(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new je(m,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=co;let h=this.type;this.render=function(S,x,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===hf&&(Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=co);let I=i.getRenderTarget(),R=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Vi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let D=h!==this.type;D&&x.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(G=>G.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,G=S.length;k<G;k++){let W=S[k],B=W.shadow;if(B===void 0){Oe("WebGLShadowMap:",W,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let X=B.getFrameExtents();s.multiply(X),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/X.x),s.x=r.x*X.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/X.y),s.y=r.y*X.y,B.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=Y,B.map===null||D===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===yr){if(W.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Ft(s.x,s.y,{format:cs,type:$t,minFilter:pt,magFilter:pt,generateMipmaps:!1}),B.map.texture.name=W.name+".shadowMap",B.map.depthTexture=new yn(s.x,s.y,Yt),B.map.depthTexture.name=W.name+".shadowMapDepth",B.map.depthTexture.format=ci,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=xt,B.map.depthTexture.magFilter=xt}else W.isPointLight?(B.map=new wo(s.x),B.map.depthTexture=new no(s.x,Mn)):(B.map=new Ft(s.x,s.y),B.map.depthTexture=new yn(s.x,s.y,Mn)),B.map.depthTexture.name=W.name+".shadowMap",B.map.depthTexture.format=ci,this.type===co?(B.map.depthTexture.compareFunction=Y?yo:_o,B.map.depthTexture.minFilter=pt,B.map.depthTexture.magFilter=pt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=xt,B.map.depthTexture.magFilter=xt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let ee=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();W.isPointLight!==!0&&B.updateMatrices(W,T);let fe=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:T.layers;for(let be=0;be<ee;be++){let Ye=B.getCamera(be);if(W.isPointLight){let Z=B.camera,me=B.matrix,Se=W.distance||Z.far;Se!==Z.far&&(Z.far=Se,Z.updateProjectionMatrix()),So.setFromMatrixPosition(W.matrixWorld),Z.position.copy(So),mh.copy(Z.position),mh.add(jy[be]),Z.up.copy(e1[be]),Z.lookAt(mh),Z.updateMatrixWorld(),me.makeTranslation(-So.x,-So.y,-So.z),gp.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),B._frustum.setFromProjectionMatrix(gp,Z.coordinateSystem,Z.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,be),i.clear();else{be===0&&(i.setRenderTarget(B.map),i.clear());let Z=B.getViewport(be);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),U.viewport(o)}n=B.getFrustum(be),y(x,T,Ye,W,fe,this.type)}B.isPointLightShadow!==!0&&this.type===yr&&v(B,T),B.needsUpdate=!1}h=this.type,g.needsUpdate=!1,i.setRenderTarget(I,R,P)};function v(S,x){let T=e.update(_);p.defines.VSM_SAMPLES!==S.blurSamples&&(p.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Ft(s.x,s.y,{format:cs,type:$t}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),p.uniforms.shadow_pass.value=S.map.depthTexture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,T,p,_,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,T,d,_,null)}function b(S,x,T,I){let R=null,P=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)R=P;else if(R=T.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=R.uuid,D=x.uuid,k=c[U];k===void 0&&(k={},c[U]=k);let G=k[D];G===void 0&&(G=R.clone(),k[D]=G,x.addEventListener("dispose",w)),R=G}if(R.visible=x.visible,R.wireframe=x.wireframe,I===yr?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:f[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,T.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let U=i.properties.get(R);U.light=T}return R}function y(S,x,T,I,R,P){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===yr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let k=e.update(S),G=S.material;if(Array.isArray(G)){let W=k.groups;for(let B=0,X=W.length;B<X;B++){let Y=W[B],ee=G[Y.materialIndex];if(ee&&ee.visible){let fe=b(S,ee,I,P);S.onBeforeShadow(i,S,x,T,k,fe,Y),i.renderBufferDirect(T,null,k,fe,S,Y),S.onAfterShadow(i,S,x,T,k,fe,Y)}}}else if(G.visible){let W=b(S,G,I,P);S.onBeforeShadow(i,S,x,T,k,W,null),i.renderBufferDirect(T,null,k,W,S,null),S.onAfterShadow(i,S,x,T,k,W,null)}}let D=S.children;for(let k=0,G=D.length;k<G;k++)y(D[k],x,T,I,R,P)}function w(S){S.target.removeEventListener("dispose",w);for(let T in c){let I=c[T],R=S.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function n1(i,e){function t(){let N=!1,$=new Le,ne=null,oe=new Le(0,0,0,0);return{setMask:function(pe){ne!==pe&&!N&&(i.colorMask(pe,pe,pe,pe),ne=pe)},setLocked:function(pe){N=pe},setClear:function(pe,ge,ze,ie,$e){$e===!0&&(pe*=ie,ge*=ie,ze*=ie),$.set(pe,ge,ze,ie),oe.equals($)===!1&&(i.clearColor(pe,ge,ze,ie),oe.copy($))},reset:function(){N=!1,ne=null,oe.set(-1,0,0,0)}}}function n(){let N=!1,$=!1,ne=null,oe=null,pe=null;return{setReversed:function(ge){if($!==ge){let ze=e.get("EXT_clip_control");ge?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),$=ge;let ie=pe;pe=null,this.setClear(ie)}},getReversed:function(){return $},setTest:function(ge){ge?_e(i.DEPTH_TEST):qe(i.DEPTH_TEST)},setMask:function(ge){ne!==ge&&!N&&(i.depthMask(ge),ne=ge)},setFunc:function(ge){if($&&(ge=qf[ge]),oe!==ge){switch(ge){case Fa:i.depthFunc(i.NEVER);break;case Oa:i.depthFunc(i.ALWAYS);break;case ka:i.depthFunc(i.LESS);break;case dr:i.depthFunc(i.LEQUAL);break;case Ba:i.depthFunc(i.EQUAL);break;case za:i.depthFunc(i.GEQUAL);break;case Va:i.depthFunc(i.GREATER);break;case Ga:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}oe=ge}},setLocked:function(ge){N=ge},setClear:function(ge){pe!==ge&&(pe=ge,$&&(ge=1-ge),i.clearDepth(ge))},reset:function(){N=!1,ne=null,oe=null,pe=null,$=!1}}}function s(){let N=!1,$=null,ne=null,oe=null,pe=null,ge=null,ze=null,ie=null,$e=null;return{setTest:function(Pe){N||(Pe?_e(i.STENCIL_TEST):qe(i.STENCIL_TEST))},setMask:function(Pe){$!==Pe&&!N&&(i.stencilMask(Pe),$=Pe)},setFunc:function(Pe,ve,Ze){(ne!==Pe||oe!==ve||pe!==Ze)&&(i.stencilFunc(Pe,ve,Ze),ne=Pe,oe=ve,pe=Ze)},setOp:function(Pe,ve,Ze){(ge!==Pe||ze!==ve||ie!==Ze)&&(i.stencilOp(Pe,ve,Ze),ge=Pe,ze=ve,ie=Ze)},setLocked:function(Pe){N=Pe},setClear:function(Pe){$e!==Pe&&(i.clearStencil(Pe),$e=Pe)},reset:function(){N=!1,$=null,ne=null,oe=null,pe=null,ge=null,ze=null,ie=null,$e=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,u={},f={},p={},d=new WeakMap,m=[],_=null,g=!1,h=null,v=null,b=null,y=null,w=null,S=null,x=null,T=new He(0,0,0),I=0,R=!1,P=null,U=null,D=null,k=null,G=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,X=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(Y)[1]),B=X>=1):Y.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),B=X>=2);let ee=null,fe={},be=i.getParameter(i.SCISSOR_BOX),Ye=i.getParameter(i.VIEWPORT),Z=new Le().fromArray(be),me=new Le().fromArray(Ye);function Se(N,$,ne,oe){let pe=new Uint8Array(4),ge=i.createTexture();i.bindTexture(N,ge),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ze=0;ze<ne;ze++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,oe,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D($+ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return ge}let Ne={};Ne[i.TEXTURE_2D]=Se(i.TEXTURE_2D,i.TEXTURE_2D,1),Ne[i.TEXTURE_CUBE_MAP]=Se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[i.TEXTURE_2D_ARRAY]=Se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ne[i.TEXTURE_3D]=Se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),_e(i.DEPTH_TEST),o.setFunc(dr),Mt(!1),qn(Bu),_e(i.CULL_FACE),Rt(Vi);function _e(N){u[N]!==!0&&(i.enable(N),u[N]=!0)}function qe(N){u[N]!==!1&&(i.disable(N),u[N]=!1)}function Lt(N,$){return N===i.FRAMEBUFFER?p[i.DRAW_FRAMEBUFFER]===$&&p[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),p[i.DRAW_FRAMEBUFFER]=$,p[i.READ_FRAMEBUFFER]=$,!0):p[N]===$?!1:(i.bindFramebuffer(N,$),p[N]=$,!0)}function ke(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),p[N]||null}function ft(N,$){let ne=m,oe=!1;if(N){ne=d.get($),ne===void 0&&(ne=[],d.set($,ne));let pe=N.textures;if(ne.length!==pe.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let ge=0,ze=pe.length;ge<ze;ge++)ne[ge]=i.COLOR_ATTACHMENT0+ge;ne.length=pe.length,oe=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,oe=!0);oe&&i.drawBuffers(ne)}function St(N){return _!==N?(i.useProgram(N),_=N,!0):!1}let et={[ks]:i.FUNC_ADD,[ff]:i.FUNC_SUBTRACT,[pf]:i.FUNC_REVERSE_SUBTRACT};et[mf]=i.MIN,et[gf]=i.MAX;let Wt={[vf]:i.ZERO,[xf]:i.ONE,[_f]:i.SRC_COLOR,[Gu]:i.SRC_ALPHA,[Tf]:i.SRC_ALPHA_SATURATE,[Mf]:i.DST_COLOR,[bf]:i.DST_ALPHA,[yf]:i.ONE_MINUS_SRC_COLOR,[Hu]:i.ONE_MINUS_SRC_ALPHA,[wf]:i.ONE_MINUS_DST_COLOR,[Sf]:i.ONE_MINUS_DST_ALPHA,[Af]:i.CONSTANT_COLOR,[Ef]:i.ONE_MINUS_CONSTANT_COLOR,[Rf]:i.CONSTANT_ALPHA,[Cf]:i.ONE_MINUS_CONSTANT_ALPHA};function Rt(N,$,ne,oe,pe,ge,ze,ie,$e,Pe){if(N===Vi){g===!0&&(qe(i.BLEND),g=!1);return}if(g===!1&&(_e(i.BLEND),g=!0),N!==df){if(N!==h||Pe!==R){if((v!==ks||w!==ks)&&(i.blendEquation(i.FUNC_ADD),v=ks,w=ks),Pe)switch(N){case mi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sn:i.blendFunc(i.ONE,i.ONE);break;case zu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ve("WebGLState: Invalid blending: ",N);break}else switch(N){case mi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case zu:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vu:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",N);break}b=null,y=null,S=null,x=null,T.set(0,0,0),I=0,h=N,R=Pe}return}pe=pe||$,ge=ge||ne,ze=ze||oe,($!==v||pe!==w)&&(i.blendEquationSeparate(et[$],et[pe]),v=$,w=pe),(ne!==b||oe!==y||ge!==S||ze!==x)&&(i.blendFuncSeparate(Wt[ne],Wt[oe],Wt[ge],Wt[ze]),b=ne,y=oe,S=ge,x=ze),(ie.equals(T)===!1||$e!==I)&&(i.blendColor(ie.r,ie.g,ie.b,$e),T.copy(ie),I=$e),h=N,R=!1}function Cn(N,$){N.side===zt?qe(i.CULL_FACE):_e(i.CULL_FACE);let ne=N.side===hn;$&&(ne=!ne),Mt(ne),N.blending===mi&&N.transparent===!1?Rt(Vi):Rt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let oe=N.stencilWrite;a.setTest(oe),oe&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),vn(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?_e(i.SAMPLE_ALPHA_TO_COVERAGE):qe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(N){P!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),P=N)}function qn(N){N!==cf?(_e(i.CULL_FACE),N!==U&&(N===Bu?i.cullFace(i.BACK):N===uf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):qe(i.CULL_FACE),U=N}function qt(N){N!==D&&(B&&i.lineWidth(N),D=N)}function vn(N,$,ne){N?(_e(i.POLYGON_OFFSET_FILL),(k!==$||G!==ne)&&(k=$,G=ne,o.getReversed()&&($=-$,ne=-ne),i.polygonOffset($,ne))):qe(i.POLYGON_OFFSET_FILL)}function Pn(N){N?_e(i.SCISSOR_TEST):qe(i.SCISSOR_TEST)}function In(N){N===void 0&&(N=i.TEXTURE0+W-1),ee!==N&&(i.activeTexture(N),ee=N)}function O(N,$,ne){ne===void 0&&(ee===null?ne=i.TEXTURE0+W-1:ne=ee);let oe=fe[ne];oe===void 0&&(oe={type:void 0,texture:void 0},fe[ne]=oe),(oe.type!==N||oe.texture!==$)&&(ee!==ne&&(i.activeTexture(ne),ee=ne),i.bindTexture(N,$||Ne[N]),oe.type=N,oe.texture=$)}function Ln(){let N=fe[ee];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function wt(){try{i.compressedTexImage2D(...arguments)}catch(N){Ve("WebGLState:",N)}}function Tt(){try{i.compressedTexImage3D(...arguments)}catch(N){Ve("WebGLState:",N)}}function ce(){try{i.texSubImage2D(...arguments)}catch(N){Ve("WebGLState:",N)}}function Ot(){try{i.texSubImage3D(...arguments)}catch(N){Ve("WebGLState:",N)}}function Be(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Ve("WebGLState:",N)}}function We(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Ve("WebGLState:",N)}}function C(){try{i.texStorage2D(...arguments)}catch(N){Ve("WebGLState:",N)}}function A(){try{i.texStorage3D(...arguments)}catch(N){Ve("WebGLState:",N)}}function z(){try{i.texImage2D(...arguments)}catch(N){Ve("WebGLState:",N)}}function te(){try{i.texImage3D(...arguments)}catch(N){Ve("WebGLState:",N)}}function j(N){return f[N]!==void 0?f[N]:i.getParameter(N)}function ae(N,$){f[N]!==$&&(i.pixelStorei(N,$),f[N]=$)}function ue(N){Z.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Z.copy(N))}function K(N){me.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),me.copy(N))}function Q(N,$){let ne=c.get($);ne===void 0&&(ne=new WeakMap,c.set($,ne));let oe=ne.get(N);oe===void 0&&(oe=i.getUniformBlockIndex($,N.name),i.uniformBlockBinding($,oe,oe),ne.set(N,oe))}function le(N,$,ne){let pe=c.get($).get(N);l[pe]!==ne&&(i.bindBufferBase(i.UNIFORM_BUFFER,pe,ne),l[pe]=ne)}function we(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},ee=null,fe={},p={},l={},d=new WeakMap,m=[],_=null,g=!1,h=null,v=null,b=null,y=null,w=null,S=null,x=null,T=new He(0,0,0),I=0,R=!1,P=null,U=null,D=null,k=null,G=null,Z.set(0,0,i.canvas.width,i.canvas.height),me.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:_e,disable:qe,bindFramebuffer:Lt,getBoundFramebuffer:ke,drawBuffers:ft,useProgram:St,setBlending:Rt,setMaterial:Cn,setFlipSided:Mt,setCullFace:qn,setLineWidth:qt,setPolygonOffset:vn,setScissorTest:Pn,activeTexture:In,bindTexture:O,unbindTexture:Ln,compressedTexImage2D:wt,compressedTexImage3D:Tt,texImage2D:z,texImage3D:te,pixelStorei:ae,getParameter:j,updateUBOMapping:Q,uniformBlockBinding:le,texStorage2D:C,texStorage3D:A,texSubImage2D:ce,texSubImage3D:Ot,compressedTexSubImage2D:Be,compressedTexSubImage3D:We,scissor:ue,viewport:K,reset:we}}function i1(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ce,u=new WeakMap,f=new Set,p,d=new WeakMap,m=new Set,_=new FinalizationRegistry(C=>m.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(C,A){return g?new OffscreenCanvas(C,A):Jr("canvas")}function v(C,A,z){let te=1,j=We(C);if((j.width>z||j.height>z)&&(te=z/Math.max(j.width,j.height)),te<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ae=Math.floor(te*j.width),ue=Math.floor(te*j.height);p===void 0&&(p=h(ae,ue));let K=A?h(ae,ue):p;return K.width=ae,K.height=ue,K.getContext("2d").drawImage(C,0,0,ae,ue),Oe("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ae+"x"+ue+")."),K}else return"data"in C&&Oe("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),C;return C}function b(C){return C.type===Yt&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function y(C){i.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(C,A,z,te,j,ae=!1){if(C!==null){if(i[C]!==void 0)return i[C];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ue;te&&(ue=e.get("EXT_texture_norm16"),ue||Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=A;if(A===i.RED&&(z===i.FLOAT&&(K=i.R32F),z===i.HALF_FLOAT&&(K=i.R16F),z===i.UNSIGNED_BYTE&&(K=i.R8),z===i.UNSIGNED_SHORT&&ue&&(K=ue.R16_EXT),z===i.SHORT&&ue&&(K=ue.R16_SNORM_EXT)),A===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.R8UI),z===i.UNSIGNED_SHORT&&(K=i.R16UI),z===i.UNSIGNED_INT&&(K=i.R32UI),z===i.BYTE&&(K=i.R8I),z===i.SHORT&&(K=i.R16I),z===i.INT&&(K=i.R32I)),A===i.RG&&(z===i.FLOAT&&(K=i.RG32F),z===i.HALF_FLOAT&&(K=i.RG16F),z===i.UNSIGNED_BYTE&&(K=i.RG8),z===i.UNSIGNED_SHORT&&ue&&(K=ue.RG16_EXT),z===i.SHORT&&ue&&(K=ue.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RG8UI),z===i.UNSIGNED_SHORT&&(K=i.RG16UI),z===i.UNSIGNED_INT&&(K=i.RG32UI),z===i.BYTE&&(K=i.RG8I),z===i.SHORT&&(K=i.RG16I),z===i.INT&&(K=i.RG32I)),A===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RGB8UI),z===i.UNSIGNED_SHORT&&(K=i.RGB16UI),z===i.UNSIGNED_INT&&(K=i.RGB32UI),z===i.BYTE&&(K=i.RGB8I),z===i.SHORT&&(K=i.RGB16I),z===i.INT&&(K=i.RGB32I)),A===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),z===i.UNSIGNED_INT&&(K=i.RGBA32UI),z===i.BYTE&&(K=i.RGBA8I),z===i.SHORT&&(K=i.RGBA16I),z===i.INT&&(K=i.RGBA32I)),A===i.RGB&&(z===i.UNSIGNED_SHORT&&ue&&(K=ue.RGB16_EXT),z===i.SHORT&&ue&&(K=ue.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),A===i.RGBA){let Q=ae?$r:nt.getTransfer(j);z===i.FLOAT&&(K=i.RGBA32F),z===i.HALF_FLOAT&&(K=i.RGBA16F),z===i.UNSIGNED_BYTE&&(K=Q===dt?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&ue&&(K=ue.RGBA16_EXT),z===i.SHORT&&ue&&(K=ue.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function x(C,A){let z;return C?A===null||A===Mn||A===Bs?z=i.DEPTH24_STENCIL8:A===Yt?z=i.DEPTH32F_STENCIL8:A===br&&(z=i.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Mn||A===Bs?z=i.DEPTH_COMPONENT24:A===Yt?z=i.DEPTH_COMPONENT32F:A===br&&(z=i.DEPTH_COMPONENT16),z}function T(C,A){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==xt&&C.minFilter!==pt?Math.log2(Math.max(A.width,A.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?A.mipmaps.length:1}function I(C){let A=new WeakRef(C);n.get(C).__ref=A,m.add(A),_.register(C,A,A)}function R(C){let A=n.get(C).__ref;A!==void 0&&(m.delete(A),_.unregister(A))}function P(C){D(C.target)}function U(C){k(C.target)}function D(C){C.removeEventListener("dispose",P),R(C),W(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&f.delete(C)}function k(C){C.removeEventListener("dispose",U),R(C),X(C)}function G(){for(let C of m){let A=C.deref();A!==void 0&&(A.isRenderTarget===!0?k(A):D(A))}m.clear(),f.clear()}function W(C){let A=n.get(C);if(A.__webglInit===void 0)return;let z=C.source,te=d.get(z);if(te){let j=te[A.__cacheKey];j.usedTimes--,j.usedTimes===0&&B(C),Object.keys(te).length===0&&d.delete(z)}n.remove(C)}function B(C){let A=n.get(C);i.deleteTexture(A.__webglTexture);let z=C.source,te=d.get(z);delete te[A.__cacheKey],o.memory.textures--}function X(C){let A=n.get(C);A.__depthDisposeCallback&&A.__depthDisposeCallback();let z=C.depthTexture;if(z&&z.renderTarget===C&&D(z),C.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(A.__webglFramebuffer[j]))for(let ae=0;ae<A.__webglFramebuffer[j].length;ae++)i.deleteFramebuffer(A.__webglFramebuffer[j][ae]);else i.deleteFramebuffer(A.__webglFramebuffer[j]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[j])}else{if(Array.isArray(A.__webglFramebuffer))for(let j=0;j<A.__webglFramebuffer.length;j++)i.deleteFramebuffer(A.__webglFramebuffer[j]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let j=0;j<A.__webglColorRenderbuffer.length;j++)A.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[j]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let te=C.textures;for(let j=0,ae=te.length;j<ae;j++){let ue=n.get(te[j]);ue.__webglTexture&&(i.deleteTexture(ue.__webglTexture),o.memory.textures--),n.remove(te[j])}n.remove(C)}let Y=0;function ee(){Y=0}function fe(){return Y}function be(C){Y=C}function Ye(){let C=Y;return C>=s.maxTextures&&Oe("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,C}function Z(C){let A=[];return A.push(C.wrapS),A.push(C.wrapT),A.push(C.wrapR||0),A.push(C.magFilter),A.push(C.minFilter),A.push(C.anisotropy),A.push(C.internalFormat),A.push(C.format),A.push(C.type),A.push(C.generateMipmaps),A.push(C.mipmapsAutoUpdate),A.push(C.premultiplyAlpha),A.push(C.flipY),A.push(C.unpackAlignment),A.push(C.colorSpace),A.join()}function me(C,A){let z=n.get(C);if(C.isVideoTexture&&Ot(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&z.__version!==C.version){let te=C.image;if(te===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{Rt(z,C,A);return}}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+A)}function Se(C,A){let z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){Rt(z,C,A);return}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+A)}function Ne(C,A){let z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){Rt(z,C,A);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+A)}function _e(C,A){let z=n.get(C);if(C.version>0&&z.__version!==C.version){Cn(z,C,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+A)}let qe={[Ls]:i.REPEAT,[un]:i.CLAMP_TO_EDGE,[Ha]:i.MIRRORED_REPEAT},Lt={[xt]:i.NEAREST,[ml]:i.NEAREST_MIPMAP_NEAREST,[ju]:i.NEAREST_MIPMAP_LINEAR,[pt]:i.LINEAR,[Lf]:i.LINEAR_MIPMAP_NEAREST,[On]:i.LINEAR_MIPMAP_LINEAR},ke={[Ff]:i.NEVER,[ah]:i.ALWAYS,[Of]:i.LESS,[_o]:i.LEQUAL,[kf]:i.EQUAL,[yo]:i.GEQUAL,[Bf]:i.GREATER,[zf]:i.NOTEQUAL};function ft(C,A){let z=A.magFilter,te=A.minFilter;if(A.type===Yt&&A.format!==ci&&A.format!==gi&&e.has("OES_texture_float_linear")===!1&&((z!==xt||te!==xt&&te!==ml)&&li("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=xt,te=te!==xt&&te!==pt&&A.mipmaps.length>0?ml:xt),i.texParameteri(C,i.TEXTURE_WRAP_S,qe[A.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,qe[A.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,qe[A.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Lt[z]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Lt[te]),A.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ke[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===xt||A.minFilter!==ju&&A.minFilter!==On||A.type===Yt&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function St(C,A){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,A.addEventListener("dispose",P),I(A));let te=A.source,j=d.get(te);j===void 0&&(j={},d.set(te,j));let ae=Z(A);if(ae!==C.__cacheKey){j[ae]===void 0&&(j[ae]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),j[ae].usedTimes++;let ue=j[C.__cacheKey];ue!==void 0&&(j[C.__cacheKey].usedTimes--,ue.usedTimes===0&&B(A)),C.__cacheKey=ae,C.__webglTexture=j[ae].texture}return z}function et(C,A,z){return Math.floor(Math.floor(C/z)/A)}function Wt(C,A,z,te){let ae=C.updateRanges;if(ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,z,te,A.data);else{ae.sort((we,N)=>we.start-N.start);let ue=0;for(let we=1;we<ae.length;we++){let N=ae[ue],$=ae[we],ne=N.start+N.count,oe=et($.start,A.width,4),pe=et(N.start,A.width,4);$.start<=ne+1&&oe===pe&&et($.start+$.count-1,A.width,4)===oe?N.count=Math.max(N.count,$.start+$.count-N.start):(++ue,ae[ue]=$)}ae.length=ue+1;let K=t.getParameter(i.UNPACK_ROW_LENGTH),Q=t.getParameter(i.UNPACK_SKIP_PIXELS),le=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let we=0,N=ae.length;we<N;we++){let $=ae[we],ne=Math.floor($.start/4),oe=Math.ceil($.count/4),pe=ne%A.width,ge=Math.floor(ne/A.width),ze=oe,ie=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,ge),t.texSubImage2D(i.TEXTURE_2D,0,pe,ge,ze,ie,z,te,A.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,K),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,le)}}function Rt(C,A,z){let te=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(te=i.TEXTURE_3D);let j=St(C,A),ae=A.source;t.bindTexture(te,C.__webglTexture,i.TEXTURE0+z);let ue=n.get(ae);if(ae.version!==ue.__version||j===!0){if(t.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let ie=nt.getPrimaries(nt.workingColorSpace),$e=A.colorSpace===wn?null:nt.getPrimaries(A.colorSpace),Pe=A.colorSpace===wn||ie===$e?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let Q=v(A.image,!1,s.maxTextureSize);Q=Be(A,Q);let le=r.convert(A.format,A.colorSpace),we=r.convert(A.type),N=S(A.internalFormat,le,we,A.normalized,A.colorSpace,A.isVideoTexture);ft(te,A);let $,ne=A.mipmaps,oe=A.isVideoTexture!==!0,pe=ue.__version===void 0||j===!0,ge=ae.dataReady,ze=T(A,Q);if(A.isDepthTexture)N=x(A.format===gi,A.type),pe&&(oe?t.texStorage2D(i.TEXTURE_2D,1,N,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,N,Q.width,Q.height,0,le,we,null));else if(A.isDataTexture)if(ne.length>0){oe&&pe&&t.texStorage2D(i.TEXTURE_2D,ze,N,ne[0].width,ne[0].height);for(let ie=0,$e=ne.length;ie<$e;ie++)$=ne[ie],oe?ge&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,$.width,$.height,le,we,$.data):t.texImage2D(i.TEXTURE_2D,ie,N,$.width,$.height,0,le,we,$.data);A.generateMipmaps=!1}else oe?(pe&&t.texStorage2D(i.TEXTURE_2D,ze,N,Q.width,Q.height),ge&&Wt(A,Q,le,we)):t.texImage2D(i.TEXTURE_2D,0,N,Q.width,Q.height,0,le,we,Q.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){oe&&pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,N,ne[0].width,ne[0].height,Q.depth);for(let ie=0,$e=ne.length;ie<$e;ie++)if($=ne[ie],A.format!==It)if(le!==null)if(oe){if(ge)if(A.layerUpdates.size>0){let Pe=fh($.width,$.height,A.format,A.type);for(let ve of A.layerUpdates){let Ze=$.data.subarray(ve*Pe/$.data.BYTES_PER_ELEMENT,(ve+1)*Pe/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,ve,$.width,$.height,1,le,Ze)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,$.width,$.height,Q.depth,le,$.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,N,$.width,$.height,Q.depth,0,$.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?ge&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,$.width,$.height,Q.depth,le,we,$.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,N,$.width,$.height,Q.depth,0,le,we,$.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{oe&&pe&&t.texStorage2D(i.TEXTURE_2D,ze,N,ne[0].width,ne[0].height);for(let ie=0,$e=ne.length;ie<$e;ie++)$=ne[ie],A.format!==It?le!==null?oe?ge&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,$.width,$.height,le,$.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,N,$.width,$.height,0,$.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?ge&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,$.width,$.height,le,we,$.data):t.texImage2D(i.TEXTURE_2D,ie,N,$.width,$.height,0,le,we,$.data)}else if(A.isDataArrayTexture)if(oe){if(pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,N,Q.width,Q.height,Q.depth),ge)if(A.layerUpdates.size>0){let ie=fh(Q.width,Q.height,A.format,A.type);for(let $e of A.layerUpdates){let Pe=Q.data.subarray($e*ie/Q.data.BYTES_PER_ELEMENT,($e+1)*ie/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$e,Q.width,Q.height,1,le,we,Pe)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,le,we,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,N,Q.width,Q.height,Q.depth,0,le,we,Q.data);else if(A.isData3DTexture)oe?(pe&&t.texStorage3D(i.TEXTURE_3D,ze,N,Q.width,Q.height,Q.depth),ge&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,le,we,Q.data)):t.texImage3D(i.TEXTURE_3D,0,N,Q.width,Q.height,Q.depth,0,le,we,Q.data);else if(A.isFramebufferTexture){if(pe)if(oe)t.texStorage2D(i.TEXTURE_2D,ze,N,Q.width,Q.height);else{let ie=Q.width,$e=Q.height;for(let Pe=0;Pe<ze;Pe++)t.texImage2D(i.TEXTURE_2D,Pe,N,ie,$e,0,le,we,null),ie>>=1,$e>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ie=i.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==ie){ie.appendChild(Q),f.add(A),ie.onpaint=Ze=>{let Dt=Ze.changedElements;for(let Xn of f)Dt.includes(Xn.image)&&(Xn.needsUpdate=!0)},ie.requestPaint();return}let $e;try{$e=ie.getElementImageDefaultSize(Q)}catch(Ze){if(Ze.name!=="InvalidStateError")throw Ze;ie.requestPaint();return}let Pe=Math.ceil($e.width),ve=Math.ceil($e.height);if(Pe===0||ve===0)return;(pe||C.__width!==Pe||C.__height!==ve)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Pe,ve,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Pe,C.__height=ve),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:Pe,height:ve}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ne.length>0){if(oe&&pe){let ie=We(ne[0]);t.texStorage2D(i.TEXTURE_2D,ze,N,ie.width,ie.height)}for(let ie=0,$e=ne.length;ie<$e;ie++)$=ne[ie],oe?ge&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,le,we,$):t.texImage2D(i.TEXTURE_2D,ie,N,le,we,$);A.generateMipmaps=!1}else if(oe){if(pe){let ie=We(Q);t.texStorage2D(i.TEXTURE_2D,ze,N,ie.width,ie.height)}ge&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,le,we,Q)}else t.texImage2D(i.TEXTURE_2D,0,N,le,we,Q);b(A)&&A.mipmapsAutoUpdate===!0&&y(te),ue.__version=ae.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function Cn(C,A,z){if(A.image.length!==6)return;let te=St(C,A),j=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+z);let ae=n.get(j);if(j.version!==ae.__version||te===!0){t.activeTexture(i.TEXTURE0+z);let ue=nt.getPrimaries(nt.workingColorSpace),K=A.colorSpace===wn?null:nt.getPrimaries(A.colorSpace),Q=A.colorSpace===wn||ue===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let le=A.isCompressedTexture||A.image[0].isCompressedTexture,we=A.image[0]&&A.image[0].isDataTexture,N=[];for(let ve=0;ve<6;ve++)!le&&!we?N[ve]=v(A.image[ve],!0,s.maxCubemapSize):N[ve]=we?A.image[ve].image:A.image[ve],N[ve]=Be(A,N[ve]);let $=N[0],ne=r.convert(A.format,A.colorSpace),oe=r.convert(A.type),pe=S(A.internalFormat,ne,oe,A.normalized,A.colorSpace),ge=A.isVideoTexture!==!0,ze=ae.__version===void 0||te===!0,ie=j.dataReady,$e=T(A,$);ft(i.TEXTURE_CUBE_MAP,A);let Pe;if(A.isDepthTexture){if(pe=x(A.format===gi,A.type),ze)if(ge)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,pe,$.width,$.height);else for(let ve=0;ve<6;ve++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,pe,$.width,$.height,0,ne,oe,null)}else if(le){ge&&ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,pe,$.width,$.height);for(let ve=0;ve<6;ve++){Pe=N[ve].mipmaps;for(let Ze=0;Ze<Pe.length;Ze++){let Dt=Pe[Ze];A.format!==It?ne!==null?ge?ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ze,0,0,Dt.width,Dt.height,ne,Dt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ze,pe,Dt.width,Dt.height,0,Dt.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ge?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ze,0,0,Dt.width,Dt.height,ne,oe,Dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ze,pe,Dt.width,Dt.height,0,ne,oe,Dt.data)}}}else{if(Pe=A.mipmaps,ge&&ze){Pe.length>0&&$e++;let ve=We(N[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,pe,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(we){ge?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,N[ve].width,N[ve].height,ne,oe,N[ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,pe,N[ve].width,N[ve].height,0,ne,oe,N[ve].data);for(let Ze=0;Ze<Pe.length;Ze++){let Xn=Pe[Ze].image[ve].image;ge?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ze+1,0,0,Xn.width,Xn.height,ne,oe,Xn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ze+1,pe,Xn.width,Xn.height,0,ne,oe,Xn.data)}}else{ge?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,ne,oe,N[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,pe,ne,oe,N[ve]);for(let Ze=0;Ze<Pe.length;Ze++){let Dt=Pe[Ze];ge?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ze+1,0,0,ne,oe,Dt.image[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ze+1,pe,ne,oe,Dt.image[ve])}}}b(A)&&A.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ae.__version=j.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function Mt(C,A,z,te,j,ae){let ue=r.convert(z.format,z.colorSpace),K=r.convert(z.type),Q=S(z.internalFormat,ue,K,z.normalized,z.colorSpace),le=n.get(A),we=n.get(z);if(we.__renderTarget=A,!le.__hasExternalTextures){let N=Math.max(1,A.width>>ae),$=Math.max(1,A.height>>ae);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,ae,Q,N,$,A.depth,0,ue,K,null):t.texImage2D(j,ae,Q,N,$,0,ue,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),ce(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,j,we.__webglTexture,0,Tt(A)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,j,we.__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function qn(C,A,z){if(i.bindRenderbuffer(i.RENDERBUFFER,C),A.depthBuffer){let te=A.depthTexture,j=te&&te.isDepthTexture?te.type:null,ae=x(A.stencilBuffer,j),ue=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ce(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt(A),ae,A.width,A.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt(A),ae,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ae,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,C)}else{let te=A.textures;for(let j=0;j<te.length;j++){let ae=te[j],ue=r.convert(ae.format,ae.colorSpace),K=r.convert(ae.type),Q=S(ae.internalFormat,ue,K,ae.normalized,ae.colorSpace);ce(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt(A),Q,A.width,A.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt(A),Q,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Q,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qt(C,A,z){let te=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(A.depthTexture);j.__renderTarget=A;let ae=te?A.depthTexture.image[0]:A.depthTexture.image;(!j.__webglTexture||ae.width!==A.width||ae.height!==A.height)&&(ae.width=A.width,ae.height=A.height,A.depthTexture.needsUpdate=!0),te?_e(A.depthTexture,0):me(A.depthTexture,0);let ue=j.__webglTexture,K=Tt(A),Q=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,le=A.depthTexture.format===gi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===ci)ce(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,Q,ue,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,le,Q,ue,0);else if(A.depthTexture.format===gi)ce(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,Q,ue,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,le,Q,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function vn(C){let A=n.get(C),z=C.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==C.depthTexture){let te=C.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),te){let j=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,te.removeEventListener("dispose",j)};te.addEventListener("dispose",j),A.__depthDisposeCallback=j}A.__boundDepthTexture=te}if(C.depthTexture&&!A.__autoAllocateDepthBuffer)if(z)for(let te=0;te<6;te++)qt(A.__webglFramebuffer[te],C,te);else C.texture.mipmaps.length>0?qt(A.__webglFramebuffer[0],C,0):qt(A.__webglFramebuffer,C,0);else if(z){A.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[te]),A.__webglDepthbuffer[te]===void 0)A.__webglDepthbuffer[te]=i.createRenderbuffer(),qn(A.__webglDepthbuffer[te],C,!1);else{let j=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=A.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ae)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),qn(A.__webglDepthbuffer,C,!1);else{let j=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pn(C,A,z){let te=n.get(C);A!==void 0&&Mt(te.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&vn(C)}function In(C){let A=C.texture,z=n.get(C),te=n.get(A);C.addEventListener("dispose",U),I(C);let j=C.textures,ae=C.isWebGLCubeRenderTarget===!0,ue=j.length>1;if(ue||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=A.version,o.memory.textures++),ae){z.__webglFramebuffer=[];for(let K=0;K<6;K++)if(A.mipmaps.length>0){z.__webglFramebuffer[K]=[];for(let Q=0;Q<A.mipmaps.length;Q++)z.__webglFramebuffer[K][Q]=i.createFramebuffer()}else z.__webglFramebuffer[K]=i.createFramebuffer()}else{if(A.mipmaps.length>0){z.__webglFramebuffer=[];for(let K=0;K<A.mipmaps.length;K++)z.__webglFramebuffer[K]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(ue)for(let K=0,Q=j.length;K<Q;K++){let le=n.get(j[K]);le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&ce(C)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let K=0;K<j.length;K++){let Q=j[K];z.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[K]);let le=r.convert(Q.format,Q.colorSpace),we=r.convert(Q.type),N=S(Q.internalFormat,le,we,Q.normalized,Q.colorSpace,C.isXRRenderTarget===!0),$=Tt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,N,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,z.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),qn(z.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),ft(i.TEXTURE_CUBE_MAP,A);for(let K=0;K<6;K++)if(A.mipmaps.length>0)for(let Q=0;Q<A.mipmaps.length;Q++)Mt(z.__webglFramebuffer[K][Q],C,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Q);else Mt(z.__webglFramebuffer[K],C,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);b(A)?y(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let K=0,Q=j.length;K<Q;K++){let le=j[K],we=n.get(le),N=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(N=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(N,we.__webglTexture),ft(N,le),Mt(z.__webglFramebuffer,C,le,i.COLOR_ATTACHMENT0+K,N,0),b(le)&&y(N)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(K=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,te.__webglTexture),ft(K,A),A.mipmaps.length>0)for(let Q=0;Q<A.mipmaps.length;Q++)Mt(z.__webglFramebuffer[Q],C,A,i.COLOR_ATTACHMENT0,K,Q);else Mt(z.__webglFramebuffer,C,A,i.COLOR_ATTACHMENT0,K,0);b(A)?y(K):A.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&vn(C)}function O(C){let A=C.textures;for(let z=0,te=A.length;z<te;z++){let j=A[z];if(b(j)&&j.mipmapsAutoUpdate===!0){let ae=w(C),ue=n.get(j).__webglTexture;t.bindTexture(ae,ue),y(ae),t.unbindTexture()}}}let Ln=[];function wt(C){if(C.samples>0){if(ce(C)===!1){let A=C.textures,z=C.width,te=C.height,j=i.COLOR_BUFFER_BIT,ae=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=n.get(C),K=A.length>1;if(K)for(let le=0;le<A.length;le++)t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let le=0;le<A.length;le++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ue.__webglColorRenderbuffer[le]);let we=n.get(A[le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,we,0)}i.blitFramebuffer(0,0,z,te,0,0,z,te,j,i.NEAREST),l===!0&&(Ln.length=0,Ln.push(i.COLOR_ATTACHMENT0+le),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ln.push(ae),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ln))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let le=0;le<A.length;le++){t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,ue.__webglColorRenderbuffer[le]);let we=n.get(A[le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,we,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let A=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Tt(C){return Math.min(s.maxSamples,C.samples)}function ce(C){let A=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ot(C){let A=o.render.frame;u.get(C)!==A&&(u.set(C,A),C.update())}function Be(C,A){let z=C.colorSpace,te=C.format,j=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==Yr&&z!==wn&&(nt.getTransfer(z)===dt?(te!==It||j!==dn)&&Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ve("WebGLTextures: Unsupported texture color space:",z)),A}function We(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Ye,this.resetTextureUnits=ee,this.getTextureUnits=fe,this.setTextureUnits=be,this.setTexture2D=me,this.setTexture2DArray=Se,this.setTexture3D=Ne,this.setTextureCube=_e,this.rebindTextures=Pn,this.setupRenderTarget=In,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=vn,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=ce,this.dispose=G}function s1(i,e){function t(n,s=wn){let r,o=nt.getTransfer(s);if(n===dn)return i.UNSIGNED_BYTE;if(n===vl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ih)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===eh)return i.BYTE;if(n===th)return i.SHORT;if(n===br)return i.UNSIGNED_SHORT;if(n===gl)return i.INT;if(n===Mn)return i.UNSIGNED_INT;if(n===Yt)return i.FLOAT;if(n===$t)return i.HALF_FLOAT;if(n===sh)return i.ALPHA;if(n===rh)return i.RGB;if(n===It)return i.RGBA;if(n===ci)return i.DEPTH_COMPONENT;if(n===gi)return i.DEPTH_STENCIL;if(n===Sr)return i.RED;if(n===_l)return i.RED_INTEGER;if(n===cs)return i.RG;if(n===yl)return i.RG_INTEGER;if(n===bl)return i.RGBA_INTEGER;if(n===fo||n===po||n===mo||n===go)if(o===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Sl||n===Ml||n===wl||n===Tl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Sl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Al||n===El||n===Rl||n===Cl||n===Pl||n===vo||n===Il)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Al||n===El)return o===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Rl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Cl)return r.COMPRESSED_R11_EAC;if(n===Pl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===vo)return r.COMPRESSED_RG11_EAC;if(n===Il)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===kl||n===Bl||n===zl||n===Vl||n===Gl||n===Hl||n===Wl||n===ql)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ll)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Dl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ul)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ol)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===kl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ql)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xl||n===Yl||n===$l)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Xl)return o===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zl||n===Jl||n===xo||n===Kl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Zl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var r1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new io(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new lt({vertexShader:r1,fragmentShader:o1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new zi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wh=class extends ui{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,p=null,d=null,m=null,_=typeof XRWebGLBinding<"u",g=new Mh,h={},v=t.getContextAttributes(),b=null,y=null,w=[],S=[],x=new Ce,T=null,I=null,R=new cn;R.viewport=new Le;let P=new cn;P.viewport=new Le;let U=[R,P],D=new pl,k=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let me=w[Z];return me===void 0&&(me=new mr,w[Z]=me),me.getTargetRaySpace()},this.getControllerGrip=function(Z){let me=w[Z];return me===void 0&&(me=new mr,w[Z]=me),me.getGripSpace()},this.getHand=function(Z){let me=w[Z];return me===void 0&&(me=new mr,w[Z]=me),me.getHandSpace()};function W(Z){let me=S.indexOf(Z.inputSource);if(me===-1)return;let Se=w[me];Se!==void 0&&(Se.update(Z.inputSource,Z.frame,c||o),Se.dispatchEvent({type:Z.type,data:Z.inputSource}))}function B(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",X);for(let Z=0;Z<w.length;Z++){let me=S[Z];me!==null&&(S[Z]=null,w[Z].disconnect(me))}k=null,G=null,g.reset();for(let Z in h)delete h[Z];if(e.setRenderTarget(b),d=null,p=null,f=null,s=null,y=null,Ye.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(x.width,x.height,!1),I!==null){let Z=I.camera;Z.fov=I.fov,Z.zoom=I.zoom,Z.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",B),s.addEventListener("inputsourceschange",X),v.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Ne=null,_e=null;v.depth&&(_e=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=v.stencil?gi:ci,Ne=v.stencil?Bs:Mn);let qe={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(qe),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),y=new Ft(p.textureWidth,p.textureHeight,{format:It,type:dn,depthTexture:new yn(p.textureWidth,p.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let Se={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Ft(d.framebufferWidth,d.framebufferHeight,{format:It,type:dn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ye.setContext(s),Ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(Z){for(let me=0;me<Z.removed.length;me++){let Se=Z.removed[me],Ne=S.indexOf(Se);Ne>=0&&(S[Ne]=null,w[Ne].disconnect(Se))}for(let me=0;me<Z.added.length;me++){let Se=Z.added[me],Ne=S.indexOf(Se);if(Ne===-1){for(let qe=0;qe<w.length;qe++)if(qe>=S.length){S.push(Se),Ne=qe;break}else if(S[qe]===null){S[qe]=Se,Ne=qe;break}if(Ne===-1)break}let _e=w[Ne];_e&&_e.connect(Se)}}function Y(Z,me){me===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(me.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let me=Z.near,Se=Z.far;g.texture!==null&&(g.depthNear>0&&(me=g.depthNear),g.depthFar>0&&(Se=g.depthFar)),D.near=P.near=R.near=me,D.far=P.far=R.far=Se,(k!==D.near||G!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),k=D.near,G=D.far),D.layers.mask=Z.layers.mask|6,R.layers.mask=D.layers.mask&-5,P.layers.mask=D.layers.mask&-3;let Ne=Z.parent,_e=D.cameras;Y(D,Ne);for(let qe=0;qe<_e.length;qe++)Y(_e[qe],Ne);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&Z.isPerspectiveCamera&&(I={camera:Z,fov:Z.fov,zoom:Z.zoom}),ee(Z,D,Ne)};function ee(Z,me,Se){Se===null?Z.matrix.copy(me.matrixWorld):(Z.matrix.copy(Se.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(me.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(me.projectionMatrix),Z.projectionMatrixInverse.copy(me.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=qa*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(Z){l=Z,p!==null&&(p.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(Z){return h[Z]};let fe=null;function be(Z,me){if(u=me.getViewerPose(c||o),m=me,u!==null){let Se=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Ne=!1;Se.length!==D.cameras.length&&(D.cameras.length=0,Ne=!0);for(let ke=0;ke<Se.length;ke++){let ft=Se[ke],St=null;if(d!==null)St=d.getViewport(ft);else{let Wt=f.getViewSubImage(p,ft);St=Wt.viewport,ke===0&&(e.setRenderTargetTextures(y,Wt.colorTexture,Wt.depthStencilTexture),e.setRenderTarget(y))}let et=U[ke];et===void 0&&(et=new cn,et.layers.enable(ke),et.viewport=new Le,U[ke]=et),et.matrix.fromArray(ft.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(ft.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(St.x,St.y,St.width,St.height),ke===0&&(D.matrix.copy(et.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ne===!0&&D.cameras.push(et)}let _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let ke=f.getDepthInformation(Se[0]);ke&&ke.isValid&&ke.texture&&g.init(ke,s.renderState)}if(_e&&_e.includes("camera-access")&&_){e.state.unbindTexture(),f=n.getBinding();for(let ke=0;ke<Se.length;ke++){let ft=Se[ke].camera;if(ft){let St=h[ft];St||(St=new io,h[ft]=St);let et=f.getCameraImage(ft);St.sourceTexture=et}}}}for(let Se=0;Se<w.length;Se++){let Ne=S[Se],_e=w[Se];Ne!==null&&_e!==void 0&&_e.update(Ne,me,c||o)}fe&&fe(Z,me),me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:me}),m=null}let Ye=new vp;Ye.setAnimationLoop(be),this.setAnimationLoop=function(Z){fe=Z},this.dispose=function(){}}},a1=new Ee,Ep=new Ie;Ep.set(-1,0,0,0,1,0,0,0,1);function l1(i,e){function t(g,h){g.matrixAutoUpdate===!0&&g.updateMatrix(),h.value.copy(g.matrix)}function n(g,h){h.color.getRGB(g.fogColor.value,uh(i)),h.isFog?(g.fogNear.value=h.near,g.fogFar.value=h.far):h.isFogExp2&&(g.fogDensity.value=h.density)}function s(g,h,v,b,y){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(g,h):h.isMeshLambertMaterial?(r(g,h),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(g,h),f(g,h)):h.isMeshPhongMaterial?(r(g,h),u(g,h),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(g,h),p(g,h),h.isMeshPhysicalMaterial&&d(g,h,y)):h.isMeshMatcapMaterial?(r(g,h),m(g,h)):h.isMeshDepthMaterial?r(g,h):h.isMeshDistanceMaterial?(r(g,h),_(g,h)):h.isMeshNormalMaterial?r(g,h):h.isLineBasicMaterial?(o(g,h),h.isLineDashedMaterial&&a(g,h)):h.isPointsMaterial?l(g,h,v,b):h.isSpriteMaterial?c(g,h):h.isShadowMaterial?(g.color.value.copy(h.color),g.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(g,h){g.opacity.value=h.opacity,h.color&&g.diffuse.value.copy(h.color),h.emissive&&g.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(g.map.value=h.map,t(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.bumpMap&&(g.bumpMap.value=h.bumpMap,t(h.bumpMap,g.bumpMapTransform),g.bumpScale.value=h.bumpScale,h.side===hn&&(g.bumpScale.value*=-1)),h.normalMap&&(g.normalMap.value=h.normalMap,t(h.normalMap,g.normalMapTransform),g.normalScale.value.copy(h.normalScale),h.side===hn&&g.normalScale.value.negate()),h.displacementMap&&(g.displacementMap.value=h.displacementMap,t(h.displacementMap,g.displacementMapTransform),g.displacementScale.value=h.displacementScale,g.displacementBias.value=h.displacementBias),h.emissiveMap&&(g.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,g.emissiveMapTransform)),h.specularMap&&(g.specularMap.value=h.specularMap,t(h.specularMap,g.specularMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest);let v=e.get(h),b=v.envMap,y=v.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(a1.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Ep),g.reflectivity.value=h.reflectivity,g.ior.value=h.ior,g.refractionRatio.value=h.refractionRatio),h.lightMap&&(g.lightMap.value=h.lightMap,g.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,g.lightMapTransform)),h.aoMap&&(g.aoMap.value=h.aoMap,g.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,g.aoMapTransform))}function o(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,h.map&&(g.map.value=h.map,t(h.map,g.mapTransform))}function a(g,h){g.dashSize.value=h.dashSize,g.totalSize.value=h.dashSize+h.gapSize,g.scale.value=h.scale}function l(g,h,v,b){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.size.value=h.size*v,g.scale.value=b*.5,h.map&&(g.map.value=h.map,t(h.map,g.uvTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function c(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.rotation.value=h.rotation,h.map&&(g.map.value=h.map,t(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function u(g,h){g.specular.value.copy(h.specular),g.shininess.value=Math.max(h.shininess,1e-4)}function f(g,h){h.gradientMap&&(g.gradientMap.value=h.gradientMap)}function p(g,h){g.metalness.value=h.metalness,h.metalnessMap&&(g.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,g.metalnessMapTransform)),g.roughness.value=h.roughness,h.roughnessMap&&(g.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,g.roughnessMapTransform)),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)}function d(g,h,v){g.ior.value=h.ior,h.diffuseRoughness>0&&(g.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),h.sheen>0&&(g.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),g.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(g.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,g.sheenColorMapTransform)),h.sheenRoughnessMap&&(g.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,g.sheenRoughnessMapTransform))),h.clearcoat>0&&(g.clearcoat.value=h.clearcoat,g.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(g.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,g.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(g.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===hn&&g.clearcoatNormalScale.value.negate())),h.dispersion>0&&(g.dispersion.value=h.dispersion),h.retroreflectivity>0&&(g.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(g.iridescence.value=h.iridescence,g.iridescenceIOR.value=h.iridescenceIOR,g.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(g.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,g.iridescenceMapTransform)),h.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),h.transmission>0&&(g.transmission.value=h.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),h.transmissionMap&&(g.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,g.transmissionMapTransform)),g.thickness.value=h.thickness,h.thicknessMap&&(g.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=h.attenuationDistance,g.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(g.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(g.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=h.specularIntensity,g.specularColor.value.copy(h.specularColor),h.specularColorMap&&(g.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,g.specularColorMapTransform)),h.specularIntensityMap&&(g.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,h){h.matcap&&(g.matcap.value=h.matcap)}function _(g,h){let v=e.get(h).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function c1(i,e,t,n){let s={},r={};function o(v,b){let y=b.program;n.uniformBlockBinding(v,y,s[v.id])}function a(v,b){let y=s[v.id];y===void 0&&(m(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",g));let w=b.program;n.updateUBOMapping(v,w);let S=e.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let b=i.createBuffer(),y=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,y,w),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(v){let b=s[v.id],y=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let S=0,x=y.length;S<x;S++){let T=y[S];if(Array.isArray(T))for(let I=0,R=T.length;I<R;I++)u(T[I],S,I,w);else u(T,S,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,b,y,w){if(p(v,b,y,w)===!0){let S=v.__offset,x=v.value;if(Array.isArray(x)){let T=0;for(let I=0;I<x.length;I++){let R=x[I],P=_(R,!0);f(R,v.__data,T),T+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function f(v,b,y){typeof v=="number"||typeof v=="boolean"?b[y]=v:v.isMatrix3?(b[y]=v.elements[0],b[y+1]=v.elements[1],b[y+2]=v.elements[2],b[y+3]=0,b[y+4]=v.elements[3],b[y+5]=v.elements[4],b[y+6]=v.elements[5],b[y+7]=0,b[y+8]=v.elements[6],b[y+9]=v.elements[7],b[y+10]=v.elements[8],b[y+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-y),y):v.toArray(b,y)}function p(v,b,y,w){let S=v.value,x=b+"_"+y;if(Array.isArray(S)){w[x]===void 0&&(w[x]=[]);let T=w[x],I=!1;for(let R=0;R<S.length;R++)d(S[R],T,R)===!0&&(I=!0);return I}return d(S,w,x)}function d(v,b,y){if(b[y]===void 0)return typeof v=="number"||typeof v=="boolean"?b[y]=v:ArrayBuffer.isView(v)?b[y]=v.slice():b[y]=v.clone(),!0;{let w=b[y];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return b[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function m(v){let b=v.uniforms,y=0,w=16;for(let x=0,T=b.length;x<T;x++){let I=Array.isArray(b[x])?b[x]:[b[x]];for(let R=0,P=I.length;R<P;R++){let U=I[R],D=Array.isArray(U.value)?U.value:[U.value],k=Array.isArray(b[x])||Array.isArray(U.value),G=y;for(let B=0,X=D.length;B<X;B++){let Y=D[B],ee=_(Y,k),fe=y%w,be=fe%ee.boundary,Ye=fe+be;y+=be,Ye!==0&&w-Ye<ee.storage&&(y+=w-Ye),B===0&&(G=y),y+=ee.storage}let W=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new W((y-G)/Float32Array.BYTES_PER_ELEMENT),U.__offset=G}}let S=y%w;return S>0&&(y+=w-S),v.__size=y,v.__cache={},this}function _(v,b){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Oe("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(v){let b=v.target;b.removeEventListener("dispose",g),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function h(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:h}}var u1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vi=null;function h1(){return vi===null&&(vi=new ki(u1,16,16,cs,$t),vi.name="DFG_LUT",vi.minFilter=pt,vi.magFilter=pt,vi.wrapS=un,vi.wrapT=un,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}var sc=class{constructor(e={}){let{canvas:t=Gf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:d=dn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let _=d,g=new Set([bl,yl,_l]),h=new Set([dn,Mn,br,Bs,vl,xl]),v=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,S=null,x=[],T=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,U=null,D=null,k=null,G=null;this._outputColorSpace=Ut;let W=0,B=0,X=null,Y=-1,ee=null,fe=new Le,be=new Le,Ye=null,Z=new He(0),me=0,Se=t.width,Ne=t.height,_e=1,qe=null,Lt=null,ke=new Le(0,0,Se,Ne),ft=new Le(0,0,Se,Ne),St=!1,et=new Us,Wt=new Za,Rt=!1,Cn=!1,Mt=new Ee,qn=new M,qt=new Le,vn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pn=!1;function In(){return X===null?_e:1}let O=n;function Ln(E,F){return t.getContext(E,F)}let wt,Tt,ce,Ot,Be,We,C,A,z,te,j,ae,ue,K,Q,le,we,N,$,ne,oe,pe,ge;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",$e,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",ve,!1),O===null){let F="webgl2";if(O=Ln(F,E),O===null)throw Ln(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ze()}catch(E){throw t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Ve("WebGLRenderer: "+E.message),E}function ze(){wt=new S_(O),wt.init(),oe=new s1(O,wt),Tt=new h_(O,wt,e,oe),ce=new n1(O,wt),Tt.reversedDepthBuffer&&p&&ce.buffers.depth.setReversed(!0),D=O.createFramebuffer(),k=O.createFramebuffer(),G=O.createFramebuffer(),Ot=new T_(O),Be=new Gy,We=new i1(O,wt,ce,Be,Tt,oe,Ot),C=new b_(R),A=new wg(O),pe=new c_(O,A),z=new M_(O,A,Ot,pe),te=new E_(O,z,A,pe,Ot),N=new A_(O,Tt,We),Q=new d_(Be),j=new Vy(R,C,wt,Tt,pe,Q),ae=new l1(R,Be),ue=new Wy,K=new Jy(wt),we=new l_(R,C,ce,te,m,l),le=new t1(R,te,Tt),ge=new c1(O,Ot,Tt,ce),$=new u_(O,wt,Ot),ne=new w_(O,wt,Ot),Ot.programs=j.programs,R.capabilities=Tt,R.extensions=wt,R.properties=Be,R.renderLists=ue,R.shadowMap=le,R.state=ce,R.info=Ot}_!==dn&&(I=new C_(_,t.width,t.height,a,s,r));let ie=new wh(R,O);this.xr=ie,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let E=wt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=wt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(E){E===void 0||E===_e||(_e=E,this.setSize(Se,Ne,!1))},this.getSize=function(E){return E.set(Se,Ne)},this.setSize=function(E,F,q=!0){if(ie.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=E,Ne=F,t.width=Math.floor(E*_e),t.height=Math.floor(F*_e),q===!0&&(t.style.width=E+"px",t.style.height=F+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(Se*_e,Ne*_e).floor()},this.setDrawingBufferSize=function(E,F,q){Se=E,Ne=F,_e=q,t.width=Math.floor(E*q),t.height=Math.floor(F*q),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,E,F)},this.setEffects=function(E){if(_===dn){Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let F=0;F<E.length;F++)if(E[F].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(fe)},this.getViewport=function(E){return E.copy(ke)},this.setViewport=function(E,F,q,V){E.isVector4?ke.set(E.x,E.y,E.z,E.w):ke.set(E,F,q,V),ce.viewport(fe.copy(ke).multiplyScalar(In()).round())},this.getScissor=function(E){return E.copy(ft)},this.setScissor=function(E,F,q,V){E.isVector4?ft.set(E.x,E.y,E.z,E.w):ft.set(E,F,q,V),ce.scissor(be.copy(ft).multiplyScalar(In()).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(E){ce.setScissorTest(St=E)},this.setOpaqueSort=function(E){qe=E},this.setTransparentSort=function(E){Lt=E},this.getClearColor=function(E){return E.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,q=!0){let V=0;if(E){let H=!1;if(X!==null){let he=X.texture.format;H=g.has(he)}if(H){let he=X.texture.type,Te=h.has(he),de=we.getClearColor(),ye=we.getClearAlpha(),Ue=de.r,Ge=de.g,tt=de.b;Te?(v[0]=Ue,v[1]=Ge,v[2]=tt,v[3]=ye,O.clearBufferuiv(O.COLOR,0,v)):(b[0]=Ue,b[1]=Ge,b[2]=tt,b[3]=ye,O.clearBufferiv(O.COLOR,0,b))}else V|=O.COLOR_BUFFER_BIT}F&&(V|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),U=E},this.dispose=function(){t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),I!==null&&I.dispose(),we.dispose(),ue.dispose(),K.dispose(),We.dispose(),Be.dispose(),C.dispose(),te.dispose(),z.dispose(),pe.dispose(),ge.dispose(),j.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",ld),ie.removeEventListener("sessionend",cd),ys.stop()};function $e(E){E.preventDefault(),lh("WebGLRenderer: Context Lost."),P=!0}function Pe(){lh("WebGLRenderer: Context Restored."),P=!1;let E=Ot.autoReset,F=le.enabled,q=le.autoUpdate,V=le.needsUpdate,H=le.type;ze(),Ot.autoReset=E,le.enabled=F,le.autoUpdate=q,le.needsUpdate=V,le.type=H}function ve(E){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ze(E){let F=E.target;F.removeEventListener("dispose",Ze),Dt(F)}function Dt(E){Xn(E),Be.remove(E)}function Xn(E){let F=Be.get(E).programs;F!==void 0&&(F.forEach(function(q){j.releaseProgram(q)}),(E.isShaderMaterial||E.isNodeMaterial)&&j.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,q,V,H,he){F===null&&(F=vn);let Te=H.isMesh&&H.matrixWorld.determinantAffine()<0,de=y0(E,F,q,V,H);ce.setMaterial(V,Te);let ye=q.index,Ue=1;if(V.wireframe===!0){if(ye=z.getWireframeAttribute(q),ye===void 0)return;Ue=2}let Ge=q.drawRange,tt=q.attributes.position,Re=Ge.start*Ue,Ke=(Ge.start+Ge.count)*Ue;he!==null&&(Re=Math.max(Re,he.start*Ue),Ke=Math.min(Ke,(he.start+he.count)*Ue)),ye!==null?(Re=Math.max(Re,0),Ke=Math.min(Ke,ye.count)):tt!=null&&(Re=Math.max(Re,0),Ke=Math.min(Ke,tt.count));let Ct=Ke-Re;if(Ct<0||Ct===1/0)return;pe.setup(H,V,de,q,ye);let vt,gt=$;if(ye!==null&&(vt=A.get(ye),gt=ne,gt.setIndex(vt)),H.isMesh)V.wireframe===!0?(ce.setLineWidth(V.wireframeLinewidth*In()),gt.setMode(O.LINES)):gt.setMode(O.TRIANGLES);else if(H.isLine){let en=V.linewidth;en===void 0&&(en=1),ce.setLineWidth(en*In()),H.isLineSegments?gt.setMode(O.LINES):H.isLineLoop?gt.setMode(O.LINE_LOOP):gt.setMode(O.LINE_STRIP)}else H.isPoints?gt.setMode(O.POINTS):H.isSprite&&gt.setMode(O.TRIANGLES);if(H.isBatchedMesh)if(wt.get("WEBGL_multi_draw"))gt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let en=H._multiDrawStarts,Ae=H._multiDrawCounts,an=H._multiDrawCount,ct=ye?A.get(ye).bytesPerElement:1,bs=Be.get(V).currentProgram.getUniforms();for(let tn=0;tn<an;tn++)bs.setValue(O,"_gl_DrawID",tn),gt.render(en[tn]/ct,Ae[tn])}else if(H.isInstancedMesh)gt.renderInstances(Re,Ct,H.count);else if(q.isInstancedBufferGeometry){let en=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ae=Math.min(q.instanceCount,en);gt.renderInstances(Re,Ct,Ae)}else gt.render(Re,Ct)};function ad(E,F,q,V){U!==null&&E.isNodeMaterial&&U.setObject(V,E),Rt===!0&&Q.setState(E,q,!1),E.transparent===!0&&E.side===zt&&E.forceSinglePass===!1?(E.side=hn,E.needsUpdate=!0,Or(E,F,V),E.side=pi,E.needsUpdate=!0,Or(E,F,V),E.side=zt):Or(E,F,V)}this.compile=function(E,F,q=null){q===null&&(q=E),U!==null&&U.renderStart(E,F,q),S=K.get(q),S.init(F),T.push(S),q.traverseVisible(function(H){H.isLight&&H.layers.test(F.layers)&&(S.pushLight(H),H.castShadow&&S.pushShadow(H))}),E!==q&&E.traverseVisible(function(H){H.isLight&&H.layers.test(F.layers)&&(S.pushLight(H),H.castShadow&&S.pushShadow(H))}),S.setupLights(),U!==null&&U.updateLights(S.state.lightsArray),Cn=this.localClippingEnabled,Rt=Q.init(this.clippingPlanes,Cn),Rt===!0&&Q.setGlobalState(this.clippingPlanes,F),U!==null&&le.render(S.state.shadowsArray,q,F);let V=new Set;return E.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let he=H.material;if(he)if(Array.isArray(he))for(let Te=0;Te<he.length;Te++){let de=he[Te];ad(de,q,F,H),V.add(de)}else ad(he,q,F,H),V.add(he)}),S=T.pop(),U!==null&&U.renderEnd(),V},this.compileAsync=function(E,F,q=null){let V=this.compile(E,F,q);return new Promise(H=>{function he(){if(V.forEach(function(Te){let ye=Be.get(Te).currentProgram;(ye===void 0||ye.isReady())&&V.delete(Te)}),V.size===0){H(E);return}setTimeout(he,10)}wt.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let jc=null;function x0(E){jc&&jc(E)}function ld(){ys.stop()}function cd(){ys.start()}let ys=new vp;ys.setAnimationLoop(x0),typeof self<"u"&&ys.setContext(self),this.setAnimationLoop=function(E){jc=E,ie.setAnimationLoop(E),E===null?ys.stop():ys.start()},ie.addEventListener("sessionstart",ld),ie.addEventListener("sessionend",cd),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;U!==null&&U.renderStart(E,F);let q=ie.enabled===!0&&ie.isPresenting===!0,V=I!==null&&(X===null||q)&&I.begin(R,X);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(F),F=ie.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,F,X),S=K.get(E,T.length),S.init(F),S.state.textureUnits=We.getTextureUnits(),T.push(S),Mt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Wt.setFromArrayCamera(F):et.setFromProjectionMatrix(Mt,Nn,F.reversedDepth),Cn=this.localClippingEnabled,Rt=Q.init(this.clippingPlanes,Cn),w=ue.get(E,x.length),w.init(),x.push(w),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let Te=R.xr.getDepthSensingMesh();Te!==null&&eu(Te,F,-1/0,R.sortObjects)}eu(E,F,0,R.sortObjects),w.finish(),U!==null&&U.updateLights(S.state.lightsArray),R.sortObjects===!0&&w.sort(qe,Lt),Pn=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,Pn&&we.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),Rt===!0&&Q.beginShadows();let H=S.state.shadowsArray;if(le.render(H,E,F),Rt===!0&&Q.endShadows(),(V&&I.hasRenderPass())===!1){let Te=w.opaque,de=w.transmissive;if(S.setupLights(),F.isArrayCamera){let ye=F.cameras;if(de.length>0)for(let Ue=0,Ge=ye.length;Ue<Ge;Ue++){let tt=ye[Ue];hd(Te,de,E,tt)}Pn&&we.render(E);for(let Ue=0,Ge=ye.length;Ue<Ge;Ue++){let tt=ye[Ue];ud(w,E,tt,tt.viewport)}}else de.length>0&&hd(Te,de,E,F),Pn&&we.render(E),ud(w,E,F)}X!==null&&B===0&&(We.updateMultisampleRenderTarget(X),We.updateRenderTargetMipmap(X)),V&&I.end(R),E.isScene===!0&&E.onAfterRender(R,E,F),pe.resetDefaultState(),Y=-1,ee=null,T.pop(),T.length>0?(S=T[T.length-1],We.setTextureUnits(S.state.textureUnits),Rt===!0&&Q.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,U!==null&&U.renderEnd()};function eu(E,F,q,V){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){let Te=F.isArrayCamera?Wt:et;if(!E.frustumCulled||E.intersectsFrustum(Te)){V&&qt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Mt);let de=te.update(E),ye=E.material;ye.visible&&w.push(E,de,ye,q,qt.z,null,F)}}else if(E.isMesh||E.isLine||E.isPoints){let Te=F.isArrayCamera?Wt:et;if(!E.frustumCulled||E.intersectsFrustum(Te)){let de=te.update(E),ye=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),qt.copy(E.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),qt.copy(de.boundingSphere.center)),qt.applyMatrix4(E.matrixWorld).applyMatrix4(Mt)),Array.isArray(ye)){let Ue=de.groups;for(let Ge=0,tt=Ue.length;Ge<tt;Ge++){let Re=Ue[Ge],Ke=ye[Re.materialIndex];Ke&&Ke.visible&&w.push(E,de,Ke,q,qt.z,Re,F)}}else ye.visible&&w.push(E,de,ye,q,qt.z,null,F)}}}let he=E.children;for(let Te=0,de=he.length;Te<de;Te++)eu(he[Te],F,q,V)}function ud(E,F,q,V){let{opaque:H,transmissive:he,transparent:Te}=E;S.setupLightsView(q),Rt===!0&&Q.setGlobalState(R.clippingPlanes,q),V&&ce.viewport(fe.copy(V)),H.length>0&&$o(H,F,q),he.length>0&&$o(he,F,q),Te.length>0&&$o(Te,F,q),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function hd(E,F,q,V){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[V.id]===void 0){let Re=wt.has("EXT_color_buffer_half_float")||wt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[V.id]=new Ft(1,1,{generateMipmaps:!0,type:Re?$t:dn,minFilter:On,samples:Math.max(4,Tt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nt.workingColorSpace})}let he=S.state.transmissionRenderTarget[V.id],Te=V.viewport||fe;he.setSize(Te.z*R.transmissionResolutionScale,Te.w*R.transmissionResolutionScale);let de=R.getRenderTarget(),ye=R.getActiveCubeFace(),Ue=R.getActiveMipmapLevel();R.setRenderTarget(he),R.getClearColor(Z),me=R.getClearAlpha(),me<1&&R.setClearColor(16777215,.5),R.clear(),Pn&&we.render(q);let Ge=R.toneMapping;R.toneMapping=Fn;let tt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),S.setupLightsView(V),Rt===!0&&Q.setGlobalState(R.clippingPlanes,V),$o(E,q,V),We.updateMultisampleRenderTarget(he),We.updateRenderTargetMipmap(he),wt.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let Ke=0,Ct=F.length;Ke<Ct;Ke++){let vt=F[Ke],{object:gt,geometry:en,material:Ae,group:an}=vt;if(Ae.side===zt&&gt.layers.test(V.layers)){let ct=Ae.side;Ae.side=hn,Ae.needsUpdate=!0,dd(gt,q,V,en,Ae,an),Ae.side=ct,Ae.needsUpdate=!0,Re=!0}}Re===!0&&(We.updateMultisampleRenderTarget(he),We.updateRenderTargetMipmap(he))}R.setRenderTarget(de,ye,Ue),R.setClearColor(Z,me),tt!==void 0&&(V.viewport=tt),R.toneMapping=Ge}function $o(E,F,q){let V=F.isScene===!0?F.overrideMaterial:null;for(let H=0,he=E.length;H<he;H++){let Te=E[H],{object:de,geometry:ye,group:Ue}=Te,Ge=Te.material;Ge.allowOverride===!0&&V!==null&&(Ge=V),de.layers.test(q.layers)&&dd(de,F,q,ye,Ge,Ue)}}function dd(E,F,q,V,H,he){U!==null&&H.isNodeMaterial&&U.setObject(E,H),E.onBeforeRender(R,F,q,V,H,he),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),H.onBeforeRender(R,F,q,V,E,he),H.transparent===!0&&H.side===zt&&H.forceSinglePass===!1?(H.side=hn,H.needsUpdate=!0,R.renderBufferDirect(q,F,V,H,E,he),H.side=pi,H.needsUpdate=!0,R.renderBufferDirect(q,F,V,H,E,he),H.side=zt):R.renderBufferDirect(q,F,V,H,E,he),E.onAfterRender(R,F,q,V,H,he)}function fd(E){let F=0;for(let q of E)q.texture!==null&&F++;return F}function Or(E,F,q){F.isScene!==!0&&(F=vn);let V=Be.get(E),H=S.state.lights,he=S.state.shadowsArray,Te=H.state.version,de=j.getParameters(E,H.state,he,F,q,S.state.lightProbeGridArray),ye=j.getProgramCacheKey(de),Ue=V.programs;V.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?F.environment:null,V.fog=F.fog;let Ge=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;V.envMap=C.get(E.envMap||V.environment,Ge),V.envMapRotation=V.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Ue===void 0&&(E.addEventListener("dispose",Ze),Ue=new Map,V.programs=Ue,V.programVariants=new Map);let tt=Ue.get(ye);if(tt!==void 0){if(V.currentProgram===tt&&V.lightsStateVersion===Te)return md(E,de),tt}else de.uniforms=j.getUniforms(E),U!==null&&E.isNodeMaterial&&U.build(E,q,de),E.onBeforeCompile(de,R),tt=j.acquireProgram(de,ye),Ue.set(ye,tt),V.uniforms=de.uniforms;let Re=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Re.clippingPlanes=Q.uniform),md(E,de),V.needsLights=S0(E),V.lightsStateVersion=Te,V.needsLights&&(Re.ambientLightColor.value=H.state.ambient,Re.sunLights.value=H.state.sun,Re.sunLightShadows.value=H.state.sunShadow,Re.directionalLights.value=H.state.directional,Re.directionalLightShadows.value=H.state.directionalShadow,Re.spotLights.value=H.state.spot,Re.spotLightShadows.value=H.state.spotShadow,Re.rectAreaLights.value=H.state.rectArea,Re.ltc_1.value=H.state.rectAreaLTC1,Re.ltc_2.value=H.state.rectAreaLTC2,Re.pointLights.value=H.state.point,Re.pointLightShadows.value=H.state.pointShadow,Re.hemisphereLights.value=H.state.hemi,Re.sunShadowMatrix.value=H.state.sunShadowMatrix,Re.sunShadowCascade.value=H.state.sunShadowCascade,Re.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Re.spotLightMatrix.value=H.state.spotLightMatrix,Re.spotLightMap.value=H.state.spotLightMap,Re.pointShadowMatrix.value=H.state.pointShadowMatrix),V.numLightProbeGrids=fd(S.state.lightProbeGridArray),V.currentProgram=tt,V.uniformsList=null,tt}function _0(E,F,q,V,H){let he=Be.get(E),Te=he.currentProgram.id+","+V+","+H,de=he.programVariants.get(Te);return de===void 0?(de=Or(E,F,q),he.programVariants.set(Te,de)):(he.currentProgram=de,he.uniformsList=null,he.outputColorSpace=V,he.toneMapping=H),de}function pd(E){if(E.uniformsList===null){let F=E.currentProgram.getUniforms();E.uniformsList=Mr.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function md(E,F){let q=Be.get(E);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function y0(E,F,q,V,H){F.isScene!==!0&&(F=vn),We.resetTextureUnits();let he=F.fog,Te=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?F.environment:null,de=X===null?R.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:nt.workingColorSpace,ye=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ue=C.get(V.envMap||Te,ye),Ge=V.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,tt=!!q.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Re=!!q.morphAttributes.position,Ke=!!q.morphAttributes.normal,Ct=!!q.morphAttributes.color,vt=Fn;V.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(vt=R.toneMapping);let gt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,en=gt!==void 0?gt.length:0,Ae=Be.get(V),an=S.state.lights;if(Rt===!0&&(Cn===!0||E!==ee)){let _t=E===ee&&V.id===Y;Q.setState(V,E,_t)}let ct=!1,bs=!1;V.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==an.state.version||H.isBatchedMesh&&Ae.batching===!1||!H.isBatchedMesh&&Ae.batching===!0||H.isBatchedMesh&&Ae.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Ae.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Ae.instancing===!1||!H.isInstancedMesh&&Ae.instancing===!0||H.isSkinnedMesh&&Ae.skinning===!1||!H.isSkinnedMesh&&Ae.skinning===!0||H.isInstancedMesh&&Ae.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ae.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ae.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ae.instancingMorph===!1&&H.morphTexture!==null||Ae.envMap!==Ue||V.fog===!0&&Ae.fog!==he||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==Q.numPlanes||Ae.numIntersection!==Q.numIntersection)||Ae.vertexAlphas!==Ge||Ae.vertexTangents!==tt||Ae.morphTargets!==Re||Ae.morphNormals!==Ke||Ae.morphColors!==Ct||Ae.morphTargetsCount!==en||Ae.numLightProbeGrids!==fd(S.state.lightProbeGridArray)?ct=!0:(Ae.outputColorSpace!==de||Ae.toneMapping!==vt)&&(bs=!0):(ct=!0,Ae.__version=V.version);let tn=Ae.currentProgram;(ct===!0||bs===!0)&&(tn=bs===!0?_0(V,F,H,de,vt):Or(V,F,H),U&&V.isNodeMaterial&&U.onUpdateProgram(V,tn,Ae));let Zo=!1,Ji=!1,Ss=!1,st=tn.getUniforms(),Ht=Ae.uniforms;if(ce.useProgram(tn.program)&&(Zo=!0,Ji=!0,Ss=!0),V.id!==Y&&(Y=V.id,Ji=!0),Zo||ee!==E){ce.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),st.setValue(O,"projectionMatrix",E.projectionMatrix),st.setValue(O,"viewMatrix",E.matrixWorldInverse);let kt=st.map.cameraPosition;kt!==void 0&&kt.setValue(O,qn.setFromMatrixPosition(E.matrixWorld)),Tt.logarithmicDepthBuffer&&st.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&st.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),ee!==E&&(ee=E,Ji=!0,Ss=!0)}if(Ae.needsLights&&(an.state.sunShadowMap.length>0&&st.setValue(O,"sunShadowMap",an.state.sunShadowMap,We),an.state.directionalShadowMap.length>0&&st.setValue(O,"directionalShadowMap",an.state.directionalShadowMap,We),an.state.spotShadowMap.length>0&&st.setValue(O,"spotShadowMap",an.state.spotShadowMap,We),an.state.pointShadowMap.length>0&&st.setValue(O,"pointShadowMap",an.state.pointShadowMap,We)),H.isSkinnedMesh){st.setOptional(O,H,"bindMatrix"),st.setOptional(O,H,"bindMatrixInverse");let _t=H.skeleton;_t&&(_t.boneTexture===null&&_t.computeBoneTexture(),st.setValue(O,"boneTexture",_t.boneTexture,We))}H.isBatchedMesh&&(st.setOptional(O,H,"batchingTexture"),st.setValue(O,"batchingTexture",H._matricesTexture,We),st.setOptional(O,H,"batchingIdTexture"),st.setValue(O,"batchingIdTexture",H._indirectTexture,We),st.setOptional(O,H,"batchingColorTexture"),H._colorsTexture!==null&&st.setValue(O,"batchingColorTexture",H._colorsTexture,We));let Yn=q.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&N.update(H,q,tn),(Ji||Ae.receiveShadow!==H.receiveShadow)&&(Ae.receiveShadow=H.receiveShadow,st.setValue(O,"receiveShadow",H.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&F.environment!==null&&(Ht.envMapIntensity.value=F.environmentIntensity),Ht.dfgLUT!==void 0&&(Ht.dfgLUT.value=h1()),Ji){if(st.setValue(O,"toneMappingExposure",R.toneMappingExposure),Ae.needsLights&&b0(Ht,Ss),he&&V.fog===!0&&ae.refreshFogUniforms(Ht,he),ae.refreshMaterialUniforms(Ht,V,_e,Ne,S.state.transmissionRenderTarget[E.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let _t=y,kt=0;for(let ri of S.state.lightProbeGridArray)ri.texture!==null&&(_t.textures[kt]=ri.texture,_t.min[kt]=ri.boundingBox.min,_t.max[kt]=ri.boundingBox.max,_t.resolution[kt]=ri.resolution,_t.intensity[kt]=ri.intensity,kt++);for(let ri in _t)_t[ri].length=kt;Ht.probesSH.value=_t.textures,Ht.probesMin.value=_t.min,Ht.probesMax.value=_t.max,Ht.probesResolution.value=_t.resolution,Ht.probesIntensity.value=_t.intensity}Mr.upload(O,pd(Ae),Ht,We)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Mr.upload(O,pd(Ae),Ht,We),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&st.setValue(O,"center",H.center),st.setValue(O,"modelViewMatrix",H.modelViewMatrix),st.setValue(O,"normalMatrix",H.normalMatrix),st.setValue(O,"modelMatrix",H.matrixWorld),V.uniformsGroups!==void 0){let _t=V.uniformsGroups;for(let kt=0,ri=_t.length;kt<ri;kt++){let vd=_t[kt];ge.update(vd,tn),ge.bind(vd,tn)}}return tn}function b0(E,F){E.ambientLightColor.needsUpdate=F,E.sunLights.needsUpdate=F,E.sunLightShadows.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function S0(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(E,F,q){let V=Be.get(E);V.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Be.get(E.texture).__webglTexture=F,Be.get(E.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:q,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){let q=Be.get(E);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,q=0){X=E,W=F,B=q;let V=null,H=!1,he=!1;if(E){let de=Be.get(E);if(de.__useDefaultFramebuffer!==void 0){ce.bindFramebuffer(O.FRAMEBUFFER,de.__webglFramebuffer),fe.copy(E.viewport),be.copy(E.scissor),Ye=E.scissorTest,ce.viewport(fe),ce.scissor(be),ce.setScissorTest(Ye),Y=-1;return}else if(de.__webglFramebuffer===void 0)We.setupRenderTarget(E);else if(de.__hasExternalTextures)We.rebindTextures(E,Be.get(E.texture).__webglTexture,Be.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ge=E.depthTexture;if(de.__boundDepthTexture!==Ge){if(Ge!==null&&Be.has(Ge)&&(E.width!==Ge.image.width||E.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(E)}}let ye=E.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(he=!0);let Ue=Be.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ue[F])?V=Ue[F][q]:V=Ue[F],H=!0):E.samples>0&&We.useMultisampledRTT(E)===!1?V=Be.get(E).__webglMultisampledFramebuffer:Array.isArray(Ue)?V=Ue[q]:V=Ue,fe.copy(E.viewport),be.copy(E.scissor),Ye=E.scissorTest}else fe.copy(ke).multiplyScalar(_e).round(),be.copy(ft).multiplyScalar(_e).round(),Ye=St;if(q!==0&&(V=D),ce.bindFramebuffer(O.FRAMEBUFFER,V)&&ce.drawBuffers(E,V),ce.viewport(fe),ce.scissor(be),ce.setScissorTest(Ye),H){let de=Be.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,de.__webglTexture,q)}else if(he){let de=F;for(let ye=0;ye<E.textures.length;ye++){let Ue=Be.get(E.textures[ye]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+ye,Ue.__webglTexture,q,de)}}else if(E!==null&&q!==0){let de=Be.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,de.__webglTexture,q)}Y=-1};function gd(E){let F=Be.get(E);return(F.__readFormat!==E.format||F.__readType!==E.type)&&(F.__readFormat=E.format,F.__readType=E.type,F.__formatReadable=Tt.textureFormatReadable(E.format),F.__typeReadable=Tt.textureTypeReadable(E.type)),F}this.readRenderTargetPixels=function(E,F,q,V,H,he,Te,de=0){if(!(E&&E.isWebGLRenderTarget)){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Be.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Te!==void 0&&(ye=ye[Te]),Array.isArray(ye)&&(ye=ye[0]),ye){let Ue=ce.getBoundFramebuffer(O.READ_FRAMEBUFFER);ce.bindFramebuffer(O.READ_FRAMEBUFFER,ye);try{let Ge=E.textures[de],tt=Ge.format,Re=Ge.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+de);let Ke=gd(Ge);if(Ke.__formatReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ke.__typeReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-V&&q>=0&&q<=E.height-H&&O.readPixels(F,q,V,H,oe.convert(tt),oe.convert(Re),he)}finally{ce.bindFramebuffer(O.READ_FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(E,F,q,V,H,he,Te,de=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Be.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Te!==void 0&&(ye=ye[Te]),Array.isArray(ye)&&(ye=ye[0]),ye)if(F>=0&&F<=E.width-V&&q>=0&&q<=E.height-H){let Ue=ce.getBoundFramebuffer(O.READ_FRAMEBUFFER);ce.bindFramebuffer(O.READ_FRAMEBUFFER,ye);let Ge=E.textures[de],tt=Ge.format,Re=Ge.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+de);let Ke=gd(Ge);if(Ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ct=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ct),O.bufferData(O.PIXEL_PACK_BUFFER,he.byteLength,O.STREAM_READ),O.readPixels(F,q,V,H,oe.convert(tt),oe.convert(Re),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),ce.bindFramebuffer(O.READ_FRAMEBUFFER,Ue);let vt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Wf(O,vt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ct),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,he),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Ct),O.deleteSync(vt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,q=0){let V=Math.pow(2,-q),H=Math.floor(E.image.width*V),he=Math.floor(E.image.height*V),Te=F!==null?F.x:0,de=F!==null?F.y:0;We.setTexture2D(E,0),ce.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,q,0,0,Te,de,H,he),ce.unbindTexture()},this.copyTextureToTexture=function(E,F,q=null,V=null,H=0,he=0){let Te,de,ye,Ue,Ge,tt,Re,Ke,Ct,vt=E.isCompressedTexture?E.mipmaps[he]:E.image;if(q!==null)Te=q.max.x-q.min.x,de=q.max.y-q.min.y,ye=q.isBox3?q.max.z-q.min.z:1,Ue=q.min.x,Ge=q.min.y,tt=q.isBox3?q.min.z:0;else{let st=Math.pow(2,-H);Te=Math.floor(E.width*st),de=Math.floor(E.height*st),E.isDataArrayTexture?ye=vt.depth:E.isData3DTexture?ye=Math.floor(vt.depth*st):ye=1,Ue=0,Ge=0,tt=0}V!==null?(Re=V.x,Ke=V.y,Ct=V.z):(Re=0,Ke=0,Ct=0);let gt=oe.convert(F.format),en=oe.convert(F.type),Ae;F.isData3DTexture?(We.setTexture3D(F,0),Ae=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(We.setTexture2DArray(F,0),Ae=O.TEXTURE_2D_ARRAY):(We.setTexture2D(F,0),Ae=O.TEXTURE_2D),ce.activeTexture(O.TEXTURE0),ce.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),ce.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ce.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);let an=ce.getParameter(O.UNPACK_ROW_LENGTH),ct=ce.getParameter(O.UNPACK_IMAGE_HEIGHT),bs=ce.getParameter(O.UNPACK_SKIP_PIXELS),tn=ce.getParameter(O.UNPACK_SKIP_ROWS),Zo=ce.getParameter(O.UNPACK_SKIP_IMAGES);ce.pixelStorei(O.UNPACK_ROW_LENGTH,vt.width),ce.pixelStorei(O.UNPACK_IMAGE_HEIGHT,vt.height),ce.pixelStorei(O.UNPACK_SKIP_PIXELS,Ue),ce.pixelStorei(O.UNPACK_SKIP_ROWS,Ge),ce.pixelStorei(O.UNPACK_SKIP_IMAGES,tt);let Ji=E.isDataArrayTexture||E.isData3DTexture,Ss=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){let st=Be.get(E),Ht=Be.get(F),Yn=Be.get(st.__renderTarget),_t=Be.get(Ht.__renderTarget);ce.bindFramebuffer(O.READ_FRAMEBUFFER,Yn.__webglFramebuffer),ce.bindFramebuffer(O.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let kt=0;kt<ye;kt++)Ji&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Be.get(E).__webglTexture,H,tt+kt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Be.get(F).__webglTexture,he,Ct+kt)),O.blitFramebuffer(Ue,Ge,Ue+Te,Ge+de,Re,Ke,Re+Te,Ke+de,O.DEPTH_BUFFER_BIT,O.NEAREST);ce.bindFramebuffer(O.READ_FRAMEBUFFER,null),ce.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(H!==0||E.isRenderTargetTexture||Be.has(E)){let st=Be.get(E),Ht=Be.get(F);ce.bindFramebuffer(O.READ_FRAMEBUFFER,k),ce.bindFramebuffer(O.DRAW_FRAMEBUFFER,G);for(let Yn=0;Yn<ye;Yn++)Ji?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,st.__webglTexture,H,tt+Yn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,st.__webglTexture,H),Ss?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ht.__webglTexture,he,Ct+Yn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ht.__webglTexture,he),H!==0?O.blitFramebuffer(Ue,Ge,Ue+Te,Ge+de,Re,Ke,Re+Te,Ke+de,O.COLOR_BUFFER_BIT,O.NEAREST):Ss?O.copyTexSubImage3D(Ae,he,Re,Ke,Ct+Yn,Ue,Ge,Te,de):O.copyTexSubImage2D(Ae,he,Re,Ke,Ue,Ge,Te,de);ce.bindFramebuffer(O.READ_FRAMEBUFFER,null),ce.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ss?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(Ae,he,Re,Ke,Ct,Te,de,ye,gt,en,vt.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(Ae,he,Re,Ke,Ct,vt.width,vt.height,ye,gt,vt.data):O.texSubImage3D(Ae,he,Re,Ke,Ct,Te,de,ye,gt,en,vt):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,he,Re,Ke,Te,de,gt,en,vt.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,he,Re,Ke,vt.width,vt.height,gt,vt.data):O.texSubImage2D(O.TEXTURE_2D,he,Re,Ke,Te,de,gt,en,vt);ce.pixelStorei(O.UNPACK_ROW_LENGTH,an),ce.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ct),ce.pixelStorei(O.UNPACK_SKIP_PIXELS,bs),ce.pixelStorei(O.UNPACK_SKIP_ROWS,tn),ce.pixelStorei(O.UNPACK_SKIP_IMAGES,Zo),he===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&O.generateMipmap(Ae),ce.unbindTexture()},this.initRenderTarget=function(E){Be.get(E).__webglFramebuffer===void 0&&We.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?We.setTextureCube(E,0):E.isData3DTexture?We.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?We.setTexture2DArray(E,0):We.setTexture2D(E,0),ce.unbindTexture()},this.resetState=function(){W=0,B=0,X=null,ce.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};var Fe=Math.PI/180,Th=2451545,Ah=9.80665,re=(i,e,t)=>i<e?e:i>t?t:i,Rp=(i,e,t)=>i+(e-i)*t;var kn=(i,e)=>1-Math.exp(-i*e);var d1=i=>i.getTime()/864e5+24405875e-1,ac=i=>(d1(i)-Th)*86400,Eh=i=>new Date((i/86400+Th-24405875e-1)*864e5);function Cp(i){let e=Eh(i);return Number.isNaN(e.getTime())?"beyond the calendar":e.toISOString().slice(0,16).replace("T"," ")+" UTC"}var f1={pressure:101.325,density:1.225,scaleHeight:8200,temperature:288,top:12e4,rayleigh:[56e-7,14e-6,305e-7],rayleighH:8e3,mie:[42e-7,42e-7,42e-7],mieAbsorb:[45e-8,45e-8,45e-8],mieH:1200,mieG:[.8,.8,.8],ozone:[65e-8,1881e-9,85e-9],albedo:.3},p1={pressure:.61,density:.02,scaleHeight:11100,temperature:210,top:11e4,rayleigh:[12e-8,28e-8,65e-8],rayleighH:11100,mie:[23e-6,176e-7,116e-7],mieAbsorb:[5e-7,28e-7,74e-7],mieH:11e3,mieG:[.62,.68,.79],albedo:.22},m1={pressure:9200,density:65,scaleHeight:15900,temperature:737,top:16e4,rayleigh:[4e-6,6e-6,5e-6],rayleighH:15900,mie:[3e-5,22e-6,9e-6],mieAbsorb:[2e-7,2e-6,9e-6],mieH:14e3,mieG:[.7,.7,.7],albedo:.5},g1={pressure:147,density:5.4,scaleHeight:21e3,temperature:94,top:4e5,rayleigh:[12e-7,22e-7,34e-7],rayleighH:21e3,mie:[16e-6,105e-7,42e-7],mieAbsorb:[3e-7,24e-7,6e-6],mieH:45e3,mieG:[.55,.55,.55],albedo:.2},v1={pressure:.001,density:1e-5,scaleHeight:5e4,temperature:44,top:22e4,rayleigh:[12e-8,26e-8,55e-8],rayleighH:45e3,mie:[2e-7,2e-7,22e-8],mieAbsorb:[0,0,0],mieH:4e4,mieG:[.6,.6,.6],albedo:.5},lc=(i,e,t)=>({pressure:100,density:i,scaleHeight:e,temperature:130,top:e*13,rayleigh:[35e-8*t[0],8e-7*t[1],17e-7*t[2]],rayleighH:e,mie:[7e-7,7e-7,7e-7],mieAbsorb:[0,0,0],mieH:e*.6,mieG:[.6,.6,.6],albedo:.5}),se=[{id:"sun",name:"Sun",parent:null,kind:"star",gm:132712440018e9,radius:6957e5,spin:[286.13,63.87,84.176,14.1844],color:16773597,albedo:1,blurb:"Our star. Its surface is about 5,500 \xB0C and it holds 99.8% of the mass of the Solar System."},{id:"mercury",name:"Mercury",parent:"sun",kind:"rock",gm:22032e9,radius:2439400,spin:[281.0103,61.4155,329.5988,6.1385108],map:"mercury",height:"mercury",color:9406592,albedo:.14,rough:.55,craters:1,blurb:"The smallest planet and the closest to the Sun. Days reach 430 \xB0C and nights fall to -180 \xB0C."},{id:"venus",name:"Venus",parent:"sun",kind:"rock",gm:324859e9,radius:6051e3,spin:[272.76,67.16,160.2,-1.4813688],air:m1,deck:{height:62e3,map:"venus_clouds",color:15785134},map:"venus",height:"venus",color:15258530,albedo:.69,rough:.35,craters:.05,blurb:"Hidden under thick acid clouds. The air at the ground presses 92 times harder than on Earth."},{id:"earth",name:"Earth",parent:"sun",kind:"rock",gm:3986004418e5,radius:6371e3,spin:[0,90,190.147,360.9856235],air:f1,map:"earth",height:"earth",color:8363460,albedo:.37,rough:.45,craters:0,blurb:"Home. The only world known to carry oceans, breathable air and life."},{id:"moon",name:"Moon",parent:"earth",kind:"rock",gm:49048695e5,radius:1737400,spin:[269.9949,66.5392,38.3213,13.17635815],orbit:3844e5,map:"moon",height:"moon",color:10657688,albedo:.12,rough:.5,craters:1,patches:["p_taurus","p_apollo17","p_tranquility","p_hadley","p_tycho","p_copernicus"],blurb:"Earth\u2019s only natural moon. Twelve people have walked here, all between 1969 and 1972."},{id:"mars",name:"Mars",parent:"sun",kind:"rock",gm:4282837e7,radius:3396190,spin:[317.68143,52.8865,176.63,350.89198226],air:p1,map:"mars",height:"mars",color:12614222,albedo:.17,rough:.45,craters:.45,patches:["p_olympus","p_valles","p_gale_wide","p_gale","p_jezero_wide","p_jezero"],blurb:"A cold desert with the tallest volcano and one of the longest canyons in the Solar System."},{id:"phobos",name:"Phobos",parent:"mars",kind:"rock",gm:708700,radius:11100,spin:[317.68,52.9,35.06,1128.844585],orbit:9376e3,map:"phobos",height:"phobos",color:7168602,albedo:.07,rough:.5,craters:1,blurb:"A 22 km lump that circles Mars three times a day and is slowly spiralling in."},{id:"deimos",name:"Deimos",parent:"mars",kind:"rock",gm:96200,radius:6200,spin:[316.65,53.52,79.41,285.161897],orbit:23463e3,color:8089702,albedo:.07,rough:.7,craters:.5,blurb:"The smaller moon of Mars. You could jump off it and never come back down."},{id:"vesta",name:"Vesta",parent:"sun",kind:"rock",gm:17288e6,radius:262700,spin:[309.031,42.235,285.39,1617.3329428],map:"vesta",height:"vesta",color:10327178,albedo:.42,rough:.5,craters:1,blurb:"The brightest asteroid. A giant impact tore a hole at its south pole deeper than Everest is high."},{id:"ceres",name:"Ceres",parent:"sun",kind:"rock",gm:626325e5,radius:47e4,spin:[291.418,66.764,170.65,952.1532],map:"ceres",height:"ceres",color:7302764,albedo:.09,rough:.5,craters:1,blurb:"The largest object in the asteroid belt, with bright salt deposits in Occator crater."},{id:"jupiter",name:"Jupiter",parent:"sun",kind:"gas",gm:126686534e9,radius:71492e3,squash:.93513,spin:[268.056595,64.495303,284.95,870.536],air:lc(.16,27e3,[1,1,1]),map:"jupiter",color:13219226,albedo:.52,blurb:"The largest planet. The Great Red Spot is a storm wider than Earth."},{id:"io",name:"Io",parent:"jupiter",kind:"rock",gm:5959916e6,radius:1821600,spin:[268.05,64.5,200.39,203.4889538],orbit:4218e5,map:"io",color:14206058,albedo:.63,rough:.35,craters:0,blurb:"The most volcanic world known, squeezed and heated by Jupiter\u2019s gravity."},{id:"europa",name:"Europa",parent:"jupiter",kind:"rock",gm:3202739e6,radius:1560800,spin:[268.08,64.51,36.022,101.3747235],orbit:6711e5,map:"europa",color:13878443,albedo:.67,rough:.22,craters:.04,blurb:"A cracked shell of ice over a salt-water ocean that may be 100 km deep."},{id:"ganymede",name:"Ganymede",parent:"jupiter",kind:"rock",gm:9887834e6,radius:2631200,spin:[268.2,64.57,44.064,50.3176081],orbit:10704e5,map:"ganymede",color:9406070,albedo:.43,rough:.35,craters:.6,blurb:"The largest moon in the Solar System, bigger than Mercury."},{id:"callisto",name:"Callisto",parent:"jupiter",kind:"rock",gm:7179289e6,radius:2410300,spin:[268.72,64.83,259.51,21.5710715],orbit:18827e5,map:"callisto",color:6971221,albedo:.17,rough:.4,craters:1,blurb:"The most heavily cratered object known. Its surface is four billion years old."},{id:"saturn",name:"Saturn",parent:"sun",kind:"gas",gm:37931187e9,radius:60268e3,squash:.90204,spin:[40.589,83.537,38.9,810.7939024],air:lc(.19,59500,[1,.9,.7]),map:"saturn",color:14469536,albedo:.47,blurb:"The ringed planet. The main rings span 280,000 km but are often only about 10 m thick."},{id:"enceladus",name:"Enceladus",parent:"saturn",kind:"rock",gm:72027e5,radius:252100,spin:[40.66,83.52,6.32,262.7318996],orbit:238042e3,map:"enceladus",color:15660022,albedo:1,rough:.35,craters:.35,blurb:"A bright ice moon that sprays its hidden ocean into space from its south pole."},{id:"tethys",name:"Tethys",parent:"saturn",kind:"rock",gm:41207e6,radius:531100,spin:[40.66,83.52,8.95,190.6979085],orbit:29467e4,map:"tethys",color:14079700,albedo:.8,rough:.45,craters:1,blurb:"Nearly pure water ice, with a canyon that runs three quarters of the way around it."},{id:"dione",name:"Dione",parent:"saturn",kind:"rock",gm:73113e6,radius:561400,spin:[40.66,83.52,357.6,131.5349316],orbit:37742e4,map:"dione",color:12895428,albedo:.7,rough:.45,craters:1,blurb:"An icy moon with bright cliffs hundreds of metres high."},{id:"rhea",name:"Rhea",parent:"saturn",kind:"rock",gm:15394e7,radius:763800,spin:[40.38,83.55,235.16,79.6900478],orbit:52707e4,map:"rhea",color:12171187,albedo:.7,rough:.45,craters:1,blurb:"Saturn\u2019s second largest moon, an old and battered ball of ice."},{id:"titan",name:"Titan",parent:"saturn",kind:"rock",gm:8978138e6,radius:2574700,spin:[39.4827,83.4279,186.5855,22.5769768],orbit:122187e4,air:g1,deck:{height:13e4,color:14260805},map:"titan",color:14262862,albedo:.22,rough:.3,craters:.03,blurb:"The only moon with thick air. Its lakes and rain are liquid methane."},{id:"iapetus",name:"Iapetus",parent:"saturn",kind:"rock",gm:1205e8,radius:734500,spin:[318.16,75.03,355.2,4.5379572],orbit:356084e4,map:"iapetus",color:9141356,albedo:.3,rough:.5,craters:1,blurb:"One half is as dark as coal and the other as bright as snow."},{id:"uranus",name:"Uranus",parent:"sun",kind:"gas",gm:5793939e9,radius:25559e3,squash:.97707,spin:[257.311,-15.175,203.81,-501.1600928],air:lc(.42,27700,[.5,.95,1]),color:11918303,albedo:.51,blurb:"An ice giant that rolls around the Sun on its side."},{id:"miranda",name:"Miranda",parent:"uranus",kind:"rock",gm:44e8,radius:235800,spin:[257.43,-15.08,30.7,-254.6906892],orbit:1299e5,color:11118500,albedo:.32,rough:.95,craters:.8,blurb:"A patchwork moon. It has a cliff about 20 km high. No full map exists, so its ground here is generated."},{id:"titania",name:"Titania",parent:"uranus",kind:"rock",gm:228e9,radius:788900,spin:[257.43,-15.1,77.74,-41.3514316],orbit:4363e5,color:10261388,albedo:.35,rough:.5,craters:1,blurb:"The largest moon of Uranus. No full map exists, so its ground here is generated."},{id:"neptune",name:"Neptune",parent:"sun",kind:"gas",gm:6836529e9,radius:24764e3,squash:.98292,spin:[299.36,43.46,249.978,541.1397757],air:lc(.45,19700,[.42,.85,1.1]),color:10274781,albedo:.44,blurb:"The most distant planet, with winds above 2,000 km/h. Its true colour is close to that of Uranus."},{id:"triton",name:"Triton",parent:"neptune",kind:"rock",gm:14276e8,radius:1353400,spin:[299.36,41.17,296.53,-61.2572637],orbit:354759e3,map:"triton",color:13156270,albedo:.76,rough:.25,craters:.08,blurb:"It orbits backwards, so it was probably captured. Nitrogen geysers erupt from its ice."},{id:"pluto",name:"Pluto",parent:"sun",kind:"rock",gm:871e9,radius:1188300,spin:[132.993,-6.163,302.695,56.3625225],air:v1,map:"pluto",height:"pluto",color:13216651,albedo:.52,rough:.4,craters:.35,blurb:"A dwarf planet with a heart-shaped glacier of frozen nitrogen and mountains of water ice."},{id:"charon",name:"Charon",parent:"pluto",kind:"rock",gm:1058e8,radius:606e3,spin:[132.993,-6.163,122.695,56.3625225],orbit:19596e3,map:"charon",height:"charon",color:9276040,albedo:.3,rough:.45,craters:.6,blurb:"Half as wide as Pluto. The two always show each other the same face."}],at=Object.fromEntries(se.map((i,e)=>[i.id,e]));var Op=23.4392911*Fe,Pp=Math.cos(Op),Ip=Math.sin(Op);function jn(i,e,t,n=new M){return n.set(i,-Ip*e+Pp*t,-(Pp*e+Ip*t))}var Rh={mercury:[[.38709927,.20563593,7.00497902,252.2503235,77.45779628,48.33076593],[37e-8,1906e-8,-.00594749,149472.67411175,.16047689,-.12534081]],venus:[[.72333566,.00677672,3.39467605,181.9790995,131.60246718,76.67984255],[39e-7,-4107e-8,-7889e-7,58517.81538729,.00268329,-.27769418]],earth:[[1.00000261,.01671123,-1531e-8,100.46457166,102.93768193,0],[562e-8,-4392e-8,-.01294668,35999.37244981,.32327364,0]],mars:[[1.52371034,.0933941,1.84969142,-4.55343205,-23.94362959,49.55953891],[1847e-8,7882e-8,-.00813131,19140.30268499,.44441088,-.29257343]],jupiter:[[5.202887,.04838624,1.30439695,34.39644051,14.72847983,100.47390909],[-11607e-8,-13253e-8,-.00183714,3034.74612775,.21252668,.20469106]],saturn:[[9.53667594,.05386179,2.48599187,49.95424423,92.59887831,113.66242448],[-.0012506,-50991e-8,.00193609,1222.49362201,-.41897216,-.28867794]],uranus:[[19.18916464,.04725744,.77263783,313.23810451,170.9542763,74.01692503],[-.00196176,-4397e-8,-.00242939,428.48202785,.40805281,.04240589]],neptune:[[30.06992276,.00859048,1.77004347,-55.12002969,44.96476227,131.78422574],[26291e-8,5105e-8,35372e-8,218.45945325,-.32241464,-.00508664]],pluto:[[39.48211675,.2488273,17.14001206,238.92903833,224.06891629,110.30393684],[-31596e-8,517e-7,4818e-8,145.20780515,-.04062942,-.01183482]],ceres:[[2.76566,.07851,10.58682,0,153.905,80.2676],[0,0,0,.21428*36525,0,0]],vesta:[[2.36166,.0884,7.14218,0,254.8252,103.8096],[0,0,0,.27154*36525,0,0]]};Rh.ceres[0][3]=291.3755+153.905-.21428*8055.5,Rh.vesta[0][3]=7.0315+254.8252-.27154*8055.5;function x1(i,e){i=i-2*Math.PI*Math.round(i/(2*Math.PI));let t=e<.8?i+e*Math.sin(i):Math.PI*Math.sign(i||1);for(let n=0;n<12;n++){let s=(t-e*Math.sin(t)-i)/(1-e*Math.cos(t));if(t-=s,Math.abs(s)<1e-13)break}return t}function _1(i,e,t){let[n,s]=Rh[i],r=e/86400/36525,o=(n[0]+s[0]*r)*149597870700,a=n[1]+s[1]*r,l=(n[2]+s[2]*r)*Fe,c=n[3]+s[3]*r,u=n[4]+s[4]*r,f=n[5]+s[5]*r,p=x1((c-u)%360*Fe,a),d=o*(Math.cos(p)-a),m=o*Math.sqrt(1-a*a)*Math.sin(p),_=(u-f)*Fe,g=f*Fe,h=Math.cos(_),v=Math.sin(_),b=Math.cos(g),y=Math.sin(g),w=Math.cos(l),S=Math.sin(l),x=(h*b-v*y*w)*d+(-v*b-h*y*w)*m,T=(h*y+v*b*w)*d+(-v*y+h*b*w)*m,I=v*S*d+h*S*m;return t.set(x,I,-T)}var y1=[[0,0,1,0,6288774,-20905355],[2,0,-1,0,1274027,-3699111],[2,0,0,0,658314,-2955968],[0,0,2,0,213618,-569925],[0,1,0,0,-185116,48888],[0,0,0,2,-114332,-3149],[2,0,-2,0,58793,246158],[2,-1,-1,0,57066,-152138],[2,0,1,0,53322,-170733],[2,-1,0,0,45758,-204586],[0,1,-1,0,-40923,-129620],[1,0,0,0,-34720,108743],[0,1,1,0,-30383,104755],[2,0,0,-2,15327,10321],[0,0,1,2,-12528,0],[0,0,1,-2,10980,79661],[4,0,-1,0,10675,-34782],[0,0,3,0,10034,-23210],[4,0,-2,0,8548,-21636],[2,1,-1,0,-7888,24208],[2,1,0,0,-6766,30824],[1,0,-1,0,-5163,-8379],[1,1,0,0,4987,-16675],[2,-1,1,0,4036,-12831],[2,0,2,0,3994,-10445],[4,0,0,0,3861,-11650],[2,0,-3,0,3665,14403],[0,1,-2,0,-2689,-7003],[2,0,-1,2,-2602,0],[2,-1,-2,0,2390,10056],[1,0,1,0,-2348,6322],[2,-2,0,0,2236,-9884],[0,1,2,0,-2120,5751],[0,2,0,0,-2069,0],[2,-2,-1,0,2048,-4950],[2,0,1,-2,-1773,4130],[2,0,0,2,-1595,0],[4,-1,-1,0,1215,-3958],[0,0,2,2,-1110,0]],b1=[[0,0,0,1,5128122],[0,0,1,1,280602],[0,0,1,-1,277693],[2,0,0,-1,173237],[2,0,-1,1,55413],[2,0,-1,-1,46271],[2,0,0,1,32573],[0,0,2,1,17198],[2,0,1,-1,9266],[0,0,2,-1,8822],[2,-1,0,-1,8216],[2,0,-2,-1,4324],[2,0,1,1,4200],[2,1,0,-1,-3359],[2,-1,-1,1,2463],[2,-1,0,1,2211],[2,-1,-1,-1,2065],[0,1,-1,-1,-1870],[4,0,-1,-1,1828],[0,1,0,1,-1794],[0,0,0,3,-1749],[0,1,-1,1,-1565],[1,0,0,1,-1491],[0,1,1,1,-1475],[0,1,1,-1,-1410],[0,1,0,-1,-1344],[1,0,0,-1,-1335],[0,0,3,1,1107],[4,0,0,-1,1021]],S1=69.2;function Lp(i,e){let t=(i+S1)/86400/36525,n=1-.002516*t,s=218.3164477+481267.88123421*t,r=(297.8501921+445267.1114034*t)*Fe,o=(357.5291092+35999.0502909*t)*Fe,a=(134.9633964+477198.8675055*t)*Fe,l=(93.272095+483202.0175233*t)*Fe,c=0,u=385000560,f=0;for(let[g,h,v,b,y,w]of y1){let S=g*r+h*o+v*a+b*l,x=h?n**Math.abs(h):1;c+=x*y*Math.sin(S),u+=x*w*Math.cos(S)}for(let[g,h,v,b,y]of b1)f+=(h?n:1)*y*Math.sin(g*r+h*o+v*a+b*l);let p=(119.75+131.849*t)*Fe,d=s*Fe;c+=3958*Math.sin(p)+1962*Math.sin(d-l)+318*Math.sin((53.09+479264.29*t)*Fe),f+=-2235*Math.sin(d)+382*Math.sin((313.45+481266.484*t)*Fe)+175*(Math.sin(p-l)+Math.sin(p+l))+127*Math.sin(d-a)-115*Math.sin(d+a);let m=(s+c*1e-6-1.396971*t)%360*Fe,_=(f*1e-6-.0130564*t*Math.sin((174.876-s-c*1e-6)*Fe))*Fe;return e.set(u*Math.cos(_)*Math.cos(m),u*Math.sin(_),-u*Math.cos(_)*Math.sin(m))}var To=new M,Ch=new M,Ph=new M,M1=new Ee;function kp(i,e,t,n,s){let r=e/86400,[o,a,l,c]=i.spin,u=l+c*r%360;if(i.id==="moon"){let g=(125.045-.0529921*r)*Fe,h=(250.089-.1059842*r)*Fe,v=(260.008+13.0120009*r)*Fe,b=(176.625+13.3407154*r)*Fe;o+=-3.8787*Math.sin(g)-.1204*Math.sin(h)+.07*Math.sin(v),a+=1.5419*Math.cos(g)+.0239*Math.cos(h)-.0278*Math.cos(v),u+=3.561*Math.sin(g)+.1208*Math.sin(h)-.0642*Math.sin(v)+.0158*Math.sin(b)}let f=o*Fe,p=a*Fe,d=u*Fe;jn(Math.cos(p)*Math.cos(f),Math.cos(p)*Math.sin(f),Math.sin(p),n),jn(-Math.sin(f),Math.cos(f),0,t),s.crossVectors(n,t);let m=Math.cos(d),_=Math.sin(d);t.multiplyScalar(m).addScaledVector(s,_).normalize(),s.crossVectors(t,n).normalize()}function Dp(i,e,t){return kp(se[i],e,To,Ch,Ph),t.setFromRotationMatrix(M1.makeBasis(To,Ch,Ph))}function Ih(i,e,t){let n=se[i];return n.parent?n.id==="moon"?Lp(e,t):n.orbit?(kp(n,e,To,Ch,Ph),t.copy(To).multiplyScalar(-n.orbit)):(_1(n.id,e,t),n.id==="earth"&&t.addScaledVector(Lp(e,To),-1/82.30057),t):t.set(0,0,0)}var cc=se.map(i=>i.parent?at[i.parent]:-1),w1=new M;function Np(i,e,t=new M){Ih(i,e,t);for(let n=cc[i];n>0;n=cc[n])t.add(Ih(n,e,w1));return t}var Up=new M,Fp=new M;function T1(i,e,t=new M){return Np(i,e+8,Up),Np(i,e-8,Fp),t.subVectors(Up,Fp).divideScalar(16)}var us=class{pos=se.map(()=>new M);vel=se.map(()=>new M);rot=se.map(()=>new Xe);omega=se.map(()=>new M);parent=cc;t=NaN;turn(e,t){Dp(e,t,this.rot[e]),this.t=NaN}update(e){if(e!==this.t){this.t=e;for(let t=0;t<se.length;t++){let n=cc[t];Ih(t,e,this.pos[t]),n>0&&this.pos[t].add(this.pos[n]),T1(t,e,this.vel[t]),Dp(t,e,this.rot[t]),this.omega[t].set(0,1,0).applyQuaternion(this.rot[t]).multiplyScalar(se[t].spin[3]*Fe/86400)}}}};function hs(i,e,t=new M){let n=i*Fe,s=e*Fe;return t.set(Math.cos(n)*Math.cos(s),Math.sin(n),-Math.cos(n)*Math.sin(s))}function Bp(i){return[Math.asin(Math.max(-1,Math.min(1,i.y/i.length())))/Fe,Math.atan2(-i.z,i.x)/Fe]}var ds=se.map(i=>{if(!i.parent)return 1/0;let e=se[at[i.parent]],t=i.orbit??{mercury:.387,venus:.723,earth:1,mars:1.524,vesta:2.36,ceres:2.77,jupiter:5.2,saturn:9.54,uranus:19.2,neptune:30.1,pluto:39.5}[i.id]*149597870700;return Math.max(t*Math.pow(i.gm/e.gm,.4),i.radius*3)}),zp=se.map((i,e)=>se.map((t,n)=>t.parent&&at[t.parent]===e?n:-1).filter(t=>t>=0)),A1=se.map((i,e)=>{let t=new Set([0,e,...zp[e]]);if(i.parent){let n=at[i.parent];if(t.add(n),n!==0)for(let s of zp[n])t.add(s)}return[...t]});function Vp(i,e){let t=0;for(let n=1;n<se.length;n++)i.distanceTo(e.pos[n])<ds[n]&&ds[n]<ds[t]&&(t=n);return t}var Lh=new M,hc=new M;function Vs(i,e,t,n){let s=e.lengthSq(),r=se[i].radius,o=Math.max(s*Math.sqrt(s),r*r*r*.2);n.copy(e).multiplyScalar(-se[i].gm/o);for(let a of A1[i]){if(a===i)continue;hc.subVectors(t.pos[a],t.pos[i]),Lh.subVectors(hc,e);let l=Math.max(Lh.length(),se[a].radius*.5),c=hc.length(),u=se[a].gm;n.addScaledVector(Lh,u/(l*l*l)).addScaledVector(hc,-u/(c*c*c))}return n}var yi={main:[1,2.5,5,10,15,20,30,45,60,90],hover:[5,15,40,80,150,250,400,700,1200,2e3],cruise:Array.from({length:20},(i,e)=>1e4*Math.pow(10*299792458/1e4,e/19))},dc=1.5,Zt={name:"Petrel",mass:62e3,length:27,feet:[new M(0,-3.05,-8.2),new M(-4.1,-3.05,4.6),new M(4.1,-3.05,4.6)],hull:[new M(0,-.8,-13),new M(0,-1.5,-4),new M(0,-1.2,11),new M(-9,-.4,7),new M(9,-.4,7),new M(0,2.6,6)],twist:new M(.9,.6,1.8),spin:new M(.75,.5,1.5),hoverPush:28,sidePush:9,wing:165},ei=new M,Ao=new M,Hi=new M,E1=new M,Gp=new Xe,ti=new Xe,Dh=new M,Nh=new M,Uh=new M,Hp=new M,ni=new M,fs=new M,Fh=new M,fc=new M,Ar=new M,Oh=new M,bi=class i{ref=0;pos=new M;vel=new M;quat=new Xe;omega=new M;t=0;mode="main";level={main:4,hover:3,cruise:8};hold="steady";throttle=0;gearDown=!0;gear=1;landed=!1;parkPos=new M;parkQuat=new Xe;still=0;hullHealth=100;skin=280;heat=0;gForce=1;dynamic=0;crashed=null;cruiseSpeed=0;limitedBy=null;fx={main:0,lift:0,rcs:new M,boost:!1,contact:0,slip:0};around={body:se[0],alt:1e12,agl:1e12,up:new M(0,1,0),surfaceVel:new M,vSurf:0,climb:0,density:0,pressure:0,mach:0,soundSpeed:340,g:0};targetDir=null;mate=null;ride=new M;invincible=!1;events=[];sky=new us;ground;g={h:0,normal:new M(0,1,0),size:0};groundKnown=!1;constructor(e){this.ground=e}get body(){return se[this.ref]}get limit(){return yi[this.mode][this.level[this.mode]-1]}get forward(){return new M(0,0,-1).applyQuaternion(this.quat)}get upAxis(){return new M(0,1,0).applyQuaternion(this.quat)}setLevel(e){this.level[this.mode]=re(Math.round(e),1,yi[this.mode].length)}teleport(e,t,n,s,r){this.ref=e,this.pos.copy(t),this.vel.copy(n),this.quat.copy(s),this.omega.set(0,0,0),this.t=r,this.throttle=0,this.landed=!1,this.crashed=null,this.hullHealth=100,this.skin=280,this.heat=0,this.cruiseSpeed=0,this.still=0,this.mode="main",this.hold="steady",this.events.length=0,this.sky.t=NaN,this.sky.update(r),this.measure(),this.gear=this.gearDown?1:0}airVelocity(e){return e.crossVectors(this.sky.omega[this.ref],this.pos)}toBody(e,t){return t.copy(e).applyQuaternion(ti.copy(this.sky.rot[this.ref]).invert())}measure(){let e=this.around,t=this.body,n=this.pos.length();e.body=t,e.up.copy(this.pos).divideScalar(n||1);let s=t.radius;if(t.squash){let o=this.toBody(e.up,ei).y;s=t.radius/Math.sqrt(1-o*o+o*o/(t.squash*t.squash))}e.alt=n-s,this.groundKnown=t.kind==="rock"&&e.alt<Math.max(6e4,t.radius*.6)&&this.ground(this.ref,this.toBody(this.pos,ei),this.g),e.agl=this.groundKnown?e.alt-this.g.h:e.alt,e.surfaceVel.copy(this.vel).sub(this.airVelocity(ei)),e.vSurf=e.surfaceVel.length(),e.climb=e.surfaceVel.dot(e.up);let r=t.air;if(r&&e.alt<r.top){let o=Math.exp(-Math.max(-r.scaleHeight,e.alt)/r.scaleHeight);e.density=r.density*o,e.pressure=r.pressure*o,e.soundSpeed=Math.sqrt(1.35*(e.pressure*1e3)/Math.max(e.density,1e-12)),e.mach=e.vSurf/e.soundSpeed}else e.density=e.pressure=e.mach=0;e.g=Vs(this.ref,this.pos,this.sky,ei).length()}canCruise(){let e=this.around,t=this.body;if(this.landed)return"Take off first.";let n=this.cruiseFloor(t);return e.alt<n?`Climb above ${Math.round(n/1e3)} km to use the light drive.`:null}cruiseFloor(e){return e.air?e.air.top*(e.kind==="gas"?.6:1):e.radius<5e5?1500:12e3}setMode(e){if(e===this.mode)return null;if(e==="cruise"){let n=this.canCruise();if(n)return n;this.cruiseSpeed=Math.max(100,this.vel.length())}if(e==="hover"){let n=this.around;if(this.body.kind==="star")return"There is nothing to hover over here.";if(n.alt>Math.max(12e4,this.body.radius*.35))return`Too high to hover. Come closer to ${this.body.name}.`}let t=this.mode;return this.ride.set(0,0,0),this.mode=e,this.throttle=0,t==="cruise"&&this.leaveCruise(),this.events.push({type:"mode",value:0}),null}leaveCruise(){let e=this.body,t=this.pos.length(),n=this.forward,s=ei.copy(this.pos).divideScalar(t);if(this.cruiseSpeed=0,t>ds[this.ref]*.5&&this.ref!==0){this.vel.set(0,0,0);return}let r=n.addScaledVector(s,-n.dot(s));r.lengthSq()<.01&&r.crossVectors(this.sky.omega[this.ref],this.pos),r.lengthSq()<1e-20&&r.set(1,0,0).cross(s),this.vel.copy(r.normalize()).multiplyScalar(Math.sqrt(e.gm/t))}step(e,t,n){let s=e*t;if(this.events.length=0,this.gear+=re((this.gearDown?1:0)-this.gear,-e/2.2,e/2.2),this.fx.boost=n.boost,!this.crashed){if(this.landed)this.parked(s,n);else if(this.mode==="cruise")this.cruise(e,t,n);else if(this.turn(e,n),this.quiet(n)&&s>.05)this.coast(s);else{let r=this.around.agl<60||this.gear<1&&this.around.agl<40?.004166666666666667:.01,o=Math.max(1,Math.ceil(s/r)),a=this.t;for(let l=0;l<o&&!this.crashed&&!this.landed;l++)this.push(s/o,n,(l+1)/o===1||l%8===7,a+s*(l+1)/o)}this.sky.update(this.t),this.changeRef(),this.measure(),this.warm(s)}}quiet(e){return this.throttle===0&&!e.lift&&!e.side&&!e.boost&&this.mode==="main"&&this.around.density<1e-10&&this.around.agl>4e3}changeRef(){let e=ei.copy(this.pos).add(this.sky.pos[this.ref]),t=Vp(e,this.sky);t!==this.ref&&(ds[t]>ds[this.ref]&&this.pos.length()<ds[this.ref]*1.02||(this.pos.copy(e).sub(this.sky.pos[t]),this.vel.add(this.sky.vel[this.ref]).sub(this.sky.vel[t]),this.mode==="cruise"&&this.vel.copy(this.forward).multiplyScalar(this.cruiseSpeed),this.ref=t))}turn(e,t){let n=Math.abs(t.pitch)+Math.abs(t.yaw)+Math.abs(t.roll)>.02,s=ei.set(t.pitch*Zt.spin.x,-t.yaw*Zt.spin.y,-t.roll*Zt.spin.z),r=!0;if(n){if(this.mode==="hover"&&!t.roll){let a=Hi.copy(this.around.up).applyQuaternion(ti.copy(this.quat).invert()),l=t.yaw*.3*re(this.around.vSurf/60,0,1);s.z=re((Math.atan2(-a.x,a.y)-l)*2.2,-1,1)}}else{let a=this.holdDirection(Ao);a?this.aim(a,s):this.mode==="hover"&&this.fx.contact&&this.throttle<.02&&t.lift<=0?r=!1:this.mode==="hover"?this.level3(s):this.hold==="free"?r=!1:this.around.density>1e-9&&s.add(Hi.crossVectors(this.pos,this.vel).divideScalar(this.pos.lengthSq()).applyQuaternion(ti.copy(this.quat).invert()))}let o=this.fx.rcs;o.set(0,0,0);for(let a of["x","y","z"]){let l=Zt.twist[a]*e,c=n||r?re(s[a]-this.omega[a],-l,l):0;this.omega[a]+=c,o[a]=l>0?c/l:0}this.spin(e)}spin(e){let t=this.omega.length();t>1e-7&&this.quat.multiply(Gp.setFromAxisAngle(Hi.copy(this.omega).divideScalar(t),t*e)).normalize()}aim(e,t,n){let s=Hi.copy(e).applyQuaternion(ti.copy(this.quat).invert()),r=Math.acos(re(-s.z,-1,1)),o=Math.hypot(s.x,s.y),a=(u,f,p)=>Math.sign(u)*Math.min(p,Math.sqrt(2*f*.55*Math.abs(u)),Math.abs(u)*2.6),l=o>1e-6?s.y/o*r:r>1?r:0,c=o>1e-6?-s.x/o*r:0;if(t.set(a(l,Zt.twist.x,Zt.spin.x),a(c,Zt.twist.y,Zt.spin.y),0),n&&r<.5){let u=Hi.copy(n).applyQuaternion(ti);t.z=a(Math.atan2(-u.x,u.y),Zt.twist.z,Zt.spin.z*.6)}}level3(e){let t=Hi.copy(this.around.up).applyQuaternion(ti.copy(this.quat).invert()),n=Math.atan2(-t.x,t.y),s=Math.atan2(-t.z,Math.hypot(t.x,t.y));e.z=re(n*2,-.9,.9),e.x=this.throttle<.02||this.around.agl<25?re(-s*1.6,-.5,.5):0}holdDirection(e){let t=this.around.alt>4e4||!this.body.air,n=t&&this.mode==="main"?this.vel:this.around.surfaceVel;switch(this.hold){case"prograde":case"retrograde":return n.lengthSq()<.25?null:e.copy(n).normalize().multiplyScalar(this.hold==="prograde"?1:-1);case"normal":case"antinormal":return e.crossVectors(this.pos,this.vel).normalize().multiplyScalar(this.hold==="normal"?1:-1);case"out":return e.copy(this.around.up);case"in":return e.copy(this.around.up).negate();case"level":return e.copy(n.lengthSq()>100?n:this.forward),e.addScaledVector(this.around.up,-e.dot(this.around.up)),e.lengthSq()>1e-6?e.normalize():null;case"target":return this.targetDir?e.copy(this.targetDir):null;default:return null}}acc=new M;push(e,t,n,s){this.t=s,n?this.sky.update(s):this.around.agl<100&&this.sky.turn(this.ref,s);let r=this.around,o=r.up.copy(this.pos).normalize(),a=this.acc;Vs(this.ref,this.pos,this.sky,a);let l=E1.copy(a),c=this.airVelocity(ei),u=Ao.copy(this.vel).sub(c),f=Hi.set(0,0,0),p=t.boost?dc:1;if(this.mode==="main"){let d=t.boost?dc:this.throttle;if(this.fx.main=kn(6,e)*(Math.min(1,d)*(.35+.65*Math.sqrt(this.limit/90))-this.fx.main)+this.fx.main,f.set(t.side*(this.mate?2:Zt.sidePush),t.lift*(this.mate?2:14),-d*this.limit).applyQuaternion(this.quat),this.fx.lift=Math.abs(t.lift)*.5,t.brake){let m=this.mate?ni.copy(this.vel).sub(this.mate.vel):ni.copy(u);(this.mate||r.agl<2e4)&&f.addScaledVector(m,-re(Zt.sidePush/Math.max(m.length(),.001),0,1.5))}}else{let d=ni.set(0,0,-1).applyQuaternion(this.quat),m=r.agl,_=this.limit*p,g=Math.max(6,25+m*1.1),h=fs.copy(d).multiplyScalar((t.boost?1:this.throttle)*Math.min(_,g));h.addScaledVector(Fh.set(1,0,0).applyQuaternion(this.quat),t.side*Math.min(20,3+m*.2));let v=2.5+Math.max(0,m)*.22,b=t.lift*(t.lift>0?re(v,2.5,260)*re(this.limit/150,1,4):Math.min(v,Math.sqrt(60*Math.max(m,1))+2.5,260*re(this.limit/250,1,6))),y=h.dot(o)+b,w=-(.9+Math.max(0,m-ps)*.42);y<w&&(b+=w-y),h.addScaledVector(o,b);let S=this.throttle<.02&&t.lift<=0&&!t.side&&m<ps+.35,x=h.sub(u).multiplyScalar(S?0:1.7),T=Zt.hoverPush*(1+Math.min(2,this.limit/500))*p;x.length()>T&&x.setLength(T),S&&x.addScaledVector(o,-.6-r.g*.35),f.copy(x).sub(l),f.length()>3*T+r.g&&f.setLength(3*T+r.g);let I=Math.max(0,f.dot(d));this.fx.main+=kn(5,e)*(re(I/40+this.throttle*.25,0,1)-this.fx.main),this.fx.lift+=kn(8,e)*(re(f.dot(o)/Math.max(r.g,1)*.45+.15,.1,1)-this.fx.lift)}if(r.density=this.body.air&&this.pos.length()-this.body.radius<this.body.air.top?this.body.air.density*Math.exp(-Math.max(-this.body.air.scaleHeight,r.alt)/this.body.air.scaleHeight):0,r.density>1e-9){let d=u.length();ni.copy(u).applyQuaternion(ti.copy(this.quat).invert());let m=.5*r.density*d/Zt.mass,_=re((d/r.soundSpeed-.8)/.4,0,1);fs.set(-ni.x*m*90,-ni.y*m*Zt.wing*(4.2-2.4*_),-ni.z*m*(3.4+6*_+this.gear*6));let g=d/e/2;if(fs.length()>g&&fs.setLength(g),this.mode!=="hover"){f.add(fs.applyQuaternion(this.quat));let h=re(m*5,0,1.2)*e;d>20&&(this.omega.x+=re(ni.y/d,-1,1)*h*-.35,this.omega.y+=re(ni.x/d,-1,1)*h*-.6)}else f.addScaledVector(fs.applyQuaternion(this.quat),.06);this.dynamic=.5*r.density*d*d}else this.dynamic=0;this.groundKnown&&this.pos.length()-this.body.radius-this.g.h<45&&this.touch(e,f,u,t),a.add(f),this.gForce+=kn(9,e)*(f.length()/Ah-this.gForce),this.vel.addScaledVector(a,e),this.pos.addScaledVector(this.vel,e)}touch(e,t,n,s){let r=this.sky.rot[this.ref],o=Fh.set(0,0,0),a=0,l=0,c=fc.copy(this.omega).applyQuaternion(this.quat),u=(d,m,_)=>{let g=ni.copy(d);g.y+=_,g.applyQuaternion(this.quat);let h=fs.copy(this.pos).add(g),v=h.length();if(!this.ground(this.ref,this.toBody(h,Ar),this.g))return;let b=this.body.radius+this.g.h-v;if(b<=0)return;let y=Ar.copy(this.g.normal).applyQuaternion(r),w=Oh.copy(c).cross(g).add(n),S=-w.dot(y);S>l&&(l=S),m?a++:S>1.5&&this.damage((S-1.5)*2.2,"scrape"),b>1.2&&this.pos.addScaledVector(y,b-1.2);let x=m?55:90,T=m?11:13,I=Math.max(0,Math.min(b,.8)*x+S*T),R=y.multiplyScalar(I),P=w.addScaledVector(this.g.normal.clone().applyQuaternion(r),S),U=P.length();U>1e-4&&R.addScaledVector(P,-Math.min(I*.85,U/e*.3)/U),t.add(R),o.add(g.cross(R))},f=(1-this.gear)*1.5;if(this.gear>.6)for(let d of Zt.feet)u(d,!0,f);for(let d of Zt.hull)u(d,!1,0);l>9&&this.damage((l-9)*4.5,"touchdown"),l>38&&!this.invincible&&this.crash(`The ship hit the ground at ${Math.round(l)} m/s.`),a||l>0?(this.fx.contact===0&&l>.25&&this.events.push({type:"touchdown",value:l}),this.fx.contact=1,o.applyQuaternion(ti.copy(this.quat).invert()),this.omega.x+=o.x*e*.022,this.omega.y+=o.y*e*.012,this.omega.z+=o.z*e*.03,this.omega.multiplyScalar(1-2.2*e)):this.fx.contact=0;let p=a>=2&&this.throttle<.02&&s.lift<=0&&!s.side&&!s.boost&&n.length()<.45&&this.omega.length()<.08;this.still=p?this.still+e:0,this.still>.35&&this.park(),this.ground(this.ref,this.toBody(this.pos,Ar),this.g)}park(){this.landed=!0,this.still=0,this.sky.update(this.t),ti.copy(this.sky.rot[this.ref]).invert(),this.parkPos.copy(this.pos).applyQuaternion(ti),this.parkQuat.copy(ti).multiply(this.quat),this.omega.set(0,0,0)}parked(e,t){this.t+=e,this.sky.update(this.t);let n=this.sky.rot[this.ref];if(this.ground(this.ref,this.parkPos,this.g)){let s=this.body.radius+this.g.h+ps,r=this.parkPos.length();this.parkPos.multiplyScalar(1+(s-r)*(Math.abs(s-r)<60?.2:1)/r);let o=this.g.normal,a=ei.set(0,1,0).applyQuaternion(this.parkQuat);a.angleTo(o)<.7&&this.parkQuat.premultiply(Gp.setFromUnitVectors(a,Ao.copy(a).lerp(o,.1).normalize())).normalize()}this.pos.copy(this.parkPos).applyQuaternion(n),this.quat.copy(n).multiply(this.parkQuat),this.airVelocity(this.vel),this.fx.main+=(0-this.fx.main)*.1,this.fx.lift+=(0-this.fx.lift)*.1,this.fx.rcs.set(0,0,0),this.gForce+=.1*(this.around.g/Ah-this.gForce),this.fx.contact=1,(t.lift>0||this.throttle>.02||t.boost)&&(this.landed=!1,this.mode!=="hover"&&t.lift>0&&(this.mode="hover"),this.pos.addScaledVector(this.around.up,.02),this.events.push({type:"liftoff",value:0}))}skyB=new us;mid=new us;coast(e){this.fx.main*=.9,this.fx.lift*=.9,this.gForce+=(0-this.gForce)*.1,this.dynamic=0;let t=this.t;this.sky.update(t);let n=e>2;n&&this.skyB.update(t+e);let s=0,r=this.body.radius+(this.body.air?this.body.air.top:this.body.kind==="rock"?9e3:0);for(;s<e-1e-9;){let o=this.pos.length(),a=Math.min(e-s,Math.max(.05,.012*Math.sqrt(o*o*o/this.body.gm))),l=c=>{if(!n)return this.sky;let u=(s+a*c)/e;for(let f=0;f<se.length;f++)this.mid.pos[f].lerpVectors(this.sky.pos[f],this.skyB.pos[f],u);return this.mid};if(Vs(this.ref,this.pos,l(0),Dh),Vs(this.ref,ni.copy(this.pos).addScaledVector(this.vel,a/2),l(.5),Nh),fc.copy(this.vel).addScaledVector(Dh,a/2),Vs(this.ref,fs.copy(this.pos).addScaledVector(fc,a/2),l(.5),Uh),Ar.copy(this.vel).addScaledVector(Nh,a/2),Vs(this.ref,Fh.copy(this.pos).addScaledVector(Ar,a),l(1),Hp),Oh.copy(this.vel).addScaledVector(Uh,a),this.pos.addScaledVector(this.vel,a/6).addScaledVector(fc,a/3).addScaledVector(Ar,a/3).addScaledVector(Oh,a/6),this.vel.addScaledVector(Dh,a/6).addScaledVector(Nh,a/3).addScaledVector(Uh,a/3).addScaledVector(Hp,a/6),s+=a,this.t=t+s,this.pos.length()<r)break}}static REACT=2.6;cruise(e,t,n){this.turn(e,n);let s=Math.max(1,Math.ceil(t)),r=e*t/s;for(let o=0;o<s;o++){let a=ei.set(0,0,-1).applyQuaternion(this.quat),l=n.boost?dc:this.throttle,c=1/0;this.limitedBy=null;let u=Ao.copy(this.pos).add(this.sky.pos[this.ref]);for(let g=0;g<se.length;g++){let h=se[g],v=Hi.copy(u).sub(this.sky.pos[g]),b=v.length(),y=b-h.radius*1,w=v.dot(a)/b,S=Math.max(1500,y/(i.REACT*(w>0?1-.72*w:1)));S<c&&(c=S,this.limitedBy=h.name)}let f=this.limit*l,p=Math.max(1,Math.min(f,c*(n.boost?dc:1)));f<=c&&(this.limitedBy=null);let d=p>this.cruiseSpeed?1.5:3.2;this.cruiseSpeed=Math.max(1,this.cruiseSpeed)*Math.pow(p/Math.max(1,this.cruiseSpeed),kn(d,r)),p<=1.01&&this.cruiseSpeed<30&&(this.cruiseSpeed=0),this.vel.copy(a).multiplyScalar(this.cruiseSpeed),this.pos.addScaledVector(this.vel,r).addScaledVector(this.ride,r),this.t+=r;let m=this.body.radius+this.cruiseFloor(this.body)*.8;if(this.pos.length()<m){this.pos.setLength(m),this.sky.update(this.t),this.measure(),this.mode="main",this.throttle=0,this.leaveCruise(),this.events.push({type:"mode",value:1});break}}this.fx.main+=(re(.4+.5*this.throttle,0,1)-this.fx.main)*.1,this.fx.lift*=.9,this.gForce+=(0-this.gForce)*.1,this.dynamic=0}warm(e){let t=this.around,n=this.mode==="cruise"?0:t.vSurf;this.heat=t.density>0?174e-6*Math.sqrt(t.density/.9)*n*n*n:0;let s=ei.copy(this.pos).add(this.sky.pos[this.ref]).length(),r=3828e23/(4*Math.PI*s*s)*.09,o=Math.pow((this.heat+r+90)/(.85*567e-10),.25);this.skin+=(o-this.skin)*kn(o>this.skin?.5:.12,Math.min(e,5));let a=t.surfaceVel.lengthSq()>1?Ao.copy(t.surfaceVel).normalize().dot(Hi.set(0,-1,0).applyQuaternion(this.quat)):0,l=1450+850*re(a*1.7+.15,0,1);this.skin>l&&!this.invincible&&(this.hullHealth-=(this.skin-l)/100*1.2*Math.min(e,1),this.events.push({type:"heat",value:this.skin}),this.hullHealth<=0&&this.crash("The hull burned through. Keep the dark belly towards the flow, and slow down higher up.")),this.body.kind==="gas"&&t.alt<-t.body.air.scaleHeight*2&&!this.invincible&&this.crash(`${this.body.name}'s air crushed the ship. There is no ground here to land on.`),this.body.kind==="star"&&t.alt<this.body.radius*.02&&!this.invincible&&this.crash("The ship evaporated in the Sun.")}damage(e,t){this.invincible||(this.hullHealth-=e,t==="scrape"&&this.events.push({type:t,value:e}),this.hullHealth<=0&&this.crash("The hull broke apart on the ground."))}crash(e){this.crashed||this.invincible||(this.crashed=e,this.hullHealth=0,this.events.push({type:"crash",value:1}))}},ps=3.03;var Wp={off:"",climb:"Climbing",turn:"Turning",travel:"Travelling",approach:"Approaching",descend:"Coming down",land:"Landing",orbit:"Entering orbit",brake:"Slowing down"},pn=new M,R1=new M,Tn=new M,Eo=new M,Er=class i{phase="off";goal=null;here=!1;message=null;ship;constructor(e){this.ship=e}get on(){return this.phase!=="off"}stop(e=null){this.phase="off",this.here=!1,this.message=e}static locate(e,t,n){return n.copy(e.sky.pos[t.body]).sub(e.sky.pos[e.ref]).sub(e.pos),t.kind==="station"&&e.mate?n.copy(e.mate.pos).sub(e.pos).length():(t.kind==="site"&&n.add(hs(t.site.lat,t.site.lon,Tn).applyQuaternion(e.sky.rot[t.body]).multiplyScalar(se[t.body].radius+(t.body===e.ref?e.around.alt-e.around.agl:0))),n.length())}goTo(e){let t=this.ship;if(t.crashed)return null;this.goal=e,this.here=!1;let n=se[e.body];return e.kind==="body"&&e.body===t.ref&&!t.landed&&t.around.alt<n.radius*1.2&&t.mode!=="cruise"?t.mode==="hover"||t.around.alt<t.cruiseFloor(n)?(this.phase="climb",null):`You are already at ${e.name}.`:(this.phase=t.canCruise()?"climb":"turn",e.kind==="site"&&e.body===t.ref&&t.around.alt<Math.max(6e4,n.radius*.1)&&i.locate(t,e,pn)<6e4&&(this.phase="descend"),null)}landHere(){let e=this.ship;if(e.landed)return"You are already on the ground.";if(e.body.kind!=="rock")return`${e.body.name} has no ground to land on.`;let t=e.setMode("hover");return t||(this.here=!0,this.goal=null,this.phase="land",null)}point(e,t,n){let s=this.ship,r=R1;return s.aim(e,r,n),t.pitch=r.x/.75,t.yaw=-r.y/.5,t.roll=-r.z/1.5,Math.abs(t.pitch)+Math.abs(t.yaw)+Math.abs(t.roll)<.021&&(t.yaw=.021),Eo.set(0,0,-1).applyQuaternion(s.quat).angleTo(e)}course(e,t){let n=this.ship,s=i.locate(n,e,t);t.divideScalar(s);for(let r=0;r<se.length;r++){let o=se[r];Tn.copy(n.sky.pos[r]).sub(n.sky.pos[n.ref]).sub(n.pos);let a=Tn.length(),l=o.radius*(r===0?2.5:1.12)+(r===e.body?0:3e4);if(r===e.body&&e.kind==="body"||a>s*1.001+(r===e.body?o.radius:0))continue;Tn.divideScalar(a);let c=a>l?Math.asin(l/a):Math.PI/2+.12,u=t.angleTo(Tn);if(!(r===e.body&&u<c&&s<a)&&u<c){let f=Eo.copy(t).addScaledVector(Tn,-t.dot(Tn));f.lengthSq()<1e-10&&f.set(0,1,0).cross(Tn),t.copy(Tn).multiplyScalar(Math.cos(c)).addScaledVector(f.normalize(),Math.sin(c))}}return s}update(e){let t=this.ship;if(!this.on)return;if(t.crashed)return this.stop();let n=this.goal;switch(this.phase){case"climb":{if(!t.canCruise()||!t.landed&&t.mode==="main"&&t.around.alt>t.cruiseFloor(t.body)){this.phase="turn";break}if(t.landed){e.lift=1;break}if(t.mode!=="hover"){let o=t.setMode("hover");if(o)return this.stop(o)}if(t.level.hover=yi.hover.length,t.gearDown=t.around.agl<60,t.around.agl<250){e.lift=1,t.throttle=0;break}let r=this.point(pn.copy(t.around.up).addScaledVector(Eo.set(0,0,-1).applyQuaternion(t.quat).addScaledVector(t.around.up,-Eo.dot(t.around.up)).normalize(),.35).normalize(),e);t.throttle=r<.5?1:0,e.lift=r<.5?0:1;break}case"turn":{if(!n)return this.stop();if(t.mode==="hover"&&t.setMode("main"),t.throttle=0,this.course(n,pn),this.point(pn,e)<.06){if(t.setMode("cruise")){this.phase="climb";break}this.phase="travel"}break}case"travel":{if(!n)return this.stop();if(t.mode!=="cruise")return this.stop("Light drive switched off.");let s=this.course(n,pn),r=this.point(pn,e);t.level.cruise=yi.cruise.length;let o=se[n.body].radius;if(t.throttle=r>.35?2e-4:r>.05?.2:1,n.kind==="body"&&se[n.body].id==="saturn"&&s<o*400){let a=Tn.set(0,1,0).applyQuaternion(t.sky.rot[n.body]),l=a.dot(t.sky.pos[n.body])<0?1:-1,c=new M().copy(t.pos).add(t.sky.pos[t.ref]).sub(t.sky.pos[n.body]);c.addScaledVector(a,-c.dot(a)).normalize().addScaledVector(a,l*.42).normalize().multiplyScalar(o*3.1);let u=c.add(t.sky.pos[n.body]).sub(t.sky.pos[t.ref]).sub(t.pos),f=u.length(),p=this.point(u.divideScalar(f),e);t.throttle=p>.35?2e-4:Math.min(1,Math.max(2e3,f/bi.REACT)/t.limit),f<o*.02&&(t.setMode("main"),t.hold="in",this.stop("Arrived at Saturn. You are in orbit above the rings."))}else if(n.kind==="body"){let a=o+Math.max(t.cruiseFloor(se[n.body])*1.6,o*(se[n.body].kind==="star"?2.4:.32)),l=s-a,c=Math.max(400,l/bi.REACT);t.throttle=Math.min(t.throttle,c/t.limit),(l<Math.max(1500,o*.004)||t.around.alt+o<a&&t.ref===n.body)&&(t.setMode("main"),this.stop(`Arrived at ${n.name}. You are in orbit.`))}else if(n.kind==="station"){let a=t.mate;if(!a){if(t.ref===n.body&&t.around.alt<3e6)return this.stop("The station is out of reach.");t.throttle=Math.min(t.throttle,Math.max(400,s-75e5)/bi.REACT/t.limit);break}t.ride.copy(a.vel);let l=s-420;t.throttle=Math.min(t.throttle,Math.max(12,l/bi.REACT)/t.limit),l<15&&(t.setMode("main"),t.vel.copy(a.vel),this.stop("You are beside the station and moving with it. Dock by hand."))}else if(t.ref===n.body){let a=t.cruiseFloor(se[n.body]),l=hs(n.site.lat,n.site.lon,Tn).applyQuaternion(t.sky.rot[n.body]).multiplyScalar(o+a*1.25).sub(t.pos),c=l.length();if(c<Math.max(o*1.5,a*6)){l.divideScalar(c);let u=this.point(l,e),f=Math.max(300,c/bi.REACT);t.throttle=u>.5?2e-4:Math.min(1,f/t.limit)}if(c<Math.max(2500,a*.12)||t.around.alt<a*1.3&&c<a*1.5){t.setMode("main"),t.vel.copy(t.airVelocity(Tn));let u=t.setMode("hover");if(u)return this.stop(u);this.phase="descend"}}break}case"descend":case"land":this.landing(e,n);break;default:this.stop()}}flatTo(e){i.locate(this.ship,e,pn);let t=this.ship.around.up;return pn.addScaledVector(t,-pn.dot(t)).length()}landing(e,t){let n=this.ship,s=n.around.up,r=n.around.agl;if(n.landed){if(!this.here&&t&&this.flatTo(t)>60){e.lift=1;return}return this.stop(this.here||!t?"Touchdown.":`Touchdown at ${t.name}.`)}if(n.mode!=="hover"){let l=n.setMode("hover");if(l)return this.stop(l)}n.level.hover=yi.hover.length,r<220&&(n.gearDown=!0);let o=0;pn.set(0,0,0),!this.here&&t&&(o=this.flatTo(t));let a=Eo.set(0,0,-1).applyQuaternion(n.quat);if(o>60){let l=pn.divideScalar(o),c=Math.acos(re(a.clone().addScaledVector(s,-a.dot(s)).normalize().dot(l),-1,1));this.point(l,e,s);let u=Math.min(2e3,Math.sqrt(18*o)*.8,20+r*.9);n.throttle=c<.4?re(u/Math.min(n.limit,Math.max(6,25+r*1.1)),0,1):0;let f=Math.max(40,Math.min(o*.5,6e4));e.lift=re((f-r)/Math.max(60,f*.35),-1,.7),r<0&&(e.lift=1)}else{if(n.throttle=0,o>1.5){let l=Tn.set(1,0,0).applyQuaternion(n.quat);e.side=re(pn.dot(l)/12*1,-1,1);let c=pn.dot(a);n.throttle=re(c/14,0,1)*re(6/Math.min(n.limit,Math.max(6,25+r*1.1)),0,1),c<-4&&this.point(pn.clone().normalize(),e,s)}r<ps+.8&&(e.side=0,n.throttle=0),e.lift=r>ps+.3?-1:0}}},ii=i=>({kind:"body",body:at[i],name:se[at[i]].name}),Bn=i=>({kind:"site",body:at[i.body],name:i.name,site:i});var ms=[{id:"apollo17",name:"Taurus-Littrow",body:"moon",lat:20.1905,lon:30.7723,note:"Apollo 17, 1972. The last people on the Moon worked in this valley.",base:!0},{id:"apollo11",name:"Tranquility Base",body:"moon",lat:.6741,lon:23.473,note:"Apollo 11, 1969. The first footprints on another world."},{id:"hadley",name:"Hadley Rille",body:"moon",lat:26.1322,lon:3.6339,note:"Apollo 15, 1971. A lava channel 300 m deep below 4 km mountains."},{id:"tycho",name:"Tycho crater",body:"moon",lat:-43.05,lon:-11,note:"An 85 km crater with a 1.6 km mountain in the middle."},{id:"copernicus",name:"Copernicus crater",body:"moon",lat:9.3,lon:-20.2,note:"Terraced walls almost 4 km high."},{id:"ksc",name:"Cape Canaveral",body:"earth",lat:28.6084,lon:-80.6043,note:"Launch Complex 39A, where Apollo 11 left for the Moon.",base:!0},{id:"algiers",name:"Algiers",body:"earth",lat:36.72,lon:3.09,note:"The white city on the Mediterranean coast."},{id:"lagos",name:"Lagos",body:"earth",lat:6.5,lon:3.35,note:"The largest city in Africa, on the Gulf of Guinea."},{id:"eclipse",name:"Eclipse path, Spain",body:"earth",lat:42.6,lon:-4.4,note:"In the middle of the Moon's shadow on 12 August 2026."},{id:"everest",name:"Mount Everest",body:"earth",lat:27.96,lon:86.83,note:"The highest mountain on Earth, 8,849 m."},{id:"canyon",name:"Grand Canyon",body:"earth",lat:36.1,lon:-112.09,note:"Carved 1.8 km deep by the Colorado River."},{id:"richat",name:"Eye of the Sahara",body:"earth",lat:21.124,lon:-11.4,note:"Rings of rock 40 km wide that astronauts use as a landmark."},{id:"jezero",name:"Jezero crater",body:"mars",lat:18.4447,lon:77.4508,note:"The Perseverance rover landed here in 2021, beside an ancient river delta.",base:!0},{id:"gale",name:"Gale crater",body:"mars",lat:-4.5895,lon:137.4417,note:"The Curiosity rover landed here in 2012, at the foot of Mount Sharp."},{id:"olympus",name:"Olympus Mons",body:"mars",lat:18.35,lon:-133.1,note:"The summit crater of the tallest volcano known, 21 km up."},{id:"valles",name:"Valles Marineris",body:"mars",lat:-9.8,lon:-71.5,note:"A canyon up to 7 km deep and as long as the United States is wide."},{id:"occator",name:"Occator crater",body:"ceres",lat:19.6,lon:-120.7,note:"Bright salt left behind by brine from below."},{id:"pluto",name:"Sputnik Planitia",body:"pluto",lat:24,lon:176,note:"A glacier of frozen nitrogen: the heart of Pluto."}],zn=i=>ms.find(e=>e.id===i);var Yp=new Float64Array(1),qp=new Int32Array(Yp.buffer);function $p(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t=i.getIndex(),n=Object.values(i.attributes),s=0;for(let S of n)s+=S.itemSize;let r=n.length>0?n[0].count:0,o=t?t.count:r,a=e*.5,l=Math.pow(10,Math.log10(1/e)),c=a*l,u=new Float64Array(r*s),f=0;for(let S of n){let x=S.itemSize;for(let T=0;T<r;T++)for(let I=0;I<x;I++){let R=Math.trunc(S.getComponent(T,I)*l+c)+0;u[T*s+f+I]=R===R?R:.5}f+=x}let p=1;for(;p<r*2;)p<<=1;let d=p-1,m=new Uint32Array(p).fill(4294967295),_=new Uint32Array(r).fill(4294967295),g=new Uint32Array(r),h=new Uint32Array(o),v=0;for(let S=0;S<o;S++){let x=t?t.getX(S):S,T=_[x];if(T===4294967295){let I=x*s,R=-2128831035;for(let U=0;U<s;U++)Yp[0]=u[I+U],R^=qp[0]^qp[1],R=Math.imul(R,2654435761),R^=R>>>16;R=Math.imul(R,2246822507),R^=R>>>13,R=Math.imul(R,3266489909),R^=R>>>16;let P=R&d;for(;;){let U=m[P];if(U===4294967295){g[v]=x,T=v++,m[P]=x;break}let D=U*s,k=!0;for(let G=0;G<s;G++)if(u[D+G]!==u[I+G]){k=!1;break}if(k){T=_[U];break}P=P+1&d}_[x]=T}h[S]=T}let b=g.subarray(0,v),y=new Map,w=i.clone();for(let S in i.attributes)w.setAttribute(S,Xp(i.attributes[S],b,y));for(let S in i.morphAttributes)w.morphAttributes[S]=i.morphAttributes[S].map(x=>Xp(x,b,y));return w.setIndex(v>65535?new Ns(h.buffer,1):new Ds(h,1)),w}function Xp(i,e,t=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,o=n?t.get(s):void 0;if(o===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let u=0;u<r;u++)l[c*r+u]=s.array[e[c]*r+u];o=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),o.setUsage(s.usage),n&&t.set(s,o)}let a=n?new i.constructor(o,i.itemSize,i.offset,i.normalized):o;return a.name=i.name,n||(a.gpuType=i.gpuType),a}function gs(i,e,t,n){let s=Math.imul(i,668265261)^Math.imul(e,374761393)^Math.imul(t,2654435761)^Math.imul(n,2246822507);return s=Math.imul(s^s>>>15,739982445),s=Math.imul(s^s>>>12,695872825),(s^s>>>15)>>>0}var C1=[1,-1,1,-1,1,-1,1,-1,0,0,0,0,1,-1,0,0],P1=[1,1,-1,-1,0,0,0,0,1,-1,1,-1,1,1,-1,-1],I1=[0,0,0,0,1,1,-1,-1,1,1,-1,-1,0,0,1,-1],vs=(i,e,t,n)=>(i&=15,C1[i]*e+P1[i]*t+I1[i]*n);function kh(i,e,t,n){let s=Math.floor(i),r=Math.floor(e),o=Math.floor(t);i-=s,e-=r,t-=o;let a=i*i*i*(i*(i*6-15)+10),l=e*e*e*(e*(e*6-15)+10),c=t*t*t*(t*(t*6-15)+10),u=vs(gs(s,r,o,n),i,e,t),f=vs(gs(s+1,r,o,n),i-1,e,t),p=vs(gs(s,r+1,o,n),i,e-1,t),d=vs(gs(s+1,r+1,o,n),i-1,e-1,t),m=vs(gs(s,r,o+1,n),i,e,t-1),_=vs(gs(s+1,r,o+1,n),i-1,e,t-1),g=vs(gs(s,r+1,o+1,n),i,e-1,t-1),h=vs(gs(s+1,r+1,o+1,n),i-1,e-1,t-1),v=u+(f-u)*a,b=p+(d-p)*a,y=m+(_-m)*a,w=g+(h-g)*a,S=v+(b-v)*l;return S+(y+(w-y)*l-S)*c}function Ro(i){let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Rr=[[[1,0,0],[0,0,-1],[0,1,0]],[[-1,0,0],[0,0,1],[0,1,0]],[[0,1,0],[1,0,0],[0,0,-1]],[[0,-1,0],[1,0,0],[0,0,1]],[[0,0,1],[1,0,0],[0,1,0]],[[0,0,-1],[-1,0,0],[0,1,0]]],At=32,si=65;function pc(i,e,t,n){let[s,r,o]=Rr[i],a=Math.tan(e*Math.PI/4),l=Math.tan(t*Math.PI/4),c=1/Math.sqrt(1+a*a+l*l);return n[0]=(s[0]+a*r[0]+l*o[0])*c,n[1]=(s[1]+a*r[1]+l*o[1])*c,n[2]=(s[2]+a*r[2]+l*o[2])*c,n}function Zp(i,e,t,n){let s=Math.abs(i),r=Math.abs(e),o=Math.abs(t),a=s>=r&&s>=o?i>0?0:1:r>=o?e>0?2:3:t>0?4:5,[l,c,u]=Rr[a],f=i*l[0]+e*l[1]+t*l[2];return n[0]=Math.atan((i*c[0]+e*c[1]+t*c[2])/f)*4/Math.PI,n[1]=Math.atan((i*u[0]+e*u[1]+t*u[2])/f)*4/Math.PI,a}var Cr=(i,e)=>i*Math.PI/2/2**e;var Si=`
#include <common>
#include <logdepthbuf_pars_vertex>
`,Mi=`
#include <logdepthbuf_vertex>
`,wi=`
#include <common>
#include <logdepthbuf_pars_fragment>
`,Ti=`
#include <logdepthbuf_fragment>
`,Co=`
uniform float uNear, uFar, uLogDepth;
float viewDepth(float d){
  if (uLogDepth > 0.) return d >= 1. ? 1e20 : exp2(d * 2. / uLogDepth) - 1.;
  return d <= 0. ? 1e20 : uNear * uFar / (uNear + d * (uFar - uNear));
}
`,mn=`
float hash12(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float hash13(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
vec3 hash33(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
float vnoise(vec3 p){
  vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(mix(hash13(i), hash13(i + vec3(1,0,0)), f.x), mix(hash13(i + vec3(0,1,0)), hash13(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(hash13(i + vec3(0,0,1)), hash13(i + vec3(1,0,1)), f.x), mix(hash13(i + vec3(0,1,1)), hash13(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float fbm(vec3 p){ float a = .5, s = 0.; for (int i = 0; i < 5; i++) { s += a * vnoise(p); p = p * 2.03 + 17.1; a *= .5; } return s; }
`,Ai=`
uniform vec4 uAir;       // on, ground radius, top radius, eclipse factor for the whole sky
uniform vec3 uAirCenter; // planet centre from the camera
uniform vec3 uRay, uMie, uMieAbs, uMieG, uOzone;
uniform vec2 uAirH;      // Rayleigh and Mie scale heights
uniform sampler2D tTransmit, tMulti, tSkyLight;
const float PI_ = 3.14159265359;

vec3 airExtinct(float h, out vec3 sR, out vec3 sM){
  sR = uRay * exp(-h / uAirH.x); sM = uMie * exp(-h / uAirH.y);
  return sR + sM + uMieAbs * exp(-h / uAirH.y) + uOzone * max(0., 1. - abs(h - 25.) / 15.);
}
vec2 transUV(float r, float mu){
  float b = uAir.y, t = uAir.z, H = sqrt((t - b) * (t + b)), rho = sqrt(max(0., (r - b) * (r + b)));
  float d = max(0., -r * mu + sqrt(max(0., r * r * (mu * mu - 1.) + t * t)));
  float lo = t - r, hi = rho + H;
  return vec2((d - lo) / max(hi - lo, 1e-4), rho / H);
}
/** Share of the Sun's disc above the ground horizon, 0 to 1. */
float sunUp(float r, float mu, float sunSize){
  float h = -sqrt(max(0., (r - uAir.y) * (r + uAir.y))) / r;
  return smoothstep(h - sunSize, h + sunSize, mu);
}
uniform float uSunSize; // angular radius of the Sun, radians
vec3 toSun(float r, float mu){
  if (r > uAir.z) { // above the air: the path may still dip through it
    float b = r * mu, q = b * b - (r - uAir.z) * (r + uAir.z);
    if (mu > 0. || q < 0.) return vec3(1.);
    float s = -b - sqrt(q), nr = uAir.z; mu = (r * mu + s) / nr; r = nr - 1e-3;
  }
  return texture(tTransmit, transUV(max(r, uAir.y), mu)).rgb * sunUp(r, mu, uSunSize);
}
float phaseR(float c){ return .0596831 * (1. + c * c); }
vec3 phaseM(float c){ vec3 g = uMieG, g2 = g * g; return .1193662 * (1. - g2) * (1. + c * c) / ((2. + g2) * pow(1. + g2 - 2. * g * c, vec3(1.5))); }
/** Light from the whole sky falling on level ground. */
vec3 skyLight(float mu, float h){ return texture(tSkyLight, vec2(mu * .5 + .5, .5)).rgb * exp(-max(h, 0.) / uAirH.x * .8); }
`,mc=`
uniform vec4 uBlock[4];
uniform float uSunAng;
float sunSeen(vec3 pKm, vec3 L){
  float s = 1.;
  for (int i = 0; i < 4; i++) {
    if (uBlock[i].w <= 0.) continue;
    vec3 d = uBlock[i].xyz - pKm; float l = length(d), c = dot(d, L);
    if (c <= 0. || l < uBlock[i].w) continue;
    float sep = length(d - L * c) / l, a = uBlock[i].w / l; // small angles
    float R = a / uSunAng, x = sep / uSunAng, hid;
    if (R > 12.) hid = 1. - smoothstep(-1., 1., x - R); // a world so wide that its edge looks straight
    else if (x >= 1. + R) hid = 0.;
    else if (x <= abs(R - 1.)) hid = min(1., R * R);
    else hid = (acos(clamp((x * x + 1. - R * R) / (2. * x), -1., 1.)) + R * R * acos(clamp((x * x + R * R - 1.) / (2. * x * R), -1., 1.)) - .5 * sqrt(max(0., (1. + R - x) * (x + 1. - R) * (x - 1. + R) * (x + 1. + R)))) / 3.14159265;
    s *= 1. - clamp(hid, 0., 1.);
  }
  return s;
}
`,gc=`
precision highp sampler2DShadow;
uniform sampler2DShadow tShadow0, tShadow1, tShadow2;
uniform mat4 uShadowM[3];
uniform vec4 uShadowInfo; // on, reversed depth, texel size, unused
uniform vec3 uShadowSize;
float shadowTap(sampler2DShadow t, vec3 c, float bias){
  float s = 0., k = uShadowInfo.z; c.z += uShadowInfo.y > .5 ? bias : -bias;
  for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) s += texture(t, vec3(c.xy + vec2(float(i), float(j)) * k, c.z));
  return s / 9.;
}
float sunShadow(vec3 w, vec3 N, float slope){
  if (uShadowInfo.x < .5) return 1.;
  for (int i = 0; i < 3; i++) {
    float texel = uShadowSize[i] * uShadowInfo.z;
    vec3 p = (uShadowM[i] * vec4(w + N * texel * (1.2 + 2.2 * slope), 1.)).xyz;
    vec3 e = abs(p - .5);
    float edge = max(e.x, e.y);
    if (edge > .485 || e.z > .5) continue;
    float s = i == 0 ? shadowTap(tShadow0, p, 2e-5) : i == 1 ? shadowTap(tShadow1, p, 3e-5) : shadowTap(tShadow2, p, 4e-5);
    return i == 2 ? mix(s, 1., smoothstep(.4, .485, edge)) : s;
  }
  return 1.;
}
`,Jp=`
out vec2 vUv;
void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }
`;var Vn="assets/",vc=8192,Kp=i=>{vc=i};async function qi(i,e,t=!1){let n=await fetch(e);if(!n.ok)throw new Error(`Could not load ${e}`);let s=await n.blob(),r=await createImageBitmap(s,{colorSpaceConversion:"none",premultiplyAlpha:"none"});if(r.width>vc){let o=await createImageBitmap(r,{resizeWidth:vc,resizeHeight:Math.round(r.height*vc/r.width),resizeQuality:"high"});r.close(),r=o}i.image=r,i.format=t?Sr:It,i.needsUpdate=!0}function Xi(i){let e=new Xt(Object.assign(document.createElement("canvas"),{width:1,height:1}));return e.flipY=!1,e.wrapS=Ls,e.wrapT=un,e.minFilter=On,e.magFilter=pt,e.anisotropy=8,e.colorSpace=i?Ut:wn,e.premultiplyAlpha=!1,e}function Gs(i,e,t,n,s=!1){let r=new ki(i,e,t,It,dn);return r.wrapS=r.wrapT=n?Ls:un,r.minFilter=On,r.magFilter=pt,r.generateMipmaps=!0,r.anisotropy=8,s&&(r.colorSpace=Ut),r.needsUpdate=!0,r}var Ei=(i,e,t,n=255,s=!1)=>Gs(new Uint8Array([i,e,t,n]),1,1,!0,s);function L1(i,e,t){let n=new Float32Array(e*e).map(()=>t()),s=new Float32Array(i*i);for(let r=0;r<i;r++)for(let o=0;o<i;o++){let a=o/i*e,l=r/i*e,c=Math.floor(a),u=Math.floor(l),f=a-c,p=l-u;f=f*f*(3-2*f),p=p*p*(3-2*p);let d=(c+1)%e,m=(u+1)%e;s[r*i+o]=(n[u*e+c]*(1-f)+n[u*e+d]*f)*(1-p)+(n[m*e+c]*(1-f)+n[m*e+d]*f)*p}return s}function Qp(i=512){let e=Ro(77),t=new Float32Array(i*i),n=new Float32Array(i*i).fill(.5);for(let o=4,a=.3;o<=i/2;o*=2,a*=.62){let l=L1(i,o,e);for(let c=0;c<t.length;c++)t[c]+=(l[c]-.5)*a,n[c]+=(l[c]-.5)*a*.55}let s=(o,a,l,c,u)=>{for(let f=0;f<o;f++){let p=e()*i,d=e()*i,m=a+(l-a)*e()**4,_=u*(e()-.35),g=.75+e()*.5;for(let h=Math.floor(-m*1.6);h<=m*1.6;h++)for(let v=Math.floor(-m*1.6);v<=m*1.6;v++){let b=Math.hypot(v*g,h/g)/m;if(b>1.5)continue;let y=(Math.floor(d+h)+i)%i*i+(Math.floor(p+v)+i)%i;t[y]+=c(b,m),b<1&&(n[y]+=_*(1-b*b))}}};s(260,5,26,(o,a)=>(o<1?-(1-o*o)*.1:(1.5-o)*.05)*Math.min(1,a/14),.02),s(2600,1.2,7,(o,a)=>o<1?Math.sqrt(1-o*o)*.035*a:0,.3);let r=new Uint8Array(i*i*4);for(let o=0;o<i;o++)for(let a=0;a<i;a++){let l=o*i+a,c=t[o*i+(a+1)%i]-t[o*i+(a+i-1)%i],u=t[(o+1)%i*i+a]-t[(o+i-1)%i*i+a],f=7,p=1/Math.hypot(c*f,u*f,1);r[l*4]=127.5-127.5*c*f*p,r[l*4+1]=127.5-127.5*u*f*p,r[l*4+2]=Math.max(0,Math.min(255,n[l]*255)),r[l*4+3]=Math.max(0,Math.min(255,127.5+t[l]*200))}return Gs(r,i,i,!0)}var Jt=class{pos=[];nor=[];uv=[];tint=[];surf=[];idx=[];c=new He;v=new M;n3=new Ie;add(e,t,n=new Ee){let s=e.getAttribute("position"),r=e.getAttribute("normal"),o=e.getAttribute("uv"),a=this.pos.length/3;this.n3.getNormalMatrix(n),this.c.set(t.color);let l=n.determinant()<0;for(let f=0;f<s.count;f++)this.v.fromBufferAttribute(s,f).applyMatrix4(n),this.pos.push(this.v.x,this.v.y,this.v.z),this.v.fromBufferAttribute(r,f).applyMatrix3(this.n3).normalize(),this.nor.push(this.v.x,this.v.y,this.v.z),this.uv.push(o?o.getX(f):0,o?o.getY(f):0),this.tint.push(this.c.r,this.c.g,this.c.b),this.surf.push(t.rough??.6,t.metal??0,t.glow??0,t.lamp??0);let c=e.index,u=c?c.count:s.count;for(let f=0;f<u;f+=3){let p=a+(c?c.getX(f):f),d=a+(c?c.getX(f+1):f+1),m=a+(c?c.getX(f+2):f+2);l?this.idx.push(p,m,d):this.idx.push(p,d,m)}return this}build(){let e=new ot,t=(n,s)=>new it(new Float32Array(n),s);return e.setAttribute("position",t(this.pos,3)),e.setAttribute("normal",t(this.nor,3)),e.setAttribute("uv",t(this.uv,2)),e.setAttribute("tint",t(this.tint,3)),e.setAttribute("surf",t(this.surf,4)),e.setIndex(this.idx),e}},D1=`
${Si}
in vec3 tint; in vec4 surf;
out vec3 vW, vN, vTint, vP; out vec4 vSurf; out vec2 vUv;
void main(){
  mat4 M = modelMatrix;
  #ifdef USE_INSTANCING
    M = M * instanceMatrix;
  #endif
  vec4 w = M * vec4(position, 1.);
  vW = w.xyz; vN = mat3(M) * normal; vTint = tint; vSurf = surf; vUv = uv; vP = position;
  gl_Position = projectionMatrix * viewMatrix * w;
  ${Mi}
}`,N1=`
precision highp float;
${wi}
in vec3 vW, vN, vTint, vP; in vec4 vSurf; in vec2 vUv;
out vec4 frag;
uniform sampler2D tPaint, tSurf;
uniform vec3 uSunDir, uSunLight, uSunRaw, uUp, uGround, uInside;
uniform vec4 uCap;      // world below: cosine of its edge, light bounce, inside air, near-shadow on
uniform vec4 uGlow;
uniform vec3 uLampPos, uLampDir; uniform float uLampOn;
${Ai}
${gc}
float shipShadow(vec3 w, vec3 N, float sl){
  if (uCap.w < .5) return 1.;
  if (uShadowInfo.x > .5) return sunShadow(w, N, sl);
  vec3 p = (uShadowM[0] * vec4(w + N * uShadowSize.x * uShadowInfo.z * (1.2 + 2.2 * sl), 1.)).xyz, e = abs(p - .5);
  return max(e.x, e.y) > .485 ? 1. : shadowTap(tShadow0, p, 2e-5);
}
void main(){
  ${Ti}
  vec3 V = normalize(-vW), N = normalize(vN);
  if (!gl_FrontFacing) N = -N;
  vec3 base = vTint; float rough = vSurf.x, metal = vSurf.y;
  #ifdef PAINT
    vec4 pt = texture(tPaint, vUv); base *= pt.rgb;
    vec3 sf = texture(tSurf, vUv).rgb; rough = sf.g; metal = sf.b;
    float h = sf.r; vec3 dx = dFdx(vW), dy = dFdy(vW), r1 = cross(dy, N), r2 = cross(N, dx); float det = dot(dx, r1);
    vec2 dH = vec2(dFdx(h), dFdy(h)) * .02; vec3 gr = sign(det) * (dH.x * r1 + dH.y * r2); N = normalize(abs(det) * N - gr);
  #endif
  vec3 F0 = mix(vec3(.04), base, metal), diff = base * (1. - metal);
  float a = max(rough * rough, .003), nv = max(dot(N, V), .02);
  // what surrounds us: the ground below, the sky or black space above
  vec3 sky = vec3(0.), P = vW * .001;
  float muS = dot(uUp, uSunDir);
  if (uCap.z > 0.) sky = uSunRaw * uAir.w * skyLight(muS, length(P - uAirCenter) - uAir.y) * uCap.z;
  vec3 ground = uGround * (uSunLight * max(muS, 0.) + sky);
  float dn = -dot(N, uUp), cap = uCap.x;
  float gw = clamp((dn + 1. - cap) / (2. - cap), 0., 1.); gw *= gw * uCap.y;
  vec3 amb = mix(sky, ground, gw) + uInside;
  vec3 R = reflect(-V, N); float edge = -dot(R, uUp) - cap;
  vec3 mir = mix(sky * (1. + .8 * exp(-abs(dot(R, uUp)) * 5.)), ground, smoothstep(-rough - .01, rough + .01, edge) * step(.001, uCap.y)) + uInside * .6;
  vec3 col = vec3(0.);
  float nl = dot(N, uSunDir);
  if (nl > 0.) {
    vec3 S = uSunLight * shipShadow(vW, N, 1. - nl);
    vec3 H = normalize(uSunDir + V); float nh = max(dot(N, H), 0.), d = nh * nh * (a * a - 1.) + 1., D = a * a / (PI_ * d * d), k = a * .5;
    vec3 F = F0 + (1. - F0) * pow(1. - max(dot(H, V), 0.), 5.);
    float G = 1. / ((nl * (1. - k) + k) * (nv * (1. - k) + k) * 4.);
    col += S * nl * (diff / PI_ * (1. - F) + F * min(D * G, 260.));
  }
  if (uLampOn > 0.) { vec3 l = uLampPos - vW; float d = length(l); l /= d; col += diff / PI_ * max(dot(N, l), 0.) * uLampOn * smoothstep(.86, .97, dot(-l, uLampDir)) * 900. / (d * d + 40.) * vec3(1., .95, .85); }
  vec3 Fe = F0 + (max(vec3(1. - rough), F0) - F0) * pow(1. - nv, 5.);
  col += amb / PI_ * diff * (1. - Fe) + mir / PI_ * Fe;
  int l = int(vSurf.w + .5); float gl = l == 0 ? uGlow.x : l == 1 ? uGlow.y : l == 2 ? uGlow.z : uGlow.w;
  col += vTint * vSurf.z * gl;
  frag = vec4(min(col, vec3(500.)), 1.);
}`;function jp(i,e){return{...i,...e,uSunDir:{value:new M(1,0,0)},uSunLight:{value:new He},uSunRaw:{value:new He},uUp:{value:new M(0,1,0)},uGround:{value:new He},uCap:{value:new Le(1,0,0,0)},uLampPos:{value:new M},uLampDir:{value:new M(0,0,-1)},uLampOn:{value:0}}}function Gn(i,e={}){return new lt({glslVersion:bt,vertexShader:D1,fragmentShader:N1,side:e.both?zt:pi,defines:e.paint?{PAINT:"1"}:{},uniforms:{...i,tPaint:{value:e.paint?.map??Ei(255,255,255)},tSurf:{value:e.paint?.surf??Ei(128,128,0)},uGlow:{value:e.glow??new Le(1,0,0,0)},uInside:{value:e.inside??new He(0,0,0)}}})}var U1=new ns({colorWrite:!1,side:zt}),fn=class{mesh;shadow;constructor(e,t){this.mesh=new je(e,t),this.shadow=new je(e,U1);for(let n of[this.mesh,this.shadow])n.frustumCulled=!1,n.matrixAutoUpdate=!1,n.matrixWorldAutoUpdate=!1,n.userData.keep=!0}place(e){this.mesh.matrixWorld.copy(e),this.shadow.matrixWorld.copy(e)}show(e,t=e){this.mesh.visible=e,this.shadow.visible=t}};function Po(i,e){let t=new ro(1,e);t.deleteAttribute("uv"),t.deleteAttribute("normal"),t=$p(t,.001);let n=t.getAttribute("position"),s=new M,r=Ro(i),o=Array.from({length:9},()=>({n:new M(r()-.5,r()-.5,r()-.5).normalize(),d:.55+r()*.35}));for(let a=0;a<n.count;a++){s.fromBufferAttribute(n,a);for(let l of o){let c=s.dot(l.n)-l.d;c>0&&s.addScaledVector(l.n,-c*.85)}s.multiplyScalar(1+.16*kh(s.x*2.1,s.y*2.1,s.z*2.1,i)+.06*kh(s.x*6,s.y*6,s.z*6,i)),n.setXYZ(a,s.x,s.y*.72,s.z)}return t.computeVertexNormals(),new Jt().add(t,{color:16777215,rough:.95}).build()}var xc=new M,F1=new M,em=new Xe,O1=new Xe,k1=new M,Bh=new Ee,tm=new M(0,1,0),B1=new M(1,1,1),z1=new ns({colorWrite:!1}),_c=class{kinds=[Po(3,3),Po(11,3),Po(29,3),Po(47,2),Po(71,2)];patches=new Map;mats=new Map;frame=0;body=null;shared;scene;shade;constructor(e,t,n){this.shared=e,this.scene=t,this.shade=n}material(e){let t=this.mats.get(e.id);if(!t){t=Gn(this.shared);let n=[e.color>>16&255,e.color>>8&255,e.color&255].map(o=>Math.pow(o/255,2.2)),s=n[0]*.3+n[1]*.5+n[2]*.2,r=e.albedo*.95/Math.max(s,.02);t.fragmentShader=t.fragmentShader.replace("vec3 base = vTint;",`vec3 base = vec3(${n.map(o=>(o*r).toFixed(4)).join(", ")}) * (.75 + .5 * fract(vP.x * 13.1 + vP.y * 7.7) * .4);`),this.mats.set(e.id,t)}return t}make(e,t,n){let s=Ro(n.face*73856093^n.x*19349663^n.y*83492791^n.level),r=2**n.level,o=this.kinds.map(()=>[]),a=e.id==="mars"?.012:.007+.006*(e.craters??.5),l=Math.min(260,Math.round(a*n.size*n.size*(.4+1.2*s()))),c={h:0,normal:new M,size:0};for(let f=0;f<l;f++){let[p,d,m]=pc(n.face,(n.x+s())/r*2-1,(n.y+s())/r*2-1,[]),_=.09/Math.pow(s()+.004,.62)*(s()>.985?2.2:1),g=s()*6.28,h=Math.floor(s()*this.kinds.length);t.groundAt(xc.set(p,d,m).multiplyScalar(e.radius),c)<0||(F1.set(p,d,m),xc.multiplyScalar(1+(c.h+_*.28)/e.radius).sub(n.center),em.setFromUnitVectors(tm,c.normal).multiply(O1.setFromAxisAngle(tm,g)),o[h].push(new Ee().compose(xc,em,k1.set(_*(.8+s()*.6),_*(.7+s()*.5),_))))}let u={meshes:[],shadows:[],center:n.center.clone(),seen:0};return o.forEach((f,p)=>{if(!f.length)return;let d=new Float32Array(f.length*16);f.forEach((_,g)=>_.toArray(d,g*16));let m=new is(d,16);for(let[_,g]of[[this.material(e),u.meshes],[z1,u.shadows]]){let h=new eo(this.kinds[p],_,f.length);h.instanceMatrix=m,h.frustumCulled=!1,h.matrixAutoUpdate=!1,h.matrixWorldAutoUpdate=!1,h.userData.keep=!0,g.push(h)}}),this.scene.children.push(...u.meshes),this.shade.children.push(...u.shadows),u}drop(e){let t=this.patches.get(e);for(let[n,s]of[[this.scene,t.meshes],[this.shade,t.shadows]]){n.children=n.children.filter(r=>!s.includes(r));for(let r of s)r.dispose()}this.patches.delete(e)}update(e,t,n,s,r){if(this.frame++,this.body!==e){for(let a of[...this.patches.keys()])this.drop(a);this.body=e}if(t&&t.ready&&r<900&&e.kind==="rock"&&e.id!=="earth"&&e.id!=="venus"&&e.id!=="titan"&&this.frame%6===0){let a=Math.max(3,Math.round(Math.log2(e.radius*Math.PI*.5/95))),l=0;for(let c of t.near(a,420)){let u=this.patches.get(c.key);if(u)u.seen=this.frame;else if(l++<2){let f=this.make(e,t,c);f.seen=this.frame,this.patches.set(c.key,f)}}}for(let[a,l]of this.patches){if(this.frame-l.seen>40){this.drop(a);continue}Bh.compose(xc.copy(l.center).applyQuaternion(s).add(n),s,B1);for(let c of l.meshes)c.matrixWorld.copy(Bh);for(let c of l.shadows)c.matrixWorld.copy(Bh)}}};var Pr={ceres:{w:2048,h:1024,q:4,min:-27933.3,max:17012.1},charon:{w:2048,h:1024,q:6,min:-14074.7,max:6870.2},earth:{w:4096,h:2048,q:5,min:-10348.2,max:6451.2},mars:{w:4096,h:2048,q:5,min:-8163.9,max:21155.3},mercury:{w:4096,h:2048,q:6,min:-5372.9,max:4469.6},moon:{w:4096,h:2048,q:4,min:-9069.3,max:10650.8},p_apollo17:{w:1024,h:1024,q:.1,min:-2924.1,max:-1349,body:"moon",rect:[30.566747,20.008622,30.953253,20.371378],size:11e3},p_copernicus:{w:1024,h:1024,q:1,min:-3692.8,max:826,body:"moon",rect:[-22.588618,7.146659,-17.571382,12.093341],size:15e4},p_gale:{w:1024,h:1024,q:.25,min:-4616.9,max:-474.9,body:"mars",rect:[137.146105,-4.903059,137.653895,-4.396941],size:3e4},p_gale_wide:{w:512,h:512,q:2,min:-4600.3,max:1333.1,body:"mars",rect:[135.567161,-7.224473,139.632839,-3.175527],size:24e4},p_hadley:{w:1024,h:1024,q:1,min:-3067.2,max:2908.7,body:"moon",rect:[1.42608,24.151327,5.83392,28.108673],size:12e4},p_jezero:{w:1024,h:1024,q:.5,min:-2715.8,max:-1494.6,body:"mars",rect:[77.092149,18.099459,77.767851,18.740541],size:38e3},p_jezero_wide:{w:512,h:512,q:2,min:-4155.7,max:686.1,body:"mars",rect:[75.366452,16.375527,79.633548,20.424473],size:24e4},p_olympus:{w:1024,h:1024,q:2,min:-2796.8,max:21199.9,body:"mars",rect:[-140.922232,11.901758,-126.677768,25.398242],size:8e5},p_taurus:{w:1024,h:1024,q:1,min:-3788.3,max:478.4,body:"moon",rect:[28.651784,18.211327,32.868216,22.168673],size:12e4},p_tranquility:{w:768,h:768,q:.5,min:-2506.4,max:-1076.3,body:"moon",rect:[21.988892,-.810005,24.957108,2.158005],size:9e4},p_tycho:{w:1024,h:1024,q:1,min:-3539.3,max:1828.7,body:"moon",rect:[-14.759067,-45.783341,-7.960933,-40.836659],size:15e4},p_valles:{w:1280,h:1280,q:2,min:-5499,max:6913.3,body:"mars",rect:[-78.697337,-17.091772,-63.302663,-1.908228],size:9e5},phobos:{w:512,h:256,q:1,min:-2940,max:2917},pluto:{w:2048,h:1024,q:6,min:-4040,max:6084.9},venus:{w:2048,h:1024,q:8,min:-2885.4,max:11366.9},vesta:{w:2048,h:1024,q:8,min:-50739,max:30267.5}};var V1=`
${Si}
#ifdef TILE
in vec3 morph;
uniform vec3 uTile;     // tile centre in body axes
uniform float uSplit;   // distance at which the coarser tile takes over
#else
uniform float uRadius;
#endif
out vec3 vBody, vW;
out vec2 vUv;
void main(){
  vUv = uv;
  #ifdef TILE
    vec3 p = position;
    float m = smoothstep(.62, .95, length((modelMatrix * vec4(p, 1.)).xyz) / uSplit);
    p += morph * m;
    vBody = uTile + p;
  #else
    vec3 p = position;
    vBody = p * uRadius;
  #endif
  vec4 w = modelMatrix * vec4(p, 1.);
  vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
  ${Mi}
}`,G1=`
precision highp float;
${wi}
in vec3 vBody, vW;
in vec2 vUv;
out vec4 frag;
uniform sampler2D tMap, tSlopes, tSoil;
uniform mat3 uRot;               // body axes to world
uniform vec3 uSun, uSunE;        // direction to the Sun and its strength here
uniform vec3 uShine, uShineE;    // light reflected by the planet next door
uniform float uRadius, uTime, uOwnAir; // uOwnAir: 1 when the air on screen belongs to this world
uniform vec2 uSlopeRange;
uniform vec3 uTint;
#ifdef TILE
uniform sampler2D tShade, tPaint;
uniform float uOwnShade, uPaint; uniform vec3 uPaintAt; // which corner of the photograph belongs to this tile
uniform vec3 uSoil[4];           // repeat count and offset of each close-up layer
uniform vec4 uSoilSize;
uniform vec3 uTu, uTv;
uniform vec3 uLampPos, uLampDir; uniform float uLampOn; // the ship's landing light
#endif
#ifdef PATCH
uniform sampler2D tPatch0, tPatch1;
uniform vec4 uPatch0, uPatch1;   // west, south, east, north
uniform vec2 uPatchOn;
#endif
#ifdef EARTH
uniform sampler2D tNight, tClouds;
uniform float uCloudTurn;
#endif
${Ai}
${mc}
#ifdef TILE
${gc}
#endif
${mn}

vec4 globe(sampler2D t, vec2 ll){
  vec2 a = dFdx(ll), b = dFdy(ll);
  a.x -= round(a.x); b.x -= round(b.x);
  return textureGrad(t, ll, a, b);
}

void main(){
  ${Ti}
  vec3 up = normalize(vBody);
  vec2 ll = vec2(atan(-up.z, up.x) / 6.28318530718 + .5, .5 - asin(clamp(up.y, -1., 1.)) / PI_);
  float dist = length(vW);
  vec3 V = -vW / dist, Up = uRot * up;
  vec3 east = normalize(vec3(up.z, 0., -up.x) + vec3(1e-7, 0., 0.)), north = cross(up, east);
  vec4 gs = globe(tSlopes, ll);
  vec2 g = gs.rg * 2. - 1.; g = sign(g) * g * g;
  float height = mix(uSlopeRange.x, uSlopeRange.y, gs.b), glow = 0.;
  vec3 base = globe(tMap, ll).rgb * uTint;

  #ifdef TILE
    vec2 suv = (vUv * 64. + .5) / 65.;
    vec4 sh = texture(tShade, suv);
    g = mix(g, sh.xy, uOwnShade);
    #ifdef EARTH
      height = mix(height, sh.z, uOwnShade);
    #else
      glow = sh.z * uOwnShade;
    #endif
  #endif
  vec3 nb = east * g.x + north * g.y + up * sqrt(max(.02, 1. - dot(g, g)));
  float slope = 1. - clamp(dot(nb, up), 0., 1.);

  #ifdef EARTH
    float sea = step(height, .5) * smoothstep(.06, .02, max(base.r, base.g * .75));
    float sandy = smoothstep(.02, .3, base.r - base.b);
  #else
    const float sea = 0.;
  #endif

  #ifdef PATCH
    vec2 deg = vec2(ll.x * 360. - 180., 90. - ll.y * 180.);
    vec2 pu = (deg - uPatch0.xy) / (uPatch0.zw - uPatch0.xy), pe = min(pu, 1. - pu);
    float pw = uPatchOn.x * smoothstep(0., .1, min(pe.x, pe.y));
    if (pw > 0.) base *= mix(1., texture(tPatch0, vec2(pu.x, 1. - pu.y)).r * 2., pw);
    pu = (deg - uPatch1.xy) / (uPatch1.zw - uPatch1.xy); pe = min(pu, 1. - pu);
    float pw1 = uPatchOn.y * smoothstep(0., .1, min(pe.x, pe.y));
    if (pw1 > 0.) base *= mix(1., texture(tPatch1, vec2(pu.x, 1. - pu.y)).r * 2. / mix(1., texture(tPatch0, vec2(((deg - uPatch0.xy) / (uPatch0.zw - uPatch0.xy)).x, 1. - ((deg - uPatch0.xy) / (uPatch0.zw - uPatch0.xy)).y)).r * 2., pw), pw1);
  #endif

  #ifdef TILE
    #ifdef EARTH
      float photo = 0.;
      if (uPaint > 0.) {
        vec3 im = texture(tPaint, ((uPaintAt.xy + vUv * uPaintAt.z) * 255. + .5) / 256.).rgb;
        // open sea in the photographs is replaced by our own water
        photo = uPaint * (1. - sea);
        base = mix(base, im * 1.05, photo);
      }
    #endif
    // close-up ground: four sizes of the same soil, each fading in as you come nearer
    vec2 tilt = vec2(0.); float lum = 0.;
    for (int i = 0; i < 4; i++) {
      float w = 1. - smoothstep(uSoilSize[i] * 55., uSoilSize[i] * 240., dist);
      if (w <= 0. || uSoil[i].x > 4100.) continue;
      vec2 q = vUv * uSoil[i].x + uSoil[i].yz;
      if (i == 1 || i == 3) q = q.yx;
      vec4 s = texture(tSoil, q);
      float k = i == 0 ? .9 : i == 1 ? .75 : .45;
      tilt += (s.rg * 2. - 1.) * w * k; lum += (s.b - .5) * w * k;
    }
    tilt *= 1. - sea;
    #ifdef EARTH
      lum *= mix(1., .7, photo); tilt *= .8;
      // rock shows through on steep slopes
      base = mix(base, vec3(.23, .2, .175), smoothstep(.12, .35, slope) * (1. - photo) * .8);
      // without a photograph, break up the wide colour of the map
      if (photo < 1.) { float v = fbm(vBody / 900.) - .5; base *= 1. + (1. - photo) * v * .7 * (1. - smoothstep(2e4, 9e4, dist)); }
    #endif
    base *= max(.2, 1. + lum * 1.5);
    nb = normalize(nb + (uTu * tilt.x + uTv * tilt.y) * .85);
  #endif
  #ifdef EARTH
    base *= vec3(.94, 1.03, .97); // the maps lean towards red
  #endif
  base = max(base, vec3(.002)) * (1. + glow);

  vec3 N = normalize(uRot * nb), Pk = vW * .001;
  float muUp = dot(Up, uSun), NL = dot(N, uSun);
  float shade = sunSeen(Pk, uSun);
  #ifdef TILE
    if (NL > 0. && shade > 0.) shade *= sunShadow(vW, N, slope);
  #endif
  #ifdef EARTH
    vec2 cuv = vec2(ll.x + uCloudTurn, ll.y);
    vec3 sunB = transpose(uRot) * uSun; float se = max(muUp, .12);
    vec2 cs = vec2(dot(sunB, east) / max(.1, cos((ll.y - .5) * PI_)) / 2., -dot(sunB, north)) * (5. / 6371.) / se / PI_;
    float cover = globe(tClouds, cuv + cs).r;
    float under = 1. - .8 * smoothstep(.15, .8, cover);
    shade *= under;
  #endif
  vec3 sunC = uSunE * shade, amb = vec3(0.);
  if (uOwnAir > .5) {
    vec3 c = Pk - uAirCenter; float r = length(c), mu = dot(c, uSun) / r;
    sunC *= toSun(r, mu);
    amb = uSunE * uAir.w * skyLight(mu, r - uAir.y) * (.75 + .25 * dot(N, Up));
    #ifdef EARTH
      amb *= mix(.55, 1., under);
    #endif
  } else {
    // a little light bounces off the ground around
    amb = uSunE * base * max(muUp, 0.) * .06 * (1. - .7 * dot(N, Up));
  }
  vec3 col;
  float nl = max(NL, 0.), nv = max(dot(N, V), 0.);
  // powdery ground: bright right up to the edge, brightest with the Sun behind you
  float cosA = dot(uSun, V), alpha = acos(clamp(cosA, -1., 1.));
  float powder = 2. * nl / (nl + nv + .02);
  float air = uOwnAir;
  float f = mix(mix(nl, powder, .72 * exp(-alpha / 1.1)) * (1. + .4 * exp(-alpha / .1)), nl, max(air * .8, sea));
  col = base / PI_ * (sunC * f + amb);
  col += base / PI_ * uShineE * max(dot(N, uShine), 0.);

  #ifdef TILE
  if (uLampOn > 0.) { vec3 l = uLampPos - vW; float d = length(l); l /= d; col += base / PI_ * max(dot(N, l), 0.) * uLampOn * smoothstep(.86, .97, dot(-l, uLampDir)) * 900. / (d * d + 40.) * vec3(1., .95, .85); }
  #endif
  #ifdef EARTH
    if (sea > 0.) {
      // water: depth colour, sky mirror and Sun glitter
      float depth = clamp(-height, 0., 4000.);
      vec3 deep = vec3(.0025, .0125, .03), shallow = vec3(.012, .075, .085);
      vec3 body = mix(shallow, deep, 1. - exp(-depth / 90.));
      vec3 wn = Up; float rough = .19;
      float near = 1. - smoothstep(1500., 30000., dist);
      if (near > 0.) {
        vec3 q = vBody; float t = uTime;
        vec2 w1 = vec2(vnoise(q / 9. + vec3(t * .22, 0., t * .1)), vnoise(q / 9. + vec3(31., t * .2, 7.))) - .5;
        vec2 w2 = vec2(vnoise(q / 2.3 + vec3(0., t * .5, 3.)), vnoise(q / 2.3 + vec3(t * .4, 11., 0.))) - .5;
        vec2 w3 = vec2(vnoise(q / 60. + vec3(t * .06, 0., 3.)), vnoise(q / 60. + vec3(5., t * .05, 0.))) - .5;
        vec2 w = (w1 * .22 + w3 * .12) * near + w2 * .2 * (1. - smoothstep(60., 700., dist));
        wn = normalize(Up + uRot * (east * w.x + north * w.y)); rough = mix(.19, .1, near);
      }
      vec3 H = normalize(uSun + V); float nh = max(dot(wn, H), 0.), a2 = rough * rough * rough * rough, wl = max(dot(wn, uSun), 0.), wv = max(dot(wn, V), .02);
      float D = a2 / (PI_ * pow(nh * nh * (a2 - 1.) + 1., 2.)), F = .02 + .98 * pow(1. - max(dot(H, V), 0.), 5.);
      float Fv = .02 + .98 * pow(1. - wv, 5.) * .7;
      vec3 sky = amb / PI_ * 1.15;
      vec3 water = body * (sunC * wl + amb) / PI_ * 1.6 * (1. - Fv) + sky * Fv + sunC * min(D * F / (4. * mix(wl, 1., .5) * mix(wv, 1., .5)), 60.) * wl * .5;
      col = mix(col, water, sea);
    }
    float dark = smoothstep(.05, -.12, muUp);
    if (dark > 0.) { float n = globe(tNight, ll).r; col += vec3(1., .62, .3) * n * n * dark * .55 * (1. - .85 * smoothstep(.1, .7, cover)); }
  #endif
  frag = vec4(min(col, vec3(500.)), 1.);
}`;function zh(i,e){return{tMap:{value:i.map},tSlopes:{value:i.slopes},tSoil:{value:i.soil},uRot:{value:new Ie},uSun:{value:new M(1,0,0)},uSunE:{value:new M},uShine:{value:new M(0,1,0)},uShineE:{value:new M},uRadius:{value:1},uOwnAir:{value:0},uTime:{value:0},uSlopeRange:{value:new Ce(0,1)},uTint:{value:new M(1,1,1)},uBlock:{value:[0,0,0,0].map(()=>new Le)},uSunAng:{value:.00465},...e}}function Io(i,e,t){return new lt({glslVersion:bt,vertexShader:V1,fragmentShader:G1,uniforms:{...i,...e},defines:t})}var nm=i=>new lt({glslVersion:bt,vertexShader:"in vec3 morph; uniform float uSplit; void main(){ vec4 w = modelMatrix * vec4(position, 1.); w = modelMatrix * vec4(position + morph * smoothstep(.62, .95, length(w.xyz) / uSplit), 1.); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:"precision highp float; out vec4 frag; void main(){ frag = vec4(1.); }",uniforms:{uSplit:i},side:2,colorWrite:!1});var Kt=At+1,sm=At*4,H1=(()=>{let i=new Float32Array((Kt*Kt+sm)*2);for(let e=0,t=0;e<Kt;e++)for(let n=0;n<Kt;n++)i[t++]=n/At,i[t++]=e/At;for(let e=0,t=Kt*Kt*2;e<4;e++)for(let n=0;n<At;n++){let[s,r]=e===0?[n,0]:e===1?[At,n]:e===2?[At-n,At]:[0,At-n];i[t++]=s/At,i[t++]=r/At}return new it(i,2)})(),W1=(()=>{let i=[];for(let e=0;e<At;e++)for(let t=0;t<At;t++){let n=e*Kt+t;i.push(n,n+1,n+Kt+1,n,n+Kt+1,n+Kt)}for(let e=0;e<4;e++)for(let t=0;t<At;t++){let n=l=>{let c=l%At,u=l===At?(e+1)%4:e;return u===0?c:u===1?c*Kt+At:u===2?At*Kt+At-c:(At-c)*Kt},s=n(t),r=n(t+1),o=Kt*Kt+e*At+t,a=Kt*Kt+(e*At+t+1)%sm;i.push(s,o,r,r,o,a)}return new it(new Uint16Array(i),1)})(),q1=Gs(new Uint8Array([128,128,128,255]),1,1,!1,!0),im=new Xe,yc=new M,bc=class{group=new Bt;shadowGroup=new Bt;maxLevel;body;index;pool;shared;defines;roots;frame=0;count=0;split=new Map;soilLevel;detail=2.6;paintOn=!1;offline=!1;eye=new M;drawn=0;constructor(e,t,n,s,r){this.body=e,this.index=t,this.pool=n,this.shared=s,this.defines={TILE:"1",...r},this.maxLevel=Math.max(2,Math.ceil(Math.log2(Cr(e.radius,0)/24))),this.soilLevel=Math.log2(Cr(e.radius,0)/3.2),this.roots=Rr.map((o,a)=>this.node(a,0,0,0,null));for(let o of[this.group,this.shadowGroup])o.matrixAutoUpdate=!1,o.matrixWorldAutoUpdate=!1}node(e,t,n,s,r){let o=[0,0,0],a=2**t;return pc(e,-1+2*(n+.5)/a,-1+2*(s+.5)/a,o),{face:e,level:t,x:n,y:s,size:Cr(this.body.radius,t),kids:null,parent:r,job:0,data:null,mesh:null,shadow:null,center:new M(...o).multiplyScalar(this.body.radius),used:0,paint:"none",paintJob:0,photo:null,retryAt:0}}get ready(){return this.roots.every(e=>e.data)}update(e,t,n){this.frame++,im.copy(t).invert(),this.eye.copy(e).negate().applyQuaternion(im),this.group.children.length=0,this.shadowGroup.children.length=0,this.drawn=0;let s=this.eye.length(),o=this.body.radius+Math.min(...this.roots.map(a=>a.data?.min??0));this.horizon=Math.sqrt(Math.max(0,s*s-o*o)),this.low=o;for(let a of this.roots)this.visit(a,e,t,n);this.frame%60===0&&this.prune()}horizon=0;low=0;distance(e){let t=this.eye.distanceTo(e.center);return Math.max(t-e.size*.62,e.data?Math.max(0,this.eye.length()-this.body.radius-e.data.max):0,.5)}request(e,t,n){if(e.data||n<e.retryAt)return;let s=t/e.size+e.level*.02;if(e.job){this.pool.setPriority(e.job,s);return}e.job=this.pool.request("tile",this.index,e.face,e.level,e.x,e.y,s,r=>{if(e.job=0,!r||r.type!=="tile"){e.retryAt=n+2;return}this.receive(e,r)})}receive(e,t){e.data=t,e.center.fromArray(t.center),t.partial&&(this.offline=!0);let n=new ot;n.setAttribute("position",new it(t.positions,3)),n.setAttribute("morph",new it(t.morph,3)),n.setAttribute("uv",H1),n.setIndex(W1);let s=new ki(t.shade,si,si,It,$t);s.minFilter=s.magFilter=pt,s.wrapS=s.wrapT=un,s.needsUpdate=!0;let r=this.splitUniform(e.level),o=[0,3,6,9].map(m=>{let _=Math.round(this.soilLevel)-m-e.level;if(_>=0)return new M(2**_,0,0);let g=2**-_;return new M(1/g,e.x%g/g,e.y%g/g)}),[,a,l]=Rr[e.face],c=e.center.clone().normalize(),u=new M(...a).addScaledVector(c,-c.dot(yc.set(a[0],a[1],a[2]))).normalize(),f=new M(...l).addScaledVector(c,-c.dot(yc.set(l[0],l[1],l[2]))).normalize(),p=Cr(this.body.radius,Math.round(this.soilLevel)),d=Io(this.shared,{uTile:{value:e.center},uSplit:r,tShade:{value:s},tPaint:{value:q1},uPaint:{value:0},uPaintAt:{value:new M(0,0,1)},uOwnShade:{value:e.level>=4||!this.body.height?1:0},uSoil:{value:o},uSoilSize:{value:[p,p*8,p*64,p*512]},uTu:{value:u},uTv:{value:f}},this.defines);e.mesh=new je(n,d),e.shadow=new je(n,nm(r));for(let m of[e.mesh,e.shadow])m.matrixAutoUpdate=!1,m.matrixWorldAutoUpdate=!1,m.frustumCulled=!1;this.count++}splitUniform(e){let t=this.split.get(e);return t||this.split.set(e,t={value:1}),t.value=e===0?1e30:this.detail*Cr(this.body.radius,e-1)*1.05,t}visit(e,t,n,s){e.used=this.frame;let r=this.distance(e);if(!e.data){this.request(e,r,s);return}let o=this.body.radius+e.data.max,a=Math.sqrt(Math.max(0,o*o-this.low*this.low));if(!(e.level>0&&r>this.horizon+a+e.size*.2)){if(e.level<this.maxLevel&&r<e.size*this.detail){e.kids??=[0,1,2,3].map(c=>this.node(e.face,e.level+1,e.x*2+(c&1),e.y*2+(c>>1),e));let l=!0;for(let c of e.kids)c.data||(this.request(c,this.distance(c),s),c.used=this.frame,l=!1);if(l){for(let c of e.kids)this.visit(c,t,n,s);return}}this.draw(e,t,n,s,r)}}draw(e,t,n,s,r){let o=e.mesh,a=yc.copy(e.center).applyQuaternion(n).add(t);o.matrixWorld.makeRotationFromQuaternion(n).setPosition(a),this.group.children.push(o),this.drawn++,r<14e3&&(e.shadow.matrixWorld.copy(o.matrixWorld),this.shadowGroup.children.push(e.shadow)),this.paintOn&&e.level>=5&&this.painting(e,s,r)}askPaint(e,t,n){if(e.paintJob){this.pool.setPriority(e.paintJob,n);return}e.paint!=="none"||t<=e.retryAt||!e.mesh||(e.paint="asked",e.paintJob=this.pool.request("paint",this.index,e.face,e.level,e.x,e.y,n,s=>{e.paintJob=0;let r=s;if(e.mesh){if(!r?.data){e.paint=r?.offline||!r?"none":"missing",e.retryAt=t+15;return}e.photo=Gs(r.data,r.size,r.size,!1,!0),e.paint="ready"}}))}painting(e,t,n){let s=e.mesh.material.uniforms,r=e,o=0;for(;r&&r.paint!=="ready";)r=r.parent,o++;if(r!==e){let l=e;for(let c=0;c<3&&l.parent&&l.level>5;c++)l=l.parent;(!r||o>3)&&(l.used=this.frame,this.askPaint(l,t,n/e.size)),this.askPaint(e,t,n/e.size+(r?1.5:3))}if(!r)return;let a=2**o;s.tPaint.value=r.photo,s.uPaintAt.value.set(e.x%a/a,e.y%a/a,1/a),s.uPaint.value<1&&(s.uPaint.value=Math.min(1,s.uPaint.value+.06))}free(e){if(e.job&&this.pool.cancel(e.job),e.paintJob&&this.pool.cancel(e.paintJob),e.job=e.paintJob=0,!e.mesh)return;e.mesh.material.uniforms.tShade.value.dispose(),e.photo?.dispose(),e.photo=null,e.mesh.geometry.dispose(),e.mesh=e.shadow=null,e.data=null,e.paint="none",this.count--}prune(){let e=this.count>900?60:420,t=n=>{n.kids&&(n.kids.forEach(t),n.kids.every(s=>!s.kids&&this.frame-s.used>e)&&(n.kids.forEach(s=>this.free(s)),n.kids=null))};this.roots.forEach(t)}dispose(){let e=t=>{t.kids?.forEach(e),this.free(t)};this.roots.forEach(e),this.group.children.length=this.shadowGroup.children.length=0}st=[0,0];groundAt(e,t){let n=Zp(e.x,e.y,e.z,this.st),s=(this.st[0]+1)/2,r=(this.st[1]+1)/2,o=this.roots[n];if(!o.data)return-1;for(;o.kids;){let u=2**(o.level+1),f=Math.min(u-1,Math.floor(s*u)),p=Math.min(u-1,Math.floor(r*u)),d=o.kids[(f&1)+(p&1)*2];if(!d.data)break;o=d}let a=2**o.level,l=o.data.heights,c=(u,f)=>{let p=Math.max(0,Math.min(si-1.0001,(s*a-o.x)*(si-1)+u)),d=Math.max(0,Math.min(si-1.0001,(r*a-o.y)*(si-1)+f)),m=Math.floor(p),_=Math.floor(d),g=p-m,h=d-_,v=_*si+m;return(l[v]*(1-g)+l[v+1]*g)*(1-h)+(l[v+si]*(1-g)+l[v+si+1]*g)*h};if(t.h=c(0,0),t.size=o.size,t.normal){let u=o.size/(si-1),f=Math.max(1,3/u),[,p,d]=Rr[n],m=yc.copy(e).normalize(),_=(c(f,0)-c(-f,0))/(2*f*u),g=(c(0,f)-c(0,-f))/(2*f*u),h=t.normal.copy(m),v=new M(...p).addScaledVector(m,-m.dot(new M(...p))).normalize(),b=new M(...d).addScaledVector(m,-m.dot(new M(...d))).normalize();h.addScaledVector(v,-_).addScaledVector(b,-g).normalize()}return o.level}*near(e,t){let n=[...this.roots];for(;n.length;){let s=n.pop();if(!(!s.data||this.eye.distanceTo(s.center)-s.size*.75>t)){if(s.level===e){yield{key:`${s.face}/${s.level}/${s.x}/${s.y}`,center:s.center,size:s.size,face:s.face,level:s.level,x:s.x,y:s.y};continue}s.kids&&n.push(...s.kids)}}}};var rm=new ot;rm.setAttribute("position",new it(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));var X1=new as,An=class{material;mesh;constructor(e,t,n={}){this.material=new lt({glslVersion:bt,vertexShader:Jp,fragmentShader:`precision highp float;
in vec2 vUv;
out vec4 frag;
`+e,uniforms:t,defines:n,depthTest:!1,depthWrite:!1,blending:Vi}),this.mesh=new je(rm,this.material),this.mesh.frustumCulled=!1}get u(){return this.material.uniforms}render(e,t){e.setRenderTarget(t),e.render(this.mesh,X1)}};var Vh=(i,e,t=$t)=>new Ft(i,e,{type:t,format:It,minFilter:pt,magFilter:pt,depthBuffer:!1,generateMipmaps:!1}),Sc=class{transmit=Vh(256,64);multi=Vh(32,32);sky=Vh(64,1);body=null;uniforms={uAir:{value:new Le(0,6371,6471,1)},uAirCenter:{value:new M},uRay:{value:new M},uMie:{value:new M},uMieAbs:{value:new M},uMieG:{value:new M},uOzone:{value:new M},uAirH:{value:new Ce(8,1.2)},uSunSize:{value:.00465},tTransmit:{value:this.transmit.texture},tMulti:{value:this.multi.texture},tSkyLight:{value:this.sky.texture}};passT=new An(Ai+`
    void main(){
      vec2 uv = (vUv * vec2(256., 64.) - .5) / vec2(255., 63.);
      float b = uAir.y, t = uAir.z, H = sqrt((t - b) * (t + b)), rho = H * uv.y, r = sqrt(rho * rho + b * b);
      float lo = t - r, hi = rho + H, d = lo + uv.x * (hi - lo);
      float mu = d <= 0. ? 1. : clamp((H * H - rho * rho - d * d) / (2. * r * d), -1., 1.);
      vec3 od = vec3(0.), a, m; const int N = 48;
      for (int i = 0; i < N; i++) { float s = d * (float(i) + .5) / float(N); od += airExtinct(max(0., sqrt(r * r + s * s + 2. * r * mu * s) - b), a, m); }
      frag = vec4(exp(-od * d / float(N)), 1.);
    }`,this.uniforms);passM=new An(Ai+`
    uniform float uAlbedo;
    void main(){
      float muS = vUv.x * 2. - 1., b = uAir.y, r = b + clamp(vUv.y, .01, .99) * (uAir.z - b);
      vec3 p0 = vec3(0., r, 0.), L = vec3(sqrt(1. - muS * muS), muS, 0.), lum = vec3(0.), fms = vec3(0.);
      const int D = 64;
      for (int i = 0; i < D; i++) {
        float y = 1. - 2. * (float(i) + .5) / float(D), ph = 2.399963 * float(i), q = sqrt(1. - y * y);
        vec3 d = vec3(cos(ph) * q, y, sin(ph) * q), T = vec3(1.);
        float B = r * d.y, dg = B * B - (r - b) * (r + b), dt = B * B - (r - uAir.z) * (r + uAir.z);
        bool ground = d.y < 0. && dg > 0.; float end = ground ? -B - sqrt(dg) : -B + sqrt(max(dt, 0.)); const int S = 20; float h = end / float(S);
        for (int j = 0; j < S; j++) {
          vec3 p = p0 + d * h * (float(j) + .5), sR, sM; float pr = length(p); vec3 ext = max(airExtinct(max(0., pr - b), sR, sM), vec3(1e-7));
          vec3 st = exp(-ext * h), s = (sR + sM), I = (vec3(1.) - st) / ext;
          lum += T * toSun(pr, dot(p, L) / pr) * s * I / (4. * PI_); fms += T * s * I / (4. * PI_); T *= st;
        }
        if (ground) { vec3 p = p0 + d * end; float m = dot(normalize(p), L); lum += T * toSun(b + .01, m) * max(m, 0.) * uAlbedo / PI_; }
      }
      float k = 4. * PI_ / float(D);
      lum *= k / (4. * PI_) * 1.; fms *= k;
      frag = vec4(lum / max(vec3(1.) - min(fms, vec3(.97)), vec3(.03)), 1.);
    }`,{...this.uniforms,uAlbedo:{value:.3}});passS=new An(Ai+`
    void main(){
      float muS = vUv.x * 2. - 1., b = uAir.y, r = b + .05; vec3 p0 = vec3(0., r, 0.), L = vec3(sqrt(1. - muS * muS), muS, 0.), E = vec3(0.);
      const int D = 48;
      for (int i = 0; i < D; i++) {
        float y = sqrt((float(i) + .5) / float(D)), ph = 2.399963 * float(i), q = sqrt(1. - y * y); vec3 d = vec3(cos(ph) * q, y, sin(ph) * q), T = vec3(1.);
        float B = r * d.y, end = -B + sqrt(B * B - (r - uAir.z) * (r + uAir.z)), c = dot(d, L), prev = 0.; vec3 pm = phaseM(c); float pR = phaseR(c);
        const int S = 24;
        for (int j = 0; j < S; j++) {
          float f = float(j + 1) / float(S), cur = end * f * f, h = cur - prev; vec3 p = p0 + d * (prev + h * .5), sR, sM; prev = cur;
          float pr = length(p), hh = max(0., pr - b), m = dot(p, L) / pr; vec3 ext = max(airExtinct(hh, sR, sM), vec3(1e-7)), st = exp(-ext * h);
          vec3 ms = texture(tMulti, vec2(m * .5 + .5, hh / (uAir.z - b))).rgb;
          E += T * (toSun(pr, m) * (sR * pR + sM * pm) + ms * (sR + sM)) * (vec3(1.) - st) / ext; T *= st;
        }
      }
      frag = vec4(E * PI_ / float(D), 1.); // cosine-weighted directions
    }`,this.uniforms);use(e,t){let n=this.uniforms;if(n.uAir.value.x=t?1:0,!t||t===this.body)return;this.body=t;let s=t.air,r=t.radius/1e3,o=1e3;n.uAir.value.set(1,r,r+s.top/1e3,1),n.uRay.value.fromArray(s.rayleigh).multiplyScalar(o),n.uMie.value.fromArray(s.mie).multiplyScalar(o),n.uMieAbs.value.fromArray(s.mieAbsorb).multiplyScalar(o),n.uMieG.value.fromArray(s.mieG),n.uOzone.value.fromArray(s.ozone??[0,0,0]).multiplyScalar(o),n.uAirH.value.set(s.rayleighH/1e3,s.mieH/1e3),this.passM.u.uAlbedo.value=s.albedo,this.passT.render(e,this.transmit),this.passM.render(e,this.multi),this.passS.render(e,this.sky),e.setRenderTarget(null)}sunlight(e,t,n,s,r){let o=e.air,a=e.radius,l=a+o.top,c=a+Math.max(0,t),u=-Math.sqrt(Math.max(0,(c-a)*(c+a)))/c,f=Math.min(1,Math.max(0,(n-u+s)/(2*s)));if(f===0)return r.setRGB(0,0,0);if(c>l){let _=c*n,g=_*_-(c-l)*(c+l);if(n>0||g<0)return r.setRGB(1,1,1);n=(c*n+(-_-Math.sqrt(g)))/l,c=l-1}let p=-c*n+Math.sqrt(Math.max(0,c*c*(n*n-1)+l*l)),d=24,m=[0,0,0];for(let _=0;_<d;_++){let g=p*(_+.5)/d,h=Math.max(0,Math.sqrt(c*c+g*g+2*c*n*g)-a),v=Math.exp(-h/o.rayleighH),b=Math.exp(-h/o.mieH),y=o.ozone?Math.max(0,1-Math.abs(h-25e3)/15e3):0;for(let w=0;w<3;w++)m[w]+=o.rayleigh[w]*v+(o.mie[w]+o.mieAbsorb[w])*b+(o.ozone?o.ozone[w]*y:0)}return r.setRGB(f*Math.exp(-m[0]*p/d),f*Math.exp(-m[1]*p/d),f*Math.exp(-m[2]*p/d))}};var Y1=new Pt(1,192,96),Ir=745e5,Mc=14022e4,wc=class{mesh;u;body;constructor(e,t,n){this.body=e,this.u={tMap:{value:t},tRing:{value:n},uRot:{value:new Ie},uSun:{value:new M},uSunE:{value:new M},uTime:{value:0},uBlock:{value:[0,0,0,0].map(()=>new Le)},uSunAng:{value:.001},uCenter:{value:new M},uClose:{value:0}};let s={};t&&(s.MAP="1"),n&&(s.RING="1"),e.id==="neptune"&&(s.NEPTUNE="1"),this.mesh=new je(Y1,new lt({glslVersion:bt,uniforms:this.u,defines:s,vertexShader:`${Si} out vec3 vP, vW; void main(){ vP = position; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; ${Mi} }`,fragmentShader:`precision highp float; ${wi}
        in vec3 vP, vW; out vec4 frag; uniform sampler2D tMap, tRing; uniform mat3 uRot; uniform vec3 uSun, uSunE, uCenter; uniform float uTime, uClose; ${mn} ${mc}
        const float PI_ = 3.14159265;
        float wind(float y){ return sin(y * 34.) * .6 + sin(y * 13. + 1.) * .4; }
        vec3 tops(vec3 p){
          float lat = asin(clamp(p.y, -1., 1.)), lon = atan(-p.z, p.x);
          vec2 uv = vec2(lon / 6.2831853 + .5, .5 - lat / PI_);
          vec2 dx = dFdx(uv), dy = dFdy(uv); dx.x -= round(dx.x); dy.x -= round(dy.x);
          // small swirls, stretched along the wind, that keep the clouds sharp from close up
          vec3 q = vec3(p.x, p.y * 3.4, p.z); float k = .25 + .75 * uClose;
          float n1 = fbm(q * 38. + vec3(uTime * .00012 * wind(p.y), 0., 0.)) - .5, n2 = fbm(q * 170. + n1 * 5.) - .5, n3 = uClose > .02 ? fbm(q * 900. + n2 * 6.) - .5 : 0.;
          #ifdef MAP
            uv += vec2(n2 * .0045, n1 * .0035) * k;
            vec3 c = textureGrad(tMap, uv, dx, dy).rgb;
            float bump = n2 * .3 + n3 * .32 * uClose + n1 * .1;
            c *= 1. + bump * k * 1.1; c = mix(c, c * vec3(1.06, .98, .88), clamp(n1 * 1.6, -.6, .6) * k);
            #ifndef RING
              c = pow(c, vec3(1.12)) * vec3(1.04, .98, .9);
            #endif
            return c;
          #else
            float b = sin(lat * 9. + n1 * .5) * .5 + sin(lat * 21. + 2. + n1) * .25;
            #ifdef NEPTUNE
              vec3 c = mix(vec3(.30, .52, .68), vec3(.46, .68, .80), .5 + b * .28);
              float wisps = smoothstep(.66, .86, fbm(vec3(p.x * 9., p.y * 60., p.z * 9.) + uTime * 2e-5)) * smoothstep(.75, .35, abs(p.y));
              c = mix(c, vec3(.86, .92, .95), wisps * .55);
              vec2 spot = vec2(mod(lon - 1. - uTime * 1e-6 + PI_, 2. * PI_) - PI_, (lat + .35) * 2.3); c *= 1. - .3 * exp(-dot(spot, spot) * 26.);
            #else
              vec3 c = mix(vec3(.50, .73, .76), vec3(.60, .80, .82), .5 + b * .14); c = mix(c, vec3(.72, .86, .87), smoothstep(.55, 1., p.y) * .45);
            #endif
            return c * (1. + (n2 * .10 + n3 * .22 * uClose) * k);
          #endif
        }
        void main(){ ${Ti}
          vec3 p = normalize(vP); vec3 N = normalize(uRot * normalize(vP / vec3(1., ${((e.squash??1)**2).toFixed(5)}, 1.))), V = normalize(-vW);
          float nl = dot(N, uSun), nv = max(dot(N, V), 0.);
          float lit = max(nl, 0.) * smoothstep(-.02, .1, nl) + .0;
          float s = sunSeen(vW * .001, uSun);
          #ifdef RING
            // the rings throw thin curved shadows on the clouds
            vec3 pole = uRot * vec3(0., 1., 0.), rel = vW - uCenter; float dn = dot(uSun, pole), t = -dot(rel, pole) / dn;
            if (t > 0.) { float r = length(rel + uSun * t); if (r > ${Ir.toFixed(1)} && r < ${Mc.toFixed(1)}) s *= 1. - .92 * texture(tRing, vec2((r - ${Ir.toFixed(1)}) / ${(Mc-Ir).toFixed(1)}, .5)).a; }
          #endif
          vec3 c = tops(p) / PI_ * uSunE * lit * s * pow(max(nv, .02), .3) * .92;
          #ifdef RING
            c += tops(p) / PI_ * uSunE * .012 * (1. - smoothstep(-.1, .3, nl)); // ringshine on the night side
          #endif
          frag = vec4(c, 1.); }`})),this.mesh.frustumCulled=!1,this.mesh.matrixAutoUpdate=!1,this.mesh.matrixWorldAutoUpdate=!1}update(e,t,n){let s=this.body.radius;this.mesh.matrixWorld.compose(e,t,new M(s,s*(this.body.squash??1),s)),this.u.uRot.value.setFromMatrix4(om.makeRotationFromQuaternion(t)),this.u.uCenter.value.copy(e),this.u.uTime.value=n%1e8,this.u.uClose.value=Math.max(0,Math.min(1,1.6-(e.length()-s)/(s*.6)))}},om=new Ee,Tc=class{mesh;u;constructor(e,t){this.u={tRing:{value:e},uSun:{value:new M},uSunE:{value:new M},uCenter:{value:new M},uPole:{value:new M}},this.mesh=new je(new oo(Ir,Mc,256,8),new lt({glslVersion:bt,uniforms:this.u,side:zt,transparent:!0,depthWrite:!1,blending:mi,vertexShader:`${Si} out vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; ${Mi} }`,fragmentShader:`precision highp float; ${wi} in vec3 vW; out vec4 frag; uniform sampler2D tRing; uniform vec3 uSun, uSunE, uCenter, uPole; ${mn}
        void main(){ ${Ti}
          vec3 rel = vW - uCenter; float r = length(rel), x = (r - ${Ir.toFixed(1)}) / ${(Mc-Ir).toFixed(1)}; if (x < 0. || x > 1.) discard;
          vec4 t = texture(tRing, vec2(x, .5)); if (t.r > .98 && t.a < .02) discard;
          float px = fwidth(r), fine = vnoise(vec3(r / 9000., 1., 1.)) * smoothstep(9000., 2000., px) + vnoise(vec3(r / 1100., 7., 2.)) * smoothstep(1100., 250., px);
          float a = clamp(t.a * (.94 + .3 * (fine - .5 * step(px, 9000.))), 0., 1.);
          vec3 V = normalize(-vW); float sunSide = dot(uSun, uPole), eye = dot(V, uPole), mu0 = abs(sunSide), mu = max(abs(eye), .02);
          // planet's shadow across the rings
          float b = dot(rel, uSun), off = length(rel - uSun * b), sh = b < 0. ? smoothstep(${(t*.955).toFixed(1)}, ${(t*.985).toFixed(1)}, off) : 1.;
          float tau = -log(max(1. - a, .004)), c = dot(uSun, V), phase = .55 + .9 * pow(max(c, 0.), 6.) + .5 * pow(max(-c, 0.), 4.);
          float back = (1. - exp(-tau * (1. / mu + 1. / mu0))) * mu0 / (mu + mu0), thru = mu0 / max(abs(mu0 - mu), .02) * abs(exp(-tau / max(mu0, .03)) - exp(-tau / mu));
          float k = sunSide * eye > 0. ? back : thru * .55;
          vec3 ice = mix(vec3(.93, .85, .74), vec3(.98, .92, .84), t.r) * (.55 + .7 * t.r);
          float alpha = clamp(1. - exp(-tau / mu), 0., 1.);
          vec3 col = ice * uSunE * .33 * k * phase * sh * 3.4;
          frag = vec4(col / max(alpha, .02), alpha); }`})),this.mesh.frustumCulled=!1,this.mesh.matrixAutoUpdate=!1,this.mesh.matrixWorldAutoUpdate=!1,this.mesh.renderOrder=10}update(e,t){this.mesh.matrixWorld.makeRotationFromQuaternion(t).multiply(om.makeRotationX(-Math.PI/2)).setPosition(e),this.u.uCenter.value.copy(e),this.u.uPole.value.set(0,1,0).applyQuaternion(t)}};var Lo=(i,e,t={})=>new Ft(i,e,{type:$t,format:It,minFilter:pt,magFilter:pt,depthBuffer:!1,generateMipmaps:!1,...t}),$1=`
uniform sampler2D tColor, tDepth, tClouds, tPuff;
uniform vec3 uRight, uUp, uFwd, uSun, uSunE;
uniform vec4 uPole;     // planet's north, and how much it is squashed
uniform mat3 uToBody;
uniform float uSeed, uCloudH, uCloudTurn, uOvercast, uTimeS;
uniform vec4 uFog;       // colour and strength of the cloud the camera is inside
${Co}
${Ai}
${mn}
vec3 unsquash(vec3 v){ return v + uPole.xyz * dot(v, uPole.xyz) * uPole.w; }
vec2 ballHit(vec3 o, vec3 d, float R){ // near and far distances, robust from far away
  float b = -dot(o, d); vec3 c = o + d * b; float q = R * R - dot(c, c);
  if (q < 0.) return vec2(1e9, -1e9); q = sqrt(q); return vec2(b - q, b + q);
}
vec4 cloud(vec3 p, vec3 d, float dist, vec3 L){
  vec3 b = uToBody * normalize(p); vec2 uv = vec2(atan(-b.z, b.x) / 6.2831853 + .5 + uCloudTurn, .5 - asin(clamp(b.y, -1., 1.)) / PI_);
  float lod = log2(max(dist * 8192. / 40000. * .0016, 1.) );
  float c = textureLod(tClouds, uv, lod).r;
  vec3 q = b * 6371.; float drift = uTimeS * .012;
  // break the wide picture into real-looking puffs as you get nearer
  float near = 1. - smoothstep(900., 9000., dist), close = 1. - smoothstep(60., 500., dist);
  float n = 0.;
  if (near > 0.) { n = (fbm(q / 26. + vec3(0., drift * .02, 0.)) - .5) * 1.05; n += close * (fbm(q / 3.1 + n * 1.5 + vec3(drift * .1, 0., 0.)) - .5) * .8; }
  float dens = clamp(c * 1.18 - .05 + n * near * smoothstep(.02, .22, c) * (1.25 - c * .55), 0., 1.);
  float a = smoothstep(.04, .62, dens);
  float r = length(p), mu = dot(p, L) / r; vec3 sun = toSun(r, mu);
  float cs = dot(d, L); bool below = dot(d, p) > 0.;
  float fwd = pow(max(cs, 0.), 12.) * (1. - a) * 1.6;
  float thick = below ? mix(.62, .2, smoothstep(.2, 1., dens)) : mix(.62, .98, smoothstep(.1, .9, dens));
  // relief from the direction of the Sun: compare with the cloud a little way towards it
  vec3 bl = uToBody * L; float relief = 0.;
  { vec3 e = normalize(cross(vec3(0., 1., 0.), b)), nn = cross(b, e); vec2 o = vec2(dot(bl, e), -dot(bl, nn)) * .0011; float c2 = textureLod(tClouds, uv + o * vec2(.5, 1.), lod).r; relief = clamp((c - c2) * 1.3, -.35, .35); }
  if (close > 0.) { vec3 t = normalize(bl - b * dot(bl, b)); float n2 = (fbm((q + t * .55) / 3.1 + vec3(drift * .1, 0., 0.)) - .5); relief += clamp((n - n2) * .55, -.3, .3) * close; }
  vec3 lit = sun * max(thick + relief * (below ? .4 : 1.), .06) * smoothstep(-.12, .3, mu) + sun * fwd;
  vec3 col = (lit * .95 + skyLight(mu, r - uAir.y) * .75) / PI_ * vec3(.95, 1.02, 1.03);
  return vec4(col, a * uOvercast);
}
void main(){
  vec2 q = vUv * 2. - 1.;
  vec3 d = normalize(uFwd + uRight * q.x + uUp * q.y);
  vec3 col = texture(tColor, vUv).rgb;
  if (uAir.x > .5) {
    float z = viewDepth(texture(tDepth, vUv).r), dist = z > 1e19 ? 1e12 : z / dot(d, uFwd) * .001;
    vec3 o = unsquash(-uAirCenter), e = unsquash(d); float k = length(e); e /= k; dist *= k;
    vec3 L = normalize(unsquash(uSun));
    vec2 hit = ballHit(o, e, uAir.z);
    float t0 = max(hit.x, 0.), t1 = min(hit.y, dist);
    if (t1 > t0) {
      vec2 g = ballHit(o, e, uAir.y);
      bool ends = dist < hit.y || (g.x > 0. && g.x < 1e8), inside = hit.x < 0.;
      if (z > 1e19 && g.x > 0. && g.x < 1e8) t1 = min(t1, g.x);
      float c = dot(e, L); vec3 pm = phaseM(c); float pR = phaseR(c);
      vec3 T = vec3(1.), S = vec3(0.);
      float c0 = 1e9, c1 = 1e9;
      if (uOvercast > 0.) { vec2 ch = ballHit(o, e, uAir.y + uCloudH); if (ch.x > t0 && ch.x < t1) c0 = ch.x; if (ch.y > t0 && ch.y < t1) c1 = ch.y; }
      float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))) + uSeed);
      const int N = STEPS; float a = t0;
      for (int i = 0; i < N; i++) {
        float f = float(i + 1) / float(N);
        f = inside ? (ends && t1 < 60. ? f : f * f) : ends ? 1. - (1. - f) * (1. - f) : f;
        float b = mix(t0, t1, f), t = mix(a, b, .25 + .5 * j), h;
        if (c0 > a && c0 <= b) { vec4 cl = cloud(o + e * c0, e, c0, L); S += T * cl.a * cl.rgb; T *= 1. - cl.a; }
        if (c1 > a && c1 <= b) { vec4 cl = cloud(o + e * c1, e, c1, L); S += T * cl.a * cl.rgb; T *= 1. - cl.a; }
        vec3 p = o + e * t, sR, sM; float r = length(p); h = max(r - uAir.y, 0.); float mu = dot(p, L) / r;
        vec3 ext = max(airExtinct(h, sR, sM), vec3(1e-8)), st = exp(-ext * (b - a));
        vec3 ms = texture(tMulti, vec2(mu * .5 + .5, h / (uAir.z - uAir.y))).rgb;
        S += T * (toSun(r, mu) * (sR * pR + sM * pm) + ms * (sR + sM)) * (vec3(1.) - st) / ext;
        T *= st; a = b;
      }
      col = col * T + S * uSunE * uAir.w;
    }
    col = mix(col, uFog.rgb, uFog.a * (1. - exp(-min(dist, 1e4) * 4.)));
  }
  frag = vec4(col, 1.);
}`,Z1=`
uniform sampler2D tColor, tBloom, tExpose;
uniform vec4 uFlare;     // Sun on screen (xy), strength, how star-like it looks
uniform vec3 uFlareC;
uniform vec3 uFx;        // aspect, bloom, time seed
uniform vec4 uHeat;      // re-entry glow colour and amount
uniform float uDim;
vec3 tone(vec3 x){
  // film curve applied per colour, then bright areas drift towards white; keeps blue skies blue
  x *= .82; vec3 y = clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.);
  float l = dot(y, vec3(.2126, .7152, .0722)); return mix(y, vec3(l), .12 * smoothstep(.6, 1., l));
}
float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233)) + uFx.z) * 43758.5453); }
void main(){
  vec4 ex = texture(tExpose, vec2(.5));
  vec3 c = texture(tColor, vUv).rgb;
  c = mix(c, texture(tBloom, vUv).rgb, uFx.y);
  c *= ex.r;
  float seen = ex.g;
  if (uFlare.z > 0. && seen > .003) {
    vec2 d = (vUv - uFlare.xy) * vec2(uFx.x, 1.); float r = length(d);
    float glow = .0011 / (r * r + .0009) + .018 / (r + .05) * .35;
    // the points of the star come from the edges of the lens or eyelid: strong only while the Sun is a tiny, fierce point
    float ray = 0.;
    for (int i = 0; i < 3; i++) { float an = .32 + float(i) * 1.0471976; vec2 u = vec2(cos(an), sin(an)); float al = abs(dot(d, u)), ac = abs(dot(d, vec2(-u.y, u.x))); ray += exp(-ac * (360. + 1500. * al)) / (1. + al * al * 260.) * smoothstep(.5, 0., al); }
    float k = uFlare.z * seen;
    c += uFlareC * k * (glow * .55 + ray * uFlare.w * .95);
    // two faint ghosts opposite the Sun
    vec2 m = (vUv - .5) + (uFlare.xy - .5) * .55; float g1 = smoothstep(.05, .042, length(m * vec2(uFx.x, 1.))); m = (vUv - .5) + (uFlare.xy - .5) * 1.25; float g2 = smoothstep(.13, .10, length(m * vec2(uFx.x, 1.)));
    c += uFlareC * vec3(.55, .8, 1.) * (g1 * .012 + g2 * .005) * k * uFlare.w;
  }
  vec2 v = vUv - .5;
  if (uHeat.w > 0.) { float e = smoothstep(.12, .75, length(v)); c += uHeat.rgb * uHeat.w * e * e; }
  c *= 1. - .22 * smoothstep(.35, .95, length(v));
  c = tone(c * 1.05) * uDim;
  c = mix(c * 12.92, 1.055 * pow(max(c, vec3(1e-5)), vec3(1. / 2.4)) - .055, step(.0031308, c));
  frag = vec4(c + (hash(gl_FragCoord.xy) - .5) / 255. * 1.5, 1.);
}`,Ac=class{scene;lit;mips=[];ups=[];meter=Lo(64,64,{generateMipmaps:!0,minFilter:On});expose=[0,1].map(()=>new Ft(1,1,{type:Yt,format:It,minFilter:xt,magFilter:xt,depthBuffer:!1}));flip=0;air;down;up;lum;adapt;final;w=0;h=0;samples=-1;view;constructor(e,t,n){this.view={uRight:{value:new M},uUp:{value:new M},uFwd:{value:new M},uNear:{value:.1},uFar:{value:1e13},uLogDepth:{value:0},tDepth:{value:null}},this.air=new An($1,{...e,...this.view,tColor:{value:null},tClouds:{value:t},uSun:{value:new M},uSunE:{value:new M},uPole:{value:new Le(0,1,0,0)},uToBody:{value:new Ie},uSeed:{value:0},uCloudH:{value:5.5},uCloudTurn:{value:0},uOvercast:{value:1},uTimeS:{value:0},uFog:{value:new Le}},{STEPS:n}),this.down=new An(`uniform sampler2D tSrc; uniform vec2 uPx; uniform float uFirst;
      vec3 s(vec2 o){ vec3 c = texture(tSrc, vUv + o * uPx).rgb; return uFirst > .5 ? min(c, vec3(180.)) : c; }
      void main(){ vec3 a = s(vec2(0.)), b = s(vec2(-1,-1)) + s(vec2(1,-1)) + s(vec2(-1,1)) + s(vec2(1,1)), c = s(vec2(-2,0)) + s(vec2(2,0)) + s(vec2(0,-2)) + s(vec2(0,2)), d = s(vec2(-2,-2)) + s(vec2(2,-2)) + s(vec2(-2,2)) + s(vec2(2,2)); frag = vec4(a * .125 + b * .125 + c * .0625 + d * .03125, 1.); }`,{tSrc:{value:null},uPx:{value:new Ce},uFirst:{value:0}}),this.up=new An(`uniform sampler2D tSrc, tBase; uniform vec2 uPx; uniform float uK;
      vec3 s(vec2 o){ return texture(tSrc, vUv + o * uPx).rgb; }
      void main(){ vec3 c = s(vec2(0.)) * 4. + (s(vec2(-1,0)) + s(vec2(1,0)) + s(vec2(0,-1)) + s(vec2(0,1))) * 2. + s(vec2(-1,-1)) + s(vec2(1,-1)) + s(vec2(-1,1)) + s(vec2(1,1)); frag = vec4(mix(texture(tBase, vUv).rgb, c / 16., uK), 1.); }`,{tSrc:{value:null},tBase:{value:null},uPx:{value:new Ce},uK:{value:.62}}),this.lum=new An("uniform sampler2D tSrc; void main(){ vec2 q = vUv - .5; vec3 c = min(texture(tSrc, vUv).rgb, vec3(3.)); float l = dot(c, vec3(.2126, .7152, .0722)), w = exp(-dot(q, q) * 3.5); frag = vec4(l * l * w, w, 0., 1.); }",{tSrc:{value:null}}),this.adapt=new An(`uniform sampler2D tSrc, tOld, tDepth; uniform vec4 uSunAt; uniform vec3 uK; uniform vec2 uLim; uniform float uSunFar; ${Co}
      void main(){ vec2 m = textureLod(tSrc, vec2(.5), 6.).rg; float l = sqrt(m.x / max(m.y, 1e-4)); float want = clamp(uK.x / (l + 1e-4), uLim.x, uLim.y); vec2 old = texture(tOld, vec2(.5)).rg;
        float rate = want < old.r ? uK.z * 2.2 : uK.z; float e = old.r <= 0. || uK.y > .5 ? want : exp(mix(log(old.r), log(want), 1. - exp(-rate)));
        float s = 0.; if (uSunAt.w > 0.) for (int i = 0; i < 24; i++) { float a = float(i) * 2.399963, r = sqrt((float(i) + .5) / 24.) * .92; vec2 p = uSunAt.xy + vec2(cos(a), sin(a)) * r * uSunAt.zw; if (p.x < 0. || p.x > 1. || p.y < 0. || p.y > 1.) { p = clamp(p, .001, .999); } s += viewDepth(texture(tDepth, p).r) > uSunFar ? 1. : 0.; }
        s /= 24.; frag = vec4(e, uK.y > .5 ? s : mix(old.g, s, .5), l, 1.); }`,{tSrc:{value:null},tOld:{value:null},...this.view,uSunAt:{value:new Le},uK:{value:new M(.2,1,.05)},uLim:{value:new Ce(.4,5)},uSunFar:{value:1}}),this.final=new An(Z1,{tColor:{value:null},tBloom:{value:null},tExpose:{value:null},uFlare:{value:new Le},uFlareC:{value:new M(1,1,1)},uFx:{value:new M(1,.06,0)},uHeat:{value:new Le(1,.35,.1,0)},uDim:{value:1}})}resize(e,t,n,s){if(t===this.w&&n===this.h&&s===this.samples)return;this.w=t,this.h=n,this.samples=s,this.scene?.dispose(),this.scene?.depthTexture?.dispose(),this.lit?.dispose();for(let o of[...this.mips,...this.ups])o.dispose();let r=new yn(t,n,Yt);this.scene=Lo(t,n,{depthBuffer:!0,depthTexture:r,samples:s}),this.lit=Lo(t,n),this.mips=[],this.ups=[];for(let o=0,a=t>>1,l=n>>1;o<7&&Math.min(a,l)>=6;o++,a>>=1,l>>=1)this.mips.push(Lo(a,l)),this.ups.push(Lo(a,l));this.view.tDepth.value=r}finish(e,t,n,s){this.air.u.tColor.value=this.scene.texture,this.air.u.uSeed.value=Math.random(),this.air.render(e,this.lit),s();let r=this.lit.texture;this.mips.forEach((l,c)=>{this.down.u.tSrc.value=r,this.down.u.uFirst.value=c===0?1:0,this.down.u.uPx.value.set(1/(l.width*2),1/(l.height*2)),this.down.render(e,l),r=l.texture});for(let l=this.mips.length-2;l>=0;l--)this.up.u.tSrc.value=r,this.up.u.tBase.value=this.mips[l].texture,this.up.u.uPx.value.set(1/this.mips[l+1].width,1/this.mips[l+1].height),this.up.render(e,this.ups[l]),r=this.ups[l].texture;this.lum.u.tSrc.value=this.mips[Math.min(1,this.mips.length-1)].texture,this.lum.render(e,this.meter);let o=this.expose[this.flip],a=this.expose[this.flip^=1];this.adapt.u.tSrc.value=this.meter.texture,this.adapt.u.tOld.value=o.texture,this.adapt.u.uK.value.set(.18,n?1:0,t*1.6),this.adapt.render(e,a),this.final.u.tColor.value=this.lit.texture,this.final.u.tBloom.value=r,this.final.u.tExpose.value=a.texture,this.final.render(e,null)}get exposure(){return this.adapt.u}};var Ec=class{scene=new Fi;sizes=[70,900,16e3];cams=this.sizes.map(()=>new as);targets;size;frame=0;uniforms;enabled=!0;constructor(e,t){this.size=t,this.scene.matrixWorldAutoUpdate=!1;let n=e.capabilities.reversedDepthBuffer;this.targets=this.sizes.map(()=>{let s=new yn(t,t,Mn);return s.compareFunction=n?yo:_o,s.minFilter=s.magFilter=pt,new Ft(t,t,{depthTexture:s,generateMipmaps:!1})});for(let s of this.targets)e.setRenderTarget(s),e.clear(!0,!0,!1);e.setRenderTarget(null),this.uniforms={tShadow0:{value:this.targets[0].depthTexture},tShadow1:{value:this.targets[1].depthTexture},tShadow2:{value:this.targets[2].depthTexture},uShadowM:{value:this.sizes.map(()=>new Ee)},uShadowInfo:{value:new Le(0,n?1:0,1/t,0)},uShadowSize:{value:new M(...this.sizes)}}}q=new Xe;m=new Ee;a=new M;x=new M;y=new M;render(e,t,n,s,r,o,a=!1){let l=this.uniforms;if(l.uShadowInfo.value.x=t&&this.enabled&&!a?1:0,!t||!this.enabled)return;this.frame++;let c=Math.abs(n.y)>.9?this.x.set(1,0,0):this.x.set(0,1,0);this.m.lookAt(n,this.a.set(0,0,0),c),this.q.setFromRotationMatrix(this.m),this.x.set(1,0,0).applyQuaternion(this.q),this.y.set(0,1,0).applyQuaternion(this.q),this.a.copy(s).applyQuaternion(r);let u=l.uShadowInfo.value.y>.5;for(let f=0;f<(a?1:3);f++){if(f===2&&this.frame%4!==1&&this.frame>8){this.shift(f);continue}let p=this.sizes[f],d=p/2,m=this.cams[f],_=p/this.size,g=f===0?o:null,h=g?g.dot(this.x):0,v=g?g.dot(this.y):0,b=this.a.dot(this.x)+h,y=this.a.dot(this.y)+v,w=h-(b-Math.round(b/_)*_),S=v-(y-Math.round(y/_)*_),x=Math.max(p*1.5,9e3);m.left=-d,m.right=d,m.top=d,m.bottom=-d,m.near=0,m.far=x*2,m.position.copy(this.x).multiplyScalar(w).addScaledVector(this.y,S).addScaledVector(n,x),m.quaternion.copy(this.q),m.updateMatrixWorld(!0),m.updateProjectionMatrix(),e.setRenderTarget(this.targets[f]),e.clear(!0,!0,!1),e.render(this.scene,m);let T=l.uShadowM.value[f];T.set(.5,0,0,.5,0,.5,0,.5,0,0,u?1:.5,u?0:.5,0,0,0,1).multiply(m.projectionMatrix).multiply(m.matrixWorldInverse),this.last[f].copy(this.a),this.base[f].copy(T)}e.setRenderTarget(null)}last=this.sizes.map(()=>new M);base=this.sizes.map(()=>new Ee);shift(e){let t=this.a.clone().sub(this.last[e]);this.uniforms.uShadowM.value[e].copy(this.base[e]).multiply(this.m.makeTranslation(t.x,t.y,t.z))}};var am=`
uniform vec3 uBeta; // velocity as a share of light speed
vec3 aberrate(vec3 n, out float doppler){
  float b = length(uBeta);
  if (b < 1e-4) { doppler = 1.; return n; }
  vec3 d = uBeta / b; float c = dot(n, d), g = 1. / sqrt(1. - b * b);
  doppler = g * (1. + b * c);
  return normalize((n + d * ((g - 1.) * c + g * b)) / doppler);
}
`;function J1(i,e){let t=4600*(1/(.92*i+1.7)+1/(.92*i+.62))/100,n=t<=66?255:329.7*Math.pow(t-60,-.1332),s=t<=66?99.47*Math.log(t)-161.12:288.12*Math.pow(t-60,-.0755),r=t>=66?255:t<=19?0:138.52*Math.log(t-10)-305.04,o=a=>Math.pow(Math.max(0,Math.min(255,a))/255,2.2);return e.setRGB(o(n),o(s),o(r))}var Rc=class{group=new Bt;shared={uBeta:{value:new M},uPixel:{value:1},uGain:{value:1}};dots;dotPos=new Float32Array(se.length*3);dotLum=new Float32Array(se.length*4);lines=null;milky;names=[];constellations=[];constructor(){this.group.matrixAutoUpdate=!1;let e=new ot;e.setAttribute("position",new it(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let t=Xi(!0);qi(t,`${Vn}sky/milkyway.webp`).catch(()=>{});let n=jn(1,0,0),s=jn(0,1,0),r=jn(0,0,1);this.milky=new lt({glslVersion:bt,depthTest:!1,depthWrite:!1,uniforms:{...this.shared,tSky:{value:t},uInv:{value:new Ee},uToEq:{value:new Ie().set(n.x,n.y,n.z,s.x,s.y,s.z,r.x,r.y,r.z)},uTan:{value:new M}},vertexShader:"uniform mat4 uInv; uniform vec3 uTan; out vec3 vDir; void main(){ vDir = mat3(uInv) * vec3(position.xy * uTan.xy, -1.); gl_Position = vec4(position.xy, .5, 1.); }",fragmentShader:`precision highp float; in vec3 vDir; out vec4 frag; uniform sampler2D tSky; uniform mat3 uToEq; uniform float uGain; ${am}
        void main(){ float dop; vec3 n = normalize(vDir);
          // undo the squeeze to find which part of the sky is seen here
          float b = length(uBeta); if (b > 1e-4) { vec3 d = uBeta / b; float c = dot(n, d), g = 1. / sqrt(1. - b * b), k = g * (1. - b * c); n = normalize((n + d * ((g - 1.) * c - g * b)) / k); dop = 1. / k; } else dop = 1.;
          vec3 e = uToEq * n; vec2 uv = vec2(.5 - atan(e.y, e.x) / 6.2831853, .5 - asin(clamp(e.z, -1., 1.)) / 3.14159265);
          vec2 dx = dFdx(uv), dy = dFdy(uv); dx.x -= round(dx.x); dy.x -= round(dy.x);
          vec3 c = textureGrad(tSky, uv, dx, dy).rgb;
          frag = vec4(max(c - .0035, 0.) * vec3(.92, .96, 1.08) * .05 * uGain * min(dop * dop * dop, 12.), 1.); }`});let o=new je(e,this.milky);o.renderOrder=-100,this.dots=new ot,this.dots.setAttribute("position",new it(this.dotPos,3)),this.dots.setAttribute("light",new it(this.dotLum,4)),this.add(o),this.add(new xr(this.dots,this.pointMaterial()),-98),this.load()}add(e,t=-100){e.frustumCulled=!1,e.matrixAutoUpdate=!1,e.renderOrder=t,this.group.add(e)}pointMaterial(){return new lt({glslVersion:bt,depthTest:!1,depthWrite:!1,blending:Sn,uniforms:this.shared,vertexShader:`in vec4 light; uniform float uPixel, uGain; out vec3 vC; ${am}
        void main(){ float dop; vec3 n = aberrate(normalize(position), dop); vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * n, 1.); p.z = p.w * .5; gl_Position = p;
          float f = light.w * uGain * min(dop * dop * dop, 20.); float s = clamp(1.7 + 1.5 * log2(1. + f * 2.2), 1.7, 9.); gl_PointSize = s * uPixel * 1.5;
          vec3 c = light.rgb; float sh = clamp((dop - 1.) * .55, -.8, .8); c = c * vec3(1. - sh, 1., 1. + sh);
          vC = c * f / (s * s) * 7.; }`,fragmentShader:"precision highp float; in vec3 vC; out vec4 frag; void main(){ vec2 q = gl_PointCoord * 2. - 1.; float r = dot(q, q); if (r > 1.) discard; frag = vec4(vC * exp(-r * 4.5) * (1. - r), 1.); }"})}async load(){let e=new Int16Array(await(await fetch(`${Vn}sky/stars.bin`)).arrayBuffer()),t=e.length/4,n=new Float32Array(t*3),s=new Float32Array(t*4),r=new M,o=new He,a=[];for(let d=0;d<t;d++){jn(e[d*4]/32767,e[d*4+1]/32767,e[d*4+2]/32767,r).normalize(),r.toArray(n,d*3),d<400&&a.push(r.clone());let m=e[d*4+3]&65535,_=(m>>8)/20-2,g=(m&255)/80-.5;J1(g,o);let h=1/(.3*o.r+.5*o.g+.2*o.b);s[d*4]=o.r*h,s[d*4+1]=o.g*h,s[d*4+2]=o.b*h,s[d*4+3]=1.35*Math.pow(10,-.4*_*.86)}let l=new ot;l.setAttribute("position",new it(n,3)),l.setAttribute("light",new it(s,4)),this.add(new xr(l,this.pointMaterial()),-99);let c=await(await fetch(`${Vn}sky/sky.json`)).json();this.names=c.names.filter(([d])=>a[d]).map(([d,m])=>({name:m,dir:a[d]}));let u=(d,m)=>jn(Math.cos(m*Fe)*Math.cos(d*Fe),Math.cos(m*Fe)*Math.sin(d*Fe),Math.sin(m*Fe));this.constellations=c.cons.map(([d,m,_])=>({name:d,dir:u(m,_)}));let f=[];for(let d of c.lines)for(let m of d)for(let _=0;_+3<m.length;_+=2)f.push(...u(m[_],m[_+1]).toArray(),...u(m[_+2],m[_+3]).toArray());let p=new ot;p.setAttribute("position",new it(new Float32Array(f.map(d=>d*1e6)),3)),this.lines=new Fs(p,new vr({color:1384491,blending:Sn,depthTest:!1,depthWrite:!1,toneMapped:!1})),this.lines.visible=this.wantLines,this.add(this.lines,-97)}wantLines=!1;showLines(e){this.wantLines=e,this.lines&&(this.lines.visible=e)}get linesShown(){return this.wantLines}setView(e,t,n){this.milky.uniforms.uInv.value.copy(e),this.milky.uniforms.uTan.value.set(t,n,0)}setDot(e,t,n,s){t.toArray(this.dotPos,e*3),this.dotLum[e*4]=n.r,this.dotLum[e*4+1]=n.g,this.dotLum[e*4+2]=n.b,this.dotLum[e*4+3]=s}flushDots(){this.dots.attributes.position.needsUpdate=!0,this.dots.attributes.light.needsUpdate=!0}};var lm=260,Cc=class{group=new Bt;u={uTime:{value:0},uTint:{value:new M(1,1,1)},uNearness:{value:0},uRight:{value:new M},uUp:{value:new M}};disc;corona;constructor(){this.disc=new je(new Pt(1,128,64),new lt({glslVersion:bt,uniforms:this.u,vertexShader:`${Si} out vec3 vP, vN, vW; void main(){ vP = position; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix) * position); gl_Position = projectionMatrix * viewMatrix * w; ${Mi} }`,fragmentShader:`precision highp float; ${wi} in vec3 vP, vN, vW; out vec4 frag; uniform float uTime, uNearness; ${mn}
        vec2 cells(vec3 p){ vec3 i = floor(p), f = fract(p); float a = 9., b = 9.; for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) for (int z = -1; z <= 1; z++) { vec3 g = vec3(float(x), float(y), float(z)); vec3 o = hash33(i + g); vec3 r = g + o * .8 + .1 - f; float d = dot(r, r); if (d < a) { b = a; a = d; } else if (d < b) b = d; } return sqrt(vec2(a, b)); }
        void main(){ ${Ti}
          vec3 p = normalize(vP); float mu = clamp(dot(normalize(vN), normalize(-vW)), 0., 1.);
          vec3 limb = vec3(1.) - vec3(.45, .58, .74) * (1. - mu) - vec3(.08, .12, .1) * (1. - mu) * (1. - mu);
          // spots live in two belts either side of the equator
          float belt = smoothstep(.62, .3, abs(p.y)) * smoothstep(.05, .16, abs(p.y));
          float s = fbm(p * 5.5 + vec3(0., 3.7, uTime * 1e-5)) * .7 + vnoise(p * 23.) * .3;
          float pen = smoothstep(.60, .645, s) * belt, umb = smoothstep(.655, .69, s) * belt;
          float gran = 0.;
          if (uNearness > .01) { vec2 c = cells(p * 260. + vec3(uTime * .0035)); vec2 c2 = cells(p * 90. + vec3(3.) + uTime * .0008); gran = (smoothstep(0., .28, c.y - c.x) - .72) * .42 + (smoothstep(0., .35, c2.y - c2.x) - .7) * .16; gran *= uNearness; }
          float fac = smoothstep(.5, .75, fbm(p * 14. + 9.)) * belt * (1. - mu) * .5; // bright faculae near the edge
          vec3 c = vec3(1., .93, .83) * limb * (1. + gran + fac);
          c *= mix(vec3(1.), vec3(.62, .5, .4), pen); c *= mix(vec3(1.), vec3(.2, .13, .09), umb);
          c = mix(c, c * vec3(1.08, .82, .52), uNearness * .55);
          frag = vec4(c * ${lm.toFixed(1)} * mix(1., .006, uNearness), 1.); }`})),this.corona=new je(new zi(2,2),new lt({glslVersion:bt,uniforms:this.u,blending:Sn,transparent:!0,depthWrite:!1,vertexShader:`${Si} uniform vec3 uRight, uUp; out vec2 vQ; void main(){ vQ = position.xy * 7.; vec4 w = modelMatrix * vec4(0., 0., 0., 1.); w.xyz += (uRight * position.x + uUp * position.y) * 7. * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * viewMatrix * w; ${Mi} if (gl_Position.w > 0.) gl_Position /= gl_Position.w; /* so far away, dividing later loses precision */ }`,fragmentShader:`precision highp float; ${wi} in vec2 vQ; out vec4 frag; uniform float uTime, uNearness; ${mn}
        void main(){ ${Ti}
          float r = length(vQ); if (r < .97 || r > 7.) discard; vec2 d = vQ / r; float t = uTime * .00006;
          float rays = fbm(vec3(d * 3.2, t)) * .75 + fbm(vec3(d * 11., t * 2. + r * .12)) * .45;
          float stream = pow(abs(d.x), 3.) * .8 + .45; // long streamers near the equator, short plumes at the poles
          float f = pow(1. / r, 3.4) * (.35 + rays * 1.15) * stream + pow(1. / r, 9.) * .9;
          f *= smoothstep(7., 3., r);
          vec3 c = vec3(1., .97, .94) * f * .55;
          float a = atan(vQ.y, vQ.x), pr = smoothstep(.62, .8, fbm(vec3(d * 6.5, 4. + t))) ; // prominences
          c += vec3(1., .22, .16) * pr * smoothstep(.09, 0., r - 1. - .045 * pr) * 1.6;
          frag = vec4(c * mix(1., .4, uNearness), 1.); }`})),this.corona.renderOrder=5;for(let e of[this.disc,this.corona])e.frustumCulled=!1,e.matrixAutoUpdate=!1,e.matrixWorldAutoUpdate=!1,this.group.add(e);this.group.matrixAutoUpdate=!1}update(e,t,n,s,r){let o=Math.max(0,Math.min(1,(t/e.length()-.02)/.12));this.u.uTime.value=n%1e6,this.u.uNearness.value=o,this.u.uRight.value.copy(s),this.u.uUp.value.copy(r);for(let a of[this.disc,this.corona])a.matrixWorld.makeScale(t,t,t).setPosition(e)}};var dm={low:{scale:.7,samples:2,detail:1.7,shadow:1024,steps:8,maps:4096},medium:{scale:.85,samples:2,detail:2.2,shadow:1536,steps:11,maps:4096},high:{scale:1,samples:4,detail:2.8,shadow:2048,steps:14,maps:8192},ultra:{scale:1.25,samples:4,detail:3.6,shadow:4096,steps:20,maps:8192}},K1=new Set(["p_taurus","p_apollo17","p_tranquility","p_hadley","p_tycho","p_copernicus","p_jezero"]),Gh=3.3,cm=new Pt(1,128,64),um=new Ee,Et=new M,Hs=new M,Do=new Xe,mt=new He;function hm(i,e){if(e>=1+i)return 0;if(e<=Math.abs(i-1))return Math.min(1,i*i);let t=Math.acos(re((e*e+1-i*i)/(2*e),-1,1)),n=Math.acos(re((e*e+i*i-1)/(2*e*i),-1,1));return re((t+i*i*n-.5*Math.sqrt(Math.max(0,(1+i-e)*(e+1-i)*(e-1+i)*(e+1+i))))/Math.PI,0,1)}var Pc=class{renderer;scene=new Fi;camera=new cn(60,1,.08,4e13);air=new Sc;stars=new Rc;sun=new Cc;shadows;post;visuals;solid;rings;pool;soil=Qp();clouds=Xi(!1);night=Xi(!1);patchTex=new Map;quality;autoScale=1;onlineEarth=!0;blind=!1;time=0;sunHere=new He(1,1,1);sunDir=new M(1,0,0);energyHere=Gh;beta=new M;airBody=null;constructor(e,t,n){let s=document.createElement("canvas").getContext("webgl2");if(!s)throw new Error("webgl2");let r=!!s.getExtension("EXT_clip_control");s.getExtension("WEBGL_lose_context")?.loseContext(),this.quality=n,this.pool=t;let o=this.renderer=new sc({canvas:e,antialias:!1,powerPreference:"high-performance",reversedDepthBuffer:r,logarithmicDepthBuffer:!r,stencil:!1,alpha:!1});o.toneMapping=Fn,o.autoClear=!1,o.info.autoReset=!1,o.setClearColor(0,1),Kp(Math.min(n.maps,o.capabilities.maxTextureSize)),this.shadows=new Ec(o,n.shadow),this.post=new Ac(this.air.uniforms,this.clouds,n.steps),this.solid=jp(this.air.uniforms,this.shadows.uniforms),qi(this.clouds,`${Vn}maps/earth_clouds.webp`,!0).catch(()=>{}),qi(this.night,`${Vn}maps/earth_night.webp`,!0).catch(()=>{});let a=Xi(!0);a.wrapS=1001,qi(a,`${Vn}maps/saturn_ring.png`).catch(()=>{}),this.rings=new Tc(a,se[at.saturn].radius),this.visuals=se.map(l=>this.makeVisual(l,a)),t.onSlopes=l=>{let c=this.visuals[l.body],u=Gs(l.data,l.w,l.h,!0);u.wrapT=1001,c.slopes?.dispose(),c.slopes=u,c.shared.tSlopes.value=u,c.shared.uSlopeRange.value.set(l.min,l.max)},this.scene.matrixWorldAutoUpdate=!1,this.camera.matrixWorldAutoUpdate=!0}groundFor(e,t,n){let s={...this.air.uniforms,...this.shadows.uniforms,uLampPos:this.solid.uLampPos,uLampDir:this.solid.uLampDir,uLampOn:this.solid.uLampOn};return e.id==="earth"&&Object.assign(s,{tNight:{value:this.night},tClouds:{value:this.clouds},uCloudTurn:{value:0}}),e.patches&&Object.assign(s,{tPatch0:{value:Ei(128,128,128)},tPatch1:{value:Ei(128,128,128)},uPatch0:{value:new Le(0,0,1,1)},uPatch1:{value:new Le(0,0,1,1)},uPatchOn:{value:{x:0,y:0,isVector2:!0}}}),zh({map:t,slopes:n,soil:this.soil},s)}definesFor(e){let t={};return e.id==="earth"&&(t.EARTH="1"),e.patches&&(t.PATCH="1"),t}makeVisual(e,t){let n={def:e,rel:new M,px:0,dist:1e30,shared:null,map:null,slopes:null,asked:!1,loaded:!1,globe:null,giant:null,deck:null,surface:null,sun:new M(1,0,0),energy:1};if(e.kind==="star")return n;if(n.map=e.map?Xi(!0):Ei(255,255,255,255,!0),e.kind==="gas")return n.giant=new wc(e,e.map?n.map:null,e.id==="saturn"?t:null),n;if(n.slopes=Ei(128,128,128),n.shared=this.groundFor(e,n.map,n.slopes),n.shared.uRadius.value=e.radius,mt.set(e.color),n.shared.uTint.value.set(mt.r,mt.g,mt.b),n.globe=this.still(new je(cm,Io(n.shared,{},this.definesFor(e)))),e.deck){let s=e.deck.map?Xi(!0):Ei(255,255,255,255,!0),r=zh({map:s,slopes:Ei(128,128,128),soil:this.soil},{...this.air.uniforms});r.uRadius.value=e.radius+e.deck.height,mt.set(e.deck.color),r.uTint.value.set(mt.r,mt.g,mt.b),n.deck={mesh:this.still(new je(cm,Io(r,{},{}))),shared:r,map:s,loaded:!e.deck.map}}return n}still(e){return e.matrixAutoUpdate=!1,e.matrixWorldAutoUpdate=!1,e.frustumCulled=!1,e}prepare(e){let t=this.visuals[e];t.asked||!t.def.map||(t.asked=!0,qi(t.map,`${Vn}maps/${t.def.map}.webp`).then(()=>{t.loaded=!0,t.shared?.uTint.value.set(1,1,1)},()=>{t.asked=!1}),t.deck&&!t.deck.loaded&&qi(t.deck.map,`${Vn}maps/${t.def.deck.map}.webp`).then(()=>{t.deck.loaded=!0,t.deck.shared.uTint.value.set(1,1,1)},()=>{}))}openSurface(e){let t=this.visuals[e],n=t.def;if(t.surface)return t.surface;this.prepare(e);let s=n.height?Pr[n.height]:null;this.pool.addWorld({body:e,id:n.id,radius:n.radius,rough:n.rough??.4,craters:n.craters??0,assets:new URL(Vn,location.href).href,height:n.height,patches:n.patches??[],live:n.id==="earth"&&this.onlineEarth,slopeStep:s&&s.w>2048&&this.quality.maps<8192?2:1,mapRes:n.map?2*Math.PI*n.radius/2048:n.radius*.12});for(let r of n.patches??[]){if(this.patchTex.has(r)||!Pr[r])continue;let o=Xi(!1);o.wrapS=1001,this.patchTex.set(r,o),K1.has(r)&&qi(o,`${Vn}maps/${r}.webp`,!0).then(()=>{o.userData.ok=!0},()=>{})}return t.surface=new bc(n,e,this.pool,t.shared,this.definesFor(n)),t.surface}closeSurface(e){let t=this.visuals[e];t.surface&&(t.surface.dispose(),this.pool.dropWorld(e),t.surface=null)}surface(e){return this.visuals[e].surface}resize(e,t){let n=Math.min(window.devicePixelRatio||1,2),s=this.renderer;s.setPixelRatio(1);let r=this.quality.scale*this.autoScale*(n>1?Math.sqrt(n):1),o=Math.max(64,Math.round(e*r)),a=Math.max(64,Math.round(t*r));(s.domElement.width!==o||s.domElement.height!==a)&&s.setSize(o,a,!1),this.camera.aspect=e/t,this.post.resize(s,o,a,this.quality.samples)}place(e,t){let n=this.camera,s=this.renderer.domElement.height;n.fov!==t.fov&&(n.fov=t.fov),n.position.set(0,0,0),n.quaternion.copy(t.quat),n.updateProjectionMatrix(),n.updateMatrixWorld(!0);let r=s/(2*Math.tan(t.fov*Math.PI/360));this.time=e.t;let o=e.pos[t.ref],a=Math.max(.05,Hs.copy(o).add(t.pos).length()/149597870700),l=Math.pow(re(a,.05,45),1.65);for(let c=0;c<se.length;c++){let u=this.visuals[c];if(u.rel.subVectors(e.pos[c],o).sub(t.pos),u.dist=u.rel.length(),u.px=u.dist<=u.def.radius?1e6:Math.asin(u.def.radius/u.dist)*r,c>0){let f=e.pos[c].length();u.sun.copy(e.pos[c]).multiplyScalar(-1/f),u.energy=Gh/(f/149597870700)**2*l}}this.sunDir.copy(this.visuals[0].rel).normalize(),this.energyHere=Gh/a**2*l}blockers(e,t){let n=this.visuals[e],s=0;for(let r=1;r<se.length&&s<4;r++){if(r===e)continue;let o=this.visuals[r];Et.subVectors(o.rel,n.rel);let a=Et.dot(n.sun);if(a<=0||a>5e10)continue;Et.addScaledVector(n.sun,-a).length()<n.def.radius+o.def.radius+a*.0095&&t[s++].set(o.rel.x/1e3,o.rel.y/1e3,o.rel.z/1e3,o.def.radius/1e3)}for(;s<4;)t[s++].w=0}sunSeen(e){let t=Et.subVectors(this.visuals[0].rel,e),n=t.length(),s=se[0].radius/n;t.divideScalar(n);let r=1;for(let o=1;o<se.length;o++){let a=this.visuals[o];Hs.subVectors(a.rel,e);let l=Hs.length(),c=a.def.radius*(a.def.squash??1),u=Hs.dot(t);if(u<=0||l<=c||u>n)continue;let f=Math.asin(c/l),p=Math.acos(re(u/l,-1,1));p>f+s||(r*=1-hm(f/s,p/s))}return r}render(e,t,n,s,r,o){let a=this.renderer,l=this.scene,c=this.camera;a.info.reset();let u=l.children.filter(P=>P.userData.keep);l.children.length=0,l.children.push(this.stars.group,...u);let f=this.visuals.map((P,U)=>({i:U,k:P.dist/P.def.radius})).filter(P=>this.visuals[P.i].def.kind==="rock"&&P.k<30).sort((P,U)=>P.k-U.k).slice(0,2).map(P=>P.i);this.visuals.forEach((P,U)=>{P.surface&&!f.includes(U)&&P.dist/P.def.radius>45&&this.closeSurface(U)});let p=-1,d=.006;this.visuals.forEach((P,U)=>{P.def.air&&P.def.radius/P.dist>d&&(d=P.def.radius/P.dist,p=U)});let m=this.airBody=p>=0?se[p]:null;this.air.use(a,m);let _=this.post.air.u,g=this.sunSeen(r);if(this.sunHere.setScalar(g),this.air.uniforms.uSunSize.value=re(se[0].radius/this.visuals[0].dist,1e-4,.2),_.uFog.value.w=0,m){let P=this.visuals[p],U=this.air.uniforms;U.uAirCenter.value.copy(P.rel).multiplyScalar(.001);let D=P.dist<m.radius+m.air.top;U.uAir.value.w=D?Math.max(this.moonShade(p,r),.004):1,Do.copy(e.rot[p]);let k=Et.set(0,1,0).applyQuaternion(Do),G=m.squash??1;_.uPole.value.set(k.x,k.y,k.z,1/G-1),_.uToBody.value.setFromMatrix4(um.makeRotationFromQuaternion(Do)).transpose(),_.uSun.value.copy(P.sun),_.uSunE.value.setScalar(P.energy),_.uOvercast.value=m.id==="earth"?1:0,_.uTimeS.value=n%5e3;let W=Hs.copy(r).sub(P.rel),B=W.length()-m.radius;if(B<m.air.top*1.5){let X=W.normalize().dot(P.sun);this.air.sunlight(m,B,X,U.uSunSize.value,mt),this.sunHere.multiply(mt)}if(m.deck){let X=Math.exp(-(((P.dist-m.radius-m.deck.height)/5e3)**2)),Y=re(Et.copy(P.rel).normalize().dot(P.sun)*-1+.1,.01,1);mt.set(m.deck.color).multiplyScalar(P.energy*.25*Y),_.uFog.value.set(mt.r,mt.g,mt.b,X)}}if(this.visuals.forEach((P,U)=>{if(U===0)return;let D=P.def;P.px>2&&this.prepare(U);let k=P.px>.6,G=e.pos[U].length()/149597870700,W=-Et.copy(P.rel).normalize().dot(P.sun),B=re((1+W)/2,5e-4,1)**1.4,X=-26.74+5*Math.log10(G)-2.5*Math.log10(Math.max(1e-30,D.albedo*(D.radius/P.dist)**2*B));mt.set(D.color);let Y=.3*mt.r+.5*mt.g+.2*mt.b;if(this.stars.setDot(U,Et,mt.multiplyScalar(1/Y),1.35*Math.pow(10,-.4*X*.86)*(1-re((P.px-.6)/.9,0,1))),!k)return;let ee=f.includes(U)&&P.px>14;if(P.giant){P.giant.update(P.rel,e.rot[U],this.time),P.giant.u.uSun.value.copy(P.sun),P.giant.u.uSunE.value.setScalar(P.energy),P.giant.u.uSunAng.value=se[0].radius/e.pos[U].length(),this.blockers(U,P.giant.u.uBlock.value),l.children.push(P.giant.mesh),D.id==="saturn"&&(this.rings.update(P.rel,e.rot[U]),this.rings.u.uSun.value.copy(P.sun),this.rings.u.uSunE.value.setScalar(P.energy),l.children.push(this.rings.mesh));return}let fe=P.shared;this.light(U,fe,e);let be=P.dist-D.radius,Ye=D.deck&&be>D.deck.height;if(P.deck&&Ye){let me=P.deck.shared,Se=D.radius+D.deck.height;for(let Ne of["uSun","uSunE","uRot"])me[Ne].value.copy(fe[Ne].value);if(me.uBlock.value=fe.uBlock.value,P.deck.mesh.matrixWorld.compose(P.rel,e.rot[U],Et.set(Se,Se,Se)),l.children.push(P.deck.mesh),be>D.deck.height*3)return}ee&&this.openSurface(U);let Z=P.surface;Z&&(Z.detail=this.quality.detail*re(60/c.fov,1,3),Z.paintOn=D.id==="earth"&&this.onlineEarth,Z.update(P.rel,e.rot[U],n),D.patches&&this.choosePatches(P,Z)),Z?.ready?Ye||l.children.push(Z.group):Ye||(P.globe.matrixWorld.compose(P.rel,e.rot[U],Et.set(D.radius,D.radius,D.radius)),l.children.push(P.globe))}),this.blind)return;this.stars.flushDots(),this.stars.shared.uBeta.value.copy(this.beta),this.stars.shared.uPixel.value=a.domElement.height/1e3;let h=this.visuals[0];this.sun.update(h.rel,h.def.radius,this.time,Et.set(1,0,0).applyQuaternion(c.quaternion),Hs.set(0,1,0).applyQuaternion(c.quaternion)),l.children.push(this.sun.group);let v=this.visuals[f[0]??-1],b=v?.surface,y=this.shadows.scene.children.filter(P=>P.userData.keep);this.shadows.scene.children.length=0,this.shadows.scene.children.push(...y),!!b&&b.ready&&v.dist-v.def.radius<72e3?(this.shadows.scene.children.push(b.shadowGroup),this.shadows.render(a,Et.copy(v.rel).normalize().dot(v.sun)<.12,v.sun,b.eye,e.rot[f[0]],r)):this.shadows.render(a,g>0,this.sunDir,Et.set(0,0,0),Do.identity(),r,!0),this.lightSolids(r,m);let S=Math.tan(c.fov*Math.PI/360),x=S*c.aspect,T=this.post.view;this.stars.setView(c.matrixWorld,x,S),T.uRight.value.set(1,0,0).applyQuaternion(c.quaternion).multiplyScalar(x),T.uUp.value.set(0,1,0).applyQuaternion(c.quaternion).multiplyScalar(S),T.uFwd.value.set(0,0,-1).applyQuaternion(c.quaternion),T.uNear.value=c.near,T.uFar.value=c.far,T.uLogDepth.value=a.capabilities.logarithmicDepthBuffer?2/(Math.log(c.far+1)/Math.LN2):0,a.setRenderTarget(this.post.scene),a.clear(!0,!0,!1),a.render(l,c);let I=this.post.final.u,R=this.post.exposure;if(Et.copy(this.sunDir).applyQuaternion(Do.copy(c.quaternion).invert()),Et.z<0){let P=.5-Et.x/Et.z/x/2,U=.5-Et.y/Et.z/S/2,D=Math.tan(Math.min(1.4,se[0].radius/h.dist))/2,k=this.sunHere,G=Math.max(k.r,k.g,k.b),W=re(1.6-2*Math.max(Math.abs(P-.5),Math.abs(U-.5)),0,1),B=m?re(1-(this.visuals[p].dist-m.radius)/(m.air.scaleHeight*3.2),0,1)*re(m.air.density*4,0,1):0,X=h.def.radius/h.dist;I.uFlare.value.set(P,U,W*(G>0?1:0)*re(Math.pow(.00465/X,-.35),.25,1.4)*re(1.2-X*9,0,1)*(.35+.65*(1-B)),Math.max(.02,1-B*1.15)*re(.03/X,.05,1)),I.uFlareC.value.set(k.r,k.g*.96,k.b*.9),R.uSunAt.value.set(P,U,D/x,D/S),R.uSunFar.value=Math.min(h.dist*.5,1e19)}else I.uFlare.value.z=0,R.uSunAt.value.w=0;I.uFx.value.set(c.aspect,.055,n%10),this.post.finish(a,t,s,o)}lightSolids(e,t){let n=this.solid,s=1,r=0;this.visuals.forEach((l,c)=>{if(c===0)return;let u=l.def.radius/Hs.subVectors(l.rel,e).length();u>r&&(r=u,s=c)}),r=Math.min(1,r);let o=this.visuals[s],a=o.def;n.uSunDir.value.copy(this.sunDir),n.uSunLight.value.copy(this.sunHere).multiplyScalar(this.energyHere),n.uSunRaw.value.setScalar(this.energyHere),n.uUp.value.subVectors(e,o.rel).normalize(),mt.set(a.color),n.uGround.value.copy(mt).multiplyScalar(a.albedo*1.1/Math.max(.05,.3*mt.r+.5*mt.g+.2*mt.b)),n.uCap.value.set(Math.sqrt(Math.max(0,1-r*r)),r*r,t===a&&o.dist<a.radius+(a.air?.top??0)?1:0,this.shadows.enabled?1:0)}moonShade(e,t){let n=1,s=this.visuals[0].rel,r=s.length();for(let o=1;o<se.length;o++){if(o===e||se[o].parent!==se[e].id&&se[e].parent!==se[o].id)continue;let a=this.visuals[o],l=Et.subVectors(a.rel,t).length(),c=a.def.radius/l,u=se[0].radius/r,f=Et.angleTo(s);Et.dot(s)<=0||f>c+u||(n*=1-hm(c/u,f/u))}return n}light(e,t,n){let s=this.visuals[e];t.uRot.value.setFromMatrix4(um.makeRotationFromQuaternion(n.rot[e])),t.uSun.value.copy(s.sun),t.uSunE.value.setScalar(s.energy),t.uTime.value=this.time%3600,t.uSunAng.value=se[0].radius/n.pos[e].length(),this.blockers(e,t.uBlock.value);let r=s.def.parent?at[s.def.parent]:0;if(t.uShineE.value.set(0,0,0),r>0){let o=this.visuals[r],a=Et.subVectors(o.rel,s.rel),l=a.length();a.divideScalar(l);let c=re((1-a.dot(o.sun))/2,0,1)**1.5,u=s.energy*o.def.albedo*(o.def.radius/l)**2*c*.67;t.uShine.value.copy(a),mt.set(o.def.color),t.uShineE.value.set(mt.r,mt.g,mt.b).multiplyScalar(u*2)}t.uOwnAir.value=this.airBody===s.def?1:0}choosePatches(e,t){let n=Math.asin(re(t.eye.y/t.eye.length(),-1,1))*57.29578,s=Math.atan2(-t.eye.z,t.eye.x)*57.29578,r=e.shared,o=r.uPatchOn.value,a=(e.def.patches??[]).filter(l=>this.patchTex.get(l)?.userData.ok).map(l=>{let c=Pr[l].rect,u=(c[0]+c[2])/2,f=(c[1]+c[3])/2,p=Math.max(Math.abs(s-u)/(c[2]-c[0]),Math.abs(n-f)/(c[3]-c[1]));return{p:l,k:p,size:Pr[l].size}}).filter(l=>l.k<8).sort((l,c)=>l.k*l.size-c.k*c.size).slice(0,2).sort((l,c)=>c.size-l.size);o.x=o.y=0,a.forEach((l,c)=>{(c?r.tPatch1:r.tPatch0).value=this.patchTex.get(l.p),(c?r.uPatch1:r.uPatch0).value.fromArray(Pr[l.p].rect),c?o.y=1:o.x=1})}};var Ws=[[-13.5,.05,-.42,-.52],[-13.3,.32,-.22,-.68],[-12.5,.82,.1,-.93],[-11.2,1.3,.52,-1.14],[-10.4,1.52,.8,-1.24],[-9.4,1.74,1.4,-1.33],[-8.4,1.9,1.9,-1.4],[-7.4,2.02,2.08,-1.45],[-5,2.2,2.08,-1.5],[-1,2.34,2,-1.5],[4,2.36,1.92,-1.5],[8,2.22,1.78,-1.4],[11,1.92,1.5,-1.12],[12.4,1.66,1.24,-.86]],Wh=-13.5,Q1=12.4,Hh=Q1-Wh;function j1(i){let e=0;for(;e<Ws.length-2&&Ws[e+1][0]<i;)e++;let t=s=>Ws[Math.max(0,Math.min(Ws.length-1,s))],n=Math.max(0,Math.min(1,(i-Ws[e][0])/(Ws[e+1][0]-Ws[e][0])));return[1,2,3].map(s=>{let r=t(e+1)[0]-t(e)[0],o=(t(e+1)[s]-t(e-1)[s])/(t(e+1)[0]-t(e-1)[0])*r,a=(t(e+2)[s]-t(e)[s])/(t(e+2)[0]-t(e)[0])*r,l=n*n,c=l*n;return(2*c-3*l+1)*t(e)[s]+(c-2*l+n)*o+(3*l-2*c)*t(e+1)[s]+(c-l)*a})}function eb(i,e,t=new M){let n=Wh+e*Hh,[s,r,o]=j1(n),a=(i-.25)*Math.PI*2,l=Math.cos(a),c=Math.sin(a),u=-.45+Math.max(0,r-1)*.12,f=c>=0,p=f?.86:.62,d=Math.sign(l)*Math.pow(Math.abs(l),f?.8:.72)*s;return t.set(d,u+Math.sign(c)*Math.pow(Math.abs(c),p)*(f?r-u:u-o),n)}function gm(i,e,t,n=!1){let s=new Float32Array((i+1)*(e+1)*3),r=new Float32Array((i+1)*(e+1)*2),o=[],a=new M;for(let c=0,u=0;c<=e;c++)for(let f=0;f<=i;f++,u++)t(f/i,c/e,a),a.toArray(s,u*3),r[u*2]=f/i,r[u*2+1]=c/e;for(let c=0;c<e;c++)for(let u=0;u<i;u++){let f=c*(i+1)+u;o.push(f,f+1,f+i+2,f,f+i+2,f+i+1)}let l=new ot;if(l.setAttribute("position",new it(s,3)),l.setAttribute("uv",new it(r,2)),l.setIndex(o),l.computeVertexNormals(),n){let c=l.getAttribute("normal"),u=new M,f=new M;for(let p=0;p<=e;p++){let d=p*(i+1),m=d+i;u.fromBufferAttribute(c,d).add(f.fromBufferAttribute(c,m)).normalize(),c.setXYZ(d,u.x,u.y,u.z),c.setXYZ(m,u.x,u.y,u.z)}}return l}var tb=()=>gm(96,150,(i,e,t)=>eb(i,e*e*.25+e*.75,t),!0);function vm(){let i=tb(),e=i.getAttribute("uv");for(let t=0;t<e.count;t++){let n=e.getY(t);e.setY(t,n*n*.25+n*.75)}return new Jt().add(i,{color:16777215}).build()}var nb=i=>2.6*(.2969*Math.sqrt(i)-.126*i-.3516*i*i+.2843*i**3-.1015*i**4),ib=[[1.5,-.62,-6.6,10.6,.62],[2.6,-.62,-2.6,10.6,.74],[4.1,-.6,.6,10.4,.66],[6.4,-.52,3.6,10.1,.4],[8.9,-.42,6.1,9.9,.2]],sb=[[8.9,-.42,6.1,9.9,.2],[9.25,-.1,6.35,10,.2],[9.75,1.4,7.7,10.5,.15],[10.15,2.75,8.95,10.9,.08]];function fm(i,e){return gm(48,28,(t,n,s)=>{let r=n*(i.length-1),o=Math.min(i.length-2,Math.floor(r)),a=r-o,l=i[o].map((d,m)=>d+(i[o+1][m]-d)*a),c=t<.5,u=(1-Math.cos((c?1-t*2:t*2-1)*Math.PI))/2,f=nb(u)*l[4]*(c?-1:1)*.5,p=e?Math.min(1,n*2.2):0;s.set(l[0]-f*p,l[1]+f*(1-p),l[2]+(l[3]-l[2])*u)},!0)}var J=(i=0,e=0,t=0,n=0,s=0,r=0,o=1,a=o,l=o)=>new Ee().compose(new M(i,e,t),new Xe().setFromEuler(new hi(n,s,r)),new M(o,a,l)),rb=new Ee().makeScale(-1,1,1),pm={color:14276818,rough:.42},No={color:1513499,rough:.62},qs={color:9277590,rough:.32,metal:1},ob={color:14239759,rough:.4},Ic={color:5591116,rough:.38,metal:1},mm=(i,e,t)=>new Bi([0,.08,.2,.4,.65,.85,1].map(n=>new Ce(i+(e-i)*Math.pow(n,.62),n*t)),40),xm=[{p:new M(0,.2,14.05),r:.98},{p:new M(-4.1,-.52,12.75),r:.62},{p:new M(4.1,-.52,12.75),r:.62}],qh=[new M(-1.05,-1.42,-8),new M(1.05,-1.42,-8),new M(-1.2,-1.42,7.6),new M(1.2,-1.42,7.6)];function _m(){let i=new Jt,e=(r,o,a=new Ee)=>{i.add(r,o,a),i.add(r,o,rb.clone().multiply(a))},t=(r,o)=>{let a=ab(r,(l,c)=>o||l>.5?1:0,l=>Math.abs(l-.5)<.1);e(a[0],No),e(a[1],pm),e(a[2],{color:2829360,rough:.5})};t(fm(ib,!1),!1),t(fm(sb,!0),!0),e(new Me(5.4,.035,.05),{color:3487290,rough:.8},J(5.8,-.4,9.15,0,.09,.03)),e(new Me(.05,.03,1.2),{color:3487290,rough:.8},J(6.4,-.41,9.6));let n=new Bi([[0,0],[.3,.12],[.58,.45],[.78,1.1],[.88,2.2],[.9,6],[.84,9],[.7,11]].map(r=>new Ce(r[0],r[1])),40);e(n,pm,J(4.1,-.52,.9,Math.PI/2,0,0,1.05,1,.92)),e(new De(.905,.905,.42,40,1,!0),ob,J(4.1,-.52,4.2,Math.PI/2,0,0,1.06,1,.93)),e(new De(.71,.86,1.1,40,1,!0),Ic,J(4.1,-.52,11.35,-Math.PI/2,0,0,1.05,1,.92)),e(new De(.93,.93,7.2,24,1,!0,-Math.PI/2+.15,Math.PI-.3),No,J(4.1,-.52,5.6,Math.PI/2,0,0,1.06,1,.95));let s=r=>({color:10470655,rough:1,glow:26*(r>.8?1:.9),lamp:1});i.add(mm(.42,.98,1.65),Ic,J(0,.2,12.4,Math.PI/2)),i.add(new De(.4,.4,.02,32),s(1),J(0,.2,12.5,Math.PI/2)),e(mm(.3,.62,1),Ic,J(4.1,-.52,11.75,Math.PI/2)),e(new De(.29,.29,.02,32),s(.5),J(4.1,-.52,11.82,Math.PI/2));for(let r of[.35,.65,.95])i.add(new Un(.42+.56*Math.pow(r,.62),.025,6,40),qs,J(0,.2,12.4+1.65*r));i.add(new De(1,1,.1,40),No,J(0,.2,12.38,Math.PI/2,0,0,1.62,1,1.02)),i.add(new Un(.5,.08,8,32),qs,J(0,.2,12.45)),i.add(new De(.78,.9,.34,40),{color:12172221,rough:.4,metal:.6},J(0,2.1,-4.4)),i.add(new Un(.62,.06,8,40),qs,J(0,2.28,-4.4,Math.PI/2)),i.add(new De(.55,.55,.03,40),No,J(0,2.27,-4.4));for(let r of qh)i.add(new De(.36,.42,.16,28),Ic,J(r.x,r.y-.06,r.z)),i.add(new De(.3,.3,.02,28),{color:10930431,rough:1,glow:14,lamp:2},J(r.x,r.y-.145,r.z));for(let[r,o,a,l]of[[1.42,-.2,-10.6,0],[2.1,.7,9.6,0]])for(let c of[-.24,.24])e(new De(.09,.06,.12,14),qs,J(r,o,a+c,0,l,-Math.PI/2+.25));return i.add(new Me(.04,.42,.5),No,J(0,2.2,1.2,-.35)),i.add(new De(.012,.022,.9,8),qs,J(.42,-.5,-13.3,Math.PI/2)),i.add(new Me(.05,.1,.34),{color:1113936,glow:9},J(9.32,-.1,7.1)),i.add(new Me(.05,.1,.34),{color:16717832,glow:9},J(-9.32,-.1,7.1)),e(new Me(.04,.12,.2),{color:16777215,glow:30,lamp:3},J(10.18,2.62,10.4)),i.add(new Me(.16,.05,.16),{color:16719888,glow:24,lamp:3},J(0,2.02,4)),i.build()}function ab(i,e,t){let n=i.index,s=i.getAttribute("uv"),r=[[],[],[]];for(let o=0;o<n.count;o+=3){let a=n.getX(o),l=n.getX(o+1),c=n.getX(o+2),u=(s.getX(a)+s.getX(l)+s.getX(c))/3,f=(s.getY(a)+s.getY(l)+s.getY(c))/3;r[t(u)?2:e(u,f)].push(a,l,c)}return r.map(o=>{let a=i.clone();return a.setIndex(o),a})}function ym(i){let e=new Jt,t=i?2:1.62,n=i?.45:.33,s={color:1710619,rough:.92},r=-t;e.add(new De(.12,.12,t*.62,16),{color:15132386,rough:.35},J(0,-t*.31,0)),e.add(new De(.075,.075,t*.5,16),{color:14211806,rough:.12,metal:1},J(0,-t*.75,0)),e.add(new De(.045,.045,t*.85,10),{color:13619146,rough:.4},J(0,-t*.36,t*.24,.62)),e.add(new Me(.05,t*.3,.16),qs,J(0,-t*.66,-.13,.12)),e.add(new De(.06,.06,i?.72:.5,12),qs,J(0,r,0,0,0,Math.PI/2));for(let o of[-1,1]){let a=o*(i?.27:.18),l=i?.26:.18;e.add(new Bi([[n*.55,-l/2],[n*.92,-l/2],[n,-l/3],[n,l/3],[n*.92,l/2],[n*.55,l/2]].map(c=>new Ce(c[0],c[1])),36),s,J(a,r,0,0,0,Math.PI/2)),e.add(new De(n*.56,n*.56,l*.8,24),{color:12106688,rough:.35,metal:1},J(a,r,0,0,0,Math.PI/2))}if(!i)for(let o of[-1,1])e.add(new De(.1,.07,.1,18),{color:16773848,glow:12},J(o*.17,-.55,-.12,Math.PI/2-.15));return e.build()}var Xh=[{hinge:new M(0,-1.1,-8.2),main:!1,fold:1.62},{hinge:new M(-4.1,-.6,4.6),main:!0,fold:-1.6},{hinge:new M(4.1,-.6,4.6),main:!0,fold:-1.6}];function bm(){let t=()=>{let h=document.createElement("canvas");return h.width=2048,h.height=4096,h},n=t(),s=t(),r=n.getContext("2d"),o=s.getContext("2d"),a=h=>h*2048,l=h=>(h-Wh)/Hh*4096,c=7,u=()=>(c=c*16807%2147483647)/2147483647;r.fillStyle="#e4e2db",r.fillRect(0,0,2048,4096),o.fillStyle="rgb(160,110,0)",o.fillRect(0,0,2048,4096);let f=[];for(let h=0;h<4096;)f.push(h),h+=120+u()*190;f.push(4096);for(let h=0;h<f.length-1;h++)for(let v=a(.2);v<a(.8);){let b=90+u()*190,y=214+u()*18;if(r.fillStyle=`rgb(${y},${y-1},${y-6})`,r.fillRect(v,f[h],b,f[h+1]-f[h]),o.fillStyle=`rgb(160,${96+u()*40},0)`,o.fillRect(v,f[h],b,f[h+1]-f[h]),r.strokeStyle="rgba(70,72,78,.55)",r.lineWidth=2,r.strokeRect(v,f[h],b,f[h+1]-f[h]),o.strokeStyle="rgb(60,190,0)",o.lineWidth=4,o.strokeRect(v,f[h],b,f[h+1]-f[h]),u()>.55){r.fillStyle="rgba(60,62,66,.5)";for(let w=10;w<b-8;w+=16)r.fillRect(v+w,f[h]+7,3,3),r.fillRect(v+w,f[h+1]-10,3,3)}v+=b}let p=h=>.245+.03*Math.exp(-h/330)+.012*Math.sin(h/4096*5),d=34;for(let h=0;h<4096;h+=d)for(let v=-d;v<2048+d;v+=d){let b=(v+(h/d&1)*d/2)/2048;if(Math.min(Math.abs(b),Math.abs(1-b))>p(h)&&h>70)continue;let w=20+u()*14+(u()>.96?12:0);r.fillStyle=`rgb(${w},${w},${w+2})`,r.fillRect(b*2048,h,d,d),o.fillStyle=`rgb(150,${150+u()*40},0)`,o.fillRect(b*2048,h,d,d),r.strokeStyle="rgba(105,105,108,.45)",r.lineWidth=1.2,r.strokeRect(b*2048,h,d,d),o.strokeStyle="rgb(70,220,0)",o.lineWidth=2.5,o.strokeRect(b*2048,h,d,d)}for(let h=0;h<260;h++){let v=u()*2048,b=u()*4096*.8,y=120+u()*700,w=r.createLinearGradient(0,b,0,b+y);w.addColorStop(0,`rgba(50,40,30,${u()*.07})`),w.addColorStop(1,"rgba(50,40,30,0)"),r.fillStyle=w,r.fillRect(v,b,4+u()*26,y)}for(let h of[0,1]){let v=b=>a(h?1-b:b);r.fillStyle="#d64a12",r.beginPath(),r.moveTo(v(.318),l(-9.6)),r.lineTo(v(.33),l(-9.6)),r.lineTo(v(.345),l(6)),r.lineTo(v(.41),l(12.4)),r.lineTo(v(.36),l(12.4)),r.lineTo(v(.322),l(6)),r.closePath(),r.fill()}let m=(h,v,b,y,w,S="#22252a")=>{r.save(),r.translate(a(w?1-v:v),l(b)),r.rotate(w?Math.PI/2:-Math.PI/2),r.scale(1,-1),r.scale(4096/Hh/158,2048/13.2/158),r.font=`700 ${y}px "B612", "Segoe UI", sans-serif`,r.textAlign="center",r.textBaseline="middle",r.fillStyle=S,r.fillText(h,0,0),r.restore()};for(let h of[!1,!0])m("PETREL",.375,-3.2,118,h),m("SV-01",.38,8.4,62,h),m("RESCUE",.3,-6.9,20,h,"#b83c0c");for(let h of[0,1]){let v=w=>a(h?1-w:w),b=Math.min(v(.288),v(.372)),y=Math.abs(v(.372)-v(.288));r.strokeStyle="#3c3f45",r.lineWidth=5,r.beginPath(),r.roundRect(b,l(-7.35),y,l(-6.35)-l(-7.35),26),r.stroke(),o.strokeStyle="rgb(20,200,0)",o.lineWidth=7,o.beginPath(),o.roundRect(b,l(-7.35),y,l(-6.35)-l(-7.35),26),o.stroke()}let _=(h,v,b)=>{for(let y of[0,1])for(let[w,S]of[[r,v],[o,b?"rgb(150,120,0)":"rgb(130,8,0)"]])w.beginPath(),h.forEach(([x,T],I)=>w[I?"lineTo":"moveTo"](a(y?1-x:x),l(T))),w.closePath(),w.fillStyle=S,w.fill(),b&&(w.strokeStyle=S,w.lineWidth=b,w.lineJoin="round",w.stroke())};_([[.5,-10.55],[.42,-10.42],[.33,-9.75],[.325,-8.05],[.4,-8],[.5,-8.35]],"#141518",22),_([[.494,-10.42],[.43,-10.3],[.405,-9],[.494,-8.75]],"#07090c",0),_([[.42,-10.25],[.352,-9.72],[.348,-9],[.393,-8.95]],"#07090c",0),_([[.386,-8.75],[.347,-8.78],[.345,-8.2],[.39,-8.17]],"#07090c",0);let g=(h,v)=>{let b=new Os(h);return b.flipY=!1,b.anisotropy=8,b.colorSpace=v?Ut:wn,b.wrapS=1e3,b};return{map:g(n,!0),surf:g(s,!1)}}var Nc={x:0,y:1.02,z:-8.05},Uo={color:3356477,rough:.72},Lr={color:1776928,rough:.85},Xs={color:10132632,rough:.7},Lc={color:10396328,rough:.35,metal:1};function Fo(i,e,t,n,s,r){let o=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],a=Math.hypot(o[0],o[1],o[2]),l=Math.atan2(o[0],o[2]),c=-Math.asin(o[1]/a),u=J((e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2).multiply(new Ee().makeRotationY(l)).multiply(new Ee().makeRotationX(c));i.add(new Me(n,s,a),r,u)}function lb(){let i=new Jt,e=[[-1.02,.62,-6.9],[-1.02,.6,-8.35],[-.86,.55,-9.15],[-.42,.52,-9.62],[.42,.52,-9.62],[.86,.55,-9.15],[1.02,.6,-8.35],[1.02,.62,-6.9]],t=[[-.78,1.62,-6.9],[-.74,1.62,-7.95],[-.62,1.58,-8.45],[-.34,1.52,-8.78],[.34,1.52,-8.78],[.62,1.58,-8.45],[.74,1.62,-7.95],[.78,1.62,-6.9]];for(let n=0;n<7;n++)Fo(i,e[n],e[n+1],.11,.08,Xs),Fo(i,t[n],t[n+1],.1,.09,Xs);for(let n of[1,2,3,4,5,6])Fo(i,e[n],t[n],n===3||n===4?.05:.075,.05,Xs);for(let n of[1,2,3,4,5,6])Fo(i,e[n],t[n],n===3||n===4?.028:.045,.075,Lr);i.add(new Me(1.56,.05,1.95),Xs,J(0,1.67,-7.85,.02)),i.add(new Me(2.3,2.6,.06),Xs,J(0,.4,-6.88)),i.add(new Me(2.3,.05,3),Lr,J(0,-.45,-8.2));for(let n of[-1,1]){i.add(new Me(.06,1.1,1.6),Xs,J(n*1.07,.06,-7.6)),i.add(new Me(.06,1.1,1.15),Xs,J(n*.98,0,-8.75,0,n*.28)),i.add(new Me(.4,.5,1.5),Uo,J(n*.82,0,-7.85)),i.add(new Me(.36,.02,1.42),Lr,J(n*.82,.26,-7.85));for(let s=0;s<18;s++){let r=n*(.72+s%3*.1),o=-8.4+Math.floor(s/3)*.17;s*7%5<2?i.add(new De(.018,.022,.035,14),Lc,J(r,.285,o)):i.add(new Me(.055,.02,.04),{color:[16756816,8246176,14673642][s%3],rough:.5,glow:.35},J(r,.275,o))}}i.add(new Me(1.86,.03,.62),Lr,J(0,.605,-9.24,-.16)),i.add(new Me(1.86,.05,.05),Lr,J(0,.655,-8.94)),i.add(new Me(1.8,.5,.05),Uo,J(0,.425,-9.03,-.3)),i.add(new Me(1.74,.08,.3),Uo,J(0,.15,-8.82,.1));for(let n=0;n<22;n++){let s=-.8+n*.076;i.add(new Me(.03,.012,.05),{color:n%5===0?16751164:13620956,rough:.5,glow:n%5===0?.6:.18},J(s,.198,-8.78,.1))}i.add(new Me(.34,.5,.9),Uo,J(0,-.18,-8.55)),i.add(new Me(.62,.05,.7),Uo,J(0,1.63,-8.2,.1));for(let n=0;n<35;n++){let s=-.24+n%7*.08,r=-8.45+Math.floor(n/7)*.12;i.add(new Me(.035,.02,.035),{color:[14673642,8246176,16756816][n*5%3],rough:.5,glow:n*11%4?.12:.7},J(s,1.6,r,.1))}for(let n of[-1,1])Fo(i,[n*.52,1.5,-8.5],[n*.6,1.52,-7.5],.025,.025,Lc);return i.build()}function cb(){let i=new Jt;return i.add(new De(.05,.065,.05,20),Lr,J(0,.02,0)),i.add(new De(.012,.014,.12,12),Lc,J(0,.08,0)),i.add(new De(.02,.024,.13,16),{color:1316118,rough:.6},J(0,.19,0)),i.add(new Pt(.027,18,12),{color:1316118,rough:.5},J(0,.262,-.006,0,0,0,1,.9,1.25)),i.add(new De(.007,.007,.012,10),{color:13777438,rough:.4},J(.008,.288,0)),i.build()}function ub(){let i=new Jt;return i.add(new Me(.022,.16,.03),Lc,J(0,.08,0)),i.add(new De(.024,.024,.11,18),{color:1316118,rough:.55},J(0,.17,0,0,0,Math.PI/2)),i.add(new De(.0245,.0245,.02,18),{color:14239759,rough:.45},J(0,.17,0,0,0,Math.PI/2)),i.build()}var Sm={w:1536,h:384},Dc=class{parts;canvas=document.createElement("canvas");ink;tex;inside=new He(.02,.022,.026);m=new Ee;base={stick:J(.74,.27,-8.32),lever:J(-.72,.27,-8.3)};glow=new Le(1,0,0,0);constructor(e){this.canvas.width=Sm.w,this.canvas.height=Sm.h,this.ink=this.canvas.getContext("2d"),this.tex=new Os(this.canvas),this.tex.colorSpace=Ut,this.tex.anisotropy=8;let t=Gn(e,{inside:this.inside,glow:this.glow,both:!0}),n=new Jt,s=new Me(1.7,.36,.004),r=s.getAttribute("uv");for(let a=0;a<r.count;a++)(a<16||a>19)&&r.setXY(a,0,0);n.add(s,{color:16777215,rough:.12,glow:1},J(0,.445,-8.997,-.3));let o=Gn(e,{inside:this.inside,glow:this.glow});o.uniforms.tScreen={value:this.tex},o.fragmentShader=o.fragmentShader.replace("uniform vec4 uGlow;","uniform vec4 uGlow; uniform sampler2D tScreen;").replace("vec3 base = vTint;","vec3 base = vec3(.012);").replace("col += vTint * vSurf.z * gl;","vec3 px = texture(tScreen, vUv).rgb; col += px * uGlow.x * .9;"),this.parts=[new fn(lb(),t),new fn(cb(),t),new fn(ub(),t),new fn(n.build(),o)]}touch(){this.tex.needsUpdate=!0}update(e,t,n){this.glow.x=.05+n,this.inside.setRGB(.13,.137,.15).multiplyScalar(.05+n),this.parts[0].place(e),this.parts[3].place(e),this.parts[1].place(this.m.copy(e).multiply(this.base.stick).multiply(J(0,0,0,t.pitch*.28,-t.yaw*.3,-t.roll*.3))),this.parts[2].place(this.m.copy(e).multiply(this.base.lever).multiply(J(0,0,0,.5-t.throttle*1)))}show(e){for(let t of this.parts)t.show(e,e)}};var Oo=`
precision highp float;
uniform sampler2D tDepth; uniform vec2 uRes; uniform float uTime;
${Co}
${mn}
// 1 in front of what is already drawn, fading softly where the two meet
float clear_(float z, float soft){ float d = viewDepth(texture(tDepth, gl_FragCoord.xy / uRes).r); return clamp((d - z) / soft, 0., 1.); }
`,Uc=class{scene=new Fi;view;flames=[];plasma;dust;streaks;fire;m=new Ee;q=new Xe;v=new M;s=new M;constructor(e,t,n){this.view={...e,uRes:{value:new Ce(1,1)},uTime:{value:0}},this.scene.matrixWorldAutoUpdate=!1;let s=new De(1,1,1,40,40,!0);s.translate(0,.5,0).rotateX(Math.PI/2);let r=()=>new lt({glslVersion:bt,transparent:!0,depthTest:!1,depthWrite:!1,blending:Sn,side:zt,uniforms:{...this.view,uP:{value:new Le},uC:{value:new M}},vertexShader:"uniform vec4 uP; out vec3 vN, vW; out float s; void main(){ s = position.z; float wide = mix(1. + .5 * s - 1.4 * s * s, 1. + 3.6 * pow(s, .72), uP.y); vec3 p = vec3(position.xy * max(wide, .02), position.z); vec4 w = modelMatrix * vec4(p, 1.); vW = w.xyz; vN = mat3(modelMatrix) * vec3(position.xy, 0.); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`${Oo}
      uniform vec4 uP; /* power, vacuum 0-1, seed, length in radii */ uniform vec3 uC; in vec3 vN, vW; in float s; out vec4 frag;
      void main(){ float f = abs(dot(normalize(vN), normalize(vW))); float z = -(viewMatrix * vec4(vW, 1.)).z;
        float n = vnoise(vec3(vN.xy * .7, s * 9. - uTime * 26. + uP.z)) * .5 + .75;
        float core = pow(f, mix(3.2, 2.6, uP.y)) * n;
        float fall = pow(1. - s, mix(1.4, 3.4, uP.y)) * smoothstep(0., mix(.015, .05, uP.y), s);
        float rings = mix(1. + 1.5 * pow(.5 + .5 * cos(s * uP.w * 2.4), 6.) * (1. - s), 1., uP.y);
        vec3 c = mix(uC, vec3(1., .95, .9), clamp(core * fall * 1.4 * (1. - uP.y * .7), 0., 1.));
        frag = vec4(c * core * fall * rings * uP.x * mix(7., .8, uP.y) * clear_(z, .6), 1.); }`});for(let g of xm)this.flames.push({mesh:this.own(new je(s,r())),at:g.p,r:g.r*.9,main:!0});for(let g of qh)this.flames.push({mesh:this.own(new je(s,r())),at:g.clone().setY(g.y-.2),r:.29,main:!1});let o=new ot,a=[t,n].map(g=>g.getAttribute("position")),l=[t,n].map(g=>g.getAttribute("normal")),c=a[0].count,u=new Float32Array((c+a[1].count)*3),f=new Float32Array(u.length);u.set(a[0].array),u.set(a[1].array,c*3),f.set(l[0].array),f.set(l[1].array,c*3),o.setAttribute("position",new it(u,3)),o.setAttribute("normal",new it(f,3)),o.setIndex([...Array.from(t.index.array),...Array.from(n.index.array,g=>g+c)]),this.plasma=this.own(new je(o,new lt({glslVersion:bt,transparent:!0,depthTest:!1,depthWrite:!1,blending:Sn,side:zt,uniforms:{...this.view,uFlow:{value:new M},uHot:{value:0}},vertexShader:`${mn} uniform vec3 uFlow; uniform float uHot, uTime; out vec3 vN, vW; out float vT, vF; void main(){ float lee = clamp(.35 - dot(normal, uFlow) * -1., 0., 1.); float n = hash13(floor(position * 3.) + floor(uTime * 24.)); vT = lee * (.35 + n); vF = max(-dot(normal, uFlow), 0.); vec3 p = position + normal * .12 - uFlow * -1. * vT * 15. * uHot; vec4 w = modelMatrix * vec4(p, 1.); vW = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`${Oo} uniform float uHot; in vec3 vN, vW; in float vT, vF; out vec4 frag; void main(){ float z = -(viewMatrix * vec4(vW, 1.)).z; float rim = 1. - abs(dot(normalize(vN), normalize(vW))); vec3 c = mix(vec3(1., .32, .07), vec3(1., .5, .75), clamp(vT, 0., 1.)); float a = vF * vF * (.35 + rim) + rim * exp(-vT * 2.2) * .16 * step(.01, vT); frag = vec4(c * a * uHot * 1.6 * clear_(z - .4, .5), 1.); }`}))),this.dust=this.own(new je(new zi(2,2).rotateX(-Math.PI/2),new lt({glslVersion:bt,transparent:!0,depthTest:!1,depthWrite:!1,blending:mi,side:zt,uniforms:{...this.view,uDust:{value:new Le}},vertexShader:"out vec2 q; out vec3 vW; void main(){ q = position.xz; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`${Oo} uniform vec4 uDust; in vec2 q; in vec3 vW; out vec4 frag; void main(){ float r = length(q), z = -(viewMatrix * vec4(vW, 1.)).z; vec2 d = q / max(r, .001); float n = fbm(vec3(d * 5., r * 7. - uTime * 3.2)) * .8 + fbm(vec3(d * 13., r * 16. - uTime * 6.)) * .4; float a = smoothstep(1., .25, r) * smoothstep(.02, .18, r) * smoothstep(.3, .85, n); frag = vec4(uDust.rgb, a * uDust.a * clear_(z, 2.5)); }`}))),this.fire=this.own(new je(new Pt(1,48,32),new lt({glslVersion:bt,transparent:!0,depthTest:!1,depthWrite:!1,blending:Sn,uniforms:{...this.view,uAge:{value:0}},vertexShader:`${mn} uniform float uAge; out vec3 vN, vW, vP; void main(){ vP = position; vec3 p = position * (.75 + .5 * fbm(position * 3. + uAge * 2.)); vec4 w = modelMatrix * vec4(p, 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`${Oo} uniform float uAge; in vec3 vN, vW, vP; out vec4 frag; void main(){ float f = abs(dot(vN, normalize(vW))), n = fbm(vP * 4. + uAge * 3.); vec3 c = mix(vec3(1., .16, .03), vec3(1., .8, .45), smoothstep(.35, .8, n + (1. - uAge) * .4)); frag = vec4(c * smoothstep(uAge * .75, 1., n + .35) * f * pow(1. - uAge, 1.4) * 14. * clear_(-(viewMatrix * vec4(vW, 1.)).z, 6.), 1.); }`})));let p=420,d=new Float32Array(p*6),m=new Float32Array(p*2);for(let g=0;g<p;g++){let h=[Math.random(),Math.random(),Math.random()];d.set([...h,...h],g*6),m[g*2+1]=1}let _=new ot;_.setAttribute("position",new it(d,3)),_.setAttribute("end",new it(m,1)),this.streaks=new Fs(_,new lt({glslVersion:bt,transparent:!0,depthTest:!1,depthWrite:!1,blending:Sn,uniforms:{...this.view,uShift:{value:new M},uTrail:{value:new M},uBox:{value:60},uInk:{value:new Le}},vertexShader:"in float end; uniform vec3 uShift, uTrail; uniform float uBox; out float a; out vec3 vW; void main(){ vec3 p = (fract(position + uShift) - .5) * uBox; float d = length(p); a = smoothstep(.5, .25, d / uBox) * smoothstep(3., 12., d) * (1. - end * .9); p += uTrail * end; vW = p; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }",fragmentShader:`${Oo} uniform vec4 uInk; in float a; in vec3 vW; out vec4 frag; void main(){ frag = vec4(uInk.rgb * uInk.a * a * clear_(-(viewMatrix * vec4(vW, 1.)).z, 1.), 1.); }`})),this.own(this.streaks)}own(e){return e.frustumCulled=!1,e.matrixAutoUpdate=!1,e.matrixWorldAutoUpdate=!1,this.scene.add(e),e}shift=new M;update(e,t){this.view.uTime.value=t.time%1e3;let n=Math.max(0,Math.min(1,1-t.pressure/45));for(let l of this.flames){let c=l.main?t.main:t.lift,u=c>.02&&t.own;if(l.mesh.visible=u,!u)continue;let f=l.mesh.material,p=(l.main?7+9*c:3.2+2.5*c)*(1+n*.6)*(t.boost&&l.main?1.35:1)*l.r*(1+.04*Math.sin(t.time*61));this.q.setFromAxisAngle(this.s.set(1,0,0),l.main?0:Math.PI/2),l.mesh.matrixWorld.copy(e).multiply(this.m.compose(l.at,this.q,this.s.set(l.r,l.r,p))),f.uniforms.uP.value.set((.25+c)*(l.main?1:.55),n,l.at.x*3+l.at.z,p/l.r),t.cruise?f.uniforms.uC.value.set(.25,.75,1):f.uniforms.uC.value.set(.3,.5,1)}let s=this.plasma.material;if(this.plasma.visible=t.heat>.01&&t.own,this.plasma.matrixWorld.copy(e),s.uniforms.uFlow.value.copy(t.flow).negate(),s.uniforms.uHot.value=Math.min(1.6,t.heat),this.dust.visible=!!t.ground&&t.lift>.05&&t.ground.height<32,t.ground&&this.dust.visible){let l=t.ground,c=(1-l.height/32)*Math.min(1,t.lift*1.6),u=10+24*c;this.dust.matrixWorld.compose(this.v.copy(l.below).addScaledVector(l.up,.5),this.q.setFromUnitVectors(this.s.set(0,1,0),l.up),this.s.set(u,u,u)),this.dust.material.uniforms.uDust.value.set(l.color.x,l.color.y,l.color.z,c*.85)}if(this.fire.visible=t.blast>0,t.blast>0){let l=1-t.blast,c=8+75*Math.sqrt(l);this.fire.matrixWorld.compose(t.at,this.q.identity(),this.s.set(c,c,c)),this.fire.material.uniforms.uAge.value=l}let r=this.streaks.material,o=Math.min(t.speed,4e3),a=Math.min(1,t.speed/60);this.streaks.visible=t.speed>4,this.v.copy(t.vel).normalize(),this.shift.addScaledVector(this.v,-Math.min(o,700)*t.dt/60);for(let l of["x","y","z"])this.shift[l]-=Math.floor(this.shift[l]);r.uniforms.uShift.value.copy(this.shift),r.uniforms.uTrail.value.copy(this.v).multiplyScalar(.12+Math.min(o,900)*.012),r.uniforms.uInk.value.set(.75,.85,1,a*.1*t.bright)}render(e,t,n){this.view.uRes.value.set(t.width,t.height),e.setRenderTarget(t),e.render(this.scene,n)}};var Fc=class{hull;rest;legs;cockpit;glow;matrix=new Ee;lights=new Le(1,0,0,0);inside=!1;one=new M(1,1,1);m=new Ee;constructor(e,t,n,s){let r=vm(),o=_m();this.hull=new fn(r,Gn(e,{paint:bm(),glow:this.lights})),this.rest=new fn(o,Gn(e,{glow:this.lights,both:!0}));let a=Gn(e,{glow:this.lights});this.legs=Xh.map(l=>new fn(ym(l.main),a)),this.cockpit=new Dc(e),this.glow=new Uc(t,r,o);for(let l of[this.hull,this.rest,...this.legs,...this.cockpit.parts])n.children.push(l.mesh),s.children.push(l.shadow)}update(e,t,n,s,r){this.matrix.compose(e,t,this.one);let o=s%1.3<.07||s%1.3>.16&&s%1.3<.21?1:0;this.lights.set(1,r.main,Math.max(r.lift,0),o),this.hull.place(this.matrix),this.rest.place(this.matrix),this.hull.show(!this.inside),this.rest.show(!this.inside);let a=n*n*(3-2*n);this.legs.forEach((l,c)=>{l.show(!this.inside&&n>.02);let u=Xh[c];l.place(this.m.copy(this.matrix).multiply(J(u.hinge.x,u.hinge.y+(1-a)*.3,u.hinge.z,(1-a)*u.fold)))}),this.cockpit.show(this.inside)}hide(e){for(let t of[this.hull,this.rest,...this.legs])t.show(!1,!e&&t.shadow.visible);e&&this.cockpit.show(!1)}};var Oc=class{workers=[];queue=new Map;running=new Map;nextId=1;onSlopes=()=>{};onError=()=>{};constructor(e,t=Math.max(2,Math.min(5,(navigator.hardwareConcurrency||4)-1))){for(let n=0;n<t;n++){let s=new Worker(e),r={w:s,busy:0};s.onmessage=o=>this.receive(o.data,r),s.onerror=o=>this.onError(o.message),this.workers.push(r)}}addWorld(e){this.workers.forEach((t,n)=>t.w.postMessage({...e,type:"world",slopes:n===0}))}dropWorld(e){for(let t of this.workers)t.w.postMessage({type:"drop",body:e})}request(e,t,n,s,r,o,a,l){let c=this.nextId++;return this.queue.set(c,{msg:{type:e,id:c,body:t,face:n,level:s,x:r,y:o},priority:a,done:l}),c}setPriority(e,t){let n=this.queue.get(e);n&&(n.priority=t)}cancel(e){return this.queue.delete(e)}get waiting(){return this.queue.size+this.running.size}pump(){if(!this.queue.size)return;let e=0;for(let n of this.workers)e+=Math.max(0,3-n.busy);if(!e)return;let t=[...this.queue.values()].sort((n,s)=>n.priority-s.priority).slice(0,e);for(let n of t){let s=this.workers.reduce((r,o)=>o.busy<r.busy?o:r);s.busy++,this.queue.delete(n.msg.id),this.running.set(n.msg.id,{job:n,worker:this.workers.indexOf(s)}),s.w.postMessage(n.msg)}}receive(e,t){if(e.type==="slopes")return this.onSlopes(e);e.type==="error"&&this.onError(e.message);let n=e.id!==void 0?this.running.get(e.id):void 0;n&&(this.running.delete(e.id),t.busy--,n.job.done(e.type==="error"?null:e))}};var Yi=(i,e=0)=>i.toLocaleString("en",{minimumFractionDigits:e,maximumFractionDigits:e});function on(i){let e=Math.abs(i);return Number.isFinite(i)?e<1e3?`${Yi(i,e<10?1:0)} m`:e<1e5?`${Yi(i/1e3,1)} km`:e<1e9?`${Yi(i/1e3)} km`:e<.1*149597870700?`${Yi(i/1e9,2)} million km`:`${Yi(i/149597870700,2)} AU`:"open"}function Ys(i){let e=Math.abs(i);return e<1e3?`${Yi(i,e<20?1:0)} m/s`:e<.01*299792458?`${Yi(i/1e3,e<1e5?2:0)} km/s`:`${Yi(i/299792458,e<299792458?3:2)} c`}function kc(i){return Number.isFinite(i)?(i=Math.max(0,Math.round(i)),i<60?`${i} s`:i<3600?`${Math.floor(i/60)} min ${String(i%60).padStart(2,"0")} s`:i<172800?`${Math.floor(i/3600)} h ${String(Math.floor(i%3600/60)).padStart(2,"0")} min`:`${Yi(i/86400,1)} days`):"never"}var Mm=(i,e)=>`${Math.abs(i).toFixed(2)}\xB0${i<0?"S":"N"} ${Math.abs(e).toFixed(2)}\xB0${e<0?"W":"E"}`;var Yh=new M,wm=new M;function Dr(i,e,t,n){let s=i.length(),r=e.lengthSq(),o=i.dot(e);Yh.crossVectors(i,e),wm.copy(i).multiplyScalar(r-t/s).addScaledVector(e,-o).divideScalar(t);let a=wm.length(),l=r/2-t/s,c=-t/(2*l),u=Yh.length(),f=u>0?Math.acos(Math.max(-1,Math.min(1,Yh.dot(n)/u))):0,p=u*u/(t*(1+a));if(l>=0||a>=1)return{a:c,e:a,inc:f,rp:p,ra:1/0,period:1/0,toPeri:o<0?hb(s,o,c,a,t):1/0,toApo:1/0,escaping:!0};let d=Math.sqrt(t/(c*c*c)),m=2*Math.PI/d,_=(1-s/c)/Math.max(a,1e-12),g=o/(Math.max(a,1e-12)*Math.sqrt(t*c)),h=Math.atan2(g,_)-a*g;h<0&&(h+=2*Math.PI);let v=(2*Math.PI-h)/d;return{a:c,e:a,inc:f,rp:p,ra:c*(1+a),period:m,toPeri:v,toApo:(v+m/2)%m,escaping:!1}}function hb(i,e,t,n,s){let r=Math.acosh(Math.max(1,(1-i/t)/n))*Math.sign(e);return Math.abs((n*Math.sinh(r)-r)*Math.sqrt(-(t*t*t)/s))}var ht={hud:"#9dffc4",dim:"rgba(157,255,196,.5)",text:"#eceae4",amber:"#ffb454",red:"#ff5a4a",accent:"#ff7a3c"},xs=new M,$i=new M,Tm=new Xe;function Am(i,e,t,n){let s=i.overlay,r=Math.min(devicePixelRatio||1,2);(s.width!==Math.round(e*r)||s.height!==Math.round(t*r))&&(s.width=Math.round(e*r),s.height=Math.round(t*r));let o=s.getContext("2d");if(o.setTransform(r,0,0,r,0,0),o.clearRect(0,0,e,t),!n||!i.hudOn||i.loading<1||i.ship.crashed)return;let a=i.ship,l=t/2/Math.tan(i.cam.fov*Fe/2);Tm.copy(i.cam.quat).invert();let c=h=>{xs.copy(h).applyQuaternion(Tm);let v=Math.max(1e-6,Math.abs(xs.z));return[e/2+xs.x/v*l,t/2-xs.y/v*l,xs.z<0]},u=(h,v=0)=>h[2]&&h[0]>-v&&h[0]<e+v&&h[1]>-v&&h[1]<t+v;o.lineWidth=1.5,o.lineCap="round",o.textBaseline="middle",o.shadowColor="rgba(0,0,0,.65)",o.shadowBlur=3;let f=[],p=(h,v,b,y)=>f.some(w=>h<w[0]+w[2]&&h+b>w[0]&&v<w[1]+w[3]&&v+y>w[1])?!1:(f.push([h,v,b,y]),!0),d=i.target;if(d){let h=i.bearing(d,$i),v=c($i),b=d.kind==="body"?Math.asin(Math.min(1,se[d.body].radius/Math.max(h,1)))*l:0;if(o.strokeStyle=o.fillStyle=ht.accent,o.font="700 13px B612, sans-serif",u(v)&&b<t*.6){let y=re(b*1.15+6,13,t*.45),w=Math.min(9,y*.5);o.beginPath();for(let[R,P]of[[-1,-1],[1,-1],[1,1],[-1,1]])o.moveTo(v[0]+R*y,v[1]+P*(y-w)),o.lineTo(v[0]+R*y,v[1]+P*y),o.lineTo(v[0]+R*(y-w),v[1]+P*y);o.stroke();let S=`${d.name}  ${on(Math.max(0,h-(d.kind==="body"?se[d.body].radius:0)))}`,x=o.measureText(S).width,T=re(v[0]-x/2,8,e-x-8),I=v[1]+y+15>t-90?v[1]-y-14:v[1]+y+15;p(T-4,I-10,x+8,20),p(v[0]-y,v[1]-y,y*2,y*2),o.textAlign="left",o.fillText(S,T,I)}else if(!u(v)){let y=xs.x,w=-xs.y,S=Math.hypot(y,w)||1;y/=S,w/=S;let x=e/2+y*Math.min(e*.36,t*.6),T=t*.47+w*t*.25;o.save(),o.translate(x,T),o.rotate(Math.atan2(w,y)),o.beginPath(),o.moveTo(12,0),o.lineTo(-5,-8),o.lineTo(-1,0),o.lineTo(-5,8),o.closePath(),o.fill(),o.restore(),o.textAlign="center",o.fillText(d.name,re(x,60,e-60),T+(w>.5?-20:20))}}let m=a.mode==="main"&&(a.around.alt>4e4||!a.body.air)&&a.around.agl>15e3,_=a.mate?$i.copy(a.vel).sub(a.mate.vel):m?$i.copy(a.vel):$i.copy(a.around.surfaceVel),g=_.length();if(a.mode!=="cruise"&&!a.landed&&g>(a.mate?.15:1.5)){_.divideScalar(g),o.strokeStyle=ht.hud;let h=c(_);if(u(h)&&(o.beginPath(),o.arc(h[0],h[1],7,0,7),o.moveTo(h[0]-7,h[1]),o.lineTo(h[0]-16,h[1]),o.moveTo(h[0]+7,h[1]),o.lineTo(h[0]+16,h[1]),o.moveTo(h[0],h[1]-7),o.lineTo(h[0],h[1]-13),o.stroke()),h=c(_.negate()),u(h)){o.beginPath(),o.arc(h[0],h[1],7,0,7);for(let v of[.8,2.36,3.93,5.5])o.moveTo(h[0],h[1]),o.lineTo(h[0]+Math.cos(v)*7,h[1]+Math.sin(v)*7);o.stroke()}}if(!a.landed){let h=c($i.copy(a.forward));u(h)&&(o.strokeStyle=ht.hud,o.beginPath(),o.moveTo(h[0]-15,h[1]),o.lineTo(h[0]-7,h[1]),o.lineTo(h[0],h[1]+6),o.lineTo(h[0]+7,h[1]),o.lineTo(h[0]+15,h[1]),o.stroke())}if(i.view!=="chase"&&a.around.alt<3e5&&a.body.kind!=="star"){let h=a.around.up,v=$i.copy(a.forward),b=v.clone().addScaledVector(h,-v.dot(h));if(b.lengthSq()>.01){b.normalize();let y=b.clone().cross(h);o.font='11px "B612 Mono", monospace',o.fillStyle=o.strokeStyle=ht.dim,o.textAlign="left",o.lineWidth=1.2;for(let w=-80;w<=80;w+=10){let S=b.clone().multiplyScalar(Math.cos(w*Fe)).addScaledVector(h,Math.sin(w*Fe)),x=w===0?.2:.075,T=w===0?.05:.035,I=[-x,-T,T,x].map(R=>c(xs.copy(S).addScaledVector(y,R).normalize().clone()));I.every(R=>u(R,200))&&(o.setLineDash(w<0?[5,4]:[]),o.beginPath(),o.moveTo(I[0][0],I[0][1]),o.lineTo(I[1][0],I[1][1]),o.moveTo(I[2][0],I[2][1]),o.lineTo(I[3][0],I[3][1]),o.stroke(),w&&o.fillText(String(w),I[3][0]+6,I[3][1]))}o.setLineDash([])}}if(i.settings.labels){o.font="12px B612, sans-serif",o.textAlign="left",o.lineWidth=1;let h=a.body,v=i.world.visuals.map((b,y)=>({b,i:y})).filter(({b,i:y})=>y!==a.ref&&b.px<60&&(!b.def.parent||b.def.parent==="sun"||b.def.parent===h.id||b.def.parent===h.parent&&h.parent!=="sun"||b.px>1.5)&&!(d?.kind==="body"&&d.body===y)).sort((b,y)=>y.b.px-b.b.px);for(let{b,i:y}of v){let w=c($i.copy(b.rel).normalize());if(!u(w)||y===0)continue;let S=i.world.visuals[a.ref],x=S.rel.length(),T=S.rel.dot($i)/x;if(b.dist>x&&T>0&&Math.sqrt(1-Math.min(1,T*T))*x<S.def.radius)continue;let I=o.measureText(b.def.name).width,R=Math.max(5,b.px+4);p(w[0]+R,w[1]-9,I+10,18)&&(o.strokeStyle="rgba(236,234,228,.45)",o.fillStyle="rgba(236,234,228,.78)",o.beginPath(),o.arc(w[0],w[1],R,-.7,.7),o.stroke(),o.fillText(b.def.name,w[0]+R+6,w[1]))}}if(i.settings.constellations&&a.around.density<.05){o.font="11px B612, sans-serif",o.fillStyle="rgba(170,196,255,.6)",o.textAlign="center";for(let h of i.world.stars.constellations){let v=c(h.dir);u(v)&&o.fillText(h.name,v[0],v[1])}o.fillStyle="rgba(236,234,228,.55)",o.textAlign="left";for(let h of i.world.stars.names){let v=c(h.dir);u(v)&&p(v[0]+6,v[1]-7,60,14)&&o.fillText(h.name,v[0]+7,v[1])}}o.shadowBlur=0}var $h=0,ko=new M,Em=new M,Rm=new M;function Cm(i){if(i.now-$h<.08&&i.now>=$h)return;$h=i.now;let e=i.model.cockpit.ink,t=i.ship,n=t.around,s=384;e.setTransform(1,0,0,1,0,0),e.fillStyle="#020605",e.fillRect(0,0,1536,s);let r=(v,b,y,w,S=ht.hud,x="left",T=!1)=>{e.font=`${T?700:400} ${w}px "B612 Mono", monospace`,e.fillStyle=S,e.textAlign=x,e.textBaseline="alphabetic",e.fillText(v,b,y)};for(let v=0;v<3;v++)e.strokeStyle="#17382a",e.lineWidth=3,e.strokeRect(v*512+10,10,492,s-20);let o=(v,b,y,w=ht.hud)=>{r(b,34,62+v*56,24,"#5d8f76"),r(y,478,62+v*56,34,w,"right",!0)};o(0,"SPEED",Ys(t.mode==="cruise"?t.cruiseSpeed:t.mate?i.closing():n.alt>1e5&&t.mode==="main"?t.vel.length():n.vSurf)),o(1,"HEIGHT",on(Math.max(0,t.groundKnown?n.agl-3:n.alt))),o(2,"CLIMB",Ys(t.mode==="cruise"?0:n.climb),n.climb<-30&&n.agl<3e3?ht.red:ht.hud),o(3,"FORCE",`${t.gForce.toFixed(1)} g`,t.gForce>5?ht.amber:ht.hud),o(4,"SKIN",`${Math.round(t.skin-273)} \xB0C`,t.skin>1700?ht.red:t.skin>1100?ht.amber:ht.hud),o(5,"HULL",`${Math.round(t.hullHealth)} %`,t.hullHealth<40?ht.red:ht.hud);let a=768,l=176,c=142;ko.copy(n.up),Em.copy(t.forward),Rm.set(1,0,0).applyQuaternion(t.quat);let u=Math.asin(re(Em.dot(ko),-1,1)),f=Math.atan2(-Rm.dot(ko),t.upAxis.dot(ko));e.save(),e.beginPath(),e.arc(a,l,c,0,7),e.clip(),e.translate(a,l),e.rotate(-f);let p=c/(45*Fe),d=u*p;e.fillStyle="#1c5f9c",e.fillRect(-c,-c*4+d,c*2,c*4),e.fillStyle="#6a4322",e.fillRect(-c,d,c*2,c*4),e.strokeStyle=e.fillStyle="#f2f0ea",e.lineWidth=3,e.beginPath(),e.moveTo(-c,d),e.lineTo(c,d),e.stroke(),e.lineWidth=2,e.font='16px "B612 Mono", monospace',e.textAlign="left";for(let v=-80;v<=80;v+=10)if(v){let b=d-v*Fe*p,y=v%20?18:36;e.beginPath(),e.moveTo(-y,b),e.lineTo(y,b),e.stroke(),v%20||e.fillText(String(Math.abs(v)),y+8,b+6)}e.restore(),e.strokeStyle=ht.accent,e.lineWidth=5,e.beginPath(),e.moveTo(a-70,l),e.lineTo(a-26,l),e.lineTo(a,l+20),e.lineTo(a+26,l),e.lineTo(a+70,l),e.stroke(),e.strokeStyle="#2b4a3c",e.lineWidth=4,e.beginPath(),e.arc(a,l,c,0,7),e.stroke(),r(Bc[t.mode].toUpperCase(),540,352,22,ht.hud,"left",!0),r(i.pilot.on?"AUTOPILOT":Bo[t.hold].toUpperCase(),1e3,352,20,i.pilot.on?ht.amber:"#5d8f76","right"),e.strokeStyle="#2b4a3c",e.lineWidth=2,e.strokeRect(544,40,26,262);let m=re(t.fx.boost?1:t.throttle,0,1);e.fillStyle=t.fx.boost?ht.amber:ht.hud,e.fillRect(547,40+259*(1-m)+3,20,256*m),r(`L${t.level[t.mode]}`,557,326,20,ht.hud,"center",!0);let _=1194,g=186,h=t.body;if(r(h.name.toUpperCase(),1048,50,24,ht.hud,"left",!0),h.kind!=="star"&&t.mode!=="cruise"){let v=Dr(t.pos,t.vel,h.gm,ko),b=v.escaping||v.ra>h.radius*400?t.pos.length()*1.6:v.ra,y=118/Math.max(b,h.radius*1.02);e.fillStyle="#143326",e.strokeStyle="#2f7a58",e.lineWidth=2,e.beginPath(),e.arc(_,g,h.radius*y,0,7),e.fill(),e.stroke();let w=v.e,S=v.rp*(1+w),x=t.pos.dot(t.vel),T=t.pos.length(),I=re((S/T-1)/Math.max(w,1e-6),-1,1),R=(x<0?-1:1)*Math.acos(I);if(t.landed)r("ON THE GROUND",1048,350,22,"#5d8f76");else{e.strokeStyle=ht.hud,e.lineWidth=2.5,e.beginPath();let P=!1;for(let D=0;D<=180;D++){let k=-Math.PI+D/180*Math.PI*2,G=1+w*Math.cos(k),W=S/G;if(G<=.02||W*y>176){P=!1;continue}let B=_+Math.cos(k)*W*y,X=g-Math.sin(k)*W*y;P?e.lineTo(B,X):e.moveTo(B,X),P=!0}e.stroke(),e.fillStyle=ht.accent,e.beginPath(),e.arc(_+Math.cos(R)*T*y,g-Math.sin(R)*T*y,7,0,7),e.fill();let U=(D,k,G,W=ht.hud)=>{r(k,1510,86+D*66,18,"#5d8f76","right"),r(G,1510,112+D*66,22,W,"right",!0)};U(0,"HIGHEST",v.escaping?"escaping":on(v.ra-h.radius)),U(1,"LOWEST",v.rp<h.radius?"ground":on(v.rp-h.radius),v.rp<h.radius?ht.amber:ht.hud),U(2,"ONE TURN",kc(v.period))}}else r("LIGHT DRIVE",1048,100,22,ht.amber,"left",!0),r(t.limitedBy?`slowed by ${t.limitedBy}`:"free space",1048,136,20,"#5d8f76");i.target&&(r(i.target.name.toUpperCase(),1048,326,20,ht.accent,"left",!0),r(on(i.reach(i.target)),1048,356,24,ht.accent,"left",!0)),i.model.cockpit.touch()}var Qt={color:14079697,rough:.5},Hn={color:8685452,rough:.55},zo={color:2434859,rough:.7},En={color:10791086,rough:.35,metal:1},zc={color:12945973,rough:.3,metal:1},Pm={color:14239759,rough:.5},Jh={color:858687,rough:.14,metal:.25},Zh={color:16767392,rough:.2,glow:3.2},Im=(i,e)=>new Bi([[0,-e/2-i*.28],[i*.45,-e/2-i*.22],[i*.8,-e/2-i*.06],[i,-e/2+i*.14],[i,e/2-i*.14],[i*.8,e/2+i*.06],[i*.45,e/2+i*.22],[0,e/2+i*.28]].map(t=>new Ce(t[0],t[1])),36);function db(i,e,t,n){let s=Math.round((t-e)/(n*1.4)),r=(t-e)/s;for(let o of[-n/2,n/2])for(let a of[-n/2,n/2])i.add(new Me(t-e,.14,.14),En,J((e+t)/2,o,a));for(let o=0;o<=s;o++)for(let a of[-1,1])i.add(new Me(.1,n,.1),En,J(e+o*r,0,a*n/2)),i.add(new Me(.1,.1,n),En,J(e+o*r,a*n/2,0)),o<s&&i.add(new Me(Math.hypot(r,n),.08,.08),En,J(e+(o+.5)*r,0,a*n/2,0,0,Math.atan2(n,r)*(o%2?1:-1)))}function fb(i,e,t,n,s,r){let o=Math.round(s/2.6);i.add(new Me(.16,s,.16),En,J(e,t+s/2,n));for(let a of[-1,1])for(let l=0;l<o;l++)i.add(new Me(r,s/o-.12,.05),Jh,J(e+a*(r/2+.22),t+(l+.5)*(s/o),n)),i.add(new Me(r,.07,.07),zc,J(e+a*(r/2+.22),t+l*(s/o),n))}var Vc={x:0,y:-13.5,z:-16};function Lm(){let i=new Jt;db(i,-52,52,4.2);for(let t of[-46,-31,31,46]){fb(i,t,3,0,33,5.4),i.add(new Me(1,1,1),zc,J(t,2.6,0));for(let n of[1]){i.add(new Me(.16,33,.16),En,J(t,-3-33/2,0));for(let o of[-1,1])for(let a=0;a<12;a++)i.add(new Me(5.4,33/12-.12,.05),Jh,J(t+o*2.92*n,-3-(a+.5)*(33/12),0))}}for(let t of[-15,15])for(let n=0;n<5;n++)i.add(new Me(3.1,.06,13),{color:15658730,rough:.35},J(t+(n-2)*3.3,2.6,9.6,.04*(n%2?1:-1)));let e=(t,n,s,r,o,a,l=Math.PI/2,c=0)=>{i.add(Im(r,o),a,J(t,n,s,l,0,c)),i.add(new Un(r*1.01,.07,6,40),Hn,J(t,n,s,l-Math.PI/2,c?Math.PI/2:0,0))};e(0,-5.4,-6,2.3,12,Qt),e(0,-5.4,8.5,2.3,13,Qt),e(0,-5.4,-19,2,11,zc),e(0,-5.4,22,2.1,11,Qt),e(9.6,-5.4,.5,2.1,12,Qt,0,Math.PI/2),e(-9.6,-5.4,.5,2.1,12,Qt,0,Math.PI/2),e(0,1.4,-11,2.2,6,Qt,0),i.add(new Pt(2.4,30,18),Qt,J(0,-5.4,.5)),i.add(new De(.7,.7,5,20),En,J(0,-2,.5));for(let[t,n,s]of[[2.32,-5,-8],[2.32,-5,-5],[2.32,-5,7],[2.32,-5,10],[-2.32,-5,-8],[-2.32,-5,-5],[-2.32,-5,7],[-2.32,-5,10]])i.add(new Me(.1,.5,.8),Zh,J(t,n,s));i.add(new De(1.5,1.1,1,8),Hn,J(0,-8.1,8.5)),i.add(new De(1,.75,.5,8),Zh,J(0,-8.75,8.5)),i.add(new De(.95,1.05,2.4,30),Hn,J(0,-8.4,-20.4)),i.add(new Un(.95,.12,10,40),En,J(0,-9.65,-20.4,Math.PI/2));for(let t=0;t<8;t++){let n=t/8*Math.PI*2;i.add(new Me(.14,.1,.14),{color:4259728,rough:.5,glow:14},J(Math.cos(n)*1.35,-9.5,-20.4+Math.sin(n)*1.35))}i.add(new Un(26,1.3,14,90,Math.PI*1.35),Qt,J(0,0,31,0,0,.5)),i.add(new De(1,1,8,20),Hn,J(0,0,28,Math.PI/2));for(let t=0;t<4;t++)i.add(new De(.4,.4,25,12),En,J(Math.cos(.5+t*1.35)*12.6,Math.sin(.5+t*1.35)*12.6,31,0,0,.5+t*1.35-Math.PI/2));i.add(new Pt(1.7,26,10,0,6.3,0,.85),Qt,J(4,4.6,-3,2.6)),i.add(new De(.1,.1,3,8),En,J(4,3.4,-3));for(let[t,n]of[[-53,16719888],[53,2162528]])i.add(new Pt(.3,12,8),{color:n,glow:22,lamp:3},J(t,0,0));return i.build()}function Dm(){let i=new Jt,e=14;i.add(new De(23,24.5,e,64),{color:7829626,rough:.9},J(0,.25-e/2,0)),i.add(new De(20.5,20.5,.04,64),{color:4934992,rough:.92},J(0,.26,0)),i.add(new Un(17,.35,4,72),{color:15263455,rough:.8},J(0,.24,0,Math.PI/2,0,0,1,1,.3));for(let[o,a,l,c]of[[-3.2,0,1.1,11],[3.2,0,1.1,11],[0,0,6,1.1]])i.add(new Me(l,.05,c),{color:15263455,rough:.8},J(o,.27,a));for(let o=0;o<20;o++){let a=o/20*Math.PI*2;i.add(new De(.16,.2,.3,10),zo,J(Math.cos(a)*21.8,.4,Math.sin(a)*21.8)),i.add(new Pt(.15,10,8),{color:o%5?16757333:6356890,glow:16},J(Math.cos(a)*21.8,.6,Math.sin(a)*21.8))}let t=(o,a,l)=>{i.add(new De(l,l*1.02,e,44,1,!0),Hn,J(o,1.4-e/2,a)),i.add(new Pt(l,44,16,0,Math.PI*2,0,Math.PI/2),Qt,J(o,1.4,a,0,0,0,1,.72,1));for(let c=0;c<10;c++){let u=c/10*Math.PI*2+.2;i.add(new Me(.16,.8,1.2),Zh,J(o+Math.cos(u)*l,.85,a+Math.sin(u)*l,0,-u)),i.add(new Me(.12,.12,l*.95),Pm,J(o,1.42+l*.7,a,0,u))}};t(47,-12,9),t(66,6,7),t(46,14,6);let n=(o,a,l,c)=>i.add(new De(1.5,1.5,Math.hypot(l-o,c-a),22),Qt,J((o+l)/2,1.2,(a+c)/2,Math.PI/2,0,-Math.atan2(l-o,c-a)));n(47,-12,66,6),n(47,-12,46,14),n(22,-4,39,-10),i.add(new De(.18,.5,26,10),En,J(58,12,-20));for(let o=0;o<5;o++)i.add(new Me(3-o*.45,.1,.1),En,J(58,6+o*4,-20));i.add(new Pt(.3,10,8),{color:16719888,glow:26,lamp:3},J(58,25.2,-20)),i.add(new Pt(4.4,32,12,0,6.3,0,.95),Qt,J(76,8.4,-16,2.3,.5)),i.add(new De(.5,1.2,18,14),Hn,J(76,-2,-16));for(let o=0;o<4;o++)i.add(Im(2,7),o%2?Qt:zc,J(30+o*5.2,2.4,32)),i.add(new Me(4.4,12,4.4),Hn,J(30+o*5.2,-6.6,32));for(let o=0;o<4;o++)for(let a=0;a<6;a++){let l=-44-o*9,c=-22+a*8.6;i.add(new Me(4.2,.08,7.4),Jh,J(l,2.6,c,0,0,.5)),i.add(new De(.12,.12,12,8),En,J(l,-3.5,c))}let s=J(26,.75,-17,0,.6),r=(o,a,l,c=0,u=0,f=0)=>s.clone().multiply(J(o,a,l,c,u,f));i.add(new Me(2.3,1.5,4.2),Qt,r(0,1.35,0)),i.add(new Me(2.1,.8,.1),zo,r(0,1.65,-2.12)),i.add(new Me(2.5,.2,5),zo,r(0,.5,0)),i.add(new Me(2.32,.2,4.22),Pm,r(0,1.05,0));for(let o of[-1.35,1.35])for(let a of[-1.7,0,1.7])i.add(new De(.62,.62,.42,22),zo,r(o,.1,a,0,0,Math.PI/2));return i.add(new De(.2,.2,.1,14),{color:16773328,glow:12},r(-.7,1.05,-2.15,Math.PI/2)),i.add(new De(.2,.2,.1,14),{color:16773328,glow:12},r(.7,1.05,-2.15,Math.PI/2)),i.build()}function Nm(){let i=new Jt,e=88;for(let t of[-5,5])for(let n of[-5,5])i.add(new Me(.8,e+10,.8),{color:10238498,rough:.7},J(t,e/2-5,n));for(let t=4;t<e;t+=7){for(let n of[-5,5])i.add(new Me(10,.45,.45),Hn,J(0,t,n)),i.add(new Me(.45,.45,10),Hn,J(n,t,0)),i.add(new Me(12.2,.25,.25),Hn,J(0,t+3.5,n,0,0,.61));i.add(new Me(9.6,.12,9.6),zo,J(0,t,0))}return i.add(new De(.15,.7,24,12),Qt,J(0,e+12,0)),i.add(new Pt(.5,10,8),{color:16719888,glow:26,lamp:3},J(0,e+24,0)),i.add(new Me(17,1.3,1.6),Hn,J(-12,58,0)),i.add(new so(4.4,5,24),Hn,J(40,70,40)),i.add(new De(4.4,4.4,16,30),Qt,J(40,60,40)),i.add(new De(1.4,2.6,60,20),Qt,J(40,24,40)),i.build()}var gn=at.earth,pb=42e4,Vo=se[gn].radius+pb,Kh=Math.sqrt(se[gn].gm/Vo**3),Qh=51.6*Fe,Gc=140*Fe,Um=jn(Math.cos(Gc),Math.sin(Gc),0),Fm=jn(-Math.sin(Gc)*Math.cos(Qh),Math.cos(Gc)*Math.cos(Qh),Math.sin(Qh));function Ur(i,e,t){let n=Kh*i%(Math.PI*2),s=Math.cos(n),r=Math.sin(n);e.copy(Um).multiplyScalar(s*Vo).addScaledVector(Fm,r*Vo),t.copy(Um).multiplyScalar(-r*Vo*Kh).addScaledVector(Fm,s*Vo*Kh)}var Om=22.5,jh=new Ee,$s=new M,ed=new M,td=new Xe,km=new M(1,1,1),Nr={h:0,size:0},Hc=class{pos=new M;vel=new M;quat=new Xe;hub=null;bases;glow=new Le(1,0,0,0);shared;scene;shade;constructor(e,t,n){this.shared=e,this.scene=t,this.shade=n,this.bases=ms.filter(s=>s.base).map(s=>{let r=hs(s.lat,s.lon),o=new M(0,1,0).addScaledVector(r,-r.y).normalize(),a=o.clone().cross(r);return{site:s,body:at[s.body],dir:r,turn:new Xe().setFromRotationMatrix(new Ee().makeBasis(a,r,o.negate())),h:0,size:1e9,parts:[]}})}add(e){return this.scene.children.push(e.mesh),this.shade.children.push(e.shadow),e}pad(e,t,n){for(let s of this.bases)s.body!==e||s.size>1e8||($s.copy(t).normalize(),$s.dot(s.dir)<.99999*Math.cos(Om/se[e].radius))||$s.sub(s.dir).length()*se[e].radius<Om&&(n.h=s.h,n.normal.copy(s.dir))}update(e,t,n,s,r){this.glow.w=r%1.6<.12?1:0,Ur(t,this.pos,this.vel);let o=$s.copy(this.pos).normalize(),a=ed.copy(this.vel).normalize();this.quat.setFromRotationMatrix(jh.makeBasis(o.clone().cross(a).negate(),o,a.clone().negate()));let l=$s.copy(s(gn)).add(this.pos),c=l.length();c<8e4&&!this.hub&&(this.hub=this.add(new fn(Lm(),Gn(this.shared,{glow:this.glow})))),this.hub&&(this.hub.show(c<9e4,c<200),this.hub.place(jh.compose(l,this.quat,km)));for(let u of this.bases){let f=n(u.body),p=se[u.body].radius,d=$s.copy(u.dir).multiplyScalar(p).applyQuaternion(e.rot[u.body]).add(s(u.body)).length(),m=!!f&&d<3e4;if(m&&f.groundAt(ed.copy(u.dir).multiplyScalar(p),Nr)>=0&&Nr.size<600&&Nr.size<u.size*.99){u.size=Nr.size;let g=-1e9,h=new M(1,0,0).applyQuaternion(u.turn),v=new M(0,0,1).applyQuaternion(u.turn);for(let b=0;b<33;b++){let y=b*2.4,w=24*Math.sqrt(b/32);f.groundAt(ed.copy(u.dir).multiplyScalar(p).addScaledVector(h,Math.cos(y)*w).addScaledVector(v,Math.sin(y)*w),Nr)>=0&&(g=Math.max(g,Nr.h))}u.h=g+.32}let _=m&&u.size<1e8;if(_&&!u.parts.length){let g=Gn(this.shared,{glow:this.glow,both:!0});u.parts.push(this.add(new fn(Dm(),g))),u.site.id==="ksc"&&u.parts.push(this.add(new fn(Nm(),g)))}u.parts.length&&(td.copy(e.rot[u.body]).multiply(u.turn),u.parts.forEach((g,h)=>{g.show(_,_&&d<9e3);let v=h?new M(-30,0,-62):new M;g.place(jh.compose($s.copy(u.dir).multiplyScalar(p+u.h-.27).applyQuaternion(e.rot[u.body]).add(s(u.body)).add(v.applyQuaternion(td)),td,km))}))}}};var Wc=class{ctx=null;out;musicOut;noise;loops={};next=0;chord=0;volume=.7;music=!0;start(){if(this.ctx){this.ctx.resume();return}try{this.ctx=new AudioContext}catch{return}let e=this.ctx,t=e.createDynamicsCompressor();this.out=e.createGain(),this.out.connect(t),t.connect(e.destination),this.musicOut=e.createGain(),this.musicOut.gain.value=0,this.musicOut.connect(this.out),this.noise=e.createBuffer(1,e.sampleRate*3,e.sampleRate);let n=this.noise.getChannelData(0);for(let r=0,o=0;r<n.length;r++){let a=Math.random()*2-1;o=.985*o+.12*a,n[r]=o+a*.12}let s=(r,o,a,l,c)=>{let u=e.createGain(),f=e.createBiquadFilter(),p=e.createBufferSource();u.gain.value=0,f.type=o,f.frequency.value=a,f.Q.value=l,p.buffer=this.noise,p.loop=!0,p.connect(f),f.connect(u),u.connect(this.out),p.start(0,Math.random()*2);let d;if(c){d=e.createOscillator(),d.type=c[0],d.frequency.value=c[1];let m=e.createGain();m.gain.value=.16,d.connect(m),m.connect(f),d.start()}this.loops[r]={gain:u,filter:f,osc:d}};s("main","lowpass",260,.6,["sawtooth",42]),s("lift","bandpass",620,.7,["sawtooth",96]),s("rcs","highpass",2600,.5),s("wind","bandpass",480,.5),s("drive","lowpass",420,6,["triangle",58]),s("cabin","lowpass",180,.4)}suspend(e){this.ctx&&(e?this.ctx.suspend():this.ctx.resume())}update(e){let t=this.ctx;if(!t)return;let n=t.currentTime,s=(o,a,l,c)=>{let u=this.loops[o];u.gain.gain.setTargetAtTime(e.quiet?0:a,n,.06),l&&u.filter.frequency.setTargetAtTime(l,n,.08),c&&u.osc?.frequency.setTargetAtTime(c,n,.1)};this.out.gain.setTargetAtTime(this.volume,n,.05);let r=e.inside?.75:.45+.55*e.air;s("main",e.main*.85*r,90+e.main*(140+520*e.air),34+e.main*20),s("lift",e.lift*.3*r,380+e.lift*420,82+e.lift*40),s("rcs",e.rcs*.05*r),s("wind",e.wind*.55,300+e.wind*900),s("drive",e.drive*.4,260+e.pitch*900,44+e.pitch*90),s("cabin",.07*(e.inside?1:.35)),this.musicOut.gain.setTargetAtTime(this.music?.12:0,n,1.5),this.music&&n>this.next&&this.pad(n)}pad(e){let t=this.ctx,n=[[110,164.8,246.9,329.6],[98,146.8,220,370],[82.4,164.8,207.7,311.1],[123.5,185,246.9,293.7],[73.4,146.8,220,329.6]],s=n[this.chord++%n.length];this.next=e+9,s.forEach((r,o)=>{let a=t.createOscillator(),l=t.createOscillator(),c=t.createGain(),u=t.createBiquadFilter();a.type="triangle",l.type="sine",a.frequency.value=r,l.frequency.value=r*1.004,u.type="lowpass",u.frequency.value=700,c.gain.setValueAtTime(0,e),c.gain.linearRampToValueAtTime(.16/(1+o*.35),e+3.5+o*.4),c.gain.linearRampToValueAtTime(0,e+12.5),a.connect(u),l.connect(u),u.connect(c),c.connect(this.musicOut),a.start(e),l.start(e),a.stop(e+13),l.stop(e+13)})}tone(e,t=.09,n=.12,s="sine",r=1){let o=this.ctx;if(!o)return;let a=o.createOscillator(),l=o.createGain(),c=o.currentTime;a.type=s,a.frequency.setValueAtTime(e,c),a.frequency.exponentialRampToValueAtTime(e*r,c+t),l.gain.setValueAtTime(n,c),l.gain.exponentialRampToValueAtTime(8e-4,c+t),a.connect(l),l.connect(this.out),a.start(c),a.stop(c+t+.02)}click(){this.tone(1150,.04,.06)}good(){this.tone(660,.16,.1),setTimeout(()=>this.tone(990,.3,.1),120)}bad(){this.tone(220,.22,.14,"square")}alarm(){this.tone(880,.12,.1,"square"),setTimeout(()=>this.tone(660,.12,.1,"square"),140)}thump(e){this.burst(.25+re(e,0,1)*.5,160,re(.15+e*.7,0,1)),this.tone(70,.3,.3*re(e+.3,0,1),"sine",.5)}boom(){this.burst(2.6,420,1),this.tone(60,1.6,.6,"sine",.35)}burst(e,t,n){let s=this.ctx;if(!s)return;let r=s.createBufferSource(),o=s.createGain(),a=s.createBiquadFilter(),l=s.currentTime;r.buffer=this.noise,a.type="lowpass",a.frequency.setValueAtTime(t*3,l),a.frequency.exponentialRampToValueAtTime(t*.5,l+e),o.gain.setValueAtTime(n,l),o.gain.exponentialRampToValueAtTime(.001,l+e),r.connect(a),a.connect(o),o.connect(this.out),r.start(l),r.stop(l+e)}};var Fr={faster:"KeyW",slower:"KeyS",yawLeft:"KeyA",yawRight:"KeyD",rollLeft:"KeyQ",rollRight:"KeyE",noseUp:"ArrowDown",noseDown:"ArrowUp",turnLeft:"ArrowLeft",turnRight:"ArrowRight",up:"Space",down:"KeyC",slideLeft:"KeyZ",slideRight:"KeyR",boost:"ShiftLeft",cut:"KeyX",hover:"KeyH",cruise:"KeyJ",gear:"KeyG",land:"KeyL",autopilot:"KeyP",hold:"KeyF",view:"KeyV",map:"KeyM",next:"KeyT",warpUp:"Period",warpDown:"Comma",help:"F1"},Bm=new Map([["Space","Space"],["ShiftLeft","Shift"],["ArrowUp","\u2191"],["ArrowDown","\u2193"],["ArrowLeft","\u2190"],["ArrowRight","\u2192"],["Period","."],["Comma",","],["F1","F1"]]);async function zm(){let i=navigator.keyboard;try{(await i?.getLayoutMap())?.forEach((t,n)=>{/^(Key|Period|Comma)/.test(n)&&Bm.set(n,t.toUpperCase())})}catch{}}var Go=i=>Bm.get(Fr[i])??Fr[i].replace("Key",""),qc=class{down=new Set;touch={pitch:0,yaw:0,up:0,faster:0,boost:!1};look={x:0,y:0,zoom:0,dragging:!1};onAction=()=>{};enabled=!1;pads=[];pressed=new Set;constructor(e){let t=n=>n.target instanceof HTMLInputElement||n.target instanceof HTMLSelectElement||n.target instanceof HTMLTextAreaElement;addEventListener("keydown",n=>{if(t(n))return;if(n.code==="Escape"){this.onAction("menu");return}if(!this.enabled||n.ctrlKey||n.metaKey||n.altKey)return;let s=n.code==="ShiftRight"?"ShiftLeft":n.code;if(n.key==="+"||s==="NumpadAdd"||s==="Equal"&&n.key!=="-"){this.onAction("levelUp"),n.preventDefault();return}if(n.key==="-"||s==="NumpadSubtract"||s==="Minus"){this.onAction("levelDown"),n.preventDefault();return}let r=Object.keys(Fr).find(o=>Fr[o]===s);r&&(n.preventDefault(),n.repeat||(this.down.add(s),this.onAction(r)))}),addEventListener("keyup",n=>this.down.delete(n.code==="ShiftRight"?"ShiftLeft":n.code)),addEventListener("blur",()=>this.clear()),e.addEventListener("contextmenu",n=>n.preventDefault()),e.addEventListener("pointerdown",n=>{this.look.dragging=!0,e.setPointerCapture(n.pointerId)}),e.addEventListener("pointerup",()=>{this.look.dragging=!1}),e.addEventListener("pointercancel",()=>{this.look.dragging=!1}),e.addEventListener("pointermove",n=>{this.look.dragging&&(this.look.x+=n.movementX,this.look.y+=n.movementY)}),e.addEventListener("wheel",n=>{n.preventDefault(),this.look.zoom+=Math.sign(n.deltaY)},{passive:!1})}clear(){this.down.clear()}held(e){return this.enabled&&this.down.has(Fr[e])}axis(e,t){return(this.held(t)?1:0)-(this.held(e)?1:0)}pad(){this.pads=navigator.getGamepads?navigator.getGamepads().filter(s=>!!s&&s.mapping==="standard"):[];let e=this.pads[0];if(!e||!this.enabled)return null;let t=s=>Math.abs(s)<.12?0:(s-Math.sign(s)*.12)/.88,n=[[0,"autopilot"],[1,"cut"],[2,"hover"],[3,"cruise"],[8,"map"],[9,"menu"],[10,"gear"],[11,"view"],[12,"levelUp"],[13,"levelDown"],[14,"land"],[15,"next"]];for(let[s,r]of n){let o=e.buttons[s]?.pressed;o&&!this.pressed.has(s)?(this.pressed.add(s),this.onAction(r)):o||this.pressed.delete(s)}return{x:t(e.axes[0]),y:t(e.axes[1]),rx:t(e.axes[2]),ry:t(e.axes[3]),lt:e.buttons[6].value,rt:e.buttons[7].value,lb:e.buttons[4].pressed,rb:e.buttons[5].pressed,b:s=>e.buttons[s].pressed}}};var Vm="petrel-settings",Gm="petrel-missions",mb={quality:"auto",volume:.7,music:!0,invertPitch:!1,tough:!1,onlineEarth:!0,labels:!0,constellations:!1,fov:62},Hm=(i,e)=>{try{let t=localStorage.getItem(i);return t?{...e,...JSON.parse(t)}:e}catch{return e}},Wm=(i,e)=>{try{localStorage.setItem(i,JSON.stringify(e))}catch{}},qm=()=>Hm(Vm,mb),Xm=i=>Wm(Vm,i),Xc=()=>Hm(Gm,{}),Ym=i=>Wm(Gm,{...Xc(),[i]:!0});var Zi=[1,2,5,10,50,100,1e3,1e4,1e5],Bc={main:"Main engines",hover:"Hover",cruise:"Light drive"},Bo={steady:"Steady",prograde:"Along your path",retrograde:"Against your path",normal:"Orbit north",antinormal:"Orbit south",out:"Away from the world",in:"At the world",target:"At the target",level:"Level with the horizon",free:"Free spin"},$m=["steady","level","prograde","retrograde","target","out"],Rn=new M,_s=new M,gb=new Ee,Zs=new Xe,vb=new Xe,Ho=(i,e,t=new Xe)=>t.setFromRotationMatrix(gb.lookAt(new M,i,e));function xb(i){let e=document.createElement("canvas").getContext("webgl2"),t=e?.getExtension("WEBGL_debug_renderer_info"),n=e&&t?String(e.getParameter(t.UNMASKED_RENDERER_WEBGL)):"";return e?.getExtension("WEBGL_lose_context")?.loseContext(),i<=4||/SwiftShader|llvmpipe|Mali|Adreno|PowerVR|Intel(?!.*Arc)|Radeon\(TM\) Graphics|Vega \d+ Graphics/i.test(n)?"medium":"high"}var Yc=class{settings=qm();screen="title";world;ship;pilot;model;built;sound=new Wc;input;pool;rocks;sky=new us;view="chase";warp=0;target=null;mission=null;step=0;elapsed=0;flags={dark:0};sunSeen=1;messages=[];loading=0;dim=0;now=0;fps=60;failed=null;cam={ref:0,pos:new M,quat:new Xe,fov:60};overlay;hudOn=!0;lastStart=null;slow=0;snap=3;blast=0;lostAt=0;matePos=new M;mateVel=new M;changed=new Set;constructor(e,t){this.overlay=t;let n=navigator.hardwareConcurrency||4,s=this.settings,r=dm[s.quality==="auto"?xb(n):s.quality];this.pool=new Oc("ground.js",re(n-2,2,6)),this.world=new Pc(e,this.pool,r),this.world.onlineEarth=s.onlineEarth,this.world.stars.showLines(s.constellations),this.model=new Fc(this.world.solid,this.world.post.view,this.world.scene,this.world.shadows.scene),this.built=new Hc(this.world.solid,this.world.scene,this.world.shadows.scene),this.rocks=new _c(this.world.solid,this.world.scene,this.world.shadows.scene),this.ship=new bi((o,a,l)=>{let c=this.world.surface(o);return!c||!c.ready||c.groundAt(a,l)<0?!1:(this.built.pad(o,a,l),!0)}),this.pilot=new Er(this.ship),this.input=new qc(t),this.input.onAction=o=>this.act(o),zm(),this.applySettings(),this.backdrop()}subscribe(e){return this.changed.add(e),()=>{this.changed.delete(e)}}refresh(){for(let e of this.changed)e()}go(e){this.screen=e,this.input.enabled=e==="flight",this.input.clear(),e==="title"&&!this.mission&&this.lastStart&&(this.lastStart=null),this.refresh()}say(e,t="info"){this.messages.at(-1)?.text===e&&this.now-this.messages.at(-1).at<3||(this.messages=[...this.messages.slice(-2),{text:e,kind:t,at:this.now}],this.refresh())}applySettings(){let e=this.settings;Xm(e),this.sound.volume=e.volume,this.sound.music=e.music,this.ship.invincible=!e.tough,this.world.stars.showLines(e.constellations),this.refresh()}whenSun(e,t,n,s){let r=Math.min(Math.abs(360/se[e].spin[3])*86400||26e5,3e7),o=c=>(this.sky.update(c),Math.asin(re(Rn.copy(t).applyQuaternion(this.sky.rot[e]).dot(_s.copy(this.sky.pos[e]).normalize().negate()),-1,1))/Fe),a=s,l=1e9;for(let c=0;c<=200;c++){let u=s+c/200*r*1.06,f=o(u),p=o(u+r/2e3)>f,d=Math.abs(f-n)+(p?0:4);d<l&&(l=d,a=u)}return a}begin(e,t){this.lastStart=e,this.mission=t,this.step=0,this.elapsed=0,this.flags.dark=0,this.messages=[],this.warp=0,this.blast=0,this.lostAt=0,this.pilot.stop(),this.target=t?.steps[0].target??null;let n=this.ship,s=e.time?ac(new Date(e.time)):ac(new Date);if(n.mate=null,n.gearDown=e.kind==="site",e.kind==="station"){let r=new M,o=new M;for(let l=0;l<90&&(Ur(s,r,o),this.sky.update(s),!(Rn.copy(r).normalize().dot(_s.copy(this.sky.pos[gn]).normalize().negate())>.45&&o.dot(_s)>0));l++)s+=62;Ur(s,r,o);let a=o.clone().normalize();n.teleport(gn,r.clone().addScaledVector(a,-e.away).addScaledVector(Rn.copy(r).normalize(),-26),o,Ho(a,Rn),s),n.level.main=1}else{let r=e.kind==="orbit"?null:zn(e.site),o=at[e.kind==="orbit"?e.body:r.body],a=se[o],l=e.kind==="orbit"?hs(e.lat??0,e.lon??0):hs(r.lat,r.lon),u=((h,v)=>{let b=new M(0,1,0).addScaledVector(h,-h.y).normalize(),y=b.clone().cross(h);return b.multiplyScalar(Math.cos(v*Fe)).addScaledVector(y,Math.sin(v*Fe))})(l,e.heading??90);if(e.kind==="air"&&e.away){let h=e.away/a.radius,v=l.clone().multiplyScalar(Math.cos(h)).addScaledVector(u,-Math.sin(h)).normalize();u=u.multiplyScalar(Math.cos(h)).addScaledVector(l,Math.sin(h)).normalize(),l=v}e.sun!==void 0&&!e.time&&o&&(s=this.whenSun(o,l,e.sun,s)),this.sky.update(s);let f=this.sky.rot[o],p=l.clone().applyQuaternion(f),d=u.clone().applyQuaternion(f),m=e.kind==="site"?5e3:e.alt,_=p.clone().multiplyScalar(a.radius+m),g=new M().crossVectors(this.sky.omega[o],_);e.kind==="orbit"&&g.copy(d).multiplyScalar(a.gm?Math.sqrt(a.gm/_.length()):0),e.kind==="air"&&g.addScaledVector(d,e.speed).addScaledVector(p,e.climb??0),n.teleport(o,_,g,Ho(d,p),s),n.level.main=5,n.level.hover=3,n.level.cruise=8,(e.kind==="site"||e.kind==="air"&&e.mode==="hover")&&(n.mode="hover")}this.view="chase",this.zoom=1,this.head.yaw=this.head.pitch=0,this.orbitCam.yaw=e.kind==="site"?.55:.25,this.orbitCam.pitch=.16,this.orbitCam.dist=46,this.orbitCam.frame.copy(n.quat),this.orbitCam.idle=0,this.loading=0,this.loadStart=this.now,this.placing=e.kind==="site"?e:null,this.snap=6,this.dim=0,this.go("flight"),this.input.enabled=!1}restart(){this.lastStart&&this.begin(this.lastStart,this.mission)}loadStart=0;placing=null;prepare(){let e=this.ship,t=e.around.alt<6e4&&e.body.kind==="rock",n=this.now-this.loadStart,s=this.world.surface(e.ref),r={h:0,normal:new M,size:1e9},o=!t;if(t&&s?.ready){let l=e.toBody(e.pos,new M);if(s.groundAt(l,r)>=0){if(this.built.pad(e.ref,l,r),this.placing){let c=e.around.up;e.pos.copy(c).multiplyScalar(e.body.radius+r.h+ps),e.airVelocity(e.vel)}o=r.size<(e.around.alt<9e3||this.placing?90:3e3)||n>25}}let a=o&&n>.9&&this.world.visuals[e.ref].loaded!==!1?1:.94*(1-Math.exp(-n/4));this.loading=Math.max(this.loading,Math.min(a,.94)),(o&&n>.9||n>40)&&(this.placing&&e.park(),this.placing=null,this.loading=1,this.snap=3,this.input.enabled=this.screen==="flight",this.world.onlineEarth&&e.body.id==="earth"&&s?.offline&&this.say("Satellite photos are not reachable, so Earth uses the built-in map.","warn"),this.refresh())}backdrop(){let e=this.ship,t=ac(new Date("2026-10-22T09:00:00Z")),n=at.earth;this.sky.update(t);let s=this.sky.pos[n].clone().normalize().negate(),r=new M(0,1,0).cross(s).normalize(),o=s.clone().multiplyScalar(.42).addScaledVector(r,.86).addScaledVector(new M(0,1,0),.2).normalize(),a=o.clone().multiplyScalar(se[n].radius+42e4),l=r.clone().addScaledVector(o,-r.dot(o)).normalize().negate();e.gearDown=!1,e.teleport(n,a,l.clone().multiplyScalar(Math.sqrt(se[n].gm/a.length())),Ho(l,o),t),this.orbitCam.yaw=2.5,this.orbitCam.pitch=.2,this.orbitCam.dist=40,this.orbitCam.frame.copy(e.quat),this.loading=1,this.view="chase",this.target=null,this.mission=null,this.snap=5,this.dim=0}toTitle(){this.pilot.stop(),this.warp=0,this.backdrop(),this.lastStart=null,this.go("title")}act(e){let t=this.ship;if(this.sound.start(),e==="menu"){this.screen==="flight"?this.loading>=1&&this.go("pause"):this.screen==="pause"||this.screen==="map"?this.go("flight"):this.screen!=="title"&&this.screen!=="lost"&&this.screen!=="won"&&this.go(this.lastStart?"pause":"title");return}if(this.screen!=="flight"||this.loading<1||t.crashed)return;let n=s=>(s?(this.say(s,"warn"),this.sound.bad()):this.sound.click(),!s);switch(e){case"levelUp":case"levelDown":{this.pilotOff(),t.setLevel(t.level[t.mode]+(e==="levelUp"?1:-1)),this.sound.click();break}case"cut":t.throttle=0,this.pilotOff(),t.mode==="main"&&this.input.held("cut")&&this.sound.click();break;case"hover":this.pilotOff();{let s=t.mode==="hover"?"main":"hover";n(t.setMode(s))&&this.say(s==="hover"?"Hover: the computer holds you up.":"Main engines: you fly by momentum now.")}break;case"cruise":this.pilotOff();{let s=t.mode!=="cruise";n(t.setMode(s?"cruise":"main"))&&this.say(s?`Light drive on. Raise the level and hold ${Go("faster")}.`:`Light drive off. You are in orbit around ${t.body.name}.`)}break;case"gear":t.gearDown=!t.gearDown,this.sound.click(),this.say(t.gearDown?"Wheels coming down.":"Wheels folding away.");break;case"land":n(this.pilot.landHere())&&this.say("Landing here.");break;case"autopilot":if(this.pilot.on){this.pilotOff();break}if(!this.target){this.say(`Choose a target first: press ${Go("map")}.`,"warn"),this.sound.bad();break}this.flyTo(this.target);break;case"hold":{let s=this.target?$m:$m.filter(r=>r!=="target");t.hold=s[(s.indexOf(t.hold)+1)%s.length],this.say(`Nose: ${Bo[t.hold].toLowerCase()}.`),this.sound.click();break}case"view":{let s=["chase","cockpit","nose"];this.view=s[(s.indexOf(this.view)+1)%3],this.head.yaw=this.head.pitch=0,this.zoom=1,this.snap=1,this.sound.click();break}case"map":this.go("map"),this.sound.click();break;case"next":{let s=this.nearby(),r=s.findIndex(o=>o.name===this.target?.name);this.setTarget(s[(r+1)%s.length]);break}case"warpUp":this.setWarp(this.warp+1);break;case"warpDown":this.setWarp(this.warp-1);break;case"help":this.go("controls");break;default:}this.refresh()}pilotOff(){this.pilot.on&&(this.pilot.stop(),this.ship.throttle=0,this.say("Autopilot off. You have control."))}setTarget(e){this.target=e,e&&(this.say(`Target: ${e.name}.`),this.sound.click()),this.refresh()}flyTo(e){this.target=e,this.warp=0;let t=this.pilot.goTo(e);t?(this.say(t,"warn"),this.sound.bad()):(this.say(`Autopilot: flying to ${e.name}.`),this.sound.good()),this.refresh()}nearby(){let e=se.map(t=>ii(t.id));return this.ship.ref===gn&&e.push({kind:"station",body:gn,name:"Meridian Station"}),e.filter(t=>t.body!==this.ship.ref||t.kind==="station").map(t=>({t,d:this.reach(t)})).sort((t,n)=>t.d-n.d).slice(0,12).map(t=>t.t)}reach(e){return e.kind==="station"?this.toStation(Rn).length():Er.locate(this.ship,e,Rn)}bearing(e,t){e.kind==="station"?this.toStation(t):Er.locate(this.ship,e,t);let n=t.length();return t.divideScalar(n||1),n}toStation(e){return Ur(this.ship.t,e,new M),e.add(this.ship.sky.pos[gn]).sub(this.ship.sky.pos[this.ship.ref]).sub(this.ship.pos)}closing(){return this.ship.mate?Rn.copy(this.ship.vel).sub(this.ship.mate.vel).length():1e9}dockGap(){return this.ship.mate?Rn.set(Vc.x,Vc.y,Vc.z).applyQuaternion(this.built.quat).add(this.ship.mate.pos).sub(this.ship.pos).length():1e9}topWarp(e){let t=this.ship;if(t.landed)return Zi.length-1;if(t.mode==="cruise")return 3;if(!t.quiet(e))return t.around.agl<2e3||this.pilot.on?1:2;let n=t.pos.length(),s=Math.sqrt(n**3/t.body.gm),r=t.around.climb<0?t.around.agl/-t.around.climb:1e12,o=0;for(;o<Zi.length-1&&Zi[o+1]<Math.min(s*3,r/2);)o++;return o}setWarp(e){let t=this.topWarp(this.commands()),n=re(e,0,Zi.length-1);n>t&&n>this.warp?(this.say(t===0?"Time can only run faster while you coast.":`Time can run up to ${Zi[t]} times faster here.`,"warn"),this.warp=Math.min(this.warp,t)):(this.warp=n,this.sound.click()),this.refresh()}commands(){let e=this.input,t=this.settings.invertPitch?-1:1,n=e.pad(),s=e.touch;return{pitch:re((e.axis("noseDown","noseUp")+s.pitch+(n?n.y:0))*t,-1,1),yaw:re(e.axis("yawLeft","yawRight")+e.axis("turnLeft","turnRight")+s.yaw+(n?n.x:0),-1,1),roll:re(e.axis("rollLeft","rollRight")+(n?(n.rb?1:0)-(n.lb?1:0):0),-1,1),lift:re(e.axis("down","up")+s.up+(n?-n.ry:0),-1,1),side:re(e.axis("slideLeft","slideRight")+(n?n.rx:0),-1,1),throttle:re(e.axis("slower","faster")+s.faster+(n?n.rt-n.lt:0),-1,1),boost:e.held("boost")||s.boost,brake:e.held("cut")}}frame(e){let t=e/1e3,n=t-this.now,s=re(n,.001,.1);this.now=t,n<.5&&this.pace(n);let r=this.ship,o=this.screen==="flight"&&this.loading>=1,a=this.screen==="title"||!this.lastStart,l=this.commands();if(o){let c=Math.abs(l.pitch)+Math.abs(l.yaw)+Math.abs(l.roll)+Math.abs(l.lift)+Math.abs(l.side)+Math.abs(l.throttle)>.15||l.boost;this.pilot.on&&c&&this.pilotOff(),this.pilot.on?(l={pitch:0,yaw:0,roll:0,lift:0,side:0,throttle:0,boost:!1,brake:!1},this.pilot.update(l),!this.pilot.on&&this.pilot.message&&(this.say(this.pilot.message,"good"),this.sound.good())):l.throttle&&(r.throttle=re(r.throttle+l.throttle*s*.75,0,1)),this.target?(r.targetDir??=new M,this.bearing(this.target,r.targetDir)):r.targetDir=null;let u=this.topWarp(l);this.warp>u&&(this.warp=u,u<2&&this.say("Time is back to normal.")),r.step(s,Zi[this.warp],l),this.findMate(),this.hear(r),this.elapsed+=s,this.follow(s)}else a&&(r.step(s,6,l),this.orbitCam.yaw+=s*.012);this.camera(s,o),this.draw(s,o,l),this.loading<1&&this.prepare(),this.dim=Math.min(1,this.dim+(this.loading>=1?s*1.4:0)),this.pool.pump()}pace(e){this.fps=Rp(this.fps,1/Math.max(e,.001),.05),this.slow=e>1/38?this.slow+1:e<1/55?this.slow-.4:this.slow*.98,this.slow>45&&(this.world.autoScale=Math.max(.4,this.world.autoScale*.86),this.slow=0),this.slow<-260&&(this.world.autoScale=Math.min(1,this.world.autoScale*1.1),this.slow=0)}findMate(){let e=this.ship;if(e.ref!==gn){e.mate=null;return}Ur(e.t,this.matePos,this.mateVel);let t=this.matePos.distanceTo(e.pos),n=t<6e3||this.pilot.on&&this.pilot.goal?.kind==="station"&&t<7e6;e.mate=n?{pos:this.matePos,vel:this.mateVel}:null}warned=0;hear(e){for(let n of e.events)n.type==="touchdown"&&(this.sound.thump(n.value/6),n.value>9&&!e.invincible&&this.say(`Hard landing: ${n.value.toFixed(1)} m/s.`,"warn")),n.type==="scrape"&&this.sound.thump(.6),n.type==="mode"&&n.value===1&&(this.say(`Light drive off: too close to ${e.body.name}. You are in orbit.`,"warn"),this.pilot.stop()),n.type==="heat"&&this.now-this.warned>1.2&&(this.warned=this.now,this.sound.alarm(),this.say("The hull is burning. Turn the belly towards the flow.","warn")),n.type==="crash"&&(this.blast=1,this.sound.boom(),this.lostAt=this.now+2.6,this.pilot.stop(),this.warp=0);let t=e.around;!this.pilot.on&&!e.landed&&e.mode!=="cruise"&&t.climb<-12&&t.agl/-t.climb<7&&t.agl<4e3&&this.now-this.warned>.9&&(this.warned=this.now,this.sound.alarm(),this.say("Ground ahead: pull up.","warn")),e.mode==="hover"&&!e.landed?t.agl<45&&t.climb<0&&t.vSurf<60&&!e.gearDown?e.gearDown=!0:t.agl>90&&t.vSurf>60&&e.gearDown&&(e.gearDown=!1):e.mode!=="hover"&&e.gearDown&&t.agl>600&&(e.gearDown=!1),this.lostAt&&this.now>this.lostAt&&(this.lostAt=0,this.go("lost"))}follow(e){let t=this.mission;if(this.flags.dark=this.sunSeen<1e-4?this.flags.dark+e*Zi[this.warp]:this.flags.dark,!(!t||this.ship.crashed||this.step>=t.steps.length)&&t.steps[this.step].done(this)){if(this.step++,this.sound.good(),this.step<t.steps.length){let n=t.steps[this.step].target;n&&(this.target=n),this.refresh();return}Ym(t.id),this.warp=0,this.go("won")}}stay(){this.mission=null,this.go("flight")}orbitCam={yaw:.3,pitch:.16,dist:46,frame:new Xe,idle:0,shake:0};head={yaw:0,pitch:0};zoom=1;camera(e,t){let n=this.ship,s=this.input.look,r=this.orbitCam,o=this.cam,a=n.around,l=s.x,c=s.y;if(s.x=s.y=0,o.ref=n.ref,this.view==="chase"){s.zoom&&(r.dist=re(r.dist*Math.pow(1.14,s.zoom),19,320)),l||c?(r.yaw-=l*.0052,r.pitch=re(r.pitch+c*.0045,-1.45,1.5),r.idle=0):r.idle+=e,t&&r.idle>5&&!n.landed&&(n.throttle>.02||a.vSurf>15)&&!s.dragging&&(r.yaw=Math.atan2(Math.sin(r.yaw),Math.cos(r.yaw)),r.yaw*=1-kn(.7,e),r.pitch+=(.16-r.pitch)*kn(.7,e));let f=Rn.set(0,0,-1).applyQuaternion(n.quat),p=_s.copy(f).addScaledVector(a.up,-f.dot(a.up)),d=p.lengthSq()>.02&&n.body.kind!=="star"?re(n.landed||n.mode==="hover"?1.2-a.agl/9e4:.75-a.agl/4e4,0,1):0;if(Zs.copy(n.quat),d>0){let y=n.mode==="hover"||n.landed?0:.8;Zs.slerp(Ho(p.normalize().lerp(f,y).normalize(),a.up,vb),d)}r.frame.slerp(Zs,this.snap>0?1:kn(n.mode==="cruise"?5:3.6,e));let m=Math.cos(r.pitch),_=_s.set(Math.sin(r.yaw)*m,Math.sin(r.pitch),Math.cos(r.yaw)*m).multiplyScalar(r.dist).applyQuaternion(r.frame),g=Rn.set(0,1,0).applyQuaternion(r.frame),h=new M().copy(n.pos).addScaledVector(g,r.dist*.07);o.pos.copy(h).add(_);let v=this.world.surface(n.ref),b={h:0,size:0};if(v&&a.agl<3e3&&v.groundAt(n.toBody(o.pos,new M),b)>=0){let y=o.pos.length(),w=n.body.radius+b.h+1.6;y<w&&o.pos.multiplyScalar(w/y)}Ho(h.sub(o.pos).normalize(),g,o.quat),o.fov=this.settings.fov*(n.mode==="cruise"?1+.16*re(Math.log10(Math.max(1,n.cruiseSpeed/1e6))/3.5,0,1):1)}else{this.head.yaw=re(this.head.yaw-l*.0035/this.zoom,-2,2),this.head.pitch=re(this.head.pitch-c*.0035/this.zoom,-.9,1.1),s.zoom&&(this.zoom=re(this.zoom*Math.pow(.86,s.zoom),1,12));let f=this.view==="cockpit"?Rn.set(Nc.x,Nc.y,Nc.z):Rn.set(0,.4,-14.2);o.pos.copy(n.pos).add(f.applyQuaternion(n.quat)),o.quat.copy(n.quat).multiply(Zs.setFromAxisAngle(_s.set(0,1,0),this.head.yaw)).multiply(Zs.setFromAxisAngle(_s.set(1,0,0),this.head.pitch-(this.view==="cockpit"?.17:0))),o.fov=(this.settings.fov+4)/this.zoom}s.zoom=0;let u=n.crashed||!t?0:re(n.dynamic/6e4,0,1)*.5+(n.fx.boost?.25:0)+n.fx.main*.1*(n.mode==="main"?1:.3);if(r.shake+=(u-r.shake)*kn(5,e),r.shake>.005){let f=this.now*40,p=r.shake*(this.view==="chase"?.0016:.003);o.quat.multiply(Zs.set(Math.sin(f*1.7)*p,Math.sin(f*2.3+1)*p,Math.sin(f*1.3+2)*p,1).normalize())}}draw(e,t,n){let s=this.world,r=this.ship,o=innerWidth,a=innerHeight,l=r.around,c=new M().subVectors(r.pos,this.cam.pos);s.resize(o,a);let u=r.mode==="cruise"?Math.tanh(r.cruiseSpeed/299792458*.8)*.93:0;s.beta.copy(r.forward).multiplyScalar(u),s.place(r.sky,this.cam);let f=!!r.crashed,p=this.view!=="chase";this.model.inside=this.view==="cockpit"&&!f,this.model.update(c,r.quat,r.gear,this.now,{main:r.fx.main,lift:r.fx.lift,lamps:!0}),(f||this.view==="nose")&&this.model.hide(f);let d=re(s.energyHere*(.2*(l.density>.02?1:.35))*Math.max(.02,s.sunHere.g),.004,.6);this.model.inside&&(Cm(this),this.model.cockpit.update(this.model.matrix,{pitch:n.pitch,yaw:n.yaw,roll:n.roll,throttle:r.throttle},d));let m=r.gear>.5&&!f&&s.sunHere.g<.35?1.4*(1-s.sunHere.g/.35):0;s.solid.uLampOn.value=m,m&&(s.solid.uLampPos.value.set(0,-1.6,-9).applyQuaternion(r.quat).add(c),s.solid.uLampDir.value.set(0,-.5,-.86).normalize().applyQuaternion(r.quat)),this.built.update(r.sky,r.t,x=>s.surface(x),x=>s.visuals[x].rel,this.now);let _=s.visuals[r.ref];this.rocks.update(r.body,s.surface(r.ref),_.rel,r.sky.rot[r.ref],l.agl),s.post.final.u.uDim.value=this.dim*this.dim*(3-2*this.dim);let g=re((r.skin-900)/1300,0,1.3)*(r.heat>2e4?1:0);s.post.final.u.uHeat.value.w=this.view==="cockpit"?g*.8:0,this.sunSeen=1;let h=Rn.copy(l.surfaceVel).normalize().applyQuaternion(Zs.copy(r.quat).invert()),v=r.groundKnown&&l.agl<40&&r.body.kind==="rock"&&!r.landed,b=r.mode==="cruise"?r.vel:r.mate?_s.copy(r.vel).sub(r.mate.vel):l.surfaceVel,y=s.solid.uGround.value,w=s.solid.uSunLight.value;s.blind=this.loading<1,s.render(r.sky,e,this.now,this.snap>0,c,()=>{this.model.glow.update(this.model.matrix,{time:this.now,dt:t?e:0,main:r.fx.main,lift:r.fx.lift,boost:r.fx.boost,cruise:r.mode==="cruise",pressure:l.pressure,heat:g,flow:h,vel:b,speed:t&&(r.mode==="cruise"||r.mate||l.agl<12e3||l.density>1e-4)?b.length():0,own:!p&&!f,bright:(.25+.75*re(s.sunHere.g,0,1))*(r.mode==="cruise"?.6:.4),blast:this.blast,at:c,ground:v?{up:l.up,below:new M().copy(c).addScaledVector(l.up,-l.agl),height:l.agl,color:new M(y.r*w.r,y.g*w.g,y.b*w.b).multiplyScalar(.32),vacuum:l.density<.001}:null}),this.model.glow.render(s.renderer,s.post.lit,s.camera)}),this.sunSeen=s.sunSeen(c),this.blast>0&&(this.blast=Math.max(0,this.blast-e/2.2)),this.snap>0&&this.snap--;let S=re(l.pressure/40,0,1);this.sound.update({main:t?r.fx.main:0,lift:t?r.fx.lift:0,rcs:t?re(Math.abs(r.fx.rcs.x)+Math.abs(r.fx.rcs.y)+Math.abs(r.fx.rcs.z),0,1):0,wind:t?re(Math.sqrt(r.dynamic/3e4),0,1):0,drive:t&&r.mode==="cruise"?.5+.5*r.throttle:0,pitch:r.mode==="cruise"?re(Math.log10(Math.max(1,r.cruiseSpeed/1e4))/5.5,0,1):0,inside:p,air:S,quiet:f}),Am(this,o,a,t||this.screen==="pause"||this.screen==="map")}get pilotText(){return this.pilot.on?Wp[this.pilot.phase]:""}get date(){return Eh(this.ship.t)}siteTargets(e){return e}};var Zm=(i,e,t)=>i.ship.body.id===zn(e).body&&i.reach(Bn(zn(e)))<t,Jm=i=>Dr(i.ship.pos,i.ship.vel,i.ship.body.gm,new M(0,1,0).applyQuaternion(i.ship.sky.rot[i.ship.ref])),Km=(i,e)=>i.ship.body.id===e,Wo={kind:"station",body:at.earth,name:"Meridian Station"},Ri=[{id:"first",title:"First flight",place:"Taurus-Littrow, Moon",minutes:4,brief:"Learn to fly in the valley where Apollo 17 landed. Take off from the base, cross the valley floor, and set the ship down again.",start:{kind:"site",site:"apollo17",heading:262,sun:22},steps:[{text:"Rise to 40 metres",hint:"Hold the key. The flight computer balances gravity for you.",keys:["up"],done:i=>i.ship.around.agl>40},{text:"Fly forward: reach 40 m/s",hint:"W adds speed up to the limit of your level. Plus and minus change the level.",keys:["faster"],done:i=>!i.ship.landed&&i.ship.around.vSurf>40},{text:"Get 2 km away from the base",hint:"Turn with these keys. Hold Shift to go half as fast again.",keys:["yawLeft","yawRight"],done:i=>i.reach(Bn(zn("apollo17")))>2e3},{text:"Stop, then come down on your wheels",hint:"X stops the ship. Hold C to descend: it slows by itself near the ground.",keys:["cut","down"],done:i=>i.ship.landed&&i.reach(Bn(zn("apollo17")))>1e3},{text:"Fly back and land on the pad",hint:"Fly by hand, or press P and let the autopilot do it.",keys:["autopilot"],target:Bn(zn("apollo17")),done:i=>i.ship.landed&&Zm(i,"apollo17",40)}],end:"You can take off, fly and land. Everything else is a longer version of this."},{id:"orbit",title:"Eight minutes to space",place:"Cape Canaveral, Earth",minutes:6,brief:"Leave from the pad where Apollo 11 left. Climb out of the air, then fly sideways fast enough that you keep falling around the Earth.",start:{kind:"site",site:"ksc",heading:90,sun:18},steps:[{text:"Lift off and climb to 300 m",keys:["up"],done:i=>i.ship.around.agl>300},{text:"Switch to the main engines",hint:"H changes between hovering and main engines. Raise the nose first with the down arrow.",keys:["noseUp","hover"],done:i=>i.ship.mode==="main"&&!i.ship.landed},{text:"Raise the nose to 45\xB0 and climb above 100 km",hint:"Give full throttle with W. More levels with plus give more push.",keys:["faster"],done:i=>i.ship.around.alt>1e5},{text:"Level the nose and burn until the low end of your path is above 120 km",hint:"F once keeps the nose level with the horizon, so that the push goes sideways. Your path is shown below your height.",keys:["hold","faster"],done:i=>{let e=Jm(i);return!e.escaping&&e.rp-i.ship.body.radius>12e4}},{text:"Cut the engines and let the Earth turn below you",keys:["cut"],done:i=>i.ship.throttle===0&&i.ship.mode==="main"}],end:"You are in orbit. With the engines off you will stay here for years."},{id:"dock",title:"Meet the station",place:"Low Earth orbit",minutes:5,brief:"Meridian Station flies 420 km up at 7.7 km/s. You start behind it. Close the gap slowly and stop beside the docking arm.",start:{kind:"station",away:900},steps:[{text:"Move towards the station: get within 300 m",hint:"Use level 1 and short pushes. In space nothing slows you down.",keys:["faster","\u2212"],target:Wo,done:i=>i.reach(Wo)<300},{text:"Stop next to it: within 120 m and slower than 1 m/s",hint:"X cuts the engines and matches the speed of the station.",keys:["cut"],target:Wo,done:i=>i.reach(Wo)<120&&i.closing()<1},{text:"Drift to the green ring: within 40 m, slower than 0.5 m/s",hint:"Small thrusters move you up, down and sideways.",keys:["up","down","slideLeft","slideRight"],target:Wo,done:i=>i.dockGap()<40&&i.closing()<.5}],end:"Contact. The station crew is waiting on the other side of the hatch."},{id:"entry",title:"Coming home",place:"Above the Atlantic, Earth",minutes:6,brief:"You are falling into the air at 6.6 km/s, which is 24,000 km/h. Keep the black belly forward so that the heat shield takes the fire, then land near Algiers.",start:{kind:"air",site:"algiers",alt:88e3,away:41e5,speed:6600,heading:35,climb:-150,mode:"main",sun:30},steps:[{text:"Raise the nose to about 40\xB0 and hold it there",hint:"Watch the skin temperature. If it climbs too far, show more belly.",keys:["noseUp"],done:i=>i.ship.around.alt<75e3||i.ship.skin>1100},{text:"Slow down below 1 km/s without burning up",hint:"This takes about ten minutes. Run time five times faster with this key.",keys:["warpUp"],done:i=>i.ship.around.vSurf<1e3&&i.ship.around.alt<7e4},{text:"Switch to hovering and land anywhere on dry ground",hint:"Press L to let the autopilot land, or fly to Algiers first.",keys:["hover","land"],target:Bn(zn("algiers")),done:i=>i.ship.landed}],end:"Home. The hull is still warm."},{id:"mars",title:"The river that dried",place:"Jezero crater, Mars",minutes:5,brief:"Perseverance drove here to look for old life. Drop from orbit through thin air and land on the pad inside the crater.",start:{kind:"orbit",body:"mars",alt:18e4,lat:14,lon:60,heading:75,sun:24},steps:[{text:"Turn around and brake: bring your low point under 40 km",hint:"Press F until the nose points against your path. Then use the engines.",keys:["hold","faster"],target:Bn(zn("jezero")),done:i=>Jm(i).rp-i.ship.body.radius<4e4||i.ship.around.alt<6e4},{text:"Come below 25 km and switch to hovering",keys:["hover"],target:Bn(zn("jezero")),done:i=>Km(i,"mars")&&i.ship.mode==="hover"&&i.ship.around.alt<25e3},{text:"Land within 2 km of the base",keys:["down","autopilot"],target:Bn(zn("jezero")),done:i=>i.ship.landed&&Zm(i,"jezero",2e3)}],end:"You are parked on the floor of a lake that dried up three and a half billion years ago."},{id:"rings",title:"Above the rings",place:"Saturn",minutes:5,brief:"Light from the Sun needs more than an hour to reach Saturn. Your light drive needs eight minutes. Cross the space between the planets and look down on the rings.",start:{kind:"orbit",body:"earth",alt:9e5,lat:-20,lon:10,heading:60,sun:40},steps:[{text:"Choose Saturn as your target",hint:"Open the map and pick Saturn, or press T until it is chosen.",keys:["map","next"],done:i=>i.target?.body===at.saturn},{text:"Turn towards it and start the light drive",hint:"P does everything for you. By hand: F until the nose holds the target, then J.",keys:["autopilot","cruise"],target:ii("saturn"),done:i=>i.ship.mode==="cruise"},{text:"Go faster than light",hint:"Raise the level with plus and hold W. The drive slows down by itself near worlds.",target:ii("saturn"),done:i=>i.ship.cruiseSpeed>299792458},{text:"Arrive at Saturn",hint:"Even at ten times the speed of light this takes eight minutes. Press this key to run time faster.",keys:["warpUp"],target:ii("saturn"),done:i=>Km(i,"saturn")&&i.ship.mode==="main"&&i.ship.around.alt<4*se[at.saturn].radius}],end:"Billions of pieces of ice, from dust to houses, in a sheet about ten metres thick."},{id:"eclipse",title:"Two minutes of night",place:"Northern Spain, 12 August 2026",minutes:4,brief:"The shadow of the Moon crosses Spain just before sunset. Climb to clear air, turn to the Sun, and wait for the light to go out.",start:{kind:"air",site:"eclipse",alt:9500,away:0,speed:0,heading:284,mode:"hover",time:"2026-08-12T18:27:15Z"},steps:[{text:"Find the Sun, low in the west",hint:"Sit in the nose with this key, twice. Scroll to look closer and drag to look around.",keys:["view"],done:i=>i.elapsed>20},{text:"Wait for the last bead of sunlight to disappear",hint:"Less than a minute now. The shadow comes from behind the Sun at 3 km/s.",done:i=>i.sunSeen<1e-4},{text:"Look: the corona, and planets in the daytime sky",done:i=>i.flags.dark>25}],end:"The next total eclipse over Spain is less than a year away, on 2 August 2027."}];var r0,Wn,Qm,nd=Object.is,$c=0,o0=[],Zc=[],jt=ut,jm=jt.__r,e0=jt.diffed,t0=jt.__c,n0=jt.unmount;function sd(i){var e=r0++;jt.__h&&jt.__h(Wn,e,$c||i),$c=0;var t=Wn.__H||(Wn.__H={__:[],__h:[]});return t.__[e]||(t.__[e]={})}function Ci(i){return $c=1,_b(c0,i)}function _b(i,e,t){var n,s=sd(2);return s.t=i,s.__c||(s.__=[t?t(e):c0(void 0,e),function(r){var o=(s.__N||s.__)[0],a=s.t(o,r);nd(o,a)||(s.__N=[a,s.__[1]],s.__c.setState({}))}],s.__c=Wn,Wn.__f||(Wn.__f=!0,Wn.shouldComponentUpdate=(n=Wn.shouldComponentUpdate,function(r,o,a){var l=this.__H;if(!l)return!0;var c=!1,u=this.props!=r;if(l.__.some(function(p){p.__N&&(c=!0,nd(p.__[0],p.__N[0])||(u=!0))}),n){var f=n.call(this,r,o,a);return c?f||u:f}return!c||u}))),s.__}function Jc(i,e){var t=sd(3);!jt.__s&&l0(t.__H,e)&&(t.__P=!0,t.__=i,t.u=e,Wn.__H.__h.push(t))}function rd(i){return $c=5,yb(function(){return{current:i}},[])}function yb(i,e){var t=sd(7);return l0(t.__H,e)&&(t.__=i(),t.__H=e),t.__}function a0(i){for(var e,t=[],n=function(){try{qo(e)}catch(s){i?jt.__e(s,{__:(e=e.__P)&&e.__v}):(e.__c=function(){throw s},t.push(e))}};e=Zc.shift();)n();Zc=t}function bb(){var i;do for(a0(1);i=o0.shift();){var e=i.__H;if(i.__P&&e)try{e.__h.some(qo),e.__h.some(id),e.__h=[]}catch(t){e.__h=[],jt.__e(t,i.__v)}}while(Zc.length)}jt.__k=a0,jt.__r=function(i){jm&&jm(i);var e=i.__c,t=e.__H;t&&(Wn==e?e.__h=[]:(t.__h.some(qo),t.__h.some(id)),t.__h=[],t.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0})),Wn=e,r0=0},jt.diffed=function(i){e0&&e0(i);var e=i.__c;e&&e.__H&&(e.__H.__h.length&&s0(o0.push(e)),e.__H.__.some(function(t){t.u&&(t.__H=t.u)})),Wn=null},jt.__c=function(i,e){e.some(function(t){try{t.__h.some(qo),t.__h=t.__h.filter(function(n){return!n.__||id(n)})}catch(n){t.__h=[function(){throw n}]}}),t0&&t0(i,e)},jt.unmount=function(i){n0&&n0(i);var e,t,n=i.__c;n&&n.__H&&(n.__H.__.some(function(s){try{if(s.__P&&s.__c){if(t===void 0){for(t=i.__;t&&(!t.__c||!t.__c.__P);)t=t.__;t=t&&t.__c}s.__P=t,s0(Zc.push(s))}else qo(s)}catch(r){e=r}}),n.__H=void 0,e&&jt.__e(e,n.__v))};var i0=typeof requestAnimationFrame=="function";function Sb(i){var e=function(){clearTimeout(t),i0&&cancelAnimationFrame(n),setTimeout(i)},t=setTimeout(e,35),n=i0&&requestAnimationFrame(e)}function s0(i){i!=1&&Qm==jt.requestAnimationFrame||((Qm=jt.requestAnimationFrame)||Sb)(bb)}function qo(i){var e=i.__c;typeof e=="function"&&(i.__c=void 0,e())}function id(i){i.__c=i.__()}function l0(i,e){return!i||i.length!=e.length||e.some(function(t,n){return!nd(t,i[n])})}function c0(i,e){return typeof e=="function"?e(i):e}var Mb=Symbol.for("pv"),wb=0;function L(i,e,t,n,s,r){e||(e={});var o,a,l=e;if("ref"in l&&typeof i!="function")for(a in l={},e)a=="ref"?o=e[a]:l[a]=e[a];var c={type:i,props:l,key:t,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:Mb,__v:--wb,__i:-1,__u:0};return(s||r)&&(c.__source=s,c.__self=r),ut.vnode&&ut.vnode(c),c}function Xo(i,e=0){let[,t]=Ci(0);Jc(()=>{let n=()=>t(o=>o+1),s=i.subscribe(n),r=e?setInterval(n,1e3/e):0;return()=>{s(),clearInterval(r)}},[i,e])}var Js=({a:i})=>L("kbd",{children:i.length===1||i==="Esc"?i:Go(i)}),Tb=(i,e)=>i==="main"?`${e} m/s\xB2`:Ys(e),u0=new M;function h0({g:i}){Xo(i,10);let e=i.ship,t=e.around,n=i.mission,s=i.target;if(i.loading<1)return L("div",{class:"loading",children:[L("p",{children:i.mission?i.mission.title:"Preparing your flight"}),L("div",{class:"bar",children:L("i",{style:{width:`${i.loading*100}%`}})}),L("small",{children:i.mission?i.mission.place:"Building the ground from survey data"})]});if(e.crashed||!i.hudOn)return null;let r=e.mode==="main"&&t.alt>(e.body.air?e.body.air.top:3e4),o=e.mode==="cruise",a=o?e.cruiseSpeed:e.mate?i.closing():r?e.vel.length():t.vSurf,l=o?a>299792458?"faster than light":"light drive":e.mate?"relative to the station":r?`around ${e.body.name}`:"over the ground",c=r&&e.body.kind!=="star"?Dr(e.pos,e.vel,e.body.gm,u0.set(0,1,0).applyQuaternion(e.sky.rot[e.ref])):null,u=e.groundKnown&&t.agl<2e4?Math.max(0,t.agl-3.03):t.alt,f=i.messages.filter(S=>i.now-S.at<5.5),[p,d]=Bp(e.toBody(e.pos,u0)),m=yi[e.mode].length,_=e.level[e.mode],g=re(e.throttle,0,1),h=n?.steps[i.step],v=s?i.reach(s)-(s.kind==="body"?se[s.body].radius:0):0,b=s&&a>1?v/a:1/0,y=i.view==="cockpit",w=Math.asin(re(e.forward.dot(t.up),-1,1))/Fe;return L("div",{class:`hud${y?" inside":""}`,children:[L("section",{class:"where",children:n&&h?L(ln,{children:[L("h2",{children:n.title}),L("p",{class:"goal",children:h.text}),h.hint&&L("p",{class:"hint",children:h.hint}),h.keys&&L("p",{class:"keys",children:h.keys.map(S=>L(Js,{a:S}))}),L("div",{class:"steps",children:n.steps.map((S,x)=>L("i",{class:x<i.step?"done":x===i.step?"now":""}))})]}):L(ln,{children:[L("h2",{children:e.body.name}),L("p",{class:"hint",children:e.body.kind!=="star"&&t.alt<e.body.radius*3?Mm(p,d):"Open space"}),L("p",{class:"hint",children:Cp(e.t)})]})}),s&&L("section",{class:"target",children:[L("h2",{children:s.name}),L("p",{children:[on(Math.max(0,v)),Number.isFinite(b)&&b<3e7&&!e.landed?L("span",{children:[" \xB7 ",kc(b)]}):null]}),L("button",{class:"small",onClick:()=>i.act("autopilot"),children:[i.pilot.on?"Take control":"Fly there"," ",L(Js,{a:"autopilot"})]})]}),L("div",{class:"says","aria-live":"polite",children:f.map(S=>L("p",{class:S.kind,children:S.text},S.at+S.text))}),!y&&L("section",{class:"speed",children:[L("b",{children:Ys(a)}),L("small",{children:l}),L("div",{class:"gauge",title:"Throttle",children:L("i",{class:e.fx.boost?"boost":"",style:{width:`${(e.fx.boost?1:g)*100}%`}})}),L("small",{children:[e.fx.boost?"Boost 150%":`Throttle ${Math.round(g*100)}%`,!o&&!e.landed&&t.alt<4e5&&e.body.kind!=="star"?`, nose ${Math.abs(Math.round(w))}\xB0 ${w<-.5?"down":"up"}`:""]})]}),!y&&L("section",{class:"height",children:[L("b",{children:on(u)}),L("small",{children:e.landed?"on the ground":e.groundKnown&&t.agl<2e4?"above the ground":e.body.kind==="star"?"from the Sun":"above "+e.body.name}),!o&&!e.landed&&L("small",{class:t.climb<-25&&t.agl<2500?"bad":"",children:[t.climb>=0?"Climbing":"Falling"," ",Ys(Math.abs(t.climb))]}),c&&L("small",{children:c.escaping?"Leaving for good":`Path: ${c.rp<e.body.radius?"meets the ground":on(c.rp-e.body.radius)} to ${on(c.ra-e.body.radius)}`}),(e.skin>700||e.heat>5e4)&&L("small",{class:e.skin>1700?"bad":"warn",children:["Hull ",Math.round(e.skin-273)," \xB0C"]}),e.gForce>3&&L("small",{class:e.gForce>7?"bad":"warn",children:[e.gForce.toFixed(1)," g"]}),e.hullHealth<99.5&&L("small",{class:e.hullHealth<40?"bad":"warn",children:["Hull ",Math.round(e.hullHealth),"%"]})]}),L("section",{class:"modes",children:[L("div",{class:"level",children:[L("button",{onClick:()=>i.act("levelDown"),"aria-label":"Lower level",children:"\u2212"}),L("span",{children:["Level ",L("b",{children:_})," of ",m,L("small",{children:["up to ",Tb(e.mode,yi[e.mode][_-1])]})]}),L("button",{onClick:()=>i.act("levelUp"),"aria-label":"Higher level",children:"+"})]}),L("div",{class:"pick",children:["hover","main","cruise"].map(S=>L("button",{class:e.mode===S?"on":"",onClick:()=>{e.mode!==S&&i.act(S==="cruise"||S==="main"&&e.mode==="cruise"?"cruise":"hover")},children:[Bc[S],S!=="main"&&L(Js,{a:S})]}))}),L("p",{children:[i.pilot.on?`Autopilot: ${i.pilotText.toLowerCase()}`:e.hold!=="steady"&&e.mode==="main"?`Nose ${Bo[e.hold].toLowerCase()}`:"",o&&e.limitedBy?`slowed down near ${e.limitedBy}`:"",e.gearDown?"wheels down":""].filter(Boolean).join(" \xB7 ")})]}),i.warp>0&&L("div",{class:"warp",children:[L("button",{onClick:()=>i.act("warpDown"),children:"\u2212"}),L("span",{children:["Time \xD7 ",Zi[i.warp].toLocaleString("en")]}),L("button",{onClick:()=>i.act("warpUp"),children:"+"})]}),L("nav",{class:"corner",children:[L(od,{onClick:()=>i.act("map"),k:"map",children:"Map"}),L(od,{onClick:()=>i.act("view"),k:"view",children:"View"}),L(od,{onClick:()=>i.act("menu"),k:"Esc",children:"Menu"})]}),L(Ab,{g:i})]})}var od=({onClick:i,k:e,children:t})=>L("button",{class:"small",onClick:i,children:[t," ",L(Js,{a:e})]});function Ab({g:i}){if(!matchMedia("(pointer: coarse)").matches)return null;let e=i.input.touch,t=(s,r)=>({onPointerDown:o=>{o.currentTarget.setPointerCapture(o.pointerId),i.sound.start(),s()},onPointerUp:r,onPointerCancel:r}),n=s=>{let r=s.currentTarget.getBoundingClientRect();e.yaw=re((s.clientX-r.left)/r.width*2-1,-1,1),e.pitch=re((s.clientY-r.top)/r.height*2-1,-1,1)};return L("div",{class:"touch",children:[L("div",{class:"stick",onPointerDown:s=>{s.currentTarget.setPointerCapture(s.pointerId),n(s)},onPointerMove:s=>{(s.pressure>0||s.buttons)&&n(s)},onPointerUp:()=>{e.yaw=e.pitch=0},onPointerCancel:()=>{e.yaw=e.pitch=0},children:L("i",{})}),L("div",{class:"pads",children:[L("button",{...t(()=>{e.up=1},()=>{e.up=0}),children:"Up"}),L("button",{...t(()=>{e.faster=1},()=>{e.faster=0}),children:"Faster"}),L("button",{...t(()=>{e.up=-1},()=>{e.up=0}),children:"Down"}),L("button",{...t(()=>{e.faster=-1},()=>{e.faster=0}),children:"Slower"}),L("button",{onClick:()=>i.act("cut"),children:"Stop"}),L("button",{onClick:()=>i.act("land"),children:"Land"})]})]})}var d0=i=>`#${i.toString(16).padStart(6,"0")}`,Kc=i=>se.filter(e=>e.parent===i),Qc=new M;function f0({g:i}){Xo(i,4);let e=i.ship.body.parent&&i.ship.body.parent!=="sun"?i.ship.body.parent:i.ship.body.id,[t,n]=Ci("sun"),[s,r]=Ci(i.target??ii(e==="sun"?"earth":e)),o=rd(null),a=rd([]),l=se[s.body],c=ms.filter(m=>m.body===l.id&&m.id!=="eclipse");Jc(()=>{let m=0,_=()=>{m=requestAnimationFrame(_);let g=o.current;if(!g)return;let h=Math.min(devicePixelRatio||1,2),v=g.clientWidth,b=g.clientHeight;(g.width!==Math.round(v*h)||g.height!==Math.round(b*h))&&(g.width=Math.round(v*h),g.height=Math.round(b*h));let y=g.getContext("2d"),w=i.ship.sky,S=at[t],x=Kc(t),T=Math.min(v,b)/2-34;y.setTransform(h,0,0,h,0,0),y.clearRect(0,0,v,b),y.translate(v/2,b/2);let I=Math.max(...x.map(W=>Qc.subVectors(w.pos[at[W.id]],w.pos[S]).length()),se[S].radius*8),R=t==="sun"?.4:.6,P=W=>T*Math.pow(W/I,R);a.current=[];let U=(W,B,X,Y)=>{let ee=se[W];a.current.push({x:B+v/2,y:X+b/2,r:Y,i:W}),y.fillStyle=d0(ee.color),y.beginPath(),y.arc(B,X,Y,0,7),y.fill(),s.body===W&&(y.strokeStyle="#ff7a3c",y.lineWidth=2,y.beginPath(),y.arc(B,X,Y+5,0,7),y.stroke()),y.fillStyle=s.body===W?"#ff9a68":"rgba(236,234,228,.85)",y.font="12px B612, sans-serif",y.textAlign="center",y.fillText(ee.name,B,X+Y+17)};y.lineWidth=1;for(let W of x){let B=at[W.id],X=Qc.subVectors(w.pos[B],w.pos[S]);y.strokeStyle="rgba(236,234,228,.14)",y.beginPath(),y.arc(0,0,P(X.length()),0,7),y.stroke()}U(S,0,0,t==="sun"?9:Math.max(11,Math.min(30,P(se[S].radius))));for(let W of x){let B=at[W.id],X=Qc.subVectors(w.pos[B],w.pos[S]),Y=X.length(),ee=Math.hypot(X.x,X.z)||1,fe=P(Y);U(B,X.x/ee*fe,X.z/ee*fe,3+Math.min(6,Math.log10(W.radius/2e5)*2.6+1))}let D=Qc.copy(i.ship.pos).add(w.pos[i.ship.ref]).sub(w.pos[S]),k=D.length(),G=Math.hypot(D.x,D.z)||1;if(k<I*1.5){let W=P(k),B=D.x/G*W,X=D.z/G*W;y.fillStyle="#9dffc4",y.beginPath(),y.moveTo(B,X-9),y.lineTo(B+6,X+5),y.lineTo(B,X+2),y.lineTo(B-6,X+5),y.fill(),y.font="700 12px B612, sans-serif",y.fillText("You",B,X-16)}};return _(),()=>cancelAnimationFrame(m)},[t,s]);let u=Kc("sun"),f=m=>{let _=se[m];r(ii(_.id)),_.parent==="sun"&&Kc(_.id).length&&s.body===m&&n(_.id)},p=({id:m,sub:_})=>L("button",{class:`row${s.body===at[m]?" on":""}${_?" sub":""}`,onClick:()=>{r(ii(m)),n(_?se[at[m]].parent:"sun")},children:[L("i",{style:{background:d0(se[at[m]].color)}}),se[at[m]].name,L("small",{children:on(i.reach(ii(m))-se[at[m]].radius)})]}),d=l.parent==="sun"?l.id:l.parent;return L("div",{class:"sheet map",children:[L("div",{class:"worlds",children:[L("h1",{children:"Map"}),L(p,{id:"sun"}),u.map(m=>L(ln,{children:[L(p,{id:m.id}),d===m.id&&Kc(m.id).map(_=>L(p,{id:_.id,sub:!0}))]}))]}),L("div",{class:"chart",children:[L("canvas",{ref:o,onClick:m=>{let _=m.currentTarget.getBoundingClientRect(),g=m.clientX-_.left,h=m.clientY-_.top,v=a.current.map(b=>({q:b,d:Math.hypot(b.x-g,b.y-h)-b.r})).sort((b,y)=>b.d-y.d)[0];v&&v.d<24&&f(v.q.i)}}),t!=="sun"&&L("button",{class:"small back",onClick:()=>n("sun"),children:"Whole Solar System"})]}),L("div",{class:"about",children:[L("h2",{children:s.name}),L("p",{children:s.kind==="site"?s.site.note:l.blurb}),L("dl",{children:[L("dt",{children:"Distance"}),L("dd",{children:on(Math.max(0,i.reach(s)-(s.kind==="body"?l.radius:0)))}),L("dt",{children:"Size across"}),L("dd",{children:on(l.radius*2)}),L("dt",{children:"Gravity"}),L("dd",{children:[(l.gm/l.radius**2/9.80665).toFixed(2)," g"]})]}),L("div",{class:"go",children:[L("button",{class:"main",onClick:()=>{i.go("flight"),i.flyTo(s)},children:"Fly there"}),L("button",{onClick:()=>{i.setTarget(s),i.go("flight")},children:"Set as target"})]}),(c.length>0||s.body===gn)&&L(ln,{children:[L("h3",{children:"Places"}),L("div",{class:"places",children:[s.body===gn&&L("button",{class:`row${s.kind==="station"?" on":""}`,onClick:()=>r({kind:"station",body:gn,name:"Meridian Station"}),children:"Meridian Station"}),c.map(m=>L("button",{class:`row${s.name===m.name?" on":""}`,onClick:()=>r(Bn(m)),children:m.name}))]})]}),L("button",{class:"close",onClick:()=>i.go("flight"),children:"Back to the ship"})]})]})}function m0({g:i}){switch(Xo(i),i.screen){case"title":return L(Eb,{g:i});case"missions":return L(Rb,{g:i});case"free":return L(Pb,{g:i});case"settings":return L(Db,{g:i});case"controls":return L(Lb,{g:i});case"credits":return L(Nb,{g:i});case"map":return L(f0,{g:i});case"pause":return L(Ub,{g:i});case"lost":return L(p0,{g:i,title:"The ship is lost",text:i.ship.crashed??"",children:[L("button",{class:"main",autofocus:!0,onClick:()=>i.restart(),children:"Try again"}),L("button",{onClick:()=>i.toTitle(),children:"Main menu"})]});case"won":{let e=Ri.findIndex(n=>n.id===i.mission?.id),t=Ri[e+1];return L(p0,{g:i,title:"Mission complete",text:i.mission?.end??"",children:[t&&L("button",{class:"main",autofocus:!0,onClick:()=>i.begin(t.start,t),children:["Next: ",t.title]}),L("button",{onClick:()=>i.stay(),children:"Keep flying here"}),L("button",{onClick:()=>i.toTitle(),children:"Main menu"})]})}default:return L(h0,{g:i})}}function Eb({g:i}){let e=Xc(),t=Ri.find(s=>!e[s.id])??Ri[0],n=!e.first;return L("div",{class:"title",children:[L("header",{children:[L("h1",{children:"Spaceship Simulator"}),L("p",{children:"The real Solar System, at its real size."})]}),L("nav",{children:[L("button",{class:"main",onClick:()=>{i.sound.start(),i.begin(t.start,t)},children:n?"Start flying":`Next mission: ${t.title}`}),L("button",{onClick:()=>i.go("missions"),children:"Missions"}),L("button",{onClick:()=>i.go("free"),children:"Free flight"}),L("button",{onClick:()=>i.go("controls"),children:"Controls"}),L("button",{onClick:()=>i.go("settings"),children:"Settings"}),L("button",{onClick:()=>i.go("credits"),children:"Credits"})]}),L("small",{class:"version",children:["Version ","2.0.0"]})]})}var Yo=({g:i,title:e,children:t,wide:n})=>L("div",{class:"sheet",children:L("div",{class:`page${n?" wide":""}`,children:[L("button",{class:"close",onClick:()=>i.act("menu"),children:["Back ",L(Js,{a:"Esc"})]}),L("h1",{children:e}),t]})});function Rb({g:i}){let e=Xc(),[t,n]=Ci(Math.max(0,Ri.findIndex(r=>!e[r.id]))),s=Ri[t];return L(Yo,{g:i,title:"Missions",wide:!0,children:L("div",{class:"split",children:[L("ol",{class:"list",children:Ri.map((r,o)=>L("li",{children:L("button",{class:`row${o===t?" on":""}`,onClick:()=>n(o),onDblClick:()=>i.begin(r.start,r),children:[L("span",{children:[r.title,L("small",{children:r.place})]}),e[r.id]&&L("em",{children:"Done"})]})}))}),L("div",{class:"detail",children:[L("h2",{children:s.title}),L("p",{children:s.brief}),L("ul",{children:s.steps.map(r=>L("li",{children:r.text}))}),L("p",{class:"hint",children:["About ",s.minutes," minutes"]}),L("button",{class:"main",onClick:()=>i.begin(s.start,s),children:"Start mission"})]})]})})}var Cb={morning:20,noon:88,sunset:1.2,night:-30};function Pb({g:i}){let[e,t]=Ci("site:apollo17"),[n,s]=Ci("morning"),[r,o]=e.split(":"),a=ms.find(u=>u.id===o),l=se.find(u=>u.id===(a?.body??o)),c=()=>{let u=n==="now"?{}:{sun:Cb[n]};return r==="station"?{kind:"station",away:700}:r==="site"?{kind:"site",site:o,heading:90,...u}:{kind:"orbit",body:o,alt:l.kind==="star"?l.radius*6:l.kind==="gas"?l.radius*.9:l.air?Math.max(l.air.top*1.6,l.radius*.07):Math.max(8e3,l.radius*.06),lat:12,lon:0,heading:80,...l.kind==="star"?{}:u}};return L(Yo,{g:i,title:"Free flight",wide:!0,children:L("div",{class:"split",children:[L("div",{class:"list tall",children:[L("h3",{children:"On the ground"}),ms.map(u=>L("button",{class:`row${e===`site:${u.id}`?" on":""}`,onClick:()=>t(`site:${u.id}`),children:L("span",{children:[u.name,L("small",{children:se.find(f=>f.id===u.body).name})]})})),L("h3",{children:"In orbit"}),L("button",{class:`row${r==="station"?" on":""}`,onClick:()=>t("station:earth"),children:L("span",{children:["Meridian Station",L("small",{children:"Earth"})]})}),se.map(u=>L("button",{class:`row${e===`orbit:${u.id}`?" on":""}`,onClick:()=>t(`orbit:${u.id}`),children:L("span",{children:u.name})}))]}),L("div",{class:"detail",children:[L("h2",{children:r==="station"?"Meridian Station":a?.name??l.name}),L("p",{children:r==="station"?"A station 420 km above the Earth, circling it every 93 minutes.":a?.note??l.blurb}),r!=="station"&&l.kind!=="star"&&L("fieldset",{children:[L("legend",{children:"Light"}),["now","morning","noon","sunset","night"].map(u=>L("label",{children:[L("input",{type:"radio",name:"light",checked:n===u,onChange:()=>s(u)}),u==="now"?"Right now":u[0].toUpperCase()+u.slice(1)]}))]}),L("button",{class:"main",onClick:()=>i.begin(c(),null),children:"Start flight"})]})]})})}var Ib=[["Speed",[[["faster","slower"],"More or less throttle, inside your level"],[["+","\u2212"],"Next or previous level: this changes your top speed"],[["boost"],"Hold for 150% of the level. It never runs out"],[["cut"],"Cut the engines and stop"]]],["Steering",[[["yawLeft","yawRight"],"Turn left and right"],[["noseDown","noseUp"],"Nose down and up"],[["rollLeft","rollRight"],"Roll"],[["up","down"],"Rise and descend"],[["slideLeft","slideRight"],"Slide left and right"]]],["Flying",[[["hover"],"Hover, or main engines"],[["cruise"],"Light drive on or off, up to ten times the speed of light"],[["hold"],"Hold the nose along your path, against it, or at the target"],[["land"],"Land here by autopilot"],[["autopilot"],"Fly to the target by autopilot"],[["gear"],"Wheels"]]],["Looking around",[[["view"],"Outside, cockpit, nose"],[["map"],"Map and targets"],[["next"],"Next target"],[["warpDown","warpUp"],"Slower or faster time"],[["Esc"],"Menu"]]]];function Lb({g:i}){return L(Yo,{g:i,title:"Controls",wide:!0,children:[L("p",{class:"lead",children:"Drag to look around. Scroll to move the camera, or to look closer from inside. A game controller works too."}),L("div",{class:"columns",children:Ib.map(([e,t])=>L("section",{children:[L("h3",{children:e}),L("dl",{class:"controls",children:t.map(([n,s])=>L(ln,{children:[L("dt",{children:n.map(r=>L(Js,{a:r}))}),L("dd",{children:s})]}))})]}))})]})}function Db({g:i}){let e=i.settings,[t,n]=Ci(!1),s=(o,a,l=!1)=>{e[o]=a,i.applySettings(),l&&n(!0)},r=({k:o,children:a,note:l,again:c})=>L("label",{class:"check",children:[L("input",{type:"checkbox",checked:e[o],onChange:u=>s(o,u.currentTarget.checked,c)}),L("span",{children:[a,l&&L("small",{children:l})]})]});return L(Yo,{g:i,title:"Settings",children:[L("label",{class:"field",children:["Picture quality",L("select",{value:e.quality,onChange:o=>s("quality",o.currentTarget.value,!0),children:[L("option",{value:"auto",children:"Automatic"}),L("option",{value:"low",children:"Low, for old computers"}),L("option",{value:"medium",children:"Medium"}),L("option",{value:"high",children:"High"}),L("option",{value:"ultra",children:"Ultra, for strong graphics cards"})]})]}),L("label",{class:"field",children:["Sound volume",L("input",{type:"range",min:"0",max:"1",step:"0.05",value:e.volume,onInput:o=>s("volume",+o.currentTarget.value)})]}),L("label",{class:"field",children:["Field of view: ",e.fov,"\xB0",L("input",{type:"range",min:"40",max:"85",step:"1",value:e.fov,onInput:o=>s("fov",+o.currentTarget.value)})]}),L(r,{k:"music",children:"Music"}),L(r,{k:"onlineEarth",again:!0,note:"Loads photos of the ground near you from Esri and heights from Amazon, over the internet.",children:"Satellite photos of Earth"}),L(r,{k:"tough",note:"Hard landings and too much heat can destroy the ship.",children:"Realistic damage"}),L(r,{k:"invertPitch",children:"Swap nose up and nose down"}),L(r,{k:"labels",children:"Names of planets and moons"}),L(r,{k:"constellations",children:"Constellations and star names"}),t&&L("p",{class:"notice",children:["Quality and photo changes start after a restart. ",L("button",{class:"small",onClick:()=>location.reload(),children:"Restart now"})]})]})}function Nb({g:i}){return L(Yo,{g:i,title:"Credits",children:[L("p",{class:"lead",children:"The maps are real measurements. The ship, the station, the bases and the light drive are invented."}),L("dl",{class:"credits",children:[["Moon","Colour from the LROC Wide Angle Camera (NASA, GSFC, Arizona State University). Heights from the LOLA laser on the same spacecraft, with LROC stereo terrain at landing sites."],["Mars","Viking colour mosaic and MOLA heights (NASA, JPL, USGS), with CTX and HiRISE terrain at landing sites."],["Earth","Blue Marble and Black Marble (NASA Earth Observatory). Heights from Terrain Tiles on AWS. Photos near the ground: Esri World Imagery, Maxar, Earthstar Geographics and the GIS user community."],["Other worlds","Mercury (MESSENGER), Venus (Magellan), the moons of Jupiter and Saturn (Voyager, Galileo, Cassini), Pluto and Charon (New Horizons), Ceres and Vesta (Dawn), Phobos (Viking): NASA, JPL, ESA and USGS Astrogeology."],["Jupiter, Saturn, Venus clouds, Earth clouds","Solar System Scope, CC BY 4.0."],["Sky","Stars from the d3-celestial catalogue (Olaf Frohn, BSD). Milky Way from NASA Deep Star Maps 2020."],["Positions","Orbits from JPL, the Moon after Jean Meeus, spin from the IAU."],["Letters","B612, the typeface made for Airbus cockpits (SIL Open Font License)."]].map(([t,n])=>L(ln,{children:[L("dt",{children:t}),L("dd",{children:n})]}))}),L("p",{class:"hint",children:"Written by Claude Opus 5.6."})]})}function Ub({g:i}){return L("div",{class:"title pause",children:[L("header",{children:[L("h1",{children:"Paused"}),L("p",{children:i.mission?i.mission.title:i.ship.body.name})]}),L("nav",{children:[L("button",{class:"main",autofocus:!0,onClick:()=>i.go("flight"),children:"Continue"}),L("button",{onClick:()=>i.go("map"),children:"Map"}),L("button",{onClick:()=>i.go("controls"),children:"Controls"}),L("button",{onClick:()=>i.go("settings"),children:"Settings"}),L("button",{onClick:()=>i.restart(),children:"Start again"}),L("button",{onClick:()=>i.toTitle(),children:"Main menu"})]})]})}var p0=({title:i,text:e,children:t})=>L("div",{class:"title pause",children:[L("header",{children:[L("h1",{children:i}),L("p",{children:e})]}),L("nav",{children:t})]});var v0=document.getElementById("ui"),g0=(i,e)=>au(L("div",{class:"title pause",children:L("header",{children:[L("h1",{children:i}),L("p",{children:e})]})}),v0);try{let i=new Yc(document.getElementById("view"),document.getElementById("marks")),e=!1;au(L(m0,{g:i}),v0);let t=n=>{requestAnimationFrame(t),e||i.frame(n)};requestAnimationFrame(t),document.addEventListener("visibilitychange",()=>{e=document.hidden,i.sound.suspend(e),e&&i.screen==="flight"&&i.loading>=1&&!i.pilot.on&&i.go("pause")}),document.getElementById("view").addEventListener("webglcontextlost",()=>g0("The graphics card stopped","Reload the page to continue. If this happens often, choose a lower picture quality in the settings.")),Object.assign(window,{game:i,missions:Ri})}catch(i){console.error(i),g0("This browser cannot show the game","It needs WebGL 2. Update your browser, or turn on hardware acceleration in its settings.")}})();
