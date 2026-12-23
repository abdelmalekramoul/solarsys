"use strict";(()=>{var mt,Kd,ag,as,Tu,Ma,Jd,xa,Qd,Eu,Au,lg,Qr=Symbol.for("pv"),wa={},Ta=[],cg=/^m(i|n|o|s|text|space)$/,jd=Array.isArray,ef=Ta.slice,Ls=Object.assign;function Is(i){i&&i.parentNode&&i.remove()}function _a(i,e,t,n,s){var r={type:i,props:e,key:t,ref:n,__k:null,__:null,__b:0,__e:null,__c:null,constructor:Qr,__v:s||++Kd,__i:-1,__u:0};return!s&&mt.vnode&&mt.vnode(r),r}function Xt(i){return i.children}function ba(i,e){this.props=i,this.context=e,this.__g=0}function Ds(i,e){if(e!=null){for(var t;e<i.__k.length;e++)if((t=i.__k[e])&&t.__e)return t.__e;if(typeof i.type!="function"||i.props.__P)return null}return i.__&&Ds(i.__,i.__i+1)}function Yd(i){(8&i.__g||(i.__g|=8,as.push(i),Ma++))&&Tu==mt.debounceRendering||((Tu=mt.debounceRendering)||queueMicrotask)(tf)}function tf(){try{for(var i,e,t,n,s,r,o,a=1;as.length;)if(mt.__k&&mt.__k(),as.length>a&&as.sort(Jd),i=as.shift(),a=as.length,i&&8&i.__g&&(s=i.__P)&&(n=(e=i.__v).__e,r=[],o=[],(t=Ls({constructor:Qr},e)).__v=e.__v+1,mt.vnode&&mt.vnode(t),Ru(s,t,e,i.__n,s.namespaceURI,32&e.__u?[n]:null,r,n||Ds(e),32&e.__u,o),t.__v=e.__v,t.__.__k[t.__i]=t,of(r,t,o),e.__=e.__e=null,t.__e!=n))for(;(t=t.__)&&t.__c&&!t.props.__P;)t.__e=null,t.__k.some(function(l){return l&&(t.__e=l.__e)})}finally{(Ma=as.length)&&(Tu||queueMicrotask)(tf)}}function nf(i,e,t,n,s,r,o,a,l,c,u){var d,p,h,g,x,m,f,v=n.__k||Ta;for(jd(e)||(e=[e]),l=ug(t,e,v,l,m=e.length),d=0;d<m;d++)(h=t.__k[d])!=null&&(p=~h.__i&&v[h.__i]||wa,h.__i=d,f=Ru(i,h,p,s,r,o,a,l,c,u),g=h.__e,(p.ref!=h.ref||8&p.__u)&&(p.ref&&Cu(p.ref,null,h,p),h.ref&&u.push(h.ref,h.__c||g,h)),x=x||g,!(4&h.__u)||h.__v&&l&&l==p.__e&&typeof h.type=="function"?typeof h.type=="function"&&f!==void 0?l=f:g&&(l=g.nextSibling):l=sf(h,l,i,!p.__v),p.__&&(p.__=p.__e=null),h.__u&=-21);return t.__e=x,l}function ug(i,e,t,n,s){var r,o,a,l,c,u,d,p,h,g=t.length,x=g,m=0,f=0,v=i.__k=Array(s);for(r=0;r<s;r++)(o=e[r])!=null&&typeof o!="boolean"&&typeof o!="function"?(typeof o!="object"||o.constructor===String?o=v[r]=_a(null,o):jd(o)?o=v[r]=_a(Xt,{children:o}):o.constructor===Qr&&o.__b?o=v[r]=_a(o.type,o.props,o.key,o.ref,o.__v):v[r]=o,l=r+m,o.__=i,o.__b=i.__b+1,a=null,~(c=o.__i=hg(o,t,l,x))&&(x--,(a=t[c])&&(a.__u|=2)),a&&a.__v?(o.__u|=16,c==l-1?m--:c==l+1?m++:c!=l&&(c>l?m--:m++,f=1)):(~c||(s>g?m--:s<g&&m++),typeof o.type!="function"&&(o.__u|=4))):v[r]=null;if(f){for(u=[],d=[],r=0;r<s;r++)if((o=v[r])&&16&o.__u){for(m=0,p=u.length;m<p;)u[h=m+p>>1]<o.__i?m=h+1:p=h;u[m]=o.__i,d[r]=m+1}for(m=u.length;r--;)d[r]&&(d[r]==m?m--:v[r].__u|=4)}if(x)for(r=0;r<g;r++)!(a=t[r])||2&a.__u||(a.__e==n&&(n=Ds(a)),Pu(a,a));return n}function sf(i,e,t,n){var s,r,o,a,l;if(typeof i.type=="function"){if(i.props.__P)return e;if(s=i.__k)for(r=0;r<s.length;r++)(o=s[r])&&(o.__=i,e=sf(o,e,t,!1));return e}for(e&&!e.parentNode&&(e=Ds(i))&&!e.parentNode&&(e=null),a=i.__e,l=e;l&&l.nodeType==8;)l=l.nextSibling;for(a!=l&&(!n&&t.moveBefore&&a.parentNode?t.moveBefore(a,e):t.insertBefore(a,e||null)),e=a;(e=e&&e.nextSibling)&&e.nodeType==8&&!e.data.startsWith("$s"););return e}function hg(i,e,t,n){var s,r=i.key,o=i.type,a=e[t],l=a&&!(2&a.__u);if(a===null&&r==null||l&&r==a.key&&o==a.type)return t;if(n>(l?1:0)){for(s=t-1;s>=0;s--)if((a=e[s])&&!(2&a.__u)&&r==a.key&&o==a.type)return s;for(s=t+1;s<e.length;s++)if((a=e[s])&&!(2&a.__u)&&r==a.key&&o==a.type)return s}return-1}function Zd(i,e,t){t==null&&(t=""),e[0]=="-"?i.setProperty(e,t):i[e]=t}function ya(i,e,t,n,s){var r,o;if(e=="style")if(typeof t=="string")i.style.cssText=t;else{if(typeof n=="string"&&(i.style.cssText=n=""),n)for(e in n)t&&e in t||Zd(i.style,e);if(t)for(e in t)n&&t[e]===n[e]||Zd(i.style,e,t[e])}else if(e[0]=="o"&&e[1]=="n")typeof t!="function"&&(t=null),(i.__e||(i.__e={}))[e]=t,t&&typeof n=="function"||(o=Au[e]||(Au[e]=dg(e)),(i.__a||(i.__a={}))[e]=Eu,r=e!=(e=e.replace(Qd,"$1")),(e=e.slice(2))[0]<"a"&&(e=e.toLowerCase()),t?i.addEventListener(e,o,r):i.removeEventListener(e,o,r));else{if(s=="http://www.w3.org/2000/svg")e=e.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(e!="width"&&e!="height"&&e!="href"&&e!="list"&&e!="form"&&e!="tabIndex"&&e!="download"&&e!="rowSpan"&&e!="colSpan"&&e!="role"&&e!="popover"&&e in i)try{return void(i[e]=t??"")}catch{}if(typeof t=="function")return;t==null||t===!1&&e[4]!="-"?i.removeAttribute(e):i.setAttribute(e,e=="popover"&&t==1?"":t)}}function dg(i){return function(e){var t=this.__e;if(t){if(t=t[i],e[xa]==null)e[xa]=Eu++;else if(e[xa]<this.__a[i])return;return t(mt.event?mt.event(e):e)}}}function Ru(i,e,t,n,s,r,o,a,l,c){var u,d,p,h,g,x,m,f,v,S,b,T,_,y,w,L,P,F,D=e.type;if(e.constructor!==Qr)return null;128&t.__u&&(l=32&t.__u,u=t.__c.__z)&&(e.__u|=l,d=r=[],u.nodeType==8?a=Sa(u,r):r.push(u),a=r[0]||a),(u=mt.__b)&&u(e);e:if(typeof D=="function"){p=o.length;try{if(f=e.props,v=(u=D.prototype)&&u.render,S=(u=D.contextType)&&n[u.__c],b=u?S?S.props.value:u.__:n,(h=t.__c)?(e.__c=h,2&h.__g&&(h.__g|=1)):(v?e.__c=h=new D(f,b):(e.__c=h=new ba(f,b),h.constructor=D,h.render=pg),S&&S.sub(h),h.state||(h.state={}),h.__n=n,h.__g|=8,h.__h=[],h.__k=[]),v&&(h.__s||(h.__s=h.state),D.getDerivedStateFromProps&&(h.__s==h.state&&(h.__s=Ls({},h.__s)),Ls(h.__s,D.getDerivedStateFromProps(f,h.__s)))),g=h.props,x=h.state,h.__v=e,t.__c){if(f!==g&&v&&!D.getDerivedStateFromProps&&h.componentWillReceiveProps&&h.componentWillReceiveProps(f,b),e.__v==t.__v&&!(8&h.__g)||!(4&h.__g)&&h.shouldComponentUpdate&&h.shouldComponentUpdate(f,h.__s,b)===!1){e.__v!=t.__v&&(h.props=f,h.state=h.__s,h.__g&=-9),e.__e=t.__e,e.__k=t.__k,e.__k.some(function(C){C&&(C.__=e)}),Ta.push.apply(h.__h,h.__k),h.__k=[],h.__h.length&&o.push(h),a=Ds(t);break e}h.componentWillUpdate&&h.componentWillUpdate(f,h.__s,b),v&&h.componentDidUpdate&&h.__h.push(function(){h.componentDidUpdate(g,x,m)})}else v&&!D.getDerivedStateFromProps&&h.componentWillMount&&h.componentWillMount(),v&&h.componentDidMount&&h.__h.push(h.componentDidMount);h.context=b,h.props=f,h.__P=i,h.__g&=-5,T=mt.__r,_=v?1:25;do h.__g&=-9,T&&T(e),u=h.render(h.props,h.state=h.__s,h.context);while(8&h.__g&&--_);v&&(Ta.push.apply(h.__h,h.__k),h.__k=[]),h.state=h.__s,h.getChildContext&&(n=Ls({},n,h.getChildContext())),v&&t.__c&&h.getSnapshotBeforeUpdate&&(m=h.getSnapshotBeforeUpdate(g,x)),y=u&&u.type===Xt&&u.key==null?u.props.children:u,f.__P&&(u=a,s=(i=f.__P).namespaceURI,l=r=null,t.props&&t.props.__P!=i&&(t.__k.some(function(C){C&&Pu(C,C)}),t.__k=null),a=t.__k&&Ds(t,0)),a=nf(i,y,e,t,n,s,r,o,a,l,c),f.__P&&(e.__e=null,a=u),e.__u&=-161,d&&d.some(Is),h.__h.length&&o.push(h),1&h.__g&&(h.__g&=-4)}catch(C){if(o.length=p,e.__v=null,l||r)if(C&&C.then){if(e.__u|=128|l,r){for(~(P=r.indexOf(a||void 0))||(P=r.length);(F=r[P-1])&&F.nodeType==8;)P--;for(;P<r.length;P++)if(F=r[P])if(r[P]=null,w){if(F==L)break}else{if(F.nodeType!=8)break;F.data.startsWith("$s")&&(L=Sa(w=F))}}if(!w){for(;a&&a.nodeType==8&&a.nextSibling;)a=a.nextSibling;w=a}(u=Sa(w=e.__c.__z||(e.__c.__z=w)))?(e.__e=w,a=u):e.__e=a,a=a&&a.nextSibling}else r&&r.some(Is);else e.__e=t.__e;e.__k||(e.__k=t.__k||[]),e.__k.some(function(U){U&&(U.__=e)}),C&&C.then||rf(e),(u=t.__c)&&u.__v!=e&&((e.__c=u).__v=e),mt.__e(C,e,t)}}else a=e.__e=fg(t.__e,e,t,n,s,r,o,l,c,i);return(u=mt.diffed)&&u(e),a}function Sa(i,e){if(i&&i.nodeType==8&&i.data.startsWith("$s"))for(var t=1;i=i.nextSibling;){if(i.nodeType==8){if(i.data.startsWith("$s"))t++;else if(i.data.startsWith("/$s")&&!--t)return i}e&&e.push(i)}}function rf(i){i&&(i.__c&&(i.__c.__g|=4),i.__k&&i.__k.some(rf))}function of(i,e,t){for(var n=0;n<t.length;)Cu(t[n++],t[n++],t[n++]);mt.__c&&mt.__c(e,i),i.some(function(s){try{i=s.__h,s.__h=[],i.some(function(r){r.call(s)})}catch(r){mt.__e(r,s.__v)}})}function fg(i,e,t,n,s,r,o,a,l,c){var u,d,p,h,g,x,m,f,v=t.props||wa,S=e.props,b=e.type;if(b=="svg"?s="http://www.w3.org/2000/svg":b=="math"?s="http://www.w3.org/1998/Math/MathML":s||(s="http://www.w3.org/1999/xhtml"),r){for(u=0;u<r.length;u++)if((g=r[u])&&(b?g.localName==b:g.nodeType==3)){i=g,r[u]=null;break}}if(!i){if(f=c.ownerDocument||document,!b)return f.createTextNode(S);i=f.createElementNS(s,b,S.is?S:c),a&&(mt.__m&&mt.__m(e,r),a=!1),r=null}if(b){if(c=b=="template"&&i.content||i,r=b=="textarea"&&S.defaultValue!=null?null:r&&ef.call(c.childNodes),!a&&r)for(v={},u=0;u<i.attributes.length;u++)v[(g=i.attributes[u]).name]=g.value;for(u in v)g=v[u],u=="dangerouslySetInnerHTML"?p=g:u=="children"||u in S||u=="value"&&"defaultValue"in S||u=="checked"&&"defaultChecked"in S||ya(i,u,null,g,s);for(u in S)g=S[u],u=="children"?h=g:u=="dangerouslySetInnerHTML"?d=g:u=="value"?x=g:u=="checked"?m=g:a&&typeof g!="function"||v[u]===g||ya(i,u,g,v[u],s);d?(a||p&&(d.__html==p.__html||d.__html==i.innerHTML)||(i.innerHTML=d.__html),e.__k=[]):(p&&(i.textContent=""),(b=="foreignObject"||s=="http://www.w3.org/1998/Math/MathML"&&cg.test(b))&&(s="http://www.w3.org/1999/xhtml"),nf(c,h,e,t,n,s,r,o,r?r[0]:t.__k&&Ds(t,0),a,l),r&&r.some(Is)),a&&b!="textarea"||(u="value",b=="progress"&&x==null?i.removeAttribute(u):x==null||x===i[u]&&(b!="progress"||x)||ya(i,u,x,v[u],s),u="checked",m!=null&&m!=i[u]&&ya(i,u,m,v[u],s))}else v===S||a&&i.data==S||(i.data=S);return i}function Cu(i,e,t,n){try{typeof i=="function"?e?e.__x=i(e)||1:n&&(n=n.__c||n.__e)&&(e=n.__x)&&(n.__x=null,typeof e=="function"?e():i(null)):i.current=e}catch(s){mt.__e(s,t)}}function Pu(i,e,t){var n,s,r,o;if(mt.unmount&&mt.unmount(i),!(n=i.ref)||n.current&&n.current!=i.__e||Cu(n,null,e,i),n=i.__c){if(n.componentWillUnmount)try{n.componentWillUnmount()}catch(a){mt.__e(a,e)}n.__P=n.__n=null}if(n=i.__k)for(o=0;o<n.length;o++)n[o]&&Pu(n[o],e,typeof i.type!="function"||t&&!i.props.__P);t||((n=i.__c)&&(n=n.__z)&&(s=Sa(n,r=[]))&&(n==i.__e&&r.some(Is),Is(s),Is(n)),Is(i.__e)),i.__e=i.__c=i.__=null}function pg(i,e,t){return this.constructor(i,t)}function Iu(i,e){var t,n,s,r;mt.__&&mt.__(i,e),e.nodeType==9&&(e=e.documentElement),n=(t=i&&32&i.__u)?null:e.__k,e.__k=_a(Xt,{children:[i]}),s=[],r=[],Ru(e,e.__k,n||wa,wa,e.namespaceURI,n?null:e.firstChild?ef.call(e.childNodes):null,s,n?n.__e:e.firstChild,t,r),of(s,e.__k,r),e.__k.props.children=null}mt={__e:function(i,e,t,n){for(var s,r,o;e=e.__;)if((s=e.__c)&&(e=s.__v)&&!(1&s.__g)){s.__g|=4;try{if((o=(r=s.constructor)&&r.getDerivedStateFromError)&&s.setState(r.getDerivedStateFromError(i)),s.componentDidCatch&&(s.componentDidCatch(i,n||{}),o=1),o&&8&s.__g)return void(s.__g|=2)}catch(a){i=a}}throw Ma=0,i}},Kd=0,ag=function(i){return i!=null&&i.constructor===Qr},ba.prototype.setState=function(i,e){var t=this.__s;t&&t!=this.state||(t=this.__s=Ls({},this.state)),typeof i=="function"&&(i=i(Ls({},t),this.props)),i&&(Ls(t,i),this.__v&&(e&&this.__k.push(e),Yd(this)))},ba.prototype.forceUpdate=function(i){this.__v&&(this.__g|=4,i&&this.__h.push(i),Yd(this))},ba.prototype.render=Xt,as=[],Ma=0,Jd=function(i,e){return i.__v.__b-e.__v.__b},xa=Symbol(),Qd=/(PointerCapture)$|Capture$/i,Eu=0,Au={},lg=0;var Bf=0,ch=1,zf=2;var wo=1,Vf=2,Pr=3,Ei=0,Gt=1,Lt=2,Ji=0,Ri=1,jt=2,uh=3,hh=4,Gf=5;var Xs=100,Hf=101,Wf=102,qf=103,Xf=104,$f=200,Yf=201,Zf=202,Kf=203,dh=204,fh=205,Jf=206,Qf=207,jf=208,ep=209,tp=210,np=211,ip=212,sp=213,rp=214,sl=0,rl=1,ol=2,br=3,al=4,ll=5,cl=6,ul=7,ph=0,op=1,ap=2,Zn=0,mh=1,gh=2,vh=3,yh=4,xh=5,_h=6,bh=7;var Sh=300,Qi=301,vs=302,To=303,Ao=304,zs=1e3,xn=1001,hl=1002,bt=1003,kl=1004;var Mh=1005;var yt=1006,lp=1007;var Kn=1008;var _n=1009,wh=1010,Th=1011,Ir=1012,Ol=1013,Ln=1014,en=1015,tn=1016,Bl=1017,zl=1018,$s=1020,Ah=35902,Eh=35899,Rh=1021,Ch=1022,Ut=1023,Si=1026,Ci=1027,Lr=1028,Vl=1029,ys=1030,Gl=1031;var Hl=1033,Eo=33776,Ro=33777,Co=33778,Po=33779,Wl=35840,ql=35841,Xl=35842,$l=35843,Yl=36196,Zl=37492,Kl=37496,Jl=37488,Ql=37489,Io=37490,jl=37491,ec=37808,tc=37809,nc=37810,ic=37811,sc=37812,rc=37813,oc=37814,ac=37815,lc=37816,cc=37817,uc=37818,hc=37819,dc=37820,fc=37821,pc=36492,mc=36494,gc=36495,vc=36283,yc=36284,Lo=36285,xc=36286;var oo=2300,dl=2301,nl=2302,nh=2303,ih=2400,sh=2401,rh=2402;var cp=3200;var Ph=0,up=1,Dn="",zt="srgb",ao="srgb-linear",lo="linear",vt="srgb";var il=7680;var hp=519,dp=512,fp=513,pp=514,Do=515,mp=516,gp=517,No=518,Ih=519,vp=35044,_c=35048;var gt="300 es",Xn=2e3,co=2001;function mg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var gg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(gg.Float16Array=Float16Array);function vg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function uo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yp(){let i=uo("canvas");return i.style.display="block",i}var af={},Sr=null;function Lh(...i){let e="THREE."+i.shift();Sr?Sr("log",e,...i):console.log(e,...i)}function xp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ze(...i){i=xp(i);let e="THREE."+i.shift();if(Sr)Sr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function He(...i){i=xp(i);let e="THREE."+i.shift();if(Sr)Sr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function bi(...i){let e=i.join(" ");e in af||(af[e]=!0,ze(...i))}function _p(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var bp={[sl]:sl,[ol]:cl,[al]:al,[br]:ll,[rl]:rl,[cl]:ol,[ul]:ul,[ll]:br},Mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Lu=Math.PI/180,fl=180/Math.PI;function Uo(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function st(i,e,t){return Math.max(e,Math.min(t,i))}function yg(i,e){return(i%e+e)%e}function Du(i,e,t){return(1-t)*i+t*e}function bc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Dh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xg(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Dh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function _g(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Dh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Le=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Oe=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],p=r[o+0],h=r[o+1],g=r[o+2],x=r[o+3];if(d!==x||l!==p||c!==h||u!==g){let m=l*p+c*h+u*g+d*x;m<0&&(p=-p,h=-h,g=-g,x=-x,m=-m);let f=1-a;if(m<.9995){let v=Math.acos(m),S=Math.sin(v);f=Math.sin(f*v)/S,a=Math.sin(a*v)/S,l=l*f+p*a,c=c*f+h*a,u=u*f+g*a,d=d*f+x*a}else{l=l*f+p*a,c=c*f+h*a,u=u*f+g*a,d=d*f+x*a;let v=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=v,c*=v,u*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[o],p=r[o+1],h=r[o+2],g=r[o+3];return e[t]=a*g+u*d+l*h-c*p,e[t+1]=l*g+u*p+c*d-a*h,e[t+2]=c*g+u*h+a*p-l*d,e[t+3]=u*g-a*d-l*p-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),d=a(r/2),p=l(n/2),h=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=p*u*d+c*h*g,this._y=c*h*d-p*u*g,this._z=c*u*g+p*h*d,this._w=c*u*d-p*h*g;break;case"YXZ":this._x=p*u*d+c*h*g,this._y=c*h*d-p*u*g,this._z=c*u*g-p*h*d,this._w=c*u*d+p*h*g;break;case"ZXY":this._x=p*u*d-c*h*g,this._y=c*h*d+p*u*g,this._z=c*u*g+p*h*d,this._w=c*u*d-p*h*g;break;case"ZYX":this._x=p*u*d-c*h*g,this._y=c*h*d+p*u*g,this._z=c*u*g-p*h*d,this._w=c*u*d+p*h*g;break;case"YZX":this._x=p*u*d+c*h*g,this._y=c*h*d+p*u*g,this._z=c*u*g-p*h*d,this._w=c*u*d-p*h*g;break;case"XZY":this._x=p*u*d-c*h*g,this._y=c*h*d-p*u*g,this._z=c*u*g+p*h*d,this._w=c*u*d+p*h*g;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],p=n+a+d;if(p>0){let h=.5/Math.sqrt(p+1);this._w=.25/h,this._x=(u-l)*h,this._y=(r-c)*h,this._z=(o-s)*h}else if(n>a&&n>d){let h=2*Math.sqrt(1+n-a-d);this._w=(u-l)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+c)/h}else if(a>d){let h=2*Math.sqrt(1+a-n-d);this._w=(r-c)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+d-n-a);this._w=(o-s)/h,this._x=(r+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},M=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*u,this.y=n+l*u+a*c-r*d,this.z=s+l*d+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Nu.copy(this).projectOnVector(e),this.sub(Nu)}reflect(e){return this.sub(Nu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nu=new M,lf=new Oe,Ue=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],p=n[2],h=n[5],g=n[8],x=s[0],m=s[3],f=s[6],v=s[1],S=s[4],b=s[7],T=s[2],_=s[5],y=s[8];return r[0]=o*x+a*v+l*T,r[3]=o*m+a*S+l*_,r[6]=o*f+a*b+l*y,r[1]=c*x+u*v+d*T,r[4]=c*m+u*S+d*_,r[7]=c*f+u*b+d*y,r[2]=p*x+h*v+g*T,r[5]=p*m+h*S+g*_,r[8]=p*f+h*b+g*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,p=a*l-u*r,h=c*r-o*l,g=t*d+n*p+s*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=d*x,e[1]=(s*c-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=p*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=h*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return bi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Uu.makeScale(e,t)),this}rotate(e){return bi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Uu.makeRotation(-e)),this}translate(e,t){return bi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Uu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Uu=new Ue,cf=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uf=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bg(){let i={enabled:!0,workingColorSpace:ao,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===vt&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===vt&&(s.r=_r(s.r),s.g=_r(s.g),s.b=_r(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Dn?lo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ao]:{primaries:e,whitePoint:n,transfer:lo,toXYZ:cf,fromXYZ:uf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:cf,fromXYZ:uf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}}),i}var ot=bg();function qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function _r(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var or,pl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{or===void 0&&(or=uo("canvas")),or.width=e.width,or.height=e.height;let s=or.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=or}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=uo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=qi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(qi(t[n]/255)*255):t[n]=qi(t[n]);return{data:t,width:e.width,height:e.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Sg=0,Mr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=Uo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Fu(s[o].image)):r.push(Fu(s[o]))}else r=Fu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Fu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}var Mg=0,ku=new M,Qt=class i extends Mi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=xn,s=xn,r=yt,o=Kn,a=Ut,l=_n,c=i.DEFAULT_ANISOTROPY,u=Dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=Uo(),this.name="",this.source=new Mr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ku).x}get height(){return this.source.getSize(ku).y}get depth(){return this.source.getSize(ku).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zs:e.x=e.x-Math.floor(e.x);break;case xn:e.x=e.x<0?0:1;break;case hl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zs:e.y=e.y-Math.floor(e.y);break;case xn:e.y=e.y<0?0:1;break;case hl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=Sh;Qt.DEFAULT_ANISOTROPY=1;var Pe=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=st(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],p=l[1],h=l[5],g=l[9],x=l[2],m=l[6],f=l[10];if(Math.abs(u-p)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+h+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,b=(h+1)/2,T=(f+1)/2,_=(u+p)/4,y=(d+x)/4,w=(g+m)/4;return S>b&&S>T?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=_/n,r=y/n):b>T?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=_/s,r=w/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=y/r,s=w/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(p-u)*(p-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(d-x)/v,this.z=(p-u)/v,this.w=Math.acos((c+h+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ml=class extends Mi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Pe(0,0,e,t),this.scissorTest=!1,this.viewport=new Pe(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Qt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:yt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Mr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vt=class extends ml{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ho=class extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bt,this.minFilter=bt,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var gl=class extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bt,this.minFilter=bt,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Me=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,u,d,p,h,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,d,p,h,g,x,m)}set(e,t,n,s,r,o,a,l,c,u,d,p,h,g,x,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=u,f[10]=d,f[14]=p,f[3]=h,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ar.setFromMatrixColumn(e,0).length(),r=1/ar.setFromMatrixColumn(e,1).length(),o=1/ar.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let p=o*u,h=o*d,g=a*u,x=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=h+g*c,t[5]=p-x*c,t[9]=-a*l,t[2]=x-p*c,t[6]=g+h*c,t[10]=o*l}else if(e.order==="YXZ"){let p=l*u,h=l*d,g=c*u,x=c*d;t[0]=p+x*a,t[4]=g*a-h,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=h*a-g,t[6]=x+p*a,t[10]=o*l}else if(e.order==="ZXY"){let p=l*u,h=l*d,g=c*u,x=c*d;t[0]=p-x*a,t[4]=-o*d,t[8]=g+h*a,t[1]=h+g*a,t[5]=o*u,t[9]=x-p*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let p=o*u,h=o*d,g=a*u,x=a*d;t[0]=l*u,t[4]=g*c-h,t[8]=p*c+x,t[1]=l*d,t[5]=x*c+p,t[9]=h*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let p=o*l,h=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=x-p*d,t[8]=g*d+h,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=h*d+g,t[10]=p-x*d}else if(e.order==="XZY"){let p=o*l,h=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=p*d+x,t[5]=o*u,t[9]=h*d-g,t[2]=g*d-h,t[6]=a*u,t[10]=x*d+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wg,e,Tg)}lookAt(e,t,n){let s=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),ls.crossVectors(n,Rn),ls.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),ls.crossVectors(n,Rn)),ls.normalize(),Aa.crossVectors(Rn,ls),s[0]=ls.x,s[4]=Aa.x,s[8]=Rn.x,s[1]=ls.y,s[5]=Aa.y,s[9]=Rn.y,s[2]=ls.z,s[6]=Aa.z,s[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],p=n[9],h=n[13],g=n[2],x=n[6],m=n[10],f=n[14],v=n[3],S=n[7],b=n[11],T=n[15],_=s[0],y=s[4],w=s[8],L=s[12],P=s[1],F=s[5],D=s[9],C=s[13],U=s[2],B=s[6],V=s[10],O=s[14],G=s[3],H=s[7],Y=s[11],oe=s[15];return r[0]=o*_+a*P+l*U+c*G,r[4]=o*y+a*F+l*B+c*H,r[8]=o*w+a*D+l*V+c*Y,r[12]=o*L+a*C+l*O+c*oe,r[1]=u*_+d*P+p*U+h*G,r[5]=u*y+d*F+p*B+h*H,r[9]=u*w+d*D+p*V+h*Y,r[13]=u*L+d*C+p*O+h*oe,r[2]=g*_+x*P+m*U+f*G,r[6]=g*y+x*F+m*B+f*H,r[10]=g*w+x*D+m*V+f*Y,r[14]=g*L+x*C+m*O+f*oe,r[3]=v*_+S*P+b*U+T*G,r[7]=v*y+S*F+b*B+T*H,r[11]=v*w+S*D+b*V+T*Y,r[15]=v*L+S*C+b*O+T*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],p=e[10],h=e[14],g=e[3],x=e[7],m=e[11],f=e[15],v=l*h-c*p,S=a*h-c*d,b=a*p-l*d,T=o*h-c*u,_=o*p-l*u,y=o*d-a*u;return t*(x*v-m*S+f*b)-n*(g*v-m*T+f*_)+s*(g*S-x*T+f*y)-r*(g*b-x*_+m*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],p=e[10],h=e[11],g=e[12],x=e[13],m=e[14],f=e[15],v=t*a-n*o,S=t*l-s*o,b=t*c-r*o,T=n*l-s*a,_=n*c-r*a,y=s*c-r*l,w=u*x-d*g,L=u*m-p*g,P=u*f-h*g,F=d*m-p*x,D=d*f-h*x,C=p*f-h*m,U=v*C-S*D+b*F+T*P-_*L+y*w;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/U;return e[0]=(a*C-l*D+c*F)*B,e[1]=(s*D-n*C-r*F)*B,e[2]=(x*y-m*_+f*T)*B,e[3]=(p*_-d*y-h*T)*B,e[4]=(l*P-o*C-c*L)*B,e[5]=(t*C-s*P+r*L)*B,e[6]=(m*b-g*y-f*S)*B,e[7]=(u*y-p*b+h*S)*B,e[8]=(o*D-a*P+c*w)*B,e[9]=(n*P-t*D-r*w)*B,e[10]=(g*_-x*b+f*v)*B,e[11]=(d*b-u*_-h*v)*B,e[12]=(a*L-o*F-l*w)*B,e[13]=(t*F-n*L+s*w)*B,e[14]=(x*S-g*T-m*v)*B,e[15]=(u*T-d*S+p*v)*B,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,d=a+a,p=r*c,h=r*u,g=r*d,x=o*u,m=o*d,f=a*d,v=l*c,S=l*u,b=l*d,T=n.x,_=n.y,y=n.z;return s[0]=(1-(x+f))*T,s[1]=(h+b)*T,s[2]=(g-S)*T,s[3]=0,s[4]=(h-b)*_,s[5]=(1-(p+f))*_,s[6]=(m+v)*_,s[7]=0,s[8]=(g+S)*y,s[9]=(m-v)*y,s[10]=(1-(p+x))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=ar.set(s[0],s[1],s[2]).length(),a=ar.set(s[4],s[5],s[6]).length(),l=ar.set(s[8],s[9],s[10]).length();r<0&&(o=-o),si.copy(this);let c=1/o,u=1/a,d=1/l;return si.elements[0]*=c,si.elements[1]*=c,si.elements[2]*=c,si.elements[4]*=u,si.elements[5]*=u,si.elements[6]*=u,si.elements[8]*=d,si.elements[9]*=d,si.elements[10]*=d,t.setFromRotationMatrix(si),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Xn,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-s),p=(t+e)/(t-e),h=(n+s)/(n-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===Xn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===co)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=d,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Xn,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-s),p=-(t+e)/(t-e),h=-(n+s)/(n-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===Xn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===co)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=d,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ar=new M,si=new Me,wg=new M(0,0,0),Tg=new M(1,1,1),ls=new M,Aa=new M,Rn=new M,hf=new Me,df=new Oe,wi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],d=s[2],p=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-st(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return df.setFromEuler(this),this.setFromQuaternion(df,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wi.DEFAULT_ORDER="XYZ";var fo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ag=0,ff=new M,lr=new Oe,zi=new Me,Ea=new M,jr=new M,Eg=new M,Rg=new Oe,pf=new M(1,0,0),mf=new M(0,1,0),gf=new M(0,0,1),vf={type:"added"},Cg={type:"removed"},cr={type:"childadded",child:null},Ou={type:"childremoved",child:null},Bu=!0,zu=!0,Nt=class i extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=Uo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new M,t=new wi,n=new Oe,s=new M(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new Ue}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=Bu,this.matrixWorldAutoUpdate=zu,this.matrixWorldNeedsUpdate=!1,this.layers=new fo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return lr.setFromAxisAngle(e,t),this.quaternion.multiply(lr),this}rotateOnWorldAxis(e,t){return lr.setFromAxisAngle(e,t),this.quaternion.premultiply(lr),this}rotateX(e){return this.rotateOnAxis(pf,e)}rotateY(e){return this.rotateOnAxis(mf,e)}rotateZ(e){return this.rotateOnAxis(gf,e)}translateOnAxis(e,t){return ff.copy(e).applyQuaternion(this.quaternion),this.position.add(ff.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pf,e)}translateY(e){return this.translateOnAxis(mf,e)}translateZ(e){return this.translateOnAxis(gf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ea.copy(e):Ea.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(jr,Ea,this.up):zi.lookAt(Ea,jr,this.up),this.quaternion.setFromRotationMatrix(zi),s&&(zi.extractRotation(s.matrixWorld),lr.setFromRotationMatrix(zi),this.quaternion.premultiply(lr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(He("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vf),cr.child=e,this.dispatchEvent(cr),cr.child=null):He("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cg),Ou.child=e,this.dispatchEvent(Ou),Ou.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vf),cr.child=e,this.dispatchEvent(cr),cr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,e,Eg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,Rg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),p=o(e.skeletons),h=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),h.length>0&&(n.animations=h),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zu=e}};Nt.DEFAULT_UP=new M(0,1,0);var Bs=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pg={type:"move"},wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new M,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new M),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new M,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new M,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),f=this._getHandJoint(c,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],p=u.position.distanceTo(d.position),h=.02,g=.005;c.inputState.pinching&&p>h+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=h-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Pg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Bs;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Sp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},Ns={h:0,s:0,l:0};function Vu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var We=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ot.workingColorSpace){if(e=yg(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Vu(o,r,e+1/3),this.g=Vu(o,r,e),this.b=Vu(o,r,e-1/3)}return ot.colorSpaceToWorking(this,s),this}setStyle(e,t=zt){function n(r){r!==void 0&&parseFloat(r)<1&&ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){let n=Sp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}copyLinearToSRGB(e){return this.r=_r(e.r),this.g=_r(e.g),this.b=_r(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return ot.workingToColorSpace(dn.copy(this),e),Math.round(st(dn.r*255,0,255))*65536+Math.round(st(dn.g*255,0,255))*256+Math.round(st(dn.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(dn.copy(this),t);let n=dn.r,s=dn.g,r=dn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(dn.copy(this),t),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=zt){ot.workingToColorSpace(dn.copy(this),e);let t=dn.r,n=dn.g,s=dn.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ri),this.setHSL(ri.h+e,ri.s+t,ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ri),e.getHSL(Ns),ri.s===0&&(ri.h=Ns.h),Ns.s===0&&(Ns.h=ri.h);let n=Du(ri.h,Ns.h,t),s=Du(ri.s,Ns.s,t),r=Du(ri.l,Ns.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new We;We.NAMES=Sp;var Xi=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wi,this.environmentIntensity=1,this.environmentRotation=new wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},oi=new M,Vi=new M,Gu=new M,Gi=new M,ur=new M,hr=new M,yf=new M,Hu=new M,Wu=new M,qu=new M,Xu=new Pe,$u=new Pe,Yu=new Pe,po=class i{constructor(e=new M,t=new M,n=new M){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),oi.subVectors(e,t),s.cross(oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){oi.subVectors(s,t),Vi.subVectors(n,t),Gu.subVectors(e,t);let o=oi.dot(oi),a=oi.dot(Vi),l=oi.dot(Gu),c=Vi.dot(Vi),u=Vi.dot(Gu),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let p=1/d,h=(c*l-a*u)*p,g=(o*u-a*l)*p;return r.set(1-h-g,g,h)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gi.x),l.addScaledVector(o,Gi.y),l.addScaledVector(a,Gi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Xu.setScalar(0),$u.setScalar(0),Yu.setScalar(0),Xu.fromBufferAttribute(e,t),$u.fromBufferAttribute(e,n),Yu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Xu,r.x),o.addScaledVector($u,r.y),o.addScaledVector(Yu,r.z),o}static isFrontFacing(e,t,n,s){return oi.subVectors(n,t),Vi.subVectors(e,t),oi.cross(Vi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),oi.cross(Vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;ur.subVectors(s,n),hr.subVectors(r,n),Hu.subVectors(e,n);let l=ur.dot(Hu),c=hr.dot(Hu);if(l<=0&&c<=0)return t.copy(n);Wu.subVectors(e,s);let u=ur.dot(Wu),d=hr.dot(Wu);if(u>=0&&d<=u)return t.copy(s);let p=l*d-u*c;if(p<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(ur,o);qu.subVectors(e,r);let h=ur.dot(qu),g=hr.dot(qu);if(g>=0&&h<=g)return t.copy(r);let x=h*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(hr,a);let m=u*g-h*d;if(m<=0&&d-u>=0&&h-g>=0)return yf.subVectors(r,s),a=(d-u)/(d-u+(h-g)),t.copy(s).addScaledVector(yf,a);let f=1/(m+x+p);return o=x*f,a=p*f,t.copy(n).addScaledVector(ur,o).addScaledVector(hr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ti=class{constructor(e=new M(1/0,1/0,1/0),t=new M(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ai):ai.fromBufferAttribute(r,o),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ra.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ra.copy(n.boundingBox)),Ra.applyMatrix4(e.matrixWorld),this.union(Ra)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(eo),Ca.subVectors(this.max,eo),dr.subVectors(e.a,eo),fr.subVectors(e.b,eo),pr.subVectors(e.c,eo),!Zu(Ig,dr,fr,pr,Ca)))return!1;cs.subVectors(fr,dr),us.subVectors(pr,fr),Us.subVectors(dr,pr);let t=[0,-cs.z,cs.y,0,-us.z,us.y,0,-Us.z,Us.y,cs.z,0,-cs.x,us.z,0,-us.x,Us.z,0,-Us.x,-cs.y,cs.x,0,-us.y,us.x,0,-Us.y,Us.x,0];return Zu(t,dr,fr,pr,Ca)?(Pa.crossVectors(cs,us),t=[Pa.x,Pa.y,Pa.z],Zu(t,dr,fr,pr,Ca)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Hi=[new M,new M,new M,new M,new M,new M,new M,new M],ai=new M,Ra=new Ti,dr=new M,fr=new M,pr=new M,cs=new M,us=new M,Us=new M,eo=new M,Ca=new M,Pa=new M,Fs=new M,Ig=[1,0,0,0,1,0,0,0,1];function Zu(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Fs.fromArray(i,r);let a=s.x*Math.abs(Fs.x)+s.y*Math.abs(Fs.y)+s.z*Math.abs(Fs.z),l=e.dot(Fs),c=t.dot(Fs),u=n.dot(Fs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Bt=new M,Ia=new Le,Lg=0,tt=class extends Mi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=vp,this.updateRanges=[],this.gpuType=en,this.version=0,this._normalizationScale=e!==void 0?Dh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ia.fromBufferAttribute(this,t),Ia.applyMatrix3(e),this.setXY(t,Ia.x,Ia.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):xg(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):_g(e,this.array)}};var Vs=class extends tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Gs=class extends tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ut=class extends tt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Dg=new Ti,to=new M,Ku=new M,Ai=class{constructor(e=new M,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Dg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;to.subVectors(e,this.center);let t=to.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(to,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ku.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(to.copy(e.center).add(Ku)),this.expandByPoint(to.copy(e.center).sub(Ku))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ng=0,qn=new Me,Ju=new Nt,mr=new M,Cn=new Ti,no=new Ti,xi=new M,La=new M,Da=new M,lt=class i extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=Uo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mg(e)?Gs:Vs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ue().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,t,n){return qn.makeTranslation(e,t,n),this.applyMatrix4(qn),this}scale(e,t,n){return qn.makeScale(e,t,n),this.applyMatrix4(qn),this}lookAt(e){return Ju.lookAt(e),Ju.updateMatrix(),this.applyMatrix4(Ju.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mr).negate(),this.translate(mr.x,mr.y,mr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ut(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new M(-1/0,-1/0,-1/0),new M(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(La.addVectors(this.boundingBox.min,Cn.min),Da.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(La),this.boundingBox.expandByPoint(Da)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&He('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new M,1/0);return}if(e){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];no.setFromBufferAttribute(a),this.morphTargetsRelative?(La.addVectors(Cn.min,no.min),Da.addVectors(Cn.max,no.max),Cn.expandByPoint(La),Cn.expandByPoint(Da)):(Cn.expandByPoint(no.min),Cn.expandByPoint(no.max))}Cn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)xi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(xi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)xi.fromBufferAttribute(a,c),l&&(mr.fromBufferAttribute(e,c),xi.add(mr)),s=Math.max(s,n.distanceToSquared(xi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&He('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){He("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new tt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)a[L]=new M,l[L]=new M;let u=new M,d=new M,p=new M,h=new Le,g=new Le,x=new Le,m=new M,f=new M;function v(L,P,F){c[L]=c[P]=c[F]=1,u.fromBufferAttribute(n,L),d.fromBufferAttribute(n,P),p.fromBufferAttribute(n,F),h.fromBufferAttribute(r,L),g.fromBufferAttribute(r,P),x.fromBufferAttribute(r,F),d.sub(u),p.sub(u),g.sub(h),x.sub(h);let D=1/(g.x*x.y-x.x*g.y);isFinite(D)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(p,-g.y).multiplyScalar(D),f.copy(p).multiplyScalar(g.x).addScaledVector(d,-x.x).multiplyScalar(D),a[L].add(m),a[P].add(m),a[F].add(m),l[L].add(f),l[P].add(f),l[F].add(f))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let L=0,P=S.length;L<P;++L){let F=S[L],D=F.start,C=F.count;for(let U=D,B=Math.min(e.count,D+C);U<B;U+=3)v(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let b=new M,T=new M,_=new M,y=new M;function w(L){_.fromBufferAttribute(s,L),y.copy(_);let P=a[L];b.copy(P),b.sub(_.multiplyScalar(_.dot(P))).normalize(),b.lengthSq()===0&&(Math.abs(y.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(y,b).normalize()),T.crossVectors(y,P);let D=T.dot(l[L])<0?-1:1;o.setXYZW(L,b.x,b.y,b.z,D)}for(let L=0,P=n.count;L<P;++L)c[L]&&w(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,h=n.count;p<h;p++)n.setXYZ(p,0,0,0);let s=new M,r=new M,o=new M,a=new M,l=new M,c=new M,u=new M,d=new M;if(e)for(let p=0,h=e.count;p<h;p+=3){let g=e.getX(p+0),x=e.getX(p+1),m=e.getX(p+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,h=t.count;p<h;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xi.fromBufferAttribute(e,t),xi.normalize(),e.setXYZ(t,xi.x,xi.y,xi.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,p=new c.constructor(l.length*u),h=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?h=l[x]*a.data.stride+a.offset:h=l[x]*u;for(let f=0;f<u;f++)p[g++]=c[h++]}return new tt(p,u,d)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){let p=c[u],h=e(p,n);l.push(h)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,p=c.length;d<p;d++){let h=c[d];u.push(h.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let p=0,h=d.length;p<h;p++)u.push(d[p].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Qu=new M,Ug=new M,Fg=new Ue,li=class{constructor(e=new M(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Qu.subVectors(n,t).cross(Ug.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Qu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Fg.getNormalMatrix(e),s=this.coplanarPoint(Qu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},kg=0,$i=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=Uo(),this.name="",this.type="Material",this.blending=Ri,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dh,this.blendDst=fh,this.blendEquation=Xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=il,this.stencilZFail=il,this.stencilZPass=il,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new We().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new li().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Le().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Wi=new M,ju=new M,Na=new M,Ua=new M,Tr=class{constructor(e=new M,t=new M(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wi.copy(this.origin).addScaledVector(this.direction,t),Wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ju.copy(e).add(t).multiplyScalar(.5),Na.copy(t).sub(e).normalize(),Ua.copy(this.origin).sub(ju);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Na),a=Ua.dot(this.direction),l=-Ua.dot(Na),c=Ua.lengthSq(),u=Math.abs(1-o*o),d,p,h,g;if(u>0)if(d=o*l-a,p=o*a-l,g=r*u,d>=0)if(p>=-g)if(p<=g){let x=1/u;d*=x,p*=x,h=d*(d+o*p+2*a)+p*(o*d+p+2*l)+c}else p=r,d=Math.max(0,-(o*p+a)),h=-d*d+p*(p+2*l)+c;else p=-r,d=Math.max(0,-(o*p+a)),h=-d*d+p*(p+2*l)+c;else p<=-g?(d=Math.max(0,-(-o*r+a)),p=d>0?-r:Math.min(Math.max(-r,-l),r),h=-d*d+p*(p+2*l)+c):p<=g?(d=0,p=Math.min(Math.max(-r,-l),r),h=p*(p+2*l)+c):(d=Math.max(0,-(o*r+a)),p=d>0?r:Math.min(Math.max(-r,-l),r),h=-d*d+p*(p+2*l)+c);else p=o>0?-r:r,d=Math.max(0,-(o*p+a)),h=-d*d+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ju).addScaledVector(Na,p),h}intersectSphere(e,t){if(e.radius<0)return null;Wi.subVectors(e.center,this.origin);let n=Wi.dot(this.direction),s=Wi.dot(Wi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),u>=0?(r=(e.min.y-p.y)*u,o=(e.max.y-p.y)*u):(r=(e.max.y-p.y)*u,o=(e.min.y-p.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-p.z)*d,l=(e.max.z-p.z)*d):(a=(e.max.z-p.z)*d,l=(e.min.z-p.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Wi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=e.x-o.x,p=e.y-o.y,h=e.z-o.z,g=t.x-o.x,x=t.y-o.y,m=t.z-o.z,f=n.x-o.x,v=n.y-o.y,S=n.z-o.z,b=Math.abs(l),T=Math.abs(c),_=Math.abs(u),y,w,L,P,F,D,C,U,B,V,O,G;if(b>=T&&b>=_?(L=l,D=d,B=g,G=f,l>=0?(y=c,w=u,P=p,F=h,C=x,U=m,V=v,O=S):(y=u,w=c,P=h,F=p,C=m,U=x,V=S,O=v)):T>=_?(L=c,D=p,B=x,G=v,c>=0?(y=u,w=l,P=h,F=d,C=m,U=g,V=S,O=f):(y=l,w=u,P=d,F=h,C=g,U=m,V=f,O=S)):(L=u,D=h,B=m,G=S,u>=0?(y=l,w=c,P=d,F=p,C=g,U=x,V=f,O=v):(y=c,w=l,P=p,F=d,C=x,U=g,V=v,O=f)),L===0)return null;let H=y/L,Y=w/L,oe=1/L,Se=P-H*D,$e=F-Y*D,Q=C-H*B,ce=U-Y*B,xe=V-H*G,Ce=O-Y*G,me=xe*ce-Ce*Q,Be=Se*Ce-$e*xe,Qe=Q*$e-ce*Se;if(s){if(me<0||Be<0||Qe<0)return null}else if((me<0||Be<0||Qe<0)&&(me>0||Be>0||Qe>0))return null;let we=me+Be+Qe;if(we===0)return null;let qe=oe*(me*D+Be*B+Qe*G);return(we>0?qe<0:qe>0)?null:this.at(qe/we,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ds=class extends $i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.combine=ph,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},xf=new Me,ks=new Tr,Fa=new Ai,_f=new M,ka=new M,Oa=new M,Ba=new M,bf=new M,Sf=new M,Mf=new M,za=new Le,Va=new Le,Ga=new Le,eh=new Pe,Ha=new Pe,wf=new M,Wa=new M,Ze=class extends Nt{constructor(e=new lt,t=new ds){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Ha.setScalar(0);for(let c=0,u=o.length;c<u;c++){let d=l[c];d!==0&&(eh.fromBufferAttribute(o[c],t),a?Ha.addScaledVector(eh,d):Ha.addScaledVector(eh.sub(n),d))}n.add(Ha)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fa.copy(n.boundingSphere),Fa.applyMatrix4(r),ks.copy(e.ray).recast(e.near),!(Fa.containsPoint(ks.origin)===!1&&(ks.intersectSphere(Fa,_f)===null||ks.origin.distanceToSquared(_f)>(e.far-e.near)**2))&&(xf.copy(r).invert(),ks.copy(e.ray).applyMatrix4(xf),!(n.boundingBox!==null&&ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ks)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,p=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=p.length;g<x;g++){let m=p[g],f=o[m.materialIndex],v=Math.max(m.start,h.start),S=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let b=v,T=S;b<T;b+=3){let _=a.getX(b),y=a.getX(b+1),w=a.getX(b+2);s=qa(this,f,e,n,c,u,d,_,y,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,h.start),x=Math.min(a.count,h.start+h.count);for(let m=g,f=x;m<f;m+=3){let v=a.getX(m),S=a.getX(m+1),b=a.getX(m+2);s=qa(this,o,e,n,c,u,d,v,S,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=p.length;g<x;g++){let m=p[g],f=o[m.materialIndex],v=Math.max(m.start,h.start),S=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let b=v,T=S;b<T;b+=3){let _=b,y=b+1,w=b+2;s=qa(this,f,e,n,c,u,d,_,y,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,h.start),x=Math.min(l.count,h.start+h.count);for(let m=g,f=x;m<f;m+=3){let v=m,S=m+1,b=m+2;s=qa(this,o,e,n,c,u,d,v,S,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Og(i,e,t,n,s,r,o,a){let l;if(e.side===Gt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Ei,a),l===null)return null;Wa.copy(a),Wa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Wa);return c<t.near||c>t.far?null:{distance:c,point:Wa.clone(),object:i}}function qa(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,ka),i.getVertexAttribute("position",l,Oa),i.getVertexAttribute("position",c,Ba);let u=Og(i,e,t,n,ka,Oa,Ba,wf);if(u){let d=new M;po.getBarycoord(wf,ka,Oa,Ba,d),s&&(i.getVertexAttribute("uv",a,za),i.getVertexAttribute("uv",l,Va),i.getVertexAttribute("uv",c,Ga),u.uv=new Le().addScaledVector(za,d.x).addScaledVector(Va,d.y).addScaledVector(Ga,d.z)),r&&(i.getVertexAttribute("uv1",a,za),i.getVertexAttribute("uv1",l,Va),i.getVertexAttribute("uv1",c,Ga),u.uv1=new Le().addScaledVector(za,d.x).addScaledVector(Va,d.y).addScaledVector(Ga,d.z)),o&&(i.getVertexAttribute("normal",a,bf),i.getVertexAttribute("normal",l,Sf),i.getVertexAttribute("normal",c,Mf),u.normal=new M().addScaledVector(bf,d.x).addScaledVector(Sf,d.y).addScaledVector(Mf,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new M,materialIndex:0};po.getNormal(ka,Oa,Ba,p.normal),u.face=p,u.barycoord=d}return u}var Yi=class extends Qt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=bt,u=bt,d,p){super(null,o,a,l,c,u,s,r,d,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $n=class extends tt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},gr=new Me,Tf=new Me,Xa=[],Af=new Ti,Bg=new Me,io=new Ze,so=new Ai,mo=class extends Ze{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new $n(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Bg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gr),Af.copy(e.boundingBox).applyMatrix4(gr),this.boundingBox.union(Af)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ai),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gr),so.copy(e.boundingSphere).applyMatrix4(gr),this.boundingSphere.union(so)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(io.geometry=this.geometry,io.material=this.material,io.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),so.copy(this.boundingSphere),so.applyMatrix4(n),e.ray.intersectsSphere(so)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,gr),Tf.multiplyMatrices(n,gr),io.matrixWorld=Tf,io.raycast(e,Xa);for(let o=0,a=Xa.length;o<a;o++){let l=Xa[o];l.instanceId=r,l.object=this,t.push(l)}Xa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new $n(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Yi(new Float32Array(s*this.count),s,this.count,Lr,en));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Os=new Ai,zg=new Le(.5,.5),$a=new M,Hs=class{constructor(e=new li,t=new li,n=new li,s=new li,r=new li,o=new li){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Xn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],p=r[6],h=r[7],g=r[8],x=r[9],m=r[10],f=r[11],v=r[12],S=r[13],b=r[14],T=r[15];if(s[0].setComponents(c-o,h-u,f-g,T-v).normalize(),s[1].setComponents(c+o,h+u,f+g,T+v).normalize(),s[2].setComponents(c+a,h+d,f+x,T+S).normalize(),s[3].setComponents(c-a,h-d,f-x,T-S).normalize(),n)s[4].setComponents(l,p,m,b).normalize(),s[5].setComponents(c-l,h-p,f-m,T-b).normalize();else if(s[4].setComponents(c-l,h-p,f-m,T-b).normalize(),t===Xn)s[5].setComponents(c+l,h+p,f+m,T+b).normalize();else if(t===co)s[5].setComponents(l,p,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(e){Os.center.set(0,0,0);let t=zg.distanceTo(e.center);return Os.radius=.7071067811865476+t,Os.applyMatrix4(e.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if($a.x=s.normal.x>0?e.max.x:e.min.x,$a.y=s.normal.y>0?e.max.y:e.min.y,$a.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint($a)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ef=new Me,vl=class i{constructor(){this.coordinateSystem=Xn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Ef.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Hs),n[s].setFromProjectionMatrix(Ef,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Hs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ar=class extends $i{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},yl=new M,xl=new M,Rf=new Me,ro=new Tr,Ya=new Ai,th=new M,Cf=new M,_l=class extends Nt{constructor(e=new lt,t=new Ar){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)yl.fromBufferAttribute(t,s-1),xl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=yl.distanceTo(xl);e.setAttribute("lineDistance",new ut(n,1))}else ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ya.copy(n.boundingSphere),Ya.applyMatrix4(s),Ya.radius+=r,e.ray.intersectsSphere(Ya)===!1)return;Rf.copy(s).invert(),ro.copy(e.ray).applyMatrix4(Rf);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,u=n.index,p=n.attributes.position;if(u!==null){let h=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=h,m=g-1;x<m;x+=c){let f=u.getX(x),v=u.getX(x+1),S=Za(this,e,ro,l,f,v,x);S&&t.push(S)}if(this.isLineLoop){let x=u.getX(g-1),m=u.getX(h),f=Za(this,e,ro,l,x,m,g-1);f&&t.push(f)}}else{let h=Math.max(0,o.start),g=Math.min(p.count,o.start+o.count);for(let x=h,m=g-1;x<m;x+=c){let f=Za(this,e,ro,l,x,x+1,x);f&&t.push(f)}if(this.isLineLoop){let x=Za(this,e,ro,l,g-1,h,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Za(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(yl.fromBufferAttribute(a,s),xl.fromBufferAttribute(a,r),t.distanceSqToSegment(yl,xl,th,Cf)>n)return;th.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(th);if(!(c<e.near||c>e.far))return{distance:c,point:Cf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Pf=new M,If=new M,Ws=class extends _l{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Pf.fromBufferAttribute(t,s),If.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Pf.distanceTo(If);e.setAttribute("lineDistance",new ut(n,1))}else ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var bl=class extends $i{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Lf=new Me,oh=new Tr,Ka=new Ai,Ja=new M,Er=class extends Nt{constructor(e=new lt,t=new bl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ka.copy(n.boundingSphere),Ka.applyMatrix4(s),Ka.radius+=r,e.ray.intersectsSphere(Ka)===!1)return;Lf.copy(s).invert(),oh.copy(e.ray).applyMatrix4(Lf);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let p=Math.max(0,o.start),h=Math.min(c.count,o.start+o.count);for(let g=p,x=h;g<x;g++){let m=c.getX(g);Ja.fromBufferAttribute(d,m),Df(Ja,m,l,s,e,t,this)}}else{let p=Math.max(0,o.start),h=Math.min(d.count,o.start+o.count);for(let g=p,x=h;g<x;g++)Ja.fromBufferAttribute(d,g),Df(Ja,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Df(i,e,t,n,s,r,o){let a=oh.distanceSqToPoint(i);if(a<t){let l=new M;oh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var go=class extends Qt{constructor(e=[],t=Qi,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qs=class extends Qt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Pn=class extends Qt{constructor(e,t,n=Ln,s,r,o,a=bt,l=bt,c,u=Si,d=1){if(u!==Si&&u!==Ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:d};super(p,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Mr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},vo=class extends Pn{constructor(e,t=Ln,n=Qi,s,r,o=bt,a=bt,l,c=Si){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},yo=class extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Te=class i extends lt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],d=[],p=0,h=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(u,3)),this.setAttribute("uv",new ut(d,2));function g(x,m,f,v,S,b,T,_,y,w,L){let P=b/y,F=T/w,D=b/2,C=T/2,U=_/2,B=y+1,V=w+1,O=0,G=0,H=new M;for(let Y=0;Y<V;Y++){let oe=Y*F-C;for(let Se=0;Se<B;Se++){let $e=Se*P-D;H[x]=$e*v,H[m]=oe*S,H[f]=U,c.push(H.x,H.y,H.z),H[x]=0,H[m]=0,H[f]=_>0?1:-1,u.push(H.x,H.y,H.z),d.push(Se/y),d.push(1-Y/w),O+=1}}for(let Y=0;Y<w;Y++)for(let oe=0;oe<y;oe++){let Se=p+oe+B*Y,$e=p+oe+B*(Y+1),Q=p+(oe+1)+B*(Y+1),ce=p+(oe+1)+B*Y;l.push(Se,$e,ce),l.push($e,Q,ce),G+=6}a.addGroup(h,G,L),h+=G,p+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Fe=class i extends lt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],p=[],h=[],g=0,x=[],m=n/2,f=0;v(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new ut(d,3)),this.setAttribute("normal",new ut(p,3)),this.setAttribute("uv",new ut(h,2));function v(){let b=new M,T=new M,_=0,y=(t-e)/n;for(let w=0;w<=r;w++){let L=[],P=w/r,F=P*(t-e)+e;for(let D=0;D<=s;D++){let C=D/s,U=C*l+a,B=Math.sin(U),V=Math.cos(U);T.x=F*B,T.y=-P*n+m,T.z=F*V,d.push(T.x,T.y,T.z),b.set(B,y,V).normalize(),p.push(b.x,b.y,b.z),h.push(C,1-P),L.push(g++)}x.push(L)}for(let w=0;w<s;w++)for(let L=0;L<r;L++){let P=x[L][w],F=x[L+1][w],D=x[L+1][w+1],C=x[L][w+1];(e>0||L!==0)&&(u.push(P,F,C),_+=3),(t>0||L!==r-1)&&(u.push(F,D,C),_+=3)}c.addGroup(f,_,0),f+=_}function S(b){let T=g,_=new Le,y=new M,w=0,L=b===!0?e:t,P=b===!0?1:-1;for(let D=1;D<=s;D++)d.push(0,m*P,0),p.push(0,P,0),h.push(.5,.5),g++;let F=g;for(let D=0;D<=s;D++){let U=D/s*l+a,B=Math.cos(U),V=Math.sin(U);y.x=L*V,y.y=m*P,y.z=L*B,d.push(y.x,y.y,y.z),p.push(0,P,0),_.x=B*.5+.5,_.y=V*.5*P+.5,h.push(_.x,_.y),g++}for(let D=0;D<s;D++){let C=T+D,U=F+D;b===!0?u.push(U,U+1,C):u.push(U+1,U,C),w+=3}c.addGroup(f,w,b===!0?1:2),f+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},xo=class i extends Fe{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Sl=class i extends lt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new ut(r,3)),this.setAttribute("normal",new ut(r.slice(),3)),this.setAttribute("uv",new ut(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let S=new M,b=new M,T=new M;for(let _=0;_<t.length;_+=3)h(t[_+0],S),h(t[_+1],b),h(t[_+2],T),l(S,b,T,v)}function l(v,S,b,T){let _=T+1,y=[];for(let w=0;w<=_;w++){y[w]=[];let L=v.clone().lerp(b,w/_),P=S.clone().lerp(b,w/_),F=_-w;for(let D=0;D<=F;D++)D===0&&w===_?y[w][D]=L:y[w][D]=L.clone().lerp(P,D/F)}for(let w=0;w<_;w++)for(let L=0;L<2*(_-w)-1;L++){let P=Math.floor(L/2);L%2===0?(p(y[w][P+1]),p(y[w+1][P]),p(y[w][P])):(p(y[w][P+1]),p(y[w+1][P+1]),p(y[w+1][P]))}}function c(v){let S=new M;for(let b=0;b<r.length;b+=3)S.x=r[b+0],S.y=r[b+1],S.z=r[b+2],S.normalize().multiplyScalar(v),r[b+0]=S.x,r[b+1]=S.y,r[b+2]=S.z}function u(){let v=new M;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let b=m(v)/2/Math.PI+.5,T=f(v)/Math.PI+.5;o.push(b,1-T)}g(),d()}function d(){for(let v=0;v<o.length;v+=6){let S=o[v+0],b=o[v+2],T=o[v+4],_=Math.max(S,b,T),y=Math.min(S,b,T);_>.9&&y<.1&&(S<.2&&(o[v+0]+=1),b<.2&&(o[v+2]+=1),T<.2&&(o[v+4]+=1))}}function p(v){r.push(v.x,v.y,v.z)}function h(v,S){let b=v*3;S.x=e[b+0],S.y=e[b+1],S.z=e[b+2]}function g(){let v=new M,S=new M,b=new M,T=new M,_=new Le,y=new Le,w=new Le;for(let L=0,P=0;L<r.length;L+=9,P+=6){v.set(r[L+0],r[L+1],r[L+2]),S.set(r[L+3],r[L+4],r[L+5]),b.set(r[L+6],r[L+7],r[L+8]),_.set(o[P+0],o[P+1]),y.set(o[P+2],o[P+3]),w.set(o[P+4],o[P+5]),T.copy(v).add(S).add(b).divideScalar(3);let F=m(T);x(_,P+0,v,F),x(y,P+2,S,F),x(w,P+4,b,F)}}function x(v,S,b,T){T<0&&v.x===1&&(o[S]=v.x-1),b.x===0&&b.z===0&&(o[S]=T/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function f(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var _o=class i extends Sl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Zi=class i extends lt{constructor(e=[new Le(0,-.5),new Le(.5,0),new Le(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=st(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,d=new M,p=new Le,h=new M,g=new M,x=new M,m=0,f=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,f=e[v+1].y-e[v].y,h.x=f*1,h.y=-m,h.z=f*0,x.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=e[v+1].x-e[v].x,f=e[v+1].y-e[v].y,h.x=f*1,h.y=-m,h.z=f*0,g.copy(h),h.x+=x.x,h.y+=x.y,h.z+=x.z,h.normalize(),l.push(h.x,h.y,h.z),x.copy(g)}for(let v=0;v<=t;v++){let S=n+v*u*s,b=Math.sin(S),T=Math.cos(S);for(let _=0;_<=e.length-1;_++){d.x=e[_].x*b,d.y=e[_].y,d.z=e[_].x*T,o.push(d.x,d.y,d.z),p.x=v/t,p.y=_/(e.length-1),a.push(p.x,p.y);let y=l[3*_+0]*b,w=l[3*_+1],L=l[3*_+0]*T;c.push(y,w,L)}}for(let v=0;v<t;v++)for(let S=0;S<e.length-1;S++){let b=S+v*e.length,T=b,_=b+e.length,y=b+e.length+1,w=b+1;r.push(T,_,w),r.push(y,w,_)}this.setIndex(r),this.setAttribute("position",new ut(o,3)),this.setAttribute("uv",new ut(a,2)),this.setAttribute("normal",new ut(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Ki=class i extends lt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,d=e/a,p=t/l,h=[],g=[],x=[],m=[];for(let f=0;f<u;f++){let v=f*p-o;for(let S=0;S<c;S++){let b=S*d-r;g.push(b,-v,0),x.push(0,0,1),m.push(S/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let v=0;v<a;v++){let S=v+c*f,b=v+c*(f+1),T=v+1+c*(f+1),_=v+1+c*f;h.push(S,b,_),h.push(b,T,_)}this.setIndex(h),this.setAttribute("position",new ut(g,3)),this.setAttribute("normal",new ut(x,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},bo=class i extends lt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],d=e,p=(t-e)/s,h=new M,g=new Le;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let f=r+m/n*o;h.x=d*Math.cos(f),h.y=d*Math.sin(f),l.push(h.x,h.y,h.z),c.push(0,0,1),g.x=(h.x/t+1)/2,g.y=(h.y/t+1)/2,u.push(g.x,g.y)}d+=p}for(let x=0;x<s;x++){let m=x*(n+1);for(let f=0;f<n;f++){let v=f+m,S=v,b=v+n+1,T=v+n+2,_=v+1;a.push(S,b,_),a.push(b,T,_)}}this.setIndex(a),this.setAttribute("position",new ut(l,3)),this.setAttribute("normal",new ut(c,3)),this.setAttribute("uv",new ut(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Rt=class i extends lt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],d=new M,p=new M,h=[],g=[],x=[],m=[];for(let f=0;f<=n;f++){let v=[],S=f/n,b=o+S*a,T=e*Math.cos(b),_=Math.sqrt(e*e-T*T),y=0;f===0&&o===0?y=.5/t:f===n&&l===Math.PI&&(y=-.5/t);for(let w=0;w<=t;w++){let L=w/t,P=s+L*r;d.x=-_*Math.cos(P),d.y=T,d.z=_*Math.sin(P),g.push(d.x,d.y,d.z),p.copy(d).normalize(),x.push(p.x,p.y,p.z),m.push(L+y,1-S),v.push(c++)}u.push(v)}for(let f=0;f<n;f++)for(let v=0;v<t;v++){let S=u[f][v+1],b=u[f][v],T=u[f+1][v],_=u[f+1][v+1];(f!==0||o>0)&&h.push(S,b,_),(f!==n-1||l<Math.PI)&&h.push(b,T,_)}this.setIndex(h),this.setAttribute("position",new ut(g,3)),this.setAttribute("normal",new ut(x,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Yn=class i extends lt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],d=[],p=new M,h=new M,g=new M;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let f=0;f<=s;f++){let v=f/s*r;h.x=(e+t*Math.cos(m))*Math.cos(v),h.y=(e+t*Math.cos(m))*Math.sin(v),h.z=t*Math.sin(m),c.push(h.x,h.y,h.z),p.x=e*Math.cos(v),p.y=e*Math.sin(v),g.subVectors(h,p).normalize(),u.push(g.x,g.y,g.z),d.push(f/s),d.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let f=(s+1)*x+m-1,v=(s+1)*(x-1)+m-1,S=(s+1)*(x-1)+m,b=(s+1)*x+m;l.push(f,v,b),l.push(v,S,b)}this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(u,3)),this.setAttribute("uv",new ut(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Ys(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Nf(s))s.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Nf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function fn(i){let e={};for(let t=0;t<i.length;t++){let n=Ys(i[t]);for(let s in n)e[s]=n[s]}return e}function Nf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Vg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Nh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var Mp={clone:Ys,merge:fn},Gg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,it=class extends $i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gg,this.fragmentShader=Hg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ys(e.uniforms),this.uniformsGroups=Vg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new We().setHex(s.value);break;case"v2":this.uniforms[n].value=new Le().fromArray(s.value);break;case"v3":this.uniforms[n].value=new M().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Pe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ue().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Me().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ml=class extends it{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var wl=class extends $i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Tl=class extends $i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function vr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Qa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var fs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Al=class extends fs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ih,endingEnd:ih}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case sh:r=e,a=2*t-n;break;case rh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case sh:o=e,l=2*n-t;break;case rh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,h=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,f=-p*m+2*p*x-p*g,v=(1+p)*m+(-1.5-2*p)*x+(-.5+p)*g+1,S=(-1-h)*m+(1.5+h)*x+.5*g,b=h*m-h*x;for(let T=0;T!==a;++T)r[T]=f*o[u+T]+v*o[c+T]+S*o[l+T]+b*o[d+T];return r}},El=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),d=1-u;for(let p=0;p!==a;++p)r[p]=o[c+p]*d+o[l+p]*u;return r}},Rl=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Cl=class extends fs{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let g=(n-t)/(s-t),x=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*g;return r}let p=a*2,h=e-1;for(let g=0;g!==a;++g){let x=o[c+g],m=o[l+g],f=h*p+g*2,v=d[f],S=d[f+1],b=e*p+g*2,T=u[b],_=u[b+1],y=qg(n,t,v,T,s);r[g]=wp(y,x,S,_,m)}return r}};function wp(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Wg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function qg(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=wp(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Wg(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var In=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vr(t,this.TimeBufferType),this.values=vr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vr(e.times,Array),values:vr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Qa(e.settings)&&(n.settings={inTangents:vr(e.settings.inTangents,Array),outTangents:vr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new El(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Cl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case oo:t=this.InterpolantFactoryMethodDiscrete;break;case dl:t=this.InterpolantFactoryMethodLinear;break;case nl:t=this.InterpolantFactoryMethodSmooth;break;case nh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oo;case this.InterpolantFactoryMethodLinear:return dl;case this.InterpolantFactoryMethodSmooth:return nl;case this.InterpolantFactoryMethodBezier:return nh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Qa(this.settings)&&(Uf(this.settings.inTangents,e),Uf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Qa(this.settings)&&(Ff(this.settings.inTangents,e),Ff(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(He("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(He("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){He("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){He("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&vg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){He("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===nl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*n,p=d-n,h=d+n;for(let g=0;g!==n;++g){let x=t[d+g];if(x!==t[p+g]||x!==t[h+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,p=o*n;for(let h=0;h!==n;++h)t[p+h]=t[d+h]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Qa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Uf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Ff(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=dl;var ps=class extends In{constructor(e,t,n){super(e,t,n)}};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=oo;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Pl=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};Pl.prototype.ValueTypeName="color";var Il=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};Il.prototype.ValueTypeName="number";var Ll=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Oe.slerpFlat(r,0,o,c-a,o,c,l);return r}},So=class extends In{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ll(this.times,this.values,this.getValueSize(),e)}};So.prototype.ValueTypeName="quaternion";So.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends In{constructor(e,t,n){super(e,t,n)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=oo;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Dl=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};Dl.prototype.ValueTypeName="vector";var Nl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,p=c.length;d<p;d+=2){let h=c[d],g=c[d+1];if(h.global&&(h.lastIndex=0),h.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Tp=new Nl,Ul=class{constructor(e){this.manager=e!==void 0?e:Tp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ul.DEFAULT_MATERIAL_NAME="__DEFAULT";var ja=new M,el=new Oe,_i=new M,Mo=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ja,el,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ja,el,_i.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ja,el,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ja,el,_i.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},hs=new M,kf=new Le,Of=new Le,yn=class extends Mo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Lu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fl*2*Math.atan(Math.tan(Lu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hs.x,hs.y).multiplyScalar(-e/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hs.x,hs.y).multiplyScalar(-e/hs.z)}getViewSize(e,t){return this.getViewBounds(e,kf,Of),t.subVectors(Of,kf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Lu*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var gs=class extends Mo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Rr=class extends lt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var yr=-90,xr=1,Cr=class extends Nt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(yr,xr,e,t);s.layers=this.layers,this.add(s);let r=new yn(yr,xr,e,t);r.layers=this.layers,this.add(r);let o=new yn(yr,xr,e,t);o.layers=this.layers,this.add(o);let a=new yn(yr,xr,e,t);a.layers=this.layers,this.add(a);let l=new yn(yr,xr,e,t);l.layers=this.layers,this.add(l);let c=new yn(yr,xr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===co)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,d=e.getRenderTarget(),p=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,p,h),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Fl=class extends yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Uh="\\[\\]\\.:\\/",Xg=new RegExp("["+Uh+"]","g"),Fh="[^"+Uh+"]",$g="[^"+Uh.replace("\\.","")+"]",Yg=/((?:WC+[\/:])*)/.source.replace("WC",Fh),Zg=/(WCOD+)?/.source.replace("WCOD",$g),Kg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fh),Jg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fh),Qg=new RegExp("^"+Yg+Zg+Kg+Jg+"$"),jg=["material","materials","bones","map"],tl=["__proto__","constructor","prototype"],ah=class{constructor(e,t,n){let s=n||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Xg,"")}static parseTrackName(e){let t=Qg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);jg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(tl.includes(n)||tl.includes(t.objectIndex)||tl.includes(s)||tl.includes(r)){He("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){He("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){He("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){He("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){He("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){He("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;He("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){He("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=ah;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var HS=new Float32Array(1);var lh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function kh(i,e,t,n){let s=ev(n);switch(t){case Rh:return i*e;case Lr:return i*e/s.components*s.byteLength;case Vl:return i*e/s.components*s.byteLength;case ys:return i*e*2/s.components*s.byteLength;case Gl:return i*e*2/s.components*s.byteLength;case Ch:return i*e*3/s.components*s.byteLength;case Ut:return i*e*4/s.components*s.byteLength;case Hl:return i*e*4/s.components*s.byteLength;case Eo:case Ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Co:case Po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ql:case $l:return Math.max(i,16)*Math.max(e,8)/4;case Wl:case Xl:return Math.max(i,8)*Math.max(e,8)/2;case Yl:case Zl:case Jl:case Ql:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Kl:case Io:case jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ec:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case nc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ic:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case sc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case rc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case oc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ac:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case lc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case cc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case uc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case hc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case dc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case fc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case pc:case mc:case gc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case vc:case yc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Lo:case xc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ev(i){switch(i){case _n:case wh:return{byteLength:1,components:1};case Ir:case Th:case tn:return{byteLength:2,components:1};case Bl:case zl:return{byteLength:2,components:4};case Ln:case Ol:case en:return{byteLength:4,components:1};case Ah:case Eh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function $p(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function lv(i){let e=new WeakMap;function t(l,c){let u=l.array,d=l.usage,p=u.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,u,d),l.onUploadCallback();let g;if(u instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=i.HALF_FLOAT;else if(u instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=i.SHORT;else if(u instanceof Uint32Array)g=i.UNSIGNED_INT;else if(u instanceof Int32Array)g=i.INT;else if(u instanceof Int8Array)g=i.BYTE;else if(u instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,c,u){let d=c.array,p=c.updateRanges;if(i.bindBuffer(u,l),p.length===0)i.bufferSubData(u,0,d);else{p.sort(s);let h=0;for(let g=1;g<p.length;g++){let x=p[h],m=p[g];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++h,p[h]=m)}p.length=h+1;for(let g=0,x=p.length;g<x;g++){let m=p[g];i.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var cv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,uv=`#ifdef USE_ALPHAHASH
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
#endif`,hv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mv=`#ifdef USE_AOMAP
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
#endif`,gv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vv=`#ifdef USE_BATCHING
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
#endif`,yv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_v=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sv=`#ifdef USE_IRIDESCENCE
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
#endif`,Mv=`#ifdef USE_BUMPMAP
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
#endif`,wv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Av=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ev=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Pv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Iv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Lv=`#define PI 3.141592653589793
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
} // validated`,Dv=`vec3 transformedNormal = objectNormal;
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
#endif`,Nv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Uv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ov="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zv=`#ifdef USE_ENVMAP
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
#endif`,Vv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Gv=`#ifdef USE_ENVMAP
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
#endif`,Hv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wv=`#ifdef USE_ENVMAP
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
#endif`,qv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$v=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zv=`#ifdef USE_GRADIENTMAP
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
}`,Kv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ey=`#ifdef USE_ANISOTROPY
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
#endif`,ty=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ny=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,iy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ry=`PhysicalMaterial material;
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
#endif`,oy=`uniform sampler2D dfgLUT;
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
}`,ay=`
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
#endif`,ly=`#if defined( RE_IndirectDiffuse )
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
#endif`,cy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,uy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,hy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,py=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,my=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yy=`#if defined( USE_POINTS_UV )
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
#endif`,xy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_y=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,by=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sy=`#if defined( USE_MORPHCOLORS )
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
#endif`,My=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wy=`#ifdef USE_MORPHTARGETS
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
#endif`,Ty=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ay=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ey=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ry=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Py=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Iy=`#ifdef USE_NORMALMAP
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
#endif`,Ly=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ny=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Uy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ky=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Oy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,By=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$y=`float getShadowMask() {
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
}`,Yy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zy=`#ifdef USE_SKINNING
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
#endif`,Ky=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jy=`#ifdef USE_SKINNING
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
#endif`,Qy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ex=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nx=`#ifdef USE_TRANSMISSION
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
#endif`,ix=`#ifdef USE_TRANSMISSION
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
#endif`,sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ax=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cx=`uniform sampler2D t2D;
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
}`,ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hx=`uniform float backgroundBlurriness;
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
}`,dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,px=`#include <common>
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
}`,mx=`#if DEPTH_PACKING == 3200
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
}`,gx=`#define DISTANCE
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
}`,vx=`#define DISTANCE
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
}`,yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_x=`uniform float scale;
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
}`,bx=`uniform vec3 diffuse;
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
}`,Sx=`#include <common>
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
}`,Mx=`uniform vec3 diffuse;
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
}`,wx=`#define LAMBERT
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
}`,Tx=`#define LAMBERT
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
}`,Ax=`#define MATCAP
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
}`,Ex=`#define MATCAP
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
}`,Rx=`#define NORMAL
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
}`,Cx=`#define NORMAL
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
}`,Px=`#define PHONG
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
}`,Ix=`#define PHONG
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
}`,Lx=`#define STANDARD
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
}`,Dx=`#define STANDARD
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
}`,Nx=`#define TOON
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
}`,Ux=`#define TOON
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
}`,Fx=`uniform float size;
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
}`,kx=`uniform vec3 diffuse;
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
}`,Ox=`#include <common>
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
}`,Bx=`uniform vec3 color;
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
}`,zx=`uniform float rotation;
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
}`,Vx=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:cv,alphahash_pars_fragment:uv,alphamap_fragment:hv,alphamap_pars_fragment:dv,alphatest_fragment:fv,alphatest_pars_fragment:pv,aomap_fragment:mv,aomap_pars_fragment:gv,batching_pars_vertex:vv,batching_vertex:yv,begin_vertex:xv,beginnormal_vertex:_v,bsdfs:bv,iridescence_fragment:Sv,bumpmap_pars_fragment:Mv,clipping_planes_fragment:wv,clipping_planes_pars_fragment:Tv,clipping_planes_pars_vertex:Av,clipping_planes_vertex:Ev,color_fragment:Rv,color_pars_fragment:Cv,color_pars_vertex:Pv,color_vertex:Iv,common:Lv,defaultnormal_vertex:Dv,displacementmap_pars_vertex:Nv,displacementmap_vertex:Uv,emissivemap_fragment:Fv,emissivemap_pars_fragment:kv,colorspace_fragment:Ov,colorspace_pars_fragment:Bv,envmap_fragment:zv,envmap_common_pars_fragment:Vv,envmap_pars_fragment:Gv,envmap_pars_vertex:Hv,envmap_physical_pars_fragment:ey,envmap_vertex:Wv,fog_vertex:qv,fog_pars_vertex:Xv,fog_fragment:$v,fog_pars_fragment:Yv,gradientmap_pars_fragment:Zv,lightmap_pars_fragment:Kv,lights_lambert_fragment:Jv,lights_lambert_pars_fragment:Qv,lights_pars_begin:jv,lights_toon_fragment:ty,lights_toon_pars_fragment:ny,lights_phong_fragment:iy,lights_phong_pars_fragment:sy,lights_physical_fragment:ry,lights_physical_pars_fragment:oy,lights_fragment_begin:ay,lights_fragment_maps:ly,lights_fragment_end:cy,lightprobes_pars_fragment:uy,logdepthbuf_fragment:hy,logdepthbuf_pars_fragment:dy,logdepthbuf_pars_vertex:fy,logdepthbuf_vertex:py,map_fragment:my,map_pars_fragment:gy,map_particle_fragment:vy,map_particle_pars_fragment:yy,metalnessmap_fragment:xy,metalnessmap_pars_fragment:_y,morphinstance_vertex:by,morphcolor_vertex:Sy,morphnormal_vertex:My,morphtarget_pars_vertex:wy,morphtarget_vertex:Ty,normal_fragment_begin:Ay,normal_fragment_maps:Ey,normal_pars_fragment:Ry,normal_pars_vertex:Cy,normal_vertex:Py,normalmap_pars_fragment:Iy,clearcoat_normal_fragment_begin:Ly,clearcoat_normal_fragment_maps:Dy,clearcoat_pars_fragment:Ny,iridescence_pars_fragment:Uy,opaque_fragment:Fy,packing:ky,premultiplied_alpha_fragment:Oy,project_vertex:By,dithering_fragment:zy,dithering_pars_fragment:Vy,roughnessmap_fragment:Gy,roughnessmap_pars_fragment:Hy,shadowmap_pars_fragment:Wy,shadowmap_pars_vertex:qy,shadowmap_vertex:Xy,shadowmask_pars_fragment:$y,skinbase_vertex:Yy,skinning_pars_vertex:Zy,skinning_vertex:Ky,skinnormal_vertex:Jy,specularmap_fragment:Qy,specularmap_pars_fragment:jy,tonemapping_fragment:ex,tonemapping_pars_fragment:tx,transmission_fragment:nx,transmission_pars_fragment:ix,uv_pars_fragment:sx,uv_pars_vertex:rx,uv_vertex:ox,worldpos_vertex:ax,background_vert:lx,background_frag:cx,backgroundCube_vert:ux,backgroundCube_frag:hx,cube_vert:dx,cube_frag:fx,depth_vert:px,depth_frag:mx,distance_vert:gx,distance_frag:vx,equirect_vert:yx,equirect_frag:xx,linedashed_vert:_x,linedashed_frag:bx,meshbasic_vert:Sx,meshbasic_frag:Mx,meshlambert_vert:wx,meshlambert_frag:Tx,meshmatcap_vert:Ax,meshmatcap_frag:Ex,meshnormal_vert:Rx,meshnormal_frag:Cx,meshphong_vert:Px,meshphong_frag:Ix,meshphysical_vert:Lx,meshphysical_frag:Dx,meshtoon_vert:Nx,meshtoon_frag:Ux,points_vert:Fx,points_frag:kx,shadow_vert:Ox,shadow_frag:Bx,sprite_vert:zx,sprite_frag:Vx},Oo=class extends Vt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new go(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Te(5,5,5),r=new it({name:"CubemapFromEquirect",uniforms:Ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gt,blending:Ji});r.uniforms.tEquirect.value=t;let o=new Ze(s,r),a=t.minFilter;return t.minFilter===Kn&&(t.minFilter=yt),new Cr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},wc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Cr(1,10,null),this._boxMesh=new Ze(new Te(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Qi||e.mapping===vs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ep(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ap(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ep(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ap(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Tc(i,e,t){return new Oo(i,{minFilter:Kn,generateMipmaps:e,type:tn,colorSpace:ao,depthBuffer:t})}function Nr(i,e,t){return new it({name:i,uniforms:e,vertexShader:et.cube_vert,fragmentShader:t,side:Gt,blending:Ji,depthTest:!1,depthWrite:!1})}function Ap(i){return Nr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ep(i){return Nr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Gx=256,Rp=256,Hx=512,zh=class{constructor(e){this._cubeMapGenerator=new wc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(bc(6/r),16),Gx),a=Math.min(2*o,Rp),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Tc(o,!1,!1),n.texture.minFilter=yt);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Wx());let p=this._blurMaterial.uniforms;return p.envMap.value=d.texture,p.falloff.value=-.5/(u*u),p.level.value=Math.log2(d.width/a),p.sourceSize.value=a,p.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Qi||e.mapping===vs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(bc(s),Rp),Hx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Tc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Wx(){return Nr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var _e={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},Ii={basic:{uniforms:fn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:fn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:fn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:fn([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:fn([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new We(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:fn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:fn([_e.points,_e.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:fn([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:fn([_e.common,_e.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:fn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:fn([_e.sprite,_e.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:fn([_e.common,_e.displacementmap,{referencePosition:{value:new M},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:fn([_e.lights,_e.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Ii.physical={uniforms:fn([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var Sc={r:0,b:0,g:0},qx=new Me,Yp=new Ue;Yp.set(-1,0,0,0,1,0,0,0,1);function Xx(i,e,t,n,s,r){let o=new We(0),a=s===!0?0:1,l,c,u=null,d=0,p=null,h=new WeakMap,g=null;function x(T){let _=T.isScene===!0?T.background:null;if(_&&_.isTexture){let y=_.mapping;(y===Qi||y===vs||y===To||y===Ao)&&T.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=m(T):_=e.get(_)}return _}function m(T){let _=T.background,y=h.get(T);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},h.set(T,y));let w=T.backgroundBlurriness;if(y.texture!==_||y.version!==_.pmremVersion||y.blurriness!==w){let L=_.image;if(!(L&&(_.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;g===null&&(g=new zh(i)),y.renderTarget=g.fromTexture(_,w,y.renderTarget),y.texture!==_&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),_.addEventListener("dispose",y.onTextureDispose),y.texture=_),y.version=_.pmremVersion,y.blurriness=w}return y.renderTarget.texture}function f(T){let _=!1,y=x(T);y===null?S(o,a):y&&y.isColor&&(S(y,1),_=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(T,_){let y=x(_);y&&y.isCubeTexture?(c===void 0&&(c=new Ze(new Te(1,1,1),new it({name:"BackgroundCubeMaterial",uniforms:Ys(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,L,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(qx.makeRotationFromEuler(_.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Yp),c.material.toneMapped=ot.getTransfer(y.colorSpace)!==vt,(u!==y||d!==y.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,p=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Ze(new Ki(2,2),new it({name:"BackgroundMaterial",uniforms:Ys(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ot.getTransfer(y.colorSpace)!==vt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,p=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function S(T,_){T.getRGB(Sc,Nh(i)),t.buffers.color.setClear(Sc.r,Sc.g,Sc.b,_,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(T,_=1){o.set(T),a=_,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,S(o,a)},render:f,addToRenderList:v,dispose:b}}function $x(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(F,D,C,U,B){let V=!1,O=d(F,U,C,D);r!==O&&(r=O,c(r.object)),V=h(F,U,C,B),V&&g(F,U,C,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,b(F,D,C,U),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function u(F){return i.deleteVertexArray(F)}function d(F,D,C,U){let B=U.wireframe===!0,V=n[D.id];V===void 0&&(V={},n[D.id]=V);let O=F.isInstancedMesh===!0?F.id:0,G=V[O];G===void 0&&(G={},V[O]=G);let H=G[C.id];H===void 0&&(H={},G[C.id]=H);let Y=H[B];return Y===void 0&&(Y=p(l()),H[B]=Y),Y}function p(F){let D=[],C=[],U=[];for(let B=0;B<t;B++)D[B]=0,C[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:C,attributeDivisors:U,object:F,attributes:{},index:null}}function h(F,D,C,U){let B=r.attributes,V=D.attributes,O=0,G=C.getAttributes();for(let H in G)if(G[H].location>=0){let oe=B[H],Se=V[H];if(Se===void 0&&(H==="instanceMatrix"&&F.instanceMatrix&&(Se=F.instanceMatrix),H==="instanceColor"&&F.instanceColor&&(Se=F.instanceColor)),oe===void 0||oe.attribute!==Se||Se&&oe.data!==Se.data)return!0;O++}return r.attributesNum!==O||r.index!==U}function g(F,D,C,U){let B={},V=D.attributes,O=0,G=C.getAttributes();for(let H in G)if(G[H].location>=0){let oe=V[H];oe===void 0&&(H==="instanceMatrix"&&F.instanceMatrix&&(oe=F.instanceMatrix),H==="instanceColor"&&F.instanceColor&&(oe=F.instanceColor));let Se={};Se.attribute=oe,oe&&oe.data&&(Se.data=oe.data),B[H]=Se,O++}r.attributes=B,r.attributesNum=O,r.index=U}function x(){let F=r.newAttributes;for(let D=0,C=F.length;D<C;D++)F[D]=0}function m(F){f(F,0)}function f(F,D){let C=r.newAttributes,U=r.enabledAttributes,B=r.attributeDivisors;C[F]=1,U[F]===0&&(i.enableVertexAttribArray(F),U[F]=1),B[F]!==D&&(i.vertexAttribDivisor(F,D),B[F]=D)}function v(){let F=r.newAttributes,D=r.enabledAttributes;for(let C=0,U=D.length;C<U;C++)D[C]!==F[C]&&(i.disableVertexAttribArray(C),D[C]=0)}function S(F,D,C,U,B,V,O){O===!0?i.vertexAttribIPointer(F,D,C,B,V):i.vertexAttribPointer(F,D,C,U,B,V)}function b(F,D,C,U){x();let B=U.attributes,V=C.getAttributes(),O=D.defaultAttributeValues;for(let G in V){let H=V[G];if(H.location>=0){let Y=B[G];if(Y===void 0&&(G==="instanceMatrix"&&F.instanceMatrix&&(Y=F.instanceMatrix),G==="instanceColor"&&F.instanceColor&&(Y=F.instanceColor)),Y!==void 0){let oe=Y.normalized,Se=Y.itemSize,$e=e.get(Y);if($e===void 0)continue;let Q=$e.buffer,ce=$e.type,xe=$e.bytesPerElement,Ce=ce===i.INT||ce===i.UNSIGNED_INT||Y.gpuType===Ol;if(Y.isInterleavedBufferAttribute){let me=Y.data,Be=me.isInterleavedBuffer===!0?me.stride:me.itemSize,Qe=Y.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let we=0;we<H.locationSize;we++)f(H.location+we,me.meshPerAttribute);F.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let we=0;we<H.locationSize;we++)m(H.location+we);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let we=0;we<H.locationSize;we++)S(H.location+we,Se/H.locationSize,ce,oe,Be*xe,(Qe+Se/H.locationSize*we)*xe,Ce)}else{if(Y.isInstancedBufferAttribute){for(let me=0;me<H.locationSize;me++)f(H.location+me,Y.meshPerAttribute);F.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let me=0;me<H.locationSize;me++)m(H.location+me);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let me=0;me<H.locationSize;me++)S(H.location+me,Se/H.locationSize,ce,oe,Se*xe,Se/H.locationSize*me*xe,Ce)}}else if(O!==void 0){let oe=O[G];if(oe!==void 0)switch(oe.length){case 2:i.vertexAttrib2fv(H.location,oe);break;case 3:i.vertexAttrib3fv(H.location,oe);break;case 4:i.vertexAttrib4fv(H.location,oe);break;default:i.vertexAttrib1fv(H.location,oe)}}}}v()}function T(){L();for(let F in n){let D=n[F];for(let C in D){let U=D[C];for(let B in U){let V=U[B];for(let O in V)u(V[O].object),delete V[O];delete U[B]}}delete n[F]}}function _(F){if(n[F.id]===void 0)return;let D=n[F.id];for(let C in D){let U=D[C];for(let B in U){let V=U[B];for(let O in V)u(V[O].object),delete V[O];delete U[B]}}delete n[F.id]}function y(F){for(let D in n){let C=n[D];for(let U in C){let B=C[U];if(B[F.id]===void 0)continue;let V=B[F.id];for(let O in V)u(V[O].object),delete V[O];delete B[F.id]}}}function w(F){for(let D in n){let C=n[D],U=F.isInstancedMesh===!0?F.id:0,B=C[U];if(B!==void 0){for(let V in B){let O=B[V];for(let G in O)u(O[G].object),delete O[G];delete B[V]}delete C[U],Object.keys(C).length===0&&delete n[D]}}}function L(){P(),o=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:P,dispose:T,releaseStatesOfGeometry:_,releaseStatesOfObject:w,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Yx(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let p=0;for(let h=0;h<u;h++)p+=c[h];t.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Zx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==Ut&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let w=y===tn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==_n&&y!==en&&!w&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(ze("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:b,maxSamples:T,samples:_}}function Kx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new li,a=new Ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let h=d.length!==0||p||n!==0||s;return s=p,n=d.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){t=u(d,p,0)},this.setState=function(d,p,h){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,f=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let v=r?0:n,S=v*4,b=f.clippingState||null;l.value=b,b=u(g,p,S,h);for(let T=0;T!==S;++T)b[T]=t[T];f.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,p,h,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let f=h+x*4,v=p.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<f)&&(m=new Float32Array(f));for(let S=0,b=h;S!==x;++S,b+=4)o.copy(d[S]).applyMatrix4(v,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var Cp=256,Jx=3,Qx=20,Zp=256,Kp=16,jx=3,e_=new M,t_=new We,Ac=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new wc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=e_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,p=l.autoClearColor,h=l.autoClearDepth,g=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(t_));let m=new Cr(n,s,u);return m.position.copy(a),m.update(l,e),l.autoClear=d,l.autoClearColor=p,l.autoClearDepth=h,l.autoClearStencil=g,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Cp,bc(e))}_fromTexture(e,t){e.mapping===Qi||e.mapping===vs?this._setSize(e.image.length===0?Cp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Tc(e,!1,!1),n=Math.log2(e)-Jx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Tc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=n_(),this._integrationMaterial=i_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Kp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-jx)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Zp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=s_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function n_(){return Nr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zp}u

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
	`)}function i_(){return Nr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Kp}},`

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
	`)}function s_(){return Nr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Qx}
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
	`)}function r_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(p,h=!1){return p==null?null:h?o(p):r(p)}function r(p){if(p&&p.isTexture){let h=p.mapping;if(h===To||h===Ao)if(e.has(p)){let g=e.get(p).texture;return a(g,p.mapping)}else{let g=p.image;if(g&&g.height>0){let x=new Oo(g.height);return x.fromEquirectangularTexture(i,p),e.set(p,x),p.addEventListener("dispose",c),a(x.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let h=p.mapping,g=h===To||h===Ao,x=h===Qi||h===vs;if(g||x){let m=t.get(p),f=m!==void 0?m.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==f)return n===null&&(n=new Ac(i)),m=g?n.fromEquirectangular(p,m):n.fromCubemap(p,m),m.texture.pmremVersion=p.pmremVersion,t.set(p,m),m.texture;if(m!==void 0)return m.texture;{let v=p.image;return g&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new Ac(i)),m=g?n.fromEquirectangular(p):n.fromCubemap(p),m.texture.pmremVersion=p.pmremVersion,t.set(p,m),p.addEventListener("dispose",u),m.texture):null}}}return p}function a(p,h){return h===To?p.mapping=Qi:h===Ao&&(p.mapping=vs),p}function l(p){let h=0,g=6;for(let x=0;x<g;x++)p[x]!==void 0&&h++;return h===g}function c(p){let h=p.target;h.removeEventListener("dispose",c);let g=e.get(h);g!==void 0&&(e.delete(h),g.dispose())}function u(p){let h=p.target;h.removeEventListener("dispose",u);let g=t.get(h);g!==void 0&&(t.delete(h),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function o_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&bi("WebGLRenderer: "+n+" extension not supported."),s}}}function a_(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let x=r.get(g);x&&(e.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function u(g){let x=g.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function d(g){let x=g.index,m=g.attributes.position,f=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,S=m.count>=65535?Gs:Vs,b=new S(Math.ceil(v/3)*6,1),T=b.array;if(x!==null){let y=x.array;f=x.version;for(let w=0,L=0;w<v;w+=3){let P=y[w+0],F=y[w+1],D=y[w+2];T[L++]=P,T[L++]=F,T[L++]=F,T[L++]=D,T[L++]=D,T[L++]=P}}else{f=m.version;for(let y=0,w=0;y<v;y+=3){let L=y+0,P=y+1,F=y+2;T[w++]=L,T[w++]=P,T[w++]=P,T[w++]=F,T[w++]=F,T[w++]=L}}b.version=f;let _=r.get(g);_&&e.remove(_),r.set(g,b)}function p(g){let x=r.get(g);if(x){let m=g.index;m!==null&&x.version<m.version&&d(g)}else d(g);return r.get(g)}function h(){for(let g in s){let x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:p,dispose:h}}function l_(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*o),t.update(p,n,1)}function c(d,p,h){h!==0&&(i.drawElementsInstanced(n,p,r,d*o,h),t.update(p,n,h))}function u(d,p,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,h);let x=0;for(let m=0;m<h;m++)x+=p[m];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function c_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:He("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function u_(i,e,t){let n=new WeakMap,s=new Pe;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,p=n.get(a);if(p===void 0||p.count!==d){let L=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",L)};p!==void 0&&p.texture.dispose();let h=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],S=0;h===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let b=a.attributes.position.count*S,T=1;b>e.maxTextureSize&&(T=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let _=new Float32Array(b*T*4*d),y=new ho(_,b,T,d);y.type=en,y.needsUpdate=!0;let w=S*4;for(let P=0;P<d;P++){let F=m[P],D=f[P],C=v[P],U=b*T*4*P;for(let B=0;B<F.count;B++){let V=B*w;h===!0&&(s.fromBufferAttribute(F,B),_[U+V+0]=s.x,_[U+V+1]=s.y,_[U+V+2]=s.z,_[U+V+3]=0),g===!0&&(s.fromBufferAttribute(D,B),_[U+V+4]=s.x,_[U+V+5]=s.y,_[U+V+6]=s.z,_[U+V+7]=0),x===!0&&(s.fromBufferAttribute(C,B),_[U+V+8]=s.x,_[U+V+9]=s.y,_[U+V+10]=s.z,_[U+V+11]=C.itemSize===4?s.w:1)}}p={count:d,texture:y,size:new Le(b,T)},n.set(a,p),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let h=0;for(let x=0;x<c.length;x++)h+=c[x];let g=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function h_(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,d=c.geometry,p=e.get(c,d);if(r.get(p)!==u&&(e.update(p),r.set(p,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let h=c.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return p}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var d_={[mh]:"LINEAR_TONE_MAPPING",[gh]:"REINHARD_TONE_MAPPING",[vh]:"CINEON_TONE_MAPPING",[yh]:"ACES_FILMIC_TONE_MAPPING",[_h]:"AGX_TONE_MAPPING",[bh]:"NEUTRAL_TONE_MAPPING",[xh]:"CUSTOM_TONE_MAPPING"};function f_(i,e,t,n,s,r){let o=new Vt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new lt;u.setAttribute("position",new ut([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ut([0,2,0,0,2,0],2));let d=new Ml({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new Ze(u,d),h=new gs(-1,1,1,-1,0,1),g=null,x=null,m=!1,f,v=null,S=[],b=!1,T=performance.now();this.setSize=function(_,y){o.setSize(_,y),a!==null&&a.setSize(_,y),l!==null&&l.setSize(_,y);for(let w=0;w<S.length;w++){let L=S[w];L.setSize&&L.setSize(_,y)}},this.setEffects=function(_){S=_,b=S.length>0&&S[0].isRenderPass===!0;let y=o.width,w=o.height;S.length>0&&a===null&&(a=new Vt(y,w,{type:tn,depthBuffer:!1,stencilBuffer:!1}),l=new Vt(y,w,{type:tn,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&S.some(P=>P.needsDepthTexture===!0);L!==(o.depthTexture!==null)&&(L===!0&&c===null&&(c=new Pn(y,w),r===!0&&(c.format=Ci,c.type=$s)),o.dispose(),o.depthTexture=L?c:null,o.resolveDepthBuffer=L,o.storeMultisampledDepthBuffer=L);for(let P=0;P<S.length;P++){let F=S[P];F.setSize&&F.setSize(y,w),L&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(_,y){if(m||_.toneMapping===Zn&&S.length===0)return!1;if(v=y,y!==null){let w=y.width,L=y.height;(o.width!==w||o.height!==L)&&this.setSize(w,L)}return b===!1&&_.setRenderTarget(o),f=_.toneMapping,_.toneMapping=Zn,!0},this.hasRenderPass=function(){return b},this.end=function(_){_.toneMapping=f,m=!0;let y=performance.now(),w=(y-T)/1e3;T=y;let L=o,P=a;for(let F=0;F<S.length;F++){let D=S[F];D.enabled!==!1&&(D.render(_,P,L,w),D.needsSwap!==!1&&(L=P,P=P===a?l:a))}if(g!==_.outputColorSpace||x!==_.toneMapping){g=_.outputColorSpace,x=_.toneMapping,d.defines={},ot.getTransfer(g)===vt&&(d.defines.SRGB_TRANSFER="");let F=d_[x];F&&(d.defines[F]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=L.texture,_.setRenderTarget(v),_.render(p,h),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Jp=new Qt,Qp=new Pn(1,1),jp=new vo(1),em=new ho,tm=new gl,nm=new go,Pp=[],Ip=[],Lp=new Float32Array(16),Dp=new Float32Array(9),Np=new Float32Array(4);function Ur(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Pp[s];if(r===void 0&&(r=new Float32Array(s),Pp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function $t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Rc(i,e){let t=Ip[e];t===void 0&&(t=new Int32Array(e),Ip[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function p_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function m_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2fv(this.addr,e),Yt(t,e)}}function g_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;i.uniform3fv(this.addr,e),Yt(t,e)}}function v_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4fv(this.addr,e),Yt(t,e)}}function y_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if($t(t,n))return;Np.set(n),i.uniformMatrix2fv(this.addr,!1,Np),Yt(t,n)}}function x_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if($t(t,n))return;Dp.set(n),i.uniformMatrix3fv(this.addr,!1,Dp),Yt(t,n)}}function __(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if($t(t,n))return;Lp.set(n),i.uniformMatrix4fv(this.addr,!1,Lp),Yt(t,n)}}function b_(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function S_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2iv(this.addr,e),Yt(t,e)}}function M_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3iv(this.addr,e),Yt(t,e)}}function w_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4iv(this.addr,e),Yt(t,e)}}function T_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function A_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2uiv(this.addr,e),Yt(t,e)}}function E_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3uiv(this.addr,e),Yt(t,e)}}function R_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4uiv(this.addr,e),Yt(t,e)}}function Cc(i){return i.version===0&&(i.compareFunction=Ih,i.needsUpdate=!0),i}function C_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Cc(Qp):r=Jp,t.setTexture2D(e||r,s)}function P_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||tm,s)}function I_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Cc(jp):r=nm,t.setTextureCube(e||r,s)}function L_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||em,s)}function D_(i){switch(i){case 5126:return p_;case 35664:return m_;case 35665:return g_;case 35666:return v_;case 35674:return y_;case 35675:return x_;case 35676:return __;case 5124:case 35670:return b_;case 35667:case 35671:return S_;case 35668:case 35672:return M_;case 35669:case 35673:return w_;case 5125:return T_;case 36294:return A_;case 36295:return E_;case 36296:return R_;case 35678:case 36198:case 36298:case 36306:case 35682:return C_;case 35679:case 36299:case 36307:return P_;case 35680:case 36300:case 36308:case 36293:return I_;case 36289:case 36303:case 36311:case 36292:return L_}}function N_(i,e){i.uniform1fv(this.addr,e)}function U_(i,e){let t=Ur(e,this.size,2);i.uniform2fv(this.addr,t)}function F_(i,e){let t=Ur(e,this.size,3);i.uniform3fv(this.addr,t)}function k_(i,e){let t=Ur(e,this.size,4);i.uniform4fv(this.addr,t)}function O_(i,e){let t=Ur(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function B_(i,e){let t=Ur(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function z_(i,e){let t=Ur(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function V_(i,e){i.uniform1iv(this.addr,e)}function G_(i,e){i.uniform2iv(this.addr,e)}function H_(i,e){i.uniform3iv(this.addr,e)}function W_(i,e){i.uniform4iv(this.addr,e)}function q_(i,e){i.uniform1uiv(this.addr,e)}function X_(i,e){i.uniform2uiv(this.addr,e)}function $_(i,e){i.uniform3uiv(this.addr,e)}function Y_(i,e){i.uniform4uiv(this.addr,e)}function Z_(i,e,t){let n=this.cache,s=e.length,r=Rc(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Cc(Qp):o=Jp;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function K_(i,e,t){let n=this.cache,s=e.length,r=Rc(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||tm,r[o])}function J_(i,e,t){let n=this.cache,s=e.length,r=Rc(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Cc(jp):o=nm;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Q_(i,e,t){let n=this.cache,s=e.length,r=Rc(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||em,r[o])}function j_(i){switch(i){case 5126:return N_;case 35664:return U_;case 35665:return F_;case 35666:return k_;case 35674:return O_;case 35675:return B_;case 35676:return z_;case 5124:case 35670:return V_;case 35667:case 35671:return G_;case 35668:case 35672:return H_;case 35669:case 35673:return W_;case 5125:return q_;case 36294:return X_;case 36295:return $_;case 36296:return Y_;case 35678:case 36198:case 36298:case 36306:case 35682:return Z_;case 35679:case 36299:case 36307:return K_;case 35680:case 36300:case 36308:case 36293:return J_;case 36289:case 36303:case 36311:case 36292:return Q_}}var Vh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=D_(t.type)}},Gh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=j_(t.type)}},Hh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Oh=/(\w+)(\])?(\[|\.)?/g;function Up(i,e){i.seq.push(e),i.map[e.id]=e}function e1(i,e,t){let n=i.name,s=n.length;for(Oh.lastIndex=0;;){let r=Oh.exec(n),o=Oh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Up(t,c===void 0?new Vh(a,i,e):new Gh(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Hh(a),Up(t,d)),t=d}}}var Dr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);e1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Fp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var t1=37297,n1=0;function i1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var kp=new Ue;function s1(i){ot._getMatrix(kp,ot.workingColorSpace,i);let e=`mat3( ${kp.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(i)){case lo:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Op(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+i1(i.getShaderSource(e),a)}else return r}function r1(i,e){let t=s1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var o1={[mh]:"Linear",[gh]:"Reinhard",[vh]:"Cineon",[yh]:"ACESFilmic",[_h]:"AgX",[bh]:"Neutral",[xh]:"Custom"};function a1(i,e){let t=o1[e];return t===void 0?(ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Mc=new M;function l1(){ot.getLuminanceCoefficients(Mc);let i=Mc.x.toFixed(4),e=Mc.y.toFixed(4),t=Mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function c1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ko).join(`
`)}function u1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function h1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ko(i){return i!==""}function Bp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function zp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var d1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wh(i){return i.replace(d1,f1)}function f1(i,e){let t=et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Wh(t)}var p1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vp(i){return i.replace(p1,m1)}function m1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var g1={[wo]:"SHADOWMAP_TYPE_PCF",[Pr]:"SHADOWMAP_TYPE_VSM"};function v1(i){return g1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var y1={[vs]:"ENVMAP_MODE_REFRACTION"};function x1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":y1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _1={[ph]:"ENVMAP_BLENDING_MULTIPLY",[op]:"ENVMAP_BLENDING_MIX",[ap]:"ENVMAP_BLENDING_ADD"};function b1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":_1[i.combine]||"ENVMAP_BLENDING_NONE"}function S1(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=v1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=x1(t),d=b1(t),p=c1(t),h=u1(r),g=s.createProgram(),x,m,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(ko).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(ko).join(`
`),m.length>0&&(m+=`
`)):(x=[Gp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ko).join(`
`),m=[Gp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zn?"#define TONE_MAPPING":"",t.toneMapping!==Zn?et.tonemapping_pars_fragment:"",t.toneMapping!==Zn?a1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,r1("linearToOutputTexel",t.outputColorSpace),l1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ko).join(`
`)),o=Wh(o),o=Bp(o,t),o=zp(o,t),a=Wh(a),a=Bp(a,t),a=zp(a,t),o=Vp(o),a=Vp(a),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,x=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===gt?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gt?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=f+x+o,S=f+m+a,b=Fp(s,s.VERTEX_SHADER,v),T=Fp(s,s.FRAGMENT_SHADER,S);s.attachShader(g,b),s.attachShader(g,T),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function _(P){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(g)||"",D=s.getShaderInfoLog(b)||"",C=s.getShaderInfoLog(T)||"",U=F.trim(),B=D.trim(),V=C.trim(),O=!0,G=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,b,T);else{let H=Op(s,b,"vertex"),Y=Op(s,T,"fragment");He("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+U+`
`+H+`
`+Y)}else U!==""?ze("WebGLProgram: Program Info Log:",U):(B===""||V==="")&&(G=!1);G&&(P.diagnostics={runnable:O,programLog:U,vertexShader:{log:B,prefix:x},fragmentShader:{log:V,prefix:m}})}s.deleteShader(b),s.deleteShader(T),y=new Dr(s,g),w=h1(s,g)}let y;this.getUniforms=function(){return y===void 0&&_(this),y};let w;this.getAttributes=function(){return w===void 0&&_(this),w};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(g,t1)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=n1++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=T,this}var M1=0,qh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Xh(e),t.set(e,n)),n}},Xh=class{constructor(e){this.id=M1++,this.code=e,this.usedTimes=0}};function w1(i){return i===ys||i===Io||i===Lo}function T1(i,e,t,n,s,r){let o=new fo,a=new qh,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,w,L,P,F,D){let C=P.fog,U=F.geometry,B=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?P.environment:null,V=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,O=e.get(y.envMap||B,V),G=p[y.type],H=n.precision;y.precision!==null&&(H=n.getMaxPrecision(y.precision),H!==y.precision&&ze("WebGLProgram.getParameters:",y.precision,"not supported, using",H,"instead."));let Y=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,oe=Y!==void 0?Y.length:0,Se=0;U.morphAttributes.position!==void 0&&(Se=1),U.morphAttributes.normal!==void 0&&(Se=2),U.morphAttributes.color!==void 0&&(Se=3);let $e,Q,ce,xe;if(G){let ye=Ii[G];$e=ye.vertexShader,Q=ye.fragmentShader}else{$e=y.vertexShader,Q=y.fragmentShader;let ye=a.getVertexShaderStage(y),je=a.getFragmentShaderStage(y);a.update(y,ye,je),ce=ye.id,xe=je.id}let Ce=i.getRenderTarget(),me=i.state.buffers.depth.getReversed(),Be=F.isInstancedMesh===!0,Qe=F.isBatchedMesh===!0,we=!!y.map,qe=!!y.matcap,ft=!!O,Ke=ft&&O.isPMREMTexture===!0,kt=!!y.aoMap,Pt=!!y.lightMap,Vn=!!y.bumpMap&&y.wireframe===!1,Tt=!!y.normalMap,ti=!!y.displacementMap,Jt=!!y.emissiveMap,En=!!y.metalnessMap,Gn=!!y.roughnessMap,Hn=y.anisotropy>0,z=y.clearcoat>0,Wn=y.diffuseRoughness>0,At=y.dispersion>0,Et=y.retroreflectivity>0,he=y.iridescence>0,Wt=y.sheen>0,Ve=y.transmission>0,Ye=Hn&&!!y.anisotropyMap,I=z&&!!y.clearcoatMap,E=z&&!!y.clearcoatNormalMap,W=z&&!!y.clearcoatRoughnessMap,ie=Wn&&!!y.diffuseRoughnessMap,te=he&&!!y.iridescenceMap,le=he&&!!y.iridescenceThicknessMap,de=Wt&&!!y.sheenColorMap,j=Wt&&!!y.sheenRoughnessMap,ee=!!y.specularMap,ue=!!y.specularColorMap,Ae=!!y.specularIntensityMap,N=Ve&&!!y.transmissionMap,Z=Ve&&!!y.thicknessMap,se=!!y.gradientMap,ae=!!y.alphaMap,ge=y.alphaTest>0,ve=!!y.alphaHash,Ge=!!y.extensions,re=Zn;y.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(re=i.toneMapping);let Je=Ke?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,De={shaderID:G,shaderType:y.type,shaderName:y.name,vertexShader:$e,fragmentShader:Q,defines:y.defines,customVertexShaderID:ce,customFragmentShaderID:xe,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:H,batching:Qe,batchingColor:Qe&&F._colorsTexture!==null,instancing:Be,instancingColor:Be&&F.instanceColor!==null,instancingMorph:Be&&F.morphTexture!==null,outputColorSpace:Ce===null?i.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:we,matcap:qe,envMap:ft,envMapMode:ft&&O.mapping,envMapPMREM:Ke,envMapMaxLod:Ke?Je.length-1:null,envMapSize:Ke?Je[0].width:null,aoMap:kt,lightMap:Pt,bumpMap:Vn,normalMap:Tt,displacementMap:ti,emissiveMap:Jt,normalMapObjectSpace:Tt&&y.normalMapType===up,normalMapTangentSpace:Tt&&y.normalMapType===Ph,packedNormalMap:Tt&&y.normalMapType===Ph&&w1(y.normalMap.format),metalnessMap:En,roughnessMap:Gn,anisotropy:Hn,anisotropyMap:Ye,clearcoat:z,clearcoatMap:I,clearcoatNormalMap:E,clearcoatRoughnessMap:W,diffuseRoughness:Wn,diffuseRoughnessMap:ie,dispersion:At,retroreflection:Et,iridescence:he,iridescenceMap:te,iridescenceThicknessMap:le,sheen:Wt,sheenColorMap:de,sheenRoughnessMap:j,specularMap:ee,specularColorMap:ue,specularIntensityMap:Ae,transmission:Ve,transmissionMap:N,thicknessMap:Z,gradientMap:se,opaque:y.transparent===!1&&y.blending===Ri&&y.alphaToCoverage===!1,alphaMap:ae,alphaTest:ge,alphaHash:ve,combine:y.combine,mapUv:we&&h(y.map.channel),aoMapUv:kt&&h(y.aoMap.channel),lightMapUv:Pt&&h(y.lightMap.channel),bumpMapUv:Vn&&h(y.bumpMap.channel),normalMapUv:Tt&&h(y.normalMap.channel),displacementMapUv:ti&&h(y.displacementMap.channel),emissiveMapUv:Jt&&h(y.emissiveMap.channel),metalnessMapUv:En&&h(y.metalnessMap.channel),roughnessMapUv:Gn&&h(y.roughnessMap.channel),anisotropyMapUv:Ye&&h(y.anisotropyMap.channel),clearcoatMapUv:I&&h(y.clearcoatMap.channel),clearcoatNormalMapUv:E&&h(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&h(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&h(y.diffuseRoughnessMap.channel),iridescenceMapUv:te&&h(y.iridescenceMap.channel),iridescenceThicknessMapUv:le&&h(y.iridescenceThicknessMap.channel),sheenColorMapUv:de&&h(y.sheenColorMap.channel),sheenRoughnessMapUv:j&&h(y.sheenRoughnessMap.channel),specularMapUv:ee&&h(y.specularMap.channel),specularColorMapUv:ue&&h(y.specularColorMap.channel),specularIntensityMapUv:Ae&&h(y.specularIntensityMap.channel),transmissionMapUv:N&&h(y.transmissionMap.channel),thicknessMapUv:Z&&h(y.thicknessMap.channel),alphaMapUv:ae&&h(y.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Tt||Hn),vertexNormals:!!U.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!U.attributes.uv&&(we||ae),fog:!!C,useFog:y.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||U.attributes.normal===void 0&&Tt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:me,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:Se,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(ye=>ye.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:re,decodeVideoTexture:we&&y.map.isVideoTexture===!0&&ot.getTransfer(y.map.colorSpace)===vt,decodeVideoTextureEmissive:Jt&&y.emissiveMap.isVideoTexture===!0&&ot.getTransfer(y.emissiveMap.colorSpace)===vt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Lt,flipSided:y.side===Gt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ge&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&y.extensions.multiDraw===!0||Qe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function x(y){let w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(let L in y.defines)w.push(L),w.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(m(w,y),f(w,y)),w.push(y.customProgramCacheKey),w.join()}function m(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapPMREM),y.push(w.envMapMaxLod),y.push(w.envMapSize),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.diffuseRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.numSunLights),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numSunLightShadows),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbeGrids),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function f(y,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function v(y){let w=p[y.type],L;if(w){let P=Ii[w];L=Mp.clone(P.uniforms)}else L=y.uniforms;return L}function S(y,w){let L=u.get(w);return L!==void 0?++L.usedTimes:(L=new S1(i,w,y,s),c.push(L),u.set(w,L)),L}function b(y){if(--y.usedTimes===0){let w=c.indexOf(y);c[w]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function T(y){a.remove(y)}function _(){a.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:v,acquireProgram:S,releaseProgram:b,releaseShaderCache:T,programs:c,dispose:_}}function A1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function E1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Hp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Wp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(p){let h=0;return p.isInstancedMesh&&(h+=2),p.isSkinnedMesh&&(h+=1),h}function a(p,h,g,x,m,f){let v=i[e];return v===void 0?(v={id:p.id,object:p,geometry:h,material:g,materialVariant:o(p),groupOrder:x,renderOrder:p.renderOrder,z:m,group:f},i[e]=v):(v.id=p.id,v.object=p,v.geometry=h,v.material=g,v.materialVariant=o(p),v.groupOrder=x,v.renderOrder=p.renderOrder,v.z=m,v.group=f),e++,v}function l(p,h,g,x,m,f,v){v.reversedDepth===!0&&(m=-m);let S=a(p,h,g,x,m,f);g.transmission>0?n.push(S):g.transparent===!0?s.push(S):t.push(S)}function c(p,h,g,x,m,f){let v=a(p,h,g,x,m,f);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function u(p,h){t.length>1&&t.sort(p||E1),n.length>1&&n.sort(h||Hp),s.length>1&&s.sort(h||Hp)}function d(){for(let p=e,h=i.length;p<h;p++){let g=i[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function R1(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Wp,i.set(n,[o])):s>=r.length?(o=new Wp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function C1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new M,color:new We};break;case"SpotLight":t={position:new M,direction:new M,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new M,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new M,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new M,halfWidth:new M,halfHeight:new M};break}return i[e.id]=t,t}}}function P1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var I1=0;function L1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function D1(i){let e=new C1,t=P1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new M,r=new Me,o=new Me;function a(c){let u=0,d=0,p=0,h=0,g=0,x=0,m=0,f=0,v=0,S=0,b=0,T=0,_=0,y=0,w=0,L=0;c.sort(L1);for(let F=0,D=c.length;F<D;F++){let C=c[F],U=C.color,B=C.intensity,V=C.distance,O=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===ys?O=C.shadow.map.texture:O=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=U.r*B,d+=U.g*B,p+=U.b*B;else if(C.isSunLight){let G=e.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let H=C.shadow,Y=t.get(C);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[g]=Y,n.sunShadowMap[g]=O;let oe=H.getViewportCount();for(let Se=0;Se<oe;Se++)n.sunShadowMatrix[x+Se]=H.getMatrix(Se),n.sunShadowCascade[x+Se]=H._cascadeData[Se];x+=oe,g++}n.sun[h]=G,h++}else if(C.isDirectionalLight){let G=e.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let H=C.shadow,Y=t.get(C);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,n.directionalShadow[m]=Y,n.directionalShadowMap[m]=O,n.directionalShadowMatrix[m]=C.shadow.matrix,T++}n.directional[m]=G,m++}else if(C.isSpotLight){let G=e.get(C);G.position.setFromMatrixPosition(C.matrixWorld),G.color.copy(U).multiplyScalar(B),G.distance=V,G.coneCos=Math.cos(C.angle),G.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),G.decay=C.decay,n.spot[v]=G;let H=C.shadow;if(C.map&&(n.spotLightMap[w]=C.map,w++,H.updateMatrices(C),C.castShadow&&L++),n.spotLightMatrix[v]=H.matrix,C.castShadow){let Y=t.get(C);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,n.spotShadow[v]=Y,n.spotShadowMap[v]=O,y++}v++}else if(C.isRectAreaLight){let G=e.get(C);G.color.copy(U).multiplyScalar(B),G.halfWidth.set(C.width*.5,0,0),G.halfHeight.set(0,C.height*.5,0),n.rectArea[S]=G,S++}else if(C.isPointLight){let G=e.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),G.distance=C.distance,G.decay=C.decay,C.castShadow){let H=C.shadow,Y=t.get(C);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,Y.shadowCameraNear=H.camera.near,Y.shadowCameraFar=H.camera.far,n.pointShadow[f]=Y,n.pointShadowMap[f]=O,n.pointShadowMatrix[f]=C.shadow.matrix,_++}n.point[f]=G,f++}else if(C.isHemisphereLight){let G=e.get(C);G.skyColor.copy(C.color).multiplyScalar(B),G.groundColor.copy(C.groundColor).multiplyScalar(B),n.hemi[b]=G,b++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_FLOAT_1,n.rectAreaLTC2=_e.LTC_FLOAT_2):(n.rectAreaLTC1=_e.LTC_HALF_1,n.rectAreaLTC2=_e.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=p;let P=n.hash;(P.sunLength!==h||P.directionalLength!==m||P.pointLength!==f||P.spotLength!==v||P.rectAreaLength!==S||P.hemiLength!==b||P.numSunShadows!==g||P.numDirectionalShadows!==T||P.numPointShadows!==_||P.numSpotShadows!==y||P.numSpotMaps!==w)&&(n.sun.length=h,n.directional.length=m,n.spot.length=v,n.rectArea.length=S,n.point.length=f,n.hemi.length=b,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+w-L,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=L,P.sunLength=h,P.directionalLength=m,P.pointLength=f,P.spotLength=v,P.rectAreaLength=S,P.hemiLength=b,P.numSunShadows=g,P.numDirectionalShadows=T,P.numPointShadows=_,P.numSpotShadows=y,P.numSpotMaps=w,n.version=I1++)}function l(c,u){let d=0,p=0,h=0,g=0,x=0,m=0,f=u.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let b=c[v];if(b.isSunLight){let T=n.sun[d];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(f),d++}else if(b.isDirectionalLight){let T=n.directional[p];T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),p++}else if(b.isSpotLight){let T=n.spot[g];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(f),T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),g++}else if(b.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(f),o.identity(),r.copy(b.matrixWorld),r.premultiply(f),o.extractRotation(r),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){let T=n.point[h];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(f),h++}else if(b.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(f),m++}}}return{setup:a,setupView:l,state:n}}function qp(i){let e=new D1(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):t.push(d)}function a(d){n.push(d)}function l(){e.setup(t),s.sort((d,p)=>d.priority-p.priority||d.id-p.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function N1(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new qp(i),e.set(s,[a])):r>=o.length?(a=new qp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var U1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,F1=`uniform sampler2D shadow_pass;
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
}`,k1=[new M(1,0,0),new M(-1,0,0),new M(0,1,0),new M(0,-1,0),new M(0,0,1),new M(0,0,-1)],O1=[new M(0,-1,0),new M(0,-1,0),new M(0,0,1),new M(0,0,-1),new M(0,-1,0),new M(0,-1,0)],Xp=new Me,Fo=new M,Bh=new M;function B1(i,e,t){let n=new Hs,s=new Le,r=new Le,o=new Pe,a=new wl,l=new Tl,c={},u=t.maxTextureSize,d={[Ei]:Gt,[Gt]:Ei,[Lt]:Lt},p=new it({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:U1,fragmentShader:F1}),h=p.clone();h.defines.HORIZONTAL_PASS=1;let g=new lt;g.setAttribute("position",new tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ze(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wo;let f=this.type;this.render=function(_,y,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;this.type===Vf&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wo);let L=i.getRenderTarget(),P=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Ji),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let C=f!==this.type;C&&y.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(B=>B.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,B=_.length;U<B;U++){let V=_[U],O=V.shadow;if(O===void 0){ze("WebGLShadowMap:",V,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let G=O.getFrameExtents();s.multiply(G),r.copy(O.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/G.x),s.x=r.x*G.x,O.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/G.y),s.y=r.y*G.y,O.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=H,O.map===null||C===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Pr){if(V.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Vt(s.x,s.y,{format:ys,type:tn,minFilter:yt,magFilter:yt,generateMipmaps:!1}),O.map.texture.name=V.name+".shadowMap",O.map.depthTexture=new Pn(s.x,s.y,en),O.map.depthTexture.name=V.name+".shadowMapDepth",O.map.depthTexture.format=Si,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=bt,O.map.depthTexture.magFilter=bt}else V.isPointLight?(O.map=new Oo(s.x),O.map.depthTexture=new vo(s.x,Ln)):(O.map=new Vt(s.x,s.y),O.map.depthTexture=new Pn(s.x,s.y,Ln)),O.map.depthTexture.name=V.name+".shadowMap",O.map.depthTexture.format=Si,this.type===wo?(O.map.depthTexture.compareFunction=H?No:Do,O.map.depthTexture.minFilter=yt,O.map.depthTexture.magFilter=yt):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=bt,O.map.depthTexture.magFilter=bt);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let Y=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();V.isPointLight!==!0&&O.updateMatrices(V,w);let oe=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:w.layers;for(let Se=0;Se<Y;Se++){let $e=O.getCamera(Se);if(V.isPointLight){let Q=O.camera,ce=O.matrix,xe=V.distance||Q.far;xe!==Q.far&&(Q.far=xe,Q.updateProjectionMatrix()),Fo.setFromMatrixPosition(V.matrixWorld),Q.position.copy(Fo),Bh.copy(Q.position),Bh.add(k1[Se]),Q.up.copy(O1[Se]),Q.lookAt(Bh),Q.updateMatrixWorld(),ce.makeTranslation(-Fo.x,-Fo.y,-Fo.z),Xp.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Xp,Q.coordinateSystem,Q.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,Se),i.clear();else{Se===0&&(i.setRenderTarget(O.map),i.clear());let Q=O.getViewport(Se);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),D.viewport(o)}n=O.getFrustum(Se),b(y,w,$e,V,oe,this.type)}O.isPointLightShadow!==!0&&this.type===Pr&&v(O,w),O.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(L,P,F)};function v(_,y){let w=e.update(x);p.defines.VSM_SAMPLES!==_.blurSamples&&(p.defines.VSM_SAMPLES=_.blurSamples,h.defines.VSM_SAMPLES=_.blurSamples,p.needsUpdate=!0,h.needsUpdate=!0),_.mapPass===null?_.mapPass=new Vt(s.x,s.y,{format:ys,type:tn}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),p.uniforms.shadow_pass.value=_.map.depthTexture,p.uniforms.resolution.value.set(_.map.width,_.map.height),p.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(y,null,w,p,x,null),h.uniforms.shadow_pass.value=_.mapPass.texture,h.uniforms.resolution.value.set(_.map.width,_.map.height),h.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(y,null,w,h,x,null)}function S(_,y,w,L){let P=null,F=w.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(F!==void 0)P=F;else if(P=w.isPointLight===!0?l:a,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let D=P.uuid,C=y.uuid,U=c[D];U===void 0&&(U={},c[D]=U);let B=U[C];B===void 0&&(B=P.clone(),U[C]=B,y.addEventListener("dispose",T)),P=B}if(P.visible=y.visible,P.wireframe=y.wireframe,L===Pr?P.side=y.shadowSide!==null?y.shadowSide:y.side:P.side=y.shadowSide!==null?y.shadowSide:d[y.side],P.alphaMap=y.alphaMap,P.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,P.map=y.map,P.clipShadows=y.clipShadows,P.clippingPlanes=y.clippingPlanes,P.clipIntersection=y.clipIntersection,P.displacementMap=y.displacementMap,P.displacementScale=y.displacementScale,P.displacementBias=y.displacementBias,P.wireframeLinewidth=y.wireframeLinewidth,P.linewidth=y.linewidth,w.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let D=i.properties.get(P);D.light=w}return P}function b(_,y,w,L,P,F){if(_.visible===!1)return;if(_.layers.test(P)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&F===Pr)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,_.matrixWorld);let U=e.update(_),B=_.material;if(Array.isArray(B)){let V=U.groups;for(let O=0,G=V.length;O<G;O++){let H=V[O],Y=B[H.materialIndex];if(Y&&Y.visible){let oe=S(_,Y,L,F);_.onBeforeShadow(i,_,y,w,U,oe,H),i.renderBufferDirect(w,null,U,oe,_,H),_.onAfterShadow(i,_,y,w,U,oe,H)}}}else if(B.visible){let V=S(_,B,L,F);_.onBeforeShadow(i,_,y,w,U,V,null),i.renderBufferDirect(w,null,U,V,_,null),_.onAfterShadow(i,_,y,w,U,V,null)}}let C=_.children;for(let U=0,B=C.length;U<B;U++)b(C[U],y,w,L,P,F)}function T(_){_.target.removeEventListener("dispose",T);for(let w in c){let L=c[w],P=_.target.uuid;P in L&&(L[P].dispose(),delete L[P])}}}function z1(i,e){function t(){let N=!1,Z=new Pe,se=null,ae=new Pe(0,0,0,0);return{setMask:function(ge){se!==ge&&!N&&(i.colorMask(ge,ge,ge,ge),se=ge)},setLocked:function(ge){N=ge},setClear:function(ge,ve,Ge,re,Je){Je===!0&&(ge*=re,ve*=re,Ge*=re),Z.set(ge,ve,Ge,re),ae.equals(Z)===!1&&(i.clearColor(ge,ve,Ge,re),ae.copy(Z))},reset:function(){N=!1,se=null,ae.set(-1,0,0,0)}}}function n(){let N=!1,Z=!1,se=null,ae=null,ge=null;return{setReversed:function(ve){if(Z!==ve){let Ge=e.get("EXT_clip_control");ve?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),Z=ve;let re=ge;ge=null,this.setClear(re)}},getReversed:function(){return Z},setTest:function(ve){ve?me(i.DEPTH_TEST):Be(i.DEPTH_TEST)},setMask:function(ve){se!==ve&&!N&&(i.depthMask(ve),se=ve)},setFunc:function(ve){if(Z&&(ve=bp[ve]),ae!==ve){switch(ve){case sl:i.depthFunc(i.NEVER);break;case rl:i.depthFunc(i.ALWAYS);break;case ol:i.depthFunc(i.LESS);break;case br:i.depthFunc(i.LEQUAL);break;case al:i.depthFunc(i.EQUAL);break;case ll:i.depthFunc(i.GEQUAL);break;case cl:i.depthFunc(i.GREATER);break;case ul:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ae=ve}},setLocked:function(ve){N=ve},setClear:function(ve){ge!==ve&&(ge=ve,Z&&(ve=1-ve),i.clearDepth(ve))},reset:function(){N=!1,se=null,ae=null,ge=null,Z=!1}}}function s(){let N=!1,Z=null,se=null,ae=null,ge=null,ve=null,Ge=null,re=null,Je=null;return{setTest:function(De){N||(De?me(i.STENCIL_TEST):Be(i.STENCIL_TEST))},setMask:function(De){Z!==De&&!N&&(i.stencilMask(De),Z=De)},setFunc:function(De,ye,je){(se!==De||ae!==ye||ge!==je)&&(i.stencilFunc(De,ye,je),se=De,ae=ye,ge=je)},setOp:function(De,ye,je){(ve!==De||Ge!==ye||re!==je)&&(i.stencilOp(De,ye,je),ve=De,Ge=ye,re=je)},setLocked:function(De){N=De},setClear:function(De){Je!==De&&(i.clearStencil(De),Je=De)},reset:function(){N=!1,Z=null,se=null,ae=null,ge=null,ve=null,Ge=null,re=null,Je=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,u={},d={},p={},h=new WeakMap,g=[],x=null,m=!1,f=null,v=null,S=null,b=null,T=null,_=null,y=null,w=new We(0,0,0),L=0,P=!1,F=null,D=null,C=null,U=null,B=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,G=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(H)[1]),O=G>=1):H.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),O=G>=2);let Y=null,oe={},Se=i.getParameter(i.SCISSOR_BOX),$e=i.getParameter(i.VIEWPORT),Q=new Pe().fromArray(Se),ce=new Pe().fromArray($e);function xe(N,Z,se,ae){let ge=new Uint8Array(4),ve=i.createTexture();i.bindTexture(N,ve),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ge=0;Ge<se;Ge++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,ae,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(Z+Ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return ve}let Ce={};Ce[i.TEXTURE_2D]=xe(i.TEXTURE_2D,i.TEXTURE_2D,1),Ce[i.TEXTURE_CUBE_MAP]=xe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[i.TEXTURE_2D_ARRAY]=xe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ce[i.TEXTURE_3D]=xe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),me(i.DEPTH_TEST),o.setFunc(br),Tt(!1),ti(ch),me(i.CULL_FACE),Pt(Ji);function me(N){u[N]!==!0&&(i.enable(N),u[N]=!0)}function Be(N){u[N]!==!1&&(i.disable(N),u[N]=!1)}function Qe(N,Z){return N===i.FRAMEBUFFER?p[i.DRAW_FRAMEBUFFER]===Z&&p[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),p[i.DRAW_FRAMEBUFFER]=Z,p[i.READ_FRAMEBUFFER]=Z,!0):p[N]===Z?!1:(i.bindFramebuffer(N,Z),p[N]=Z,!0)}function we(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),p[N]||null}function qe(N,Z){let se=g,ae=!1;if(N){se=h.get(Z),se===void 0&&(se=[],h.set(Z,se));let ge=N.textures;if(se.length!==ge.length||se[0]!==i.COLOR_ATTACHMENT0){for(let ve=0,Ge=ge.length;ve<Ge;ve++)se[ve]=i.COLOR_ATTACHMENT0+ve;se.length=ge.length,ae=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,ae=!0);ae&&i.drawBuffers(se)}function ft(N){return x!==N?(i.useProgram(N),x=N,!0):!1}let Ke={[Xs]:i.FUNC_ADD,[Hf]:i.FUNC_SUBTRACT,[Wf]:i.FUNC_REVERSE_SUBTRACT};Ke[qf]=i.MIN,Ke[Xf]=i.MAX;let kt={[$f]:i.ZERO,[Yf]:i.ONE,[Zf]:i.SRC_COLOR,[dh]:i.SRC_ALPHA,[tp]:i.SRC_ALPHA_SATURATE,[jf]:i.DST_COLOR,[Jf]:i.DST_ALPHA,[Kf]:i.ONE_MINUS_SRC_COLOR,[fh]:i.ONE_MINUS_SRC_ALPHA,[ep]:i.ONE_MINUS_DST_COLOR,[Qf]:i.ONE_MINUS_DST_ALPHA,[np]:i.CONSTANT_COLOR,[ip]:i.ONE_MINUS_CONSTANT_COLOR,[sp]:i.CONSTANT_ALPHA,[rp]:i.ONE_MINUS_CONSTANT_ALPHA};function Pt(N,Z,se,ae,ge,ve,Ge,re,Je,De){if(N===Ji){m===!0&&(Be(i.BLEND),m=!1);return}if(m===!1&&(me(i.BLEND),m=!0),N!==Gf){if(N!==f||De!==P){if((v!==Xs||T!==Xs)&&(i.blendEquation(i.FUNC_ADD),v=Xs,T=Xs),De)switch(N){case Ri:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jt:i.blendFunc(i.ONE,i.ONE);break;case uh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:He("WebGLState: Invalid blending: ",N);break}else switch(N){case Ri:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jt:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case uh:He("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hh:He("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:He("WebGLState: Invalid blending: ",N);break}S=null,b=null,_=null,y=null,w.set(0,0,0),L=0,f=N,P=De}return}ge=ge||Z,ve=ve||se,Ge=Ge||ae,(Z!==v||ge!==T)&&(i.blendEquationSeparate(Ke[Z],Ke[ge]),v=Z,T=ge),(se!==S||ae!==b||ve!==_||Ge!==y)&&(i.blendFuncSeparate(kt[se],kt[ae],kt[ve],kt[Ge]),S=se,b=ae,_=ve,y=Ge),(re.equals(w)===!1||Je!==L)&&(i.blendColor(re.r,re.g,re.b,Je),w.copy(re),L=Je),f=N,P=!1}function Vn(N,Z){N.side===Lt?Be(i.CULL_FACE):me(i.CULL_FACE);let se=N.side===Gt;Z&&(se=!se),Tt(se),N.blending===Ri&&N.transparent===!1?Pt(Ji):Pt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let ae=N.stencilWrite;a.setTest(ae),ae&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),En(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?me(i.SAMPLE_ALPHA_TO_COVERAGE):Be(i.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(N){F!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),F=N)}function ti(N){N!==Bf?(me(i.CULL_FACE),N!==D&&(N===ch?i.cullFace(i.BACK):N===zf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Be(i.CULL_FACE),D=N}function Jt(N){N!==C&&(O&&i.lineWidth(N),C=N)}function En(N,Z,se){N?(me(i.POLYGON_OFFSET_FILL),(U!==Z||B!==se)&&(U=Z,B=se,o.getReversed()&&(Z=-Z,se=-se),i.polygonOffset(Z,se))):Be(i.POLYGON_OFFSET_FILL)}function Gn(N){N?me(i.SCISSOR_TEST):Be(i.SCISSOR_TEST)}function Hn(N){N===void 0&&(N=i.TEXTURE0+V-1),Y!==N&&(i.activeTexture(N),Y=N)}function z(N,Z,se){se===void 0&&(Y===null?se=i.TEXTURE0+V-1:se=Y);let ae=oe[se];ae===void 0&&(ae={type:void 0,texture:void 0},oe[se]=ae),(ae.type!==N||ae.texture!==Z)&&(Y!==se&&(i.activeTexture(se),Y=se),i.bindTexture(N,Z||Ce[N]),ae.type=N,ae.texture=Z)}function Wn(){let N=oe[Y];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function At(){try{i.compressedTexImage2D(...arguments)}catch(N){He("WebGLState:",N)}}function Et(){try{i.compressedTexImage3D(...arguments)}catch(N){He("WebGLState:",N)}}function he(){try{i.texSubImage2D(...arguments)}catch(N){He("WebGLState:",N)}}function Wt(){try{i.texSubImage3D(...arguments)}catch(N){He("WebGLState:",N)}}function Ve(){try{i.compressedTexSubImage2D(...arguments)}catch(N){He("WebGLState:",N)}}function Ye(){try{i.compressedTexSubImage3D(...arguments)}catch(N){He("WebGLState:",N)}}function I(){try{i.texStorage2D(...arguments)}catch(N){He("WebGLState:",N)}}function E(){try{i.texStorage3D(...arguments)}catch(N){He("WebGLState:",N)}}function W(){try{i.texImage2D(...arguments)}catch(N){He("WebGLState:",N)}}function ie(){try{i.texImage3D(...arguments)}catch(N){He("WebGLState:",N)}}function te(N){return d[N]!==void 0?d[N]:i.getParameter(N)}function le(N,Z){d[N]!==Z&&(i.pixelStorei(N,Z),d[N]=Z)}function de(N){Q.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Q.copy(N))}function j(N){ce.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),ce.copy(N))}function ee(N,Z){let se=c.get(Z);se===void 0&&(se=new WeakMap,c.set(Z,se));let ae=se.get(N);ae===void 0&&(ae=i.getUniformBlockIndex(Z,N.name),i.uniformBlockBinding(Z,ae,ae),se.set(N,ae))}function ue(N,Z,se){let ge=c.get(Z).get(N);l[ge]!==se&&(i.bindBufferBase(i.UNIFORM_BUFFER,ge,se),l[ge]=se)}function Ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},Y=null,oe={},p={},l={},h=new WeakMap,g=[],x=null,m=!1,f=null,v=null,S=null,b=null,T=null,_=null,y=null,w=new We(0,0,0),L=0,P=!1,F=null,D=null,C=null,U=null,B=null,Q.set(0,0,i.canvas.width,i.canvas.height),ce.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:me,disable:Be,bindFramebuffer:Qe,getBoundFramebuffer:we,drawBuffers:qe,useProgram:ft,setBlending:Pt,setMaterial:Vn,setFlipSided:Tt,setCullFace:ti,setLineWidth:Jt,setPolygonOffset:En,setScissorTest:Gn,activeTexture:Hn,bindTexture:z,unbindTexture:Wn,compressedTexImage2D:At,compressedTexImage3D:Et,texImage2D:W,texImage3D:ie,pixelStorei:le,getParameter:te,updateUBOMapping:ee,uniformBlockBinding:ue,texStorage2D:I,texStorage3D:E,texSubImage2D:he,texSubImage3D:Wt,compressedTexSubImage2D:Ve,compressedTexSubImage3D:Ye,scissor:de,viewport:j,reset:Ae}}function V1(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Le,u=new WeakMap,d=new Set,p,h=new WeakMap,g=new Set,x=new FinalizationRegistry(I=>g.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(I,E){return m?new OffscreenCanvas(I,E):uo("canvas")}function v(I,E,W){let ie=1,te=Ye(I);if((te.width>W||te.height>W)&&(ie=W/Math.max(te.width,te.height)),ie<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let le=Math.floor(ie*te.width),de=Math.floor(ie*te.height);p===void 0&&(p=f(le,de));let j=E?f(le,de):p;return j.width=le,j.height=de,j.getContext("2d").drawImage(I,0,0,le,de),ze("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+le+"x"+de+")."),j}else return"data"in I&&ze("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),I;return I}function S(I){return I.type===en&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function b(I){i.generateMipmap(I)}function T(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(I,E,W,ie,te,le=!1){if(I!==null){if(i[I]!==void 0)return i[I];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let de;ie&&(de=e.get("EXT_texture_norm16"),de||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=E;if(E===i.RED&&(W===i.FLOAT&&(j=i.R32F),W===i.HALF_FLOAT&&(j=i.R16F),W===i.UNSIGNED_BYTE&&(j=i.R8),W===i.UNSIGNED_SHORT&&de&&(j=de.R16_EXT),W===i.SHORT&&de&&(j=de.R16_SNORM_EXT)),E===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.R8UI),W===i.UNSIGNED_SHORT&&(j=i.R16UI),W===i.UNSIGNED_INT&&(j=i.R32UI),W===i.BYTE&&(j=i.R8I),W===i.SHORT&&(j=i.R16I),W===i.INT&&(j=i.R32I)),E===i.RG&&(W===i.FLOAT&&(j=i.RG32F),W===i.HALF_FLOAT&&(j=i.RG16F),W===i.UNSIGNED_BYTE&&(j=i.RG8),W===i.UNSIGNED_SHORT&&de&&(j=de.RG16_EXT),W===i.SHORT&&de&&(j=de.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RG8UI),W===i.UNSIGNED_SHORT&&(j=i.RG16UI),W===i.UNSIGNED_INT&&(j=i.RG32UI),W===i.BYTE&&(j=i.RG8I),W===i.SHORT&&(j=i.RG16I),W===i.INT&&(j=i.RG32I)),E===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGB8UI),W===i.UNSIGNED_SHORT&&(j=i.RGB16UI),W===i.UNSIGNED_INT&&(j=i.RGB32UI),W===i.BYTE&&(j=i.RGB8I),W===i.SHORT&&(j=i.RGB16I),W===i.INT&&(j=i.RGB32I)),E===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),W===i.UNSIGNED_INT&&(j=i.RGBA32UI),W===i.BYTE&&(j=i.RGBA8I),W===i.SHORT&&(j=i.RGBA16I),W===i.INT&&(j=i.RGBA32I)),E===i.RGB&&(W===i.UNSIGNED_SHORT&&de&&(j=de.RGB16_EXT),W===i.SHORT&&de&&(j=de.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),E===i.RGBA){let ee=le?lo:ot.getTransfer(te);W===i.FLOAT&&(j=i.RGBA32F),W===i.HALF_FLOAT&&(j=i.RGBA16F),W===i.UNSIGNED_BYTE&&(j=ee===vt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&de&&(j=de.RGBA16_EXT),W===i.SHORT&&de&&(j=de.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function y(I,E){let W;return I?E===null||E===Ln||E===$s?W=i.DEPTH24_STENCIL8:E===en?W=i.DEPTH32F_STENCIL8:E===Ir&&(W=i.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ln||E===$s?W=i.DEPTH_COMPONENT24:E===en?W=i.DEPTH_COMPONENT32F:E===Ir&&(W=i.DEPTH_COMPONENT16),W}function w(I,E){return S(I)===!0||I.isFramebufferTexture&&I.minFilter!==bt&&I.minFilter!==yt?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function L(I){let E=new WeakRef(I);n.get(I).__ref=E,g.add(E),x.register(I,E,E)}function P(I){let E=n.get(I).__ref;E!==void 0&&(g.delete(E),x.unregister(E))}function F(I){C(I.target)}function D(I){U(I.target)}function C(I){I.removeEventListener("dispose",F),P(I),V(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&d.delete(I)}function U(I){I.removeEventListener("dispose",D),P(I),G(I)}function B(){for(let I of g){let E=I.deref();E!==void 0&&(E.isRenderTarget===!0?U(E):C(E))}g.clear(),d.clear()}function V(I){let E=n.get(I);if(E.__webglInit===void 0)return;let W=I.source,ie=h.get(W);if(ie){let te=ie[E.__cacheKey];te.usedTimes--,te.usedTimes===0&&O(I),Object.keys(ie).length===0&&h.delete(W)}n.remove(I)}function O(I){let E=n.get(I);i.deleteTexture(E.__webglTexture);let W=I.source,ie=h.get(W);delete ie[E.__cacheKey],o.memory.textures--}function G(I){let E=n.get(I);E.__depthDisposeCallback&&E.__depthDisposeCallback();let W=I.depthTexture;if(W&&W.renderTarget===I&&C(W),I.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(E.__webglFramebuffer[te]))for(let le=0;le<E.__webglFramebuffer[te].length;le++)i.deleteFramebuffer(E.__webglFramebuffer[te][le]);else i.deleteFramebuffer(E.__webglFramebuffer[te]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[te])}else{if(Array.isArray(E.__webglFramebuffer))for(let te=0;te<E.__webglFramebuffer.length;te++)i.deleteFramebuffer(E.__webglFramebuffer[te]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let te=0;te<E.__webglColorRenderbuffer.length;te++)E.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[te]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ie=I.textures;for(let te=0,le=ie.length;te<le;te++){let de=n.get(ie[te]);de.__webglTexture&&(i.deleteTexture(de.__webglTexture),o.memory.textures--),n.remove(ie[te])}n.remove(I)}let H=0;function Y(){H=0}function oe(){return H}function Se(I){H=I}function $e(){let I=H;return I>=s.maxTextures&&ze("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,I}function Q(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.mipmapsAutoUpdate),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function ce(I,E){let W=n.get(I);if(I.isVideoTexture&&Wt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&W.__version!==I.version){let ie=I.image;if(ie===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{Pt(W,I,E);return}}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+E)}function xe(I,E){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){Pt(W,I,E);return}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+E)}function Ce(I,E){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){Pt(W,I,E);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+E)}function me(I,E){let W=n.get(I);if(I.version>0&&W.__version!==I.version){Vn(W,I,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+E)}let Be={[zs]:i.REPEAT,[xn]:i.CLAMP_TO_EDGE,[hl]:i.MIRRORED_REPEAT},Qe={[bt]:i.NEAREST,[kl]:i.NEAREST_MIPMAP_NEAREST,[Mh]:i.NEAREST_MIPMAP_LINEAR,[yt]:i.LINEAR,[lp]:i.LINEAR_MIPMAP_NEAREST,[Kn]:i.LINEAR_MIPMAP_LINEAR},we={[dp]:i.NEVER,[Ih]:i.ALWAYS,[fp]:i.LESS,[Do]:i.LEQUAL,[pp]:i.EQUAL,[No]:i.GEQUAL,[mp]:i.GREATER,[gp]:i.NOTEQUAL};function qe(I,E){let W=E.magFilter,ie=E.minFilter;if(E.type===en&&E.format!==Si&&E.format!==Ci&&e.has("OES_texture_float_linear")===!1&&((W!==bt||ie!==bt&&ie!==kl)&&bi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=bt,ie=ie!==bt&&ie!==yt&&E.mipmaps.length>0?kl:bt),i.texParameteri(I,i.TEXTURE_WRAP_S,Be[E.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Be[E.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Be[E.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Qe[W]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Qe[ie]),E.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,we[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===bt||E.minFilter!==Mh&&E.minFilter!==Kn||E.type===en&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let te=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ft(I,E){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",F),L(E));let ie=E.source,te=h.get(ie);te===void 0&&(te={},h.set(ie,te));let le=Q(E);if(le!==I.__cacheKey){te[le]===void 0&&(te[le]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),te[le].usedTimes++;let de=te[I.__cacheKey];de!==void 0&&(te[I.__cacheKey].usedTimes--,de.usedTimes===0&&O(E)),I.__cacheKey=le,I.__webglTexture=te[le].texture}return W}function Ke(I,E,W){return Math.floor(Math.floor(I/W)/E)}function kt(I,E,W,ie){let le=I.updateRanges;if(le.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,W,ie,E.data);else{le.sort((Ae,N)=>Ae.start-N.start);let de=0;for(let Ae=1;Ae<le.length;Ae++){let N=le[de],Z=le[Ae],se=N.start+N.count,ae=Ke(Z.start,E.width,4),ge=Ke(N.start,E.width,4);Z.start<=se+1&&ae===ge&&Ke(Z.start+Z.count-1,E.width,4)===ae?N.count=Math.max(N.count,Z.start+Z.count-N.start):(++de,le[de]=Z)}le.length=de+1;let j=t.getParameter(i.UNPACK_ROW_LENGTH),ee=t.getParameter(i.UNPACK_SKIP_PIXELS),ue=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Ae=0,N=le.length;Ae<N;Ae++){let Z=le[Ae],se=Math.floor(Z.start/4),ae=Math.ceil(Z.count/4),ge=se%E.width,ve=Math.floor(se/E.width),Ge=ae,re=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(i.UNPACK_SKIP_ROWS,ve),t.texSubImage2D(i.TEXTURE_2D,0,ge,ve,Ge,re,W,ie,E.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,j),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,ue)}}function Pt(I,E,W){let ie=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ie=i.TEXTURE_3D);let te=ft(I,E),le=E.source;t.bindTexture(ie,I.__webglTexture,i.TEXTURE0+W);let de=n.get(le);if(le.version!==de.__version||te===!0){if(t.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let re=ot.getPrimaries(ot.workingColorSpace),Je=E.colorSpace===Dn?null:ot.getPrimaries(E.colorSpace),De=E.colorSpace===Dn||re===Je?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let ee=v(E.image,!1,s.maxTextureSize);ee=Ve(E,ee);let ue=r.convert(E.format,E.colorSpace),Ae=r.convert(E.type),N=_(E.internalFormat,ue,Ae,E.normalized,E.colorSpace,E.isVideoTexture);qe(ie,E);let Z,se=E.mipmaps,ae=E.isVideoTexture!==!0,ge=de.__version===void 0||te===!0,ve=le.dataReady,Ge=w(E,ee);if(E.isDepthTexture)N=y(E.format===Ci,E.type),ge&&(ae?t.texStorage2D(i.TEXTURE_2D,1,N,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,N,ee.width,ee.height,0,ue,Ae,null));else if(E.isDataTexture)if(se.length>0){ae&&ge&&t.texStorage2D(i.TEXTURE_2D,Ge,N,se[0].width,se[0].height);for(let re=0,Je=se.length;re<Je;re++)Z=se[re],ae?ve&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,Z.width,Z.height,ue,Ae,Z.data):t.texImage2D(i.TEXTURE_2D,re,N,Z.width,Z.height,0,ue,Ae,Z.data);E.generateMipmaps=!1}else ae?(ge&&t.texStorage2D(i.TEXTURE_2D,Ge,N,ee.width,ee.height),ve&&kt(E,ee,ue,Ae)):t.texImage2D(i.TEXTURE_2D,0,N,ee.width,ee.height,0,ue,Ae,ee.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ae&&ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,N,se[0].width,se[0].height,ee.depth);for(let re=0,Je=se.length;re<Je;re++)if(Z=se[re],E.format!==Ut)if(ue!==null)if(ae){if(ve)if(E.layerUpdates.size>0){let De=kh(Z.width,Z.height,E.format,E.type);for(let ye of E.layerUpdates){let je=Z.data.subarray(ye*De/Z.data.BYTES_PER_ELEMENT,(ye+1)*De/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,ye,Z.width,Z.height,1,ue,je)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,Z.width,Z.height,ee.depth,ue,Z.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,N,Z.width,Z.height,ee.depth,0,Z.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?ve&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,Z.width,Z.height,ee.depth,ue,Ae,Z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,N,Z.width,Z.height,ee.depth,0,ue,Ae,Z.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ae&&ge&&t.texStorage2D(i.TEXTURE_2D,Ge,N,se[0].width,se[0].height);for(let re=0,Je=se.length;re<Je;re++)Z=se[re],E.format!==Ut?ue!==null?ae?ve&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,Z.width,Z.height,ue,Z.data):t.compressedTexImage2D(i.TEXTURE_2D,re,N,Z.width,Z.height,0,Z.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?ve&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,Z.width,Z.height,ue,Ae,Z.data):t.texImage2D(i.TEXTURE_2D,re,N,Z.width,Z.height,0,ue,Ae,Z.data)}else if(E.isDataArrayTexture)if(ae){if(ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,N,ee.width,ee.height,ee.depth),ve)if(E.layerUpdates.size>0){let re=kh(ee.width,ee.height,E.format,E.type);for(let Je of E.layerUpdates){let De=ee.data.subarray(Je*re/ee.data.BYTES_PER_ELEMENT,(Je+1)*re/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Je,ee.width,ee.height,1,ue,Ae,De)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ue,Ae,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,N,ee.width,ee.height,ee.depth,0,ue,Ae,ee.data);else if(E.isData3DTexture)ae?(ge&&t.texStorage3D(i.TEXTURE_3D,Ge,N,ee.width,ee.height,ee.depth),ve&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ue,Ae,ee.data)):t.texImage3D(i.TEXTURE_3D,0,N,ee.width,ee.height,ee.depth,0,ue,Ae,ee.data);else if(E.isFramebufferTexture){if(ge)if(ae)t.texStorage2D(i.TEXTURE_2D,Ge,N,ee.width,ee.height);else{let re=ee.width,Je=ee.height;for(let De=0;De<Ge;De++)t.texImage2D(i.TEXTURE_2D,De,N,re,Je,0,ue,Ae,null),re>>=1,Je>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let re=i.canvas;if(re.getAttribute("content")!=="drawable"&&re.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==re){re.appendChild(ee),d.add(E),re.onpaint=je=>{let Ot=je.changedElements;for(let ni of d)Ot.includes(ni.image)&&(ni.needsUpdate=!0)},re.requestPaint();return}let Je;try{Je=re.getElementImageDefaultSize(ee)}catch(je){if(je.name!=="InvalidStateError")throw je;re.requestPaint();return}let De=Math.ceil(Je.width),ye=Math.ceil(Je.height);if(De===0||ye===0)return;(ge||I.__width!==De||I.__height!==ye)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,De,ye,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=De,I.__height=ye),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ee,{width:De,height:ye}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(se.length>0){if(ae&&ge){let re=Ye(se[0]);t.texStorage2D(i.TEXTURE_2D,Ge,N,re.width,re.height)}for(let re=0,Je=se.length;re<Je;re++)Z=se[re],ae?ve&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,ue,Ae,Z):t.texImage2D(i.TEXTURE_2D,re,N,ue,Ae,Z);E.generateMipmaps=!1}else if(ae){if(ge){let re=Ye(ee);t.texStorage2D(i.TEXTURE_2D,Ge,N,re.width,re.height)}ve&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue,Ae,ee)}else t.texImage2D(i.TEXTURE_2D,0,N,ue,Ae,ee);S(E)&&E.mipmapsAutoUpdate===!0&&b(ie),de.__version=le.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function Vn(I,E,W){if(E.image.length!==6)return;let ie=ft(I,E),te=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+W);let le=n.get(te);if(te.version!==le.__version||ie===!0){t.activeTexture(i.TEXTURE0+W);let de=ot.getPrimaries(ot.workingColorSpace),j=E.colorSpace===Dn?null:ot.getPrimaries(E.colorSpace),ee=E.colorSpace===Dn||de===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let ue=E.isCompressedTexture||E.image[0].isCompressedTexture,Ae=E.image[0]&&E.image[0].isDataTexture,N=[];for(let ye=0;ye<6;ye++)!ue&&!Ae?N[ye]=v(E.image[ye],!0,s.maxCubemapSize):N[ye]=Ae?E.image[ye].image:E.image[ye],N[ye]=Ve(E,N[ye]);let Z=N[0],se=r.convert(E.format,E.colorSpace),ae=r.convert(E.type),ge=_(E.internalFormat,se,ae,E.normalized,E.colorSpace),ve=E.isVideoTexture!==!0,Ge=le.__version===void 0||ie===!0,re=te.dataReady,Je=w(E,Z);qe(i.TEXTURE_CUBE_MAP,E);let De;if(E.isDepthTexture){if(ge=y(E.format===Ci,E.type),Ge)if(ve)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ge,Z.width,Z.height);else for(let ye=0;ye<6;ye++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ge,Z.width,Z.height,0,se,ae,null)}else if(ue){ve&&Ge&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,ge,Z.width,Z.height);for(let ye=0;ye<6;ye++){De=N[ye].mipmaps;for(let je=0;je<De.length;je++){let Ot=De[je];E.format!==Ut?se!==null?ve?re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,je,0,0,Ot.width,Ot.height,se,Ot.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,je,ge,Ot.width,Ot.height,0,Ot.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ve?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,je,0,0,Ot.width,Ot.height,se,ae,Ot.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,je,ge,Ot.width,Ot.height,0,se,ae,Ot.data)}}}else{if(De=E.mipmaps,ve&&Ge){De.length>0&&Je++;let ye=Ye(N[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,ge,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(Ae){ve?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,N[ye].width,N[ye].height,se,ae,N[ye].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ge,N[ye].width,N[ye].height,0,se,ae,N[ye].data);for(let je=0;je<De.length;je++){let ni=De[je].image[ye].image;ve?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,je+1,0,0,ni.width,ni.height,se,ae,ni.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,je+1,ge,ni.width,ni.height,0,se,ae,ni.data)}}else{ve?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,se,ae,N[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ge,se,ae,N[ye]);for(let je=0;je<De.length;je++){let Ot=De[je];ve?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,je+1,0,0,se,ae,Ot.image[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,je+1,ge,se,ae,Ot.image[ye])}}}S(E)&&E.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),le.__version=te.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function Tt(I,E,W,ie,te,le){let de=r.convert(W.format,W.colorSpace),j=r.convert(W.type),ee=_(W.internalFormat,de,j,W.normalized,W.colorSpace),ue=n.get(E),Ae=n.get(W);if(Ae.__renderTarget=E,!ue.__hasExternalTextures){let N=Math.max(1,E.width>>le),Z=Math.max(1,E.height>>le);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,le,ee,N,Z,E.depth,0,de,j,null):t.texImage2D(te,le,ee,N,Z,0,de,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),he(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,te,Ae.__webglTexture,0,Et(E)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,te,Ae.__webglTexture,le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ti(I,E,W){if(i.bindRenderbuffer(i.RENDERBUFFER,I),E.depthBuffer){let ie=E.depthTexture,te=ie&&ie.isDepthTexture?ie.type:null,le=y(E.stencilBuffer,te),de=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;he(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et(E),le,E.width,E.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et(E),le,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,le,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,I)}else{let ie=E.textures;for(let te=0;te<ie.length;te++){let le=ie[te],de=r.convert(le.format,le.colorSpace),j=r.convert(le.type),ee=_(le.internalFormat,de,j,le.normalized,le.colorSpace);he(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et(E),ee,E.width,E.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et(E),ee,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ee,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Jt(I,E,W){let ie=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=n.get(E.depthTexture);te.__renderTarget=E;let le=ie?E.depthTexture.image[0]:E.depthTexture.image;(!te.__webglTexture||le.width!==E.width||le.height!==E.height)&&(le.width=E.width,le.height=E.height,E.depthTexture.needsUpdate=!0),ie?me(E.depthTexture,0):ce(E.depthTexture,0);let de=te.__webglTexture,j=Et(E),ee=ie?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,ue=E.depthTexture.format===Ci?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Si)he(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,ee,de,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,ue,ee,de,0);else if(E.depthTexture.format===Ci)he(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,ee,de,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,ue,ee,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function En(I){let E=n.get(I),W=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let ie=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ie){let te=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ie.removeEventListener("dispose",te)};ie.addEventListener("dispose",te),E.__depthDisposeCallback=te}E.__boundDepthTexture=ie}if(I.depthTexture&&!E.__autoAllocateDepthBuffer)if(W)for(let ie=0;ie<6;ie++)Jt(E.__webglFramebuffer[ie],I,ie);else I.texture.mipmaps.length>0?Jt(E.__webglFramebuffer[0],I,0):Jt(E.__webglFramebuffer,I,0);else if(W){E.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ie]),E.__webglDepthbuffer[ie]===void 0)E.__webglDepthbuffer[ie]=i.createRenderbuffer(),ti(E.__webglDepthbuffer[ie],I,!1);else{let te=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=E.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,le)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),ti(E.__webglDepthbuffer,I,!1);else{let te=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,le)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Gn(I,E,W){let ie=n.get(I);E!==void 0&&Tt(ie.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&En(I)}function Hn(I){let E=I.texture,W=n.get(I),ie=n.get(E);I.addEventListener("dispose",D),L(I);let te=I.textures,le=I.isWebGLCubeRenderTarget===!0,de=te.length>1;if(de||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=E.version,o.memory.textures++),le){W.__webglFramebuffer=[];for(let j=0;j<6;j++)if(E.mipmaps.length>0){W.__webglFramebuffer[j]=[];for(let ee=0;ee<E.mipmaps.length;ee++)W.__webglFramebuffer[j][ee]=i.createFramebuffer()}else W.__webglFramebuffer[j]=i.createFramebuffer()}else{if(E.mipmaps.length>0){W.__webglFramebuffer=[];for(let j=0;j<E.mipmaps.length;j++)W.__webglFramebuffer[j]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(de)for(let j=0,ee=te.length;j<ee;j++){let ue=n.get(te[j]);ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&he(I)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let j=0;j<te.length;j++){let ee=te[j];W.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[j]);let ue=r.convert(ee.format,ee.colorSpace),Ae=r.convert(ee.type),N=_(ee.internalFormat,ue,Ae,ee.normalized,ee.colorSpace,I.isXRRenderTarget===!0),Z=Et(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,N,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,W.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),ti(W.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(le){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),qe(i.TEXTURE_CUBE_MAP,E);for(let j=0;j<6;j++)if(E.mipmaps.length>0)for(let ee=0;ee<E.mipmaps.length;ee++)Tt(W.__webglFramebuffer[j][ee],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ee);else Tt(W.__webglFramebuffer[j],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);S(E)?b(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(de){for(let j=0,ee=te.length;j<ee;j++){let ue=te[j],Ae=n.get(ue),N=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(N=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(N,Ae.__webglTexture),qe(N,ue),Tt(W.__webglFramebuffer,I,ue,i.COLOR_ATTACHMENT0+j,N,0),S(ue)&&b(N)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(j=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,ie.__webglTexture),qe(j,E),E.mipmaps.length>0)for(let ee=0;ee<E.mipmaps.length;ee++)Tt(W.__webglFramebuffer[ee],I,E,i.COLOR_ATTACHMENT0,j,ee);else Tt(W.__webglFramebuffer,I,E,i.COLOR_ATTACHMENT0,j,0);S(E)?b(j):E.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&En(I)}function z(I){let E=I.textures;for(let W=0,ie=E.length;W<ie;W++){let te=E[W];if(S(te)&&te.mipmapsAutoUpdate===!0){let le=T(I),de=n.get(te).__webglTexture;t.bindTexture(le,de),b(le),t.unbindTexture()}}}let Wn=[];function At(I){if(I.samples>0){if(he(I)===!1){let E=I.textures,W=I.width,ie=I.height,te=i.COLOR_BUFFER_BIT,le=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=n.get(I),j=E.length>1;if(j)for(let ue=0;ue<E.length;ue++)t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let ue=0;ue<E.length;ue++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,de.__webglColorRenderbuffer[ue]);let Ae=n.get(E[ue]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ae,0)}i.blitFramebuffer(0,0,W,ie,0,0,W,ie,te,i.NEAREST),l===!0&&(Wn.length=0,Wn.push(i.COLOR_ATTACHMENT0+ue),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Wn.push(le),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Wn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let ue=0;ue<E.length;ue++){t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,de.__webglColorRenderbuffer[ue]);let Ae=n.get(E[ue]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,Ae,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let E=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Et(I){return Math.min(s.maxSamples,I.samples)}function he(I){let E=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Wt(I){let E=o.render.frame;u.get(I)!==E&&(u.set(I,E),I.update())}function Ve(I,E){let W=I.colorSpace,ie=I.format,te=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==ao&&W!==Dn&&(ot.getTransfer(W)===vt?(ie!==Ut||te!==_n)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):He("WebGLTextures: Unsupported texture color space:",W)),E}function Ye(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=$e,this.resetTextureUnits=Y,this.getTextureUnits=oe,this.setTextureUnits=Se,this.setTexture2D=ce,this.setTexture2DArray=xe,this.setTexture3D=Ce,this.setTextureCube=me,this.rebindTextures=Gn,this.setupRenderTarget=Hn,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=En,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=he,this.dispose=B}function G1(i,e){function t(n,s=Dn){let r,o=ot.getTransfer(s);if(n===_n)return i.UNSIGNED_BYTE;if(n===Bl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ah)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Eh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===wh)return i.BYTE;if(n===Th)return i.SHORT;if(n===Ir)return i.UNSIGNED_SHORT;if(n===Ol)return i.INT;if(n===Ln)return i.UNSIGNED_INT;if(n===en)return i.FLOAT;if(n===tn)return i.HALF_FLOAT;if(n===Rh)return i.ALPHA;if(n===Ch)return i.RGB;if(n===Ut)return i.RGBA;if(n===Si)return i.DEPTH_COMPONENT;if(n===Ci)return i.DEPTH_STENCIL;if(n===Lr)return i.RED;if(n===Vl)return i.RED_INTEGER;if(n===ys)return i.RG;if(n===Gl)return i.RG_INTEGER;if(n===Hl)return i.RGBA_INTEGER;if(n===Eo||n===Ro||n===Co||n===Po)if(o===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wl||n===ql||n===Xl||n===$l)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ql)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$l)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yl||n===Zl||n===Kl||n===Jl||n===Ql||n===Io||n===jl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Yl||n===Zl)return o===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Kl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Jl)return r.COMPRESSED_R11_EAC;if(n===Ql)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Io)return r.COMPRESSED_RG11_EAC;if(n===jl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===uc||n===hc||n===dc||n===fc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ec)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ic)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===oc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ac)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===lc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===dc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pc||n===mc||n===gc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===pc)return o===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===mc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vc||n===yc||n===Lo||n===xc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===vc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Lo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var H1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,W1=`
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

}`,$h=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new yo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new it({vertexShader:H1,fragmentShader:W1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ze(new Ki(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yh=class extends Mi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,p=null,h=null,g=null,x=typeof XRWebGLBinding<"u",m=new $h,f={},v=t.getContextAttributes(),S=null,b=null,T=[],_=[],y=new Le,w=null,L=null,P=new yn;P.viewport=new Pe;let F=new yn;F.viewport=new Pe;let D=[P,F],C=new Fl,U=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ce=T[Q];return ce===void 0&&(ce=new wr,T[Q]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(Q){let ce=T[Q];return ce===void 0&&(ce=new wr,T[Q]=ce),ce.getGripSpace()},this.getHand=function(Q){let ce=T[Q];return ce===void 0&&(ce=new wr,T[Q]=ce),ce.getHandSpace()};function V(Q){let ce=_.indexOf(Q.inputSource);if(ce===-1)return;let xe=T[ce];xe!==void 0&&(xe.update(Q.inputSource,Q.frame,c||o),xe.dispatchEvent({type:Q.type,data:Q.inputSource}))}function O(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",G);for(let Q=0;Q<T.length;Q++){let ce=_[Q];ce!==null&&(_[Q]=null,T[Q].disconnect(ce))}U=null,B=null,m.reset();for(let Q in f)delete f[Q];if(e.setRenderTarget(S),h=null,p=null,d=null,s=null,b=null,$e.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(y.width,y.height,!1),L!==null){let Q=L.camera;Q.fov=L.fov,Q.zoom=L.zoom,Q.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return p!==null?p:h},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",O),s.addEventListener("inputsourceschange",G),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,Ce=null,me=null;v.depth&&(me=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=v.stencil?Ci:Si,Ce=v.stencil?$s:Ln);let Be={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};d=this.getBinding(),p=d.createProjectionLayer(Be),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),b=new Vt(p.textureWidth,p.textureHeight,{format:Ut,type:_n,depthTexture:new Pn(p.textureWidth,p.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let xe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,xe),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),b=new Vt(h.framebufferWidth,h.framebufferHeight,{format:Ut,type:_n,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),$e.setContext(s),$e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(Q){for(let ce=0;ce<Q.removed.length;ce++){let xe=Q.removed[ce],Ce=_.indexOf(xe);Ce>=0&&(_[Ce]=null,T[Ce].disconnect(xe))}for(let ce=0;ce<Q.added.length;ce++){let xe=Q.added[ce],Ce=_.indexOf(xe);if(Ce===-1){for(let Be=0;Be<T.length;Be++)if(Be>=_.length){_.push(xe),Ce=Be;break}else if(_[Be]===null){_[Be]=xe,Ce=Be;break}if(Ce===-1)break}let me=T[Ce];me&&me.connect(xe)}}function H(Q,ce){ce===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ce.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ce=Q.near,xe=Q.far;m.texture!==null&&(m.depthNear>0&&(ce=m.depthNear),m.depthFar>0&&(xe=m.depthFar)),C.near=F.near=P.near=ce,C.far=F.far=P.far=xe,(U!==C.near||B!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),U=C.near,B=C.far),C.layers.mask=Q.layers.mask|6,P.layers.mask=C.layers.mask&-5,F.layers.mask=C.layers.mask&-3;let Ce=Q.parent,me=C.cameras;H(C,Ce);for(let Be=0;Be<me.length;Be++)H(me[Be],Ce);C.projectionMatrix.copy(P.projectionMatrix),C.projectionMatrixInverse.copy(P.projectionMatrixInverse),L===null&&Q.isPerspectiveCamera&&(L={camera:Q,fov:Q.fov,zoom:Q.zoom}),Y(Q,C,Ce)};function Y(Q,ce,xe){xe===null?Q.matrix.copy(ce.matrixWorld):(Q.matrix.copy(xe.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ce.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ce.projectionMatrix),Q.projectionMatrixInverse.copy(ce.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=fl*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(p===null&&h===null))return l},this.setFoveation=function(Q){l=Q,p!==null&&(p.fixedFoveation=Q),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(Q){return f[Q]};let oe=null;function Se(Q,ce){if(u=ce.getViewerPose(c||o),g=ce,u!==null){let xe=u.views;h!==null&&(e.setRenderTargetFramebuffer(b,h.framebuffer),e.setRenderTarget(b));let Ce=!1;xe.length!==C.cameras.length&&(C.cameras.length=0,Ce=!0);for(let we=0;we<xe.length;we++){let qe=xe[we],ft=null;if(h!==null)ft=h.getViewport(qe);else{let kt=d.getViewSubImage(p,qe);ft=kt.viewport,we===0&&(e.setRenderTargetTextures(b,kt.colorTexture,kt.depthStencilTexture),e.setRenderTarget(b))}let Ke=D[we];Ke===void 0&&(Ke=new yn,Ke.layers.enable(we),Ke.viewport=new Pe,D[we]=Ke),Ke.matrix.fromArray(qe.transform.matrix),Ke.matrix.decompose(Ke.position,Ke.quaternion,Ke.scale),Ke.projectionMatrix.fromArray(qe.projectionMatrix),Ke.projectionMatrixInverse.copy(Ke.projectionMatrix).invert(),Ke.viewport.set(ft.x,ft.y,ft.width,ft.height),we===0&&(C.matrix.copy(Ke.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Ce===!0&&C.cameras.push(Ke)}let me=s.enabledFeatures;if(me&&me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let we=d.getDepthInformation(xe[0]);we&&we.isValid&&we.texture&&m.init(we,s.renderState)}if(me&&me.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let we=0;we<xe.length;we++){let qe=xe[we].camera;if(qe){let ft=f[qe];ft||(ft=new yo,f[qe]=ft);let Ke=d.getCameraImage(qe);ft.sourceTexture=Ke}}}}for(let xe=0;xe<T.length;xe++){let Ce=_[xe],me=T[xe];Ce!==null&&me!==void 0&&me.update(Ce,ce,c||o)}oe&&oe(Q,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),g=null}let $e=new $p;$e.setAnimationLoop(Se),this.setAnimationLoop=function(Q){oe=Q},this.dispose=function(){}}},q1=new Me,im=new Ue;im.set(-1,0,0,0,1,0,0,0,1);function X1(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Nh(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,v,S,b){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(m,f):f.isMeshLambertMaterial?(r(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(m,f),p(m,f),f.isMeshPhysicalMaterial&&h(m,f,b)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,v,S):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Gt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Gt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let v=e.get(f),S=v.envMap,b=v.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(q1.makeRotationFromEuler(b)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(im),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,v,S){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*v,m.scale.value=S*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function p(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function h(m,f,v){m.ior.value=f.ior,f.diffuseRoughness>0&&(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Gt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let v=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $1(i,e,t,n){let s={},r={};function o(v,S){let b=S.program;n.uniformBlockBinding(v,b,s[v.id])}function a(v,S){let b=s[v.id];b===void 0&&(g(v),b=l(v),s[v.id]=b,v.addEventListener("dispose",m));let T=S.program;n.updateUBOMapping(v,T);let _=e.render.frame;r[v.id]!==_&&(c(v),r[v.id]=_)}function l(v){let S=i.createBuffer(),b=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,b,T),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(v){let S=s[v.id],b=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let _=0,y=b.length;_<y;_++){let w=b[_];if(Array.isArray(w))for(let L=0,P=w.length;L<P;L++)u(w[L],_,L,T);else u(w,_,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,S,b,T){if(p(v,S,b,T)===!0){let _=v.__offset,y=v.value;if(Array.isArray(y)){let w=0;for(let L=0;L<y.length;L++){let P=y[L],F=x(P,!0);d(P,v.__data,w),w+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,v.__data)}}function d(v,S,b){typeof v=="number"||typeof v=="boolean"?S[b]=v:v.isMatrix3?(S[b]=v.elements[0],S[b+1]=v.elements[1],S[b+2]=v.elements[2],S[b+3]=0,S[b+4]=v.elements[3],S[b+5]=v.elements[4],S[b+6]=v.elements[5],S[b+7]=0,S[b+8]=v.elements[6],S[b+9]=v.elements[7],S[b+10]=v.elements[8],S[b+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-b),b):v.toArray(S,b)}function p(v,S,b,T){let _=v.value,y=S+"_"+b;if(Array.isArray(_)){T[y]===void 0&&(T[y]=[]);let w=T[y],L=!1;for(let P=0;P<_.length;P++)h(_[P],w,P)===!0&&(L=!0);return L}return h(_,T,y)}function h(v,S,b){if(S[b]===void 0)return typeof v=="number"||typeof v=="boolean"?S[b]=v:ArrayBuffer.isView(v)?S[b]=v.slice():S[b]=v.clone(),!0;{let T=S[b];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return S[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function g(v){let S=v.uniforms,b=0,T=16;for(let y=0,w=S.length;y<w;y++){let L=Array.isArray(S[y])?S[y]:[S[y]];for(let P=0,F=L.length;P<F;P++){let D=L[P],C=Array.isArray(D.value)?D.value:[D.value],U=Array.isArray(S[y])||Array.isArray(D.value),B=b;for(let O=0,G=C.length;O<G;O++){let H=C[O],Y=x(H,U),oe=b%T,Se=oe%Y.boundary,$e=oe+Se;b+=Se,$e!==0&&T-$e<Y.storage&&(b+=T-$e),O===0&&(B=b),b+=Y.storage}let V=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new V((b-B)/Float32Array.BYTES_PER_ELEMENT),D.__offset=B}}let _=b%T;return _>0&&(b+=T-_),v.__size=b,v.__cache={},this}function x(v,S){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(v){let S=v.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:f}}var Y1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pi=null;function Z1(){return Pi===null&&(Pi=new Yi(Y1,16,16,ys,tn),Pi.name="DFG_LUT",Pi.minFilter=yt,Pi.magFilter=yt,Pi.wrapS=xn,Pi.wrapT=xn,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}var Ec=class{constructor(e={}){let{canvas:t=yp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1,outputBufferType:h=_n}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let x=h,m=new Set([Hl,Gl,Vl]),f=new Set([_n,Ln,Ir,$s,Bl,zl]),v=new Uint32Array(4),S=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,_=null,y=[],w=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,F=!1,D=null,C=null,U=null,B=null;this._outputColorSpace=zt;let V=0,O=0,G=null,H=-1,Y=null,oe=new Pe,Se=new Pe,$e=null,Q=new We(0),ce=0,xe=t.width,Ce=t.height,me=1,Be=null,Qe=null,we=new Pe(0,0,xe,Ce),qe=new Pe(0,0,xe,Ce),ft=!1,Ke=new Hs,kt=new vl,Pt=!1,Vn=!1,Tt=new Me,ti=new M,Jt=new Pe,En={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Gn=!1;function Hn(){return G===null?me:1}let z=n;function Wn(R,k){return t.getContext(R,k)}let At,Et,he,Wt,Ve,Ye,I,E,W,ie,te,le,de,j,ee,ue,Ae,N,Z,se,ae,ge,ve;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Je,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",ye,!1),z===null){let k="webgl2";if(z=Wn(k,R),z===null)throw Wn(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ge()}catch(R){throw t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),He("WebGLRenderer: "+R.message),R}function Ge(){At=new o_(z),At.init(),ae=new G1(z,At),Et=new Zx(z,At,e,ae),he=new z1(z,At),Et.reversedDepthBuffer&&p&&he.buffers.depth.setReversed(!0),C=z.createFramebuffer(),U=z.createFramebuffer(),B=z.createFramebuffer(),Wt=new c_(z),Ve=new A1,Ye=new V1(z,At,he,Ve,Et,ae,Wt),I=new r_(P),E=new lv(z),ge=new $x(z,E),W=new a_(z,E,Wt,ge),ie=new h_(z,W,E,ge,Wt),N=new u_(z,Et,Ye),ee=new Kx(Ve),te=new T1(P,I,At,Et,ge,ee),le=new X1(P,Ve),de=new R1,j=new N1(At),Ae=new Xx(P,I,he,ie,g,l),ue=new B1(P,ie,Et),ve=new $1(z,Wt,Et,he),Z=new Yx(z,At,Wt),se=new l_(z,At,Wt),Wt.programs=te.programs,P.capabilities=Et,P.extensions=At,P.properties=Ve,P.renderLists=de,P.shadowMap=ue,P.state=he,P.info=Wt}x!==_n&&(L=new f_(x,t.width,t.height,a,s,r));let re=new Yh(P,z);this.xr=re,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let R=At.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=At.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(R){R===void 0||R===me||(me=R,this.setSize(xe,Ce,!1))},this.getSize=function(R){return R.set(xe,Ce)},this.setSize=function(R,k,$=!0){if(re.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=R,Ce=k,t.width=Math.floor(R*me),t.height=Math.floor(k*me),$===!0&&(t.style.width=R+"px",t.style.height=k+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,R,k)},this.getDrawingBufferSize=function(R){return R.set(xe*me,Ce*me).floor()},this.setDrawingBufferSize=function(R,k,$){xe=R,Ce=k,me=$,t.width=Math.floor(R*$),t.height=Math.floor(k*$),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,R,k)},this.setEffects=function(R){if(x===_n){He("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let k=0;k<R.length;k++)if(R[k].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(oe)},this.getViewport=function(R){return R.copy(we)},this.setViewport=function(R,k,$,q){R.isVector4?we.set(R.x,R.y,R.z,R.w):we.set(R,k,$,q),he.viewport(oe.copy(we).multiplyScalar(Hn()).round())},this.getScissor=function(R){return R.copy(qe)},this.setScissor=function(R,k,$,q){R.isVector4?qe.set(R.x,R.y,R.z,R.w):qe.set(R,k,$,q),he.scissor(Se.copy(qe).multiplyScalar(Hn()).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(R){he.setScissorTest(ft=R)},this.setOpaqueSort=function(R){Be=R},this.setTransparentSort=function(R){Qe=R},this.getClearColor=function(R){return R.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(R=!0,k=!0,$=!0){let q=0;if(R){let X=!1;if(G!==null){let fe=G.texture.format;X=m.has(fe)}if(X){let fe=G.texture.type,Ee=f.has(fe),pe=Ae.getClearColor(),be=Ae.getClearAlpha(),ke=pe.r,Xe=pe.g,rt=pe.b;Ee?(v[0]=ke,v[1]=Xe,v[2]=rt,v[3]=be,z.clearBufferuiv(z.COLOR,0,v)):(S[0]=ke,S[1]=Xe,S[2]=rt,S[3]=be,z.clearBufferiv(z.COLOR,0,S))}else q|=z.COLOR_BUFFER_BIT}k&&(q|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(q|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&z.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),D=R},this.dispose=function(){t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),L!==null&&L.dispose(),Ae.dispose(),de.dispose(),j.dispose(),Ye.dispose(),Ve.dispose(),I.dispose(),ie.dispose(),W.dispose(),ge.dispose(),ve.dispose(),te.dispose(),re.dispose(),re.removeEventListener("sessionstart",Od),re.removeEventListener("sessionend",Bd),Rs.stop()};function Je(R){R.preventDefault(),Lh("WebGLRenderer: Context Lost."),F=!0}function De(){Lh("WebGLRenderer: Context Restored."),F=!1;let R=Wt.autoReset,k=ue.enabled,$=ue.autoUpdate,q=ue.needsUpdate,X=ue.type;Ge(),Wt.autoReset=R,ue.enabled=k,ue.autoUpdate=$,ue.needsUpdate=q,ue.type=X}function ye(R){He("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function je(R){let k=R.target;k.removeEventListener("dispose",je),Ot(k)}function Ot(R){ni(R),Ve.remove(R)}function ni(R){let k=Ve.get(R).programs;k!==void 0&&(k.forEach(function($){te.releaseProgram($)}),(R.isShaderMaterial||R.isNodeMaterial)&&te.releaseShaderCache(R))}this.renderBufferDirect=function(R,k,$,q,X,fe){k===null&&(k=En);let Ee=X.isMesh&&X.matrixWorld.determinantAffine()<0,pe=sg(R,k,$,q,X);he.setMaterial(q,Ee);let be=$.index,ke=1;if(q.wireframe===!0){if(be=W.getWireframeAttribute($),be===void 0)return;ke=2}let Xe=$.drawRange,rt=$.attributes.position,Ie=Xe.start*ke,nt=(Xe.start+Xe.count)*ke;fe!==null&&(Ie=Math.max(Ie,fe.start*ke),nt=Math.min(nt,(fe.start+fe.count)*ke)),be!==null?(Ie=Math.max(Ie,0),nt=Math.min(nt,be.count)):rt!=null&&(Ie=Math.max(Ie,0),nt=Math.min(nt,rt.count));let It=nt-Ie;if(It<0||It===1/0)return;ge.setup(X,q,pe,$,be);let _t,xt=Z;if(be!==null&&(_t=E.get(be),xt=se,xt.setIndex(_t)),X.isMesh)q.wireframe===!0?(he.setLineWidth(q.wireframeLinewidth*Hn()),xt.setMode(z.LINES)):xt.setMode(z.TRIANGLES);else if(X.isLine){let cn=q.linewidth;cn===void 0&&(cn=1),he.setLineWidth(cn*Hn()),X.isLineSegments?xt.setMode(z.LINES):X.isLineLoop?xt.setMode(z.LINE_LOOP):xt.setMode(z.LINE_STRIP)}else X.isPoints?xt.setMode(z.POINTS):X.isSprite&&xt.setMode(z.TRIANGLES);if(X.isBatchedMesh)if(At.get("WEBGL_multi_draw"))xt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let cn=X._multiDrawStarts,Re=X._multiDrawCounts,vn=X._multiDrawCount,pt=be?E.get(be).bytesPerElement:1,Cs=Ve.get(q).currentProgram.getUniforms();for(let un=0;un<vn;un++)Cs.setValue(z,"_gl_DrawID",un),xt.render(cn[un]/pt,Re[un])}else if(X.isInstancedMesh)xt.renderInstances(Ie,It,X.count);else if($.isInstancedBufferGeometry){let cn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Re=Math.min($.instanceCount,cn);xt.renderInstances(Ie,It,Re)}else xt.render(Ie,It)};function kd(R,k,$,q){D!==null&&R.isNodeMaterial&&D.setObject(q,R),Pt===!0&&ee.setState(R,$,!1),R.transparent===!0&&R.side===Lt&&R.forceSinglePass===!1?(R.side=Gt,R.needsUpdate=!0,Jr(R,k,q),R.side=Ei,R.needsUpdate=!0,Jr(R,k,q),R.side=Lt):Jr(R,k,q)}this.compile=function(R,k,$=null){$===null&&($=R),D!==null&&D.renderStart(R,k,$),_=j.get($),_.init(k),w.push(_),$.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(_.pushLight(X),X.castShadow&&_.pushShadow(X))}),R!==$&&R.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(_.pushLight(X),X.castShadow&&_.pushShadow(X))}),_.setupLights(),D!==null&&D.updateLights(_.state.lightsArray),Vn=this.localClippingEnabled,Pt=ee.init(this.clippingPlanes,Vn),Pt===!0&&ee.setGlobalState(this.clippingPlanes,k),D!==null&&ue.render(_.state.shadowsArray,$,k);let q=new Set;return R.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let fe=X.material;if(fe)if(Array.isArray(fe))for(let Ee=0;Ee<fe.length;Ee++){let pe=fe[Ee];kd(pe,$,k,X),q.add(pe)}else kd(fe,$,k,X),q.add(fe)}),_=w.pop(),D!==null&&D.renderEnd(),q},this.compileAsync=function(R,k,$=null){let q=this.compile(R,k,$);return new Promise(X=>{function fe(){if(q.forEach(function(Ee){let be=Ve.get(Ee).currentProgram;(be===void 0||be.isReady())&&q.delete(Ee)}),q.size===0){X(R);return}setTimeout(fe,10)}At.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let Mu=null;function ng(R){Mu&&Mu(R)}function Od(){Rs.stop()}function Bd(){Rs.start()}let Rs=new $p;Rs.setAnimationLoop(ng),typeof self<"u"&&Rs.setContext(self),this.setAnimationLoop=function(R){Mu=R,re.setAnimationLoop(R),R===null?Rs.stop():Rs.start()},re.addEventListener("sessionstart",Od),re.addEventListener("sessionend",Bd),this.render=function(R,k){if(k!==void 0&&k.isCamera!==!0){He("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;D!==null&&D.renderStart(R,k);let $=re.enabled===!0&&re.isPresenting===!0,q=L!==null&&(G===null||$)&&L.begin(P,G);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(k),k=re.getCamera()),R.isScene===!0&&R.onBeforeRender(P,R,k,G),_=j.get(R,w.length),_.init(k),_.state.textureUnits=Ye.getTextureUnits(),w.push(_),Tt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?kt.setFromArrayCamera(k):Ke.setFromProjectionMatrix(Tt,Xn,k.reversedDepth),Vn=this.localClippingEnabled,Pt=ee.init(this.clippingPlanes,Vn),T=de.get(R,y.length),T.init(),y.push(T),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let Ee=P.xr.getDepthSensingMesh();Ee!==null&&wu(Ee,k,-1/0,P.sortObjects)}wu(R,k,0,P.sortObjects),T.finish(),D!==null&&D.updateLights(_.state.lightsArray),P.sortObjects===!0&&T.sort(Be,Qe),Gn=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,Gn&&Ae.addToRenderList(T,R),this.info.autoReset===!0&&this.info.reset(),Pt===!0&&ee.beginShadows();let X=_.state.shadowsArray;if(ue.render(X,R,k),Pt===!0&&ee.endShadows(),(q&&L.hasRenderPass())===!1){let Ee=T.opaque,pe=T.transmissive;if(_.setupLights(),k.isArrayCamera){let be=k.cameras;if(pe.length>0)for(let ke=0,Xe=be.length;ke<Xe;ke++){let rt=be[ke];Vd(Ee,pe,R,rt)}Gn&&Ae.render(R);for(let ke=0,Xe=be.length;ke<Xe;ke++){let rt=be[ke];zd(T,R,rt,rt.viewport)}}else pe.length>0&&Vd(Ee,pe,R,k),Gn&&Ae.render(R),zd(T,R,k)}G!==null&&O===0&&(Ye.updateMultisampleRenderTarget(G),Ye.updateRenderTargetMipmap(G)),q&&L.end(P),R.isScene===!0&&R.onAfterRender(P,R,k),ge.resetDefaultState(),H=-1,Y=null,w.pop(),w.length>0?(_=w[w.length-1],Ye.setTextureUnits(_.state.textureUnits),Pt===!0&&ee.setGlobalState(P.clippingPlanes,_.state.camera)):_=null,y.pop(),y.length>0?T=y[y.length-1]:T=null,D!==null&&D.renderEnd()};function wu(R,k,$,q){if(R.visible===!1)return;if(R.layers.test(k.layers)){if(R.isGroup)$=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(k);else if(R.isLight)_.pushLight(R),R.castShadow&&_.pushShadow(R);else if(R.isSprite){let Ee=k.isArrayCamera?kt:Ke;if(!R.frustumCulled||R.intersectsFrustum(Ee)){q&&Jt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Tt);let pe=ie.update(R),be=R.material;be.visible&&T.push(R,pe,be,$,Jt.z,null,k)}}else if(R.isMesh||R.isLine||R.isPoints){let Ee=k.isArrayCamera?kt:Ke;if(!R.frustumCulled||R.intersectsFrustum(Ee)){let pe=ie.update(R),be=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Jt.copy(R.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Jt.copy(pe.boundingSphere.center)),Jt.applyMatrix4(R.matrixWorld).applyMatrix4(Tt)),Array.isArray(be)){let ke=pe.groups;for(let Xe=0,rt=ke.length;Xe<rt;Xe++){let Ie=ke[Xe],nt=be[Ie.materialIndex];nt&&nt.visible&&T.push(R,pe,nt,$,Jt.z,Ie,k)}}else be.visible&&T.push(R,pe,be,$,Jt.z,null,k)}}}let fe=R.children;for(let Ee=0,pe=fe.length;Ee<pe;Ee++)wu(fe[Ee],k,$,q)}function zd(R,k,$,q){let{opaque:X,transmissive:fe,transparent:Ee}=R;_.setupLightsView($),Pt===!0&&ee.setGlobalState(P.clippingPlanes,$),q&&he.viewport(oe.copy(q)),X.length>0&&ga(X,k,$),fe.length>0&&ga(fe,k,$),Ee.length>0&&ga(Ee,k,$),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Vd(R,k,$,q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[q.id]===void 0){let Ie=At.has("EXT_color_buffer_half_float")||At.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[q.id]=new Vt(1,1,{generateMipmaps:!0,type:Ie?tn:_n,minFilter:Kn,samples:Math.max(4,Et.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}let fe=_.state.transmissionRenderTarget[q.id],Ee=q.viewport||oe;fe.setSize(Ee.z*P.transmissionResolutionScale,Ee.w*P.transmissionResolutionScale);let pe=P.getRenderTarget(),be=P.getActiveCubeFace(),ke=P.getActiveMipmapLevel();P.setRenderTarget(fe),P.getClearColor(Q),ce=P.getClearAlpha(),ce<1&&P.setClearColor(16777215,.5),P.clear(),Gn&&Ae.render($);let Xe=P.toneMapping;P.toneMapping=Zn;let rt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),_.setupLightsView(q),Pt===!0&&ee.setGlobalState(P.clippingPlanes,q),ga(R,$,q),Ye.updateMultisampleRenderTarget(fe),Ye.updateRenderTargetMipmap(fe),At.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let nt=0,It=k.length;nt<It;nt++){let _t=k[nt],{object:xt,geometry:cn,material:Re,group:vn}=_t;if(Re.side===Lt&&xt.layers.test(q.layers)){let pt=Re.side;Re.side=Gt,Re.needsUpdate=!0,Gd(xt,$,q,cn,Re,vn),Re.side=pt,Re.needsUpdate=!0,Ie=!0}}Ie===!0&&(Ye.updateMultisampleRenderTarget(fe),Ye.updateRenderTargetMipmap(fe))}P.setRenderTarget(pe,be,ke),P.setClearColor(Q,ce),rt!==void 0&&(q.viewport=rt),P.toneMapping=Xe}function ga(R,k,$){let q=k.isScene===!0?k.overrideMaterial:null;for(let X=0,fe=R.length;X<fe;X++){let Ee=R[X],{object:pe,geometry:be,group:ke}=Ee,Xe=Ee.material;Xe.allowOverride===!0&&q!==null&&(Xe=q),pe.layers.test($.layers)&&Gd(pe,k,$,be,Xe,ke)}}function Gd(R,k,$,q,X,fe){D!==null&&X.isNodeMaterial&&D.setObject(R,X),R.onBeforeRender(P,k,$,q,X,fe),R.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),X.onBeforeRender(P,k,$,q,R,fe),X.transparent===!0&&X.side===Lt&&X.forceSinglePass===!1?(X.side=Gt,X.needsUpdate=!0,P.renderBufferDirect($,k,q,X,R,fe),X.side=Ei,X.needsUpdate=!0,P.renderBufferDirect($,k,q,X,R,fe),X.side=Lt):P.renderBufferDirect($,k,q,X,R,fe),R.onAfterRender(P,k,$,q,X,fe)}function Hd(R){let k=0;for(let $ of R)$.texture!==null&&k++;return k}function Jr(R,k,$){k.isScene!==!0&&(k=En);let q=Ve.get(R),X=_.state.lights,fe=_.state.shadowsArray,Ee=X.state.version,pe=te.getParameters(R,X.state,fe,k,$,_.state.lightProbeGridArray),be=te.getProgramCacheKey(pe),ke=q.programs;q.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?k.environment:null,q.fog=k.fog;let Xe=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;q.envMap=I.get(R.envMap||q.environment,Xe),q.envMapRotation=q.environment!==null&&R.envMap===null?k.environmentRotation:R.envMapRotation,ke===void 0&&(R.addEventListener("dispose",je),ke=new Map,q.programs=ke,q.programVariants=new Map);let rt=ke.get(be);if(rt!==void 0){if(q.currentProgram===rt&&q.lightsStateVersion===Ee)return qd(R,pe),rt}else pe.uniforms=te.getUniforms(R),D!==null&&R.isNodeMaterial&&D.build(R,$,pe),R.onBeforeCompile(pe,P),rt=te.acquireProgram(pe,be),ke.set(be,rt),q.uniforms=pe.uniforms;let Ie=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ie.clippingPlanes=ee.uniform),qd(R,pe),q.needsLights=og(R),q.lightsStateVersion=Ee,q.needsLights&&(Ie.ambientLightColor.value=X.state.ambient,Ie.sunLights.value=X.state.sun,Ie.sunLightShadows.value=X.state.sunShadow,Ie.directionalLights.value=X.state.directional,Ie.directionalLightShadows.value=X.state.directionalShadow,Ie.spotLights.value=X.state.spot,Ie.spotLightShadows.value=X.state.spotShadow,Ie.rectAreaLights.value=X.state.rectArea,Ie.ltc_1.value=X.state.rectAreaLTC1,Ie.ltc_2.value=X.state.rectAreaLTC2,Ie.pointLights.value=X.state.point,Ie.pointLightShadows.value=X.state.pointShadow,Ie.hemisphereLights.value=X.state.hemi,Ie.sunShadowMatrix.value=X.state.sunShadowMatrix,Ie.sunShadowCascade.value=X.state.sunShadowCascade,Ie.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ie.spotLightMatrix.value=X.state.spotLightMatrix,Ie.spotLightMap.value=X.state.spotLightMap,Ie.pointShadowMatrix.value=X.state.pointShadowMatrix),q.numLightProbeGrids=Hd(_.state.lightProbeGridArray),q.currentProgram=rt,q.uniformsList=null,rt}function ig(R,k,$,q,X){let fe=Ve.get(R),Ee=fe.currentProgram.id+","+q+","+X,pe=fe.programVariants.get(Ee);return pe===void 0?(pe=Jr(R,k,$),fe.programVariants.set(Ee,pe)):(fe.currentProgram=pe,fe.uniformsList=null,fe.outputColorSpace=q,fe.toneMapping=X),pe}function Wd(R){if(R.uniformsList===null){let k=R.currentProgram.getUniforms();R.uniformsList=Dr.seqWithValue(k.seq,R.uniforms)}return R.uniformsList}function qd(R,k){let $=Ve.get(R);$.outputColorSpace=k.outputColorSpace,$.batching=k.batching,$.batchingColor=k.batchingColor,$.instancing=k.instancing,$.instancingColor=k.instancingColor,$.instancingMorph=k.instancingMorph,$.skinning=k.skinning,$.morphTargets=k.morphTargets,$.morphNormals=k.morphNormals,$.morphColors=k.morphColors,$.morphTargetsCount=k.morphTargetsCount,$.numClippingPlanes=k.numClippingPlanes,$.numIntersection=k.numClipIntersection,$.vertexAlphas=k.vertexAlphas,$.vertexTangents=k.vertexTangents,$.toneMapping=k.toneMapping}function sg(R,k,$,q,X){k.isScene!==!0&&(k=En),Ye.resetTextureUnits();let fe=k.fog,Ee=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?k.environment:null,pe=G===null?P.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:ot.workingColorSpace,be=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,ke=I.get(q.envMap||Ee,be),Xe=q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,rt=!!$.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ie=!!$.morphAttributes.position,nt=!!$.morphAttributes.normal,It=!!$.morphAttributes.color,_t=Zn;q.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(_t=P.toneMapping);let xt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,cn=xt!==void 0?xt.length:0,Re=Ve.get(q),vn=_.state.lights;if(Pt===!0&&(Vn===!0||R!==Y)){let St=R===Y&&q.id===H;ee.setState(q,R,St)}let pt=!1,Cs=!1;q.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==vn.state.version||X.isBatchedMesh&&Re.batching===!1||!X.isBatchedMesh&&Re.batching===!0||X.isBatchedMesh&&Re.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Re.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Re.instancing===!1||!X.isInstancedMesh&&Re.instancing===!0||X.isSkinnedMesh&&Re.skinning===!1||!X.isSkinnedMesh&&Re.skinning===!0||X.isInstancedMesh&&Re.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Re.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Re.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Re.instancingMorph===!1&&X.morphTexture!==null||Re.envMap!==ke||q.fog===!0&&Re.fog!==fe||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==ee.numPlanes||Re.numIntersection!==ee.numIntersection)||Re.vertexAlphas!==Xe||Re.vertexTangents!==rt||Re.morphTargets!==Ie||Re.morphNormals!==nt||Re.morphColors!==It||Re.morphTargetsCount!==cn||Re.numLightProbeGrids!==Hd(_.state.lightProbeGridArray)?pt=!0:(Re.outputColorSpace!==pe||Re.toneMapping!==_t)&&(Cs=!0):(pt=!0,Re.__version=q.version);let un=Re.currentProgram;(pt===!0||Cs===!0)&&(un=Cs===!0?ig(q,k,X,pe,_t):Jr(q,k,X),D&&q.isNodeMaterial&&D.onUpdateProgram(q,un,Re));let va=!1,os=!1,Ps=!1,ct=un.getUniforms(),Zt=Re.uniforms;if(he.useProgram(un.program)&&(va=!0,os=!0,Ps=!0),q.id!==H&&(H=q.id,os=!0),va||Y!==R){he.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),ct.setValue(z,"projectionMatrix",R.projectionMatrix),ct.setValue(z,"viewMatrix",R.matrixWorldInverse);let qt=ct.map.cameraPosition;qt!==void 0&&qt.setValue(z,ti.setFromMatrixPosition(R.matrixWorld)),Et.logarithmicDepthBuffer&&ct.setValue(z,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ct.setValue(z,"isOrthographic",R.isOrthographicCamera===!0),Y!==R&&(Y=R,os=!0,Ps=!0)}if(Re.needsLights&&(vn.state.sunShadowMap.length>0&&ct.setValue(z,"sunShadowMap",vn.state.sunShadowMap,Ye),vn.state.directionalShadowMap.length>0&&ct.setValue(z,"directionalShadowMap",vn.state.directionalShadowMap,Ye),vn.state.spotShadowMap.length>0&&ct.setValue(z,"spotShadowMap",vn.state.spotShadowMap,Ye),vn.state.pointShadowMap.length>0&&ct.setValue(z,"pointShadowMap",vn.state.pointShadowMap,Ye)),X.isSkinnedMesh){ct.setOptional(z,X,"bindMatrix"),ct.setOptional(z,X,"bindMatrixInverse");let St=X.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),ct.setValue(z,"boneTexture",St.boneTexture,Ye))}X.isBatchedMesh&&(ct.setOptional(z,X,"batchingTexture"),ct.setValue(z,"batchingTexture",X._matricesTexture,Ye),ct.setOptional(z,X,"batchingIdTexture"),ct.setValue(z,"batchingIdTexture",X._indirectTexture,Ye),ct.setOptional(z,X,"batchingColorTexture"),X._colorsTexture!==null&&ct.setValue(z,"batchingColorTexture",X._colorsTexture,Ye));let ii=$.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&N.update(X,$,un),(os||Re.receiveShadow!==X.receiveShadow)&&(Re.receiveShadow=X.receiveShadow,ct.setValue(z,"receiveShadow",X.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&k.environment!==null&&(Zt.envMapIntensity.value=k.environmentIntensity),Zt.dfgLUT!==void 0&&(Zt.dfgLUT.value=Z1()),os){if(ct.setValue(z,"toneMappingExposure",P.toneMappingExposure),Re.needsLights&&rg(Zt,Ps),fe&&q.fog===!0&&le.refreshFogUniforms(Zt,fe),le.refreshMaterialUniforms(Zt,q,me,Ce,_.state.transmissionRenderTarget[R.id]),Re.needsLights&&Re.numLightProbeGrids>0){let St=b,qt=0;for(let yi of _.state.lightProbeGridArray)yi.texture!==null&&(St.textures[qt]=yi.texture,St.min[qt]=yi.boundingBox.min,St.max[qt]=yi.boundingBox.max,St.resolution[qt]=yi.resolution,St.intensity[qt]=yi.intensity,qt++);for(let yi in St)St[yi].length=qt;Zt.probesSH.value=St.textures,Zt.probesMin.value=St.min,Zt.probesMax.value=St.max,Zt.probesResolution.value=St.resolution,Zt.probesIntensity.value=St.intensity}Dr.upload(z,Wd(Re),Zt,Ye)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Dr.upload(z,Wd(Re),Zt,Ye),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ct.setValue(z,"center",X.center),ct.setValue(z,"modelViewMatrix",X.modelViewMatrix),ct.setValue(z,"normalMatrix",X.normalMatrix),ct.setValue(z,"modelMatrix",X.matrixWorld),q.uniformsGroups!==void 0){let St=q.uniformsGroups;for(let qt=0,yi=St.length;qt<yi;qt++){let $d=St[qt];ve.update($d,un),ve.bind($d,un)}}return un}function rg(R,k){R.ambientLightColor.needsUpdate=k,R.sunLights.needsUpdate=k,R.sunLightShadows.needsUpdate=k,R.directionalLights.needsUpdate=k,R.directionalLightShadows.needsUpdate=k,R.pointLights.needsUpdate=k,R.pointLightShadows.needsUpdate=k,R.spotLights.needsUpdate=k,R.spotLightShadows.needsUpdate=k,R.rectAreaLights.needsUpdate=k,R.hemisphereLights.needsUpdate=k}function og(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(R,k,$){let q=Ve.get(R);q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Ve.get(R.texture).__webglTexture=k,Ve.get(R.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:$,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,k){let $=Ve.get(R);$.__webglFramebuffer=k,$.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(R,k=0,$=0){G=R,V=k,O=$;let q=null,X=!1,fe=!1;if(R){let pe=Ve.get(R);if(pe.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(z.FRAMEBUFFER,pe.__webglFramebuffer),oe.copy(R.viewport),Se.copy(R.scissor),$e=R.scissorTest,he.viewport(oe),he.scissor(Se),he.setScissorTest($e),H=-1;return}else if(pe.__webglFramebuffer===void 0)Ye.setupRenderTarget(R);else if(pe.__hasExternalTextures)Ye.rebindTextures(R,Ve.get(R.texture).__webglTexture,Ve.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Xe=R.depthTexture;if(pe.__boundDepthTexture!==Xe){if(Xe!==null&&Ve.has(Xe)&&(R.width!==Xe.image.width||R.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(R)}}let be=R.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(fe=!0);let ke=Ve.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ke[k])?q=ke[k][$]:q=ke[k],X=!0):R.samples>0&&Ye.useMultisampledRTT(R)===!1?q=Ve.get(R).__webglMultisampledFramebuffer:Array.isArray(ke)?q=ke[$]:q=ke,oe.copy(R.viewport),Se.copy(R.scissor),$e=R.scissorTest}else oe.copy(we).multiplyScalar(me).round(),Se.copy(qe).multiplyScalar(me).round(),$e=ft;if($!==0&&(q=C),he.bindFramebuffer(z.FRAMEBUFFER,q)&&he.drawBuffers(R,q),he.viewport(oe),he.scissor(Se),he.setScissorTest($e),X){let pe=Ve.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+k,pe.__webglTexture,$)}else if(fe){let pe=k;for(let be=0;be<R.textures.length;be++){let ke=Ve.get(R.textures[be]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+be,ke.__webglTexture,$,pe)}}else if(R!==null&&$!==0){let pe=Ve.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,pe.__webglTexture,$)}H=-1};function Xd(R){let k=Ve.get(R);return(k.__readFormat!==R.format||k.__readType!==R.type)&&(k.__readFormat=R.format,k.__readType=R.type,k.__formatReadable=Et.textureFormatReadable(R.format),k.__typeReadable=Et.textureTypeReadable(R.type)),k}this.readRenderTargetPixels=function(R,k,$,q,X,fe,Ee,pe=0){if(!(R&&R.isWebGLRenderTarget)){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Ve.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ee!==void 0&&(be=be[Ee]),Array.isArray(be)&&(be=be[0]),be){let ke=he.getBoundFramebuffer(z.READ_FRAMEBUFFER);he.bindFramebuffer(z.READ_FRAMEBUFFER,be);try{let Xe=R.textures[pe],rt=Xe.format,Ie=Xe.type;R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+pe);let nt=Xd(Xe);if(nt.__formatReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(nt.__typeReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=R.width-q&&$>=0&&$<=R.height-X&&z.readPixels(k,$,q,X,ae.convert(rt),ae.convert(Ie),fe)}finally{he.bindFramebuffer(z.READ_FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(R,k,$,q,X,fe,Ee,pe=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Ve.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ee!==void 0&&(be=be[Ee]),Array.isArray(be)&&(be=be[0]),be)if(k>=0&&k<=R.width-q&&$>=0&&$<=R.height-X){let ke=he.getBoundFramebuffer(z.READ_FRAMEBUFFER);he.bindFramebuffer(z.READ_FRAMEBUFFER,be);let Xe=R.textures[pe],rt=Xe.format,Ie=Xe.type;R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+pe);let nt=Xd(Xe);if(nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let It=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,It),z.bufferData(z.PIXEL_PACK_BUFFER,fe.byteLength,z.STREAM_READ),z.readPixels(k,$,q,X,ae.convert(rt),ae.convert(Ie),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),he.bindFramebuffer(z.READ_FRAMEBUFFER,ke);let _t=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await _p(z,_t,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,It),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,fe),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(It),z.deleteSync(_t),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,k=null,$=0){let q=Math.pow(2,-$),X=Math.floor(R.image.width*q),fe=Math.floor(R.image.height*q),Ee=k!==null?k.x:0,pe=k!==null?k.y:0;Ye.setTexture2D(R,0),he.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,$,0,0,Ee,pe,X,fe),he.unbindTexture()},this.copyTextureToTexture=function(R,k,$=null,q=null,X=0,fe=0){let Ee,pe,be,ke,Xe,rt,Ie,nt,It,_t=R.isCompressedTexture?R.mipmaps[fe]:R.image;if($!==null)Ee=$.max.x-$.min.x,pe=$.max.y-$.min.y,be=$.isBox3?$.max.z-$.min.z:1,ke=$.min.x,Xe=$.min.y,rt=$.isBox3?$.min.z:0;else{let ct=Math.pow(2,-X);Ee=Math.floor(R.width*ct),pe=Math.floor(R.height*ct),R.isDataArrayTexture?be=_t.depth:R.isData3DTexture?be=Math.floor(_t.depth*ct):be=1,ke=0,Xe=0,rt=0}q!==null?(Ie=q.x,nt=q.y,It=q.z):(Ie=0,nt=0,It=0);let xt=ae.convert(k.format),cn=ae.convert(k.type),Re;k.isData3DTexture?(Ye.setTexture3D(k,0),Re=z.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Ye.setTexture2DArray(k,0),Re=z.TEXTURE_2D_ARRAY):(Ye.setTexture2D(k,0),Re=z.TEXTURE_2D),he.activeTexture(z.TEXTURE0),he.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,k.flipY),he.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),he.pixelStorei(z.UNPACK_ALIGNMENT,k.unpackAlignment);let vn=he.getParameter(z.UNPACK_ROW_LENGTH),pt=he.getParameter(z.UNPACK_IMAGE_HEIGHT),Cs=he.getParameter(z.UNPACK_SKIP_PIXELS),un=he.getParameter(z.UNPACK_SKIP_ROWS),va=he.getParameter(z.UNPACK_SKIP_IMAGES);he.pixelStorei(z.UNPACK_ROW_LENGTH,_t.width),he.pixelStorei(z.UNPACK_IMAGE_HEIGHT,_t.height),he.pixelStorei(z.UNPACK_SKIP_PIXELS,ke),he.pixelStorei(z.UNPACK_SKIP_ROWS,Xe),he.pixelStorei(z.UNPACK_SKIP_IMAGES,rt);let os=R.isDataArrayTexture||R.isData3DTexture,Ps=k.isDataArrayTexture||k.isData3DTexture;if(R.isDepthTexture){let ct=Ve.get(R),Zt=Ve.get(k),ii=Ve.get(ct.__renderTarget),St=Ve.get(Zt.__renderTarget);he.bindFramebuffer(z.READ_FRAMEBUFFER,ii.__webglFramebuffer),he.bindFramebuffer(z.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let qt=0;qt<be;qt++)os&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ve.get(R).__webglTexture,X,rt+qt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ve.get(k).__webglTexture,fe,It+qt)),z.blitFramebuffer(ke,Xe,ke+Ee,Xe+pe,Ie,nt,Ie+Ee,nt+pe,z.DEPTH_BUFFER_BIT,z.NEAREST);he.bindFramebuffer(z.READ_FRAMEBUFFER,null),he.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(X!==0||R.isRenderTargetTexture||Ve.has(R)){let ct=Ve.get(R),Zt=Ve.get(k);he.bindFramebuffer(z.READ_FRAMEBUFFER,U),he.bindFramebuffer(z.DRAW_FRAMEBUFFER,B);for(let ii=0;ii<be;ii++)os?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ct.__webglTexture,X,rt+ii):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ct.__webglTexture,X),Ps?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Zt.__webglTexture,fe,It+ii):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Zt.__webglTexture,fe),X!==0?z.blitFramebuffer(ke,Xe,ke+Ee,Xe+pe,Ie,nt,Ie+Ee,nt+pe,z.COLOR_BUFFER_BIT,z.NEAREST):Ps?z.copyTexSubImage3D(Re,fe,Ie,nt,It+ii,ke,Xe,Ee,pe):z.copyTexSubImage2D(Re,fe,Ie,nt,ke,Xe,Ee,pe);he.bindFramebuffer(z.READ_FRAMEBUFFER,null),he.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ps?R.isDataTexture||R.isData3DTexture?z.texSubImage3D(Re,fe,Ie,nt,It,Ee,pe,be,xt,cn,_t.data):k.isCompressedArrayTexture?z.compressedTexSubImage3D(Re,fe,Ie,nt,It,_t.width,_t.height,be,xt,_t.data):z.texSubImage3D(Re,fe,Ie,nt,It,Ee,pe,be,xt,cn,_t):R.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,fe,Ie,nt,Ee,pe,xt,cn,_t.data):R.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,fe,Ie,nt,_t.width,_t.height,xt,_t.data):z.texSubImage2D(z.TEXTURE_2D,fe,Ie,nt,Ee,pe,xt,cn,_t);he.pixelStorei(z.UNPACK_ROW_LENGTH,vn),he.pixelStorei(z.UNPACK_IMAGE_HEIGHT,pt),he.pixelStorei(z.UNPACK_SKIP_PIXELS,Cs),he.pixelStorei(z.UNPACK_SKIP_ROWS,un),he.pixelStorei(z.UNPACK_SKIP_IMAGES,va),fe===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&z.generateMipmap(Re),he.unbindTexture()},this.initRenderTarget=function(R){Ve.get(R).__webglFramebuffer===void 0&&Ye.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Ye.setTextureCube(R,0):R.isData3DTexture?Ye.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Ye.setTexture2DArray(R,0):Ye.setTexture2D(R,0),he.unbindTexture()},this.resetState=function(){V=0,O=0,G=null,he.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var Ne=Math.PI/180,Zh=2451545,Kh=9.80665,ne=(i,e,t)=>i<e?e:i>t?t:i,Bo=(i,e,t)=>i+(e-i)*t,zo=(i,e,t)=>{let n=ne((t-i)/(e-i),0,1);return n*n*(3-2*n)},bn=(i,e)=>1-Math.exp(-i*e);var K1=i=>i.getTime()/864e5+24405875e-1,ji=i=>(K1(i)-Zh)*86400,Vo=i=>new Date((i/86400+Zh-24405875e-1)*864e5);function sm(i){let e=Vo(i);return Number.isNaN(e.getTime())?"beyond the calendar":e.toISOString().slice(0,16).replace("T"," ")+" UTC"}var J1={pressure:101.325,density:1.225,scaleHeight:8200,temperature:288,top:12e4,rayleigh:[56e-7,14e-6,305e-7],rayleighH:8e3,mie:[42e-7,42e-7,42e-7],mieAbsorb:[45e-8,45e-8,45e-8],mieH:1200,mieG:[.8,.8,.8],ozone:[65e-8,1881e-9,85e-9],albedo:.3},Q1={pressure:.61,density:.02,scaleHeight:11100,temperature:210,top:11e4,rayleigh:[12e-8,28e-8,65e-8],rayleighH:11100,mie:[23e-6,176e-7,116e-7],mieAbsorb:[5e-7,28e-7,74e-7],mieH:11e3,mieG:[.62,.68,.79],albedo:.22},j1={pressure:9200,density:65,scaleHeight:15900,temperature:737,top:16e4,rayleigh:[4e-6,6e-6,5e-6],rayleighH:15900,mie:[3e-5,22e-6,9e-6],mieAbsorb:[2e-7,2e-6,9e-6],mieH:14e3,mieG:[.7,.7,.7],albedo:.5},eb={pressure:147,density:5.4,scaleHeight:21e3,temperature:94,top:4e5,rayleigh:[12e-7,22e-7,34e-7],rayleighH:21e3,mie:[16e-6,105e-7,42e-7],mieAbsorb:[3e-7,24e-7,6e-6],mieH:45e3,mieG:[.55,.55,.55],albedo:.2},tb={pressure:.001,density:1e-5,scaleHeight:5e4,temperature:44,top:22e4,rayleigh:[12e-8,26e-8,55e-8],rayleighH:45e3,mie:[2e-7,2e-7,22e-8],mieAbsorb:[0,0,0],mieH:4e4,mieG:[.6,.6,.6],albedo:.5},Pc=(i,e,t)=>({pressure:100,density:i,scaleHeight:e,temperature:130,top:e*13,rayleigh:[35e-8*t[0],8e-7*t[1],17e-7*t[2]],rayleighH:e,mie:[7e-7,7e-7,7e-7],mieAbsorb:[0,0,0],mieH:e*.6,mieG:[.6,.6,.6],albedo:.5}),K=[{id:"sun",name:"Sun",parent:null,kind:"star",gm:132712440018e9,radius:6957e5,spin:[286.13,63.87,84.176,14.1844],color:16773597,albedo:1,blurb:"Our star. Its surface is about 5,500 \xB0C and it holds 99.8% of the mass of the Solar System."},{id:"mercury",name:"Mercury",parent:"sun",kind:"rock",gm:22032e9,radius:2439400,spin:[281.0103,61.4155,329.5988,6.1385108],map:"mercury",height:"mercury",color:9406592,albedo:.14,rough:.55,craters:1,blurb:"The smallest planet and the closest to the Sun. Days reach 430 \xB0C and nights fall to -180 \xB0C."},{id:"venus",name:"Venus",parent:"sun",kind:"rock",gm:324859e9,radius:6051e3,spin:[272.76,67.16,160.2,-1.4813688],air:j1,deck:{height:62e3,map:"venus_clouds",color:15785134},map:"venus",tint:[.5,1.85,2.6],height:"venus",color:15258530,albedo:.69,rough:.35,craters:.05,blurb:"Hidden under thick acid clouds. The air at the ground presses 92 times harder than on Earth."},{id:"earth",name:"Earth",parent:"sun",kind:"rock",gm:3986004418e5,radius:6371e3,spin:[0,90,190.147,360.9856235],air:J1,map:"earth",height:"earth",color:8363460,albedo:.37,rough:.45,craters:0,blurb:"Home. The only world known to carry oceans, breathable air and life."},{id:"moon",name:"Moon",parent:"earth",kind:"rock",gm:49048695e5,radius:1737400,spin:[269.9949,66.5392,38.3213,13.17635815],orbit:3844e5,map:"moon",height:"moon",color:10657688,albedo:.12,rough:.5,craters:1,patches:["p_taurus","p_apollo17","p_tranquility","p_hadley","p_tycho","p_copernicus"],blurb:"Earth\u2019s only natural moon. Twelve people have walked here, all between 1969 and 1972."},{id:"mars",name:"Mars",parent:"sun",kind:"rock",gm:4282837e7,radius:3396190,spin:[317.68143,52.8865,176.63,350.89198226],air:Q1,map:"mars",height:"mars",color:12614222,albedo:.17,rough:.45,craters:.45,patches:["p_olympus","p_valles","p_gale_wide","p_gale","p_jezero_wide","p_jezero"],blurb:"A cold desert with the tallest volcano and one of the longest canyons in the Solar System."},{id:"phobos",name:"Phobos",parent:"mars",kind:"rock",gm:708700,radius:11100,spin:[317.68,52.9,35.06,1128.844585],orbit:9376e3,map:"phobos",height:"phobos",color:7168602,albedo:.07,rough:.5,craters:1,blurb:"A 22 km lump that circles Mars three times a day and is slowly spiralling in."},{id:"deimos",name:"Deimos",parent:"mars",kind:"rock",gm:96200,radius:6200,spin:[316.65,53.52,79.41,285.161897],orbit:23463e3,color:8089702,albedo:.07,rough:.7,craters:.5,blurb:"The smaller moon of Mars. You could jump off it and never come back down."},{id:"vesta",name:"Vesta",parent:"sun",kind:"rock",gm:17288e6,radius:262700,spin:[309.031,42.235,285.39,1617.3329428],map:"vesta",height:"vesta",color:10327178,albedo:.42,rough:.5,craters:1,blurb:"The brightest asteroid. A giant impact tore a hole at its south pole deeper than Everest is high."},{id:"ceres",name:"Ceres",parent:"sun",kind:"rock",gm:626325e5,radius:47e4,spin:[291.418,66.764,170.65,952.1532],map:"ceres",height:"ceres",color:7302764,albedo:.09,rough:.5,craters:1,blurb:"The largest object in the asteroid belt, with bright salt deposits in Occator crater."},{id:"jupiter",name:"Jupiter",parent:"sun",kind:"gas",gm:126686534e9,radius:71492e3,squash:.93513,spin:[268.056595,64.495303,284.95,870.536],air:Pc(.16,27e3,[1,1,1]),map:"jupiter",color:13219226,albedo:.52,blurb:"The largest planet. The Great Red Spot is a storm wider than Earth."},{id:"io",name:"Io",parent:"jupiter",kind:"rock",gm:5959916e6,radius:1821600,spin:[268.05,64.5,200.39,203.4889538],orbit:4218e5,map:"io",color:14206058,albedo:.63,rough:.35,craters:0,blurb:"The most volcanic world known, squeezed and heated by Jupiter\u2019s gravity."},{id:"europa",name:"Europa",parent:"jupiter",kind:"rock",gm:3202739e6,radius:1560800,spin:[268.08,64.51,36.022,101.3747235],orbit:6711e5,map:"europa",color:13878443,albedo:.67,rough:.22,craters:.04,blurb:"A cracked shell of ice over a salt-water ocean that may be 100 km deep."},{id:"ganymede",name:"Ganymede",parent:"jupiter",kind:"rock",gm:9887834e6,radius:2631200,spin:[268.2,64.57,44.064,50.3176081],orbit:10704e5,map:"ganymede",color:9406070,albedo:.43,rough:.35,craters:.6,blurb:"The largest moon in the Solar System, bigger than Mercury."},{id:"callisto",name:"Callisto",parent:"jupiter",kind:"rock",gm:7179289e6,radius:2410300,spin:[268.72,64.83,259.51,21.5710715],orbit:18827e5,map:"callisto",color:6971221,albedo:.17,rough:.4,craters:1,blurb:"The most heavily cratered object known. Its surface is four billion years old."},{id:"saturn",name:"Saturn",parent:"sun",kind:"gas",gm:37931187e9,radius:60268e3,squash:.90204,spin:[40.589,83.537,38.9,810.7939024],air:Pc(.19,59500,[1,.9,.7]),map:"saturn",color:14469536,albedo:.47,blurb:"The ringed planet. The main rings span 280,000 km but are often only about 10 m thick."},{id:"enceladus",name:"Enceladus",parent:"saturn",kind:"rock",gm:72027e5,radius:252100,spin:[40.66,83.52,6.32,262.7318996],orbit:238042e3,map:"enceladus",color:15660022,albedo:1,rough:.35,craters:.35,blurb:"A bright ice moon that sprays its hidden ocean into space from its south pole."},{id:"tethys",name:"Tethys",parent:"saturn",kind:"rock",gm:41207e6,radius:531100,spin:[40.66,83.52,8.95,190.6979085],orbit:29467e4,map:"tethys",color:14079700,albedo:.8,rough:.45,craters:1,blurb:"Nearly pure water ice, with a canyon that runs three quarters of the way around it."},{id:"dione",name:"Dione",parent:"saturn",kind:"rock",gm:73113e6,radius:561400,spin:[40.66,83.52,357.6,131.5349316],orbit:37742e4,map:"dione",color:12895428,albedo:.7,rough:.45,craters:1,blurb:"An icy moon with bright cliffs hundreds of metres high."},{id:"rhea",name:"Rhea",parent:"saturn",kind:"rock",gm:15394e7,radius:763800,spin:[40.38,83.55,235.16,79.6900478],orbit:52707e4,map:"rhea",color:12171187,albedo:.7,rough:.45,craters:1,blurb:"Saturn\u2019s second largest moon, an old and battered ball of ice."},{id:"titan",name:"Titan",parent:"saturn",kind:"rock",gm:8978138e6,radius:2574700,spin:[39.4827,83.4279,186.5855,22.5769768],orbit:122187e4,air:eb,deck:{height:13e4,color:14260805},map:"titan",color:14262862,albedo:.22,rough:.3,craters:.03,blurb:"The only moon with thick air. Its lakes and rain are liquid methane."},{id:"iapetus",name:"Iapetus",parent:"saturn",kind:"rock",gm:1205e8,radius:734500,spin:[318.16,75.03,355.2,4.5379572],orbit:356084e4,map:"iapetus",color:9141356,albedo:.3,rough:.5,craters:1,blurb:"One half is as dark as coal and the other as bright as snow."},{id:"uranus",name:"Uranus",parent:"sun",kind:"gas",gm:5793939e9,radius:25559e3,squash:.97707,spin:[257.311,-15.175,203.81,-501.1600928],air:Pc(.42,27700,[.5,.95,1]),color:11918303,albedo:.51,blurb:"An ice giant that rolls around the Sun on its side."},{id:"miranda",name:"Miranda",parent:"uranus",kind:"rock",gm:44e8,radius:235800,spin:[257.43,-15.08,30.7,-254.6906892],orbit:1299e5,color:11118500,albedo:.32,rough:.95,craters:.8,blurb:"A patchwork moon. It has a cliff about 20 km high. No full map exists, so its ground here is generated."},{id:"titania",name:"Titania",parent:"uranus",kind:"rock",gm:228e9,radius:788900,spin:[257.43,-15.1,77.74,-41.3514316],orbit:4363e5,color:10261388,albedo:.35,rough:.5,craters:1,blurb:"The largest moon of Uranus. No full map exists, so its ground here is generated."},{id:"neptune",name:"Neptune",parent:"sun",kind:"gas",gm:6836529e9,radius:24764e3,squash:.98292,spin:[299.36,43.46,249.978,541.1397757],air:Pc(.45,19700,[.42,.85,1.1]),color:10274781,albedo:.44,blurb:"The most distant planet, with winds above 2,000 km/h. Its true colour is close to that of Uranus."},{id:"triton",name:"Triton",parent:"neptune",kind:"rock",gm:14276e8,radius:1353400,spin:[299.36,41.17,296.53,-61.2572637],orbit:354759e3,map:"triton",color:13156270,albedo:.76,rough:.25,craters:.08,blurb:"It orbits backwards, so it was probably captured. Nitrogen geysers erupt from its ice."},{id:"pluto",name:"Pluto",parent:"sun",kind:"rock",gm:871e9,radius:1188300,spin:[132.993,-6.163,302.695,56.3625225],air:tb,map:"pluto",height:"pluto",color:13216651,albedo:.52,rough:.4,craters:.35,blurb:"A dwarf planet with a heart-shaped glacier of frozen nitrogen and mountains of water ice."},{id:"charon",name:"Charon",parent:"pluto",kind:"rock",gm:1058e8,radius:606e3,spin:[132.993,-6.163,122.695,56.3625225],orbit:19596e3,map:"charon",height:"charon",color:9276040,albedo:.3,rough:.45,craters:.6,blurb:"Half as wide as Pluto. The two always show each other the same face."}],at=Object.fromEntries(K.map((i,e)=>[i.id,e]));var dm=23.4392911*Ne,rm=Math.cos(dm),om=Math.sin(dm);function ci(i,e,t,n=new M){return n.set(i,-om*e+rm*t,-(rm*e+om*t))}var Jh={mercury:[[.38709927,.20563593,7.00497902,252.2503235,77.45779628,48.33076593],[37e-8,1906e-8,-.00594749,149472.67411175,.16047689,-.12534081]],venus:[[.72333566,.00677672,3.39467605,181.9790995,131.60246718,76.67984255],[39e-7,-4107e-8,-7889e-7,58517.81538729,.00268329,-.27769418]],earth:[[1.00000261,.01671123,-1531e-8,100.46457166,102.93768193,0],[562e-8,-4392e-8,-.01294668,35999.37244981,.32327364,0]],mars:[[1.52371034,.0933941,1.84969142,-4.55343205,-23.94362959,49.55953891],[1847e-8,7882e-8,-.00813131,19140.30268499,.44441088,-.29257343]],jupiter:[[5.202887,.04838624,1.30439695,34.39644051,14.72847983,100.47390909],[-11607e-8,-13253e-8,-.00183714,3034.74612775,.21252668,.20469106]],saturn:[[9.53667594,.05386179,2.48599187,49.95424423,92.59887831,113.66242448],[-.0012506,-50991e-8,.00193609,1222.49362201,-.41897216,-.28867794]],uranus:[[19.18916464,.04725744,.77263783,313.23810451,170.9542763,74.01692503],[-.00196176,-4397e-8,-.00242939,428.48202785,.40805281,.04240589]],neptune:[[30.06992276,.00859048,1.77004347,-55.12002969,44.96476227,131.78422574],[26291e-8,5105e-8,35372e-8,218.45945325,-.32241464,-.00508664]],pluto:[[39.48211675,.2488273,17.14001206,238.92903833,224.06891629,110.30393684],[-31596e-8,517e-7,4818e-8,145.20780515,-.04062942,-.01183482]],ceres:[[2.76566,.07851,10.58682,0,153.905,80.2676],[0,0,0,.21428*36525,0,0]],vesta:[[2.36166,.0884,7.14218,0,254.8252,103.8096],[0,0,0,.27154*36525,0,0]]};Jh.ceres[0][3]=291.3755+153.905-.21428*8055.5,Jh.vesta[0][3]=7.0315+254.8252-.27154*8055.5;function nb(i,e){i=i-2*Math.PI*Math.round(i/(2*Math.PI));let t=e<.8?i+e*Math.sin(i):Math.PI*Math.sign(i||1);for(let n=0;n<12;n++){let s=(t-e*Math.sin(t)-i)/(1-e*Math.cos(t));if(t-=s,Math.abs(s)<1e-13)break}return t}function ib(i,e,t){let[n,s]=Jh[i],r=e/86400/36525,o=(n[0]+s[0]*r)*149597870700,a=n[1]+s[1]*r,l=(n[2]+s[2]*r)*Ne,c=n[3]+s[3]*r,u=n[4]+s[4]*r,d=n[5]+s[5]*r,p=nb((c-u)%360*Ne,a),h=o*(Math.cos(p)-a),g=o*Math.sqrt(1-a*a)*Math.sin(p),x=(u-d)*Ne,m=d*Ne,f=Math.cos(x),v=Math.sin(x),S=Math.cos(m),b=Math.sin(m),T=Math.cos(l),_=Math.sin(l),y=(f*S-v*b*T)*h+(-v*S-f*b*T)*g,w=(f*b+v*S*T)*h+(-v*b+f*S*T)*g,L=v*_*h+f*_*g;return t.set(y,L,-w)}var sb=[[0,0,1,0,6288774,-20905355],[2,0,-1,0,1274027,-3699111],[2,0,0,0,658314,-2955968],[0,0,2,0,213618,-569925],[0,1,0,0,-185116,48888],[0,0,0,2,-114332,-3149],[2,0,-2,0,58793,246158],[2,-1,-1,0,57066,-152138],[2,0,1,0,53322,-170733],[2,-1,0,0,45758,-204586],[0,1,-1,0,-40923,-129620],[1,0,0,0,-34720,108743],[0,1,1,0,-30383,104755],[2,0,0,-2,15327,10321],[0,0,1,2,-12528,0],[0,0,1,-2,10980,79661],[4,0,-1,0,10675,-34782],[0,0,3,0,10034,-23210],[4,0,-2,0,8548,-21636],[2,1,-1,0,-7888,24208],[2,1,0,0,-6766,30824],[1,0,-1,0,-5163,-8379],[1,1,0,0,4987,-16675],[2,-1,1,0,4036,-12831],[2,0,2,0,3994,-10445],[4,0,0,0,3861,-11650],[2,0,-3,0,3665,14403],[0,1,-2,0,-2689,-7003],[2,0,-1,2,-2602,0],[2,-1,-2,0,2390,10056],[1,0,1,0,-2348,6322],[2,-2,0,0,2236,-9884],[0,1,2,0,-2120,5751],[0,2,0,0,-2069,0],[2,-2,-1,0,2048,-4950],[2,0,1,-2,-1773,4130],[2,0,0,2,-1595,0],[4,-1,-1,0,1215,-3958],[0,0,2,2,-1110,0]],rb=[[0,0,0,1,5128122],[0,0,1,1,280602],[0,0,1,-1,277693],[2,0,0,-1,173237],[2,0,-1,1,55413],[2,0,-1,-1,46271],[2,0,0,1,32573],[0,0,2,1,17198],[2,0,1,-1,9266],[0,0,2,-1,8822],[2,-1,0,-1,8216],[2,0,-2,-1,4324],[2,0,1,1,4200],[2,1,0,-1,-3359],[2,-1,-1,1,2463],[2,-1,0,1,2211],[2,-1,-1,-1,2065],[0,1,-1,-1,-1870],[4,0,-1,-1,1828],[0,1,0,1,-1794],[0,0,0,3,-1749],[0,1,-1,1,-1565],[1,0,0,1,-1491],[0,1,1,1,-1475],[0,1,1,-1,-1410],[0,1,0,-1,-1344],[1,0,0,-1,-1335],[0,0,3,1,1107],[4,0,0,-1,1021]],ob=69.2;function am(i,e){let t=(i+ob)/86400/36525,n=1-.002516*t,s=218.3164477+481267.88123421*t,r=(297.8501921+445267.1114034*t)*Ne,o=(357.5291092+35999.0502909*t)*Ne,a=(134.9633964+477198.8675055*t)*Ne,l=(93.272095+483202.0175233*t)*Ne,c=0,u=385000560,d=0;for(let[m,f,v,S,b,T]of sb){let _=m*r+f*o+v*a+S*l,y=f?n**Math.abs(f):1;c+=y*b*Math.sin(_),u+=y*T*Math.cos(_)}for(let[m,f,v,S,b]of rb)d+=(f?n:1)*b*Math.sin(m*r+f*o+v*a+S*l);let p=(119.75+131.849*t)*Ne,h=s*Ne;c+=3958*Math.sin(p)+1962*Math.sin(h-l)+318*Math.sin((53.09+479264.29*t)*Ne),d+=-2235*Math.sin(h)+382*Math.sin((313.45+481266.484*t)*Ne)+175*(Math.sin(p-l)+Math.sin(p+l))+127*Math.sin(h-a)-115*Math.sin(h+a);let g=(s+c*1e-6-1.396971*t)%360*Ne,x=(d*1e-6-.0130564*t*Math.sin((174.876-s-c*1e-6)*Ne))*Ne;return e.set(u*Math.cos(x)*Math.cos(g),u*Math.sin(x),-u*Math.cos(x)*Math.sin(g))}var Go=new M,Qh=new M,jh=new M,ab=new Me;function fm(i,e,t,n,s){let r=e/86400,[o,a,l,c]=i.spin,u=l+c*r%360;if(i.id==="moon"){let m=(125.045-.0529921*r)*Ne,f=(250.089-.1059842*r)*Ne,v=(260.008+13.0120009*r)*Ne,S=(176.625+13.3407154*r)*Ne;o+=-3.8787*Math.sin(m)-.1204*Math.sin(f)+.07*Math.sin(v),a+=1.5419*Math.cos(m)+.0239*Math.cos(f)-.0278*Math.cos(v),u+=3.561*Math.sin(m)+.1208*Math.sin(f)-.0642*Math.sin(v)+.0158*Math.sin(S)}let d=o*Ne,p=a*Ne,h=u*Ne;ci(Math.cos(p)*Math.cos(d),Math.cos(p)*Math.sin(d),Math.sin(p),n),ci(-Math.sin(d),Math.cos(d),0,t),s.crossVectors(n,t);let g=Math.cos(h),x=Math.sin(h);t.multiplyScalar(g).addScaledVector(s,x).normalize(),s.crossVectors(t,n).normalize()}function lm(i,e,t){return fm(K[i],e,Go,Qh,jh),t.setFromRotationMatrix(ab.makeBasis(Go,Qh,jh))}function ed(i,e,t){let n=K[i];return n.parent?n.id==="moon"?am(e,t):n.orbit?(fm(n,e,Go,Qh,jh),t.copy(Go).multiplyScalar(-n.orbit)):(ib(n.id,e,t),n.id==="earth"&&t.addScaledVector(am(e,Go),-1/82.30057),t):t.set(0,0,0)}var Ic=K.map(i=>i.parent?at[i.parent]:-1),lb=new M;function cm(i,e,t=new M){ed(i,e,t);for(let n=Ic[i];n>0;n=Ic[n])t.add(ed(n,e,lb));return t}var um=new M,hm=new M;function cb(i,e,t=new M){return cm(i,e+8,um),cm(i,e-8,hm),t.subVectors(um,hm).divideScalar(16)}var xs=class{pos=K.map(()=>new M);vel=K.map(()=>new M);rot=K.map(()=>new Oe);omega=K.map(()=>new M);parent=Ic;t=NaN;turn(e,t){lm(e,t,this.rot[e]),this.t=NaN}update(e){if(e!==this.t){this.t=e;for(let t=0;t<K.length;t++){let n=Ic[t];ed(t,e,this.pos[t]),n>0&&this.pos[t].add(this.pos[n]),cb(t,e,this.vel[t]),lm(t,e,this.rot[t]),this.omega[t].set(0,1,0).applyQuaternion(this.rot[t]).multiplyScalar(K[t].spin[3]*Ne/86400)}}}};function Di(i,e,t=new M){let n=i*Ne,s=e*Ne;return t.set(Math.cos(n)*Math.cos(s),Math.sin(n),-Math.cos(n)*Math.sin(s))}function _s(i){return[Math.asin(Math.max(-1,Math.min(1,i.y/i.length())))/Ne,Math.atan2(-i.z,i.x)/Ne]}var Ft=i=>i.kind!=="rock",Dc=[[0,157e5,24e10],[.1,131e5,135e9],[.2,94e5,4e10],[.3,68e5,11e9],[.4,51e5,27e8],[.5,39e5,7e8],[.6,31e5,2e8],[.7,23e5,6e7],[.8,137e4,17e6],[.9,6e5,2e6],[.95,27e4,3e5],[.99,55e3,4e3],[.999,14e3,3],[1,5772,.1]],ub={jupiter:[165,2e4,4e7],saturn:[134,11700,15e6],uranus:[76,5e3,8e6],neptune:[72,5400,8e6]},hb={sun:[[.998,"Surface"],[.713,"Convection zone"],[.25,"Radiative zone"],[0,"Core"]],jupiter:[[.995,"Clouds"],[.85,"Liquid hydrogen"],[.2,"Metallic hydrogen"],[0,"Core"]],saturn:[[.995,"Clouds"],[.55,"Liquid hydrogen"],[.2,"Metallic hydrogen"],[0,"Core"]],uranus:[[.995,"Clouds"],[.8,"Hydrogen and helium"],[.22,"Hot ice mantle"],[0,"Rock core"]],neptune:[[.995,"Clouds"],[.8,"Hydrogen and helium"],[.22,"Hot ice mantle"],[0,"Rock core"]]};function pm(i,e){e=ne(e,0,1);let t=hb[i.id]?.find(a=>e>=a[0])?.[1]??"";if(i.kind==="star"){let a=1;for(;a<Dc.length-1&&Dc[a][0]<e;)a++;let[l,c,u]=Dc[a-1],[d,p,h]=Dc[a],g=(e-l)/(d-l);return{layer:t,kelvin:Bo(c,p,g),bar:Math.exp(Bo(Math.log(u),Math.log(h),g))}}let[n,s,r]=ub[i.id]??[150,8e3,1e7],o=e>1e-6?Math.sin(Math.PI*e)/(Math.PI*e):1;return{layer:t,kelvin:n+(s-n)*Math.pow(1-e,.55),bar:1+r*o*o}}function mm(i,e){if(i.kind==="rock")return 1;if(i.kind==="star"){let s=10.54*e;return e<.01?10.54*10.54*10.54/6:(2-Math.exp(-s)*(s*s+2*s+2))/(2-Math.exp(-10.54)*(10.54*10.54+2*10.54+2))/(e*e*e)}let t=Math.PI*e;return e<.01?Math.PI*Math.PI/3:(Math.sin(t)-t*Math.cos(t))/(Math.PI*e*e*e)}var ui=K.map(i=>{if(!i.parent)return 1/0;let e=K[at[i.parent]],t=i.orbit??{mercury:.387,venus:.723,earth:1,mars:1.524,vesta:2.36,ceres:2.77,jupiter:5.2,saturn:9.54,uranus:19.2,neptune:30.1,pluto:39.5}[i.id]*149597870700;return Math.max(t*Math.pow(i.gm/e.gm,.4),i.radius*3)}),gm=K.map((i,e)=>K.map((t,n)=>t.parent&&at[t.parent]===e?n:-1).filter(t=>t>=0)),db=K.map((i,e)=>{let t=new Set([0,e,...gm[e]]);if(i.parent){let n=at[i.parent];if(t.add(n),n!==0)for(let s of gm[n])t.add(s)}return[...t]});function vm(i,e){let t=0;for(let n=1;n<K.length;n++)i.distanceTo(e.pos[n])<ui[n]&&ui[n]<ui[t]&&(t=n);return t}var td=new M,Nc=new M;function Zs(i,e,t,n){let s=e.length(),r=K[i].radius;n.copy(e).multiplyScalar(s<r?-K[i].gm*mm(K[i],s/r)/(r*r*r):-K[i].gm/(s*s*s));for(let o of db[i]){if(o===i)continue;Nc.subVectors(t.pos[o],t.pos[i]),td.subVectors(Nc,e);let a=Math.max(td.length(),K[o].radius*.5),l=Nc.length(),c=K[o].gm;n.addScaledVector(td,c/(a*a*a)).addScaledVector(Nc,-c/(l*l*l))}return n}var ns=i=>i==="cruise"||i==="fast"||i==="super",mi={main:[1,2.5,5,10,15,20,30,45,60,90],hover:[5,15,40,80,150,250,400,700,1200,2e3],cruise:Array.from({length:20},(i,e)=>1e4*Math.pow(10*299792458/1e4,e/19)),fast:Array.from({length:10},(i,e)=>(e+1)*10*299792458),super:Array.from({length:10},(i,e)=>(e+1)*100*299792458)},Uc=1.5,nn={name:"Petrel",mass:62e3,length:27,feet:[new M(0,-3.05,-8.2),new M(-4.1,-3.05,4.6),new M(4.1,-3.05,4.6)],hull:[new M(0,-.8,-13),new M(0,-1.5,-4),new M(0,-1.2,11),new M(-9,-.4,7),new M(9,-.4,7),new M(0,2.6,6)],twist:new M(.9,.6,1.8),spin:new M(.75,.5,1.5),hoverPush:28,sidePush:9,wing:165};function Wo(i){let e=K[i],t=Math.abs(e.spin[3])*Math.PI/180/86400,n=Math.cbrt(e.gm/(t*t)),s=n>e.radius*1.05&&n<ui[i]*.6;return{natural:s,radius:s?n:Math.min(e.radius*1.6+(e.air?.top??0)*.3,e.radius+2e7)}}var hi=new M,Ho=new M,es=new M,fb=new M,nd=new Oe,di=new Oe,id=new M,sd=new M,rd=new M,ym=new M,fi=new M,ts=new M,od=new M,Fc=new M,Fr=new M,ad=new M,gi=class i{ref=0;pos=new M;vel=new M;quat=new Oe;omega=new M;t=0;mode="main";level={main:4,hover:3,cruise:8,fast:3,super:3};hold="steady";throttle=0;gearDown=!0;gear=1;landed=!1;parkPos=new M;parkQuat=new Oe;still=0;hullHealth=100;skin=280;heat=0;gForce=1;dynamic=0;crashed=null;cruiseSpeed=0;limitedBy=null;fx={main:0,lift:0,rcs:new M,boost:!1,contact:0,slip:0};around={inside:1,depth:null,body:K[0],alt:1e12,agl:1e12,up:new M(0,1,0),surfaceVel:new M,vSurf:0,climb:0,density:0,pressure:0,mach:0,soundSpeed:340,g:0};targetDir=null;mate=null;keep=null;carried=new Oe;ride=new M;invincible=!1;events=[];sky=new xs;ground;g={h:0,normal:new M(0,1,0),size:0};groundKnown=!1;constructor(e){this.ground=e}get body(){return K[this.ref]}get limit(){return mi[this.mode][this.level[this.mode]-1]}get light(){return ns(this.mode)}get forward(){return new M(0,0,-1).applyQuaternion(this.quat)}get upAxis(){return new M(0,1,0).applyQuaternion(this.quat)}setLevel(e){this.level[this.mode]=ne(Math.round(e),1,mi[this.mode].length)}teleport(e,t,n,s,r){this.ref=e,this.pos.copy(t),this.vel.copy(n),this.quat.copy(s),this.omega.set(0,0,0),this.t=r,this.throttle=0,this.landed=!1,this.crashed=null,this.hullHealth=100,this.skin=280,this.heat=0,this.cruiseSpeed=0,this.still=0,this.mode="main",this.hold="steady",this.keep=null,this.carried.identity(),this.events.length=0,this.sky.t=NaN,this.sky.update(r),this.measure(),this.gear=this.gearDown?1:0}airVelocity(e){return e.crossVectors(this.sky.omega[this.ref],this.pos)}toBody(e,t){return t.copy(e).applyQuaternion(di.copy(this.sky.rot[this.ref]).invert())}measure(){let e=this.around,t=this.body,n=this.pos.length();e.body=t,e.up.copy(this.pos).divideScalar(n||1);let s=t.radius;if(t.squash){let o=this.toBody(e.up,hi).y;s=t.radius/Math.sqrt(1-o*o+o*o/(t.squash*t.squash))}e.alt=n-s,this.groundKnown=t.kind==="rock"&&e.alt<Math.max(6e4,t.radius*.6)&&this.ground(this.ref,this.toBody(this.pos,hi),this.g),e.agl=this.groundKnown?e.alt-this.g.h:Ft(t)?1e9:e.alt,e.inside=Ft(t)&&e.alt<0?n/s:1,e.depth=e.inside<1?pm(t,e.inside):null,e.surfaceVel.copy(this.vel).sub(this.airVelocity(hi)),e.vSurf=e.surfaceVel.length(),e.climb=e.surfaceVel.dot(e.up);let r=t.air;if(r&&e.alt<r.top){let o=Math.exp(-Math.max(-r.scaleHeight,e.alt)/r.scaleHeight);e.density=r.density*o,e.pressure=r.pressure*o,e.soundSpeed=Math.sqrt(1.35*(e.pressure*1e3)/Math.max(e.density,1e-12)),e.mach=e.vSurf/e.soundSpeed}else e.density=e.pressure=e.mach=0;e.g=Zs(this.ref,this.pos,this.sky,hi).length()}canCruise(){let e=this.around,t=this.body;if(this.landed)return"Take off first.";if(Ft(t))return null;let n=this.cruiseFloor(t);return e.alt<n?`Climb above ${Math.round(n/1e3)} km to use the light drive.`:null}cruiseFloor(e){return e.air?e.air.top*(e.kind==="gas"?.6:1):e.radius<5e5?1500:12e3}setMode(e){if(e===this.mode)return null;if(ns(e)){let n=this.canCruise();if(n)return n;if(this.keep=null,this.events.push({type:"mode",value:0}),this.light)return this.throttle=ne(this.throttle*this.limit/mi[e][this.level[e]-1],this.throttle>.5?1:0,1),this.mode=e,null;this.cruiseSpeed=Math.max(100,this.vel.length())}if(e==="hover"&&this.around.alt>Math.max(12e4,this.body.radius*.35))return`Too high to hover. Come closer to ${this.body.name}.`;let t=this.mode;return this.keep=null,this.ride.set(0,0,0),this.mode=e,this.throttle=0,ns(t)&&this.leaveCruise(),this.events.push({type:"mode",value:0}),null}leaveCruise(){let e=this.body,t=this.pos.length(),n=this.forward,s=hi.copy(this.pos).divideScalar(t);if(this.cruiseSpeed=0,Ft(e)&&t<e.radius*1.001){this.airVelocity(this.vel);return}if(t>ui[this.ref]*.5&&this.ref!==0){this.vel.set(0,0,0);return}let r=n.addScaledVector(s,-n.dot(s));r.lengthSq()<.01&&r.crossVectors(this.sky.omega[this.ref],this.pos),r.lengthSq()<1e-20&&r.set(1,0,0).cross(s),this.vel.copy(r.normalize()).multiplyScalar(Math.sqrt(e.gm/t))}step(e,t,n){let s=e*t;this.events.length=0,this.carried.identity();let r=this.around.inside;if(this.gear+=ne((this.gearDown?1:0)-this.gear,-e/2.2,e/2.2),this.fx.boost=n.boost,!this.crashed){if(this.keep&&(this.throttle>.02||n.lift||n.side||n.boost||this.mode!=="main")&&(this.keep=null,this.events.push({type:"adrift",value:0})),this.landed)this.parked(s,n);else if(this.keep)this.turn(e,n),this.circle(s);else if(this.light)this.cruise(e,t,n);else if(this.turn(e,n),this.quiet(n)&&s>.05)this.coast(s);else{let o=this.around.agl<60||this.gear<1&&this.around.agl<40?.004166666666666667:.01,a=Math.max(1,Math.ceil(s/o)),l=this.t;for(let c=0;c<a&&!this.crashed&&!this.landed;c++)this.push(s/a,n,(c+1)/a===1||c%8===7,l+s*(c+1)/a)}this.sky.update(this.t),!this.keep&&!this.landed&&this.changeRef(),this.measure(),r<1!=this.around.inside<1&&this.events.push({type:"enter",value:this.around.inside<1?1:0}),this.warm(Math.abs(s))}}setTime(e){let t=this.sky.rot[this.ref].clone();if(this.t=e,this.sky.update(e),this.landed)this.parked(0,{pitch:0,yaw:0,roll:0,lift:0,side:0,throttle:0,boost:!1,brake:!1});else if(this.keep?.fixed)this.circle(0);else if(this.around.alt<Math.max(3e5,this.body.radius*.2)&&this.ref){let n=this.sky.rot[this.ref].clone().multiply(t.invert());this.pos.applyQuaternion(n),this.vel.applyQuaternion(n),this.quat.premultiply(n)}this.changeRef(),this.measure()}startKeep(e,t){(this.light||this.mode==="hover")&&this.setMode("main");let n=this.pos.length(),s=this.body,r=Wo(this.ref);this.throttle=0,this.landed=!1,this.hold="steady",this.omega.set(0,0,0);let o=t?t.clone():new M().crossVectors(this.pos,this.vel);o.lengthSq()<1e-6&&o.set(0,1,0).applyQuaternion(this.sky.rot[this.ref]),this.keep={fixed:e,radius:n,natural:!e||r.natural&&Math.abs(n/r.radius-1)<.002,place:this.toBody(this.pos,new M),axis:o.normalize(),rate:Math.sqrt(s.gm/n)/n},this.circle(0)}circle(e){let t=this.keep;if(t.fixed){let n=nd.copy(this.sky.rot[this.ref]).invert();this.t+=e,this.sky.update(this.t),this.carried.copy(this.sky.rot[this.ref]).multiply(n),this.pos.copy(t.place).applyQuaternion(this.sky.rot[this.ref]),this.airVelocity(this.vel)}else this.t+=e,this.carried.setFromAxisAngle(t.axis,t.rate*e%(Math.PI*2)),this.pos.applyQuaternion(this.carried).addScaledVector(t.axis,-this.pos.dot(t.axis)).setLength(t.radius),this.vel.crossVectors(t.axis,this.pos).multiplyScalar(t.rate);this.quat.premultiply(this.carried).normalize(),this.fx.main*=.9,this.fx.lift*=.9,this.gForce+=(0-this.gForce)*.1,this.dynamic=0}quiet(e){return this.throttle===0&&!e.lift&&!e.side&&!e.boost&&this.mode==="main"&&this.around.density<1e-10&&this.around.agl>4e3}changeRef(){let e=hi.copy(this.pos).add(this.sky.pos[this.ref]),t=vm(e,this.sky);t!==this.ref&&(ui[t]>ui[this.ref]&&this.pos.length()<ui[this.ref]*1.02||(this.pos.copy(e).sub(this.sky.pos[t]),this.vel.add(this.sky.vel[this.ref]).sub(this.sky.vel[t]),this.light&&this.vel.copy(this.forward).multiplyScalar(this.cruiseSpeed),this.ref=t))}turn(e,t){let n=Math.abs(t.pitch)+Math.abs(t.yaw)+Math.abs(t.roll)>.02,s=hi.set(t.pitch*nn.spin.x,-t.yaw*nn.spin.y,-t.roll*nn.spin.z),r=!0;if(n){if(this.mode==="hover"&&!t.roll){let a=es.copy(this.around.up).applyQuaternion(di.copy(this.quat).invert()),l=t.yaw*.3*ne(this.around.vSurf/60,0,1);s.z=ne((Math.atan2(-a.x,a.y)-l)*2.2,-1,1)}}else{let a=this.holdDirection(Ho);a?this.aim(a,s):this.mode==="hover"&&this.fx.contact&&this.throttle<.02&&t.lift<=0?r=!1:this.mode==="hover"?this.level3(s):this.hold==="free"?r=!1:this.around.density>1e-9&&s.add(es.crossVectors(this.pos,this.vel).divideScalar(this.pos.lengthSq()).applyQuaternion(di.copy(this.quat).invert()))}let o=this.fx.rcs;o.set(0,0,0);for(let a of["x","y","z"]){let l=nn.twist[a]*e,c=n||r?ne(s[a]-this.omega[a],-l,l):0;this.omega[a]+=c,o[a]=l>0?c/l:0}this.spin(e)}spin(e){let t=this.omega.length();t>1e-7&&this.quat.multiply(nd.setFromAxisAngle(es.copy(this.omega).divideScalar(t),t*e)).normalize()}aim(e,t,n){let s=es.copy(e).applyQuaternion(di.copy(this.quat).invert()),r=Math.acos(ne(-s.z,-1,1)),o=Math.hypot(s.x,s.y),a=(u,d,p)=>Math.sign(u)*Math.min(p,Math.sqrt(2*d*.55*Math.abs(u)),Math.abs(u)*2.6),l=o>1e-6?s.y/o*r:r>1?r:0,c=o>1e-6?-s.x/o*r:0;if(t.set(a(l,nn.twist.x,nn.spin.x),a(c,nn.twist.y,nn.spin.y),0),n&&r<.5){let u=es.copy(n).applyQuaternion(di);t.z=a(Math.atan2(-u.x,u.y),nn.twist.z,nn.spin.z*.6)}}level3(e){let t=es.copy(this.around.up).applyQuaternion(di.copy(this.quat).invert()),n=Math.atan2(-t.x,t.y),s=Math.atan2(-t.z,Math.hypot(t.x,t.y));e.z=ne(n*2,-.9,.9),e.x=this.throttle<.02||this.around.agl<25?ne(-s*1.6,-.5,.5):0}holdDirection(e){let t=this.around.alt>4e4||!this.body.air,n=t&&this.mode==="main"?this.vel:this.around.surfaceVel;switch(this.hold){case"prograde":case"retrograde":return n.lengthSq()<.25?null:e.copy(n).normalize().multiplyScalar(this.hold==="prograde"?1:-1);case"normal":case"antinormal":return e.crossVectors(this.pos,this.vel).normalize().multiplyScalar(this.hold==="normal"?1:-1);case"out":return e.copy(this.around.up);case"in":return e.copy(this.around.up).negate();case"level":return e.copy(n.lengthSq()>100?n:this.forward),e.addScaledVector(this.around.up,-e.dot(this.around.up)),e.lengthSq()>1e-6?e.normalize():null;case"target":return this.targetDir?e.copy(this.targetDir):null;default:return null}}acc=new M;push(e,t,n,s){this.t=s,n?this.sky.update(s):this.around.agl<100&&this.sky.turn(this.ref,s);let r=this.around,o=r.up.copy(this.pos).normalize(),a=this.acc;Zs(this.ref,this.pos,this.sky,a);let l=fb.copy(a),c=this.airVelocity(hi),u=Ho.copy(this.vel).sub(c),d=es.set(0,0,0),p=t.boost?Uc:1;if(this.mode==="main"){let h=t.boost?Uc:this.throttle;if(this.fx.main=bn(6,e)*(Math.min(1,h)*(.35+.65*Math.sqrt(this.limit/90))-this.fx.main)+this.fx.main,d.set(t.side*(this.mate?2:nn.sidePush),t.lift*(this.mate?2:14),-h*this.limit).applyQuaternion(this.quat),this.fx.lift=Math.abs(t.lift)*.5,t.brake){let g=this.mate?fi.copy(this.vel).sub(this.mate.vel):fi.copy(u);(this.mate||r.agl<2e4)&&d.addScaledVector(g,-ne(nn.sidePush/Math.max(g.length(),.001),0,1.5))}}else{let h=fi.set(0,0,-1).applyQuaternion(this.quat),g=Ft(this.body)?4e4:r.agl,x=this.limit*p,m=Math.max(6,25+g*1.1),f=ts.copy(h).multiplyScalar((t.boost?1:this.throttle)*Math.min(x,m));f.addScaledVector(od.set(1,0,0).applyQuaternion(this.quat),t.side*Math.min(20,3+g*.2));let v=2.5+Math.max(0,g)*.22,S=t.lift*(t.lift>0?ne(v,2.5,260)*ne(this.limit/150,1,4):Math.min(v,Math.sqrt(60*Math.max(g,1))+2.5,Math.max(260*ne(this.limit/250,1,6),this.limit<1500?0:Math.sqrt(60*Math.max(r.agl-5e4,0)))));r.density>0&&(S=Math.max(S,-Math.cbrt(9e4/(174e-6*Math.sqrt(r.density/.9)))));let b=f.dot(o)+S,T=-(.9+Math.max(0,g-bs)*.42);b<T&&(S+=T-b),f.addScaledVector(o,S);let _=this.throttle<.02&&t.lift<=0&&!t.side&&g<bs+.35,y=f.sub(u).multiplyScalar(_?0:1.7),w=nn.hoverPush*(1+Math.min(2,this.limit/500))*p;y.length()>w&&y.setLength(w),_&&y.addScaledVector(o,-.6-r.g*.35),d.copy(y).sub(l),d.length()>3*w+r.g&&d.setLength(3*w+r.g);let L=Math.max(0,d.dot(h));this.fx.main+=bn(5,e)*(ne(L/40+this.throttle*.25,0,1)-this.fx.main),this.fx.lift+=bn(8,e)*(ne(d.dot(o)/Math.max(r.g,1)*.45+.15,.1,1)-this.fx.lift)}if(r.density=this.body.air&&this.pos.length()-this.body.radius<this.body.air.top?this.body.air.density*Math.exp(-Math.max(-this.body.air.scaleHeight,r.alt)/this.body.air.scaleHeight):0,r.density>1e-9){let h=u.length();fi.copy(u).applyQuaternion(di.copy(this.quat).invert());let g=.5*r.density*h/nn.mass,x=ne((h/r.soundSpeed-.8)/.4,0,1);ts.set(-fi.x*g*90,-fi.y*g*nn.wing*(4.2-2.4*x),-fi.z*g*(3.4+6*x+this.gear*6));let m=h/e/2;if(ts.length()>m&&ts.setLength(m),this.mode!=="hover"){d.add(ts.applyQuaternion(this.quat));let f=ne(g*5,0,1.2)*e;h>20&&(this.omega.x+=ne(fi.y/h,-1,1)*f*-.35,this.omega.y+=ne(fi.x/h,-1,1)*f*-.6)}else d.addScaledVector(ts.applyQuaternion(this.quat),Math.min(.06,6/Math.max(ts.length(),1e-6)));this.dynamic=.5*r.density*h*h}else this.dynamic=0;this.groundKnown&&this.pos.length()-this.body.radius-this.g.h<45&&this.touch(e,d,u,t),a.add(d),this.gForce+=bn(9,e)*(d.length()/Kh-this.gForce),this.vel.addScaledVector(a,e),this.pos.addScaledVector(this.vel,e)}touch(e,t,n,s){let r=this.sky.rot[this.ref],o=od.set(0,0,0),a=0,l=0,c=Fc.copy(this.omega).applyQuaternion(this.quat),u=(h,g,x)=>{let m=fi.copy(h);m.y+=x,m.applyQuaternion(this.quat);let f=ts.copy(this.pos).add(m),v=f.length();if(!this.ground(this.ref,this.toBody(f,Fr),this.g))return;let S=this.body.radius+this.g.h-v;if(S<=0)return;let b=Fr.copy(this.g.normal).applyQuaternion(r),T=ad.copy(c).cross(m).add(n),_=-T.dot(b);_>l&&(l=_),g?a++:_>1.5&&this.damage((_-1.5)*2.2,"scrape"),S>1.2&&this.pos.addScaledVector(b,S-1.2);let y=g?55:90,w=g?11:13,L=Math.max(0,Math.min(S,.8)*y+_*w),P=b.multiplyScalar(L),F=T.addScaledVector(this.g.normal.clone().applyQuaternion(r),_),D=F.length();D>1e-4&&P.addScaledVector(F,-Math.min(L*.85,D/e*.3)/D),t.add(P),o.add(m.cross(P))},d=(1-this.gear)*1.5;if(this.gear>.6)for(let h of nn.feet)u(h,!0,d);for(let h of nn.hull)u(h,!1,0);l>9&&this.damage((l-9)*4.5,"touchdown"),l>38&&!this.invincible&&this.crash(`The ship hit the ground at ${Math.round(l)} m/s.`),a||l>0?(this.fx.contact===0&&l>.25&&this.events.push({type:"touchdown",value:l}),this.fx.contact=1,o.applyQuaternion(di.copy(this.quat).invert()),this.omega.x+=o.x*e*.022,this.omega.y+=o.y*e*.012,this.omega.z+=o.z*e*.03,this.omega.multiplyScalar(1-2.2*e)):this.fx.contact=0;let p=a>=2&&this.throttle<.02&&s.lift<=0&&!s.side&&!s.boost&&n.length()<.45&&this.omega.length()<.08;this.still=p?this.still+e:0,this.still>.35&&this.park(),this.ground(this.ref,this.toBody(this.pos,Fr),this.g)}park(){this.landed=!0,this.still=0,this.sky.update(this.t),di.copy(this.sky.rot[this.ref]).invert(),this.parkPos.copy(this.pos).applyQuaternion(di),this.parkQuat.copy(di).multiply(this.quat),this.omega.set(0,0,0)}parked(e,t){let n=this.sky.rot[this.ref],s=this.carried.copy(n).invert().clone();if(this.t+=e,this.sky.update(this.t),this.carried.copy(n).multiply(s),this.ground(this.ref,this.parkPos,this.g)){let r=this.body.radius+this.g.h+bs,o=this.parkPos.length();this.parkPos.multiplyScalar(1+(r-o)*(Math.abs(r-o)<60?.2:1)/o);let a=this.g.normal,l=hi.set(0,1,0).applyQuaternion(this.parkQuat);l.angleTo(a)<.7&&this.parkQuat.premultiply(nd.setFromUnitVectors(l,Ho.copy(l).lerp(a,.1).normalize())).normalize()}this.pos.copy(this.parkPos).applyQuaternion(n),this.quat.copy(n).multiply(this.parkQuat),this.airVelocity(this.vel),this.fx.main+=(0-this.fx.main)*.1,this.fx.lift+=(0-this.fx.lift)*.1,this.fx.rcs.set(0,0,0),this.gForce+=.1*(this.around.g/Kh-this.gForce),this.fx.contact=1,(t.lift>0||this.throttle>.02||t.boost)&&(this.landed=!1,this.mode!=="hover"&&t.lift>0&&(this.mode="hover"),this.pos.addScaledVector(this.around.up,.02),this.events.push({type:"liftoff",value:0}))}skyB=new xs;mid=new xs;coast(e){this.fx.main*=.9,this.fx.lift*=.9,this.gForce+=(0-this.gForce)*.1,this.dynamic=0;let t=this.t;this.sky.update(t);let n=e>2;n&&this.skyB.update(t+e);let s=0,r=this.body.kind==="star"?0:this.body.radius+(this.body.air?this.body.air.top:9e3);for(;s<e-1e-9;){let o=this.pos.length(),a=Math.min(e-s,Math.max(.05,.012*Math.sqrt(o*o*o/this.body.gm))),l=c=>{if(!n)return this.sky;let u=(s+a*c)/e;for(let d=0;d<K.length;d++)this.mid.pos[d].lerpVectors(this.sky.pos[d],this.skyB.pos[d],u);return this.mid};if(Zs(this.ref,this.pos,l(0),id),Zs(this.ref,fi.copy(this.pos).addScaledVector(this.vel,a/2),l(.5),sd),Fc.copy(this.vel).addScaledVector(id,a/2),Zs(this.ref,ts.copy(this.pos).addScaledVector(Fc,a/2),l(.5),rd),Fr.copy(this.vel).addScaledVector(sd,a/2),Zs(this.ref,od.copy(this.pos).addScaledVector(Fr,a),l(1),ym),ad.copy(this.vel).addScaledVector(rd,a),this.pos.addScaledVector(this.vel,a/6).addScaledVector(Fc,a/3).addScaledVector(Fr,a/3).addScaledVector(ad,a/6),this.vel.addScaledVector(id,a/6).addScaledVector(sd,a/3).addScaledVector(rd,a/3).addScaledVector(ym,a/6),s+=a,this.t=t+s,this.pos.length()<r)break}}static REACT=2.6;cruise(e,t,n){this.turn(e,n);let s=Math.max(1,Math.ceil(t)),r=e*t/s;for(let o=0;o<s;o++){let a=hi.set(0,0,-1).applyQuaternion(this.quat),l=n.boost?Uc:this.throttle,c=1/0;this.limitedBy=null;let u=Ho.copy(this.pos).add(this.sky.pos[this.ref]);for(let m=0;m<K.length;m++){let f=K[m],v=es.copy(u).sub(this.sky.pos[m]),S=v.length(),b=S-f.radius,T=v.dot(a)/Math.max(S,1),_=i.REACT*(T>0?1-.72*T:1),y=Ft(f)?Math.max(b/_,Math.min(f.radius*.06,Math.max(f.radius*.002,S/_))):Math.max(1500,b/_);y<c&&(c=y,this.limitedBy=f.name)}let d=this.limit*l,p=Math.max(1,Math.min(d,c*(n.boost?Uc:1)));d<=c&&(this.limitedBy=null);let h=p>this.cruiseSpeed?1.5:3.2;this.cruiseSpeed=Math.max(1,this.cruiseSpeed)*Math.pow(p/Math.max(1,this.cruiseSpeed),bn(h,r)),p<=1.01&&this.cruiseSpeed<30&&(this.cruiseSpeed=0),this.vel.copy(a).multiplyScalar(this.cruiseSpeed),this.pos.addScaledVector(this.vel,r).addScaledVector(this.ride,r),this.t+=r;let g=this.body.radius+this.cruiseFloor(this.body)*.8,x=this.pos.length();if(!Ft(this.body)&&x<g){this.pos.setLength(g),this.sky.update(this.t),this.measure(),this.mode="main",this.throttle=0,this.leaveCruise(),this.events.push({type:"mode",value:1});break}}this.fx.main+=(ne(.4+.5*this.throttle,0,1)-this.fx.main)*.1,this.fx.lift*=.9,this.gForce+=(0-this.gForce)*.1,this.dynamic=0}warm(e){let t=this.around,n=this.light?0:t.vSurf;if(this.heat=t.density>0?174e-6*Math.sqrt(t.density/.9)*n*n*n:0,t.depth){this.skin+=(t.depth.kelvin-this.skin)*bn(.5,Math.min(e,5)),!this.invincible&&(this.body.kind==="star"||t.depth.bar>50)&&this.crash(this.body.kind==="star"?"The ship evaporated in the Sun.":`${this.body.name}'s air crushed the ship. There is no ground here to land on.`);return}this.skin=Math.min(this.skin,3e3);let s=hi.copy(this.pos).add(this.sky.pos[this.ref]).length(),r=3828e23/(4*Math.PI*s*s)*.09,o=Math.pow((this.heat+r+90)/(.85*567e-10),.25);this.skin+=(o-this.skin)*bn(o>this.skin?.5:.12,Math.min(e,5));let a=t.surfaceVel.lengthSq()>1?Ho.copy(t.surfaceVel).normalize().dot(es.set(0,-1,0).applyQuaternion(this.quat)):0,l=1450+850*ne(a*1.7+.15,0,1);this.skin>l&&!this.invincible&&(this.hullHealth-=(this.skin-l)/100*1.2*Math.min(e,1),this.events.push({type:"heat",value:this.skin}),this.hullHealth<=0&&this.crash("The hull burned through. Keep the dark belly towards the flow, and slow down higher up."))}damage(e,t){this.invincible||(this.hullHealth-=e,t==="scrape"&&this.events.push({type:t,value:e}),this.hullHealth<=0&&this.crash("The hull broke apart on the ground."))}crash(e){this.crashed||this.invincible||(this.crashed=e,this.hullHealth=0,this.events.push({type:"crash",value:1}))}},bs=3.03;var xm={off:"",climb:"Climbing",turn:"Turning",travel:"Travelling",approach:"Approaching",descend:"Coming down",land:"Landing",orbit:"Entering orbit",brake:"Slowing down"},Mn=new M,pb=new M,pn=new M,qo=new M,kr=class i{phase="off";goal=null;here=!1;message=null;ship;constructor(e){this.ship=e}get on(){return this.phase!=="off"}stop(e=null){this.phase="off",this.here=!1,this.message=e,this.ship.ride.set(0,0,0)}static locate(e,t,n){return n.copy(e.sky.pos[t.body]).sub(e.sky.pos[e.ref]).sub(e.pos),t.kind==="orbit"?n.add(i.gate(e,t,pn)).length():t.kind==="station"&&e.mate?n.copy(e.mate.pos).sub(e.pos).length():(t.kind==="site"&&n.add(Di(t.site.lat,t.site.lon,pn).applyQuaternion(e.sky.rot[t.body]).multiplyScalar(K[t.body].radius+(t.body===e.ref?e.around.alt-e.around.agl:0))),n.length())}static gate(e,t,n){return t.axis?(n.copy(e.pos).add(e.sky.pos[e.ref]).sub(e.sky.pos[t.body]),n.addScaledVector(t.axis,-n.dot(t.axis)),n.lengthSq()<1&&n.set(1,0,0).cross(t.axis),n.setLength(t.radius)):Di(t.lat,t.lon,n).applyQuaternion(e.sky.rot[t.body]).multiplyScalar(t.radius)}drive="super";goTo(e){let t=this.ship;if(t.crashed)return null;if(this.goal=e,this.here=!1,this.drive=ns(t.mode)?t.mode:"super",e.kind==="orbit"&&!Ft(K[e.body])&&e.radius<K[e.body].radius+t.cruiseFloor(K[e.body]))return"That orbit is too low.";let n=K[e.body];return e.kind==="body"&&e.body===t.ref&&!t.landed&&t.around.alt<n.radius*1.2&&!t.light?t.mode==="hover"||t.around.alt<t.cruiseFloor(n)?(this.phase="climb",null):`You are already at ${e.name}.`:(this.phase=t.canCruise()?"climb":"turn",this.phase==="turn"&&t.mode==="hover"&&Ft(t.body)&&t.setMode(this.drive),e.kind==="site"&&e.body===t.ref&&t.around.alt<Math.max(6e4,n.radius*.1)&&i.locate(t,e,Mn)<6e4&&(this.phase="descend"),null)}landHere(){let e=this.ship;if(e.landed)return"You are already on the ground.";if(e.body.kind!=="rock")return`${e.body.name} has no ground to land on.`;if(e.light||e.around.alt>Math.max(6e4,e.body.radius*.1)){let[n,s]=_s(e.toBody(e.pos,new M));return this.goTo(sn({id:"here",name:e.body.name,body:e.body.id,lat:n,lon:s,note:""}))}let t=e.setMode("hover");return t||(this.here=!0,this.goal=null,this.phase="land",null)}point(e,t,n){let s=this.ship,r=pb;return s.aim(e,r,n),t.pitch=r.x/.75,t.yaw=-r.y/.5,t.roll=-r.z/1.5,Math.abs(t.pitch)+Math.abs(t.yaw)+Math.abs(t.roll)<.021&&(t.yaw=.021),qo.set(0,0,-1).applyQuaternion(s.quat).angleTo(e)}course(e,t){let n=this.ship,s=i.locate(n,e,t);t.divideScalar(s);for(let r=0;r<K.length;r++){let o=K[r];pn.copy(n.sky.pos[r]).sub(n.sky.pos[n.ref]).sub(n.pos);let a=pn.length(),l=o.radius*(r===0?e.body===0?1.3:2.5:1.12)+(r===e.body?0:3e4);if(r===e.body&&e.kind==="body"||a>s*1.001+(r===e.body?o.radius:0))continue;pn.divideScalar(a);let c=a>l?Math.asin(l/a):Math.PI/2+.12,u=t.angleTo(pn);if(!(r===e.body&&u<c&&s<a)&&u<c){let d=qo.copy(t).addScaledVector(pn,-t.dot(pn));d.lengthSq()<1e-10&&d.set(0,1,0).cross(pn),t.copy(pn).multiplyScalar(Math.cos(c)).addScaledVector(d.normalize(),Math.sin(c))}}return s}update(e){let t=this.ship;if(!this.on)return;if(t.crashed)return this.stop();let n=this.goal;switch(this.phase){case"climb":{if(!t.canCruise()||!t.landed&&t.mode==="main"&&t.around.alt>t.cruiseFloor(t.body)){this.phase="turn";break}if(t.landed){e.lift=1;break}if(t.mode!=="hover"){let o=t.setMode("hover");if(o)return this.stop(o)}if(t.level.hover=mi.hover.length,t.gearDown=t.around.agl<60,t.around.agl<250){e.lift=1,t.throttle=0;break}let r=this.point(Mn.copy(t.around.up).addScaledVector(qo.set(0,0,-1).applyQuaternion(t.quat).addScaledVector(t.around.up,-qo.dot(t.around.up)).normalize(),.35).normalize(),e);t.throttle=r<.5?1:0,e.lift=r<.5?0:1;break}case"turn":{if(!n)return this.stop();if(t.mode==="hover"&&!Ft(t.body)&&t.setMode("main"),t.throttle=0,this.course(n,Mn),this.point(Mn,e)<.06){if(t.setMode(this.drive)){this.phase="climb";break}this.phase="travel"}break}case"travel":{if(!n)return this.stop();if(!t.light)return this.stop("Light drive switched off.");let s=this.course(n,Mn),r=this.point(Mn,e);t.level[t.mode]=mi[t.mode].length;let o=K[n.body].radius,a=6e5/t.limit;if(t.throttle=r>.35?a:r>.05?.2:1,n.kind==="body"&&K[n.body].id==="saturn"&&s<o*400){let l=pn.set(0,1,0).applyQuaternion(t.sky.rot[n.body]),c=l.dot(t.sky.pos[n.body])<0?1:-1,u=new M().copy(t.pos).add(t.sky.pos[t.ref]).sub(t.sky.pos[n.body]);u.addScaledVector(l,-u.dot(l)).normalize().addScaledVector(l,c*.42).normalize().multiplyScalar(o*3.1);let d=u.add(t.sky.pos[n.body]).sub(t.sky.pos[t.ref]).sub(t.pos),p=d.length(),h=this.point(d.divideScalar(p),e);t.throttle=h>.35?a:Math.min(1,Math.max(2e3,p/gi.REACT)/t.limit),p<o*.02&&(this.arrive(),t.hold="in",this.stop("Arrived at Saturn. You are in orbit above the rings."))}else if(n.kind==="body"){let l=o+Math.max(t.cruiseFloor(K[n.body])*1.6,o*(K[n.body].kind==="star"?.8:.32)),c=s-l,u=Math.max(400,c/gi.REACT);t.throttle=Math.min(t.throttle,u/t.limit),(c<Math.max(1500,o*.004)||t.around.alt+o<l&&t.ref===n.body)&&(this.arrive(),this.stop(`Arrived at ${n.name}. You are in orbit.`))}else if(n.kind==="orbit")!n.axis&&t.ref===n.body&&s<n.radius&&t.ride.crossVectors(t.sky.omega[n.body],i.gate(t,n,pn)),t.throttle=Math.min(t.throttle,Math.max(300,s/gi.REACT)/t.limit),s<Math.max(400,n.radius*2e-5)&&t.ref===n.body&&(t.setMode("main"),t.pos.copy(i.gate(t,n,pn)),t.startKeep(!n.axis,n.axis),n.axis||(t.hold="in"),this.stop(n.axis?`In orbit around ${K[n.body].name}.`:`Holding still above one place on ${K[n.body].name}.`));else if(n.kind==="station"){let l=t.mate;if(!l){if(t.ref===n.body&&t.around.alt<3e6)return this.stop("The station is out of reach.");t.throttle=Math.min(t.throttle,Math.max(400,s-75e5)/gi.REACT/t.limit);break}t.ride.copy(l.vel);let c=s-420;t.throttle=Math.min(t.throttle,Math.max(12,c/gi.REACT)/t.limit),c<15&&(t.setMode("main"),t.vel.copy(l.vel),this.stop("You are beside the station and moving with it. Dock by hand."))}else if(t.ref===n.body){let l=t.cruiseFloor(K[n.body]),c=Di(n.site.lat,n.site.lon,pn).applyQuaternion(t.sky.rot[n.body]).multiplyScalar(o+l*1.25).sub(t.pos),u=c.length();if(u<Math.max(o*1.5,l*6)){c.divideScalar(u);let d=this.point(c,e),p=Math.max(300,u/gi.REACT);t.throttle=d>.5?a:Math.min(1,p/t.limit)}if(u<Math.max(2500,l*.12)||t.around.alt<l*1.3&&u<l*1.5){t.setMode("main"),t.vel.copy(t.airVelocity(pn));let d=t.setMode("hover");if(d)return this.stop(d);this.phase="descend"}}break}case"descend":case"land":this.landing(e,n);break;default:this.stop()}}keepOrbit=!0;arrive(){this.ship.setMode("main"),this.keepOrbit&&this.ship.startKeep(!1)}flatTo(e){i.locate(this.ship,e,Mn);let t=this.ship.around.up;return Mn.addScaledVector(t,-Mn.dot(t)).length()}landing(e,t){let n=this.ship,s=n.around.up,r=n.around.agl;if(n.landed){if(!this.here&&t&&this.flatTo(t)>60){e.lift=1;return}return this.stop(this.here||!t?"Touchdown.":`Touchdown at ${t.name}.`)}if(n.mode!=="hover"){let l=n.setMode("hover");if(l)return this.stop(l)}n.level.hover=mi.hover.length,r<220&&(n.gearDown=!0);let o=0;Mn.set(0,0,0),!this.here&&t&&(o=this.flatTo(t));let a=qo.set(0,0,-1).applyQuaternion(n.quat);if(o>60){let l=Mn.divideScalar(o),c=Math.acos(ne(a.clone().addScaledVector(s,-a.dot(s)).normalize().dot(l),-1,1));this.point(l,e,s);let u=Math.min(2e3,Math.sqrt(18*o)*.8,20+r*.9);n.throttle=c<.4?ne(u/Math.min(n.limit,Math.max(6,25+r*1.1)),0,1):0;let d=Math.max(40,Math.min(o*.5,6e4));e.lift=ne((d-r)/Math.max(60,d*.35),-1,.7),r<0&&(e.lift=1)}else{if(n.throttle=0,o>1.5){let l=pn.set(1,0,0).applyQuaternion(n.quat);e.side=ne(Mn.dot(l)/12*1,-1,1);let c=Mn.dot(a);n.throttle=ne(c/14,0,1)*ne(6/Math.min(n.limit,Math.max(6,25+r*1.1)),0,1),c<-4&&r>12&&this.point(Mn.clone().normalize(),e,s)}r<bs+.8&&(e.side=0,n.throttle=0),e.lift=r>bs+.3?-1:0}}},mn=i=>({kind:"body",body:at[i],name:K[at[i]].name}),sn=i=>({kind:"site",body:at[i.body],name:i.name,site:i});function ld(i,e,t){let n=Wo(i);return{kind:"orbit",body:i,name:`${K[i].name}, fixed orbit`,radius:n.radius,lat:n.natural?0:e,lon:t}}function _m(i,e,t,n){let s=new M(0,1,0).applyQuaternion(i.sky.rot[e]),r=new M().copy(i.pos).add(i.sky.pos[i.ref]).sub(i.sky.pos[e]),o=s;return n==="poles"&&(o=r.clone().cross(s)),n==="here"&&(o=r.clone().cross(i.ref===e&&i.vel.lengthSq()>1?i.vel:i.forward),o.dot(s)<0&&i.around.vSurf<100&&o.negate()),o.lengthSq()<1e-6*r.lengthSq()&&(o=s),{kind:"orbit",body:e,name:`${K[e].name}, orbit`,radius:K[e].radius+t,lat:0,lon:0,axis:o.normalize()}}var Nn=[{id:"apollo17",name:"Taurus-Littrow",body:"moon",lat:20.1905,lon:30.7723,note:"Apollo 17, 1972. The last people on the Moon worked in this valley.",base:!0},{id:"apollo11",name:"Tranquility Base",body:"moon",lat:.6741,lon:23.473,note:"Apollo 11, 1969. The first footprints on another world."},{id:"hadley",name:"Hadley Rille",body:"moon",lat:26.1322,lon:3.6339,note:"Apollo 15, 1971. A lava channel 300 m deep below 4 km mountains."},{id:"tycho",name:"Tycho crater",body:"moon",lat:-43.05,lon:-11,note:"An 85 km crater with a 1.6 km mountain in the middle."},{id:"copernicus",name:"Copernicus crater",body:"moon",lat:9.3,lon:-20.2,note:"Terraced walls almost 4 km high."},{id:"ksc",name:"Cape Canaveral",body:"earth",lat:28.6084,lon:-80.6043,note:"Launch Complex 39A, where Apollo 11 left for the Moon.",base:!0},{id:"algiers",name:"Algiers",body:"earth",lat:36.72,lon:3.09,note:"The white city on the Mediterranean coast."},{id:"lagos",name:"Lagos",body:"earth",lat:6.5,lon:3.35,note:"The largest city in Africa, on the Gulf of Guinea."},{id:"eclipse",name:"Eclipse path, Spain",body:"earth",lat:42.6,lon:-4.4,note:"In the middle of the Moon's shadow on 12 August 2026."},{id:"everest",name:"Mount Everest",body:"earth",lat:27.96,lon:86.83,note:"The highest mountain on Earth, 8,849 m."},{id:"canyon",name:"Grand Canyon",body:"earth",lat:36.1,lon:-112.09,note:"Carved 1.8 km deep by the Colorado River."},{id:"richat",name:"Eye of the Sahara",body:"earth",lat:21.124,lon:-11.4,note:"Rings of rock 40 km wide that astronauts use as a landmark."},{id:"jezero",name:"Jezero crater",body:"mars",lat:18.4447,lon:77.4508,note:"The Perseverance rover landed here in 2021, beside an ancient river delta.",base:!0},{id:"gale",name:"Gale crater",body:"mars",lat:-4.5895,lon:137.4417,note:"The Curiosity rover landed here in 2012, at the foot of Mount Sharp."},{id:"olympus",name:"Olympus Mons",body:"mars",lat:18.35,lon:-133.1,note:"The summit crater of the tallest volcano known, 21 km up."},{id:"valles",name:"Valles Marineris",body:"mars",lat:-9.8,lon:-71.5,note:"A canyon up to 7 km deep and as long as the United States is wide."},{id:"occator",name:"Occator crater",body:"ceres",lat:19.6,lon:-120.7,note:"Bright salt left behind by brine from below."},{id:"pluto",name:"Sputnik Planitia",body:"pluto",lat:24,lon:176,note:"A glacier of frozen nitrogen: the heart of Pluto."}],Jn=i=>Nn.find(e=>e.id===i);var Mm=new Float64Array(1),bm=new Int32Array(Mm.buffer);function wm(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t=i.getIndex(),n=Object.values(i.attributes),s=0;for(let _ of n)s+=_.itemSize;let r=n.length>0?n[0].count:0,o=t?t.count:r,a=e*.5,l=Math.pow(10,Math.log10(1/e)),c=a*l,u=new Float64Array(r*s),d=0;for(let _ of n){let y=_.itemSize;for(let w=0;w<r;w++)for(let L=0;L<y;L++){let P=Math.trunc(_.getComponent(w,L)*l+c)+0;u[w*s+d+L]=P===P?P:.5}d+=y}let p=1;for(;p<r*2;)p<<=1;let h=p-1,g=new Uint32Array(p).fill(4294967295),x=new Uint32Array(r).fill(4294967295),m=new Uint32Array(r),f=new Uint32Array(o),v=0;for(let _=0;_<o;_++){let y=t?t.getX(_):_,w=x[y];if(w===4294967295){let L=y*s,P=-2128831035;for(let D=0;D<s;D++)Mm[0]=u[L+D],P^=bm[0]^bm[1],P=Math.imul(P,2654435761),P^=P>>>16;P=Math.imul(P,2246822507),P^=P>>>13,P=Math.imul(P,3266489909),P^=P>>>16;let F=P&h;for(;;){let D=g[F];if(D===4294967295){m[v]=y,w=v++,g[F]=y;break}let C=D*s,U=!0;for(let B=0;B<s;B++)if(u[C+B]!==u[L+B]){U=!1;break}if(U){w=x[D];break}F=F+1&h}x[y]=w}f[_]=w}let S=m.subarray(0,v),b=new Map,T=i.clone();for(let _ in i.attributes)T.setAttribute(_,Sm(i.attributes[_],S,b));for(let _ in i.morphAttributes)T.morphAttributes[_]=i.morphAttributes[_].map(y=>Sm(y,S,b));return T.setIndex(v>65535?new Gs(f.buffer,1):new Vs(f,1)),T}function Sm(i,e,t=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,o=n?t.get(s):void 0;if(o===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let u=0;u<r;u++)l[c*r+u]=s.array[e[c]*r+u];o=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),o.setUsage(s.usage),n&&t.set(s,o)}let a=n?new i.constructor(o,i.itemSize,i.offset,i.normalized):o;return a.name=i.name,n||(a.gpuType=i.gpuType),a}function Ss(i,e,t,n){let s=Math.imul(i,668265261)^Math.imul(e,374761393)^Math.imul(t,2654435761)^Math.imul(n,2246822507);return s=Math.imul(s^s>>>15,739982445),s=Math.imul(s^s>>>12,695872825),(s^s>>>15)>>>0}var mb=[1,-1,1,-1,1,-1,1,-1,0,0,0,0,1,-1,0,0],gb=[1,1,-1,-1,0,0,0,0,1,-1,1,-1,1,1,-1,-1],vb=[0,0,0,0,1,1,-1,-1,1,1,-1,-1,0,0,1,-1],Ms=(i,e,t,n)=>(i&=15,mb[i]*e+gb[i]*t+vb[i]*n);function cd(i,e,t,n){let s=Math.floor(i),r=Math.floor(e),o=Math.floor(t);i-=s,e-=r,t-=o;let a=i*i*i*(i*(i*6-15)+10),l=e*e*e*(e*(e*6-15)+10),c=t*t*t*(t*(t*6-15)+10),u=Ms(Ss(s,r,o,n),i,e,t),d=Ms(Ss(s+1,r,o,n),i-1,e,t),p=Ms(Ss(s,r+1,o,n),i,e-1,t),h=Ms(Ss(s+1,r+1,o,n),i-1,e-1,t),g=Ms(Ss(s,r,o+1,n),i,e,t-1),x=Ms(Ss(s+1,r,o+1,n),i-1,e,t-1),m=Ms(Ss(s,r+1,o+1,n),i,e-1,t-1),f=Ms(Ss(s+1,r+1,o+1,n),i-1,e-1,t-1),v=u+(d-u)*a,S=p+(h-p)*a,b=g+(x-g)*a,T=m+(f-m)*a,_=v+(S-v)*l;return _+(b+(T-b)*l-_)*c}function Xo(i){let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Or=[[[1,0,0],[0,0,-1],[0,1,0]],[[-1,0,0],[0,0,1],[0,1,0]],[[0,1,0],[1,0,0],[0,0,-1]],[[0,-1,0],[1,0,0],[0,0,1]],[[0,0,1],[1,0,0],[0,1,0]],[[0,0,-1],[-1,0,0],[0,1,0]]],Ct=32,vi=65;function kc(i,e,t,n){let[s,r,o]=Or[i],a=Math.tan(e*Math.PI/4),l=Math.tan(t*Math.PI/4),c=1/Math.sqrt(1+a*a+l*l);return n[0]=(s[0]+a*r[0]+l*o[0])*c,n[1]=(s[1]+a*r[1]+l*o[1])*c,n[2]=(s[2]+a*r[2]+l*o[2])*c,n}function Tm(i,e,t,n){let s=Math.abs(i),r=Math.abs(e),o=Math.abs(t),a=s>=r&&s>=o?i>0?0:1:r>=o?e>0?2:3:t>0?4:5,[l,c,u]=Or[a],d=i*l[0]+e*l[1]+t*l[2];return n[0]=Math.atan((i*c[0]+e*c[1]+t*c[2])/d)*4/Math.PI,n[1]=Math.atan((i*u[0]+e*u[1]+t*u[2])/d)*4/Math.PI,a}var Br=(i,e)=>i*Math.PI/2/2**e;var Un=`
#include <common>
#include <logdepthbuf_pars_vertex>
`,Fn=`
#include <logdepthbuf_vertex>
`,wn=`
#include <common>
#include <logdepthbuf_pars_fragment>
`,kn=`
#include <logdepthbuf_fragment>
`,$o=`
uniform float uNear, uFar, uLogDepth;
float viewDepth(float d){
  if (uLogDepth > 0.) return d >= 1. ? 1e20 : exp2(d * 2. / uLogDepth) - 1.;
  return d <= 0. ? 1e20 : uNear * uFar / (uNear + d * (uFar - uNear));
}
`,Am=`
uniform float uNear, uFar, uLogDepth; uniform vec3 uFwd;
void writeDepth(vec3 p){
  float z = max(dot(p, uFwd), uNear);
  gl_FragDepth = uLogDepth > 0. ? log2(z + 1.) * uLogDepth * .5 : uNear * (uFar - z) / (z * (uFar - uNear));
}
`,Ht=`
float hash12(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float hash13(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
vec3 hash33(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
float vnoise(vec3 p){
  vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(mix(hash13(i), hash13(i + vec3(1,0,0)), f.x), mix(hash13(i + vec3(0,1,0)), hash13(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(hash13(i + vec3(0,0,1)), hash13(i + vec3(1,0,1)), f.x), mix(hash13(i + vec3(0,1,1)), hash13(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float fbm(vec3 p){ float a = .5, s = 0.; for (int i = 0; i < 5; i++) { s += a * vnoise(p); p = p * 2.03 + 17.1; a *= .5; } return s; }
`,Ni=`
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
`,Oc=`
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
`,Bc=`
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
`,Em=`
out vec2 vUv;
void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }
`;var Tn="assets/",zc=8192,Rm=i=>{zc=i};async function is(i,e,t=!1){let n=await fetch(e);if(!n.ok)throw new Error(`Could not load ${e}`);let s=await n.blob(),r=await createImageBitmap(s,{colorSpaceConversion:"none",premultiplyAlpha:"none"});if(r.width>zc){let o=await createImageBitmap(r,{resizeWidth:zc,resizeHeight:Math.round(r.height*zc/r.width),resizeQuality:"high"});r.close(),r=o}i.image=r,i.format=t?Lr:Ut,i.needsUpdate=!0}function ss(i){let e=new Qt(Object.assign(document.createElement("canvas"),{width:1,height:1}));return e.flipY=!1,e.wrapS=zs,e.wrapT=xn,e.minFilter=Kn,e.magFilter=yt,e.anisotropy=8,e.colorSpace=i?zt:Dn,e.premultiplyAlpha=!1,e}function Ks(i,e,t,n,s=!1){let r=new Yi(i,e,t,Ut,_n);return r.wrapS=r.wrapT=n?zs:xn,r.minFilter=Kn,r.magFilter=yt,r.generateMipmaps=!0,r.anisotropy=8,s&&(r.colorSpace=zt),r.needsUpdate=!0,r}var Ui=(i,e,t,n=255,s=!1)=>Ks(new Uint8Array([i,e,t,n]),1,1,!0,s);function yb(i,e,t){let n=new Float32Array(e*e).map(()=>t()),s=new Float32Array(i*i);for(let r=0;r<i;r++)for(let o=0;o<i;o++){let a=o/i*e,l=r/i*e,c=Math.floor(a),u=Math.floor(l),d=a-c,p=l-u;d=d*d*(3-2*d),p=p*p*(3-2*p);let h=(c+1)%e,g=(u+1)%e;s[r*i+o]=(n[u*e+c]*(1-d)+n[u*e+h]*d)*(1-p)+(n[g*e+c]*(1-d)+n[g*e+h]*d)*p}return s}function Cm(i=512){let e=Xo(77),t=new Float32Array(i*i),n=new Float32Array(i*i).fill(.5);for(let o=4,a=.3;o<=i/2;o*=2,a*=.62){let l=yb(i,o,e);for(let c=0;c<t.length;c++)t[c]+=(l[c]-.5)*a,n[c]+=(l[c]-.5)*a*.55}let s=(o,a,l,c,u)=>{for(let d=0;d<o;d++){let p=e()*i,h=e()*i,g=a+(l-a)*e()**4,x=u*(e()-.35),m=.75+e()*.5;for(let f=Math.floor(-g*1.6);f<=g*1.6;f++)for(let v=Math.floor(-g*1.6);v<=g*1.6;v++){let S=Math.hypot(v*m,f/m)/g;if(S>1.5)continue;let b=(Math.floor(h+f)+i)%i*i+(Math.floor(p+v)+i)%i;t[b]+=c(S,g),S<1&&(n[b]+=x*(1-S*S))}}};s(260,5,26,(o,a)=>(o<1?-(1-o*o)*.1:(1.5-o)*.05)*Math.min(1,a/14),.02),s(2600,1.2,7,(o,a)=>o<1?Math.sqrt(1-o*o)*.035*a:0,.3);let r=new Uint8Array(i*i*4);for(let o=0;o<i;o++)for(let a=0;a<i;a++){let l=o*i+a,c=t[o*i+(a+1)%i]-t[o*i+(a+i-1)%i],u=t[(o+1)%i*i+a]-t[(o+i-1)%i*i+a],d=7,p=1/Math.hypot(c*d,u*d,1);r[l*4]=127.5-127.5*c*d*p,r[l*4+1]=127.5-127.5*u*d*p,r[l*4+2]=Math.max(0,Math.min(255,n[l]*255)),r[l*4+3]=Math.max(0,Math.min(255,127.5+t[l]*200))}return Ks(r,i,i,!0)}var rn=class{pos=[];nor=[];uv=[];tint=[];surf=[];idx=[];c=new We;v=new M;n3=new Ue;add(e,t,n=new Me){let s=e.getAttribute("position"),r=e.getAttribute("normal"),o=e.getAttribute("uv"),a=this.pos.length/3;this.n3.getNormalMatrix(n),this.c.set(t.color);let l=n.determinant()<0;for(let d=0;d<s.count;d++)this.v.fromBufferAttribute(s,d).applyMatrix4(n),this.pos.push(this.v.x,this.v.y,this.v.z),this.v.fromBufferAttribute(r,d).applyMatrix3(this.n3).normalize(),this.nor.push(this.v.x,this.v.y,this.v.z),this.uv.push(o?o.getX(d):0,o?o.getY(d):0),this.tint.push(this.c.r,this.c.g,this.c.b),this.surf.push(t.rough??.6,t.metal??0,t.glow??0,t.lamp??0);let c=e.index,u=c?c.count:s.count;for(let d=0;d<u;d+=3){let p=a+(c?c.getX(d):d),h=a+(c?c.getX(d+1):d+1),g=a+(c?c.getX(d+2):d+2);l?this.idx.push(p,g,h):this.idx.push(p,h,g)}return this}build(){let e=new lt,t=(n,s)=>new tt(new Float32Array(n),s);return e.setAttribute("position",t(this.pos,3)),e.setAttribute("normal",t(this.nor,3)),e.setAttribute("uv",t(this.uv,2)),e.setAttribute("tint",t(this.tint,3)),e.setAttribute("surf",t(this.surf,4)),e.setIndex(this.idx),e}},xb=`
${Un}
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
  ${Fn}
}`,_b=`
precision highp float;
${wn}
in vec3 vW, vN, vTint, vP; in vec4 vSurf; in vec2 vUv;
out vec4 frag;
uniform sampler2D tPaint, tSurf;
uniform vec3 uSunDir, uSunLight, uSunRaw, uUp, uGround, uInside, uAround; // uAround: glow of the fluid when flying inside a world
uniform vec4 uCap;      // world below: cosine of its edge, light bounce, inside air, near-shadow on
uniform vec4 uGlow;
uniform vec3 uLampPos, uLampDir; uniform float uLampOn;
${Ni}
${Bc}
float shipShadow(vec3 w, vec3 N, float sl){
  if (uCap.w < .5) return 1.;
  if (uShadowInfo.x > .5) return sunShadow(w, N, sl);
  vec3 p = (uShadowM[0] * vec4(w + N * uShadowSize.x * uShadowInfo.z * (1.2 + 2.2 * sl), 1.)).xyz, e = abs(p - .5);
  return max(e.x, e.y) > .485 ? 1. : shadowTap(tShadow0, p, 2e-5);
}
void main(){
  ${kn}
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
  vec3 amb = mix(sky, ground, gw) + uInside + uAround;
  vec3 R = reflect(-V, N); float edge = -dot(R, uUp) - cap;
  vec3 mir = mix(sky * (1. + .8 * exp(-abs(dot(R, uUp)) * 5.)), ground, smoothstep(-rough - .01, rough + .01, edge) * step(.001, uCap.y)) + uInside * .6 + uAround;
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
}`;function Pm(i,e){return{...i,...e,uSunDir:{value:new M(1,0,0)},uSunLight:{value:new We},uSunRaw:{value:new We},uUp:{value:new M(0,1,0)},uGround:{value:new We},uAround:{value:new We(0,0,0)},uCap:{value:new Pe(1,0,0,0)},uLampPos:{value:new M},uLampDir:{value:new M(0,0,-1)},uLampOn:{value:0}}}function Qn(i,e={}){return new it({glslVersion:gt,vertexShader:xb,fragmentShader:_b,side:e.both?Lt:Ei,defines:e.paint?{PAINT:"1"}:{},uniforms:{...i,tPaint:{value:e.paint?.map??Ui(255,255,255)},tSurf:{value:e.paint?.surf??Ui(128,128,0)},uGlow:{value:e.glow??new Pe(1,0,0,0)},uInside:{value:e.inside??new We(0,0,0)}}})}var bb=new ds({colorWrite:!1,side:Lt}),Sn=class{mesh;shadow;constructor(e,t){this.mesh=new Ze(e,t),this.shadow=new Ze(e,bb);for(let n of[this.mesh,this.shadow])n.frustumCulled=!1,n.matrixAutoUpdate=!1,n.matrixWorldAutoUpdate=!1,n.userData.keep=!0}place(e){this.mesh.matrixWorld.copy(e),this.shadow.matrixWorld.copy(e)}show(e,t=e){this.mesh.visible=e,this.shadow.visible=t}};function Yo(i,e){let t=new _o(1,e);t.deleteAttribute("uv"),t.deleteAttribute("normal"),t=wm(t,.001);let n=t.getAttribute("position"),s=new M,r=Xo(i),o=Array.from({length:9},()=>({n:new M(r()-.5,r()-.5,r()-.5).normalize(),d:.55+r()*.35}));for(let a=0;a<n.count;a++){s.fromBufferAttribute(n,a);for(let l of o){let c=s.dot(l.n)-l.d;c>0&&s.addScaledVector(l.n,-c*.85)}s.multiplyScalar(1+.16*cd(s.x*2.1,s.y*2.1,s.z*2.1,i)+.06*cd(s.x*6,s.y*6,s.z*6,i)),n.setXYZ(a,s.x,s.y*.72,s.z)}return t.computeVertexNormals(),new rn().add(t,{color:16777215,rough:.95}).build()}var Vc=new M,Sb=new M,Im=new Oe,Mb=new Oe,wb=new M,ud=new Me,Lm=new M(0,1,0),Tb=new M(1,1,1),Ab=new ds({colorWrite:!1}),Gc=class{kinds=[Yo(3,3),Yo(11,3),Yo(29,3),Yo(47,2),Yo(71,2)];patches=new Map;mats=new Map;frame=0;body=null;shared;scene;shade;constructor(e,t,n){this.shared=e,this.scene=t,this.shade=n}material(e){let t=this.mats.get(e.id);if(!t){t=Qn(this.shared);let n=[e.color>>16&255,e.color>>8&255,e.color&255].map(o=>Math.pow(o/255,2.2)),s=n[0]*.3+n[1]*.5+n[2]*.2,r=e.albedo*.95/Math.max(s,.02);t.fragmentShader=t.fragmentShader.replace("vec3 base = vTint;",`vec3 base = vec3(${n.map(o=>(o*r).toFixed(4)).join(", ")}) * (.75 + .5 * fract(vP.x * 13.1 + vP.y * 7.7) * .4);`),this.mats.set(e.id,t)}return t}make(e,t,n){let s=Xo(n.face*73856093^n.x*19349663^n.y*83492791^n.level),r=2**n.level,o=this.kinds.map(()=>[]),a=e.id==="mars"?.012:.007+.006*(e.craters??.5),l=Math.min(260,Math.round(a*n.size*n.size*(.4+1.2*s()))),c={h:0,normal:new M,size:0};for(let d=0;d<l;d++){let[p,h,g]=kc(n.face,(n.x+s())/r*2-1,(n.y+s())/r*2-1,[]),x=.09/Math.pow(s()+.004,.62)*(s()>.985?2.2:1),m=s()*6.28,f=Math.floor(s()*this.kinds.length);t.groundAt(Vc.set(p,h,g).multiplyScalar(e.radius),c)<0||(Sb.set(p,h,g),Vc.multiplyScalar(1+(c.h+x*.28)/e.radius).sub(n.center),Im.setFromUnitVectors(Lm,c.normal).multiply(Mb.setFromAxisAngle(Lm,m)),o[f].push(new Me().compose(Vc,Im,wb.set(x*(.8+s()*.6),x*(.7+s()*.5),x))))}let u={meshes:[],shadows:[],center:n.center.clone(),seen:0};return o.forEach((d,p)=>{if(!d.length)return;let h=new Float32Array(d.length*16);d.forEach((x,m)=>x.toArray(h,m*16));let g=new $n(h,16);for(let[x,m]of[[this.material(e),u.meshes],[Ab,u.shadows]]){let f=new mo(this.kinds[p],x,d.length);f.instanceMatrix=g,f.frustumCulled=!1,f.matrixAutoUpdate=!1,f.matrixWorldAutoUpdate=!1,f.userData.keep=!0,m.push(f)}}),this.scene.children.push(...u.meshes),this.shade.children.push(...u.shadows),u}drop(e){let t=this.patches.get(e);for(let[n,s]of[[this.scene,t.meshes],[this.shade,t.shadows]]){n.children=n.children.filter(r=>!s.includes(r));for(let r of s)r.dispose()}this.patches.delete(e)}update(e,t,n,s,r){if(this.frame++,this.body!==e){for(let a of[...this.patches.keys()])this.drop(a);this.body=e}if(t&&t.ready&&r<900&&e.kind==="rock"&&e.id!=="earth"&&e.id!=="venus"&&e.id!=="titan"&&this.frame%6===0){let a=Math.max(3,Math.round(Math.log2(e.radius*Math.PI*.5/95))),l=0;for(let c of t.near(a,420)){let u=this.patches.get(c.key);if(u)u.seen=this.frame;else if(l++<2){let d=this.make(e,t,c);d.seen=this.frame,this.patches.set(c.key,d)}}}for(let[a,l]of this.patches){if(this.frame-l.seen>40){this.drop(a);continue}ud.compose(Vc.copy(l.center).applyQuaternion(s).add(n),s,Tb);for(let c of l.meshes)c.matrixWorld.copy(ud);for(let c of l.shadows)c.matrixWorld.copy(ud)}}};var zr={ceres:{w:2048,h:1024,q:4,min:-27933.3,max:17012.1},charon:{w:2048,h:1024,q:6,min:-14074.7,max:6870.2},earth:{w:4096,h:2048,q:5,min:-10348.2,max:6451.2},mars:{w:4096,h:2048,q:5,min:-8163.9,max:21155.3},mercury:{w:4096,h:2048,q:6,min:-5372.9,max:4469.6},moon:{w:4096,h:2048,q:4,min:-9069.3,max:10650.8},p_apollo17:{w:1024,h:1024,q:.1,min:-2924.1,max:-1349,body:"moon",rect:[30.566747,20.008622,30.953253,20.371378],size:11e3},p_copernicus:{w:1024,h:1024,q:1,min:-3692.8,max:826,body:"moon",rect:[-22.588618,7.146659,-17.571382,12.093341],size:15e4},p_gale:{w:1024,h:1024,q:.25,min:-4616.9,max:-474.9,body:"mars",rect:[137.146105,-4.903059,137.653895,-4.396941],size:3e4},p_gale_wide:{w:512,h:512,q:2,min:-4600.3,max:1333.1,body:"mars",rect:[135.567161,-7.224473,139.632839,-3.175527],size:24e4},p_hadley:{w:1024,h:1024,q:1,min:-3067.2,max:2908.7,body:"moon",rect:[1.42608,24.151327,5.83392,28.108673],size:12e4},p_jezero:{w:1024,h:1024,q:.5,min:-2715.8,max:-1494.6,body:"mars",rect:[77.092149,18.099459,77.767851,18.740541],size:38e3},p_jezero_wide:{w:512,h:512,q:2,min:-4155.7,max:686.1,body:"mars",rect:[75.366452,16.375527,79.633548,20.424473],size:24e4},p_olympus:{w:1024,h:1024,q:2,min:-2796.8,max:21199.9,body:"mars",rect:[-140.922232,11.901758,-126.677768,25.398242],size:8e5},p_taurus:{w:1024,h:1024,q:1,min:-3788.3,max:478.4,body:"moon",rect:[28.651784,18.211327,32.868216,22.168673],size:12e4},p_tranquility:{w:768,h:768,q:.5,min:-2506.4,max:-1076.3,body:"moon",rect:[21.988892,-.810005,24.957108,2.158005],size:9e4},p_tycho:{w:1024,h:1024,q:1,min:-3539.3,max:1828.7,body:"moon",rect:[-14.759067,-45.783341,-7.960933,-40.836659],size:15e4},p_valles:{w:1280,h:1280,q:2,min:-5499,max:6913.3,body:"mars",rect:[-78.697337,-17.091772,-63.302663,-1.908228],size:9e5},phobos:{w:512,h:256,q:1,min:-2940,max:2917},pluto:{w:2048,h:1024,q:6,min:-4040,max:6084.9},venus:{w:2048,h:1024,q:8,min:-2885.4,max:11366.9},vesta:{w:2048,h:1024,q:8,min:-50739,max:30267.5}};var Eb=`
${Un}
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
  ${Fn}
}`,Rb=`
precision highp float;
${wn}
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
uniform float uVeil;             // share of the sunlight that thick clouds spread over the whole sky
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
${Ni}
${Oc}
#ifdef TILE
${Bc}
#endif
${Ht}

vec4 globe(sampler2D t, vec2 ll){
  vec2 a = dFdx(ll), b = dFdy(ll);
  a.x -= round(a.x); b.x -= round(b.x);
  return textureGrad(t, ll, a, b);
}

void main(){
  ${kn}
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
    amb += dot(sunC, vec3(.4)) * max(mu, 0.) * vec3(1., .74, .46) * uVeil * (.7 + .3 * dot(N, Up)); sunC *= 1. - uVeil;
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
  if (uLampOn > 0.) { vec3 l = uLampPos - vW; float d = length(l); l /= d; col += base / PI_ * max(dot(N, l), 0.) * uLampOn * smoothstep(.86, .97, dot(-l, uLampDir)) * 900. / (d * d + 40.) * vec3(1., .95, .85);
    l = uLampPos + Up * 16. - vW; d = length(l); col += base / PI_ * max(dot(N, l / d), 0.) * uLampOn * 260. / (d * d + 300.) * vec3(1., .95, .85); } // floodlights all around the ship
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
}`;function hd(i,e){return{tMap:{value:i.map},tSlopes:{value:i.slopes},tSoil:{value:i.soil},uRot:{value:new Ue},uSun:{value:new M(1,0,0)},uSunE:{value:new M},uShine:{value:new M(0,1,0)},uShineE:{value:new M},uRadius:{value:1},uOwnAir:{value:0},uTime:{value:0},uSlopeRange:{value:new Le(0,1)},uTint:{value:new M(1,1,1)},uVeil:{value:0},uBlock:{value:[0,0,0,0].map(()=>new Pe)},uSunAng:{value:.00465},...e}}function Zo(i,e,t){return new it({glslVersion:gt,vertexShader:Eb,fragmentShader:Rb,uniforms:{...i,...e},defines:t})}var Dm=i=>new it({glslVersion:gt,vertexShader:"in vec3 morph; uniform float uSplit; void main(){ vec4 w = modelMatrix * vec4(position, 1.); w = modelMatrix * vec4(position + morph * smoothstep(.62, .95, length(w.xyz) / uSplit), 1.); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:"precision highp float; out vec4 frag; void main(){ frag = vec4(1.); }",uniforms:{uSplit:i},side:2,colorWrite:!1});var on=Ct+1,Nm=Ct*4,Cb=(()=>{let i=new Float32Array((on*on+Nm)*2);for(let e=0,t=0;e<on;e++)for(let n=0;n<on;n++)i[t++]=n/Ct,i[t++]=e/Ct;for(let e=0,t=on*on*2;e<4;e++)for(let n=0;n<Ct;n++){let[s,r]=e===0?[n,0]:e===1?[Ct,n]:e===2?[Ct-n,Ct]:[0,Ct-n];i[t++]=s/Ct,i[t++]=r/Ct}return new tt(i,2)})(),Pb=(()=>{let i=[];for(let e=0;e<Ct;e++)for(let t=0;t<Ct;t++){let n=e*on+t;i.push(n,n+1,n+on+1,n,n+on+1,n+on)}for(let e=0;e<4;e++)for(let t=0;t<Ct;t++){let n=l=>{let c=l%Ct,u=l===Ct?(e+1)%4:e;return u===0?c:u===1?c*on+Ct:u===2?Ct*on+Ct-c:(Ct-c)*on},s=n(t),r=n(t+1),o=on*on+e*Ct+t,a=on*on+(e*Ct+t+1)%Nm;i.push(s,o,r,r,o,a)}return new tt(new Uint16Array(i),1)})(),Ib=Ks(new Uint8Array([128,128,128,255]),1,1,!1,!0),dd=new Oe,Vr=new M,Hc=class{group=new Nt;shadowGroup=new Nt;maxLevel;body;index;pool;shared;defines;roots;frame=0;count=0;split=new Map;soilLevel;detail=2.6;gaze=null;gazeDir=new M;paintOn=!1;offline=!1;eye=new M;drawn=0;constructor(e,t,n,s,r){this.body=e,this.index=t,this.pool=n,this.shared=s,this.defines={TILE:"1",...r},this.maxLevel=Math.max(2,Math.ceil(Math.log2(Br(e.radius,0)/24))),this.soilLevel=Math.log2(Br(e.radius,0)/3.2),this.roots=Or.map((o,a)=>this.node(a,0,0,0,null));for(let o of[this.group,this.shadowGroup])o.matrixAutoUpdate=!1,o.matrixWorldAutoUpdate=!1}node(e,t,n,s,r){let o=[0,0,0],a=2**t;return kc(e,-1+2*(n+.5)/a,-1+2*(s+.5)/a,o),{face:e,level:t,x:n,y:s,size:Br(this.body.radius,t),kids:null,parent:r,job:0,data:null,mesh:null,shadow:null,center:new M(...o).multiplyScalar(this.body.radius),used:0,paint:"none",paintJob:0,photo:null,retryAt:0}}get ready(){return this.roots.every(e=>e.data)}update(e,t,n){this.frame++,dd.copy(t).invert(),this.eye.copy(e).negate().applyQuaternion(dd),this.group.children.length=0,this.shadowGroup.children.length=0,this.drawn=0;let s=this.eye.length(),o=this.body.radius+Math.min(...this.roots.map(a=>a.data?.min??0));this.horizon=Math.sqrt(Math.max(0,s*s-o*o)),this.low=o,this.gaze&&this.gazeDir.copy(this.gaze.dir).applyQuaternion(dd);for(let[a,l]of this.split)l.value=this.splitAt(a);for(let a of this.roots)this.visit(a,e,t,n);this.frame%60===0&&this.prune()}horizon=0;low=0;distance(e){let t=this.eye.distanceTo(e.center);return Math.max(t-e.size*.62,e.data?Math.max(0,this.eye.length()-this.body.radius-e.data.max):0,.5)}request(e,t,n){if(e.data||n<e.retryAt)return;let s=t/e.size+e.level*.02;if(e.job){this.pool.setPriority(e.job,s);return}e.job=this.pool.request("tile",this.index,e.face,e.level,e.x,e.y,s,r=>{if(e.job=0,!r||r.type!=="tile"){e.retryAt=n+2;return}this.receive(e,r)})}receive(e,t){e.data=t,e.center.fromArray(t.center),t.partial&&(this.offline=!0);let n=new lt;n.setAttribute("position",new tt(t.positions,3)),n.setAttribute("morph",new tt(t.morph,3)),n.setAttribute("uv",Cb),n.setIndex(Pb);let s=new Yi(t.shade,vi,vi,Ut,tn);s.minFilter=s.magFilter=yt,s.wrapS=s.wrapT=xn,s.needsUpdate=!0;let r=this.splitUniform(e.level),o=[0,3,6,9].map(g=>{let x=Math.round(this.soilLevel)-g-e.level;if(x>=0)return new M(2**x,0,0);let m=2**-x;return new M(1/m,e.x%m/m,e.y%m/m)}),[,a,l]=Or[e.face],c=e.center.clone().normalize(),u=new M(...a).addScaledVector(c,-c.dot(Vr.set(a[0],a[1],a[2]))).normalize(),d=new M(...l).addScaledVector(c,-c.dot(Vr.set(l[0],l[1],l[2]))).normalize(),p=Br(this.body.radius,Math.round(this.soilLevel)),h=Zo(this.shared,{uTile:{value:e.center},uSplit:r,tShade:{value:s},tPaint:{value:Ib},uPaint:{value:0},uPaintAt:{value:new M(0,0,1)},uOwnShade:{value:e.level>=4||!this.body.height?1:0},uSoil:{value:o},uSoilSize:{value:[p,p*8,p*64,p*512]},uTu:{value:u},uTv:{value:d}},this.defines);e.mesh=new Ze(n,h),e.shadow=new Ze(n,Dm(r));for(let g of[e.mesh,e.shadow])g.matrixAutoUpdate=!1,g.matrixWorldAutoUpdate=!1,g.frustumCulled=!1;this.count++}splitUniform(e){let t=this.split.get(e);return t||this.split.set(e,t={value:1}),t.value=this.splitAt(e),t}splitAt(e){return e===0?1e30:this.detail*Br(this.body.radius,e-1)*1.05}want(e){if(!this.gaze)return this.detail;let t=Vr.copy(e.center).sub(this.eye).length();return t<e.size||Math.acos(Math.max(-1,Math.min(1,Vr.dot(this.gazeDir)/t)))<this.gaze.spread+e.size*.75/t?this.detail:this.gaze.base}visit(e,t,n,s){e.used=this.frame;let r=this.distance(e);if(!e.data){this.request(e,r,s);return}let o=this.body.radius+e.data.max,a=Math.sqrt(Math.max(0,o*o-this.low*this.low));if(!(e.level>0&&r>this.horizon+a+e.size*.2)){if(e.level<this.maxLevel&&r<e.size*this.want(e)){e.kids??=[0,1,2,3].map(c=>this.node(e.face,e.level+1,e.x*2+(c&1),e.y*2+(c>>1),e));let l=!0;for(let c of e.kids)c.data||(this.request(c,this.distance(c),s),c.used=this.frame,l=!1);if(l){for(let c of e.kids)this.visit(c,t,n,s);return}}this.draw(e,t,n,s,r)}}draw(e,t,n,s,r){let o=e.mesh,a=Vr.copy(e.center).applyQuaternion(n).add(t);o.matrixWorld.makeRotationFromQuaternion(n).setPosition(a),this.group.children.push(o),this.drawn++,r<14e3&&(e.shadow.matrixWorld.copy(o.matrixWorld),this.shadowGroup.children.push(e.shadow)),this.paintOn&&e.level>=5&&this.painting(e,s,r)}askPaint(e,t,n){if(e.paintJob){this.pool.setPriority(e.paintJob,n);return}e.paint!=="none"||t<=e.retryAt||!e.mesh||(e.paint="asked",e.paintJob=this.pool.request("paint",this.index,e.face,e.level,e.x,e.y,n,s=>{e.paintJob=0;let r=s;if(e.mesh){if(!r?.data){e.paint=r?.offline||!r?"none":"missing",e.retryAt=t+15;return}e.photo=Ks(r.data,r.size,r.size,!1,!0),e.paint="ready"}}))}painting(e,t,n){let s=e.mesh.material.uniforms,r=e,o=0;for(;r&&r.paint!=="ready";)r=r.parent,o++;if(r!==e){let l=e;for(let c=0;c<3&&l.parent&&l.level>5;c++)l=l.parent;(!r||o>3)&&(l.used=this.frame,this.askPaint(l,t,n/e.size)),this.askPaint(e,t,n/e.size+(r?1.5:3))}if(!r)return;let a=2**o;s.tPaint.value=r.photo,s.uPaintAt.value.set(e.x%a/a,e.y%a/a,1/a),s.uPaint.value<1&&(s.uPaint.value=Math.min(1,s.uPaint.value+.06))}free(e){if(e.job&&this.pool.cancel(e.job),e.paintJob&&this.pool.cancel(e.paintJob),e.job=e.paintJob=0,!e.mesh)return;e.mesh.material.uniforms.tShade.value.dispose(),e.photo?.dispose(),e.photo=null,e.mesh.geometry.dispose(),e.mesh=e.shadow=null,e.data=null,e.paint="none",this.count--}prune(){let e=this.count>900?60:420,t=n=>{n.kids&&(n.kids.forEach(t),n.kids.every(s=>!s.kids&&this.frame-s.used>e)&&(n.kids.forEach(s=>this.free(s)),n.kids=null))};this.roots.forEach(t)}dispose(){let e=t=>{t.kids?.forEach(e),this.free(t)};this.roots.forEach(e),this.group.children.length=this.shadowGroup.children.length=0}st=[0,0];groundAt(e,t){let n=Tm(e.x,e.y,e.z,this.st),s=(this.st[0]+1)/2,r=(this.st[1]+1)/2,o=this.roots[n];if(!o.data)return-1;for(;o.kids;){let u=2**(o.level+1),d=Math.min(u-1,Math.floor(s*u)),p=Math.min(u-1,Math.floor(r*u)),h=o.kids[(d&1)+(p&1)*2];if(!h.data)break;o=h}let a=2**o.level,l=o.data.heights,c=(u,d)=>{let p=Math.max(0,Math.min(vi-1.0001,(s*a-o.x)*(vi-1)+u)),h=Math.max(0,Math.min(vi-1.0001,(r*a-o.y)*(vi-1)+d)),g=Math.floor(p),x=Math.floor(h),m=p-g,f=h-x,v=x*vi+g;return(l[v]*(1-m)+l[v+1]*m)*(1-f)+(l[v+vi]*(1-m)+l[v+vi+1]*m)*f};if(t.h=c(0,0),t.size=o.size,t.normal){let u=o.size/(vi-1),d=Math.max(1,3/u),[,p,h]=Or[n],g=Vr.copy(e).normalize(),x=(c(d,0)-c(-d,0))/(2*d*u),m=(c(0,d)-c(0,-d))/(2*d*u),f=t.normal.copy(g),v=new M(...p).addScaledVector(g,-g.dot(new M(...p))).normalize(),S=new M(...h).addScaledVector(g,-g.dot(new M(...h))).normalize();f.addScaledVector(v,-x).addScaledVector(S,-m).normalize()}return o.level}*near(e,t){let n=[...this.roots];for(;n.length;){let s=n.pop();if(!(!s.data||this.eye.distanceTo(s.center)-s.size*.75>t)){if(s.level===e){yield{key:`${s.face}/${s.level}/${s.x}/${s.y}`,center:s.center,size:s.size,face:s.face,level:s.level,x:s.x,y:s.y};continue}s.kids&&n.push(...s.kids)}}}};var Um=new lt;Um.setAttribute("position",new tt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));var Lb=new gs,On=class{material;mesh;constructor(e,t,n={}){this.material=new it({glslVersion:gt,vertexShader:Em,fragmentShader:`precision highp float;
in vec2 vUv;
out vec4 frag;
`+e,uniforms:t,defines:n,depthTest:!1,depthWrite:!1,blending:Ji}),this.mesh=new Ze(Um,this.material),this.mesh.frustumCulled=!1}get u(){return this.material.uniforms}render(e,t){e.setRenderTarget(t),e.render(this.mesh,Lb)}};var fd=(i,e,t=tn)=>new Vt(i,e,{type:t,format:Ut,minFilter:yt,magFilter:yt,depthBuffer:!1,generateMipmaps:!1}),Wc=class{transmit=fd(256,64);multi=fd(32,32);sky=fd(64,1);body=null;uniforms={uAir:{value:new Pe(0,6371,6471,1)},uAirCenter:{value:new M},uRay:{value:new M},uMie:{value:new M},uMieAbs:{value:new M},uMieG:{value:new M},uOzone:{value:new M},uAirH:{value:new Le(8,1.2)},uSunSize:{value:.00465},tTransmit:{value:this.transmit.texture},tMulti:{value:this.multi.texture},tSkyLight:{value:this.sky.texture}};passT=new On(Ni+`
    void main(){
      vec2 uv = (vUv * vec2(256., 64.) - .5) / vec2(255., 63.);
      float b = uAir.y, t = uAir.z, H = sqrt((t - b) * (t + b)), rho = H * uv.y, r = sqrt(rho * rho + b * b);
      float lo = t - r, hi = rho + H, d = lo + uv.x * (hi - lo);
      float mu = d <= 0. ? 1. : clamp((H * H - rho * rho - d * d) / (2. * r * d), -1., 1.);
      vec3 od = vec3(0.), a, m; const int N = 48;
      for (int i = 0; i < N; i++) { float s = d * (float(i) + .5) / float(N); od += airExtinct(max(0., sqrt(r * r + s * s + 2. * r * mu * s) - b), a, m); }
      frag = vec4(exp(-od * d / float(N)), 1.);
    }`,this.uniforms);passM=new On(Ni+`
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
    }`,{...this.uniforms,uAlbedo:{value:.3}});passS=new On(Ni+`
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
    }`,this.uniforms);use(e,t){let n=this.uniforms;if(n.uAir.value.x=t?1:0,!t||t===this.body)return;this.body=t;let s=t.air,r=t.radius/1e3,o=1e3;n.uAir.value.set(1,r,r+s.top/1e3,1),n.uRay.value.fromArray(s.rayleigh).multiplyScalar(o),n.uMie.value.fromArray(s.mie).multiplyScalar(o),n.uMieAbs.value.fromArray(s.mieAbsorb).multiplyScalar(o),n.uMieG.value.fromArray(s.mieG),n.uOzone.value.fromArray(s.ozone??[0,0,0]).multiplyScalar(o),n.uAirH.value.set(s.rayleighH/1e3,s.mieH/1e3),this.passM.u.uAlbedo.value=s.albedo,this.passT.render(e,this.transmit),this.passM.render(e,this.multi),this.passS.render(e,this.sky),e.setRenderTarget(null)}sunlight(e,t,n,s,r){let o=e.air,a=e.radius,l=a+o.top,c=a+Math.max(0,t),u=-Math.sqrt(Math.max(0,(c-a)*(c+a)))/c,d=Math.min(1,Math.max(0,(n-u+s)/(2*s)));if(d===0)return r.setRGB(0,0,0);if(c>l){let x=c*n,m=x*x-(c-l)*(c+l);if(n>0||m<0)return r.setRGB(1,1,1);n=(c*n+(-x-Math.sqrt(m)))/l,c=l-1}let p=-c*n+Math.sqrt(Math.max(0,c*c*(n*n-1)+l*l)),h=24,g=[0,0,0];for(let x=0;x<h;x++){let m=p*(x+.5)/h,f=Math.max(0,Math.sqrt(c*c+m*m+2*c*n*m)-a),v=Math.exp(-f/o.rayleighH),S=Math.exp(-f/o.mieH),b=o.ozone?Math.max(0,1-Math.abs(f-25e3)/15e3):0;for(let T=0;T<3;T++)g[T]+=o.rayleigh[T]*v+(o.mie[T]+o.mieAbsorb[T])*S+(o.ozone?o.ozone[T]*b:0)}return r.setRGB(d*Math.exp(-g[0]*p/h),d*Math.exp(-g[1]*p/h),d*Math.exp(-g[2]*p/h))}};var pd=7,Xc=class{mesh;u={uShell:{value:Array.from({length:pd},()=>new Pe)},uUp:{value:new M},uCold:{value:new M},uWarm:{value:new M},uHot:{value:new M},uLook:{value:new Pe},uSky:{value:new Pe},uT:{value:0},uFlash:{value:new Pe}};light=new M;last=new M;constructor(){this.mesh=new Ze(new Rt(1,32,16),new it({glslVersion:gt,uniforms:this.u,side:Gt,depthTest:!1,depthWrite:!1,defines:{SHELLS:pd},vertexShader:"out vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * viewMatrix * vec4(position * 100., 1.); }",fragmentShader:`precision highp float; in vec3 vD; out vec4 frag; ${Ht}
        uniform vec4 uShell[SHELLS]; // place in the noise, and strength
        uniform vec3 uUp, uCold, uWarm, uHot; uniform vec4 uLook; /* contrast, stretch along the vertical, glow from below, fine sparks */ uniform vec4 uSky, uFlash; uniform float uT;
        void main(){
          vec3 d = normalize(vD); float up = dot(d, uUp), sum = 0., k = 0., fine = 0.;
          for (int i = 0; i < SHELLS; i++) {
            if (uShell[i].w <= 0.) continue;
            vec3 p = uShell[i].xyz + d * 2.6; p -= uUp * dot(d, uUp) * 2.6 * uLook.y;
            vec3 b = vec3(vnoise(p * .9 + uT * .11), vnoise(p * .9 + 5.7 - uT * .09), vnoise(p * .9 + 11.3)) - .5;
            float n = vnoise(p * 1.7 + b * 2.2) * .55 + vnoise(p * 3.9 + b * 3.1 + uT * .2) * .3 + vnoise(p * 8.7 - b * 2.) * .15;
            sum += n * uShell[i].w; k += uShell[i].w; fine += pow(max(1. - abs(n - .5) * 9., 0.), 3.) * uShell[i].w;
          }
          float n = sum / max(k, .001); fine /= max(k, .001);
          float h = clamp(.5 + (n - .5) * uLook.x - up * uLook.z, 0., 1.4);
          vec3 c = mix(uCold, uWarm, smoothstep(.1, .55, h)); c = mix(c, uHot, smoothstep(.5, 1.1, h)); c += uHot * fine * uLook.w;
          // near the top some daylight still falls in from above
          c += uSky.rgb * (.35 + .65 * n) * smoothstep(-.9, 1., up) * uSky.w;
          c += vec3(.75, .8, 1.) * uFlash.w * smoothstep(.3, .75, n) * pow(max(dot(d, uFlash.xyz), 0.), 5.);
          frag = vec4(c, 1.); }`})),this.mesh.frustumCulled=!1,this.mesh.matrixAutoUpdate=this.mesh.matrixWorldAutoUpdate=!1,this.mesh.renderOrder=-100}update(e,t,n,s,r,o,a,l){let c=this.u,u=Math.min(1e12,t.distanceTo(this.last)/Math.max(l,.001));this.last.copy(t);let d=140;c.uShell.value.forEach((v,S)=>{let b=1-zo(.8,3.5,u*.05/d),T=_=>{let y=_/d;return y-512*Math.floor(y/512)};v.set(T(t.x),T(t.y),T(t.z),(S===pd-1?1:b)*(.6+S*.12)),qc.set(v.x-256,v.y-256,v.z-256).applyQuaternion(s),v.x=qc.x,v.y=qc.y,v.z=qc.z,d*=S===0?9:13}),c.uUp.value.copy(t).normalize().applyQuaternion(s),c.uT.value=a%5e3;let p=c.uLook.value,h=c.uCold.value,g=c.uWarm.value,x=c.uHot.value,m=c.uSky.value,f=v=>{let S=0;for(;S<v.length-2&&v[S+1][0]>n;)S++;let b=v[S],T=v[S+1],_=1-zo(T[0],b[0],n),y=(w,L)=>w.fromArray(b[L]).lerp(Db.fromArray(T[L]),_);y(h,1),y(g,2),y(x,3),p.fromArray(b[4]).lerp(Nb.fromArray(T[4]),_)};if(m.set(0,0,0,0),c.uFlash.value.w=0,e.kind==="star")f([[1,[.42,.07,.008],[1.15,.36,.05],[2.1,1.15,.4],[2.6,.45,.16,.12]],[.74,[.85,.24,.03],[1.5,.66,.16],[2.3,1.5,.7],[2.2,.35,.12,.15]],[.6,[1.25,.6,.18],[1.8,1.15,.5],[2.3,1.8,1.1],[1.5,-.2,.1,.25]],[.28,[1.5,1.05,.55],[1.95,1.6,1.1],[2.3,2.1,1.8],[1.4,0,.08,.35]],[.1,[.3,.46,1.05],[.75,1.05,1.7],[1.7,1.95,2.3],[2.1,0,.05,.8]],[0,[.22,.36,1.15],[.6,.95,1.8],[1.8,2.05,2.5],[2.4,0,0,1.1]]]);else{let v={jupiter:[[.3,.09,.02],[1,.42,.12],[1.5,1,.55]],saturn:[[.28,.13,.03],[.95,.56,.2],[1.45,1.15,.7]],uranus:[[.02,.16,.2],[.14,.62,.66],[.75,1.3,1.25]],neptune:[[.015,.06,.24],[.1,.32,.85],[.6,1,1.5]]},[S,b,T]=v[e.id]??v.jupiter,_=(C,U)=>C.map(B=>B*U);f([[1,_(S,.02),_(S,.05),_(S,.09),[2.2,.35,.05,0]],[.985,_(S,.1),_(S,.25),_(b,.22),[2.6,.4,.22,0]],[.9,_(S,.6),_(b,.45),_(b,1),[2.6,.3,.22,.08]],[.7,S,b,T,[2.3,.1,.16,.25]],[.25,b,T,_(T,1.35),[1.9,0,.1,.5]],[0,_(T,.8),_(T,1.1),_(T,1.6),[2.2,0,0,.9]]]);let y=(1-n)*e.radius,w=Math.exp(-y/26e4),L=Ub(e.color);m.set(L.x*r.x,L.y*r.y,L.z*r.z,w);let P=Math.floor(o/3.7),F=C=>{let U=Math.sin((P+C)*91.7)*43758.5453;return U-Math.floor(U)},D=o/3.7-P;F(0)>.45&&n>.93&&c.uFlash.value.set(F(1)-.5,F(2)-.8,F(3)-.5,0).normalize().setW(1.6*zo(0,.06,D)*Math.exp(-D*9)*zo(.93,.97,n)*(1-w))}this.light.copy(g).lerp(x,.25),this.light.x+=m.x*m.w*.5,this.light.y+=m.y*m.w*.5,this.light.z+=m.z*m.w*.5}},qc=new M,Db=new M,Nb=new Pe,Ub=i=>new M(((i>>16)/255)**2.2,((i>>8&255)/255)**2.2,((i&255)/255)**2.2);var Fb=new Rt(1,192,96),Gr=745e5,$c=14022e4,Yc=class{mesh;u;body;constructor(e,t,n){this.body=e,this.u={tMap:{value:t},tRing:{value:n},uRot:{value:new Ue},uSun:{value:new M},uSunE:{value:new M},uTime:{value:0},uBlock:{value:[0,0,0,0].map(()=>new Pe)},uSunAng:{value:.001},uCenter:{value:new M},uClose:{value:0}};let s={};t&&(s.MAP="1"),n&&(s.RING="1"),e.id==="neptune"&&(s.NEPTUNE="1"),this.mesh=new Ze(Fb,new it({glslVersion:gt,uniforms:this.u,defines:s,vertexShader:`${Un} out vec3 vP, vW; void main(){ vP = position; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; ${Fn} }`,fragmentShader:`precision highp float; ${wn}
        in vec3 vP, vW; out vec4 frag; uniform sampler2D tMap, tRing; uniform mat3 uRot; uniform vec3 uSun, uSunE, uCenter; uniform float uTime, uClose; ${Ht} ${Oc}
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
        void main(){ ${kn}
          vec3 p = normalize(vP); vec3 N = normalize(uRot * normalize(vP / vec3(1., ${((e.squash??1)**2).toFixed(5)}, 1.))), V = normalize(-vW);
          float nl = dot(N, uSun), nv = max(dot(N, V), 0.);
          float lit = max(nl, 0.) * smoothstep(-.02, .1, nl) + .0;
          float s = sunSeen(vW * .001, uSun);
          #ifdef RING
            // the rings throw thin curved shadows on the clouds
            vec3 pole = uRot * vec3(0., 1., 0.), rel = vW - uCenter; float dn = dot(uSun, pole), t = -dot(rel, pole) / dn;
            if (t > 0.) { float r = length(rel + uSun * t); if (r > ${Gr.toFixed(1)} && r < ${$c.toFixed(1)}) s *= 1. - .92 * texture(tRing, vec2((r - ${Gr.toFixed(1)}) / ${($c-Gr).toFixed(1)}, .5)).a; }
          #endif
          vec3 c = tops(p) / PI_ * uSunE * lit * s * pow(max(nv, .02), .3) * .92;
          #ifdef RING
            c += tops(p) / PI_ * uSunE * .012 * (1. - smoothstep(-.1, .3, nl)); // ringshine on the night side
          #endif
          frag = vec4(c, 1.); }`})),this.mesh.frustumCulled=!1,this.mesh.matrixAutoUpdate=!1,this.mesh.matrixWorldAutoUpdate=!1}update(e,t,n){let s=this.body.radius;this.mesh.matrixWorld.compose(e,t,new M(s,s*(this.body.squash??1),s)),this.u.uRot.value.setFromMatrix4(Fm.makeRotationFromQuaternion(t)),this.u.uCenter.value.copy(e),this.u.uTime.value=n%1e8,this.u.uClose.value=Math.max(0,Math.min(1,1.6-(e.length()-s)/(s*.6)))}},Fm=new Me,Zc=class{mesh;u;constructor(e,t){this.u={tRing:{value:e},uSun:{value:new M},uSunE:{value:new M},uCenter:{value:new M},uPole:{value:new M}},this.mesh=new Ze(new bo(Gr,$c,256,8),new it({glslVersion:gt,uniforms:this.u,side:Lt,transparent:!0,depthWrite:!1,blending:Ri,vertexShader:`${Un} out vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; ${Fn} }`,fragmentShader:`precision highp float; ${wn} in vec3 vW; out vec4 frag; uniform sampler2D tRing; uniform vec3 uSun, uSunE, uCenter, uPole; ${Ht}
        void main(){ ${kn}
          vec3 rel = vW - uCenter; float r = length(rel), x = (r - ${Gr.toFixed(1)}) / ${($c-Gr).toFixed(1)}; if (x < 0. || x > 1.) discard;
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
          frag = vec4(col / max(alpha, .02), alpha); }`})),this.mesh.frustumCulled=!1,this.mesh.matrixAutoUpdate=!1,this.mesh.matrixWorldAutoUpdate=!1,this.mesh.renderOrder=10}update(e,t){this.mesh.matrixWorld.makeRotationFromQuaternion(t).multiply(Fm.makeRotationX(-Math.PI/2)).setPosition(e),this.u.uCenter.value.copy(e),this.u.uPole.value.set(0,1,0).applyQuaternion(t)}};var Ko=(i,e,t={})=>new Vt(i,e,{type:tn,format:Ut,minFilter:yt,magFilter:yt,depthBuffer:!1,generateMipmaps:!1,...t}),kb=`
uniform sampler2D tColor, tDepth, tClouds, tPuff;
uniform vec3 uRight, uUp, uFwd, uSun, uSunE;
uniform vec4 uPole;     // planet's north, and how much it is squashed
uniform mat3 uToBody;
uniform float uSeed, uCloudH, uCloudTurn, uOvercast, uTimeS;
uniform vec4 uFog;       // colour and strength of the cloud the camera is inside
${$o}
${Ni}
${Ht}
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
}`,Ob=`
uniform sampler2D tColor, tBloom, tExpose;
uniform vec4 uFlare;     // Sun on screen (xy), strength, how star-like it looks
uniform vec3 uFlareC;
uniform vec3 uFx;        // aspect, bloom, time seed
uniform vec4 uHeat;      // re-entry glow colour and amount
uniform float uDim, uBlur; // uBlur: how far out of focus a telescope is, in picture heights
vec3 tone(vec3 x){
  // film curve applied per colour, then bright areas drift towards white; keeps blue skies blue
  x *= .82; vec3 y = clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.);
  float l = dot(y, vec3(.2126, .7152, .0722)); return mix(y, vec3(l), .12 * smoothstep(.6, 1., l));
}
float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233)) + uFx.z) * 43758.5453); }
void main(){
  vec4 ex = texture(tExpose, vec2(.5));
  vec3 c = texture(tColor, vUv).rgb;
  if (uBlur > .0004) { float k = 1.; for (int i = 0; i < 40; i++) { float a = float(i) * 2.399963, r = sqrt((float(i) + .5) / 40.) * uBlur; c += min(texture(tColor, vUv + vec2(cos(a) / uFx.x, sin(a)) * r).rgb, vec3(12.)); k += 1.; } c /= k; }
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
}`,Kc=class{scene;lit;mips=[];ups=[];meter=Ko(64,64,{generateMipmaps:!0,minFilter:Kn});expose=[0,1].map(()=>new Vt(1,1,{type:en,format:Ut,minFilter:bt,magFilter:bt,depthBuffer:!1}));flip=0;air;down;up;lum;adapt;final;w=0;h=0;samples=-1;view;constructor(e,t,n){this.view={uRight:{value:new M},uUp:{value:new M},uFwd:{value:new M},uNear:{value:.1},uFar:{value:1e13},uLogDepth:{value:0},tDepth:{value:null}},this.air=new On(kb,{...e,...this.view,tColor:{value:null},tClouds:{value:t},uSun:{value:new M},uSunE:{value:new M},uPole:{value:new Pe(0,1,0,0)},uToBody:{value:new Ue},uSeed:{value:0},uCloudH:{value:5.5},uCloudTurn:{value:0},uOvercast:{value:1},uTimeS:{value:0},uFog:{value:new Pe}},{STEPS:n}),this.down=new On(`uniform sampler2D tSrc; uniform vec2 uPx; uniform float uFirst;
      vec3 s(vec2 o){ vec3 c = texture(tSrc, vUv + o * uPx).rgb; return uFirst > .5 ? min(c, vec3(180.)) : c; }
      void main(){ vec3 a = s(vec2(0.)), b = s(vec2(-1,-1)) + s(vec2(1,-1)) + s(vec2(-1,1)) + s(vec2(1,1)), c = s(vec2(-2,0)) + s(vec2(2,0)) + s(vec2(0,-2)) + s(vec2(0,2)), d = s(vec2(-2,-2)) + s(vec2(2,-2)) + s(vec2(-2,2)) + s(vec2(2,2)); frag = vec4(a * .125 + b * .125 + c * .0625 + d * .03125, 1.); }`,{tSrc:{value:null},uPx:{value:new Le},uFirst:{value:0}}),this.up=new On(`uniform sampler2D tSrc, tBase; uniform vec2 uPx; uniform float uK;
      vec3 s(vec2 o){ return texture(tSrc, vUv + o * uPx).rgb; }
      void main(){ vec3 c = s(vec2(0.)) * 4. + (s(vec2(-1,0)) + s(vec2(1,0)) + s(vec2(0,-1)) + s(vec2(0,1))) * 2. + s(vec2(-1,-1)) + s(vec2(1,-1)) + s(vec2(-1,1)) + s(vec2(1,1)); frag = vec4(mix(texture(tBase, vUv).rgb, c / 16., uK), 1.); }`,{tSrc:{value:null},tBase:{value:null},uPx:{value:new Le},uK:{value:.62}}),this.lum=new On("uniform sampler2D tSrc; void main(){ vec2 q = vUv - .5; vec3 c = min(texture(tSrc, vUv).rgb, vec3(3.)); float l = dot(c, vec3(.2126, .7152, .0722)), w = exp(-dot(q, q) * 3.5); frag = vec4(l * l * w, w, 0., 1.); }",{tSrc:{value:null}}),this.adapt=new On(`uniform sampler2D tSrc, tOld, tDepth; uniform vec4 uSunAt; uniform vec3 uK; uniform vec2 uLim; uniform float uSunFar; ${$o}
      void main(){ vec2 m = textureLod(tSrc, vec2(.5), 6.).rg; float l = sqrt(m.x / max(m.y, 1e-4)); float want = clamp(uK.x / (l + 1e-4), uLim.x, uLim.y); vec2 old = texture(tOld, vec2(.5)).rg;
        float rate = want < old.r ? uK.z * 2.2 : uK.z; float e = old.r <= 0. || uK.y > .5 ? want : exp(mix(log(old.r), log(want), 1. - exp(-rate)));
        float s = 0.; if (uSunAt.w > 0.) for (int i = 0; i < 24; i++) { float a = float(i) * 2.399963, r = sqrt((float(i) + .5) / 24.) * .92; vec2 p = uSunAt.xy + vec2(cos(a), sin(a)) * r * uSunAt.zw; if (p.x < 0. || p.x > 1. || p.y < 0. || p.y > 1.) { p = clamp(p, .001, .999); } s += viewDepth(texture(tDepth, p).r) > uSunFar ? 1. : 0.; }
        s /= 24.; frag = vec4(e, uK.y > .5 ? s : mix(old.g, s, .5), l, 1.); }`,{tSrc:{value:null},tOld:{value:null},...this.view,uSunAt:{value:new Pe},uK:{value:new M(.2,1,.05)},uLim:{value:new Le(.4,5)},uSunFar:{value:1}}),this.final=new On(Ob,{tColor:{value:null},tBloom:{value:null},tExpose:{value:null},uFlare:{value:new Pe},uFlareC:{value:new M(1,1,1)},uFx:{value:new M(1,.06,0)},uHeat:{value:new Pe(1,.35,.1,0)},uDim:{value:1},uBlur:{value:0}})}resize(e,t,n,s){if(t===this.w&&n===this.h&&s===this.samples)return;this.w=t,this.h=n,this.samples=s,this.scene?.dispose(),this.scene?.depthTexture?.dispose(),this.lit?.dispose();for(let o of[...this.mips,...this.ups])o.dispose();let r=new Pn(t,n,en);this.scene=Ko(t,n,{depthBuffer:!0,depthTexture:r,samples:s}),this.lit=Ko(t,n),this.mips=[],this.ups=[];for(let o=0,a=t>>1,l=n>>1;o<7&&Math.min(a,l)>=6;o++,a>>=1,l>>=1)this.mips.push(Ko(a,l)),this.ups.push(Ko(a,l));this.view.tDepth.value=r}finish(e,t,n,s){this.air.u.tColor.value=this.scene.texture,this.air.u.uSeed.value=Math.random(),this.air.render(e,this.lit),s();let r=this.lit.texture;this.mips.forEach((l,c)=>{this.down.u.tSrc.value=r,this.down.u.uFirst.value=c===0?1:0,this.down.u.uPx.value.set(1/(l.width*2),1/(l.height*2)),this.down.render(e,l),r=l.texture});for(let l=this.mips.length-2;l>=0;l--)this.up.u.tSrc.value=r,this.up.u.tBase.value=this.mips[l].texture,this.up.u.uPx.value.set(1/this.mips[l+1].width,1/this.mips[l+1].height),this.up.render(e,this.ups[l]),r=this.ups[l].texture;this.lum.u.tSrc.value=this.mips[Math.min(1,this.mips.length-1)].texture,this.lum.render(e,this.meter);let o=this.expose[this.flip],a=this.expose[this.flip^=1];this.adapt.u.tSrc.value=this.meter.texture,this.adapt.u.tOld.value=o.texture,this.adapt.u.uK.value.set(.18,n?1:0,t*1.6),this.adapt.render(e,a),this.final.u.tColor.value=this.lit.texture,this.final.u.tBloom.value=r,this.final.u.tExpose.value=a.texture,this.final.render(e,null)}get exposure(){return this.adapt.u}};var Jc=class{scene=new Xi;sizes=[70,900,16e3];cams=this.sizes.map(()=>new gs);targets;size;frame=0;uniforms;enabled=!0;constructor(e,t){this.size=t,this.scene.matrixWorldAutoUpdate=!1;let n=e.capabilities.reversedDepthBuffer;this.targets=this.sizes.map(()=>{let s=new Pn(t,t,Ln);return s.compareFunction=n?No:Do,s.minFilter=s.magFilter=yt,new Vt(t,t,{depthTexture:s,generateMipmaps:!1})});for(let s of this.targets)e.setRenderTarget(s),e.clear(!0,!0,!1);e.setRenderTarget(null),this.uniforms={tShadow0:{value:this.targets[0].depthTexture},tShadow1:{value:this.targets[1].depthTexture},tShadow2:{value:this.targets[2].depthTexture},uShadowM:{value:this.sizes.map(()=>new Me)},uShadowInfo:{value:new Pe(0,n?1:0,1/t,0)},uShadowSize:{value:new M(...this.sizes)}}}q=new Oe;m=new Me;a=new M;x=new M;y=new M;render(e,t,n,s,r,o,a=!1){let l=this.uniforms;if(l.uShadowInfo.value.x=t&&this.enabled&&!a?1:0,!t||!this.enabled)return;this.frame++;let c=Math.abs(n.y)>.9?this.x.set(1,0,0):this.x.set(0,1,0);this.m.lookAt(n,this.a.set(0,0,0),c),this.q.setFromRotationMatrix(this.m),this.x.set(1,0,0).applyQuaternion(this.q),this.y.set(0,1,0).applyQuaternion(this.q),this.a.copy(s).applyQuaternion(r);let u=l.uShadowInfo.value.y>.5;for(let d=0;d<(a?1:3);d++){if(d===2&&this.frame%4!==1&&this.frame>8){this.shift(d);continue}let p=this.sizes[d],h=p/2,g=this.cams[d],x=p/this.size,m=d===0?o:null,f=m?m.dot(this.x):0,v=m?m.dot(this.y):0,S=this.a.dot(this.x)+f,b=this.a.dot(this.y)+v,T=f-(S-Math.round(S/x)*x),_=v-(b-Math.round(b/x)*x),y=Math.max(p*1.5,9e3);g.left=-h,g.right=h,g.top=h,g.bottom=-h,g.near=0,g.far=y*2,g.position.copy(this.x).multiplyScalar(T).addScaledVector(this.y,_).addScaledVector(n,y),g.quaternion.copy(this.q),g.updateMatrixWorld(!0),g.updateProjectionMatrix(),e.setRenderTarget(this.targets[d]),e.clear(!0,!0,!1),e.render(this.scene,g);let w=l.uShadowM.value[d];w.set(.5,0,0,.5,0,.5,0,.5,0,0,u?1:.5,u?0:.5,0,0,0,1).multiply(g.projectionMatrix).multiply(g.matrixWorldInverse),this.last[d].copy(this.a),this.base[d].copy(w)}e.setRenderTarget(null)}last=this.sizes.map(()=>new M);base=this.sizes.map(()=>new Me);shift(e){let t=this.a.clone().sub(this.last[e]);this.uniforms.uShadowM.value[e].copy(this.base[e]).multiply(this.m.makeTranslation(t.x,t.y,t.z))}};var km=`
uniform vec3 uBeta; // velocity as a share of light speed
vec3 aberrate(vec3 n, out float doppler){
  float b = length(uBeta);
  if (b < 1e-4) { doppler = 1.; return n; }
  vec3 d = uBeta / b; float c = dot(n, d), g = 1. / sqrt(1. - b * b);
  doppler = g * (1. + b * c);
  return normalize((n + d * ((g - 1.) * c + g * b)) / doppler);
}
`;function Bb(i,e){let t=4600*(1/(.92*i+1.7)+1/(.92*i+.62))/100,n=t<=66?255:329.7*Math.pow(t-60,-.1332),s=t<=66?99.47*Math.log(t)-161.12:288.12*Math.pow(t-60,-.0755),r=t>=66?255:t<=19?0:138.52*Math.log(t-10)-305.04,o=a=>Math.pow(Math.max(0,Math.min(255,a))/255,2.2);return e.setRGB(o(n),o(s),o(r))}var Qc=class{group=new Nt;shared={uBeta:{value:new M},uPixel:{value:1},uGain:{value:1}};dots;dotPos=new Float32Array(K.length*3);dotLum=new Float32Array(K.length*4);lines=null;milky;names=[];constellations=[];constructor(){this.group.matrixAutoUpdate=!1;let e=new lt;e.setAttribute("position",new tt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let t=ss(!0);is(t,`${Tn}sky/milkyway.webp`).catch(()=>{});let n=ci(1,0,0),s=ci(0,1,0),r=ci(0,0,1);this.milky=new it({glslVersion:gt,depthTest:!1,depthWrite:!1,uniforms:{...this.shared,tSky:{value:t},uInv:{value:new Me},uToEq:{value:new Ue().set(n.x,n.y,n.z,s.x,s.y,s.z,r.x,r.y,r.z)},uTan:{value:new M}},vertexShader:"uniform mat4 uInv; uniform vec3 uTan; out vec3 vDir; void main(){ vDir = mat3(uInv) * vec3(position.xy * uTan.xy, -1.); gl_Position = vec4(position.xy, .5, 1.); }",fragmentShader:`precision highp float; in vec3 vDir; out vec4 frag; uniform sampler2D tSky; uniform mat3 uToEq; uniform float uGain; ${km}
        void main(){ float dop; vec3 n = normalize(vDir);
          // undo the squeeze to find which part of the sky is seen here
          float b = length(uBeta); if (b > 1e-4) { vec3 d = uBeta / b; float c = dot(n, d), g = 1. / sqrt(1. - b * b), k = g * (1. - b * c); n = normalize((n + d * ((g - 1.) * c - g * b)) / k); dop = 1. / k; } else dop = 1.;
          vec3 e = uToEq * n; vec2 uv = vec2(.5 - atan(e.y, e.x) / 6.2831853, .5 - asin(clamp(e.z, -1., 1.)) / 3.14159265);
          vec2 dx = dFdx(uv), dy = dFdy(uv); dx.x -= round(dx.x); dy.x -= round(dy.x);
          vec3 c = textureGrad(tSky, uv, dx, dy).rgb;
          frag = vec4(max(c - .0035, 0.) * vec3(.92, .96, 1.08) * .05 * uGain * min(dop * dop * dop, 12.), 1.); }`});let o=new Ze(e,this.milky);o.renderOrder=-100,this.dots=new lt,this.dots.setAttribute("position",new tt(this.dotPos,3)),this.dots.setAttribute("light",new tt(this.dotLum,4)),this.add(o),this.add(new Er(this.dots,this.pointMaterial()),-98),this.load()}add(e,t=-100){e.frustumCulled=!1,e.matrixAutoUpdate=!1,e.renderOrder=t,this.group.add(e)}pointMaterial(){return new it({glslVersion:gt,depthTest:!1,depthWrite:!1,blending:jt,uniforms:this.shared,vertexShader:`in vec4 light; uniform float uPixel, uGain; out vec3 vC; ${km}
        void main(){ float dop; vec3 n = aberrate(normalize(position), dop); vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * n, 1.); p.z = p.w * .5; gl_Position = p;
          float f = light.w * uGain * min(dop * dop * dop, 20.); float s = clamp(1.7 + 1.5 * log2(1. + f * 2.2), 1.7, 9.); gl_PointSize = s * uPixel * 1.5;
          vec3 c = light.rgb; float sh = clamp((dop - 1.) * .55, -.8, .8); c = c * vec3(1. - sh, 1., 1. + sh);
          vC = c * f / (s * s) * 7.; }`,fragmentShader:"precision highp float; in vec3 vC; out vec4 frag; void main(){ vec2 q = gl_PointCoord * 2. - 1.; float r = dot(q, q); if (r > 1.) discard; frag = vec4(vC * exp(-r * 4.5) * (1. - r), 1.); }"})}async load(){let e=new Int16Array(await(await fetch(`${Tn}sky/stars.bin`)).arrayBuffer()),t=e.length/4,n=new Float32Array(t*3),s=new Float32Array(t*4),r=new M,o=new We,a=[];for(let h=0;h<t;h++){ci(e[h*4]/32767,e[h*4+1]/32767,e[h*4+2]/32767,r).normalize(),r.toArray(n,h*3),h<400&&a.push(r.clone());let g=e[h*4+3]&65535,x=(g>>8)/20-2,m=(g&255)/80-.5;Bb(m,o);let f=1/(.3*o.r+.5*o.g+.2*o.b);s[h*4]=o.r*f,s[h*4+1]=o.g*f,s[h*4+2]=o.b*f,s[h*4+3]=1.35*Math.pow(10,-.4*x*.86)}let l=new lt;l.setAttribute("position",new tt(n,3)),l.setAttribute("light",new tt(s,4)),this.add(new Er(l,this.pointMaterial()),-99);let c=await(await fetch(`${Tn}sky/sky.json`)).json();this.names=c.names.filter(([h])=>a[h]).map(([h,g])=>({name:g,dir:a[h]}));let u=(h,g)=>ci(Math.cos(g*Ne)*Math.cos(h*Ne),Math.cos(g*Ne)*Math.sin(h*Ne),Math.sin(g*Ne));this.constellations=c.cons.map(([h,g,x])=>({name:h,dir:u(g,x)}));let d=[];for(let h of c.lines)for(let g of h)for(let x=0;x+3<g.length;x+=2)d.push(...u(g[x],g[x+1]).toArray(),...u(g[x+2],g[x+3]).toArray());let p=new lt;p.setAttribute("position",new tt(new Float32Array(d.map(h=>h*1e6)),3)),this.lines=new Ws(p,new Ar({color:1384491,blending:jt,depthTest:!1,depthWrite:!1,toneMapped:!1})),this.lines.visible=this.wantLines,this.add(this.lines,-97)}only(e){this.group.children.forEach((t,n)=>{n!==1&&(t.visible=!e&&(t!==this.lines||this.wantLines))})}wantLines=!1;showLines(e){this.wantLines=e,this.lines&&(this.lines.visible=e)}get linesShown(){return this.wantLines}setView(e,t,n){this.milky.uniforms.uInv.value.copy(e),this.milky.uniforms.uTan.value.set(t,n,0)}setDot(e,t,n,s){t.toArray(this.dotPos,e*3),this.dotLum[e*4]=n.r,this.dotLum[e*4+1]=n.g,this.dotLum[e*4+2]=n.b,this.dotLum[e*4+3]=s}flushDots(){this.dots.attributes.position.needsUpdate=!0,this.dots.attributes.light.needsUpdate=!0}};var Jo=40,Qo=9e3,zb=210,Om=`
uniform float uStorm, uR, uLocal; uniform vec3 uC; uniform mat3 uToBody;
in float aEvent; in vec4 aSpot; // place and size; size 0 means: pick a new random place every time
float h1(float n){ return fract(sin(mod(n, 6283.) * 12.9898) * 43758.5453); }
float T, S, Q; vec3 Dir, T1, T2; // age 0 to 1, size, dice, place, and two directions along the surface
void storm(){
  float period = mix(24., 58., h1(aEvent + .31)) * (aSpot.w > 0. ? .5 : 1.), ph = uStorm / period + h1(aEvent + .73);
  T = fract(ph); Q = aEvent * 1.7 + mod(floor(ph), 512.) * 3.17;
  float z = h1(Q + 1.) * 2. - 1., a = h1(Q + 2.) * 6.2831853, r = sqrt(max(0., 1. - z * z));
  Dir = aSpot.w > 0. ? aSpot.xyz : vec3(r * cos(a), z, r * sin(a));
  S = aSpot.w > 0. ? aSpot.w * uLocal : .035 + .2 * pow(h1(Q + 3.), 2.6);
  vec3 e = normalize(cross(Dir, abs(Dir.y) < .9 ? vec3(0., 1., 0.) : vec3(1., 0., 0.))), n = cross(Dir, e); float b = h1(Q + 4.) * 6.2831853;
  T1 = e * cos(b) + n * sin(b); T2 = cross(Dir, T1);
}
vec3 place(vec3 q){ return uC + (q * uToBody) * uR; } // body axes to world axes, from the camera
`,jc=class{group=new Nt;threads=[];flash;spots;localEvent;localSpot;per;thin={value:.001};local={value:1};at=new M(9,9,9);constructor(e,t){let n=this.spots=new Float32Array(Qo*3);for(let v=0;v<Qo;v++){let S=1-2*(v+.5)/Qo,b=Math.sqrt(1-S*S),T=v*2.399963;n.set([Math.cos(T)*b,S,Math.sin(T)*b],v*3)}let s=new it({glslVersion:gt,uniforms:{...e,uThin:this.thin,uLocal:this.local},side:Lt,transparent:!0,depthWrite:!1,blending:jt,vertexShader:`${Un} ${Om}
        in float aThread, aKind; uniform float uThin; out vec2 vQ; out float vA, vHeat, vSeed, vBody;
        float show, age;
        vec3 path(float u){
          float r1 = h1(aThread * 91.7 + Q), r2 = h1(aThread * 57.3 + Q + 5.), r3 = h1(aThread * 23.9 + Q + 9.);
          if (aKind < .5) { // an arc: plasma leaves one foot, climbs over the top along the magnetic field, and rains down on the other
            age = clamp(T * 1.22 - .2 * r3, 0., 1.);
            float an = 3.14159265 * u, s = sin(an), W = S * mix(.45, .95, h1(Q + 5.)), up = smoothstep(0., .32, age) * (1. - .3 * smoothstep(.6, 1., age));
            float y = pow(max(s, 0.), .82) * S * mix(.72, 1.25, r1) * up, spread = S * .42 * (.12 + s);
            float x = -cos(an) * W * (.82 + .36 * r2) + (r2 - .5) * spread, z = (h1(Q + 6.) - .5) * 1.1 * y + (r1 - .5) * spread + sin(u * 9.4 + uStorm * 1.1 + aThread * 41.) * S * .035 * s;
            y += sin(u * 13. - uStorm * .8 + aThread * 17.) * S * .02 * s;
            float head = age * 2.45; show = smoothstep(head, head - .14, u) * smoothstep(head - 1.62, head - 1.15, u);
            return normalize(Dir + T1 * x + T2 * z) * (1. + y);
          }
          // an explosion: threads thrown out in every direction, slowed by gravity until they fall back
          float H = S * mix(.25, 1.35, r1 * r1), life = .3 + .62 * sqrt(H / (S * 1.35)); age = T / life;
          float s = age - .24 * (1. - u), a = r2 * 6.2831853, far = 4. * H * mix(.05, .8, r3);
          show = step(0., s) * step(s, 1.) * u * u * step(.0001, T);
          s = clamp(s, 0., 1.); vec3 out_ = T1 * cos(a) + T2 * sin(a);
          return normalize(Dir + out_ * far * s) * (1. + 4. * H * s * (1. - s));
        }
        void main(){
          storm();
          float u = position.x; vec3 p0 = place(path(max(u - .012, 0.))), p1 = place(path(min(u + .012, 1.))), p = place(path(u));
          float r = h1(aThread * 7.7 + Q + 2.), body = aKind < .5 && aThread < 3.5 ? 1. : 0.; // the first threads of an arc are thick and dim: the cloud the bright ones run through
          float wide = S * uR * (body > .5 ? (.09 + .07 * r) * (.55 + .45 * sin(3.14159 * u)) : aKind < .5 ? .022 + .036 * r : (.02 + .04 * r) * (.3 + u)), far = length(p), w = max(wide, far * uThin);
          vec3 side = cross(p1 - p0, p); side /= max(length(side), 1e-6);
          p += side * position.y * w;
          vQ = vec2(u, position.y); vSeed = aThread * 13. + Q; vA = show * min(1., wide / w) * (body > .5 ? .62 : aKind < .5 ? .8 : 1.2); vBody = body;
          vHeat = body > .5 ? .22 : aKind < .5 ? .25 + .55 * h1(Q + 8.) * r : 1.1 - .85 * clamp(age, 0., 1.);
          if (vA <= 0.001) { gl_Position = vec4(0., 0., -9., 1.); return; }
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); ${Fn}
        }`,fragmentShader:`precision highp float; ${wn} in vec2 vQ; in float vA, vHeat, vSeed, vBody; out vec4 frag; uniform float uStorm; ${Ht}
        void main(){ ${kn}
          float n = vnoise(vec3(vQ.x * 17. - uStorm * 1.5, vSeed, vQ.y * 1.3)) * .65 + vnoise(vec3(vQ.x * 53. - uStorm * 3.1, vSeed + 9., vQ.y * 2.6)) * .35;
          if (vBody > .5) n = n * .45 + fbm(vec3(vQ.x * 9. - uStorm * .9, vSeed, vQ.y * 2.2)) * .75;
          float soft = max(exp(-vQ.y * vQ.y * 3.4) - .034, 0.), heat = clamp(vHeat * (.35 + n) + soft * .22 - .12, 0., 1.);
          vec3 c = mix(vec3(1., .13, .015), vec3(1., .62, .2), smoothstep(.15, .75, heat)); c = mix(c, vec3(1., .93, .75), smoothstep(.72, 1., heat));
          frag = vec4(c * soft * vA * (.25 + 1.5 * n * n + heat * .9) * 1.15, 1.); }`}),r=Math.round(170*t),o=Math.round(70*t),a=16,l=26,c=[],u=[],d=[];for(let v=0;v<r;v++)for(let S=0;S<a;S++)c.push(v+1),u.push(S+1),d.push(0);for(let v=0;v<o;v++)for(let S=0;S<l;S++)c.push(r+v+1),u.push(S+1),d.push(1);this.threads.push(this.own(new Ze(this.ribbons(c,u,d),s))),this.per=10;let p=Math.round(zb*Math.min(1,t)),h=[],g=[],x=[];for(let v=0;v<p;v++)for(let S=0;S<this.per;S++)h.push(0),g.push(S+1),x.push(v%4===0?1:0);let m=this.ribbons(h,g,x);this.localEvent=m.getAttribute("aEvent"),this.localSpot=m.getAttribute("aSpot"),this.localEvent.setUsage(_c),this.localSpot.setUsage(_c),this.threads.push(this.own(new Ze(m,s)));let f=new Rr;f.setAttribute("position",new tt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),f.setIndex([0,1,2,0,2,3]),f.setAttribute("aEvent",new $n(new Float32Array(Array.from({length:o},(v,S)=>r+S+1)),1)),f.setAttribute("aSpot",new $n(new Float32Array(o*4),4)),f.instanceCount=o,this.flash=this.own(new Ze(f,new it({glslVersion:gt,uniforms:{...e,uLocal:this.local},transparent:!0,depthWrite:!1,blending:jt,side:Lt,vertexShader:`${Un} ${Om} uniform vec3 uRight, uUp; out vec2 vQ; out float vK, vT;
        void main(){ storm(); vec3 p = place(Dir * (1. + S * .12)); vQ = position.xy; vT = T; vK = smoothstep(0., .012, T) * exp(-T * 13.) * smoothstep(-.05, .22, dot(Dir * uToBody, normalize(-p)));
          float size = S * uR * (.55 + 2.2 * T); p += (uRight * position.x + uUp * position.y) * size - normalize(p) * min(size, .5 * length(p)); /* in front of the surface it sits on */ gl_Position = vK < .004 ? vec4(0., 0., -9., 1.) : projectionMatrix * viewMatrix * vec4(p, 1.); ${Fn} }`,fragmentShader:`precision highp float; ${wn} in vec2 vQ; in float vK, vT; out vec4 frag; ${Ht}
        void main(){ ${kn} float r = length(vQ); if (r > 1.) discard; float n = vnoise(vec3(vQ / max(r, .01) * 4., vT * 20.)); float g = pow(1. - r, 2.2) * (.7 + .6 * n) + exp(-r * r * 60.) * 2.;
          frag = vec4(mix(vec3(1., .45, .12), vec3(1., .95, .85), clamp(g, 0., 1.)) * g * vK * 5.5, 1.); }`}))),this.flash.renderOrder=7}ribbons(e,t,n){let s=new Rr,r=new Float32Array((Jo+1)*6),o=[];for(let l=0;l<=Jo;l++)r.set([l/Jo,-1,0,l/Jo,1,0],l*6),l<Jo&&o.push(l*2,l*2+1,l*2+2,l*2+1,l*2+3,l*2+2);s.setAttribute("position",new tt(r,3)),s.setIndex(o);let a=(l,c,u)=>s.setAttribute(l,new $n(c,u));return a("aEvent",new Float32Array(e),1),a("aThread",new Float32Array(t),1),a("aKind",new Float32Array(n),1),a("aSpot",new Float32Array(e.length*4),4),s.instanceCount=e.length,s}own(e){return e.frustumCulled=!1,e.matrixAutoUpdate=!1,e.matrixWorldAutoUpdate=!1,e.renderOrder=6,this.group.add(e),e}update(e,t,n,s,r){let o=e.length()/t-1,a=s&&o<.5;if(this.threads[0].visible=this.flash.visible=s,this.threads[1].visible=a,this.thin.value=r*.75,!a)return;this.local.value=Math.min(1,Math.max(.001,(.5-o)/.3));let l=Vb.copy(e).negate().applyQuaternion(Gb.copy(n).invert()).normalize();if(l.distanceTo(this.at)<.012)return;this.at.copy(l);let c=this.spots,u=this.localEvent.count/this.per,d=[],p=Math.cos(Math.min(1.2,2.2*Math.sqrt(u*1.25/Qo)));for(let g=0;g<Qo;g++){let x=c[g*3]*l.x+c[g*3+1]*l.y+c[g*3+2]*l.z;x>p&&d.push({i:g,d:x})}d.sort((g,x)=>x.d-g.d);let h=[[],[]];for(let g of d)h[g.i%4===0?1:0].push(g.i);for(let g=0;g<u;g++){let x=h[g%4===0?1:0].shift()??-1;for(let m=0;m<this.per;m++){let f=g*this.per+m;this.localEvent.setX(f,1e3+x),x<0?this.localSpot.setXYZW(f,0,0,-1,1e-7):this.localSpot.setXYZW(f,c[x*3],c[x*3+1],c[x*3+2],.01+.034*(x*.618034%1)**2)}}this.localEvent.needsUpdate=this.localSpot.needsUpdate=!0}},Vb=new M,Gb=new Oe;var zm=260,Bm=`
uniform vec3 uC; uniform float uR; uniform mat3 uToBody;
// nearest approach of the line of sight to the centre, in solar radii, measured from the centre
vec3 closest(vec3 d){ return -(uC - d * dot(d, uC)) / uR; }
`,eu=class{group=new Nt;storms;u;disc;corona;halo;constructor(e,t){this.u={...e,uTime:{value:0},uStorm:{value:0},uNearness:{value:0},uClose:{value:0},uFine:{value:0},uRight:{value:new M},uUp:{value:new M},uC:{value:new M},uR:{value:1},uToBody:{value:new Ue},uPole:{value:new M(0,1,0)}};let n=new Rt(1,128,64),s=`${Un} out vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; ${Fn} }`;this.disc=new Ze(n,new it({glslVersion:gt,uniforms:this.u,side:Gt,vertexShader:s,fragmentShader:`precision highp float; ${wn} in vec3 vW; out vec4 frag; uniform float uTime, uStorm, uNearness, uFine; ${Ht} ${Bm} ${Am}
        vec2 cells(vec3 p){ vec3 i = floor(p), f = fract(p); float a = 9., b = 9.; for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) for (int z = -1; z <= 1; z++) { vec3 g = vec3(float(x), float(y), float(z)); vec3 o = hash33(i + g); vec3 r = g + o * .8 + .1 - f; float d = dot(r, r); if (d < a) { b = a; a = d; } else if (d < b) b = d; } return sqrt(vec2(a, b)); }
        void main(){
          vec3 d = normalize(vW), q = closest(d); float qq = dot(q, q), along = dot(d, uC);
          if (qq >= 1. || along < 0.) discard;
          float h = sqrt(1. - qq); vec3 n = q - d * h; // surface normal, world axes
          writeDepth(d * (along - h * uR));
          vec3 p = uToBody * n; float mu = h;
          vec3 limb = vec3(1.) - vec3(.45, .58, .74) * (1. - mu) - vec3(.08, .12, .1) * (1. - mu) * (1. - mu);
          // spots live in two belts either side of the equator
          float belt = smoothstep(.62, .3, abs(p.y)) * smoothstep(.05, .16, abs(p.y));
          float s = fbm(p * 5.5 + vec3(0., 3.7, uTime * 1e-5)) * .7 + vnoise(p * 23.) * .3;
          float pen = smoothstep(.60, .645, s) * belt, umb = smoothstep(.655, .69, s) * belt;
          float gran = 0., web = 0., hot = 0.;
          if (uNearness > .01) {
            vec2 c = cells(p * 260. + vec3(uStorm * .02)); vec2 c2 = cells(p * 90. + vec3(3.) + uStorm * .006);
            gran = (smoothstep(0., .28, c.y - c.x) - .72) * .42 + (smoothstep(0., .35, c2.y - c2.x) - .7) * .16; gran *= uNearness * (1. - .82 * uFine);
            // rivers of plasma dragged about by the magnetic field
            vec3 w = p * 16. + vec3(0., uStorm * .012, 0.); vec3 bend = vec3(vnoise(w), vnoise(w + 7.3), vnoise(w + 13.1)) - .5;
            web = abs(fbm(p * 34. + bend * 3.2 + uStorm * .01) - .48) * 4.5; web = 1. - smoothstep(0., .55, web);
            hot = smoothstep(.55, .78, fbm(p * 7. + bend * .8 + vec3(uStorm * .004)));
          }
          if (uFine > .01) { // seen from low down: boiling cells pulled out of shape by the flow between them
            vec3 w = p * 620. + vec3(0., uStorm * .03, 0.), e = vec3(vnoise(w), vnoise(w + 4.1), vnoise(w + 8.7)) - .5; vec3 g = p * 1250. + e * 1.9;
            vec2 c3 = cells(g + vec3(uStorm * .04)); float f = fbm(g * 3.1 + e * 2. - vec3(uStorm * .07)), f2 = fbm(p * 210. + e * .8 + vec3(uStorm * .015));
            gran += (smoothstep(.75, .1, c3.x) * .34 - .2 + (f - .47) * .95 + (f2 - .47) * 1.1) * uFine; hot += smoothstep(.6, .8, f2 * .75 + f * .3) * .5 * uFine;
          }
          float fac = smoothstep(.5, .75, fbm(p * 14. + 9.)) * belt * (1. - mu) * .5; // bright faculae near the edge
          vec3 c = vec3(1., .93, .83) * limb * (1. + gran + fac);
          c *= mix(vec3(1.), vec3(.62, .5, .4), pen); c *= mix(vec3(1.), vec3(.2, .13, .09), umb);
          // through a filter, as the eye would need from here: deep orange with bright active regions
          vec3 fire = mix(vec3(.62, .13, .015), vec3(1.35, .52, .09), clamp(.42 + gran * 1.1 + web * .32, 0., 1.)); fire = mix(fire, vec3(2.4, 1.45, .55), clamp(hot * (.35 + web * .8), 0., 1.)); fire *= mix(1., .28, umb) * mix(1., .7, pen);
          fire *= .55 + .45 * mu; fire += vec3(1.6, .5, .1) * pow(1. - mu, 4.) * .5;
          frag = vec4(mix(c * ${zm.toFixed(1)} * mix(1., .006, uNearness), fire * 1.05, uNearness * uNearness), 1.); }`}));let r=`
      vec3 glow(vec3 d, float r, float lat, float t){
        float rays = fbm(vec3(d * 3.2 + t)) * .75 + fbm(vec3(d * 11. + t * 2. + r * .12)) * .45;
        float stream = pow(1. - abs(lat), 3.) * .8 + .45; // long streamers near the equator, short plumes at the poles
        float f = pow(1. / r, 3.4) * (.35 + rays * 1.15) * stream + pow(1. / r, 9.) * .9;
        vec3 c = vec3(1., .97, .94) * f * smoothstep(7., 3., r) * .55;
        float pr = smoothstep(.62, .8, fbm(vec3(d * 6.5 + 4. + t))); // prominences
        return c + vec3(1., .22, .16) * pr * smoothstep(.09, 0., r - 1. - .045 * pr) * 1.6 * (1. - uNearness);
      }`;this.corona=new Ze(new Ki(2,2),new it({glslVersion:gt,uniforms:this.u,blending:jt,transparent:!0,depthWrite:!1,vertexShader:`${Un} uniform vec3 uRight, uUp; out vec2 vQ; void main(){ vQ = position.xy * 7.; vec4 w = modelMatrix * vec4(0., 0., 0., 1.); w.xyz += (uRight * position.x + uUp * position.y) * 7. * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * viewMatrix * w; ${Fn} if (gl_Position.w > 0.) gl_Position /= gl_Position.w; /* so far away, dividing later loses precision */ }`,fragmentShader:`precision highp float; ${wn} in vec2 vQ; out vec4 frag; uniform float uTime, uClose, uNearness; uniform vec3 uRight, uUp, uPole; ${Ht} ${r}
        void main(){ ${kn}
          float r = length(vQ); if (r < .97 || r > 7. || uClose >= 1.) discard; vec3 d = (uRight * vQ.x + uUp * vQ.y) / r;
          frag = vec4(glow(d, r, dot(d, uPole), uTime * .00006) * (1. - uClose), 1.); }`})),this.halo=new Ze(n,new it({glslVersion:gt,uniforms:this.u,side:Gt,blending:jt,transparent:!0,depthWrite:!1,vertexShader:s,fragmentShader:`precision highp float; ${wn} in vec3 vW; out vec4 frag; uniform float uTime, uClose, uNearness; uniform vec3 uPole; ${Ht} ${r} ${Bm}
        void main(){ ${kn}
          vec3 d = normalize(vW), q = closest(d), me = -uC / uR; float r = length(q);
          if (dot(d, uC) < 0.) { r = length(me); q = me; }
          if (r < .9996 || r > 7.) discard;
          // low over the surface the glow hugs the horizon and the sky above turns black
          float high = length(me) - 1., low = 1. - smoothstep(.05, 1.4, high), lift = dot(d, uC) < 0. ? 1. + 2. * dot(d, normalize(me)) : (r - 1.) / max(high, 1e-4);
          vec3 e = q / r; frag = vec4(glow(e, max(r, 1.), dot(e, uPole), uTime * .00006) * uClose * mix(vec3(1.), vec3(.7, .36, .2), uNearness) * mix(1., .62 * exp(-2.6 * lift) + .02, low), 1.); }`})),this.corona.renderOrder=5,this.halo.renderOrder=4,this.storms=new jc(this.u,t);for(let o of[this.disc,this.corona,this.halo])o.frustumCulled=!1,o.matrixAutoUpdate=!1,o.matrixWorldAutoUpdate=!1,this.group.add(o);this.group.add(this.storms.group),this.group.matrixAutoUpdate=!1}update(e,t,n,s,r,o,a,l,c=!1){let u=this.u,d=e.length(),p=t/d,h=g=>Math.max(0,Math.min(1,g));u.uTime.value=s%1e6,u.uStorm.value=r%2e4,u.uNearness.value=c?1:h((p-.02)/.12),u.uClose.value=c?1:h((p-.075)/.05),u.uFine.value=h(1.3-(d/t-1)/.12),u.uRight.value.copy(o),u.uUp.value.copy(a),u.uC.value.copy(e),u.uR.value=t,u.uToBody.value.setFromMatrix4(Hb.makeRotationFromQuaternion(Wb.copy(n).invert())),u.uPole.value.set(0,1,0).applyQuaternion(n),this.disc.matrixWorld.makeScale(t*1.002,t*1.002,t*1.002).setPosition(e),this.corona.matrixWorld.makeScale(t,t,t).setPosition(e),this.halo.matrixWorld.makeScale(t*7.2,t*7.2,t*7.2).setPosition(e),this.halo.visible=u.uClose.value>0,this.corona.visible=u.uClose.value<1,this.storms.update(e,t,n,c||p>.03,l)}},Hb=new Me,Wb=new Oe;var Wm={low:{scale:.7,samples:2,detail:1.7,shadow:1024,steps:8,maps:4096,storms:.5},medium:{scale:.85,samples:2,detail:2.2,shadow:1536,steps:11,maps:4096,storms:.75},high:{scale:1,samples:4,detail:2.8,shadow:2048,steps:14,maps:8192,storms:1},ultra:{scale:1.25,samples:4,detail:3.6,shadow:4096,steps:20,maps:8192,storms:1.3}},qb=new Set(["p_taurus","p_apollo17","p_tranquility","p_hadley","p_tycho","p_copernicus","p_jezero"]),md=3.3,Vm=new Rt(1,128,64),Xb=new M,Gm=new Me,wt=new M,ws=new M,Hr=new Oe,ht=new We;function Hm(i,e){if(e>=1+i)return 0;if(e<=Math.abs(i-1))return Math.min(1,i*i);let t=Math.acos(ne((e*e+1-i*i)/(2*e),-1,1)),n=Math.acos(ne((e*e+i*i-1)/(2*e*i),-1,1));return ne((t+i*i*n-.5*Math.sqrt(Math.max(0,(1+i-e)*(e+1-i)*(e-1+i)*(e+1+i))))/Math.PI,0,1)}var tu=class{renderer;scene=new Xi;camera=new yn(60,1,.08,4e13);air=new Wc;stars=new Qc;sun;deep=new Xc;insideOf=-1;storm=100;shadows;post;visuals;solid;rings;pool;soil=Cm();clouds=ss(!1);night=ss(!1);patchTex=new Map;quality;autoScale=1;onlineEarth=!0;blind=!1;time=0;gaze=null;home=null;sunHere=new We(1,1,1);sunDir=new M(1,0,0);energyHere=md;depth=1;beta=new M;airBody=null;constructor(e,t,n){let s=document.createElement("canvas").getContext("webgl2");if(!s)throw new Error("webgl2");let r=!!s.getExtension("EXT_clip_control");s.getExtension("WEBGL_lose_context")?.loseContext(),this.quality=n,this.pool=t;let o=this.renderer=new Ec({canvas:e,antialias:!1,powerPreference:"high-performance",reversedDepthBuffer:r,logarithmicDepthBuffer:!r,stencil:!1,alpha:!1});o.toneMapping=Zn,o.autoClear=!1,o.info.autoReset=!1,o.setClearColor(0,1),Rm(Math.min(n.maps,o.capabilities.maxTextureSize)),this.shadows=new Jc(o,n.shadow),this.post=new Kc(this.air.uniforms,this.clouds,n.steps),this.sun=new eu(this.post.view,n.storms),this.solid=Pm(this.air.uniforms,this.shadows.uniforms),is(this.clouds,`${Tn}maps/earth_clouds.webp`,!0).catch(()=>{}),is(this.night,`${Tn}maps/earth_night.webp`,!0).catch(()=>{});let a=ss(!0);a.wrapS=1001,is(a,`${Tn}maps/saturn_ring.png`).catch(()=>{}),this.rings=new Zc(a,K[at.saturn].radius),this.visuals=K.map(l=>this.makeVisual(l,a)),t.onSlopes=l=>{let c=this.visuals[l.body],u=Ks(l.data,l.w,l.h,!0);u.wrapT=1001,c.slopes?.dispose(),c.slopes=u,c.shared.tSlopes.value=u,c.shared.uSlopeRange.value.set(l.min,l.max)},this.scene.matrixWorldAutoUpdate=!1,this.camera.matrixWorldAutoUpdate=!0}groundFor(e,t,n){let s={...this.air.uniforms,...this.shadows.uniforms,uLampPos:this.solid.uLampPos,uLampDir:this.solid.uLampDir,uLampOn:this.solid.uLampOn};return e.id==="earth"&&Object.assign(s,{tNight:{value:this.night},tClouds:{value:this.clouds},uCloudTurn:{value:0}}),e.patches&&Object.assign(s,{tPatch0:{value:Ui(128,128,128)},tPatch1:{value:Ui(128,128,128)},uPatch0:{value:new Pe(0,0,1,1)},uPatch1:{value:new Pe(0,0,1,1)},uPatchOn:{value:{x:0,y:0,isVector2:!0}}}),hd({map:t,slopes:n,soil:this.soil},s)}definesFor(e){let t={};return e.id==="earth"&&(t.EARTH="1"),e.patches&&(t.PATCH="1"),t}makeVisual(e,t){let n={def:e,rel:new M,px:0,dist:1e30,shared:null,map:null,slopes:null,asked:!1,loaded:!1,globe:null,giant:null,deck:null,surface:null,sun:new M(1,0,0),energy:1};if(e.kind==="star")return n;if(n.map=e.map?ss(!0):Ui(255,255,255,255,!0),e.kind==="gas")return n.giant=new Yc(e,e.map?n.map:null,e.id==="saturn"?t:null),n;if(n.slopes=Ui(128,128,128),n.shared=this.groundFor(e,n.map,n.slopes),n.shared.uRadius.value=e.radius,ht.set(e.color),n.shared.uTint.value.set(ht.r,ht.g,ht.b),n.globe=this.still(new Ze(Vm,Zo(n.shared,{},this.definesFor(e)))),e.deck){n.shared.uVeil.value=.94;let s=e.deck.map?ss(!0):Ui(255,255,255,255,!0),r=hd({map:s,slopes:Ui(128,128,128),soil:this.soil},{...this.air.uniforms});r.uRadius.value=e.radius+e.deck.height,ht.set(e.deck.color),r.uTint.value.set(ht.r,ht.g,ht.b),n.deck={mesh:this.still(new Ze(Vm,Zo(r,{},{}))),shared:r,map:s,loaded:!e.deck.map}}return n}still(e){return e.matrixAutoUpdate=!1,e.matrixWorldAutoUpdate=!1,e.frustumCulled=!1,e}prepare(e){let t=this.visuals[e];t.asked||!t.def.map||(t.asked=!0,is(t.map,`${Tn}maps/${t.def.map}.webp`).then(()=>{t.loaded=!0;let n=t.def.tint??[1,1,1];t.shared?.uTint.value.set(n[0],n[1],n[2])},()=>{t.asked=!1}),t.deck&&!t.deck.loaded&&is(t.deck.map,`${Tn}maps/${t.def.deck.map}.webp`).then(()=>{t.deck.loaded=!0,t.deck.shared.uTint.value.set(1,1,1)},()=>{}))}openSurface(e){let t=this.visuals[e],n=t.def;if(t.surface)return t.surface;this.prepare(e);let s=n.height?zr[n.height]:null;this.pool.addWorld({body:e,id:n.id,radius:n.radius,rough:n.rough??.4,craters:n.craters??0,assets:new URL(Tn,location.href).href,height:n.height,patches:n.patches??[],live:n.id==="earth"&&this.onlineEarth,slopeStep:s&&s.w>2048&&this.quality.maps<8192?2:1,mapRes:n.map?2*Math.PI*n.radius/2048:n.radius*.12});for(let r of n.patches??[]){if(this.patchTex.has(r)||!zr[r])continue;let o=ss(!1);o.wrapS=1001,this.patchTex.set(r,o),qb.has(r)&&is(o,`${Tn}maps/${r}.webp`,!0).then(()=>{o.userData.ok=!0},()=>{})}return t.surface=new Hc(n,e,this.pool,t.shared,this.definesFor(n)),t.surface}closeSurface(e){let t=this.visuals[e];t.surface&&(t.surface.dispose(),this.pool.dropWorld(e),t.surface=null)}surface(e){return this.visuals[e].surface}resize(e,t){let n=Math.min(window.devicePixelRatio||1,2),s=this.renderer;s.setPixelRatio(1);let r=this.quality.scale*this.autoScale*(n>1?Math.sqrt(n):1),o=Math.max(64,Math.round(e*r)),a=Math.max(64,Math.round(t*r));(s.domElement.width!==o||s.domElement.height!==a)&&s.setSize(o,a,!1),this.camera.aspect=e/t,this.post.resize(s,o,a,this.quality.samples)}place(e,t){let n=this.camera,s=this.renderer.domElement.height;n.fov!==t.fov&&(n.fov=t.fov),n.position.set(0,0,0),n.quaternion.copy(t.quat),n.updateProjectionMatrix(),n.updateMatrixWorld(!0);let r=s/(2*Math.tan(t.fov*Math.PI/360));this.time=e.t;let o=e.pos[t.ref],a=Math.max(.05,ws.copy(o).add(t.pos).length()/149597870700),l=Math.pow(ne(a,.05,45),1.65);for(let c=0;c<K.length;c++){let u=this.visuals[c];if(u.rel.subVectors(e.pos[c],o).sub(t.pos),u.dist=u.rel.length(),u.px=u.dist<=u.def.radius?1e6:Math.asin(u.def.radius/u.dist)*r,c>0){let d=e.pos[c].length();u.sun.copy(e.pos[c]).multiplyScalar(-1/d),u.energy=md/(d/149597870700)**2*l}}this.insideOf=-1;for(let c=0;c<K.length;c++){let u=this.visuals[c],d=u.def;!Ft(d)||u.dist>d.radius||(this.depth=u.dist/this.rim(c,e),this.depth<1&&(this.insideOf=c))}this.sunDir.copy(this.visuals[0].rel).normalize(),this.energyHere=md/a**2*l}blockers(e,t){let n=this.visuals[e],s=0;for(let r=1;r<K.length&&s<4;r++){if(r===e)continue;let o=this.visuals[r];wt.subVectors(o.rel,n.rel);let a=wt.dot(n.sun);if(a<=0||a>5e10)continue;wt.addScaledVector(n.sun,-a).length()<n.def.radius+o.def.radius+a*.0095&&t[s++].set(o.rel.x/1e3,o.rel.y/1e3,o.rel.z/1e3,o.def.radius/1e3)}for(;s<4;)t[s++].w=0}sunSeen(e){let t=wt.subVectors(this.visuals[0].rel,e),n=t.length(),s=K[0].radius/n;t.divideScalar(n);let r=1;for(let o=1;o<K.length;o++){let a=this.visuals[o];ws.subVectors(a.rel,e);let l=ws.length(),c=a.def.radius*(a.def.squash??1),u=ws.dot(t);if(u<=0||l<=c||u>n)continue;let d=Math.asin(c/l),p=Math.acos(ne(u/l,-1,1));p>d+s||(r*=1-Hm(d/s,p/s))}return r}render(e,t,n,s,r,o){let a=this.renderer,l=this.scene,c=this.camera;a.info.reset();let u=l.children.filter(C=>C.userData.keep);l.children.length=0,l.children.push(this.stars.group,...u);let d=this.visuals.map((C,U)=>({i:U,k:C.dist/C.def.radius})).filter(C=>this.visuals[C.i].def.kind==="rock"&&(C.k<30||C.i===this.gaze?.body&&C.k<400&&this.visuals[C.i].px>250)).sort((C,U)=>C.k-U.k).slice(0,2).map(C=>C.i);this.visuals.forEach((C,U)=>{C.surface&&!d.includes(U)&&U!==this.home?.body&&C.dist/C.def.radius>45&&this.closeSurface(U)});let p=this.insideOf;if(this.home&&K[this.home.body].kind==="rock"&&this.home.rel.length()<K[this.home.body].radius*3){let C=this.openSurface(this.home.body);C.detail=this.quality.detail,C.gaze=null,C.update(this.home.rel,e.rot[this.home.body],n)}this.stars.only(!!this.gaze&&!this.gaze.stars);let h=-1,g=.006;p<0&&this.visuals.forEach((C,U)=>{C.def.air&&C.def.radius/C.dist>g&&(g=C.def.radius/C.dist,h=U)});let x=this.airBody=h>=0?K[h]:null;this.air.use(a,x);let m=this.post.air.u,f=p<0?this.sunSeen(r):0;if(this.sunHere.setScalar(f),this.air.uniforms.uSunSize.value=ne(K[0].radius/this.visuals[0].dist,1e-4,.2),m.uFog.value.w=0,x){let C=this.visuals[h],U=this.air.uniforms;U.uAirCenter.value.copy(C.rel).multiplyScalar(.001);let B=C.dist<x.radius+x.air.top;U.uAir.value.w=B?Math.max(this.moonShade(h,r),.004):1,Hr.copy(e.rot[h]);let V=wt.set(0,1,0).applyQuaternion(Hr),O=x.squash??1;m.uPole.value.set(V.x,V.y,V.z,1/O-1),m.uToBody.value.setFromMatrix4(Gm.makeRotationFromQuaternion(Hr)).transpose(),m.uSun.value.copy(C.sun),m.uSunE.value.setScalar(C.energy),m.uOvercast.value=x.id==="earth"?1:0,m.uTimeS.value=n%5e3;let G=ws.copy(r).sub(C.rel),H=G.length()-x.radius;if(H<x.air.top*1.5){let Y=G.normalize().dot(C.sun);this.air.sunlight(x,H,Y,U.uSunSize.value,ht),this.sunHere.multiply(ht)}if(x.kind==="gas"){let Y=this.dayAt(C,ws.copy(C.rel).negate(),x),oe=1-ne((C.dist-this.rim(h,e))/(x.air.scaleHeight*.8),0,1);m.uFog.value.set(Y.x,Y.y,Y.z,oe*oe)}if(x.deck){let Y=Math.exp(-(((C.dist-x.radius-x.deck.height)/5e3)**2)),oe=ne(wt.copy(C.rel).normalize().dot(C.sun)*-1+.1,.01,1);ht.set(x.deck.color).multiplyScalar(C.energy*.25*oe),m.uFog.value.set(ht.r,ht.g,ht.b,Y)}}if(this.visuals.forEach((C,U)=>{if(U===0)return;let B=C.def;C.px>2&&this.prepare(U);let V=C.px>.6,O=e.pos[U].length()/149597870700,G=-wt.copy(C.rel).normalize().dot(C.sun),H=ne((1+G)/2,5e-4,1)**1.4,Y=-26.74+5*Math.log10(O)-2.5*Math.log10(Math.max(1e-30,B.albedo*(B.radius/C.dist)**2*H));ht.set(B.color);let oe=.3*ht.r+.5*ht.g+.2*ht.b;if(this.stars.setDot(U,wt,ht.multiplyScalar(1/oe),1.35*Math.pow(10,-.4*Y*.86)*(1-ne((C.px-.6)/.9,0,1))),!V)return;let Se=d.includes(U)&&C.px>14;if(C.giant){C.giant.update(C.rel,e.rot[U],this.time),C.giant.u.uSun.value.copy(C.sun),C.giant.u.uSunE.value.setScalar(C.energy),C.giant.u.uSunAng.value=K[0].radius/e.pos[U].length(),this.blockers(U,C.giant.u.uBlock.value),l.children.push(C.giant.mesh),B.id==="saturn"&&(this.rings.update(C.rel,e.rot[U]),this.rings.u.uSun.value.copy(C.sun),this.rings.u.uSunE.value.setScalar(C.energy),l.children.push(this.rings.mesh));return}let $e=C.shared;this.light(U,$e,e);let Q=C.dist-B.radius,ce=B.deck&&Q>B.deck.height;if(C.deck&&ce){let me=C.deck.shared,Be=B.radius+B.deck.height;for(let Qe of["uSun","uSunE","uRot"])me[Qe].value.copy($e[Qe].value);if(me.uBlock.value=$e.uBlock.value,C.deck.mesh.matrixWorld.compose(C.rel,e.rot[U],wt.set(Be,Be,Be)),l.children.push(C.deck.mesh),Q>B.deck.height*3)return}Se&&this.openSurface(U);let xe=this.home?.body===U?null:C.surface,Ce=this.gaze?.body===U?this.gaze:null;xe&&(xe.detail=this.quality.detail*ne(60/c.fov,1,Ce?1e5:3),xe.gaze=Ce?{dir:Ce.dir,spread:Ce.spread,base:this.quality.detail}:null,xe.paintOn=B.id==="earth"&&this.onlineEarth,xe.update(C.rel,e.rot[U],n),B.patches&&this.choosePatches(C,xe)),xe?.ready?ce||l.children.push(xe.group):ce||(C.globe.matrixWorld.compose(C.rel,e.rot[U],wt.set(B.radius,B.radius,B.radius)),l.children.push(C.globe))}),this.blind)return;if(p>=0){let C=this.visuals[p],U=wt.copy(C.rel).negate().applyQuaternion(Hr.copy(e.rot[p]).invert()).clone(),B=this.dayAt(C,wt.copy(C.rel).negate(),C.def),V=ht.set(C.def.color);this.deep.update(C.def,U,this.depth,e.rot[p],B.set(B.x/Math.max(V.r,.01),B.y/Math.max(V.g,.01),B.z/Math.max(V.b,.01)),n,this.storm,t),l.children.length=0,l.children.push(this.deep.mesh,...u)}this.stars.flushDots(),this.stars.shared.uBeta.value.copy(this.beta),this.stars.shared.uPixel.value=a.domElement.height/1e3;let v=this.visuals[0],S=this.gaze?.body===0&&this.gaze.filter;this.sun.update(v.rel,v.def.radius,e.rot[0],this.time,this.storm,wt.set(1,0,0).applyQuaternion(c.quaternion),ws.set(0,1,0).applyQuaternion(c.quaternion),2*Math.tan(c.fov*Math.PI/360)/a.domElement.height,S),p<0&&l.children.push(this.sun.group);let b=this.visuals[d[0]??-1],T=b?.surface,_=this.shadows.scene.children.filter(C=>C.userData.keep);this.shadows.scene.children.length=0,this.shadows.scene.children.push(..._),!!T&&T.ready&&b.dist-b.def.radius<72e3?(this.shadows.scene.children.push(T.shadowGroup),this.shadows.render(a,wt.copy(b.rel).normalize().dot(b.sun)<.12,b.sun,T.eye,e.rot[d[0]],r)):this.shadows.render(a,f>0,this.sunDir,wt.set(0,0,0),Hr.identity(),r,!0),this.lightSolids(r,x);let w=Math.tan(c.fov*Math.PI/360),L=w*c.aspect,P=this.post.view;this.stars.setView(c.matrixWorld,L,w),P.uRight.value.set(1,0,0).applyQuaternion(c.quaternion).multiplyScalar(L),P.uUp.value.set(0,1,0).applyQuaternion(c.quaternion).multiplyScalar(w),P.uFwd.value.set(0,0,-1).applyQuaternion(c.quaternion),P.uNear.value=c.near,P.uFar.value=c.far,P.uLogDepth.value=a.capabilities.logarithmicDepthBuffer?2/(Math.log(c.far+1)/Math.LN2):0,a.setRenderTarget(this.post.scene),a.clear(!0,!0,!1),a.render(l,c);let F=this.post.final.u,D=this.post.exposure;if(D.uLim.value.y=S?.7:p<0?5/(1+10*K[0].radius/v.dist):5,wt.copy(this.sunDir).applyQuaternion(Hr.copy(c.quaternion).invert()),wt.z<0&&p<0&&!S){let C=.5-wt.x/wt.z/L/2,U=.5-wt.y/wt.z/w/2,B=Math.tan(Math.min(1.4,K[0].radius/v.dist))/2,V=this.sunHere,O=Math.max(V.r,V.g,V.b),G=ne(1.6-2*Math.max(Math.abs(C-.5),Math.abs(U-.5)),0,1),H=x?ne(1-(this.visuals[h].dist-x.radius)/(x.air.scaleHeight*3.2),0,1)*ne(x.air.density*4,0,1):0,Y=v.def.radius/v.dist;F.uFlare.value.set(C,U,G*(O>0?1:0)*ne(Math.pow(.00465/Y,-.35),.25,1.4)*ne(1.2-Y*9,0,1)*(.35+.65*(1-H)),Math.max(.02,1-H*1.15)*ne(.03/Y,.05,1)),F.uFlareC.value.set(V.r,V.g*.96,V.b*.9),D.uSunAt.value.set(C,U,B/L,B/w),D.uSunFar.value=Math.min(v.dist*.5,1e19)}else F.uFlare.value.z=0,D.uSunAt.value.w=0;F.uFx.value.set(c.aspect,.055,n%10),this.post.finish(a,t,s,o)}rim(e,t){let n=this.visuals[e],s=new M().copy(n.rel).applyQuaternion(new Oe().copy(t.rot[e]).invert()).divideScalar(-n.dist).y,r=n.def.squash??1;return n.def.radius/Math.sqrt(1-s*s+s*s/(r*r))}dayAt(e,t,n){let s=ne(t.normalize().dot(e.sun)*.9+.08,.004,1)*e.energy*.28;return ht.set(n.color),Xb.set(ht.r,ht.g,ht.b).multiplyScalar(s)}lightSolids(e,t){let n=this.solid,s=1,r=0;this.visuals.forEach((c,u)=>{if(u===0)return;let d=c.def.radius/ws.subVectors(c.rel,e).length();d>r&&(r=d,s=u)}),r=Math.min(1,r);let o=this.visuals[s],a=o.def;n.uSunDir.value.copy(this.sunDir),n.uSunLight.value.copy(this.sunHere).multiplyScalar(this.energyHere),n.uSunRaw.value.setScalar(this.energyHere),n.uUp.value.subVectors(e,o.rel).normalize(),ht.set(a.color),n.uGround.value.copy(ht).multiplyScalar(a.albedo*1.1/Math.max(.05,.3*ht.r+.5*ht.g+.2*ht.b)),n.uAround.value.setRGB(0,0,0);let l=ne((K[0].radius/this.visuals[0].dist-.1)/.6,0,1);if(l>0&&n.uAround.value.setRGB(.5,.24,.09).multiplyScalar(l),n.uLampOn.value>0&&n.uAround.value.addScalar(.16*n.uLampOn.value),this.insideOf>=0){let c=this.deep.light;n.uAround.value.setRGB(c.x,c.y,c.z).multiplyScalar(1.5),n.uUp.value.subVectors(e,this.visuals[this.insideOf].rel).normalize(),n.uSunDir.value.copy(n.uUp.value).negate(),n.uSunLight.value.setRGB(c.x,c.y,c.z).multiplyScalar(1.4),n.uSunRaw.value.setScalar(0),n.uCap.value.set(1,0,0,0);return}n.uCap.value.set(Math.sqrt(Math.max(0,1-r*r)),r*r,t===a&&o.dist<a.radius+(a.air?.top??0)?1:0,this.shadows.enabled?1:0)}moonShade(e,t){let n=1,s=this.visuals[0].rel,r=s.length();for(let o=1;o<K.length;o++){if(o===e||K[o].parent!==K[e].id&&K[e].parent!==K[o].id)continue;let a=this.visuals[o],l=wt.subVectors(a.rel,t).length(),c=a.def.radius/l,u=K[0].radius/r,d=wt.angleTo(s);wt.dot(s)<=0||d>c+u||(n*=1-Hm(c/u,d/u))}return n}light(e,t,n){let s=this.visuals[e];t.uRot.value.setFromMatrix4(Gm.makeRotationFromQuaternion(n.rot[e])),t.uSun.value.copy(s.sun),t.uSunE.value.setScalar(s.energy),t.uTime.value=this.time%3600,t.uSunAng.value=K[0].radius/n.pos[e].length(),this.blockers(e,t.uBlock.value);let r=s.def.parent?at[s.def.parent]:0;if(t.uShineE.value.set(0,0,0),r>0){let o=this.visuals[r],a=wt.subVectors(o.rel,s.rel),l=a.length();a.divideScalar(l);let c=ne((1-a.dot(o.sun))/2,0,1)**1.5,u=s.energy*o.def.albedo*(o.def.radius/l)**2*c*.67;t.uShine.value.copy(a),ht.set(o.def.color),t.uShineE.value.set(ht.r,ht.g,ht.b).multiplyScalar(u*2)}t.uOwnAir.value=this.airBody===s.def?1:0}choosePatches(e,t){let n=Math.asin(ne(t.eye.y/t.eye.length(),-1,1))*57.29578,s=Math.atan2(-t.eye.z,t.eye.x)*57.29578,r=e.shared,o=r.uPatchOn.value,a=(e.def.patches??[]).filter(l=>this.patchTex.get(l)?.userData.ok).map(l=>{let c=zr[l].rect,u=(c[0]+c[2])/2,d=(c[1]+c[3])/2,p=Math.max(Math.abs(s-u)/(c[2]-c[0]),Math.abs(n-d)/(c[3]-c[1]));return{p:l,k:p,size:zr[l].size}}).filter(l=>l.k<8).sort((l,c)=>l.k*l.size-c.k*c.size).slice(0,2).sort((l,c)=>c.size-l.size);o.x=o.y=0,a.forEach((l,c)=>{(c?r.tPatch1:r.tPatch0).value=this.patchTex.get(l.p),(c?r.uPatch1:r.uPatch0).value.fromArray(zr[l.p].rect),c?o.y=1:o.x=1})}};var Js=[[-13.5,.05,-.42,-.52],[-13.3,.32,-.22,-.68],[-12.5,.82,.1,-.93],[-11.2,1.3,.52,-1.14],[-10.4,1.52,.8,-1.24],[-9.4,1.74,1.4,-1.33],[-8.4,1.9,1.9,-1.4],[-7.4,2.02,2.08,-1.45],[-5,2.2,2.08,-1.5],[-1,2.34,2,-1.5],[4,2.36,1.92,-1.5],[8,2.22,1.78,-1.4],[11,1.92,1.5,-1.12],[12.4,1.66,1.24,-.86]],vd=-13.5,$b=12.4,gd=$b-vd;function Yb(i){let e=0;for(;e<Js.length-2&&Js[e+1][0]<i;)e++;let t=s=>Js[Math.max(0,Math.min(Js.length-1,s))],n=Math.max(0,Math.min(1,(i-Js[e][0])/(Js[e+1][0]-Js[e][0])));return[1,2,3].map(s=>{let r=t(e+1)[0]-t(e)[0],o=(t(e+1)[s]-t(e-1)[s])/(t(e+1)[0]-t(e-1)[0])*r,a=(t(e+2)[s]-t(e)[s])/(t(e+2)[0]-t(e)[0])*r,l=n*n,c=l*n;return(2*c-3*l+1)*t(e)[s]+(c-2*l+n)*o+(3*l-2*c)*t(e+1)[s]+(c-l)*a})}function Zb(i,e,t=new M){let n=vd+e*gd,[s,r,o]=Yb(n),a=(i-.25)*Math.PI*2,l=Math.cos(a),c=Math.sin(a),u=-.45+Math.max(0,r-1)*.12,d=c>=0,p=d?.86:.62,h=Math.sign(l)*Math.pow(Math.abs(l),d?.8:.72)*s;return t.set(h,u+Math.sign(c)*Math.pow(Math.abs(c),p)*(d?r-u:u-o),n)}function Ym(i,e,t,n=!1){let s=new Float32Array((i+1)*(e+1)*3),r=new Float32Array((i+1)*(e+1)*2),o=[],a=new M;for(let c=0,u=0;c<=e;c++)for(let d=0;d<=i;d++,u++)t(d/i,c/e,a),a.toArray(s,u*3),r[u*2]=d/i,r[u*2+1]=c/e;for(let c=0;c<e;c++)for(let u=0;u<i;u++){let d=c*(i+1)+u;o.push(d,d+1,d+i+2,d,d+i+2,d+i+1)}let l=new lt;if(l.setAttribute("position",new tt(s,3)),l.setAttribute("uv",new tt(r,2)),l.setIndex(o),l.computeVertexNormals(),n){let c=l.getAttribute("normal"),u=new M,d=new M;for(let p=0;p<=e;p++){let h=p*(i+1),g=h+i;u.fromBufferAttribute(c,h).add(d.fromBufferAttribute(c,g)).normalize(),c.setXYZ(h,u.x,u.y,u.z),c.setXYZ(g,u.x,u.y,u.z)}}return l}var Kb=()=>Ym(96,150,(i,e,t)=>Zb(i,e*e*.25+e*.75,t),!0);function Zm(){let i=Kb(),e=i.getAttribute("uv");for(let t=0;t<e.count;t++){let n=e.getY(t);e.setY(t,n*n*.25+n*.75)}return new rn().add(i,{color:16777215}).build()}var Jb=i=>2.6*(.2969*Math.sqrt(i)-.126*i-.3516*i*i+.2843*i**3-.1015*i**4),Qb=[[1.5,-.62,-6.6,10.6,.62],[2.6,-.62,-2.6,10.6,.74],[4.1,-.6,.6,10.4,.66],[6.4,-.52,3.6,10.1,.4],[8.9,-.42,6.1,9.9,.2]],jb=[[8.9,-.42,6.1,9.9,.2],[9.25,-.1,6.35,10,.2],[9.75,1.4,7.7,10.5,.15],[10.15,2.75,8.95,10.9,.08]];function qm(i,e){return Ym(48,28,(t,n,s)=>{let r=n*(i.length-1),o=Math.min(i.length-2,Math.floor(r)),a=r-o,l=i[o].map((h,g)=>h+(i[o+1][g]-h)*a),c=t<.5,u=(1-Math.cos((c?1-t*2:t*2-1)*Math.PI))/2,d=Jb(u)*l[4]*(c?-1:1)*.5,p=e?Math.min(1,n*2.2):0;s.set(l[0]-d*p,l[1]+d*(1-p),l[2]+(l[3]-l[2])*u)},!0)}var J=(i=0,e=0,t=0,n=0,s=0,r=0,o=1,a=o,l=o)=>new Me().compose(new M(i,e,t),new Oe().setFromEuler(new wi(n,s,r)),new M(o,a,l)),eS=new Me().makeScale(-1,1,1),Xm={color:14276818,rough:.42},jo={color:1513499,rough:.62},Qs={color:9277590,rough:.32,metal:1},tS={color:14239759,rough:.4},nu={color:5591116,rough:.38,metal:1},$m=(i,e,t)=>new Zi([0,.08,.2,.4,.65,.85,1].map(n=>new Le(i+(e-i)*Math.pow(n,.62),n*t)),40),Km=[{p:new M(0,.2,14.05),r:.98},{p:new M(-4.1,-.52,12.75),r:.62},{p:new M(4.1,-.52,12.75),r:.62}],yd=[new M(-1.05,-1.42,-8),new M(1.05,-1.42,-8),new M(-1.2,-1.42,7.6),new M(1.2,-1.42,7.6)];function Jm(){let i=new rn,e=(r,o,a=new Me)=>{i.add(r,o,a),i.add(r,o,eS.clone().multiply(a))},t=(r,o)=>{let a=nS(r,(l,c)=>o||l>.5?1:0,l=>Math.abs(l-.5)<.1);e(a[0],jo),e(a[1],Xm),e(a[2],{color:2829360,rough:.5})};t(qm(Qb,!1),!1),t(qm(jb,!0),!0),e(new Te(5.4,.035,.05),{color:3487290,rough:.8},J(5.8,-.4,9.15,0,.09,.03)),e(new Te(.05,.03,1.2),{color:3487290,rough:.8},J(6.4,-.41,9.6));let n=new Zi([[0,0],[.3,.12],[.58,.45],[.78,1.1],[.88,2.2],[.9,6],[.84,9],[.7,11]].map(r=>new Le(r[0],r[1])),40);e(n,Xm,J(4.1,-.52,.9,Math.PI/2,0,0,1.05,1,.92)),e(new Fe(.905,.905,.42,40,1,!0),tS,J(4.1,-.52,4.2,Math.PI/2,0,0,1.06,1,.93)),e(new Fe(.71,.86,1.1,40,1,!0),nu,J(4.1,-.52,11.35,-Math.PI/2,0,0,1.05,1,.92)),e(new Fe(.93,.93,7.2,24,1,!0,-Math.PI/2+.15,Math.PI-.3),jo,J(4.1,-.52,5.6,Math.PI/2,0,0,1.06,1,.95));let s=r=>({color:10470655,rough:1,glow:26*(r>.8?1:.9),lamp:1});i.add($m(.42,.98,1.65),nu,J(0,.2,12.4,Math.PI/2)),i.add(new Fe(.4,.4,.02,32),s(1),J(0,.2,12.5,Math.PI/2)),e($m(.3,.62,1),nu,J(4.1,-.52,11.75,Math.PI/2)),e(new Fe(.29,.29,.02,32),s(.5),J(4.1,-.52,11.82,Math.PI/2));for(let r of[.35,.65,.95])i.add(new Yn(.42+.56*Math.pow(r,.62),.025,6,40),Qs,J(0,.2,12.4+1.65*r));i.add(new Fe(1,1,.1,40),jo,J(0,.2,12.38,Math.PI/2,0,0,1.62,1,1.02)),i.add(new Yn(.5,.08,8,32),Qs,J(0,.2,12.45)),i.add(new Fe(.78,.9,.34,40),{color:12172221,rough:.4,metal:.6},J(0,2.1,-4.4)),i.add(new Yn(.62,.06,8,40),Qs,J(0,2.28,-4.4,Math.PI/2)),i.add(new Fe(.55,.55,.03,40),jo,J(0,2.27,-4.4));for(let r of yd)i.add(new Fe(.36,.42,.16,28),nu,J(r.x,r.y-.06,r.z)),i.add(new Fe(.3,.3,.02,28),{color:10930431,rough:1,glow:14,lamp:2},J(r.x,r.y-.145,r.z));for(let[r,o,a,l]of[[1.42,-.2,-10.6,0],[2.1,.7,9.6,0]])for(let c of[-.24,.24])e(new Fe(.09,.06,.12,14),Qs,J(r,o,a+c,0,l,-Math.PI/2+.25));return i.add(new Te(.04,.42,.5),jo,J(0,2.2,1.2,-.35)),i.add(new Fe(.012,.022,.9,8),Qs,J(.42,-.5,-13.3,Math.PI/2)),i.add(new Te(.05,.1,.34),{color:1113936,glow:9},J(9.32,-.1,7.1)),i.add(new Te(.05,.1,.34),{color:16717832,glow:9},J(-9.32,-.1,7.1)),e(new Te(.04,.12,.2),{color:16777215,glow:30,lamp:3},J(10.18,2.62,10.4)),i.add(new Te(.16,.05,.16),{color:16719888,glow:24,lamp:3},J(0,2.02,4)),i.build()}function nS(i,e,t){let n=i.index,s=i.getAttribute("uv"),r=[[],[],[]];for(let o=0;o<n.count;o+=3){let a=n.getX(o),l=n.getX(o+1),c=n.getX(o+2),u=(s.getX(a)+s.getX(l)+s.getX(c))/3,d=(s.getY(a)+s.getY(l)+s.getY(c))/3;r[t(u)?2:e(u,d)].push(a,l,c)}return r.map(o=>{let a=i.clone();return a.setIndex(o),a})}function Qm(i){let e=new rn,t=i?2:1.62,n=i?.45:.33,s={color:1710619,rough:.92},r=-t;e.add(new Fe(.12,.12,t*.62,16),{color:15132386,rough:.35},J(0,-t*.31,0)),e.add(new Fe(.075,.075,t*.5,16),{color:14211806,rough:.12,metal:1},J(0,-t*.75,0)),e.add(new Fe(.045,.045,t*.85,10),{color:13619146,rough:.4},J(0,-t*.36,t*.24,.62)),e.add(new Te(.05,t*.3,.16),Qs,J(0,-t*.66,-.13,.12)),e.add(new Fe(.06,.06,i?.72:.5,12),Qs,J(0,r,0,0,0,Math.PI/2));for(let o of[-1,1]){let a=o*(i?.27:.18),l=i?.26:.18;e.add(new Zi([[n*.55,-l/2],[n*.92,-l/2],[n,-l/3],[n,l/3],[n*.92,l/2],[n*.55,l/2]].map(c=>new Le(c[0],c[1])),36),s,J(a,r,0,0,0,Math.PI/2)),e.add(new Fe(n*.56,n*.56,l*.8,24),{color:12106688,rough:.35,metal:1},J(a,r,0,0,0,Math.PI/2))}if(!i)for(let o of[-1,1])e.add(new Fe(.1,.07,.1,18),{color:16773848,glow:12},J(o*.17,-.55,-.12,Math.PI/2-.15));return e.build()}var xd=[{hinge:new M(0,-1.1,-8.2),main:!1,fold:1.62},{hinge:new M(-4.1,-.6,4.6),main:!0,fold:-1.6},{hinge:new M(4.1,-.6,4.6),main:!0,fold:-1.6}];function jm(){let t=()=>{let f=document.createElement("canvas");return f.width=2048,f.height=4096,f},n=t(),s=t(),r=n.getContext("2d"),o=s.getContext("2d"),a=f=>f*2048,l=f=>(f-vd)/gd*4096,c=7,u=()=>(c=c*16807%2147483647)/2147483647;r.fillStyle="#e4e2db",r.fillRect(0,0,2048,4096),o.fillStyle="rgb(160,110,0)",o.fillRect(0,0,2048,4096);let d=[];for(let f=0;f<4096;)d.push(f),f+=120+u()*190;d.push(4096);for(let f=0;f<d.length-1;f++)for(let v=a(.2);v<a(.8);){let S=90+u()*190,b=214+u()*18;if(r.fillStyle=`rgb(${b},${b-1},${b-6})`,r.fillRect(v,d[f],S,d[f+1]-d[f]),o.fillStyle=`rgb(160,${96+u()*40},0)`,o.fillRect(v,d[f],S,d[f+1]-d[f]),r.strokeStyle="rgba(70,72,78,.55)",r.lineWidth=2,r.strokeRect(v,d[f],S,d[f+1]-d[f]),o.strokeStyle="rgb(60,190,0)",o.lineWidth=4,o.strokeRect(v,d[f],S,d[f+1]-d[f]),u()>.55){r.fillStyle="rgba(60,62,66,.5)";for(let T=10;T<S-8;T+=16)r.fillRect(v+T,d[f]+7,3,3),r.fillRect(v+T,d[f+1]-10,3,3)}v+=S}let p=f=>.245+.03*Math.exp(-f/330)+.012*Math.sin(f/4096*5),h=34;for(let f=0;f<4096;f+=h)for(let v=-h;v<2048+h;v+=h){let S=(v+(f/h&1)*h/2)/2048;if(Math.min(Math.abs(S),Math.abs(1-S))>p(f)&&f>70)continue;let T=20+u()*14+(u()>.96?12:0);r.fillStyle=`rgb(${T},${T},${T+2})`,r.fillRect(S*2048,f,h,h),o.fillStyle=`rgb(150,${150+u()*40},0)`,o.fillRect(S*2048,f,h,h),r.strokeStyle="rgba(105,105,108,.45)",r.lineWidth=1.2,r.strokeRect(S*2048,f,h,h),o.strokeStyle="rgb(70,220,0)",o.lineWidth=2.5,o.strokeRect(S*2048,f,h,h)}for(let f=0;f<260;f++){let v=u()*2048,S=u()*4096*.8,b=120+u()*700,T=r.createLinearGradient(0,S,0,S+b);T.addColorStop(0,`rgba(50,40,30,${u()*.07})`),T.addColorStop(1,"rgba(50,40,30,0)"),r.fillStyle=T,r.fillRect(v,S,4+u()*26,b)}for(let f of[0,1]){let v=S=>a(f?1-S:S);r.fillStyle="#d64a12",r.beginPath(),r.moveTo(v(.318),l(-9.6)),r.lineTo(v(.33),l(-9.6)),r.lineTo(v(.345),l(6)),r.lineTo(v(.41),l(12.4)),r.lineTo(v(.36),l(12.4)),r.lineTo(v(.322),l(6)),r.closePath(),r.fill()}let g=(f,v,S,b,T,_="#22252a")=>{r.save(),r.translate(a(T?1-v:v),l(S)),r.rotate(T?Math.PI/2:-Math.PI/2),r.scale(1,-1),r.scale(4096/gd/158,2048/13.2/158),r.font=`700 ${b}px "B612", "Segoe UI", sans-serif`,r.textAlign="center",r.textBaseline="middle",r.fillStyle=_,r.fillText(f,0,0),r.restore()};for(let f of[!1,!0])g("PETREL",.375,-3.2,118,f),g("SV-01",.38,8.4,62,f),g("RESCUE",.3,-6.9,20,f,"#b83c0c");for(let f of[0,1]){let v=T=>a(f?1-T:T),S=Math.min(v(.288),v(.372)),b=Math.abs(v(.372)-v(.288));r.strokeStyle="#3c3f45",r.lineWidth=5,r.beginPath(),r.roundRect(S,l(-7.35),b,l(-6.35)-l(-7.35),26),r.stroke(),o.strokeStyle="rgb(20,200,0)",o.lineWidth=7,o.beginPath(),o.roundRect(S,l(-7.35),b,l(-6.35)-l(-7.35),26),o.stroke()}let x=(f,v,S)=>{for(let b of[0,1])for(let[T,_]of[[r,v],[o,S?"rgb(150,120,0)":"rgb(130,8,0)"]])T.beginPath(),f.forEach(([y,w],L)=>T[L?"lineTo":"moveTo"](a(b?1-y:y),l(w))),T.closePath(),T.fillStyle=_,T.fill(),S&&(T.strokeStyle=_,T.lineWidth=S,T.lineJoin="round",T.stroke())};x([[.5,-10.55],[.42,-10.42],[.33,-9.75],[.325,-8.05],[.4,-8],[.5,-8.35]],"#141518",22),x([[.494,-10.42],[.43,-10.3],[.405,-9],[.494,-8.75]],"#07090c",0),x([[.42,-10.25],[.352,-9.72],[.348,-9],[.393,-8.95]],"#07090c",0),x([[.386,-8.75],[.347,-8.78],[.345,-8.2],[.39,-8.17]],"#07090c",0);let m=(f,v)=>{let S=new qs(f);return S.flipY=!1,S.anisotropy=8,S.colorSpace=v?zt:Dn,S.wrapS=1e3,S};return{map:m(n,!0),surf:m(s,!1)}}var ru={x:0,y:1.02,z:-8.05},ea={color:3356477,rough:.72},Wr={color:1776928,rough:.85},js={color:10132632,rough:.7},iu={color:10396328,rough:.35,metal:1};function ta(i,e,t,n,s,r){let o=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],a=Math.hypot(o[0],o[1],o[2]),l=Math.atan2(o[0],o[2]),c=-Math.asin(o[1]/a),u=J((e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2).multiply(new Me().makeRotationY(l)).multiply(new Me().makeRotationX(c));i.add(new Te(n,s,a),r,u)}function iS(){let i=new rn,e=[[-1.02,.62,-6.9],[-1.02,.6,-8.35],[-.86,.55,-9.15],[-.42,.52,-9.62],[.42,.52,-9.62],[.86,.55,-9.15],[1.02,.6,-8.35],[1.02,.62,-6.9]],t=[[-.78,1.62,-6.9],[-.74,1.62,-7.95],[-.62,1.58,-8.45],[-.34,1.52,-8.78],[.34,1.52,-8.78],[.62,1.58,-8.45],[.74,1.62,-7.95],[.78,1.62,-6.9]];for(let n=0;n<7;n++)ta(i,e[n],e[n+1],.11,.08,js),ta(i,t[n],t[n+1],.1,.09,js);for(let n of[1,2,3,4,5,6])ta(i,e[n],t[n],n===3||n===4?.05:.075,.05,js);for(let n of[1,2,3,4,5,6])ta(i,e[n],t[n],n===3||n===4?.028:.045,.075,Wr);i.add(new Te(1.56,.05,1.95),js,J(0,1.67,-7.85,.02)),i.add(new Te(2.3,2.6,.06),js,J(0,.4,-6.88)),i.add(new Te(2.3,.05,3),Wr,J(0,-.45,-8.2));for(let n of[-1,1]){i.add(new Te(.06,1.1,1.6),js,J(n*1.07,.06,-7.6)),i.add(new Te(.06,1.1,1.15),js,J(n*.98,0,-8.75,0,n*.28)),i.add(new Te(.4,.5,1.5),ea,J(n*.82,0,-7.85)),i.add(new Te(.36,.02,1.42),Wr,J(n*.82,.26,-7.85));for(let s=0;s<18;s++){let r=n*(.72+s%3*.1),o=-8.4+Math.floor(s/3)*.17;s*7%5<2?i.add(new Fe(.018,.022,.035,14),iu,J(r,.285,o)):i.add(new Te(.055,.02,.04),{color:[16756816,8246176,14673642][s%3],rough:.5,glow:.35},J(r,.275,o))}}i.add(new Te(1.86,.03,.62),Wr,J(0,.605,-9.24,-.16)),i.add(new Te(1.86,.05,.05),Wr,J(0,.655,-8.94)),i.add(new Te(1.8,.5,.05),ea,J(0,.425,-9.03,-.3)),i.add(new Te(1.74,.08,.3),ea,J(0,.15,-8.82,.1));for(let n=0;n<22;n++){let s=-.8+n*.076;i.add(new Te(.03,.012,.05),{color:n%5===0?16751164:13620956,rough:.5,glow:n%5===0?.6:.18},J(s,.198,-8.78,.1))}i.add(new Te(.34,.5,.9),ea,J(0,-.18,-8.55)),i.add(new Te(.62,.05,.7),ea,J(0,1.63,-8.2,.1));for(let n=0;n<35;n++){let s=-.24+n%7*.08,r=-8.45+Math.floor(n/7)*.12;i.add(new Te(.035,.02,.035),{color:[14673642,8246176,16756816][n*5%3],rough:.5,glow:n*11%4?.12:.7},J(s,1.6,r,.1))}for(let n of[-1,1])ta(i,[n*.52,1.5,-8.5],[n*.6,1.52,-7.5],.025,.025,iu);return i.build()}function sS(){let i=new rn;return i.add(new Fe(.05,.065,.05,20),Wr,J(0,.02,0)),i.add(new Fe(.012,.014,.12,12),iu,J(0,.08,0)),i.add(new Fe(.02,.024,.13,16),{color:1316118,rough:.6},J(0,.19,0)),i.add(new Rt(.027,18,12),{color:1316118,rough:.5},J(0,.262,-.006,0,0,0,1,.9,1.25)),i.add(new Fe(.007,.007,.012,10),{color:13777438,rough:.4},J(.008,.288,0)),i.build()}function rS(){let i=new rn;return i.add(new Te(.022,.16,.03),iu,J(0,.08,0)),i.add(new Fe(.024,.024,.11,18),{color:1316118,rough:.55},J(0,.17,0,0,0,Math.PI/2)),i.add(new Fe(.0245,.0245,.02,18),{color:14239759,rough:.45},J(0,.17,0,0,0,Math.PI/2)),i.build()}var e0={w:1536,h:384},su=class{parts;canvas=document.createElement("canvas");ink;tex;inside=new We(.02,.022,.026);m=new Me;base={stick:J(.74,.27,-8.32),lever:J(-.72,.27,-8.3)};glow=new Pe(1,0,0,0);constructor(e){this.canvas.width=e0.w,this.canvas.height=e0.h,this.ink=this.canvas.getContext("2d"),this.tex=new qs(this.canvas),this.tex.colorSpace=zt,this.tex.anisotropy=8;let t=Qn(e,{inside:this.inside,glow:this.glow,both:!0}),n=new rn,s=new Te(1.7,.36,.004),r=s.getAttribute("uv");for(let a=0;a<r.count;a++)(a<16||a>19)&&r.setXY(a,0,0);n.add(s,{color:16777215,rough:.12,glow:1},J(0,.445,-8.997,-.3));let o=Qn(e,{inside:this.inside,glow:this.glow});o.uniforms.tScreen={value:this.tex},o.fragmentShader=o.fragmentShader.replace("uniform vec4 uGlow;","uniform vec4 uGlow; uniform sampler2D tScreen;").replace("vec3 base = vTint;","vec3 base = vec3(.012);").replace("col += vTint * vSurf.z * gl;","vec3 px = texture(tScreen, vUv).rgb; col += px * uGlow.x * .9;"),this.parts=[new Sn(iS(),t),new Sn(sS(),t),new Sn(rS(),t),new Sn(n.build(),o)]}touch(){this.tex.needsUpdate=!0}update(e,t,n){this.glow.x=.05+n,this.inside.setRGB(.13,.137,.15).multiplyScalar(.05+n),this.parts[0].place(e),this.parts[3].place(e),this.parts[1].place(this.m.copy(e).multiply(this.base.stick).multiply(J(0,0,0,t.pitch*.28,-t.yaw*.3,-t.roll*.3))),this.parts[2].place(this.m.copy(e).multiply(this.base.lever).multiply(J(0,0,0,.5-t.throttle*1)))}show(e){for(let t of this.parts)t.show(e,e)}};var na=`
precision highp float;
uniform sampler2D tDepth; uniform vec2 uRes; uniform float uTime;
${$o}
${Ht}
// 1 in front of what is already drawn, fading softly where the two meet
float clear_(float z, float soft){ float d = viewDepth(texture(tDepth, gl_FragCoord.xy / uRes).r); return clamp((d - z) / soft, 0., 1.); }
`,ou=class{scene=new Xi;view;flames=[];plasma;dust;streaks;fire;m=new Me;q=new Oe;v=new M;s=new M;constructor(e,t,n){this.view={...e,uRes:{value:new Le(1,1)},uTime:{value:0}},this.scene.matrixWorldAutoUpdate=!1;let s=new Fe(1,1,1,40,40,!0);s.translate(0,.5,0).rotateX(Math.PI/2);let r=()=>new it({glslVersion:gt,transparent:!0,depthTest:!1,depthWrite:!1,blending:jt,side:Lt,uniforms:{...this.view,uP:{value:new Pe},uC:{value:new M}},vertexShader:"uniform vec4 uP; out vec3 vN, vW; out float s; void main(){ s = position.z; float wide = mix(1. + .5 * s - 1.4 * s * s, 1. + 3.6 * pow(s, .72), uP.y); vec3 p = vec3(position.xy * max(wide, .02), position.z); vec4 w = modelMatrix * vec4(p, 1.); vW = w.xyz; vN = mat3(modelMatrix) * vec3(position.xy, 0.); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`${na}
      uniform vec4 uP; /* power, vacuum 0-1, seed, length in radii */ uniform vec3 uC; in vec3 vN, vW; in float s; out vec4 frag;
      void main(){ float f = abs(dot(normalize(vN), normalize(vW))); float z = -(viewMatrix * vec4(vW, 1.)).z;
        float n = vnoise(vec3(vN.xy * .7, s * 9. - uTime * 26. + uP.z)) * .5 + .75;
        float core = pow(f, mix(3.2, 2.6, uP.y)) * n;
        float fall = pow(1. - s, mix(1.4, 3.4, uP.y)) * smoothstep(0., mix(.015, .05, uP.y), s);
        float rings = mix(1. + 1.5 * pow(.5 + .5 * cos(s * uP.w * 2.4), 6.) * (1. - s), 1., uP.y);
        vec3 c = mix(uC, vec3(1., .95, .9), clamp(core * fall * 1.4 * (1. - uP.y * .7), 0., 1.));
        frag = vec4(c * core * fall * rings * uP.x * mix(7., .8, uP.y) * clear_(z, .6), 1.); }`});for(let m of Km)this.flames.push({mesh:this.own(new Ze(s,r())),at:m.p,r:m.r*.9,main:!0});for(let m of yd)this.flames.push({mesh:this.own(new Ze(s,r())),at:m.clone().setY(m.y-.2),r:.29,main:!1});let o=new lt,a=[t,n].map(m=>m.getAttribute("position")),l=[t,n].map(m=>m.getAttribute("normal")),c=a[0].count,u=new Float32Array((c+a[1].count)*3),d=new Float32Array(u.length);u.set(a[0].array),u.set(a[1].array,c*3),d.set(l[0].array),d.set(l[1].array,c*3),o.setAttribute("position",new tt(u,3)),o.setAttribute("normal",new tt(d,3)),o.setIndex([...Array.from(t.index.array),...Array.from(n.index.array,m=>m+c)]),this.plasma=this.own(new Ze(o,new it({glslVersion:gt,transparent:!0,depthTest:!1,depthWrite:!1,blending:jt,side:Lt,uniforms:{...this.view,uFlow:{value:new M},uHot:{value:0}},vertexShader:`${Ht} uniform vec3 uFlow; uniform float uHot, uTime; out vec3 vN, vW; out float vT, vF; void main(){ float lee = clamp(.35 - dot(normal, uFlow) * -1., 0., 1.); float n = hash13(floor(position * 3.) + floor(uTime * 24.)); vT = lee * (.35 + n); vF = max(-dot(normal, uFlow), 0.); vec3 p = position + normal * .12 - uFlow * -1. * vT * 15. * uHot; vec4 w = modelMatrix * vec4(p, 1.); vW = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`${na} uniform float uHot; in vec3 vN, vW; in float vT, vF; out vec4 frag; void main(){ float z = -(viewMatrix * vec4(vW, 1.)).z; float rim = 1. - abs(dot(normalize(vN), normalize(vW))); vec3 c = mix(vec3(1., .32, .07), vec3(1., .5, .75), clamp(vT, 0., 1.)); float a = vF * vF * (.35 + rim) + rim * exp(-vT * 2.2) * .16 * step(.01, vT); frag = vec4(c * a * uHot * 1.6 * clear_(z - .4, .5), 1.); }`}))),this.dust=this.own(new Ze(new Ki(2,2).rotateX(-Math.PI/2),new it({glslVersion:gt,transparent:!0,depthTest:!1,depthWrite:!1,blending:Ri,side:Lt,uniforms:{...this.view,uDust:{value:new Pe}},vertexShader:"out vec2 q; out vec3 vW; void main(){ q = position.xz; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`${na} uniform vec4 uDust; in vec2 q; in vec3 vW; out vec4 frag; void main(){ float r = length(q), z = -(viewMatrix * vec4(vW, 1.)).z; vec2 d = q / max(r, .001); float n = fbm(vec3(d * 5., r * 7. - uTime * 3.2)) * .8 + fbm(vec3(d * 13., r * 16. - uTime * 6.)) * .4; float a = smoothstep(1., .25, r) * smoothstep(.02, .18, r) * smoothstep(.3, .85, n); frag = vec4(uDust.rgb, a * uDust.a * clear_(z, 2.5)); }`}))),this.fire=this.own(new Ze(new Rt(1,48,32),new it({glslVersion:gt,transparent:!0,depthTest:!1,depthWrite:!1,blending:jt,uniforms:{...this.view,uAge:{value:0}},vertexShader:`${Ht} uniform float uAge; out vec3 vN, vW, vP; void main(){ vP = position; vec3 p = position * (.75 + .5 * fbm(position * 3. + uAge * 2.)); vec4 w = modelMatrix * vec4(p, 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`${na} uniform float uAge; in vec3 vN, vW, vP; out vec4 frag; void main(){ float f = abs(dot(vN, normalize(vW))), n = fbm(vP * 4. + uAge * 3.); vec3 c = mix(vec3(1., .16, .03), vec3(1., .8, .45), smoothstep(.35, .8, n + (1. - uAge) * .4)); frag = vec4(c * smoothstep(uAge * .75, 1., n + .35) * f * pow(1. - uAge, 1.4) * 14. * clear_(-(viewMatrix * vec4(vW, 1.)).z, 6.), 1.); }`})));let p=420,h=new Float32Array(p*6),g=new Float32Array(p*2);for(let m=0;m<p;m++){let f=[Math.random(),Math.random(),Math.random()];h.set([...f,...f],m*6),g[m*2+1]=1}let x=new lt;x.setAttribute("position",new tt(h,3)),x.setAttribute("end",new tt(g,1)),this.streaks=new Ws(x,new it({glslVersion:gt,transparent:!0,depthTest:!1,depthWrite:!1,blending:jt,uniforms:{...this.view,uShift:{value:new M},uTrail:{value:new M},uBox:{value:60},uInk:{value:new Pe}},vertexShader:"in float end; uniform vec3 uShift, uTrail; uniform float uBox; out float a; out vec3 vW; void main(){ vec3 p = (fract(position + uShift) - .5) * uBox; float d = length(p); a = smoothstep(.5, .25, d / uBox) * smoothstep(3., 12., d) * (1. - end * .9); p += uTrail * end; vW = p; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }",fragmentShader:`${na} uniform vec4 uInk; in float a; in vec3 vW; out vec4 frag; void main(){ frag = vec4(uInk.rgb * uInk.a * a * clear_(-(viewMatrix * vec4(vW, 1.)).z, 1.), 1.); }`})),this.own(this.streaks)}own(e){return e.frustumCulled=!1,e.matrixAutoUpdate=!1,e.matrixWorldAutoUpdate=!1,this.scene.add(e),e}shift=new M;update(e,t){this.view.uTime.value=t.time%1e3;let n=Math.max(0,Math.min(1,1-t.pressure/45));for(let l of this.flames){let c=l.main?t.main:t.lift,u=c>.02&&t.own;if(l.mesh.visible=u,!u)continue;let d=l.mesh.material,p=(l.main?7+9*c:3.2+2.5*c)*(1+n*.6)*(t.boost&&l.main?1.35:1)*l.r*(1+.04*Math.sin(t.time*61));this.q.setFromAxisAngle(this.s.set(1,0,0),l.main?0:Math.PI/2),l.mesh.matrixWorld.copy(e).multiply(this.m.compose(l.at,this.q,this.s.set(l.r,l.r,p))),d.uniforms.uP.value.set((.25+c)*(l.main?1:.55),n,l.at.x*3+l.at.z,p/l.r),t.cruise?d.uniforms.uC.value.set(...t.drive==="super"?[1,.35,.8]:t.drive==="fast"?[.6,.4,1]:[.25,.75,1]):d.uniforms.uC.value.set(.3,.5,1)}let s=this.plasma.material;if(this.plasma.visible=t.heat>.01&&t.own,this.plasma.matrixWorld.copy(e),s.uniforms.uFlow.value.copy(t.flow).negate(),s.uniforms.uHot.value=Math.min(1.6,t.heat),this.dust.visible=!!t.ground&&t.lift>.05&&t.ground.height<32,t.ground&&this.dust.visible){let l=t.ground,c=(1-l.height/32)*Math.min(1,t.lift*1.6),u=10+24*c;this.dust.matrixWorld.compose(this.v.copy(l.below).addScaledVector(l.up,.5),this.q.setFromUnitVectors(this.s.set(0,1,0),l.up),this.s.set(u,u,u)),this.dust.material.uniforms.uDust.value.set(l.color.x,l.color.y,l.color.z,c*.85)}if(this.fire.visible=t.blast>0,t.blast>0){let l=1-t.blast,c=8+75*Math.sqrt(l);this.fire.matrixWorld.compose(t.at,this.q.identity(),this.s.set(c,c,c)),this.fire.material.uniforms.uAge.value=l}let r=this.streaks.material,o=Math.min(t.speed,4e3),a=Math.min(1,t.speed/60);this.streaks.visible=t.speed>4,this.v.copy(t.vel).normalize(),this.shift.addScaledVector(this.v,-Math.min(o,700)*t.dt/60);for(let l of["x","y","z"])this.shift[l]-=Math.floor(this.shift[l]);r.uniforms.uShift.value.copy(this.shift),r.uniforms.uTrail.value.copy(this.v).multiplyScalar(.12+Math.min(o,900)*.012),r.uniforms.uInk.value.set(.75,.85,1,a*.1*t.bright)}render(e,t,n){this.view.uRes.value.set(t.width,t.height),e.setRenderTarget(t),e.render(this.scene,n)}};var au=class{hull;rest;legs;cockpit;glow;matrix=new Me;lights=new Pe(1,0,0,0);inside=!1;one=new M(1,1,1);m=new Me;constructor(e,t,n,s){let r=Zm(),o=Jm();this.hull=new Sn(r,Qn(e,{paint:jm(),glow:this.lights})),this.rest=new Sn(o,Qn(e,{glow:this.lights,both:!0}));let a=Qn(e,{glow:this.lights});this.legs=xd.map(l=>new Sn(Qm(l.main),a)),this.cockpit=new su(e),this.glow=new ou(t,r,o);for(let l of[this.hull,this.rest,...this.legs,...this.cockpit.parts])n.children.push(l.mesh),s.children.push(l.shadow)}update(e,t,n,s,r){this.matrix.compose(e,t,this.one);let o=s%1.3<.07||s%1.3>.16&&s%1.3<.21?1:0;this.lights.set(1,r.main,Math.max(r.lift,0),o),this.hull.place(this.matrix),this.rest.place(this.matrix),this.hull.show(!this.inside),this.rest.show(!this.inside);let a=n*n*(3-2*n);this.legs.forEach((l,c)=>{l.show(!this.inside&&n>.02);let u=xd[c];l.place(this.m.copy(this.matrix).multiply(J(u.hinge.x,u.hinge.y+(1-a)*.3,u.hinge.z,(1-a)*u.fold)))}),this.cockpit.show(this.inside)}hide(e){for(let t of[this.hull,this.rest,...this.legs])t.show(!1,!e&&t.shadow.visible);e&&this.cockpit.show(!1)}};var lu=class{workers=[];queue=new Map;running=new Map;nextId=1;onSlopes=()=>{};onError=()=>{};constructor(e,t=Math.max(2,Math.min(5,(navigator.hardwareConcurrency||4)-1))){for(let n=0;n<t;n++){let s=new Worker(e),r={w:s,busy:0};s.onmessage=o=>this.receive(o.data,r),s.onerror=o=>this.onError(o.message),this.workers.push(r)}}addWorld(e){this.workers.forEach((t,n)=>t.w.postMessage({...e,type:"world",slopes:n===0}))}dropWorld(e){for(let t of this.workers)t.w.postMessage({type:"drop",body:e})}request(e,t,n,s,r,o,a,l){let c=this.nextId++;return this.queue.set(c,{msg:{type:e,id:c,body:t,face:n,level:s,x:r,y:o},priority:a,done:l}),c}setPriority(e,t){let n=this.queue.get(e);n&&(n.priority=t)}cancel(e){return this.queue.delete(e)}get waiting(){return this.queue.size+this.running.size}pump(){if(!this.queue.size)return;let e=0;for(let n of this.workers)e+=Math.max(0,3-n.busy);if(!e)return;let t=[...this.queue.values()].sort((n,s)=>n.priority-s.priority).slice(0,e);for(let n of t){let s=this.workers.reduce((r,o)=>o.busy<r.busy?o:r);s.busy++,this.queue.delete(n.msg.id),this.running.set(n.msg.id,{job:n,worker:this.workers.indexOf(s)}),s.w.postMessage(n.msg)}}receive(e,t){if(e.type==="slopes")return this.onSlopes(e);e.type==="error"&&this.onError(e.message);let n=e.id!==void 0?this.running.get(e.id):void 0;n&&(this.running.delete(e.id),t.busy--,n.job.done(e.type==="error"?null:e))}};var rs=(i,e=0)=>i.toLocaleString("en",{minimumFractionDigits:e,maximumFractionDigits:e});function Dt(i){let e=Math.abs(i);return Number.isFinite(i)?e<1e3?`${rs(i,e<10?1:0)} m`:e<1e5?`${rs(i/1e3,1)} km`:e<1e9?`${rs(i/1e3)} km`:e<.1*149597870700?`${rs(i/1e9,2)} million km`:`${rs(i/149597870700,2)} AU`:"open"}function er(i){let e=Math.abs(i);return e<1e3?`${rs(i,e<20?1:0)} m/s`:e<.01*299792458?`${rs(i/1e3,e<1e5?2:0)} km/s`:`${rs(i/299792458,e<299792458?3:2)} c`}function tr(i){return Number.isFinite(i)?(i=Math.max(0,Math.round(i)),i<60?`${i} s`:i<3600?`${Math.floor(i/60)} min ${String(i%60).padStart(2,"0")} s`:i<172800?`${Math.floor(i/3600)} h ${String(Math.floor(i%3600/60)).padStart(2,"0")} min`:`${rs(i/86400,1)} days`):"never"}var cu=(i,e)=>`${Math.abs(i).toFixed(2)}\xB0${i<0?"S":"N"} ${Math.abs(e).toFixed(2)}\xB0${e<0?"W":"E"}`;var _d=new M,t0=new M;function qr(i,e,t,n){let s=i.length(),r=e.lengthSq(),o=i.dot(e);_d.crossVectors(i,e),t0.copy(i).multiplyScalar(r-t/s).addScaledVector(e,-o).divideScalar(t);let a=t0.length(),l=r/2-t/s,c=-t/(2*l),u=_d.length(),d=u>0?Math.acos(Math.max(-1,Math.min(1,_d.dot(n)/u))):0,p=u*u/(t*(1+a));if(l>=0||a>=1)return{a:c,e:a,inc:d,rp:p,ra:1/0,period:1/0,toPeri:o<0?oS(s,o,c,a,t):1/0,toApo:1/0,escaping:!0};let h=Math.sqrt(t/(c*c*c)),g=2*Math.PI/h,x=(1-s/c)/Math.max(a,1e-12),m=o/(Math.max(a,1e-12)*Math.sqrt(t*c)),f=Math.atan2(m,x)-a*m;f<0&&(f+=2*Math.PI);let v=(2*Math.PI-f)/h;return{a:c,e:a,inc:d,rp:p,ra:c*(1+a),period:g,toPeri:v,toApo:(v+g/2)%g,escaping:!1}}function oS(i,e,t,n,s){let r=Math.acosh(Math.max(1,(1-i/t)/n))*Math.sign(e);return Math.abs((n*Math.sinh(r)-r)*Math.sqrt(-(t*t*t)/s))}var dt={hud:"#9dffc4",dim:"rgba(157,255,196,.5)",text:"#eceae4",amber:"#ffb454",red:"#ff5a4a",accent:"#ff7a3c"},Ts=new M,Fi=new M,n0=new Oe;function i0(i,e,t,n){let s=i.overlay,r=Math.min(devicePixelRatio||1,2);(s.width!==Math.round(e*r)||s.height!==Math.round(t*r))&&(s.width=Math.round(e*r),s.height=Math.round(t*r));let o=s.getContext("2d");if(o.setTransform(r,0,0,r,0,0),o.clearRect(0,0,e,t),!n||!i.hudOn||i.loading<1||i.ship.crashed)return;let a=i.ship,l=t/2/Math.tan(i.cam.fov*Ne/2);n0.copy(i.cam.quat).invert();let c=f=>{Ts.copy(f).applyQuaternion(n0);let v=Math.max(1e-6,Math.abs(Ts.z));return[e/2+Ts.x/v*l,t/2-Ts.y/v*l,Ts.z<0]},u=(f,v=0)=>f[2]&&f[0]>-v&&f[0]<e+v&&f[1]>-v&&f[1]<t+v;o.lineWidth=1.5,o.lineCap="round",o.textBaseline="middle",o.shadowColor="rgba(0,0,0,.65)",o.shadowBlur=3;let d=[],p=(f,v,S,b)=>d.some(T=>f<T[0]+T[2]&&f+S>T[0]&&v<T[1]+T[3]&&v+b>T[1])?!1:(d.push([f,v,S,b]),!0);if(i.view==="scope"){o.font="13px B612, sans-serif",o.textAlign="center",o.fillStyle="rgba(236,234,228,.82)",i.world.visuals.forEach(f=>{let v=c(Fi.copy(f.rel).normalize());u(v,-20)&&Math.hypot(v[0]-e/2,v[1]-t/2)<t*.43&&f.px<t*.09&&p(v[0]-30,v[1]+Math.max(6,f.px)+6,60,16)&&o.fillText(f.def.name,v[0],v[1]+Math.max(6,f.px)+15)}),o.shadowBlur=0;return}let h=a.keep&&i.target?.kind==="orbit"?null:i.target;if(h){let f=i.bearing(h,Fi),v=c(Fi),S=h.kind==="body"?Math.asin(Math.min(1,K[h.body].radius/Math.max(f,1)))*l:0;if(o.strokeStyle=o.fillStyle=dt.accent,o.font="700 13px B612, sans-serif",u(v)&&S<t*.6){let b=ne(S*1.15+6,13,t*.45),T=Math.min(9,b*.5);o.beginPath();for(let[P,F]of[[-1,-1],[1,-1],[1,1],[-1,1]])o.moveTo(v[0]+P*b,v[1]+F*(b-T)),o.lineTo(v[0]+P*b,v[1]+F*b),o.lineTo(v[0]+P*(b-T),v[1]+F*b);o.stroke();let _=`${h.name}  ${Dt(Math.max(0,f-(h.kind==="body"?K[h.body].radius:0)))}`,y=o.measureText(_).width,w=ne(v[0]-y/2,8,e-y-8),L=v[1]+b+15>t-90?v[1]-b-14:v[1]+b+15;p(w-4,L-10,y+8,20),p(v[0]-b,v[1]-b,b*2,b*2),o.textAlign="left",o.fillText(_,w,L)}else if(!u(v)){let b=Ts.x,T=-Ts.y,_=Math.hypot(b,T)||1;b/=_,T/=_;let y=e/2+b*Math.min(e*.36,t*.6),w=t*.47+T*t*.25;o.save(),o.translate(y,w),o.rotate(Math.atan2(T,b)),o.beginPath(),o.moveTo(12,0),o.lineTo(-5,-8),o.lineTo(-1,0),o.lineTo(-5,8),o.closePath(),o.fill(),o.restore(),o.textAlign="center",o.fillText(h.name,ne(y,60,e-60),w+(T>.5?-20:20))}}let g=a.mode==="main"&&(a.around.alt>4e4||!a.body.air)&&a.around.agl>15e3,x=a.mate?Fi.copy(a.vel).sub(a.mate.vel):g?Fi.copy(a.vel):Fi.copy(a.around.surfaceVel),m=x.length();if(!a.light&&!a.landed&&m>(a.mate?.15:1.5)){x.divideScalar(m),o.strokeStyle=dt.hud;let f=c(x);if(u(f)&&(o.beginPath(),o.arc(f[0],f[1],7,0,7),o.moveTo(f[0]-7,f[1]),o.lineTo(f[0]-16,f[1]),o.moveTo(f[0]+7,f[1]),o.lineTo(f[0]+16,f[1]),o.moveTo(f[0],f[1]-7),o.lineTo(f[0],f[1]-13),o.stroke()),f=c(x.negate()),u(f)){o.beginPath(),o.arc(f[0],f[1],7,0,7);for(let v of[.8,2.36,3.93,5.5])o.moveTo(f[0],f[1]),o.lineTo(f[0]+Math.cos(v)*7,f[1]+Math.sin(v)*7);o.stroke()}}if(!a.landed){let f=c(Fi.copy(a.forward));u(f)&&(o.strokeStyle=dt.hud,o.beginPath(),o.moveTo(f[0]-15,f[1]),o.lineTo(f[0]-7,f[1]),o.lineTo(f[0],f[1]+6),o.lineTo(f[0]+7,f[1]),o.lineTo(f[0]+15,f[1]),o.stroke())}if(i.view!=="chase"&&a.around.alt<3e5&&a.body.kind!=="star"){let f=a.around.up,v=Fi.copy(a.forward),S=v.clone().addScaledVector(f,-v.dot(f));if(S.lengthSq()>.01){S.normalize();let b=S.clone().cross(f);o.font='11px "B612 Mono", monospace',o.fillStyle=o.strokeStyle=dt.dim,o.textAlign="left",o.lineWidth=1.2;for(let T=-80;T<=80;T+=10){let _=S.clone().multiplyScalar(Math.cos(T*Ne)).addScaledVector(f,Math.sin(T*Ne)),y=T===0?.2:.075,w=T===0?.05:.035,L=[-y,-w,w,y].map(P=>c(Ts.copy(_).addScaledVector(b,P).normalize().clone()));L.every(P=>u(P,200))&&(o.setLineDash(T<0?[5,4]:[]),o.beginPath(),o.moveTo(L[0][0],L[0][1]),o.lineTo(L[1][0],L[1][1]),o.moveTo(L[2][0],L[2][1]),o.lineTo(L[3][0],L[3][1]),o.stroke(),T&&o.fillText(String(T),L[3][0]+6,L[3][1]))}o.setLineDash([])}}if(i.settings.labels&&!a.around.depth){o.font="12px B612, sans-serif",o.textAlign="left",o.lineWidth=1;let f=a.body,v=i.world.visuals.map((S,b)=>({b:S,i:b})).filter(({b:S,i:b})=>b!==a.ref&&S.px<60&&(!S.def.parent||S.def.parent==="sun"||S.def.parent===f.id||S.def.parent===f.parent&&f.parent!=="sun"||S.px>1.5)&&!(h?.kind==="body"&&h.body===b)).sort((S,b)=>b.b.px-S.b.px);for(let{b:S,i:b}of v){let T=c(Fi.copy(S.rel).normalize());if(!u(T)||b===0)continue;let _=i.world.visuals[a.ref],y=_.rel.length(),w=_.rel.dot(Fi)/y;if(S.dist>y&&w>0&&Math.sqrt(1-Math.min(1,w*w))*y<_.def.radius)continue;let L=o.measureText(S.def.name).width,P=Math.max(5,S.px+4);p(T[0]+P,T[1]-9,L+10,18)&&(o.strokeStyle="rgba(236,234,228,.45)",o.fillStyle="rgba(236,234,228,.78)",o.beginPath(),o.arc(T[0],T[1],P,-.7,.7),o.stroke(),o.fillText(S.def.name,T[0]+P+6,T[1]))}}if(i.settings.constellations&&!a.around.depth&&a.around.density<.05){o.font="11px B612, sans-serif",o.fillStyle="rgba(170,196,255,.6)",o.textAlign="center";for(let f of i.world.stars.constellations){let v=c(f.dir);u(v)&&o.fillText(f.name,v[0],v[1])}o.fillStyle="rgba(236,234,228,.55)",o.textAlign="left";for(let f of i.world.stars.names){let v=c(f.dir);u(v)&&p(v[0]+6,v[1]-7,60,14)&&o.fillText(f.name,v[0]+7,v[1])}}o.shadowBlur=0}var bd=0,ia=new M,s0=new M,r0=new M;function o0(i){if(i.now-bd<.08&&i.now>=bd)return;bd=i.now;let e=i.model.cockpit.ink,t=i.ship,n=t.around,s=384;e.setTransform(1,0,0,1,0,0),e.fillStyle="#020605",e.fillRect(0,0,1536,s);let r=(v,S,b,T,_=dt.hud,y="left",w=!1)=>{e.font=`${w?700:400} ${T}px "B612 Mono", monospace`,e.fillStyle=_,e.textAlign=y,e.textBaseline="alphabetic",e.fillText(v,S,b)};for(let v=0;v<3;v++)e.strokeStyle="#17382a",e.lineWidth=3,e.strokeRect(v*512+10,10,492,s-20);let o=(v,S,b,T=dt.hud)=>{r(S,34,62+v*56,24,"#5d8f76"),r(b,478,62+v*56,34,T,"right",!0)};o(0,"SPEED",er(t.light?t.cruiseSpeed:t.mate?i.closing():n.alt>1e5&&t.mode==="main"?t.vel.length():n.vSurf)),o(1,"HEIGHT",Dt(Math.max(0,t.groundKnown?n.agl-3:n.alt))),o(2,"CLIMB",er(t.light?0:n.climb),n.climb<-30&&n.agl<3e3?dt.red:dt.hud),o(3,"FORCE",`${t.gForce.toFixed(1)} g`,t.gForce>5?dt.amber:dt.hud),o(4,"SKIN",`${Math.round(t.skin-273)} \xB0C`,t.skin>1700?dt.red:t.skin>1100?dt.amber:dt.hud),o(5,"HULL",`${Math.round(t.hullHealth)} %`,t.hullHealth<40?dt.red:dt.hud);let a=768,l=176,c=142;ia.copy(n.up),s0.copy(t.forward),r0.set(1,0,0).applyQuaternion(t.quat);let u=Math.asin(ne(s0.dot(ia),-1,1)),d=Math.atan2(-r0.dot(ia),t.upAxis.dot(ia));e.save(),e.beginPath(),e.arc(a,l,c,0,7),e.clip(),e.translate(a,l),e.rotate(-d);let p=c/(45*Ne),h=u*p;e.fillStyle="#1c5f9c",e.fillRect(-c,-c*4+h,c*2,c*4),e.fillStyle="#6a4322",e.fillRect(-c,h,c*2,c*4),e.strokeStyle=e.fillStyle="#f2f0ea",e.lineWidth=3,e.beginPath(),e.moveTo(-c,h),e.lineTo(c,h),e.stroke(),e.lineWidth=2,e.font='16px "B612 Mono", monospace',e.textAlign="left";for(let v=-80;v<=80;v+=10)if(v){let S=h-v*Ne*p,b=v%20?18:36;e.beginPath(),e.moveTo(-b,S),e.lineTo(b,S),e.stroke(),v%20||e.fillText(String(Math.abs(v)),b+8,S+6)}e.restore(),e.strokeStyle=dt.accent,e.lineWidth=5,e.beginPath(),e.moveTo(a-70,l),e.lineTo(a-26,l),e.lineTo(a,l+20),e.lineTo(a+26,l),e.lineTo(a+70,l),e.stroke(),e.strokeStyle="#2b4a3c",e.lineWidth=4,e.beginPath(),e.arc(a,l,c,0,7),e.stroke(),r(nr[t.mode].toUpperCase(),540,352,22,dt.hud,"left",!0),r(i.pilot.on?"AUTOPILOT":sa[t.hold].toUpperCase(),1e3,352,20,i.pilot.on?dt.amber:"#5d8f76","right"),e.strokeStyle="#2b4a3c",e.lineWidth=2,e.strokeRect(544,40,26,262);let g=ne(t.fx.boost?1:t.throttle,0,1);e.fillStyle=t.fx.boost?dt.amber:dt.hud,e.fillRect(547,40+259*(1-g)+3,20,256*g),r(`L${t.level[t.mode]}`,557,326,20,dt.hud,"center",!0);let x=1194,m=186,f=t.body;if(r(f.name.toUpperCase(),1048,50,24,dt.hud,"left",!0),f.kind!=="star"&&!t.light&&!n.depth){let v=qr(t.pos,t.vel,f.gm,ia),S=v.escaping||v.ra>f.radius*400?t.pos.length()*1.6:v.ra,b=118/Math.max(S,f.radius*1.02);e.fillStyle="#143326",e.strokeStyle="#2f7a58",e.lineWidth=2,e.beginPath(),e.arc(x,m,f.radius*b,0,7),e.fill(),e.stroke();let T=v.e,_=v.rp*(1+T),y=t.pos.dot(t.vel),w=t.pos.length(),L=ne((_/w-1)/Math.max(T,1e-6),-1,1),P=(y<0?-1:1)*Math.acos(L);if(t.landed)r("ON THE GROUND",1048,350,22,"#5d8f76");else{e.strokeStyle=dt.hud,e.lineWidth=2.5,e.beginPath();let F=!1;for(let C=0;C<=180;C++){let U=-Math.PI+C/180*Math.PI*2,B=1+T*Math.cos(U),V=_/B;if(B<=.02||V*b>176){F=!1;continue}let O=x+Math.cos(U)*V*b,G=m-Math.sin(U)*V*b;F?e.lineTo(O,G):e.moveTo(O,G),F=!0}e.stroke(),e.fillStyle=dt.accent,e.beginPath(),e.arc(x+Math.cos(P)*w*b,m-Math.sin(P)*w*b,7,0,7),e.fill();let D=(C,U,B,V=dt.hud)=>{r(U,1510,86+C*66,18,"#5d8f76","right"),r(B,1510,112+C*66,22,V,"right",!0)};D(0,"HIGHEST",v.escaping?"escaping":Dt(v.ra-f.radius)),D(1,"LOWEST",v.rp<f.radius?"ground":Dt(v.rp-f.radius),v.rp<f.radius?dt.amber:dt.hud),D(2,"ONE TURN",tr(v.period))}}else n.depth?(r(n.depth.layer.toUpperCase(),1048,100,22,dt.amber,"left",!0),r(`${Math.round(n.depth.kelvin-273).toLocaleString("en")} \xB0C`,1048,140,24),r(`${Dt(n.inside*f.radius)} to centre`,1048,176,20,"#5d8f76")):t.light&&(r(nr[t.mode].toUpperCase(),1048,100,22,dt.amber,"left",!0),r(t.limitedBy?`slowed by ${t.limitedBy}`:"free space",1048,136,20,"#5d8f76"));i.target&&(r(i.target.name.toUpperCase(),1048,326,20,dt.accent,"left",!0),r(Dt(i.reach(i.target)),1048,356,24,dt.accent,"left",!0)),i.model.cockpit.touch()}var an={color:14079697,rough:.5},jn={color:8685452,rough:.55},ra={color:2434859,rough:.7},Bn={color:10791086,rough:.35,metal:1},uu={color:12945973,rough:.3,metal:1},a0={color:14239759,rough:.5},Md={color:858687,rough:.14,metal:.25},Sd={color:16767392,rough:.2,glow:3.2},l0=(i,e)=>new Zi([[0,-e/2-i*.28],[i*.45,-e/2-i*.22],[i*.8,-e/2-i*.06],[i,-e/2+i*.14],[i,e/2-i*.14],[i*.8,e/2+i*.06],[i*.45,e/2+i*.22],[0,e/2+i*.28]].map(t=>new Le(t[0],t[1])),36);function aS(i,e,t,n){let s=Math.round((t-e)/(n*1.4)),r=(t-e)/s;for(let o of[-n/2,n/2])for(let a of[-n/2,n/2])i.add(new Te(t-e,.14,.14),Bn,J((e+t)/2,o,a));for(let o=0;o<=s;o++)for(let a of[-1,1])i.add(new Te(.1,n,.1),Bn,J(e+o*r,0,a*n/2)),i.add(new Te(.1,.1,n),Bn,J(e+o*r,a*n/2,0)),o<s&&i.add(new Te(Math.hypot(r,n),.08,.08),Bn,J(e+(o+.5)*r,0,a*n/2,0,0,Math.atan2(n,r)*(o%2?1:-1)))}function lS(i,e,t,n,s,r){let o=Math.round(s/2.6);i.add(new Te(.16,s,.16),Bn,J(e,t+s/2,n));for(let a of[-1,1])for(let l=0;l<o;l++)i.add(new Te(r,s/o-.12,.05),Md,J(e+a*(r/2+.22),t+(l+.5)*(s/o),n)),i.add(new Te(r,.07,.07),uu,J(e+a*(r/2+.22),t+l*(s/o),n))}var hu={x:0,y:-13.5,z:-16};function c0(){let i=new rn;aS(i,-52,52,4.2);for(let t of[-46,-31,31,46]){lS(i,t,3,0,33,5.4),i.add(new Te(1,1,1),uu,J(t,2.6,0));for(let n of[1]){i.add(new Te(.16,33,.16),Bn,J(t,-3-33/2,0));for(let o of[-1,1])for(let a=0;a<12;a++)i.add(new Te(5.4,33/12-.12,.05),Md,J(t+o*2.92*n,-3-(a+.5)*(33/12),0))}}for(let t of[-15,15])for(let n=0;n<5;n++)i.add(new Te(3.1,.06,13),{color:15658730,rough:.35},J(t+(n-2)*3.3,2.6,9.6,.04*(n%2?1:-1)));let e=(t,n,s,r,o,a,l=Math.PI/2,c=0)=>{i.add(l0(r,o),a,J(t,n,s,l,0,c)),i.add(new Yn(r*1.01,.07,6,40),jn,J(t,n,s,l-Math.PI/2,c?Math.PI/2:0,0))};e(0,-5.4,-6,2.3,12,an),e(0,-5.4,8.5,2.3,13,an),e(0,-5.4,-19,2,11,uu),e(0,-5.4,22,2.1,11,an),e(9.6,-5.4,.5,2.1,12,an,0,Math.PI/2),e(-9.6,-5.4,.5,2.1,12,an,0,Math.PI/2),e(0,1.4,-11,2.2,6,an,0),i.add(new Rt(2.4,30,18),an,J(0,-5.4,.5)),i.add(new Fe(.7,.7,5,20),Bn,J(0,-2,.5));for(let[t,n,s]of[[2.32,-5,-8],[2.32,-5,-5],[2.32,-5,7],[2.32,-5,10],[-2.32,-5,-8],[-2.32,-5,-5],[-2.32,-5,7],[-2.32,-5,10]])i.add(new Te(.1,.5,.8),Sd,J(t,n,s));i.add(new Fe(1.5,1.1,1,8),jn,J(0,-8.1,8.5)),i.add(new Fe(1,.75,.5,8),Sd,J(0,-8.75,8.5)),i.add(new Fe(.95,1.05,2.4,30),jn,J(0,-8.4,-20.4)),i.add(new Yn(.95,.12,10,40),Bn,J(0,-9.65,-20.4,Math.PI/2));for(let t=0;t<8;t++){let n=t/8*Math.PI*2;i.add(new Te(.14,.1,.14),{color:4259728,rough:.5,glow:14},J(Math.cos(n)*1.35,-9.5,-20.4+Math.sin(n)*1.35))}i.add(new Yn(26,1.3,14,90,Math.PI*1.35),an,J(0,0,31,0,0,.5)),i.add(new Fe(1,1,8,20),jn,J(0,0,28,Math.PI/2));for(let t=0;t<4;t++)i.add(new Fe(.4,.4,25,12),Bn,J(Math.cos(.5+t*1.35)*12.6,Math.sin(.5+t*1.35)*12.6,31,0,0,.5+t*1.35-Math.PI/2));i.add(new Rt(1.7,26,10,0,6.3,0,.85),an,J(4,4.6,-3,2.6)),i.add(new Fe(.1,.1,3,8),Bn,J(4,3.4,-3));for(let[t,n]of[[-53,16719888],[53,2162528]])i.add(new Rt(.3,12,8),{color:n,glow:22,lamp:3},J(t,0,0));return i.build()}function u0(){let i=new rn,e=14;i.add(new Fe(23,24.5,e,64),{color:7829626,rough:.9},J(0,.25-e/2,0)),i.add(new Fe(20.5,20.5,.04,64),{color:4934992,rough:.92},J(0,.26,0)),i.add(new Yn(17,.35,4,72),{color:15263455,rough:.8},J(0,.24,0,Math.PI/2,0,0,1,1,.3));for(let[o,a,l,c]of[[-3.2,0,1.1,11],[3.2,0,1.1,11],[0,0,6,1.1]])i.add(new Te(l,.05,c),{color:15263455,rough:.8},J(o,.27,a));for(let o=0;o<20;o++){let a=o/20*Math.PI*2;i.add(new Fe(.16,.2,.3,10),ra,J(Math.cos(a)*21.8,.4,Math.sin(a)*21.8)),i.add(new Rt(.15,10,8),{color:o%5?16757333:6356890,glow:16},J(Math.cos(a)*21.8,.6,Math.sin(a)*21.8))}let t=(o,a,l)=>{i.add(new Fe(l,l*1.02,e,44,1,!0),jn,J(o,1.4-e/2,a)),i.add(new Rt(l,44,16,0,Math.PI*2,0,Math.PI/2),an,J(o,1.4,a,0,0,0,1,.72,1));for(let c=0;c<10;c++){let u=c/10*Math.PI*2+.2;i.add(new Te(.16,.8,1.2),Sd,J(o+Math.cos(u)*l,.85,a+Math.sin(u)*l,0,-u)),i.add(new Te(.12,.12,l*.95),a0,J(o,1.42+l*.7,a,0,u))}};t(47,-12,9),t(66,6,7),t(46,14,6);let n=(o,a,l,c)=>i.add(new Fe(1.5,1.5,Math.hypot(l-o,c-a),22),an,J((o+l)/2,1.2,(a+c)/2,Math.PI/2,0,-Math.atan2(l-o,c-a)));n(47,-12,66,6),n(47,-12,46,14),n(22,-4,39,-10),i.add(new Fe(.18,.5,26,10),Bn,J(58,12,-20));for(let o=0;o<5;o++)i.add(new Te(3-o*.45,.1,.1),Bn,J(58,6+o*4,-20));i.add(new Rt(.3,10,8),{color:16719888,glow:26,lamp:3},J(58,25.2,-20)),i.add(new Rt(4.4,32,12,0,6.3,0,.95),an,J(76,8.4,-16,2.3,.5)),i.add(new Fe(.5,1.2,18,14),jn,J(76,-2,-16));for(let o=0;o<4;o++)i.add(l0(2,7),o%2?an:uu,J(30+o*5.2,2.4,32)),i.add(new Te(4.4,12,4.4),jn,J(30+o*5.2,-6.6,32));for(let o=0;o<4;o++)for(let a=0;a<6;a++){let l=-44-o*9,c=-22+a*8.6;i.add(new Te(4.2,.08,7.4),Md,J(l,2.6,c,0,0,.5)),i.add(new Fe(.12,.12,12,8),Bn,J(l,-3.5,c))}let s=J(26,.75,-17,0,.6),r=(o,a,l,c=0,u=0,d=0)=>s.clone().multiply(J(o,a,l,c,u,d));i.add(new Te(2.3,1.5,4.2),an,r(0,1.35,0)),i.add(new Te(2.1,.8,.1),ra,r(0,1.65,-2.12)),i.add(new Te(2.5,.2,5),ra,r(0,.5,0)),i.add(new Te(2.32,.2,4.22),a0,r(0,1.05,0));for(let o of[-1.35,1.35])for(let a of[-1.7,0,1.7])i.add(new Fe(.62,.62,.42,22),ra,r(o,.1,a,0,0,Math.PI/2));return i.add(new Fe(.2,.2,.1,14),{color:16773328,glow:12},r(-.7,1.05,-2.15,Math.PI/2)),i.add(new Fe(.2,.2,.1,14),{color:16773328,glow:12},r(.7,1.05,-2.15,Math.PI/2)),i.build()}function h0(){let i=new rn,e=88;for(let t of[-5,5])for(let n of[-5,5])i.add(new Te(.8,e+10,.8),{color:10238498,rough:.7},J(t,e/2-5,n));for(let t=4;t<e;t+=7){for(let n of[-5,5])i.add(new Te(10,.45,.45),jn,J(0,t,n)),i.add(new Te(.45,.45,10),jn,J(n,t,0)),i.add(new Te(12.2,.25,.25),jn,J(0,t+3.5,n,0,0,.61));i.add(new Te(9.6,.12,9.6),ra,J(0,t,0))}return i.add(new Fe(.15,.7,24,12),an,J(0,e+12,0)),i.add(new Rt(.5,10,8),{color:16719888,glow:26,lamp:3},J(0,e+24,0)),i.add(new Te(17,1.3,1.6),jn,J(-12,58,0)),i.add(new xo(4.4,5,24),jn,J(40,70,40)),i.add(new Fe(4.4,4.4,16,30),an,J(40,60,40)),i.add(new Fe(1.4,2.6,60,20),an,J(40,24,40)),i.build()}var gn=at.earth,cS=42e4,oa=K[gn].radius+cS,wd=Math.sqrt(K[gn].gm/oa**3),Td=51.6*Ne,du=140*Ne,d0=ci(Math.cos(du),Math.sin(du),0),f0=ci(-Math.sin(du)*Math.cos(Td),Math.cos(du)*Math.cos(Td),Math.sin(Td));function $r(i,e,t){let n=wd*i%(Math.PI*2),s=Math.cos(n),r=Math.sin(n);e.copy(d0).multiplyScalar(s*oa).addScaledVector(f0,r*oa),t.copy(d0).multiplyScalar(-r*oa*wd).addScaledVector(f0,s*oa*wd)}var p0=22.5,Ad=new Me,ir=new M,Ed=new M,Rd=new Oe,m0=new M(1,1,1),Xr={h:0,size:0},fu=class{pos=new M;vel=new M;quat=new Oe;hub=null;bases;glow=new Pe(1,0,0,0);shared;scene;shade;constructor(e,t,n){this.shared=e,this.scene=t,this.shade=n,this.bases=Nn.filter(s=>s.base).map(s=>{let r=Di(s.lat,s.lon),o=new M(0,1,0).addScaledVector(r,-r.y).normalize(),a=o.clone().cross(r);return{site:s,body:at[s.body],dir:r,turn:new Oe().setFromRotationMatrix(new Me().makeBasis(a,r,o.negate())),h:0,size:1e9,parts:[]}})}add(e){return this.scene.children.push(e.mesh),this.shade.children.push(e.shadow),e}pad(e,t,n){for(let s of this.bases)s.body!==e||s.size>1e8||(ir.copy(t).normalize(),ir.dot(s.dir)<.99999*Math.cos(p0/K[e].radius))||ir.sub(s.dir).length()*K[e].radius<p0&&(n.h=s.h,n.normal.copy(s.dir))}update(e,t,n,s,r){this.glow.w=r%1.6<.12?1:0,$r(t,this.pos,this.vel);let o=ir.copy(this.pos).normalize(),a=Ed.copy(this.vel).normalize();this.quat.setFromRotationMatrix(Ad.makeBasis(o.clone().cross(a).negate(),o,a.clone().negate()));let l=ir.copy(s(gn)).add(this.pos),c=l.length();c<8e4&&!this.hub&&(this.hub=this.add(new Sn(c0(),Qn(this.shared,{glow:this.glow})))),this.hub&&(this.hub.show(c<9e4,c<200),this.hub.place(Ad.compose(l,this.quat,m0)));for(let u of this.bases){let d=n(u.body),p=K[u.body].radius,h=ir.copy(u.dir).multiplyScalar(p).applyQuaternion(e.rot[u.body]).add(s(u.body)).length(),g=!!d&&h<3e4;if(g&&d.groundAt(Ed.copy(u.dir).multiplyScalar(p),Xr)>=0&&Xr.size<600&&Xr.size<u.size*.99){u.size=Xr.size;let m=-1e9,f=new M(1,0,0).applyQuaternion(u.turn),v=new M(0,0,1).applyQuaternion(u.turn);for(let S=0;S<33;S++){let b=S*2.4,T=24*Math.sqrt(S/32);d.groundAt(Ed.copy(u.dir).multiplyScalar(p).addScaledVector(f,Math.cos(b)*T).addScaledVector(v,Math.sin(b)*T),Xr)>=0&&(m=Math.max(m,Xr.h))}u.h=m+.32}let x=g&&u.size<1e8;if(x&&!u.parts.length){let m=Qn(this.shared,{glow:this.glow,both:!0});u.parts.push(this.add(new Sn(u0(),m))),u.site.id==="ksc"&&u.parts.push(this.add(new Sn(h0(),m)))}u.parts.length&&(Rd.copy(e.rot[u.body]).multiply(u.turn),u.parts.forEach((m,f)=>{m.show(x,x&&h<9e3);let v=f?new M(-30,0,-62):new M;m.place(Ad.compose(ir.copy(u.dir).multiplyScalar(p+u.h-.27).applyQuaternion(e.rot[u.body]).add(s(u.body)).add(v.applyQuaternion(Rd)),Rd,m0))}))}}};var pu=class{ctx=null;out;musicOut;noise;loops={};next=0;chord=0;volume=.7;music=!0;start(){if(this.ctx){this.ctx.resume();return}try{this.ctx=new AudioContext}catch{return}let e=this.ctx,t=e.createDynamicsCompressor();this.out=e.createGain(),this.out.connect(t),t.connect(e.destination),this.musicOut=e.createGain(),this.musicOut.gain.value=0,this.musicOut.connect(this.out),this.noise=e.createBuffer(1,e.sampleRate*3,e.sampleRate);let n=this.noise.getChannelData(0);for(let r=0,o=0;r<n.length;r++){let a=Math.random()*2-1;o=.985*o+.12*a,n[r]=o+a*.12}let s=(r,o,a,l,c)=>{let u=e.createGain(),d=e.createBiquadFilter(),p=e.createBufferSource();u.gain.value=0,d.type=o,d.frequency.value=a,d.Q.value=l,p.buffer=this.noise,p.loop=!0,p.connect(d),d.connect(u),u.connect(this.out),p.start(0,Math.random()*2);let h;if(c){h=e.createOscillator(),h.type=c[0],h.frequency.value=c[1];let g=e.createGain();g.gain.value=.16,h.connect(g),g.connect(d),h.start()}this.loops[r]={gain:u,filter:d,osc:h}};s("main","lowpass",260,.6,["sawtooth",42]),s("lift","bandpass",620,.7,["sawtooth",96]),s("rcs","highpass",2600,.5),s("wind","bandpass",480,.5),s("drive","lowpass",420,6,["triangle",58]),s("cabin","lowpass",180,.4)}suspend(e){this.ctx&&(e?this.ctx.suspend():this.ctx.resume())}update(e){let t=this.ctx;if(!t)return;let n=t.currentTime,s=(o,a,l,c)=>{let u=this.loops[o];u.gain.gain.setTargetAtTime(e.quiet?0:a,n,.06),l&&u.filter.frequency.setTargetAtTime(l,n,.08),c&&u.osc?.frequency.setTargetAtTime(c,n,.1)};this.out.gain.setTargetAtTime(this.volume,n,.05);let r=e.inside?.75:.45+.55*e.air;s("main",e.main*.85*r,90+e.main*(140+520*e.air),34+e.main*20),s("lift",e.lift*.3*r,380+e.lift*420,82+e.lift*40),s("rcs",e.rcs*.05*r),s("wind",e.wind*.55,300+e.wind*900),s("drive",e.drive*.4,260+e.pitch*900,44+e.pitch*90),s("cabin",.07*(e.inside?1:.35)),this.musicOut.gain.setTargetAtTime(this.music?.12:0,n,1.5),this.music&&n>this.next&&this.pad(n)}pad(e){let t=this.ctx,n=[[110,164.8,246.9,329.6],[98,146.8,220,370],[82.4,164.8,207.7,311.1],[123.5,185,246.9,293.7],[73.4,146.8,220,329.6]],s=n[this.chord++%n.length];this.next=e+9,s.forEach((r,o)=>{let a=t.createOscillator(),l=t.createOscillator(),c=t.createGain(),u=t.createBiquadFilter();a.type="triangle",l.type="sine",a.frequency.value=r,l.frequency.value=r*1.004,u.type="lowpass",u.frequency.value=700,c.gain.setValueAtTime(0,e),c.gain.linearRampToValueAtTime(.16/(1+o*.35),e+3.5+o*.4),c.gain.linearRampToValueAtTime(0,e+12.5),a.connect(u),l.connect(u),u.connect(c),c.connect(this.musicOut),a.start(e),l.start(e),a.stop(e+13),l.stop(e+13)})}tone(e,t=.09,n=.12,s="sine",r=1){let o=this.ctx;if(!o)return;let a=o.createOscillator(),l=o.createGain(),c=o.currentTime;a.type=s,a.frequency.setValueAtTime(e,c),a.frequency.exponentialRampToValueAtTime(e*r,c+t),l.gain.setValueAtTime(n,c),l.gain.exponentialRampToValueAtTime(8e-4,c+t),a.connect(l),l.connect(this.out),a.start(c),a.stop(c+t+.02)}click(){this.tone(1150,.04,.06)}good(){this.tone(660,.16,.1),setTimeout(()=>this.tone(990,.3,.1),120)}bad(){this.tone(220,.22,.14,"square")}alarm(){this.tone(880,.12,.1,"square"),setTimeout(()=>this.tone(660,.12,.1,"square"),140)}thump(e){this.burst(.25+ne(e,0,1)*.5,160,ne(.15+e*.7,0,1)),this.tone(70,.3,.3*ne(e+.3,0,1),"sine",.5)}boom(){this.burst(2.6,420,1),this.tone(60,1.6,.6,"sine",.35)}burst(e,t,n){let s=this.ctx;if(!s)return;let r=s.createBufferSource(),o=s.createGain(),a=s.createBiquadFilter(),l=s.currentTime;r.buffer=this.noise,a.type="lowpass",a.frequency.setValueAtTime(t*3,l),a.frequency.exponentialRampToValueAtTime(t*.5,l+e),o.gain.setValueAtTime(n,l),o.gain.exponentialRampToValueAtTime(.001,l+e),r.connect(a),a.connect(o),o.connect(this.out),r.start(l),r.stop(l+e)}};var Yr={faster:"KeyW",slower:"KeyS",yawLeft:"KeyA",yawRight:"KeyD",rollLeft:"KeyQ",rollRight:"KeyE",noseUp:"ArrowDown",noseDown:"ArrowUp",turnLeft:"ArrowLeft",turnRight:"ArrowRight",up:"Space",down:"KeyC",slideLeft:"KeyZ",slideRight:"KeyR",boost:"ShiftLeft",cut:"KeyX",hover:"KeyH",cruise:"KeyJ",gear:"KeyG",land:"KeyL",autopilot:"KeyP",hold:"KeyF",view:"KeyV",map:"KeyM",next:"KeyT",engine1:"Digit1",engine2:"Digit2",engine3:"Digit3",engine4:"Digit4",engine5:"Digit5",scope:"KeyB",orbit:"KeyO",pauseTime:"KeyK",warpUp:"Period",warpDown:"Comma",help:"F1"},g0=new Map([["Space","Space"],["ShiftLeft","Shift"],["ArrowUp","\u2191"],["ArrowDown","\u2193"],["ArrowLeft","\u2190"],["ArrowRight","\u2192"],["Period","."],["Comma",","],["F1","F1"],...[1,2,3,4,5].map(i=>[`Digit${i}`,String(i)])]);async function v0(){let i=navigator.keyboard;try{(await i?.getLayoutMap())?.forEach((t,n)=>{/^(Key|Period|Comma)/.test(n)&&g0.set(n,t.toUpperCase())})}catch{}}var aa=i=>g0.get(Yr[i])??Yr[i].replace("Key",""),mu=class{down=new Set;touch={pitch:0,yaw:0,up:0,faster:0,boost:!1};look={x:0,y:0,zoom:0,dragging:!1};onAction=()=>{};enabled=!1;pads=[];pressed=new Set;constructor(e){let t=n=>n.target instanceof HTMLInputElement||n.target instanceof HTMLSelectElement||n.target instanceof HTMLTextAreaElement;addEventListener("keydown",n=>{if(t(n))return;if(n.code==="Escape"){this.onAction("menu");return}if(!this.enabled||n.ctrlKey||n.metaKey||n.altKey)return;let s=n.code==="ShiftRight"?"ShiftLeft":n.code;if(n.key==="+"||s==="NumpadAdd"||s==="Equal"&&n.key!=="-"){this.onAction("levelUp"),n.preventDefault();return}if(n.key==="-"||s==="NumpadSubtract"||s==="Minus"){this.onAction("levelDown"),n.preventDefault();return}let r=Object.keys(Yr).find(o=>Yr[o]===s);r&&(n.preventDefault(),n.repeat||(this.down.add(s),this.onAction(r)))}),addEventListener("keyup",n=>this.down.delete(n.code==="ShiftRight"?"ShiftLeft":n.code)),addEventListener("blur",()=>this.clear()),e.addEventListener("contextmenu",n=>n.preventDefault()),e.addEventListener("pointerdown",n=>{this.look.dragging=!0,e.setPointerCapture(n.pointerId)}),e.addEventListener("pointerup",()=>{this.look.dragging=!1}),e.addEventListener("pointercancel",()=>{this.look.dragging=!1}),e.addEventListener("pointermove",n=>{this.look.dragging&&(this.look.x+=n.movementX,this.look.y+=n.movementY)}),e.addEventListener("wheel",n=>{n.preventDefault(),this.look.zoom+=Math.sign(n.deltaY)},{passive:!1})}clear(){this.down.clear()}held(e){return this.enabled&&this.down.has(Yr[e])}axis(e,t){return(this.held(t)?1:0)-(this.held(e)?1:0)}pad(){this.pads=navigator.getGamepads?navigator.getGamepads().filter(s=>!!s&&s.mapping==="standard"):[];let e=this.pads[0];if(!e||!this.enabled)return null;let t=s=>Math.abs(s)<.12?0:(s-Math.sign(s)*.12)/.88,n=[[0,"autopilot"],[1,"cut"],[2,"hover"],[3,"cruise"],[8,"map"],[9,"menu"],[10,"gear"],[11,"view"],[12,"levelUp"],[13,"levelDown"],[14,"land"],[15,"next"]];for(let[s,r]of n){let o=e.buttons[s]?.pressed;o&&!this.pressed.has(s)?(this.pressed.add(s),this.onAction(r)):o||this.pressed.delete(s)}return{x:t(e.axes[0]),y:t(e.axes[1]),rx:t(e.axes[2]),ry:t(e.axes[3]),lt:e.buttons[6].value,rt:e.buttons[7].value,lb:e.buttons[4].pressed,rb:e.buttons[5].pressed,b:s=>e.buttons[s].pressed}}};var y0="petrel-settings",x0="petrel-missions",uS={quality:"auto",volume:.7,music:!0,invertPitch:!1,tough:!1,onlineEarth:!0,labels:!0,constellations:!1,fov:62,autoOrbit:"moving"},_0=(i,e)=>{try{let t=localStorage.getItem(i);return t?{...e,...JSON.parse(t)}:e}catch{return e}},b0=(i,e)=>{try{localStorage.setItem(i,JSON.stringify(e))}catch{}},S0=()=>_0(y0,uS),M0=i=>b0(y0,i),gu=()=>_0(x0,{}),w0=i=>b0(x0,{...gu(),[i]:!0});var la=Math.tan(30*Ne),hS=120,ca=3e8,vu=new M,T0=new M,dS=new Me,yu=class{target=null;power=1;want=1;tracking=!0;autoFocus=!0;autoPower=!0;focus=.5;sharp=.5;look=new M(0,0,-1);toTarget=new M(0,0,-1);far=1;pan={x:0,y:0};slide=0;aim=new Oe;body=0;widen=1;get blur(){let e=Math.abs(this.focus-this.sharp);return e<.006?0:Math.min(.09,e*.22)}get focused(){return this.blur===0}get field(){return 2*Math.atan(la/this.power)}point(e){this.target=e,this.pan.x=this.pan.y=0,this.autoPower=!0,this.tracking=!0,this.focus=this.focus>.5?.12:.88,this.slide=0}fit(e){let t=this.target,n=K[t.body],s=t.kind==="body"?n.radius*(n.id==="saturn"?2.5:1.35):t.kind==="station"?110:t.kind==="site"?t.body===e.ref?6e3:n.radius*.12:n.radius;return ne(la*this.far/s,1,ca)}update(e,t,n,s,r,o){let a=this.target;this.far=Math.max(1,r(a,this.toTarget)),n.zoom&&(this.want=ne(this.want*Math.pow(.8,n.zoom),1,ca),this.autoPower=!1),this.autoPower&&(this.want=this.fit(e)),this.power=Math.exp(Math.log(this.power)+(Math.log(this.want)-Math.log(this.power))*bn(5,t));let l=2*la/this.power/s,c=(b,T)=>T.setFromRotationMatrix(dS.lookAt(T0.set(0,0,0),b,Math.abs(b.y)>.985?new M(1,0,0):new M(0,1,0)));this.tracking?(this.pan.x-=n.x*l,this.pan.y+=n.y*l,c(this.toTarget,this.aim),this.look.set(this.pan.x,this.pan.y,-1).normalize().applyQuaternion(this.aim)):(n.x||n.y)&&(c(this.look,this.aim),this.look.set(-n.x*l,n.y*l,-1).normalize().applyQuaternion(this.aim)),this.sharp=.5+.2*Math.sin(Math.log10(this.far)*1.3)+.14*Math.sin(Math.log10(this.power)*2.1),this.autoFocus?(this.slide+=((this.sharp-this.focus)*46-this.slide*8.5)*Math.min(t,.05),this.focus=ne(this.focus+this.slide*Math.min(t,.05),0,1)):this.slide=0;let u=K[a.body],d=vu.copy(e.sky.pos[a.body]).sub(e.sky.pos[e.ref]).sub(e.pos),p=d.length();d.divideScalar(p||1);let h=a.body===0&&p<u.radius*400&&this.blocked(e)!==e.body.name?p:Math.min(p,u.radius*hS),g=p/h,x=this.look.dot(d),m=la/this.power*g,f=T0.copy(this.look).addScaledVector(d,-x).clone(),v=f.length(),S=x>0?v/x:9;if(this.body=a.body,a.kind!=="station"&&a.body!==e.ref&&m<.7&&S*g<.7){this.widen=g,o.ref=a.body,o.pos.copy(d).multiplyScalar(-h);let b=new M().copy(d);v>1e-15&&b.addScaledVector(f.divideScalar(v),S*g).normalize(),c(b,o.quat),this.seen.copy(b)}else this.widen=1,o.ref=e.ref,o.pos.copy(e.pos).addScaledVector(e.around.up,5),c(this.look,o.quat),this.seen.copy(this.look);o.fov=ne(2*Math.atan(la/this.power*this.widen)/Ne,1e-7,80)}seen=new M;blocked(e){let t=this.target;for(let n=0;n<K.length;n++){if(n===t.body&&t.kind==="body")continue;vu.copy(e.sky.pos[n]).sub(e.sky.pos[e.ref]).sub(e.pos);let s=vu.dot(this.toTarget);if(!(s<=0||s>this.far+(n===t.body?-K[n].radius*.02:0))&&vu.addScaledVector(this.toTarget,-s).length()<K[n].radius*.998)return K[n].name}return null}};var zn=[1,2,5,10,50,100,1e3,1e4,1e5,1e6],Cd=["hover","main","cruise","fast","super"],A0=ji(new Date("1900-01-01T00:00:00Z")),E0=ji(new Date("2100-01-01T00:00:00Z")),nr={main:"Main engines",hover:"Hover",cruise:"Light drive",fast:"Faster light drive",super:"Super light drive"},sa={steady:"Steady",prograde:"Along your path",retrograde:"Against your path",normal:"Orbit north",antinormal:"Orbit south",out:"Away from the world",in:"At the world",target:"At the target",level:"Level with the horizon",free:"Free spin"},R0=["steady","level","prograde","retrograde","target","out"],An=new M,As=new M,fS=new Me,sr=new Oe,pS=new Oe,rr=(i,e,t=new Oe)=>t.setFromRotationMatrix(fS.lookAt(new M,i,e));function mS(i){let e=document.createElement("canvas").getContext("webgl2"),t=e?.getExtension("WEBGL_debug_renderer_info"),n=e&&t?String(e.getParameter(t.UNMASKED_RENDERER_WEBGL)):"";return e?.getExtension("WEBGL_lose_context")?.loseContext(),i<=4||/SwiftShader|llvmpipe|Mali|Adreno|PowerVR|Intel(?!.*Arc)|Radeon\(TM\) Graphics|Vega \d+ Graphics/i.test(n)?"medium":"high"}var xu=class{settings=S0();screen="title";world;ship;pilot;model;built;sound=new pu;input;pool;rocks;sky=new xs;view="chase";warp=0;frozen=!1;scope=new yu;panel=null;lastLight="cruise";target=null;mission=null;step=0;elapsed=0;flags={dark:0};sunSeen=1;messages=[];loading=0;dim=0;now=0;fps=60;failed=null;cam={ref:0,pos:new M,quat:new Oe,fov:60};overlay;hudOn=!0;lastStart=null;slow=0;snap=3;blast=0;lostAt=0;matePos=new M;mateVel=new M;changed=new Set;constructor(e,t){this.overlay=t;let n=navigator.hardwareConcurrency||4,s=this.settings,r=Wm[s.quality==="auto"?mS(n):s.quality];this.pool=new lu("ground.js",ne(n-2,2,6)),this.world=new tu(e,this.pool,r),this.world.onlineEarth=s.onlineEarth,this.world.stars.showLines(s.constellations),this.model=new au(this.world.solid,this.world.post.view,this.world.scene,this.world.shadows.scene),this.built=new fu(this.world.solid,this.world.scene,this.world.shadows.scene),this.rocks=new Gc(this.world.solid,this.world.scene,this.world.shadows.scene),this.ship=new gi((o,a,l)=>{let c=this.world.surface(o);return!c||!c.ready||c.groundAt(a,l)<0?!1:(this.built.pad(o,a,l),!0)}),this.pilot=new kr(this.ship),this.input=new mu(t),this.input.onAction=o=>this.act(o),v0(),this.applySettings(),this.backdrop()}subscribe(e){return this.changed.add(e),()=>{this.changed.delete(e)}}refresh(){for(let e of this.changed)e()}go(e){this.screen=e,this.input.enabled=e==="flight",this.input.clear(),e==="title"&&!this.mission&&this.lastStart&&(this.lastStart=null),this.refresh()}say(e,t="info"){this.messages.at(-1)?.text===e&&this.now-this.messages.at(-1).at<3||(this.messages=[...this.messages.slice(-2),{text:e,kind:t,at:this.now}],this.refresh())}applySettings(){let e=this.settings;M0(e),this.sound.volume=e.volume,this.sound.music=e.music,this.ship.invincible=!e.tough,this.world.stars.showLines(e.constellations),this.refresh()}whenSun(e,t,n,s){let r=Math.min(Math.abs(360/K[e].spin[3])*86400||26e5,3e7),o=c=>(this.sky.update(c),Math.asin(ne(An.copy(t).applyQuaternion(this.sky.rot[e]).dot(As.copy(this.sky.pos[e]).normalize().negate()),-1,1))/Ne),a=s,l=1e9;for(let c=0;c<=200;c++){let u=s+c/200*r*1.06,d=o(u),p=o(u+r/2e3)>d,h=Math.abs(d-n)+(p?0:4);h<l&&(l=h,a=u)}return a}begin(e,t){this.lastStart=e,this.mission=t,this.step=0,this.elapsed=0,this.flags.dark=0,this.messages=[],this.warp=0,this.frozen=!1,this.panel=null,this.blast=0,this.lostAt=0,this.pilot.stop(),this.target=t?.steps[0].target??null;let n=this.ship,s=e.time?ji(new Date(e.time)):e.kind==="spot"&&e.at!==void 0?e.at:ji(new Date);if(n.mate=null,n.gearDown=e.kind==="site"||e.kind==="spot"&&e.how==="ground",e.kind==="station"){let r=new M,o=new M;for(let l=0;l<90&&($r(s,r,o),this.sky.update(s),!(An.copy(r).normalize().dot(As.copy(this.sky.pos[gn]).normalize().negate())>.45&&o.dot(As)>0));l++)s+=62;$r(s,r,o);let a=o.clone().normalize();n.teleport(gn,r.clone().addScaledVector(a,-e.away).addScaledVector(An.copy(r).normalize(),-26),o,rr(a,An),s),n.level.main=1}else if(e.kind==="spot")this.arriveAt(e,s);else{let r=e.kind==="orbit"?null:Jn(e.site),o=at[e.kind==="orbit"?e.body:r.body],a=K[o],l=e.kind==="orbit"?Di(e.lat??0,e.lon??0):Di(r.lat,r.lon),u=((f,v)=>{let S=new M(0,1,0).addScaledVector(f,-f.y).normalize(),b=S.clone().cross(f);return S.multiplyScalar(Math.cos(v*Ne)).addScaledVector(b,Math.sin(v*Ne))})(l,e.heading??90);if(e.kind==="air"&&e.away){let f=e.away/a.radius,v=l.clone().multiplyScalar(Math.cos(f)).addScaledVector(u,-Math.sin(f)).normalize();u=u.multiplyScalar(Math.cos(f)).addScaledVector(l,Math.sin(f)).normalize(),l=v}e.sun!==void 0&&!e.time&&o&&(s=this.whenSun(o,l,e.sun,s)),this.sky.update(s);let d=this.sky.rot[o],p=l.clone().applyQuaternion(d),h=u.clone().applyQuaternion(d),g=e.kind==="site"?5e3:e.alt,x=p.clone().multiplyScalar(a.radius+g),m=new M().crossVectors(this.sky.omega[o],x);e.kind==="orbit"&&m.copy(h).multiplyScalar(a.gm?Math.sqrt(a.gm/x.length()):0),e.kind==="air"&&m.addScaledVector(h,e.speed).addScaledVector(p,e.climb??0),n.teleport(o,x,m,rr(h,p),s),n.level.main=5,n.level.hover=3,n.level.cruise=8,(e.kind==="site"||e.kind==="air"&&e.mode==="hover")&&(n.mode="hover")}this.view="chase",this.zoom=1,this.head.yaw=this.head.pitch=0,this.orbitCam.yaw=n.gearDown?.55:.25,this.orbitCam.pitch=.16,this.orbitCam.dist=46,this.orbitCam.frame.copy(n.quat),this.orbitCam.idle=0,this.loading=0,this.loadStart=this.now,this.placing=e.kind==="site"||e.kind==="spot"&&e.how==="ground"?0:e.kind==="spot"&&e.how==="air"?3e3:null,this.snap=6,this.dim=0,this.go("flight"),this.input.enabled=!1}restart(){this.lastStart&&this.begin(this.lastStart,this.mission)}loadStart=0;placing=null;arriveAt(e,t){let n=this.ship,s=at[e.body],r=K[s],o=Ft(r);this.sky.update(t);let a=Di(e.lat,e.lon),l=new M(0,1,0).addScaledVector(a,-a.y);l.lengthSq()<1e-8&&l.set(1,0,0);let c=this.sky.rot[s],u=a.clone().applyQuaternion(c),d=l.normalize().cross(a).applyQuaternion(c),p=r.radius/Math.sqrt(1-a.y**2+a.y**2/(r.squash??1)**2),h=e.how==="inside"?Math.max(p*(1-(e.depth??1)),r.radius*2e-4):e.how==="orbit"?r.radius+Math.max(n.cruiseFloor(r)*1.5,r.radius*(r.kind==="star"?.8:o?.5:.12)):p+(o?r.kind==="star"?.05*r.radius:r.air.scaleHeight*1.5:5e3),g=u.clone().multiplyScalar(h),x=new M().crossVectors(this.sky.omega[s],g);e.how==="orbit"&&x.copy(d).multiplyScalar(Math.sqrt(r.gm/h)),n.teleport(s,g,x,rr(d,u),t),e.how==="orbit"?(n.startKeep(!1),o&&(n.quat.copy(rr(u.clone().negate(),d)),n.hold="in")):n.mode="hover",n.level.main=5,n.level.hover=3}quickGo(e,t,n,s,r){let{mission:o,step:a,elapsed:l,target:c}=this,u={...this.ship.level};this.begin({kind:"spot",body:K[e].id,lat:t,lon:n,how:s,depth:r,at:this.ship.t},o),this.step=a,this.elapsed=l,this.target=c,Object.assign(this.ship.level,u),this.sound.good(),this.refresh()}prepare(){let e=this.ship,t=e.around.alt<6e4&&e.body.kind==="rock",n=this.now-this.loadStart,s=this.world.surface(e.ref),r={h:0,normal:new M,size:1e9},o=!t;if(t&&s?.ready){let l=e.toBody(e.pos,new M);if(s.groundAt(l,r)>=0){if(this.built.pad(e.ref,l,r),this.placing!==null){let c=e.around.up;e.pos.copy(c).multiplyScalar(e.body.radius+r.h+bs+this.placing),e.airVelocity(e.vel)}o=r.size<(e.around.alt<9e3||this.placing===0?90:3e3)||n>25}}let a=o&&n>.9&&this.world.visuals[e.ref].loaded!==!1?1:.94*(1-Math.exp(-n/4));this.loading=Math.max(this.loading,Math.min(a,.94)),(o&&n>.9||n>40)&&(this.placing===0&&e.park(),this.placing=null,this.loading=1,this.snap=3,this.input.enabled=this.screen==="flight",this.world.onlineEarth&&e.body.id==="earth"&&s?.offline&&this.say("Satellite photos are not reachable, so Earth uses the built-in map.","warn"),this.refresh())}backdrop(){let e=this.ship,t=ji(new Date("2026-10-22T09:00:00Z")),n=at.earth;this.sky.update(t);let s=this.sky.pos[n].clone().normalize().negate(),r=new M(0,1,0).cross(s).normalize(),o=s.clone().multiplyScalar(.42).addScaledVector(r,.86).addScaledVector(new M(0,1,0),.2).normalize(),a=o.clone().multiplyScalar(K[n].radius+42e4),l=r.clone().addScaledVector(o,-r.dot(o)).normalize().negate();e.gearDown=!1,e.teleport(n,a,l.clone().multiplyScalar(Math.sqrt(K[n].gm/a.length())),rr(l,o),t),this.orbitCam.yaw=2.5,this.orbitCam.pitch=.2,this.orbitCam.dist=40,this.orbitCam.frame.copy(e.quat),this.loading=1,this.view="chase",this.target=null,this.mission=null,this.snap=5,this.dim=0}toTitle(){this.pilot.stop(),this.warp=0,this.frozen=!1,this.panel=null,this.world.gaze=this.world.home=null,this.backdrop(),this.lastStart=null,this.go("title")}act(e){let t=this.ship;if(this.sound.start(),e==="menu"){this.screen==="flight"?this.loading>=1&&this.go("pause"):this.screen==="pause"||this.screen==="map"?this.go("flight"):this.screen!=="title"&&this.screen!=="lost"&&this.screen!=="won"&&this.go(this.lastStart?"pause":"title");return}if(this.screen!=="flight"||this.loading<1||t.crashed)return;let n=s=>(s?(this.say(s,"warn"),this.sound.bad()):this.sound.click(),!s);switch(e){case"levelUp":case"levelDown":{this.pilotOff(),t.setLevel(t.level[t.mode]+(e==="levelUp"?1:-1)),this.sound.click();break}case"cut":t.throttle=0,this.pilotOff(),t.mode==="main"&&this.input.held("cut")&&this.sound.click();break;case"hover":this.engine(t.mode==="hover"?"main":"hover");break;case"cruise":this.engine(t.light?t.around.inside<1?"hover":"main":this.lastLight);break;case"engine1":case"engine2":case"engine3":case"engine4":case"engine5":this.engine(Cd[+e[6]-1]);break;case"scope":this.useScope(this.view!=="scope");break;case"orbit":this.panel=this.panel==="orbit"?null:"orbit",this.sound.click();break;case"pauseTime":this.frozen=!this.frozen,this.sound.click();break;case"gear":t.gearDown=!t.gearDown,this.sound.click(),this.say(t.gearDown?"Wheels coming down.":"Wheels folding away.");break;case"land":n(this.pilot.landHere())&&this.say("Landing here.");break;case"autopilot":if(this.pilot.on){this.pilotOff();break}if(!this.target){this.say(`Choose a target first: press ${aa("map")}.`,"warn"),this.sound.bad();break}this.flyTo(this.target);break;case"hold":{let s=this.target?R0:R0.filter(r=>r!=="target");t.hold=s[(s.indexOf(t.hold)+1)%s.length],this.say(`Nose: ${sa[t.hold].toLowerCase()}.`),this.sound.click();break}case"view":{let s=["chase","cockpit","nose"];this.useScope(!1),this.view=s[(s.indexOf(this.view)+1)%3],this.head.yaw=this.head.pitch=0,this.zoom=1,this.snap=1,this.sound.click();break}case"map":this.go("map"),this.sound.click();break;case"next":{let s=this.nearby(),r=s.findIndex(a=>a.name===this.target?.name),o=s[(r+1)%s.length];this.setTarget(o),this.view==="scope"&&this.scope.point(o);break}case"warpUp":this.setWarp(this.warp+1);break;case"warpDown":this.setWarp(this.warp-1);break;case"help":this.go("controls");break;default:}this.refresh()}engine(e){let t=this.ship,n=t.mode,s=t.around.inside<1;if(this.pilotOff(),e===n&&!t.keep)return;let r=t.setMode(e);if(r){this.say(r,"warn"),this.sound.bad(),this.refresh();return}this.sound.click(),ns(e)&&(this.lastLight=e);let o=e==="cruise"?10:e==="fast"?100:1e3,a=`Raise the level and hold ${aa("faster")}.`;this.say(ns(e)?`${nr[e]}: up to ${o} times the speed of light. ${a}`:e==="hover"?"Hover: the computer holds you up.":ns(n)&&!s?`Light drive off. You are in orbit around ${t.body.name}.`:"Main engines: you fly by momentum now."),this.refresh()}useScope(e,t){if(e===(this.view==="scope")&&!t)return;if(this.snap=2,this.sound.click(),!e){this.view="chase",this.world.gaze=this.world.home=null,this.refresh();return}this.view="scope";let n=t??this.scope.target??this.target;if(n)this.scope.point(n);else{let s=this.ship,r=K.map((o,a)=>({b:o,k:o.radius/this.reach(mn(o.id)),i:a})).filter(o=>o.i&&o.i!==s.ref).sort((o,a)=>a.k-o.k);for(let{b:o}of r){let a=mn(o.id);if(this.scope.point(a),this.scope.far=this.bearing(a,this.scope.toTarget),!this.scope.blocked(s))break}}this.refresh()}enterOrbit(e,t){this.flyTo(t.fixed?ld(e,t.lat,t.lon):_m(this.ship,e,t.height,t.tilt))}below(){return _s(this.ship.toBody(this.ship.pos,new M))}setTime(e){Number.isFinite(e)&&(this.pilotOff(),this.ship.setTime(ne(e,A0,E0)),this.warp=0,this.snap=3,this.orbitCam.frame.copy(this.ship.quat),this.sound.click(),this.refresh())}get rate(){return this.frozen?0:this.warp<0?-zn[-this.warp-1]:zn[this.warp]}pilotOff(){this.pilot.on&&(this.pilot.stop(),this.ship.throttle=0,this.say("Autopilot off. You have control."))}setTarget(e){this.target=e,e&&(this.say(`Target: ${e.name}.`),this.sound.click()),this.refresh()}flyTo(e){let t=this.settings.autoOrbit;this.pilot.keepOrbit=t!=="off",this.target=e,this.warp=0,this.frozen=!1;let[n,s]=this.ship.ref===e.body?this.below():[0,0],r=this.pilot.goTo(t==="fixed"&&e.kind==="body"?ld(e.body,n,s):e);r?(this.say(r,"warn"),this.sound.bad()):(this.say(`Autopilot: flying to ${e.name}.`),this.sound.good()),this.refresh()}nearby(){let e=K.map(t=>mn(t.id));return this.ship.ref===gn&&e.push({kind:"station",body:gn,name:"Meridian Station"}),e.filter(t=>t.body!==this.ship.ref||t.kind==="station").map(t=>({t,d:this.reach(t)})).sort((t,n)=>t.d-n.d).slice(0,12).map(t=>t.t)}reach(e){return e.kind==="station"?this.toStation(An).length():kr.locate(this.ship,e,An)}bearing(e,t){e.kind==="station"?this.toStation(t):kr.locate(this.ship,e,t);let n=t.length();return t.divideScalar(n||1),n}toStation(e){return $r(this.ship.t,e,new M),e.add(this.ship.sky.pos[gn]).sub(this.ship.sky.pos[this.ship.ref]).sub(this.ship.pos)}closing(){return this.ship.mate?An.copy(this.ship.vel).sub(this.ship.mate.vel).length():1e9}dockGap(){return this.ship.mate?An.set(hu.x,hu.y,hu.z).applyQuaternion(this.built.quat).add(this.ship.mate.pos).sub(this.ship.pos).length():1e9}topWarp(e){let t=this.ship;if(t.landed||t.keep&&!this.pilot.on)return zn.length-1;if(t.light)return 3;if(!t.quiet(e))return t.around.agl<2e3||this.pilot.on?1:2;let n=t.pos.length(),s=Math.sqrt(n**3/t.body.gm),r=t.around.climb<0?t.around.agl/-t.around.climb:1e12,o=0;for(;o<zn.length-1&&zn[o+1]<Math.min(s*3,r/2);)o++;return o}setWarp(e){let t=this.ship,n=this.topWarp(this.commands()),s=t.landed||t.keep&&!this.pilot.on,r=ne(e,-zn.length,zn.length-1);if(this.frozen=!1,r<0&&!s){this.say("Time runs backwards only while you are landed or in an auto orbit.","warn"),this.warp=Math.max(this.warp,0),this.refresh();return}r>n&&r>this.warp?(this.say(n===0?"Time can only run faster while you coast.":`Time can run up to ${zn[n]} times faster here.`,"warn"),this.warp=Math.min(this.warp,n)):(this.warp=r,this.sound.click()),this.refresh()}commands(){let e=this.input,t=this.settings.invertPitch?-1:1,n=e.pad(),s=e.touch;return{pitch:ne((e.axis("noseDown","noseUp")+s.pitch+(n?n.y:0))*t,-1,1),yaw:ne(e.axis("yawLeft","yawRight")+e.axis("turnLeft","turnRight")+s.yaw+(n?n.x:0),-1,1),roll:ne(e.axis("rollLeft","rollRight")+(n?(n.rb?1:0)-(n.lb?1:0):0),-1,1),lift:ne(e.axis("down","up")+s.up+(n?-n.ry:0),-1,1),side:ne(e.axis("slideLeft","slideRight")+(n?n.rx:0),-1,1),throttle:ne(e.axis("slower","faster")+s.faster+(n?n.rt-n.lt:0),-1,1),boost:e.held("boost")||s.boost,brake:e.held("cut")}}frame(e){let t=e/1e3,n=t-this.now,s=ne(n,.001,.1);this.now=t,n<.5&&this.pace(n);let r=this.ship,o=this.screen==="flight"&&this.loading>=1,a=this.screen==="title"||!this.lastStart,l=this.commands(),c=this.rate;if((o||a)&&(this.world.storm+=s*(a?1:ne(c,-20,20))),o&&this.frozen)this.elapsed+=s;else if(o){let u=Math.abs(l.pitch)+Math.abs(l.yaw)+Math.abs(l.roll)+Math.abs(l.lift)+Math.abs(l.side)+Math.abs(l.throttle)>.15||l.boost;this.pilot.on&&u&&this.pilotOff(),this.pilot.on?(l={pitch:0,yaw:0,roll:0,lift:0,side:0,throttle:0,boost:!1,brake:!1},this.pilot.update(l),!this.pilot.on&&this.pilot.message&&(this.say(this.pilot.message,"good"),this.sound.good())):l.throttle&&(r.throttle=ne(r.throttle+l.throttle*s*.75,0,1)),this.target?(r.targetDir??=new M,this.bearing(this.target,r.targetDir)):r.targetDir=null;let d=this.topWarp(l);this.warp>d&&(this.warp=d,d<2&&this.say("Time is back to normal.")),this.warp<0&&!r.landed&&!r.keep&&(this.warp=0),(r.t+s*c*2>E0||r.t+s*c*2<A0)&&(this.warp=0,this.say("The planets are only worked out for the years 1900 to 2100.","warn")),r.step(s,this.rate,l),this.orbitCam.frame.premultiply(r.carried),this.findMate(),this.hear(r),this.elapsed+=s,this.follow(s)}else a&&(r.step(s,6,l),this.orbitCam.yaw+=s*.012);this.camera(s,o),this.draw(s,o,l),this.loading<1&&this.prepare(),this.dim=Math.min(1,this.dim+(this.loading>=1?s*1.4:0)),this.pool.pump()}pace(e){this.fps=Bo(this.fps,1/Math.max(e,.001),.05),this.slow=e>1/38?this.slow+1:e<1/55?this.slow-.4:this.slow*.98,this.slow>45&&(this.world.autoScale=Math.max(.4,this.world.autoScale*.86),this.slow=0),this.slow<-260&&(this.world.autoScale=Math.min(1,this.world.autoScale*1.1),this.slow=0)}findMate(){let e=this.ship;if(e.ref!==gn){e.mate=null;return}$r(e.t,this.matePos,this.mateVel);let t=this.matePos.distanceTo(e.pos),n=t<6e3||this.pilot.on&&this.pilot.goal?.kind==="station"&&t<7e6;e.mate=n?{pos:this.matePos,vel:this.mateVel}:null}warned=0;hear(e){for(let n of e.events)n.type==="touchdown"&&(this.sound.thump(n.value/6),n.value>9&&!e.invincible&&this.say(`Hard landing: ${n.value.toFixed(1)} m/s.`,"warn")),n.type==="scrape"&&this.sound.thump(.6),n.type==="mode"&&n.value===1&&(this.say(`Light drive off: too close to ${e.body.name}. You are in orbit.`,"warn"),this.pilot.stop()),n.type==="enter"&&this.say(n.value?e.ref?`Entering ${e.body.name}. There is no ground: you can fly on to the core.`:"Entering the Sun. Your ship cannot burn: you can fly on to the core.":`You are back outside ${e.ref?e.body.name:"the Sun"}.`,"good"),n.type==="adrift"&&this.say("Auto orbit off. You have control."),n.type==="heat"&&this.now-this.warned>1.2&&(this.warned=this.now,this.sound.alarm(),this.say("The hull is burning. Turn the belly towards the flow.","warn")),n.type==="crash"&&(this.blast=1,this.sound.boom(),this.lostAt=this.now+2.6,this.pilot.stop(),this.warp=0);let t=e.around;!this.pilot.on&&!e.landed&&!e.light&&t.climb<-12&&t.agl/-t.climb<7&&t.agl<4e3&&this.now-this.warned>.9&&(this.warned=this.now,this.sound.alarm(),this.say("Ground ahead: pull up.","warn")),e.mode==="hover"&&!e.landed?t.agl<45&&t.climb<0&&t.vSurf<60&&!e.gearDown?e.gearDown=!0:t.agl>90&&t.vSurf>60&&e.gearDown&&(e.gearDown=!1):e.mode!=="hover"&&e.gearDown&&t.agl>600&&(e.gearDown=!1),this.lostAt&&this.now>this.lostAt&&(this.lostAt=0,this.go("lost"))}follow(e){let t=this.mission;if(this.flags.dark=this.sunSeen<1e-4?this.flags.dark+e*Math.max(0,this.rate):this.flags.dark,!(!t||this.ship.crashed||this.step>=t.steps.length)&&t.steps[this.step].done(this)){if(this.step++,this.sound.good(),this.step<t.steps.length){let n=t.steps[this.step].target;n&&(this.target=n),this.refresh();return}w0(t.id),this.warp=0,this.go("won")}}stay(){this.mission=null,this.go("flight")}orbitCam={yaw:.3,pitch:.16,dist:46,frame:new Oe,idle:0,shake:0};head={yaw:0,pitch:0};zoom=1;camera(e,t){let n=this.ship,s=this.input.look,r=this.orbitCam,o=this.cam,a=n.around,l=s.x,c=s.y;if(s.x=s.y=0,o.ref=n.ref,this.view==="scope"){let d=this.scope;d.update(n,e,{x:l,y:c,zoom:s.zoom},innerHeight,(p,h)=>this.bearing(p,h),o),this.world.gaze={body:d.body,dir:d.seen,spread:Math.atan(Math.tan(o.fov*Ne/2)*Math.hypot(1,innerWidth/innerHeight)),stars:d.widen<3,filter:d.widen>1||this.sunSeen>.001},this.world.home=o.ref!==n.ref?{body:n.ref,rel:An.copy(n.pos).negate().clone()}:null,s.zoom=0;return}if(this.view==="chase"){s.zoom&&(r.dist=ne(r.dist*Math.pow(1.14,s.zoom),19,320)),l||c?(r.yaw-=l*.0052,r.pitch=ne(r.pitch+c*.0045,-1.45,1.5),r.idle=0):r.idle+=e,t&&r.idle>5&&!n.landed&&(n.throttle>.02||a.vSurf>15)&&!s.dragging&&(r.yaw=Math.atan2(Math.sin(r.yaw),Math.cos(r.yaw)),r.yaw*=1-bn(.7,e),r.pitch+=(.16-r.pitch)*bn(.7,e));let d=An.set(0,0,-1).applyQuaternion(n.quat),p=As.copy(d).addScaledVector(a.up,-d.dot(a.up)),h=Ft(n.body)?Math.max(0,a.alt):a.agl,g=p.lengthSq()>.02&&!n.light?ne(n.landed||n.mode==="hover"?1.2-h/9e4:.75-h/4e4,0,1):0;if(sr.copy(n.quat),g>0){let T=n.mode==="hover"||n.landed?0:.8;sr.slerp(rr(p.normalize().lerp(d,T).normalize(),a.up,pS),g)}r.frame.slerp(sr,this.snap>0?1:bn(n.light?5:3.6,e));let x=Math.cos(r.pitch),m=As.set(Math.sin(r.yaw)*x,Math.sin(r.pitch),Math.cos(r.yaw)*x).multiplyScalar(r.dist).applyQuaternion(r.frame),f=An.set(0,1,0).applyQuaternion(r.frame),v=new M().copy(n.pos).addScaledVector(f,r.dist*.07);o.pos.copy(v).add(m);let S=this.world.surface(n.ref),b={h:0,size:0};if(S&&a.agl<3e3&&S.groundAt(n.toBody(o.pos,new M),b)>=0){let T=o.pos.length(),_=n.body.radius+b.h+1.6;T<_&&o.pos.multiplyScalar(_/T)}rr(v.sub(o.pos).normalize(),f,o.quat),o.fov=this.settings.fov*(n.light?1+.16*ne(Math.log10(Math.max(1,n.cruiseSpeed/1e6))/3.5,0,1.4):1)}else{this.head.yaw=ne(this.head.yaw-l*.0035/this.zoom,-2,2),this.head.pitch=ne(this.head.pitch-c*.0035/this.zoom,-.9,1.1),s.zoom&&(this.zoom=ne(this.zoom*Math.pow(.86,s.zoom),1,12));let d=this.view==="cockpit"?An.set(ru.x,ru.y,ru.z):An.set(0,.4,-14.2);o.pos.copy(n.pos).add(d.applyQuaternion(n.quat)),o.quat.copy(n.quat).multiply(sr.setFromAxisAngle(As.set(0,1,0),this.head.yaw)).multiply(sr.setFromAxisAngle(As.set(1,0,0),this.head.pitch-(this.view==="cockpit"?.17:0))),o.fov=(this.settings.fov+4)/this.zoom}s.zoom=0;let u=n.crashed||!t?0:ne(n.dynamic/6e4,0,1)*.5+(n.fx.boost?.25:0)+n.fx.main*.1*(n.mode==="main"?1:.3);if(r.shake+=(u-r.shake)*bn(5,e),r.shake>.005){let d=this.now*40,p=r.shake*(this.view==="chase"?.0016:.003);o.quat.multiply(sr.set(Math.sin(d*1.7)*p,Math.sin(d*2.3+1)*p,Math.sin(d*1.3+2)*p,1).normalize())}}draw(e,t,n){let s=this.world,r=this.ship,o=innerWidth,a=innerHeight,l=r.around,c=new M().copy(r.pos).add(r.sky.pos[r.ref]).sub(r.sky.pos[this.cam.ref]).sub(this.cam.pos),u=this.view==="scope";s.resize(o,a);let d=r.light&&!u?Math.tanh(r.cruiseSpeed/299792458*.8)*.93:0;s.beta.copy(r.forward).multiplyScalar(d),s.place(r.sky,this.cam);let p=!!r.crashed,h=this.view!=="chase";this.model.inside=this.view==="cockpit"&&!p,this.model.update(c,r.quat,r.gear,this.now,{main:r.fx.main,lift:r.fx.lift,lamps:!0}),(p||this.view==="nose"||u)&&this.model.hide(p||u),s.post.final.u.uBlur.value=u?this.scope.blur:0;let g=ne(s.energyHere*(.2*(l.density>.02?1:.35))*Math.max(.02,s.sunHere.g),.004,.6);this.model.inside&&(o0(this),this.model.cockpit.update(this.model.matrix,{pitch:n.pitch,yaw:n.yaw,roll:n.roll,throttle:r.throttle},g));let x=r.gear>.5&&!p&&s.sunHere.g<.35?1.4*(1-s.sunHere.g/.35):0;s.solid.uLampOn.value=x,x&&(s.solid.uLampPos.value.set(0,-1.6,-9).applyQuaternion(r.quat).add(c),s.solid.uLampDir.value.set(0,-.5,-.86).normalize().applyQuaternion(r.quat)),this.built.update(r.sky,r.t,w=>s.surface(w),w=>s.visuals[w].rel,this.now);let m=s.visuals[r.ref];this.rocks.update(r.body,s.surface(r.ref),m.rel,r.sky.rot[r.ref],l.agl),s.post.final.u.uDim.value=this.dim*this.dim*(3-2*this.dim);let f=ne((r.skin-900)/1300,0,1.3)*(r.heat>2e4?1:0);s.post.final.u.uHeat.value.w=this.view==="cockpit"?f*.8:0,this.sunSeen=1;let v=An.copy(l.surfaceVel).normalize().applyQuaternion(sr.copy(r.quat).invert()),S=r.groundKnown&&l.agl<40&&r.body.kind==="rock"&&!r.landed,b=r.light?r.vel:r.mate?As.copy(r.vel).sub(r.mate.vel):l.surfaceVel,T=s.solid.uGround.value,_=s.solid.uSunLight.value;s.blind=this.loading<1,s.render(r.sky,e,this.now,this.snap>0,c,()=>{this.model.glow.update(this.model.matrix,{time:this.now,dt:t?e:0,main:r.fx.main,lift:r.fx.lift,boost:r.fx.boost,cruise:r.light,pressure:l.pressure,heat:f,flow:v,vel:b,speed:t&&!this.frozen&&!u&&(r.light||r.mate||l.agl<12e3||l.density>1e-4)?b.length():0,drive:r.mode,own:!h&&!p,bright:(.25+.75*ne(s.sunHere.g,0,1))*(r.light?.6:.4),blast:this.blast,at:c,ground:S?{up:l.up,below:new M().copy(c).addScaledVector(l.up,-l.agl),height:l.agl,color:new M(T.r*_.r,T.g*_.g,T.b*_.b).multiplyScalar(.32),vacuum:l.density<.001}:null}),this.model.glow.render(s.renderer,s.post.lit,s.camera)}),this.sunSeen=s.sunSeen(c),this.blast>0&&(this.blast=Math.max(0,this.blast-e/2.2)),this.snap>0&&this.snap--;let y=ne(l.pressure/40,0,1);this.sound.update({main:t?r.fx.main:0,lift:t?r.fx.lift:0,rcs:t?ne(Math.abs(r.fx.rcs.x)+Math.abs(r.fx.rcs.y)+Math.abs(r.fx.rcs.z),0,1):0,wind:t?ne(Math.sqrt(r.dynamic/3e4),0,1):0,drive:t&&r.light?.5+.5*r.throttle:0,pitch:r.light?ne(Math.log10(Math.max(1,r.cruiseSpeed/1e4))/5.5,0,1):0,inside:h,air:y,quiet:p||t&&this.frozen}),i0(this,o,a,t||this.screen==="pause"||this.screen==="map")}get pilotText(){return this.pilot.on?xm[this.pilot.phase]:""}get date(){return Vo(this.ship.t)}siteTargets(e){return e}};var C0=(i,e,t)=>i.ship.body.id===Jn(e).body&&i.reach(sn(Jn(e)))<t,P0=i=>qr(i.ship.pos,i.ship.vel,i.ship.body.gm,new M(0,1,0).applyQuaternion(i.ship.sky.rot[i.ship.ref])),I0=(i,e)=>i.ship.body.id===e,ua={kind:"station",body:at.earth,name:"Meridian Station"},ki=[{id:"first",title:"First flight",place:"Taurus-Littrow, Moon",minutes:4,brief:"Learn to fly in the valley where Apollo 17 landed. Take off from the base, cross the valley floor, and set the ship down again.",start:{kind:"site",site:"apollo17",heading:262,sun:22},steps:[{text:"Rise to 40 metres",hint:"Hold the key. The flight computer balances gravity for you.",keys:["up"],done:i=>i.ship.around.agl>40},{text:"Fly forward: reach 40 m/s",hint:"W adds speed up to the limit of your level. Plus and minus change the level.",keys:["faster"],done:i=>!i.ship.landed&&i.ship.around.vSurf>40},{text:"Get 2 km away from the base",hint:"Turn with these keys. Hold Shift to go half as fast again.",keys:["yawLeft","yawRight"],done:i=>i.reach(sn(Jn("apollo17")))>2e3},{text:"Stop, then come down on your wheels",hint:"X stops the ship. Hold C to descend: it slows by itself near the ground.",keys:["cut","down"],done:i=>i.ship.landed&&i.reach(sn(Jn("apollo17")))>1e3},{text:"Fly back and land on the pad",hint:"Fly by hand, or press P and let the autopilot do it.",keys:["autopilot"],target:sn(Jn("apollo17")),done:i=>i.ship.landed&&C0(i,"apollo17",40)}],end:"You can take off, fly and land. Everything else is a longer version of this."},{id:"orbit",title:"Eight minutes to space",place:"Cape Canaveral, Earth",minutes:6,brief:"Leave from the pad where Apollo 11 left. Climb out of the air, then fly sideways fast enough that you keep falling around the Earth.",start:{kind:"site",site:"ksc",heading:90,sun:18},steps:[{text:"Lift off and climb to 300 m",keys:["up"],done:i=>i.ship.around.agl>300},{text:"Switch to the main engines",hint:"H changes between hovering and main engines. Raise the nose first with the down arrow.",keys:["noseUp","hover"],done:i=>i.ship.mode==="main"&&!i.ship.landed},{text:"Raise the nose to 45\xB0 and climb above 100 km",hint:"Give full throttle with W. More levels with plus give more push.",keys:["faster"],done:i=>i.ship.around.alt>1e5},{text:"Level the nose and burn until the low end of your path is above 120 km",hint:"F once keeps the nose level with the horizon, so that the push goes sideways. Your path is shown below your height.",keys:["hold","faster"],done:i=>{let e=P0(i);return!e.escaping&&e.rp-i.ship.body.radius>12e4}},{text:"Cut the engines and let the Earth turn below you",keys:["cut"],done:i=>i.ship.throttle===0&&i.ship.mode==="main"}],end:"You are in orbit. With the engines off you will stay here for years."},{id:"dock",title:"Meet the station",place:"Low Earth orbit",minutes:5,brief:"Meridian Station flies 420 km up at 7.7 km/s. You start behind it. Close the gap slowly and stop beside the docking arm.",start:{kind:"station",away:900},steps:[{text:"Move towards the station: get within 300 m",hint:"Use level 1 and short pushes. In space nothing slows you down.",keys:["faster","\u2212"],target:ua,done:i=>i.reach(ua)<300},{text:"Stop next to it: within 120 m and slower than 1 m/s",hint:"X cuts the engines and matches the speed of the station.",keys:["cut"],target:ua,done:i=>i.reach(ua)<120&&i.closing()<1},{text:"Drift to the green ring: within 40 m, slower than 0.5 m/s",hint:"Small thrusters move you up, down and sideways.",keys:["up","down","slideLeft","slideRight"],target:ua,done:i=>i.dockGap()<40&&i.closing()<.5}],end:"Contact. The station crew is waiting on the other side of the hatch."},{id:"entry",title:"Coming home",place:"Above the Atlantic, Earth",minutes:6,brief:"You are falling into the air at 6.6 km/s, which is 24,000 km/h. Keep the black belly forward so that the heat shield takes the fire, then land near Algiers.",start:{kind:"air",site:"algiers",alt:88e3,away:41e5,speed:6600,heading:35,climb:-150,mode:"main",sun:30},steps:[{text:"Raise the nose to about 40\xB0 and hold it there",hint:"Watch the skin temperature. If it climbs too far, show more belly.",keys:["noseUp"],done:i=>i.ship.around.alt<75e3||i.ship.skin>1100},{text:"Slow down below 1 km/s without burning up",hint:"This takes about ten minutes. Run time five times faster with this key.",keys:["warpUp"],done:i=>i.ship.around.vSurf<1e3&&i.ship.around.alt<7e4},{text:"Switch to hovering and land anywhere on dry ground",hint:"Press L to let the autopilot land, or fly to Algiers first.",keys:["hover","land"],target:sn(Jn("algiers")),done:i=>i.ship.landed}],end:"Home. The hull is still warm."},{id:"mars",title:"The river that dried",place:"Jezero crater, Mars",minutes:5,brief:"Perseverance drove here to look for old life. Drop from orbit through thin air and land on the pad inside the crater.",start:{kind:"orbit",body:"mars",alt:18e4,lat:14,lon:60,heading:75,sun:24},steps:[{text:"Turn around and brake: bring your low point under 40 km",hint:"Press F until the nose points against your path. Then use the engines.",keys:["hold","faster"],target:sn(Jn("jezero")),done:i=>P0(i).rp-i.ship.body.radius<4e4||i.ship.around.alt<6e4},{text:"Come below 25 km and switch to hovering",keys:["hover"],target:sn(Jn("jezero")),done:i=>I0(i,"mars")&&i.ship.mode==="hover"&&i.ship.around.alt<25e3},{text:"Land within 2 km of the base",keys:["down","autopilot"],target:sn(Jn("jezero")),done:i=>i.ship.landed&&C0(i,"jezero",2e3)}],end:"You are parked on the floor of a lake that dried up three and a half billion years ago."},{id:"rings",title:"Above the rings",place:"Saturn",minutes:5,brief:"Light from the Sun needs more than an hour to reach Saturn. Your super light drive needs a minute and a half. Cross the space between the planets and look down on the rings.",start:{kind:"orbit",body:"earth",alt:9e5,lat:-20,lon:10,heading:60,sun:40},steps:[{text:"Choose Saturn as your target",hint:"Open the map and pick Saturn, or press T until it is chosen.",keys:["map","next"],done:i=>i.target?.body===at.saturn},{text:"Turn towards it and start the light drive",hint:"P does everything for you. By hand: F until the nose holds the target, then J.",keys:["autopilot","cruise"],target:mn("saturn"),done:i=>i.ship.light},{text:"Go faster than light",hint:"Raise the level with plus and hold W. The drive slows down by itself near worlds.",target:mn("saturn"),done:i=>i.ship.cruiseSpeed>299792458},{text:"Arrive at Saturn",hint:"Ten times the speed of light still takes eight minutes. The super light drive is a hundred times faster.",keys:["engine5"],target:mn("saturn"),done:i=>I0(i,"saturn")&&i.ship.mode==="main"&&i.ship.around.alt<4*K[at.saturn].radius}],end:"Billions of pieces of ice, from dust to houses, in a sheet about ten metres thick."},{id:"eclipse",title:"Two minutes of night",place:"Northern Spain, 12 August 2026",minutes:4,brief:"The shadow of the Moon crosses Spain just before sunset. Climb to clear air, turn to the Sun, and wait for the light to go out.",start:{kind:"air",site:"eclipse",alt:9500,away:0,speed:0,heading:284,mode:"hover",time:"2026-08-12T18:27:15Z"},steps:[{text:"Find the Sun, low in the west",hint:"Sit in the nose with this key, twice. Scroll to look closer and drag to look around.",keys:["view"],done:i=>i.elapsed>20},{text:"Wait for the last bead of sunlight to disappear",hint:"Less than a minute now. The shadow comes from behind the Sun at 3 km/s.",done:i=>i.sunSeen<1e-4},{text:"Look: the corona, and planets in the daytime sky",done:i=>i.flags.dark>25}],end:"The next total eclipse over Spain is less than a year away, on 2 August 2027."}];var B0,ei,L0,Pd=Object.is,_u=0,z0=[],bu=[],ln=mt,D0=ln.__r,N0=ln.diffed,U0=ln.__c,F0=ln.unmount;function Ld(i){var e=B0++;ln.__h&&ln.__h(ei,e,_u||i),_u=0;var t=ei.__H||(ei.__H={__:[],__h:[]});return t.__[e]||(t.__[e]={})}function Kt(i){return _u=1,gS(H0,i)}function gS(i,e,t){var n,s=Ld(2);return s.t=i,s.__c||(s.__=[t?t(e):H0(void 0,e),function(r){var o=(s.__N||s.__)[0],a=s.t(o,r);Pd(o,a)||(s.__N=[a,s.__[1]],s.__c.setState({}))}],s.__c=ei,ei.__f||(ei.__f=!0,ei.shouldComponentUpdate=(n=ei.shouldComponentUpdate,function(r,o,a){var l=this.__H;if(!l)return!0;var c=!1,u=this.props!=r;if(l.__.some(function(p){p.__N&&(c=!0,Pd(p.__[0],p.__N[0])||(u=!0))}),n){var d=n.call(this,r,o,a);return c?d||u:d}return!c||u}))),s.__}function Zr(i,e){var t=Ld(3);!ln.__s&&G0(t.__H,e)&&(t.__P=!0,t.__=i,t.u=e,ei.__H.__h.push(t))}function Es(i){return _u=5,vS(function(){return{current:i}},[])}function vS(i,e){var t=Ld(7);return G0(t.__H,e)&&(t.__=i(),t.__H=e),t.__}function V0(i){for(var e,t=[],n=function(){try{ha(e)}catch(s){i?ln.__e(s,{__:(e=e.__P)&&e.__v}):(e.__c=function(){throw s},t.push(e))}};e=bu.shift();)n();bu=t}function yS(){var i;do for(V0(1);i=z0.shift();){var e=i.__H;if(i.__P&&e)try{e.__h.some(ha),e.__h.some(Id),e.__h=[]}catch(t){e.__h=[],ln.__e(t,i.__v)}}while(bu.length)}ln.__k=V0,ln.__r=function(i){D0&&D0(i);var e=i.__c,t=e.__H;t&&(ei==e?e.__h=[]:(t.__h.some(ha),t.__h.some(Id)),t.__h=[],t.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0})),ei=e,B0=0},ln.diffed=function(i){N0&&N0(i);var e=i.__c;e&&e.__H&&(e.__H.__h.length&&O0(z0.push(e)),e.__H.__.some(function(t){t.u&&(t.__H=t.u)})),ei=null},ln.__c=function(i,e){e.some(function(t){try{t.__h.some(ha),t.__h=t.__h.filter(function(n){return!n.__||Id(n)})}catch(n){t.__h=[function(){throw n}]}}),U0&&U0(i,e)},ln.unmount=function(i){F0&&F0(i);var e,t,n=i.__c;n&&n.__H&&(n.__H.__.some(function(s){try{if(s.__P&&s.__c){if(t===void 0){for(t=i.__;t&&(!t.__c||!t.__c.__P);)t=t.__;t=t&&t.__c}s.__P=t,O0(bu.push(s))}else ha(s)}catch(r){e=r}}),n.__H=void 0,e&&ln.__e(e,n.__v))};var k0=typeof requestAnimationFrame=="function";function xS(i){var e=function(){clearTimeout(t),k0&&cancelAnimationFrame(n),setTimeout(i)},t=setTimeout(e,35),n=k0&&requestAnimationFrame(e)}function O0(i){i!=1&&L0==ln.requestAnimationFrame||((L0=ln.requestAnimationFrame)||xS)(yS)}function ha(i){var e=i.__c;typeof e=="function"&&(i.__c=void 0,e())}function Id(i){i.__c=i.__()}function G0(i,e){return!i||i.length!=e.length||e.some(function(t,n){return!Pd(t,i[n])})}function H0(i,e){return typeof e=="function"?e(i):e}var _S=Symbol.for("pv"),bS=0;function A(i,e,t,n,s,r){e||(e={});var o,a,l=e;if("ref"in l&&typeof i!="function")for(a in l={},e)a=="ref"?o=e[a]:l[a]=e[a];var c={type:i,props:l,key:t,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:_S,__v:--bS,__i:-1,__u:0};return(s||r)&&(c.__source=s,c.__self=r),mt.vnode&&mt.vnode(c),c}var Oi=i=>i.currentTarget.blur(),SS=i=>{let e=i.warp<0?-zn[-i.warp-1]:zn[i.warp];return`${e<0?"\u2212":""}${Math.abs(e).toLocaleString("en")}\xD7`};function Dd({g:i}){return A("div",{class:`clock${i.frozen||i.warp?" changed":""}`,children:[A("div",{children:[A("button",{onClick:()=>i.act("warpDown"),title:"Slower, then backwards","aria-label":"Slower time",children:"\u2212"}),A("button",{class:"hold",onClick:()=>i.act("pauseTime"),"aria-label":i.frozen?"Start time":"Stop time",title:i.frozen?"Start time":"Stop time",children:i.frozen?A("svg",{viewBox:"0 0 12 12",children:A("path",{d:"M2 1 11 6 2 11Z"})}):A("svg",{viewBox:"0 0 12 12",children:A("path",{d:"M2 1h3v10H2zM7 1h3v10H7z"})})}),A("b",{children:i.frozen?"Stopped":SS(i)}),A("button",{onClick:()=>i.act("warpUp"),title:"Faster","aria-label":"Faster time",children:"+"})]}),A("button",{class:"date",onClick:()=>{i.panel=i.panel==="time"?null:"time",i.refresh()},title:"Choose a date",children:sm(i.ship.t)})]})}var MS=[["1 hour",3600],["1 day",86400],["30 days",86400*30],["1 year",86400*365.25]];function Nd({g:i}){let e=i.ship,t=e.landed||!!e.keep,n=Vo(e.t).toISOString().slice(0,16),s=(t?[-1e4,-100]:[]).concat([1,10,100,1e3,1e4,1e5,1e6]);return A("aside",{class:"panel time",children:[A("header",{children:[A("h2",{children:"Time"}),A(W0,{g:i})]}),A("label",{class:"line",children:["Date and time, UTC",A("input",{type:"datetime-local",min:"1900-01-01T00:00",max:"2099-12-31T23:59",value:n,onChange:r=>{let o=new Date(r.currentTarget.value+"Z");Number.isNaN(o.getTime())||i.setTime(ji(o)),Oi(r)}})]}),A("div",{class:"jumps",children:MS.map(([r,o])=>A("span",{children:[A("button",{class:"small",onClick:()=>i.setTime(e.t-o),"aria-label":`Back ${r}`,children:"\u2212"}),r,A("button",{class:"small",onClick:()=>i.setTime(e.t+o),"aria-label":`Forward ${r}`,children:"+"})]}))}),A("h3",{children:"Speed of time"}),A("div",{class:"chips",children:s.map(r=>{let o=r<0?-zn.indexOf(-r)-1:zn.indexOf(r);return A("button",{class:`small${!i.frozen&&i.warp===o?" on":""}`,onClick:()=>i.setWarp(o),children:[r<0?"\u2212":"",Math.abs(r).toLocaleString("en"),"\xD7"]})})}),A("p",{class:"hint",children:t?"Time can run at any speed here, backwards too.":"Land or start an auto orbit to use every speed, backwards too."}),A("button",{onClick:()=>i.setTime(ji(new Date)),children:"Back to now"})]})}var W0=({g:i})=>A("button",{class:"small",onClick:()=>{i.panel=null,i.refresh()},children:"Close"});function q0({g:i}){let e=i.ship,t=i.target,[n,s]=Kt(!1),r=n&&t?t.body:e.ref,o=K[r],a=i.settings,l=(o.kind==="star"?o.radius*.06:o.kind==="gas"?o.air.top:e.cruiseFloor(o))*1.15,c=Math.min(r?ui[r]*.5:3e11,o.radius*60),u=Math.log(c/l),[d,p]=Kt(a.autoOrbit==="fixed"),[h,g]=Kt(()=>ne(Math.log(Math.max(e.around.alt,l)/l)/u,0,1)),[x,m]=Kt("here"),f=l*Math.exp(u*h),v=o.radius+f,S=Wo(r),[b,T]=r===e.ref?i.below():[0,0],_=()=>{i.enterOrbit(r,d?{fixed:!0,lat:b,lon:T}:{fixed:!1,height:f,tilt:x}),i.panel=null,i.refresh()};return A("aside",{class:"panel orbit",children:[A("header",{children:[A("h2",{children:"Auto orbit"}),A(W0,{g:i})]}),t&&t.body!==e.ref&&A("div",{class:"chips",children:[A("button",{class:`small${n?"":" on"}`,onClick:()=>s(!1),children:e.body.name}),A("button",{class:`small${n?" on":""}`,onClick:()=>s(!0),children:K[t.body].name})]}),A("fieldset",{class:"kind",children:[A("label",{children:[A("input",{type:"radio",name:"kind",checked:!d,onChange:y=>{p(!1),Oi(y)}}),A("span",{children:["Moving",A("small",{children:["Circles ",o.name,", like the space station"]})]})]}),A("label",{children:[A("input",{type:"radio",name:"kind",checked:d,onChange:y=>{p(!0),Oi(y)}}),A("span",{children:["Fixed",A("small",{children:"Stays above one place, like a geostationary satellite"})]})]})]}),d?A("dl",{children:[A("dt",{children:"Height"}),A("dd",{children:Dt(S.radius-o.radius)}),A("dt",{children:"One turn"}),A("dd",{children:tr(86400*360/Math.abs(o.spin[3]))})]}):A(Xt,{children:[A("label",{class:"line",children:["Height: ",Dt(f),A("input",{type:"range",min:"0",max:"1",step:"0.002",value:h,onInput:y=>g(+y.currentTarget.value),onChange:Oi})]}),A("dl",{children:[A("dt",{children:"One turn"}),A("dd",{children:tr(2*Math.PI*Math.sqrt(v**3/o.gm))}),A("dt",{children:"Speed"}),A("dd",{children:[(Math.sqrt(o.gm/v)/1e3).toFixed(2)," km/s"]})]}),A("label",{class:"line",children:["Direction",A("select",{value:x,onChange:y=>{m(y.currentTarget.value),Oi(y)},children:[A("option",{value:"here",children:"The way I am heading"}),A("option",{value:"equator",children:"Around the equator"}),A("option",{value:"poles",children:"Over both poles"})]})]})]}),d&&A("p",{class:"hint",children:S.natural?`Over the equator, at the only height where one turn takes exactly as long as ${o.name} needs to spin once.`:`${o.name} turns too slowly for a natural fixed orbit, so the ship's engines hold it in place.`}),A("button",{class:"main",onClick:_,children:e.keep&&r===e.ref?"Change orbit":"Enter orbit"}),A("label",{class:"line",children:["When the autopilot arrives at a world",A("select",{value:a.autoOrbit,onChange:y=>{a.autoOrbit=y.currentTarget.value,i.applySettings(),Oi(y)},children:[A("option",{value:"moving",children:"Start a moving orbit"}),A("option",{value:"fixed",children:"Start a fixed orbit"}),A("option",{value:"off",children:"Do nothing"})]})]})]})}var wS=i=>i<10?i.toFixed(1):Math.round(i).toLocaleString("en"),TS=i=>{let e=i/299792458;return e<1.5?e<.9?"less than a second":"1 second":e<90?`${Math.round(e)} seconds`:e<5400?`${Math.round(e/60)} minutes`:`${(e/3600).toFixed(1)} hours`};function X0({g:i}){let e=i.scope,t=e.target,n=K[t.body],s=e.far-(t.kind==="body"?n.radius:0),r=e.blocked(i.ship),o=e.field*57.29578,a=d=>{let[p,h]=d.split(":"),g=p==="body"?mn(h):p==="site"?sn(Nn.find(x=>x.id===h)):{kind:"station",body:gn,name:"Meridian Station"};i.useScope(!0,g)},l=t.kind==="body"?`body:${n.id}`:t.kind==="site"?`site:${t.site.id}`:"station:0",c=Nn.filter(d=>d.id!=="eclipse"),u=({k:d,children:p})=>A("label",{class:"tick",children:[A("input",{type:"checkbox",checked:e[d],onChange:h=>{e[d]=h.currentTarget.checked,d==="tracking"&&e.tracking&&e.point(t),Oi(h),i.refresh()}}),p]});return A(Xt,{children:[A("div",{class:"eyepiece"}),A("aside",{class:"panel scope",children:[A("header",{children:[A("h2",{children:"Telescope"}),A("button",{class:"small",onClick:()=>i.useScope(!1),children:["Close ",A(Bi,{a:"scope"})]})]}),A("label",{class:"line",children:["Look at",A("select",{value:l,onChange:d=>{a(d.currentTarget.value),Oi(d)},children:[A("optgroup",{label:"Worlds",children:K.map(d=>A("option",{value:`body:${d.id}`,children:[d.parent&&d.parent!=="sun"?"  ":"",d.name]}))}),A("optgroup",{label:"Places",children:[A("option",{value:"station:0",children:"Meridian Station"}),c.map(d=>A("option",{value:`site:${d.id}`,children:[d.name,", ",K.find(p=>p.id===d.body).name]})),t.kind==="site"&&!c.includes(t.site)&&A("option",{value:`site:${t.site.id}`,children:t.name})]})]})]}),A("div",{class:"ticks",children:[A(u,{k:"tracking",children:"Auto tracking"}),A(u,{k:"autoFocus",children:"Auto focus"}),A(u,{k:"autoPower",children:"Auto zoom"})]}),A("label",{class:"line",children:["Magnified ",wS(e.power)," times",A("input",{type:"range",min:"0",max:"1",step:"0.001",value:Math.log(e.want)/Math.log(ca),onInput:d=>{e.want=Math.exp(+d.currentTarget.value*Math.log(ca)),e.autoPower=!1},onChange:Oi})]}),A("label",{class:"line",children:["Focus: ",e.focused?"sharp":e.autoFocus?"searching":"blurred",A("input",{type:"range",min:"0",max:"1",step:"0.002",disabled:e.autoFocus,value:e.focus,onInput:d=>{e.focus=+d.currentTarget.value},onChange:Oi})]}),A("dl",{children:[A("dt",{children:"Distance"}),A("dd",{children:Dt(Math.max(0,s))}),A("dt",{children:"Light takes"}),A("dd",{children:TS(s)}),A("dt",{children:"View is"}),A("dd",{children:o>1?`${o.toFixed(1)}\xB0 wide`:o*60>1?`${(o*60).toFixed(1)}\u2032 wide`:`${(o*3600).toFixed(o*3600<.1?4:1)}\u2033 wide`})]}),r&&A("p",{class:"hint warn",children:[r," is in the way from here.",e.widen>1?" This is the view from beside it.":""]}),A("button",{onClick:()=>{i.useScope(!1),i.flyTo(t)},children:"Fly there"})]}),A("p",{class:"scopehelp",children:["Scroll to zoom, drag to look around, ",A(Bi,{a:"next"})," for the next target"]})]})}function fa(i,e=0){let[,t]=Kt(0);Zr(()=>{let n=()=>t(o=>o+1),s=i.subscribe(n),r=e?setInterval(n,1e3/e):0;return()=>{s(),clearInterval(r)}},[i,e])}var Bi=({a:i})=>A("kbd",{children:i.length===1||i==="Esc"?i:aa(i)}),AS=i=>i<1e6?`${Math.round(i-273).toLocaleString("en")} \xB0C`:`${(i/1e6).toFixed(1)} million \xB0C`,ES=i=>i<1e3?`${i<10?i.toFixed(1):Math.round(i)} bar`:i<1e6?`${Math.round(i).toLocaleString("en")} bar`:i<1e9?`${(i/1e6).toFixed(1)} million bar`:`${(i/1e9).toFixed(0)} billion bar`,RS=(i,e)=>i==="main"?`${e} m/s\xB2`:er(e),$0=new M;function Y0({g:i}){fa(i,10);let e=i.ship,t=e.around,n=i.mission,s=i.target;if(i.loading<1)return A("div",{class:"loading",children:[A("p",{children:i.mission?i.mission.title:"Preparing your flight"}),A("div",{class:"bar",children:A("i",{style:{width:`${i.loading*100}%`}})}),A("small",{children:i.mission?i.mission.place:"Building the ground from survey data"})]});if(e.crashed||!i.hudOn)return null;let r=e.mode==="main"&&t.alt>(e.body.air?e.body.air.top:3e4),o=e.light,a=o?e.cruiseSpeed:e.mate?i.closing():r?e.vel.length():t.vSurf,l=o?a>299792458?"faster than light":nr[e.mode].toLowerCase():e.mate?"relative to the station":r?`around ${e.body.name}`:Ft(e.body)?t.depth?"through the gas":e.body.kind==="star"?"over the surface":"over the clouds":"over the ground",c=t.depth,u=i.view==="scope",d=r&&!c&&e.body.kind!=="star"?qr(e.pos,e.vel,e.body.gm,$0.set(0,1,0).applyQuaternion(e.sky.rot[e.ref])):null,p=e.groundKnown&&t.agl<2e4?Math.max(0,t.agl-3.03):t.alt,h=i.messages.filter(w=>i.now-w.at<5.5),[g,x]=_s(e.toBody(e.pos,$0)),m=mi[e.mode].length,f=e.level[e.mode],v=ne(e.throttle,0,1),S=n?.steps[i.step],b=s?i.reach(s)-(s.kind==="body"?K[s.body].radius:0):0,T=s&&a>1?b/a:1/0;if(u)return A("div",{class:"hud scoped",children:[A(X0,{g:i}),A(Dd,{g:i}),i.panel==="time"&&A(Nd,{g:i}),A("div",{class:"says","aria-live":"polite",children:h.map(w=>A("p",{class:w.kind,children:w.text},w.at+w.text))})]});let _=i.view==="cockpit",y=Math.asin(ne(e.forward.dot(t.up),-1,1))/Ne;return A("div",{class:`hud${_?" inside":""}`,children:[A("section",{class:`where${c?" deep":""}`,children:n&&S?A(Xt,{children:[A("h2",{children:n.title}),A("p",{class:"goal",children:S.text}),S.hint&&A("p",{class:"hint",children:S.hint}),S.keys&&A("p",{class:"keys",children:S.keys.map(w=>A(Bi,{a:w}))}),A("div",{class:"steps",children:n.steps.map((w,L)=>A("i",{class:L<i.step?"done":L===i.step?"now":""}))})]}):A(Xt,{children:[A("h2",{children:e.body.name}),A("p",{class:"hint",children:c?"":e.body.kind!=="star"&&(e.keep?.fixed||t.alt<e.body.radius*3)?cu(g,x):"Open space"}),c&&A(Xt,{children:[A("p",{class:"goal",children:c.layer}),A("p",{class:"hint",children:[AS(c.kelvin)," outside, ",ES(c.bar)]}),A("p",{class:"hint",children:[Dt(t.inside*e.body.radius)," to the centre"]})]})]})}),s&&!(e.keep&&s.kind==="orbit")&&A("section",{class:"target",children:[A("h2",{children:s.name}),A("p",{children:[Dt(Math.max(0,b)),Number.isFinite(T)&&T<3e7&&!e.landed?A("span",{children:[" \xB7 ",tr(T)]}):null]}),A("button",{class:"small",onClick:()=>i.act("autopilot"),children:[i.pilot.on?"Take control":"Fly there"," ",A(Bi,{a:"autopilot"})]})]}),A("div",{class:"says","aria-live":"polite",children:h.map(w=>A("p",{class:w.kind,children:w.text},w.at+w.text))}),!_&&A("section",{class:"speed",children:[A("b",{children:er(a)}),A("small",{children:l}),A("div",{class:"gauge",title:"Throttle",children:A("i",{class:e.fx.boost?"boost":"",style:{width:`${(e.fx.boost?1:v)*100}%`}})}),A("small",{children:[e.fx.boost?"Boost 150%":`Throttle ${Math.round(v*100)}%`,!o&&!e.landed&&t.alt<4e5&&e.body.kind!=="star"?`, nose ${Math.abs(Math.round(y))}\xB0 ${y<-.5?"down":"up"}`:""]})]}),!_&&A("section",{class:"height",children:[A("b",{children:Dt(c?-p:p)}),A("small",{children:e.landed?"on the ground":e.groundKnown&&t.agl<2e4?"above the ground":c?e.body.kind==="gas"?"below the clouds":"below the surface":e.body.kind==="star"&&t.alt>e.body.radius?"from the Sun":"above "+(e.body.kind==="star"?"the Sun":e.body.name)}),!o&&!e.landed&&A("small",{class:t.climb<-25&&t.agl<2500?"bad":"",children:[t.climb>=0?"Climbing":"Falling"," ",er(Math.abs(t.climb))]}),d&&A("small",{children:d.escaping?"Leaving for good":`Path: ${d.rp<e.body.radius?"meets the ground":Dt(d.rp-e.body.radius)} to ${Dt(d.ra-e.body.radius)}`}),!c&&(e.skin>700||e.heat>5e4)&&A("small",{class:e.skin>1700?"bad":"warn",children:["Hull ",Math.round(e.skin-273)," \xB0C"]}),e.gForce>3&&A("small",{class:e.gForce>7?"bad":"warn",children:[e.gForce.toFixed(1)," g"]}),e.hullHealth<99.5&&A("small",{class:e.hullHealth<40?"bad":"warn",children:["Hull ",Math.round(e.hullHealth),"%"]})]}),A("section",{class:"modes",children:[A("div",{class:"level",children:[A("button",{onClick:()=>i.act("levelDown"),"aria-label":"Lower level",children:"\u2212"}),A("span",{children:["Level ",A("b",{children:f})," of ",m,A("small",{children:["up to ",RS(e.mode,mi[e.mode][f-1])]})]}),A("button",{onClick:()=>i.act("levelUp"),"aria-label":"Higher level",children:"+"})]}),A("div",{class:"pick",children:Cd.map((w,L)=>A("button",{class:e.mode===w?"on":"",onClick:()=>i.engine(w),children:[nr[w],A(Bi,{a:String(L+1)})]}))}),A("p",{children:[e.keep?`Auto orbit, ${e.keep.fixed?"fixed above one place":"moving"}`:"",i.pilot.on?`Autopilot: ${i.pilotText.toLowerCase()}`:e.hold!=="steady"&&e.mode==="main"?`Nose ${sa[e.hold].toLowerCase()}`:"",o&&e.limitedBy?`slowed down near ${e.limitedBy}`:"",e.gearDown?"wheels down":""].filter(Boolean).join(" \xB7 ")})]}),A(Dd,{g:i}),i.panel==="time"&&A(Nd,{g:i}),i.panel==="orbit"&&A(q0,{g:i}),A("nav",{class:"corner",children:[A(da,{onClick:()=>i.act("map"),k:"map",children:"Map"}),A(da,{onClick:()=>i.act("scope"),k:"scope",children:"Telescope"}),A(da,{onClick:()=>i.act("orbit"),k:"orbit",children:"Orbit"}),A(da,{onClick:()=>i.act("view"),k:"view",children:"View"}),A(da,{onClick:()=>i.act("menu"),k:"Esc",children:"Menu"})]}),A(CS,{g:i})]})}var da=({onClick:i,k:e,children:t})=>A("button",{class:"small",onClick:i,children:[t," ",A(Bi,{a:e})]});function CS({g:i}){if(!matchMedia("(pointer: coarse)").matches)return null;let e=i.input.touch,t=(s,r)=>({onPointerDown:o=>{o.currentTarget.setPointerCapture(o.pointerId),i.sound.start(),s()},onPointerUp:r,onPointerCancel:r}),n=s=>{let r=s.currentTarget.getBoundingClientRect();e.yaw=ne((s.clientX-r.left)/r.width*2-1,-1,1),e.pitch=ne((s.clientY-r.top)/r.height*2-1,-1,1)};return A("div",{class:"touch",children:[A("div",{class:"stick",onPointerDown:s=>{s.currentTarget.setPointerCapture(s.pointerId),n(s)},onPointerMove:s=>{(s.pressure>0||s.buttons)&&n(s)},onPointerUp:()=>{e.yaw=e.pitch=0},onPointerCancel:()=>{e.yaw=e.pitch=0},children:A("i",{})}),A("div",{class:"pads",children:[A("button",{...t(()=>{e.up=1},()=>{e.up=0}),children:"Up"}),A("button",{...t(()=>{e.faster=1},()=>{e.faster=0}),children:"Faster"}),A("button",{...t(()=>{e.up=-1},()=>{e.up=0}),children:"Down"}),A("button",{...t(()=>{e.faster=-1},()=>{e.faster=0}),children:"Slower"}),A("button",{onClick:()=>i.act("cut"),children:"Stop"}),A("button",{onClick:()=>i.act("land"),children:"Land"})]})]})}var Kr=new Map;function PS(i){let e=Kr.get(i);if(!e&&(e=fetch(`${Tn}maps/${i}.webp`).then(t=>t.blob()).then(t=>createImageBitmap(t,{resizeWidth:4096,resizeHeight:2048,resizeQuality:"medium"})).catch(()=>null),Kr.set(i,e),Kr.size>5)){let t=[...Kr.keys()][0];Kr.get(t).then(n=>n?.close()),Kr.delete(t)}return e}var IS=new M,LS=new Oe;function Ud(i,e){let t=i.ship.sky;return e?_s(IS.copy(t.pos[e]).negate().applyQuaternion(LS.copy(t.rot[e]).invert())):[0,i.ship.ref?0:i.below()[1]]}function Z0({g:i,body:e,spot:t,onSpot:n}){let s=Es(null),r=Es({lon:0,lat:0,zoom:1}),o=Es(null),a=Es(t);a.current=t;let l=K[e],c=Nn.filter(h=>h.body===l.id&&h.id!=="eclipse"),u=h=>Math.min(h.clientWidth/360,h.clientHeight/180)*r.current.zoom,d=h=>{let g=r.current,x=u(h),m=Math.max(0,90-h.clientHeight/2/x);g.lat=ne(g.lat,-m,m),g.lon=(g.lon+540)%360-180,g.zoom<=1.001&&(g.lon=0)};Zr(()=>{let h=0,g=null,x=!1;r.current={lon:0,lat:0,zoom:1},l.map&&PS(l.map).then(v=>{x||(g=v)});let m=v=>`rgb(${[16,8,0].map(S=>Math.min(255,Math.round((l.color>>S&255)*v))).join(",")})`,f=()=>{h=requestAnimationFrame(f);let v=s.current;if(!v)return;let S=Math.min(devicePixelRatio||1,2),b=v.clientWidth,T=v.clientHeight;(v.width!==Math.round(b*S)||v.height!==Math.round(T*S))&&(v.width=Math.round(b*S),v.height=Math.round(T*S));let _=v.getContext("2d"),y=r.current,w=u(v),L=b/2-(y.lon+180)*w,P=T/2-(90-y.lat)*w,F=360*w,D=180*w;_.setTransform(S,0,0,S,0,0),_.clearRect(0,0,b,T),_.save(),y.zoom<=1.001&&(_.beginPath(),_.rect(L,P,F,D),_.clip());for(let V=-1;V<=1;V++){let O=L+V*F;if(!(O>b||O+F<0))if(g)_.drawImage(g,O,P,F,D);else{let G=_.createLinearGradient(0,P,0,P+D);for(let H=0;H<=12;H++)G.addColorStop(H/12,m(.62+(l.kind==="gas"?.16:.07)*Math.sin(H*2.3)+.12*Math.sin(H/12*Math.PI)));_.fillStyle=G,_.fillRect(O,P,F+1,D)}}if(l.kind!=="star"){let[V,O]=Ud(i,e),G=Math.tan((Math.abs(V)<.05?.05:V)*Ne);_.fillStyle="rgba(0,4,16,.5)";for(let H=-1;H<=1;H++){let Y=L+H*F;if(!(Y>b||Y+F<0)){_.beginPath(),_.moveTo(Y,V>0?P+D:P);for(let oe=0;oe<=360;oe+=4)_.lineTo(Y+oe*w,P+(90-Math.atan(-Math.cos((oe-180-O)*Ne)/G)/Ne)*w);_.lineTo(Y+F,V>0?P+D:P),_.fill()}}}let C=(V,O)=>[b/2+(((O-y.lon+540)%360+360)%360-180)*w,P+(90-V)*w];_.strokeStyle="rgba(255,255,255,.13)",_.lineWidth=1,_.beginPath();for(let V=-180;V<180;V+=30){let[O]=C(0,V);_.moveTo(O,P),_.lineTo(O,P+D)}for(let V=-60;V<=60;V+=30){let[,O]=C(V,0);_.moveTo(0,O),_.lineTo(b,O)}_.stroke(),_.font="12px B612, sans-serif",_.textBaseline="middle",_.shadowColor="rgba(0,0,0,.9)",_.shadowBlur=4;let U=[];for(let V of c){let[O,G]=C(V.lat,V.lon),H=_.measureText(V.name).width,Y=O+H+14<b;_.fillStyle="#fff",_.beginPath(),_.arc(O,G,3.5,0,7),_.fill(),!U.some(([oe,Se,$e])=>Math.abs(Se-G)<14&&O<oe+$e&&oe<O+H+10)&&(U.push([O,G,H+14]),_.textAlign=Y?"left":"right",_.fillText(V.name,O+(Y?8:-8),G))}if(i.ship.ref===e&&i.ship.pos.length()<l.radius*30){let[V,O]=C(...i.below());_.fillStyle="#9dffc4",_.beginPath(),_.moveTo(V,O-9),_.lineTo(V+6,O+6),_.lineTo(V,O+2),_.lineTo(V-6,O+6),_.fill(),_.font="700 12px B612, sans-serif",_.textAlign="center",_.fillText("You",V,O-17)}let B=a.current;if(B){let[V,O]=C(B.lat,B.lon);_.strokeStyle="#ff7a3c",_.lineWidth=2,_.beginPath(),_.arc(V,O,9,0,7);for(let[G,H]of[[1,0],[-1,0],[0,1],[0,-1]])_.moveTo(V+G*5,O+H*5),_.lineTo(V+G*15,O+H*15);_.stroke()}_.restore()};return f(),()=>{x=!0,cancelAnimationFrame(h)}},[e]);let p=h=>{let g=s.current,x=g.getBoundingClientRect(),m=u(g),f=r.current;return{lat:f.lat+(x.height/2-(h.clientY-x.top))/m,lon:(f.lon+(h.clientX-x.left-x.width/2)/m+540)%360-180}};return A("canvas",{ref:s,class:"flat","aria-label":`Map of ${l.name}`,onPointerDown:h=>{o.current={x:h.clientX,y:h.clientY,moved:!1},h.currentTarget.setPointerCapture(h.pointerId)},onPointerMove:h=>{let g=o.current;if(!g)return;let x=h.clientX-g.x,m=h.clientY-g.y;if(!g.moved&&Math.hypot(x,m)<5)return;g.moved=!0,g.x=h.clientX,g.y=h.clientY;let f=s.current,v=u(f);r.current.lon-=x/v,r.current.lat+=m/v,d(f)},onPointerUp:h=>{let g=o.current;if(o.current=null,!g||g.moved)return;let x=p(h),m=u(s.current);if(Math.abs(x.lat)>90)return;let f=c.map(v=>({x:v,d:Math.hypot(v.lat-x.lat,v.lon-x.lon)*m})).sort((v,S)=>v.d-S.d)[0];f&&f.d<12?n({lat:f.x.lat,lon:f.x.lon},f.x):n({lat:+x.lat.toFixed(4),lon:+x.lon.toFixed(4)})},onWheel:h=>{h.preventDefault();let g=s.current,x=r.current,m=p(h);x.zoom=ne(x.zoom*Math.pow(.84,Math.sign(h.deltaY)),1,60);let f=p(h);x.lon+=m.lon-f.lon,x.lat+=m.lat-f.lat,d(g)}})}var Fd=i=>cu(i.lat,i.lon);var K0=i=>`#${i.toString(16).padStart(6,"0")}`,pa=i=>K.filter(e=>e.parent===i),Su=new M;function J0({g:i}){fa(i,4);let[e,t]=Kt("sun"),[n,s]=Kt(i.target??mn(i.ship.body.id)),[r,o]=Kt(!1),[a,l]=Kt(n.kind==="site"?{lat:n.site.lat,lon:n.site.lon}:null),[c,u]=Kt("ground"),d=Es(null),p=Es([]),h=K[n.body],g=Nn.filter(D=>D.body===h.id&&D.id!=="eclipse");Zr(()=>{let D=0,C=()=>{D=requestAnimationFrame(C);let U=d.current;if(!U)return;let B=Math.min(devicePixelRatio||1,2),V=U.clientWidth,O=U.clientHeight;(U.width!==Math.round(V*B)||U.height!==Math.round(O*B))&&(U.width=Math.round(V*B),U.height=Math.round(O*B));let G=U.getContext("2d"),H=i.ship.sky,Y=at[e],oe=pa(e),Se=Math.min(V,O)/2-34;G.setTransform(B,0,0,B,0,0),G.clearRect(0,0,V,O),G.translate(V/2,O/2);let $e=Math.max(...oe.map(Qe=>Su.subVectors(H.pos[at[Qe.id]],H.pos[Y]).length()),K[Y].radius*8),Q=e==="sun"?.4:.6,ce=Qe=>Se*Math.pow(Qe/$e,Q);p.current=[];let xe=(Qe,we,qe,ft)=>{let Ke=K[Qe];p.current.push({x:we+V/2,y:qe+O/2,r:ft,i:Qe}),G.fillStyle=K0(Ke.color),G.beginPath(),G.arc(we,qe,ft,0,7),G.fill(),n.body===Qe&&(G.strokeStyle="#ff7a3c",G.lineWidth=2,G.beginPath(),G.arc(we,qe,ft+5,0,7),G.stroke()),G.fillStyle=n.body===Qe?"#ff9a68":"rgba(236,234,228,.85)",G.font="12px B612, sans-serif",G.textAlign="center",G.fillText(Ke.name,we,qe+ft+17)};G.lineWidth=1;for(let Qe of oe){let we=at[Qe.id],qe=Su.subVectors(H.pos[we],H.pos[Y]);G.strokeStyle="rgba(236,234,228,.14)",G.beginPath(),G.arc(0,0,ce(qe.length()),0,7),G.stroke()}xe(Y,0,0,e==="sun"?9:Math.max(11,Math.min(30,ce(K[Y].radius))));for(let Qe of oe){let we=at[Qe.id],qe=Su.subVectors(H.pos[we],H.pos[Y]),ft=qe.length(),Ke=Math.hypot(qe.x,qe.z)||1,kt=ce(ft);xe(we,qe.x/Ke*kt,qe.z/Ke*kt,3+Math.min(6,Math.log10(Qe.radius/2e5)*2.6+1))}let Ce=Su.copy(i.ship.pos).add(H.pos[i.ship.ref]).sub(H.pos[Y]),me=Ce.length(),Be=Math.hypot(Ce.x,Ce.z)||1;if(me<$e*1.5){let Qe=ce(me),we=Ce.x/Be*Qe,qe=Ce.z/Be*Qe;G.fillStyle="#9dffc4",G.beginPath(),G.moveTo(we,qe-9),G.lineTo(we+6,qe+5),G.lineTo(we,qe+2),G.lineTo(we-6,qe+5),G.fill(),G.font="700 12px B612, sans-serif",G.fillText("You",we,qe-16)}};return C(),()=>cancelAnimationFrame(D)},[e,n,r]);let x=Ft(h),m=pa("sun"),f=n.body,v=D=>{(D.body!==n.body||D.kind!=="site")&&l(null),D.kind==="site"&&l({lat:D.site.lat,lon:D.site.lon}),s(D)},S=D=>{let C=K[D];C.parent==="sun"&&pa(C.id).length&&n.body===D&&t(C.id),v(mn(C.id))},b=(D,C)=>{l(D),s(C?sn(C):mn(h.id))},T=({id:D,sub:C})=>A("button",{class:`row${f===at[D]?" on":""}${C?" sub":""}`,onClick:()=>{v(mn(D)),t(C?K[at[D]].parent:"sun")},children:[A("i",{style:{background:K0(K[at[D]].color)}}),K[at[D]].name,A("small",{children:Dt(i.reach(mn(D))-K[at[D]].radius)})]}),_=h.parent==="sun"||!h.parent?h.id:h.parent,y=()=>a&&n.kind==="body"&&!x?sn({id:"spot",name:Fd(a),body:h.id,lat:a.lat,lon:a.lon,note:""}):n,w=x?[["air",h.kind==="star"?"Just above the surface":"Just above the clouds"],["orbit","In orbit"],["half","Halfway to the core"],["core","In the core"]]:[["ground","On the ground"],["air","In the air, 3 km up"],["orbit","In orbit"]],L=w.some(D=>D[0]===c)?c:w[0][0],P=()=>{let[D,C]=Ud(i,f),U=a??{lat:D*.5+8,lon:(C-50+540)%360-180};L==="half"||L==="core"?i.quickGo(f,U.lat,U.lon,"inside",L==="core"?.97:.5):i.quickGo(f,U.lat,U.lon,L)},F=(D,C)=>A("input",{type:"number",step:"any",min:-C,max:C,placeholder:D==="lat"?"Latitude":"Longitude","aria-label":D==="lat"?"Latitude, north is positive":"Longitude, east is positive",value:a?.[D]??"",onChange:U=>{let B=parseFloat(U.currentTarget.value);Number.isFinite(B)&&b({lat:0,lon:0,...a,[D]:Math.max(-C,Math.min(C,B))})}});return A("div",{class:"sheet map",children:[A("div",{class:"worlds",children:[A("h1",{children:"Map"}),A(T,{id:"sun"}),m.map(D=>A(Xt,{children:[A(T,{id:D.id}),_===D.id&&pa(D.id).map(C=>A(T,{id:C.id,sub:!0}))]}))]}),A("div",{class:"chart",children:[A("div",{class:"tabs",children:[A("button",{class:`small${!r&&e==="sun"?" on":""}`,onClick:()=>{o(!1),t("sun")},children:"Solar System"}),_!=="sun"&&pa(_).length>0&&A("button",{class:`small${!r&&e===_?" on":""}`,onClick:()=>{o(!1),t(_)},children:[K[at[_]].name," and moons"]}),A("button",{class:`small${r?" on":""}`,onClick:()=>o(!0),children:["Map of ",h.kind==="star"?"the Sun":h.name]})]}),r?A(Z0,{g:i,body:f,spot:a,onSpot:b},h.id):A("canvas",{ref:d,onClick:D=>{let C=D.currentTarget.getBoundingClientRect(),U=D.clientX-C.left,B=D.clientY-C.top,V=p.current.map(O=>({q:O,d:Math.hypot(O.x-U,O.y-B)-O.r})).sort((O,G)=>O.d-G.d)[0];V&&V.d<24&&S(V.q.i)}},"space"),r&&A("p",{class:"hint",children:"Click anywhere to choose a place. Scroll to zoom, drag to move. The dark part is in night now."})]}),A("div",{class:"about",children:[A("h2",{children:n.name}),A("p",{children:n.kind==="site"?n.site.note:h.blurb}),A("dl",{children:[A("dt",{children:"Distance"}),A("dd",{children:Dt(Math.max(0,i.reach(n)-(n.kind==="body"?h.radius:0)))}),A("dt",{children:"Size across"}),A("dd",{children:Dt(h.radius*2)}),A("dt",{children:"Gravity"}),A("dd",{children:[(h.gm/h.radius**2/9.80665).toFixed(2)," g"]})]}),n.kind!=="station"&&A("section",{class:"quick",children:[A("h3",{children:["Quick go",a?` to ${Fd(a)}`:""]}),A("div",{class:"line",children:[F("lat",90),F("lon",180)]}),A("select",{value:L,"aria-label":"Where to arrive",onChange:D=>u(D.currentTarget.value),children:w.map(([D,C])=>A("option",{value:D,children:C}))}),A("button",{class:"main",onClick:P,children:"Go now"})]}),A("div",{class:"go",children:[A("button",{onClick:()=>{i.go("flight"),i.flyTo(y())},children:"Fly there"}),A("button",{onClick:()=>{i.setTarget(y()),i.go("flight")},children:"Set as target"}),A("button",{onClick:()=>{i.go("flight"),i.useScope(!0,y())},children:"Telescope"})]}),(g.length>0||f===gn)&&A(Xt,{children:[A("h3",{children:"Places"}),A("div",{class:"places",children:[f===gn&&A("button",{class:`row${n.kind==="station"?" on":""}`,onClick:()=>v({kind:"station",body:gn,name:"Meridian Station"}),children:"Meridian Station"}),g.map(D=>A("button",{class:`row${n.name===D.name?" on":""}`,onClick:()=>v(sn(D)),children:D.name}))]})]}),A("button",{class:"close",onClick:()=>i.go("flight"),children:"Back to the ship"})]})]})}function j0({g:i}){switch(fa(i),i.screen){case"title":return A(DS,{g:i});case"missions":return A(NS,{g:i});case"free":return A(FS,{g:i});case"settings":return A(BS,{g:i});case"controls":return A(OS,{g:i});case"credits":return A(zS,{g:i});case"map":return A(J0,{g:i});case"pause":return A(VS,{g:i});case"lost":return A(Q0,{g:i,title:"The ship is lost",text:i.ship.crashed??"",children:[A("button",{class:"main",autofocus:!0,onClick:()=>i.restart(),children:"Try again"}),A("button",{onClick:()=>i.toTitle(),children:"Main menu"})]});case"won":{let e=ki.findIndex(n=>n.id===i.mission?.id),t=ki[e+1];return A(Q0,{g:i,title:"Mission complete",text:i.mission?.end??"",children:[t&&A("button",{class:"main",autofocus:!0,onClick:()=>i.begin(t.start,t),children:["Next: ",t.title]}),A("button",{onClick:()=>i.stay(),children:"Keep flying here"}),A("button",{onClick:()=>i.toTitle(),children:"Main menu"})]})}default:return A(Y0,{g:i})}}function DS({g:i}){let e=gu(),t=ki.find(s=>!e[s.id])??ki[0],n=!e.first;return A("div",{class:"title",children:[A("header",{children:[A("h1",{children:"Spaceship Simulator"}),A("p",{children:"The real Solar System, at its real size."})]}),A("nav",{children:[A("button",{class:"main",onClick:()=>{i.sound.start(),i.begin(t.start,t)},children:n?"Start flying":`Next mission: ${t.title}`}),A("button",{onClick:()=>i.go("missions"),children:"Missions"}),A("button",{onClick:()=>i.go("free"),children:"Free flight"}),A("button",{onClick:()=>i.go("controls"),children:"Controls"}),A("button",{onClick:()=>i.go("settings"),children:"Settings"}),A("button",{onClick:()=>i.go("credits"),children:"Credits"})]}),A("small",{class:"version",children:["Version ","2.1.0"]})]})}var ma=({g:i,title:e,children:t,wide:n})=>A("div",{class:"sheet",children:A("div",{class:`page${n?" wide":""}`,children:[A("button",{class:"close",onClick:()=>i.act("menu"),children:["Back ",A(Bi,{a:"Esc"})]}),A("h1",{children:e}),t]})});function NS({g:i}){let e=gu(),[t,n]=Kt(Math.max(0,ki.findIndex(r=>!e[r.id]))),s=ki[t];return A(ma,{g:i,title:"Missions",wide:!0,children:A("div",{class:"split",children:[A("ol",{class:"list",children:ki.map((r,o)=>A("li",{children:A("button",{class:`row${o===t?" on":""}`,onClick:()=>n(o),onDblClick:()=>i.begin(r.start,r),children:[A("span",{children:[r.title,A("small",{children:r.place})]}),e[r.id]&&A("em",{children:"Done"})]})}))}),A("div",{class:"detail",children:[A("h2",{children:s.title}),A("p",{children:s.brief}),A("ul",{children:s.steps.map(r=>A("li",{children:r.text}))}),A("p",{class:"hint",children:["About ",s.minutes," minutes"]}),A("button",{class:"main",onClick:()=>i.begin(s.start,s),children:"Start mission"})]})]})})}var US={morning:20,noon:88,sunset:1.2,night:-30};function FS({g:i}){let[e,t]=Kt("site:apollo17"),[n,s]=Kt("morning"),[r,o]=e.split(":"),a=Nn.find(u=>u.id===o),l=K.find(u=>u.id===(a?.body??o)),c=()=>{let u=n==="now"?{}:{sun:US[n]};return r==="station"?{kind:"station",away:700}:r==="site"?{kind:"site",site:o,heading:90,...u}:{kind:"orbit",body:o,alt:l.kind==="star"?l.radius*6:l.kind==="gas"?l.radius*.9:l.air?Math.max(l.air.top*1.6,l.radius*.07):Math.max(8e3,l.radius*.06),lat:12,lon:0,heading:80,...l.kind==="star"?{}:u}};return A(ma,{g:i,title:"Free flight",wide:!0,children:A("div",{class:"split",children:[A("div",{class:"list tall",children:[A("h3",{children:"On the ground"}),Nn.map(u=>A("button",{class:`row${e===`site:${u.id}`?" on":""}`,onClick:()=>t(`site:${u.id}`),children:A("span",{children:[u.name,A("small",{children:K.find(d=>d.id===u.body).name})]})})),A("h3",{children:"In orbit"}),A("button",{class:`row${r==="station"?" on":""}`,onClick:()=>t("station:earth"),children:A("span",{children:["Meridian Station",A("small",{children:"Earth"})]})}),K.map(u=>A("button",{class:`row${e===`orbit:${u.id}`?" on":""}`,onClick:()=>t(`orbit:${u.id}`),children:A("span",{children:u.name})}))]}),A("div",{class:"detail",children:[A("h2",{children:r==="station"?"Meridian Station":a?.name??l.name}),A("p",{children:r==="station"?"A station 420 km above the Earth, circling it every 93 minutes.":a?.note??l.blurb}),r!=="station"&&l.kind!=="star"&&A("fieldset",{children:[A("legend",{children:"Light"}),["now","morning","noon","sunset","night"].map(u=>A("label",{children:[A("input",{type:"radio",name:"light",checked:n===u,onChange:()=>s(u)}),u==="now"?"Right now":u[0].toUpperCase()+u.slice(1)]}))]}),A("button",{class:"main",onClick:()=>i.begin(c(),null),children:"Start flight"})]})]})})}var kS=[["Speed",[[["faster","slower"],"More or less throttle, inside your level"],[["+","\u2212"],"Next or previous level: this changes your top speed"],[["boost"],"Hold for 150% of the level. It never runs out"],[["cut"],"Cut the engines and stop"]]],["Steering",[[["yawLeft","yawRight"],"Turn left and right"],[["noseDown","noseUp"],"Nose down and up"],[["rollLeft","rollRight"],"Roll"],[["up","down"],"Rise and descend"],[["slideLeft","slideRight"],"Slide left and right"]]],["Flying",[[["1","2"],"Hover, main engines"],[["3","4","5"],"Light drive, faster light drive, super light drive: up to 10, 100 and 1000 times the speed of light"],[["cruise"],"Light drive on or off"],[["orbit"],"Auto orbit: moving, or fixed above one place"],[["hold"],"Hold the nose along your path, against it, or at the target"],[["land"],"Land here by autopilot"],[["autopilot"],"Fly to the target by autopilot"],[["gear"],"Wheels"]]],["Looking around",[[["view"],"Outside, cockpit, nose"],[["scope"],"Telescope"],[["map"],"Maps, targets and quick go"],[["next"],"Next target"],[["warpDown","warpUp"],"Slower or faster time, and backwards"],[["pauseTime"],"Stop time"],[["Esc"],"Menu"]]]];function OS({g:i}){return A(ma,{g:i,title:"Controls",wide:!0,children:[A("p",{class:"lead",children:"Drag to look around. Scroll to move the camera, or to look closer from inside. A game controller works too."}),A("div",{class:"columns",children:kS.map(([e,t])=>A("section",{children:[A("h3",{children:e}),A("dl",{class:"controls",children:t.map(([n,s])=>A(Xt,{children:[A("dt",{children:n.map(r=>A(Bi,{a:r}))}),A("dd",{children:s})]}))})]}))})]})}function BS({g:i}){let e=i.settings,[t,n]=Kt(!1),s=(o,a,l=!1)=>{e[o]=a,i.applySettings(),l&&n(!0)},r=({k:o,children:a,note:l,again:c})=>A("label",{class:"check",children:[A("input",{type:"checkbox",checked:e[o],onChange:u=>s(o,u.currentTarget.checked,c)}),A("span",{children:[a,l&&A("small",{children:l})]})]});return A(ma,{g:i,title:"Settings",children:[A("label",{class:"field",children:["Picture quality",A("select",{value:e.quality,onChange:o=>s("quality",o.currentTarget.value,!0),children:[A("option",{value:"auto",children:"Automatic"}),A("option",{value:"low",children:"Low, for old computers"}),A("option",{value:"medium",children:"Medium"}),A("option",{value:"high",children:"High"}),A("option",{value:"ultra",children:"Ultra, for strong graphics cards"})]})]}),A("label",{class:"field",children:["Sound volume",A("input",{type:"range",min:"0",max:"1",step:"0.05",value:e.volume,onInput:o=>s("volume",+o.currentTarget.value)})]}),A("label",{class:"field",children:["Field of view: ",e.fov,"\xB0",A("input",{type:"range",min:"40",max:"85",step:"1",value:e.fov,onInput:o=>s("fov",+o.currentTarget.value)})]}),A(r,{k:"music",children:"Music"}),A(r,{k:"onlineEarth",again:!0,note:"Loads photos of the ground near you from Esri and heights from Amazon, over the internet.",children:"Satellite photos of Earth"}),A(r,{k:"tough",note:"Hard landings, heat, and the inside of the Sun and gas planets can destroy the ship.",children:"Realistic damage"}),A(r,{k:"invertPitch",children:"Swap nose up and nose down"}),A(r,{k:"labels",children:"Names of planets and moons"}),A(r,{k:"constellations",children:"Constellations and star names"}),t&&A("p",{class:"notice",children:["Quality and photo changes start after a restart. ",A("button",{class:"small",onClick:()=>location.reload(),children:"Restart now"})]})]})}function zS({g:i}){return A(ma,{g:i,title:"Credits",children:[A("p",{class:"lead",children:"The maps are real measurements. The ship, the station, the bases and the light drive are invented."}),A("dl",{class:"credits",children:[["Moon","Colour from the LROC Wide Angle Camera (NASA, GSFC, Arizona State University). Heights from the LOLA laser on the same spacecraft, with LROC stereo terrain at landing sites."],["Mars","Viking colour mosaic and MOLA heights (NASA, JPL, USGS), with CTX and HiRISE terrain at landing sites."],["Earth","Blue Marble and Black Marble (NASA Earth Observatory). Heights from Terrain Tiles on AWS. Photos near the ground: Esri World Imagery, Maxar, Earthstar Geographics and the GIS user community."],["Other worlds","Mercury (MESSENGER), Venus (Magellan), the moons of Jupiter and Saturn (Voyager, Galileo, Cassini), Pluto and Charon (New Horizons), Ceres and Vesta (Dawn), Phobos (Viking): NASA, JPL, ESA and USGS Astrogeology."],["Jupiter, Saturn, Venus clouds, Earth clouds","Solar System Scope, CC BY 4.0."],["Sky","Stars from the d3-celestial catalogue (Olaf Frohn, BSD). Milky Way from NASA Deep Star Maps 2020."],["Positions","Orbits from JPL, the Moon after Jean Meeus, spin from the IAU."],["Letters","B612, the typeface made for Airbus cockpits (SIL Open Font License)."]].map(([t,n])=>A(Xt,{children:[A("dt",{children:t}),A("dd",{children:n})]}))}),A("p",{class:"hint",children:"Written by Claude Opus 5.6."})]})}function VS({g:i}){return A("div",{class:"title pause",children:[A("header",{children:[A("h1",{children:"Paused"}),A("p",{children:i.mission?i.mission.title:i.ship.body.name})]}),A("nav",{children:[A("button",{class:"main",autofocus:!0,onClick:()=>i.go("flight"),children:"Continue"}),A("button",{onClick:()=>i.go("map"),children:"Map"}),A("button",{onClick:()=>i.go("controls"),children:"Controls"}),A("button",{onClick:()=>i.go("settings"),children:"Settings"}),A("button",{onClick:()=>i.restart(),children:"Start again"}),A("button",{onClick:()=>i.toTitle(),children:"Main menu"})]})]})}var Q0=({title:i,text:e,children:t})=>A("div",{class:"title pause",children:[A("header",{children:[A("h1",{children:i}),A("p",{children:e})]}),A("nav",{children:t})]});var tg=document.getElementById("ui"),eg=(i,e)=>Iu(A("div",{class:"title pause",children:A("header",{children:[A("h1",{children:i}),A("p",{children:e})]})}),tg);try{let i=new xu(document.getElementById("view"),document.getElementById("marks")),e=!1;Iu(A(j0,{g:i}),tg);let t=n=>{requestAnimationFrame(t),e||i.frame(n)};requestAnimationFrame(t),document.addEventListener("visibilitychange",()=>{e=document.hidden,i.sound.suspend(e),e&&i.screen==="flight"&&i.loading>=1&&!i.pilot.on&&i.go("pause")}),document.getElementById("view").addEventListener("webglcontextlost",()=>eg("The graphics card stopped","Reload the page to continue. If this happens often, choose a lower picture quality in the settings.")),Object.assign(window,{game:i,missions:ki})}catch(i){console.error(i),eg("This browser cannot show the game","It needs WebGL 2. Update your browser, or turn on hardware acceleration in its settings.")}})();
