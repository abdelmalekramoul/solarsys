"use strict";(()=>{var mt,bf,zg,us,Xh,Va,Sf,ka,Mf,Yh,$h,Vg,ho=Symbol.for("pv"),Ga={},Ha=[],Gg=/^m(i|n|o|s|text|space)$/,wf=Array.isArray,Tf=Ha.slice,Os=Object.assign;function ks(i){i&&i.parentNode&&i.remove()}function Oa(i,e,t,n,s){var r={type:i,props:e,key:t,ref:n,__k:null,__:null,__b:0,__e:null,__c:null,constructor:ho,__v:s||++bf,__i:-1,__u:0};return!s&&mt.vnode&&mt.vnode(r),r}function Dt(i){return i.children}function Ba(i,e){this.props=i,this.context=e,this.__g=0}function Bs(i,e){if(e!=null){for(var t;e<i.__k.length;e++)if((t=i.__k[e])&&t.__e)return t.__e;if(typeof i.type!="function"||i.props.__P)return null}return i.__&&Bs(i.__,i.__i+1)}function xf(i){(8&i.__g||(i.__g|=8,us.push(i),Va++))&&Xh==mt.debounceRendering||((Xh=mt.debounceRendering)||queueMicrotask)(Af)}function Af(){try{for(var i,e,t,n,s,r,o,a=1;us.length;)if(mt.__k&&mt.__k(),us.length>a&&us.sort(Sf),i=us.shift(),a=us.length,i&&8&i.__g&&(s=i.__P)&&(n=(e=i.__v).__e,r=[],o=[],(t=Os({constructor:ho},e)).__v=e.__v+1,mt.vnode&&mt.vnode(t),Kh(s,t,e,i.__n,s.namespaceURI,32&e.__u?[n]:null,r,n||Bs(e),32&e.__u,o),t.__v=e.__v,t.__.__k[t.__i]=t,Pf(r,t,o),e.__=e.__e=null,t.__e!=n))for(;(t=t.__)&&t.__c&&!t.props.__P;)t.__e=null,t.__k.some(function(l){return l&&(t.__e=l.__e)})}finally{(Va=us.length)&&(Xh||queueMicrotask)(Af)}}function Ef(i,e,t,n,s,r,o,a,l,c,h){var u,f,d,v,x,m,p,g=n.__k||Ha;for(wf(e)||(e=[e]),l=Hg(t,e,g,l,m=e.length),u=0;u<m;u++)(d=t.__k[u])!=null&&(f=~d.__i&&g[d.__i]||Ga,d.__i=u,p=Kh(i,d,f,s,r,o,a,l,c,h),v=d.__e,(f.ref!=d.ref||8&f.__u)&&(f.ref&&Jh(f.ref,null,d,f),d.ref&&h.push(d.ref,d.__c||v,d)),x=x||v,!(4&d.__u)||d.__v&&l&&l==f.__e&&typeof d.type=="function"?typeof d.type=="function"&&p!==void 0?l=p:v&&(l=v.nextSibling):l=Rf(d,l,i,!f.__v),f.__&&(f.__=f.__e=null),d.__u&=-21);return t.__e=x,l}function Hg(i,e,t,n,s){var r,o,a,l,c,h,u,f,d,v=t.length,x=v,m=0,p=0,g=i.__k=Array(s);for(r=0;r<s;r++)(o=e[r])!=null&&typeof o!="boolean"&&typeof o!="function"?(typeof o!="object"||o.constructor===String?o=g[r]=Oa(null,o):wf(o)?o=g[r]=Oa(Dt,{children:o}):o.constructor===ho&&o.__b?o=g[r]=Oa(o.type,o.props,o.key,o.ref,o.__v):g[r]=o,l=r+m,o.__=i,o.__b=i.__b+1,a=null,~(c=o.__i=Wg(o,t,l,x))&&(x--,(a=t[c])&&(a.__u|=2)),a&&a.__v?(o.__u|=16,c==l-1?m--:c==l+1?m++:c!=l&&(c>l?m--:m++,p=1)):(~c||(s>v?m--:s<v&&m++),typeof o.type!="function"&&(o.__u|=4))):g[r]=null;if(p){for(h=[],u=[],r=0;r<s;r++)if((o=g[r])&&16&o.__u){for(m=0,f=h.length;m<f;)h[d=m+f>>1]<o.__i?m=d+1:f=d;h[m]=o.__i,u[r]=m+1}for(m=h.length;r--;)u[r]&&(u[r]==m?m--:g[r].__u|=4)}if(x)for(r=0;r<v;r++)!(a=t[r])||2&a.__u||(a.__e==n&&(n=Bs(a)),Zh(a,a));return n}function Rf(i,e,t,n){var s,r,o,a,l;if(typeof i.type=="function"){if(i.props.__P)return e;if(s=i.__k)for(r=0;r<s.length;r++)(o=s[r])&&(o.__=i,e=Rf(o,e,t,!1));return e}for(e&&!e.parentNode&&(e=Bs(i))&&!e.parentNode&&(e=null),a=i.__e,l=e;l&&l.nodeType==8;)l=l.nextSibling;for(a!=l&&(!n&&t.moveBefore&&a.parentNode?t.moveBefore(a,e):t.insertBefore(a,e||null)),e=a;(e=e&&e.nextSibling)&&e.nodeType==8&&!e.data.startsWith("$s"););return e}function Wg(i,e,t,n){var s,r=i.key,o=i.type,a=e[t],l=a&&!(2&a.__u);if(a===null&&r==null||l&&r==a.key&&o==a.type)return t;if(n>(l?1:0)){for(s=t-1;s>=0;s--)if((a=e[s])&&!(2&a.__u)&&r==a.key&&o==a.type)return s;for(s=t+1;s<e.length;s++)if((a=e[s])&&!(2&a.__u)&&r==a.key&&o==a.type)return s}return-1}function _f(i,e,t){t==null&&(t=""),e[0]=="-"?i.setProperty(e,t):i[e]=t}function Fa(i,e,t,n,s){var r,o;if(e=="style")if(typeof t=="string")i.style.cssText=t;else{if(typeof n=="string"&&(i.style.cssText=n=""),n)for(e in n)t&&e in t||_f(i.style,e);if(t)for(e in t)n&&t[e]===n[e]||_f(i.style,e,t[e])}else if(e[0]=="o"&&e[1]=="n")typeof t!="function"&&(t=null),(i.__e||(i.__e={}))[e]=t,t&&typeof n=="function"||(o=$h[e]||($h[e]=qg(e)),(i.__a||(i.__a={}))[e]=Yh,r=e!=(e=e.replace(Mf,"$1")),(e=e.slice(2))[0]<"a"&&(e=e.toLowerCase()),t?i.addEventListener(e,o,r):i.removeEventListener(e,o,r));else{if(s=="http://www.w3.org/2000/svg")e=e.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(e!="width"&&e!="height"&&e!="href"&&e!="list"&&e!="form"&&e!="tabIndex"&&e!="download"&&e!="rowSpan"&&e!="colSpan"&&e!="role"&&e!="popover"&&e in i)try{return void(i[e]=t??"")}catch{}if(typeof t=="function")return;t==null||t===!1&&e[4]!="-"?i.removeAttribute(e):i.setAttribute(e,e=="popover"&&t==1?"":t)}}function qg(i){return function(e){var t=this.__e;if(t){if(t=t[i],e[ka]==null)e[ka]=Yh++;else if(e[ka]<this.__a[i])return;return t(mt.event?mt.event(e):e)}}}function Kh(i,e,t,n,s,r,o,a,l,c){var h,u,f,d,v,x,m,p,g,b,S,w,_,y,M,L,C,D,F=e.type;if(e.constructor!==ho)return null;128&t.__u&&(l=32&t.__u,h=t.__c.__z)&&(e.__u|=l,u=r=[],h.nodeType==8?a=za(h,r):r.push(h),a=r[0]||a),(h=mt.__b)&&h(e);e:if(typeof F=="function"){f=o.length;try{if(p=e.props,g=(h=F.prototype)&&h.render,b=(h=F.contextType)&&n[h.__c],S=h?b?b.props.value:h.__:n,(d=t.__c)?(e.__c=d,2&d.__g&&(d.__g|=1)):(g?e.__c=d=new F(p,S):(e.__c=d=new Ba(p,S),d.constructor=F,d.render=$g),b&&b.sub(d),d.state||(d.state={}),d.__n=n,d.__g|=8,d.__h=[],d.__k=[]),g&&(d.__s||(d.__s=d.state),F.getDerivedStateFromProps&&(d.__s==d.state&&(d.__s=Os({},d.__s)),Os(d.__s,F.getDerivedStateFromProps(p,d.__s)))),v=d.props,x=d.state,d.__v=e,t.__c){if(p!==v&&g&&!F.getDerivedStateFromProps&&d.componentWillReceiveProps&&d.componentWillReceiveProps(p,S),e.__v==t.__v&&!(8&d.__g)||!(4&d.__g)&&d.shouldComponentUpdate&&d.shouldComponentUpdate(p,d.__s,S)===!1){e.__v!=t.__v&&(d.props=p,d.state=d.__s,d.__g&=-9),e.__e=t.__e,e.__k=t.__k,e.__k.some(function(P){P&&(P.__=e)}),Ha.push.apply(d.__h,d.__k),d.__k=[],d.__h.length&&o.push(d),a=Bs(t);break e}d.componentWillUpdate&&d.componentWillUpdate(p,d.__s,S),g&&d.componentDidUpdate&&d.__h.push(function(){d.componentDidUpdate(v,x,m)})}else g&&!F.getDerivedStateFromProps&&d.componentWillMount&&d.componentWillMount(),g&&d.componentDidMount&&d.__h.push(d.componentDidMount);d.context=S,d.props=p,d.__P=i,d.__g&=-5,w=mt.__r,_=g?1:25;do d.__g&=-9,w&&w(e),h=d.render(d.props,d.state=d.__s,d.context);while(8&d.__g&&--_);g&&(Ha.push.apply(d.__h,d.__k),d.__k=[]),d.state=d.__s,d.getChildContext&&(n=Os({},n,d.getChildContext())),g&&t.__c&&d.getSnapshotBeforeUpdate&&(m=d.getSnapshotBeforeUpdate(v,x)),y=h&&h.type===Dt&&h.key==null?h.props.children:h,p.__P&&(h=a,s=(i=p.__P).namespaceURI,l=r=null,t.props&&t.props.__P!=i&&(t.__k.some(function(P){P&&Zh(P,P)}),t.__k=null),a=t.__k&&Bs(t,0)),a=Ef(i,y,e,t,n,s,r,o,a,l,c),p.__P&&(e.__e=null,a=h),e.__u&=-161,u&&u.some(ks),d.__h.length&&o.push(d),1&d.__g&&(d.__g&=-4)}catch(P){if(o.length=f,e.__v=null,l||r)if(P&&P.then){if(e.__u|=128|l,r){for(~(C=r.indexOf(a||void 0))||(C=r.length);(D=r[C-1])&&D.nodeType==8;)C--;for(;C<r.length;C++)if(D=r[C])if(r[C]=null,M){if(D==L)break}else{if(D.nodeType!=8)break;D.data.startsWith("$s")&&(L=za(M=D))}}if(!M){for(;a&&a.nodeType==8&&a.nextSibling;)a=a.nextSibling;M=a}(h=za(M=e.__c.__z||(e.__c.__z=M)))?(e.__e=M,a=h):e.__e=a,a=a&&a.nextSibling}else r&&r.some(ks);else e.__e=t.__e;e.__k||(e.__k=t.__k||[]),e.__k.some(function(U){U&&(U.__=e)}),P&&P.then||Cf(e),(h=t.__c)&&h.__v!=e&&((e.__c=h).__v=e),mt.__e(P,e,t)}}else a=e.__e=Xg(t.__e,e,t,n,s,r,o,l,c,i);return(h=mt.diffed)&&h(e),a}function za(i,e){if(i&&i.nodeType==8&&i.data.startsWith("$s"))for(var t=1;i=i.nextSibling;){if(i.nodeType==8){if(i.data.startsWith("$s"))t++;else if(i.data.startsWith("/$s")&&!--t)return i}e&&e.push(i)}}function Cf(i){i&&(i.__c&&(i.__c.__g|=4),i.__k&&i.__k.some(Cf))}function Pf(i,e,t){for(var n=0;n<t.length;)Jh(t[n++],t[n++],t[n++]);mt.__c&&mt.__c(e,i),i.some(function(s){try{i=s.__h,s.__h=[],i.some(function(r){r.call(s)})}catch(r){mt.__e(r,s.__v)}})}function Xg(i,e,t,n,s,r,o,a,l,c){var h,u,f,d,v,x,m,p,g=t.props||Ga,b=e.props,S=e.type;if(S=="svg"?s="http://www.w3.org/2000/svg":S=="math"?s="http://www.w3.org/1998/Math/MathML":s||(s="http://www.w3.org/1999/xhtml"),r){for(h=0;h<r.length;h++)if((v=r[h])&&(S?v.localName==S:v.nodeType==3)){i=v,r[h]=null;break}}if(!i){if(p=c.ownerDocument||document,!S)return p.createTextNode(b);i=p.createElementNS(s,S,b.is?b:c),a&&(mt.__m&&mt.__m(e,r),a=!1),r=null}if(S){if(c=S=="template"&&i.content||i,r=S=="textarea"&&b.defaultValue!=null?null:r&&Tf.call(c.childNodes),!a&&r)for(g={},h=0;h<i.attributes.length;h++)g[(v=i.attributes[h]).name]=v.value;for(h in g)v=g[h],h=="dangerouslySetInnerHTML"?f=v:h=="children"||h in b||h=="value"&&"defaultValue"in b||h=="checked"&&"defaultChecked"in b||Fa(i,h,null,v,s);for(h in b)v=b[h],h=="children"?d=v:h=="dangerouslySetInnerHTML"?u=v:h=="value"?x=v:h=="checked"?m=v:a&&typeof v!="function"||g[h]===v||Fa(i,h,v,g[h],s);u?(a||f&&(u.__html==f.__html||u.__html==i.innerHTML)||(i.innerHTML=u.__html),e.__k=[]):(f&&(i.textContent=""),(S=="foreignObject"||s=="http://www.w3.org/1998/Math/MathML"&&Gg.test(S))&&(s="http://www.w3.org/1999/xhtml"),Ef(c,d,e,t,n,s,r,o,r?r[0]:t.__k&&Bs(t,0),a,l),r&&r.some(ks)),a&&S!="textarea"||(h="value",S=="progress"&&x==null?i.removeAttribute(h):x==null||x===i[h]&&(S!="progress"||x)||Fa(i,h,x,g[h],s),h="checked",m!=null&&m!=i[h]&&Fa(i,h,m,g[h],s))}else g===b||a&&i.data==b||(i.data=b);return i}function Jh(i,e,t,n){try{typeof i=="function"?e?e.__x=i(e)||1:n&&(n=n.__c||n.__e)&&(e=n.__x)&&(n.__x=null,typeof e=="function"?e():i(null)):i.current=e}catch(s){mt.__e(s,t)}}function Zh(i,e,t){var n,s,r,o;if(mt.unmount&&mt.unmount(i),!(n=i.ref)||n.current&&n.current!=i.__e||Jh(n,null,e,i),n=i.__c){if(n.componentWillUnmount)try{n.componentWillUnmount()}catch(a){mt.__e(a,e)}n.__P=n.__n=null}if(n=i.__k)for(o=0;o<n.length;o++)n[o]&&Zh(n[o],e,typeof i.type!="function"||t&&!i.props.__P);t||((n=i.__c)&&(n=n.__z)&&(s=za(n,r=[]))&&(n==i.__e&&r.some(ks),ks(s),ks(n)),ks(i.__e)),i.__e=i.__c=i.__=null}function $g(i,e,t){return this.constructor(i,t)}function Qh(i,e){var t,n,s,r;mt.__&&mt.__(i,e),e.nodeType==9&&(e=e.documentElement),n=(t=i&&32&i.__u)?null:e.__k,e.__k=Oa(Dt,{children:[i]}),s=[],r=[],Kh(e,e.__k,n||Ga,Ga,e.namespaceURI,n?null:e.firstChild?Tf.call(e.childNodes):null,s,n?n.__e:e.firstChild,t,r),Pf(s,e.__k,r),e.__k.props.children=null}mt={__e:function(i,e,t,n){for(var s,r,o;e=e.__;)if((s=e.__c)&&(e=s.__v)&&!(1&s.__g)){s.__g|=4;try{if((o=(r=s.constructor)&&r.getDerivedStateFromError)&&s.setState(r.getDerivedStateFromError(i)),s.componentDidCatch&&(s.componentDidCatch(i,n||{}),o=1),o&&8&s.__g)return void(s.__g|=2)}catch(a){i=a}}throw Va=0,i}},bf=0,zg=function(i){return i!=null&&i.constructor===ho},Ba.prototype.setState=function(i,e){var t=this.__s;t&&t!=this.state||(t=this.__s=Os({},this.state)),typeof i=="function"&&(i=i(Os({},t),this.props)),i&&(Os(t,i),this.__v&&(e&&this.__k.push(e),xf(this)))},Ba.prototype.forceUpdate=function(i){this.__v&&(this.__g|=4,i&&this.__h.push(i),xf(this))},Ba.prototype.render=Dt,us=[],Va=0,Sf=function(i,e){return i.__v.__b-e.__v.__b},ka=Symbol(),Mf=/(PointerCapture)$|Capture$/i,Yh=0,$h={},Vg=0;var cp=0,Pu=1,hp=2;var Fo=1,up=2,Gr=3,Li=0,$t=1,Ot=2,is=0,Di=1,on=2,Iu=3,Lu=4,dp=5;var js=100,fp=101,pp=102,mp=103,gp=104,vp=200,yp=201,xp=202,_p=203,Du=204,Nu=205,bp=206,Sp=207,Mp=208,wp=209,Tp=210,Ap=211,Ep=212,Rp=213,Cp=214,Sl=0,Ml=1,wl=2,Nr=3,Tl=4,Al=5,El=6,Rl=7,Uu=0,Pp=1,Ip=2,ii=0,Fu=1,ku=2,Ou=3,Bu=4,zu=5,Vu=6,Gu=7;var Hu=300,ss=301,bs=302,ko=303,Oo=304,Xs=1e3,An=1001,Cl=1002,Rt=1003,tc=1004;var Wu=1005;var Mt=1006,Lp=1007;var si=1008;var En=1009,qu=1010,Xu=1011,Hr=1012,nc=1013,Gn=1014,an=1015,ln=1016,ic=1017,sc=1018,er=1020,$u=35902,Yu=35899,Ku=1021,Ju=1022,zt=1023,Ri=1026,Ni=1027,Wr=1028,rc=1029,Ss=1030,oc=1031;var ac=1033,Bo=33776,zo=33777,Vo=33778,Go=33779,lc=35840,cc=35841,hc=35842,uc=35843,dc=36196,fc=37492,pc=37496,mc=37488,gc=37489,Ho=37490,vc=37491,yc=37808,xc=37809,_c=37810,bc=37811,Sc=37812,Mc=37813,wc=37814,Tc=37815,Ac=37816,Ec=37817,Rc=37818,Cc=37819,Pc=37820,Ic=37821,Lc=36492,Dc=36494,Nc=36495,Uc=36283,Fc=36284,Wo=36285,kc=36286;var xo=2300,Pl=2301,_l=2302,Mu=2303,wu=2400,Tu=2401,Au=2402;var Dp=3200;var Zu=0,Np=1,Hn="",qt="srgb",_o="srgb-linear",bo="linear",_t="srgb";var bl=7680;var Up=519,Fp=512,kp=513,Op=514,qo=515,Bp=516,zp=517,Xo=518,Qu=519,Vp=35044,Oc=35048;var bt="300 es",jn=2e3,So=2001;function Yg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Kg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Kg.Float16Array=Float16Array);function Jg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Mo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gp(){let i=Mo("canvas");return i.style.display="block",i}var If={},Ur=null;function ju(...i){let e="THREE."+i.shift();Ur?Ur("log",e,...i):console.log(e,...i)}function Hp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ge(...i){i=Hp(i);let e="THREE."+i.shift();if(Ur)Ur("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function qe(...i){i=Hp(i);let e="THREE."+i.shift();if(Ur)Ur("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ei(...i){let e=i.join(" ");e in If||(If[e]=!0,Ge(...i))}function Wp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var qp={[Sl]:Sl,[wl]:El,[Tl]:Tl,[Nr]:Al,[Ml]:Ml,[El]:wl,[Rl]:Rl,[Al]:Nr},Ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var jh=Math.PI/180,Il=180/Math.PI;function $o(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function nt(i,e,t){return Math.max(e,Math.min(t,i))}function Zg(i,e){return(i%e+e)%e}function eu(i,e,t){return(1-t)*i+t*e}function Bc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ed(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qg(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=ed(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function jg(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=ed(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Le=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ke=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],v=r[o+2],x=r[o+3];if(u!==x||l!==f||c!==d||h!==v){let m=l*f+c*d+h*v+u*x;m<0&&(f=-f,d=-d,v=-v,x=-x,m=-m);let p=1-a;if(m<.9995){let g=Math.acos(m),b=Math.sin(g);p=Math.sin(p*g)/b,a=Math.sin(a*g)/b,l=l*p+f*a,c=c*p+d*a,h=h*p+v*a,u=u*p+x*a}else{l=l*p+f*a,c=c*p+d*a,h=h*p+v*a,u=u*p+x*a;let g=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=g,c*=g,h*=g,u*=g}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],v=r[o+3];return e[t]=a*v+h*u+l*d-c*f,e[t+1]=l*v+h*f+c*u-a*d,e[t+2]=c*v+h*d+a*f-l*u,e[t+3]=h*v-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),v=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*v,this._y=c*d*u-f*h*v,this._z=c*h*v+f*d*u,this._w=c*h*u-f*d*v;break;case"YXZ":this._x=f*h*u+c*d*v,this._y=c*d*u-f*h*v,this._z=c*h*v-f*d*u,this._w=c*h*u+f*d*v;break;case"ZXY":this._x=f*h*u-c*d*v,this._y=c*d*u+f*h*v,this._z=c*h*v+f*d*u,this._w=c*h*u-f*d*v;break;case"ZYX":this._x=f*h*u-c*d*v,this._y=c*d*u+f*h*v,this._z=c*h*v-f*d*u,this._w=c*h*u+f*d*v;break;case"YZX":this._x=f*h*u+c*d*v,this._y=c*d*u+f*h*v,this._z=c*h*v-f*d*u,this._w=c*h*u-f*d*v;break;case"XZY":this._x=f*h*u-c*d*v,this._y=c*d*u-f*h*v,this._z=c*h*v+f*d*u,this._w=c*h*u+f*d*v;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},T=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return tu.copy(this).projectOnVector(e),this.sub(tu)}reflect(e){return this.sub(tu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tu=new T,Lf=new ke,Ue=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],v=n[8],x=s[0],m=s[3],p=s[6],g=s[1],b=s[4],S=s[7],w=s[2],_=s[5],y=s[8];return r[0]=o*x+a*g+l*w,r[3]=o*m+a*b+l*_,r[6]=o*p+a*S+l*y,r[1]=c*x+h*g+u*w,r[4]=c*m+h*b+u*_,r[7]=c*p+h*S+u*y,r[2]=f*x+d*g+v*w,r[5]=f*m+d*b+v*_,r[8]=f*p+d*S+v*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,v=t*u+n*f+s*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/v;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Ei("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nu.makeScale(e,t)),this}rotate(e){return Ei("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nu.makeRotation(-e)),this}translate(e,t){return Ei("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},nu=new Ue,Df=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nf=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function e1(){let i={enabled:!0,workingColorSpace:_o,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_t&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_t&&(s.r=Dr(s.r),s.g=Dr(s.g),s.b=Dr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hn?bo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_o]:{primaries:e,whitePoint:n,transfer:bo,toXYZ:Df,fromXYZ:Nf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:qt},outputColorSpaceConfig:{drawingBufferColorSpace:qt}},[qt]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:Df,fromXYZ:Nf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:qt}}}),i}var rt=e1();function Zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Dr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var xr,Ll=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xr===void 0&&(xr=Mo("canvas")),xr.width=e.width,xr.height=e.height;let s=xr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=xr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Mo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Zi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Zi(t[n]/255)*255):t[n]=Zi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},t1=0,Fr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:t1++}),this.uuid=$o(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(iu(s[o].image)):r.push(iu(s[o]))}else r=iu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function iu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ll.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}var n1=0,su=new T,rn=class i extends Ci{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=An,s=An,r=Mt,o=si,a=zt,l=En,c=i.DEFAULT_ANISOTROPY,h=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:n1++}),this.uuid=$o(),this.name="",this.source=new Fr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(su).x}get height(){return this.source.getSize(su).y}get depth(){return this.source.getSize(su).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xs:e.x=e.x-Math.floor(e.x);break;case An:e.x=e.x<0?0:1;break;case Cl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xs:e.y=e.y-Math.floor(e.y);break;case An:e.y=e.y<0?0:1;break;case Cl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=Hu;rn.DEFAULT_ANISOTROPY=1;var Re=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=nt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],v=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(v+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,S=(d+1)/2,w=(p+1)/2,_=(h+f)/4,y=(u+x)/4,M=(v+m)/4;return b>S&&b>w?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=_/n,r=y/n):S>w?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=_/s,r=M/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=y/r,s=M/r),this.set(n,s,r,t),this}let g=Math.sqrt((m-v)*(m-v)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(g)<.001&&(g=1),this.x=(m-v)/g,this.y=(u-x)/g,this.z=(f-h)/g,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Dl=class extends Ci{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Re(0,0,e,t),this.scissorTest=!1,this.viewport=new Re(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new rn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Mt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Fr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xt=class extends Dl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},wo=class extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nl=class extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ee=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,v,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,v,x,m)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,v,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=v,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/_r.setFromMatrixColumn(e,0).length(),r=1/_r.setFromMatrixColumn(e,1).length(),o=1/_r.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,v=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+v*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=v+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,v=c*h,x=c*u;t[0]=f+x*a,t[4]=v*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-v,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,v=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=v+d*a,t[1]=d+v*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,v=a*h,x=a*u;t[0]=l*h,t[4]=v*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-v,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,v=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=v*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+v,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*l,d=o*c,v=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-v,t[2]=v*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(i1,e,s1)}lookAt(e,t,n){let s=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),ds.crossVectors(n,On),ds.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),ds.crossVectors(n,On)),ds.normalize(),Wa.crossVectors(On,ds),s[0]=ds.x,s[4]=Wa.x,s[8]=On.x,s[1]=ds.y,s[5]=Wa.y,s[9]=On.y,s[2]=ds.z,s[6]=Wa.z,s[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],v=n[2],x=n[6],m=n[10],p=n[14],g=n[3],b=n[7],S=n[11],w=n[15],_=s[0],y=s[4],M=s[8],L=s[12],C=s[1],D=s[5],F=s[9],P=s[13],U=s[2],z=s[6],V=s[10],B=s[14],Y=s[3],W=s[7],J=s[11],le=s[15];return r[0]=o*_+a*C+l*U+c*Y,r[4]=o*y+a*D+l*z+c*W,r[8]=o*M+a*F+l*V+c*J,r[12]=o*L+a*P+l*B+c*le,r[1]=h*_+u*C+f*U+d*Y,r[5]=h*y+u*D+f*z+d*W,r[9]=h*M+u*F+f*V+d*J,r[13]=h*L+u*P+f*B+d*le,r[2]=v*_+x*C+m*U+p*Y,r[6]=v*y+x*D+m*z+p*W,r[10]=v*M+x*F+m*V+p*J,r[14]=v*L+x*P+m*B+p*le,r[3]=g*_+b*C+S*U+w*Y,r[7]=g*y+b*D+S*z+w*W,r[11]=g*M+b*F+S*V+w*J,r[15]=g*L+b*P+S*B+w*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],v=e[3],x=e[7],m=e[11],p=e[15],g=l*d-c*f,b=a*d-c*u,S=a*f-l*u,w=o*d-c*h,_=o*f-l*h,y=o*u-a*h;return t*(x*g-m*b+p*S)-n*(v*g-m*w+p*_)+s*(v*b-x*w+p*y)-r*(v*S-x*_+m*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],v=e[12],x=e[13],m=e[14],p=e[15],g=t*a-n*o,b=t*l-s*o,S=t*c-r*o,w=n*l-s*a,_=n*c-r*a,y=s*c-r*l,M=h*x-u*v,L=h*m-f*v,C=h*p-d*v,D=u*m-f*x,F=u*p-d*x,P=f*p-d*m,U=g*P-b*F+S*D+w*C-_*L+y*M;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/U;return e[0]=(a*P-l*F+c*D)*z,e[1]=(s*F-n*P-r*D)*z,e[2]=(x*y-m*_+p*w)*z,e[3]=(f*_-u*y-d*w)*z,e[4]=(l*C-o*P-c*L)*z,e[5]=(t*P-s*C+r*L)*z,e[6]=(m*S-v*y-p*b)*z,e[7]=(h*y-f*S+d*b)*z,e[8]=(o*F-a*C+c*M)*z,e[9]=(n*C-t*F-r*M)*z,e[10]=(v*_-x*S+p*g)*z,e[11]=(u*S-h*_-d*g)*z,e[12]=(a*L-o*D-l*M)*z,e[13]=(t*D-n*L+s*M)*z,e[14]=(x*b-v*w-m*g)*z,e[15]=(h*w-u*b+f*g)*z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,v=r*u,x=o*h,m=o*u,p=a*u,g=l*c,b=l*h,S=l*u,w=n.x,_=n.y,y=n.z;return s[0]=(1-(x+p))*w,s[1]=(d+S)*w,s[2]=(v-b)*w,s[3]=0,s[4]=(d-S)*_,s[5]=(1-(f+p))*_,s[6]=(m+g)*_,s[7]=0,s[8]=(v+b)*y,s[9]=(m-g)*y,s[10]=(1-(f+x))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=_r.set(s[0],s[1],s[2]).length(),a=_r.set(s[4],s[5],s[6]).length(),l=_r.set(s[8],s[9],s[10]).length();r<0&&(o=-o),fi.copy(this);let c=1/o,h=1/a,u=1/l;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=h,fi.elements[5]*=h,fi.elements[6]*=h,fi.elements[8]*=u,fi.elements[9]*=u,fi.elements[10]*=u,t.setFromRotationMatrix(fi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=jn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),v,x;if(l)v=r/(o-r),x=o*r/(o-r);else if(a===jn)v=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===So)v=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=jn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),v,x;if(l)v=1/(o-r),x=o/(o-r);else if(a===jn)v=-2/(o-r),x=-(o+r)/(o-r);else if(a===So)v=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=v,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},_r=new T,fi=new Ee,i1=new T(0,0,0),s1=new T(1,1,1),ds=new T,Wa=new T,On=new T,Uf=new Ee,Ff=new ke,Pi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Uf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Uf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ff.setFromEuler(this),this.setFromQuaternion(Ff,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pi.DEFAULT_ORDER="XYZ";var To=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},r1=0,kf=new T,br=new ke,Xi=new Ee,qa=new T,uo=new T,o1=new T,a1=new ke,Of=new T(1,0,0),Bf=new T(0,1,0),zf=new T(0,0,1),Vf={type:"added"},l1={type:"removed"},Sr={type:"childadded",child:null},ru={type:"childremoved",child:null},ou=!0,au=!0,Bt=class i extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:r1++}),this.uuid=$o(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new T,t=new Pi,n=new ke,s=new T(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ee},normalMatrix:{value:new Ue}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=ou,this.matrixWorldAutoUpdate=au,this.matrixWorldNeedsUpdate=!1,this.layers=new To,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.multiply(br),this}rotateOnWorldAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.premultiply(br),this}rotateX(e){return this.rotateOnAxis(Of,e)}rotateY(e){return this.rotateOnAxis(Bf,e)}rotateZ(e){return this.rotateOnAxis(zf,e)}translateOnAxis(e,t){return kf.copy(e).applyQuaternion(this.quaternion),this.position.add(kf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Of,e)}translateY(e){return this.translateOnAxis(Bf,e)}translateZ(e){return this.translateOnAxis(zf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?qa.copy(e):qa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(uo,qa,this.up):Xi.lookAt(qa,uo,this.up),this.quaternion.setFromRotationMatrix(Xi),s&&(Xi.extractRotation(s.matrixWorld),br.setFromRotationMatrix(Xi),this.quaternion.premultiply(br.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vf),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null):qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(l1),ru.child=e,this.dispatchEvent(ru),ru.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vf),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,e,o1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,a1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),v=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),v.length>0&&(n.nodes=v)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ou}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ou=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),au}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),au=e}};Bt.DEFAULT_UP=new T(0,1,0);var qs=class extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},c1={type:"move"},kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,v=.005;c.inputState.pinching&&f>d+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(c1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new qs;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Xp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},zs={h:0,s:0,l:0};function lu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Fe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=rt.workingColorSpace){if(e=Zg(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=lu(o,r,e+1/3),this.g=lu(o,r,e),this.b=lu(o,r,e-1/3)}return rt.colorSpaceToWorking(this,s),this}setStyle(e,t=qt){function n(r){r!==void 0&&parseFloat(r)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qt){let n=Xp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}copyLinearToSRGB(e){return this.r=Dr(e.r),this.g=Dr(e.g),this.b=Dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return rt.workingToColorSpace(_n.copy(this),e),Math.round(nt(_n.r*255,0,255))*65536+Math.round(nt(_n.g*255,0,255))*256+Math.round(nt(_n.b*255,0,255))}getHexString(e=qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(_n.copy(this),t);let n=_n.r,s=_n.g,r=_n.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=qt){rt.workingToColorSpace(_n.copy(this),e);let t=_n.r,n=_n.g,s=_n.b;return e!==qt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+t,pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pi),e.getHSL(zs),pi.s===0&&(pi.h=zs.h),zs.s===0&&(zs.h=pi.h);let n=eu(pi.h,zs.h,t),s=eu(pi.s,zs.s,t),r=eu(pi.l,zs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new Fe;Fe.NAMES=Xp;var Qi=class extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},mi=new T,$i=new T,cu=new T,Yi=new T,Mr=new T,wr=new T,Gf=new T,hu=new T,uu=new T,du=new T,fu=new Re,pu=new Re,mu=new Re,Ao=class i{constructor(e=new T,t=new T,n=new T){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),mi.subVectors(e,t),s.cross(mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){mi.subVectors(s,t),$i.subVectors(n,t),cu.subVectors(e,t);let o=mi.dot(mi),a=mi.dot($i),l=mi.dot(cu),c=$i.dot($i),h=$i.dot(cu),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,v=(o*h-a*l)*f;return r.set(1-d-v,v,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yi.x),l.addScaledVector(o,Yi.y),l.addScaledVector(a,Yi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return fu.setScalar(0),pu.setScalar(0),mu.setScalar(0),fu.fromBufferAttribute(e,t),pu.fromBufferAttribute(e,n),mu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(fu,r.x),o.addScaledVector(pu,r.y),o.addScaledVector(mu,r.z),o}static isFrontFacing(e,t,n,s){return mi.subVectors(n,t),$i.subVectors(e,t),mi.cross($i).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),mi.cross($i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Mr.subVectors(s,n),wr.subVectors(r,n),hu.subVectors(e,n);let l=Mr.dot(hu),c=wr.dot(hu);if(l<=0&&c<=0)return t.copy(n);uu.subVectors(e,s);let h=Mr.dot(uu),u=wr.dot(uu);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Mr,o);du.subVectors(e,r);let d=Mr.dot(du),v=wr.dot(du);if(v>=0&&d<=v)return t.copy(r);let x=d*c-l*v;if(x<=0&&c>=0&&v<=0)return a=c/(c-v),t.copy(n).addScaledVector(wr,a);let m=h*v-d*u;if(m<=0&&u-h>=0&&d-v>=0)return Gf.subVectors(r,s),a=(u-h)/(u-h+(d-v)),t.copy(s).addScaledVector(Gf,a);let p=1/(m+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(Mr,o).addScaledVector(wr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ii=class{constructor(e=new T(1/0,1/0,1/0),t=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,gi):gi.fromBufferAttribute(r,o),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xa.copy(n.boundingBox)),Xa.applyMatrix4(e.matrixWorld),this.union(Xa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(fo),$a.subVectors(this.max,fo),Tr.subVectors(e.a,fo),Ar.subVectors(e.b,fo),Er.subVectors(e.c,fo),!gu(h1,Tr,Ar,Er,$a)))return!1;fs.subVectors(Ar,Tr),ps.subVectors(Er,Ar),Vs.subVectors(Tr,Er);let t=[0,-fs.z,fs.y,0,-ps.z,ps.y,0,-Vs.z,Vs.y,fs.z,0,-fs.x,ps.z,0,-ps.x,Vs.z,0,-Vs.x,-fs.y,fs.x,0,-ps.y,ps.x,0,-Vs.y,Vs.x,0];return gu(t,Tr,Ar,Er,$a)?(Ya.crossVectors(fs,ps),t=[Ya.x,Ya.y,Ya.z],gu(t,Tr,Ar,Er,$a)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ki=[new T,new T,new T,new T,new T,new T,new T,new T],gi=new T,Xa=new Ii,Tr=new T,Ar=new T,Er=new T,fs=new T,ps=new T,Vs=new T,fo=new T,$a=new T,Ya=new T,Gs=new T,h1=[1,0,0,0,1,0,0,0,1];function gu(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Gs.fromArray(i,r);let a=s.x*Math.abs(Gs.x)+s.y*Math.abs(Gs.y)+s.z*Math.abs(Gs.z),l=e.dot(Gs),c=t.dot(Gs),h=n.dot(Gs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Wt=new T,Ka=new Le,u1=0,Ze=class extends Ci{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:u1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Vp,this.updateRanges=[],this.gpuType=an,this.version=0,this._normalizationScale=e!==void 0?ed(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ka.fromBufferAttribute(this,t),Ka.applyMatrix3(e),this.setXY(t,Ka.x,Ka.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Qg(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):jg(e,this.array)}};var $s=class extends Ze{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ys=class extends Ze{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ct=class extends Ze{constructor(e,t,n){super(new Float32Array(e),t,n)}},d1=new Ii,po=new T,vu=new T,ei=class{constructor(e=new T,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):d1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;po.subVectors(e,this.center);let t=po.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(po,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(po.copy(e.center).add(vu)),this.expandByPoint(po.copy(e.center).sub(vu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},f1=0,Qn=new Ee,yu=new Bt,Rr=new T,Bn=new Ii,mo=new Ii,Ti=new T,Ja=new T,Za=new T,at=class i extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:f1++}),this.uuid=$o(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yg(e)?Ys:$s)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ue().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,t,n){return Qn.makeTranslation(e,t,n),this.applyMatrix4(Qn),this}scale(e,t,n){return Qn.makeScale(e,t,n),this.applyMatrix4(Qn),this}lookAt(e){return yu.lookAt(e),yu.updateMatrix(),this.applyMatrix4(yu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ct(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ja.addVectors(this.boundingBox.min,Bn.min),Za.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(Ja),this.boundingBox.expandByPoint(Za)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(e){let n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];mo.setFromBufferAttribute(a),this.morphTargetsRelative?(Ja.addVectors(Bn.min,mo.min),Za.addVectors(Bn.max,mo.max),Bn.expandByPoint(Ja),Bn.expandByPoint(Za)):(Bn.expandByPoint(mo.min),Bn.expandByPoint(mo.max))}Bn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Ti.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ti));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ti.fromBufferAttribute(a,c),l&&(Rr.fromBufferAttribute(e,c),Ti.add(Rr)),s=Math.max(s,n.distanceToSquared(Ti))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ze(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)a[L]=new T,l[L]=new T;let h=new T,u=new T,f=new T,d=new Le,v=new Le,x=new Le,m=new T,p=new T;function g(L,C,D){c[L]=c[C]=c[D]=1,h.fromBufferAttribute(n,L),u.fromBufferAttribute(n,C),f.fromBufferAttribute(n,D),d.fromBufferAttribute(r,L),v.fromBufferAttribute(r,C),x.fromBufferAttribute(r,D),u.sub(h),f.sub(h),v.sub(d),x.sub(d);let F=1/(v.x*x.y-x.x*v.y);isFinite(F)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(f,-v.y).multiplyScalar(F),p.copy(f).multiplyScalar(v.x).addScaledVector(u,-x.x).multiplyScalar(F),a[L].add(m),a[C].add(m),a[D].add(m),l[L].add(p),l[C].add(p),l[D].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let L=0,C=b.length;L<C;++L){let D=b[L],F=D.start,P=D.count;for(let U=F,z=Math.min(e.count,F+P);U<z;U+=3)g(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let S=new T,w=new T,_=new T,y=new T;function M(L){_.fromBufferAttribute(s,L),y.copy(_);let C=a[L];S.copy(C),S.sub(_.multiplyScalar(_.dot(C))).normalize(),S.lengthSq()===0&&(Math.abs(y.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(y,S).normalize()),w.crossVectors(y,C);let F=w.dot(l[L])<0?-1:1;o.setXYZW(L,S.x,S.y,S.z,F)}for(let L=0,C=n.count;L<C;++L)c[L]&&M(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ze(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new T,r=new T,o=new T,a=new T,l=new T,c=new T,h=new T,u=new T;if(e)for(let f=0,d=e.count;f<d;f+=3){let v=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,v),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ti.fromBufferAttribute(e,t),Ti.normalize(),e.setXYZ(t,Ti.x,Ti.y,Ti.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,v=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)f[v++]=c[d++]}return new Ze(f,h,u)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var xu=new T,p1=new T,m1=new Ue,vi=class{constructor(e=new T(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=xu.subVectors(n,t).cross(p1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(xu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||m1.getNormalMatrix(e),s=this.coplanarPoint(xu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},g1=0,ji=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:g1++}),this.uuid=$o(),this.name="",this.type="Material",this.blending=Di,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Du,this.blendDst=Nu,this.blendEquation=js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Up,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bl,this.stencilZFail=bl,this.stencilZPass=bl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Fe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new vi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Le().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ji=new T,_u=new T,Qa=new T,ja=new T,Or=class{constructor(e=new T,t=new T(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ji.copy(this.origin).addScaledVector(this.direction,t),Ji.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){_u.copy(e).add(t).multiplyScalar(.5),Qa.copy(t).sub(e).normalize(),ja.copy(this.origin).sub(_u);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Qa),a=ja.dot(this.direction),l=-ja.dot(Qa),c=ja.lengthSq(),h=Math.abs(1-o*o),u,f,d,v;if(h>0)if(u=o*l-a,f=o*a-l,v=r*h,u>=0)if(f>=-v)if(f<=v){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-v?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=v?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(_u).addScaledVector(Qa,f),d}intersectSphere(e,t){if(e.radius<0)return null;Ji.subVectors(e.center,this.origin);let n=Ji.dot(this.direction),s=Ji.dot(Ji)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ji)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,d=e.z-o.z,v=t.x-o.x,x=t.y-o.y,m=t.z-o.z,p=n.x-o.x,g=n.y-o.y,b=n.z-o.z,S=Math.abs(l),w=Math.abs(c),_=Math.abs(h),y,M,L,C,D,F,P,U,z,V,B,Y;if(S>=w&&S>=_?(L=l,F=u,z=v,Y=p,l>=0?(y=c,M=h,C=f,D=d,P=x,U=m,V=g,B=b):(y=h,M=c,C=d,D=f,P=m,U=x,V=b,B=g)):w>=_?(L=c,F=f,z=x,Y=g,c>=0?(y=h,M=l,C=d,D=u,P=m,U=v,V=b,B=p):(y=l,M=h,C=u,D=d,P=v,U=m,V=p,B=b)):(L=h,F=d,z=m,Y=b,h>=0?(y=l,M=c,C=u,D=f,P=v,U=x,V=p,B=g):(y=c,M=l,C=f,D=u,P=x,U=v,V=g,B=p)),L===0)return null;let W=y/L,J=M/L,le=1/L,K=C-W*F,de=D-J*F,$=P-W*z,ce=U-J*z,fe=V-W*Y,we=B-J*Y,se=fe*ce-we*$,Be=K*we-de*fe,gt=$*de-ce*K;if(s){if(se<0||Be<0||gt<0)return null}else if((se<0||Be<0||gt<0)&&(se>0||Be>0||gt>0))return null;let Ve=se+Be+gt;if(Ve===0)return null;let ot=le*(se*F+Be*z+gt*Y);return(Ve>0?ot<0:ot>0)?null:this.at(ot/Ve,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gs=class extends ji{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=Uu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Hf=new Ee,Hs=new Or,el=new ei,Wf=new T,tl=new T,nl=new T,il=new T,qf=new T,Xf=new T,$f=new T,sl=new Le,rl=new Le,ol=new Le,bu=new Re,al=new Re,Yf=new T,ll=new T,Ye=class extends Bt{constructor(e=new at,t=new gs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){al.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(bu.fromBufferAttribute(o[c],t),a?al.addScaledVector(bu,u):al.addScaledVector(bu.sub(n),u))}n.add(al)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(r),Hs.copy(e.ray).recast(e.near),!(el.containsPoint(Hs.origin)===!1&&(Hs.intersectSphere(el,Wf)===null||Hs.origin.distanceToSquared(Wf)>(e.far-e.near)**2))&&(Hf.copy(r).invert(),Hs.copy(e.ray).applyMatrix4(Hf),!(n.boundingBox!==null&&Hs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Hs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,x=f.length;v<x;v++){let m=f[v],p=o[m.materialIndex],g=Math.max(m.start,d.start),b=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let S=g,w=b;S<w;S+=3){let _=a.getX(S),y=a.getX(S+1),M=a.getX(S+2);s=cl(this,p,e,n,c,h,u,_,y,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let v=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=v,p=x;m<p;m+=3){let g=a.getX(m),b=a.getX(m+1),S=a.getX(m+2);s=cl(this,o,e,n,c,h,u,g,b,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,x=f.length;v<x;v++){let m=f[v],p=o[m.materialIndex],g=Math.max(m.start,d.start),b=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let S=g,w=b;S<w;S+=3){let _=S,y=S+1,M=S+2;s=cl(this,p,e,n,c,h,u,_,y,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let v=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=v,p=x;m<p;m+=3){let g=m,b=m+1,S=m+2;s=cl(this,o,e,n,c,h,u,g,b,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function v1(i,e,t,n,s,r,o,a){let l;if(e.side===$t?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Li,a),l===null)return null;ll.copy(a),ll.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ll);return c<t.near||c>t.far?null:{distance:c,point:ll.clone(),object:i}}function cl(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,tl),i.getVertexAttribute("position",l,nl),i.getVertexAttribute("position",c,il);let h=v1(i,e,t,n,tl,nl,il,Yf);if(h){let u=new T;Ao.getBarycoord(Yf,tl,nl,il,u),s&&(i.getVertexAttribute("uv",a,sl),i.getVertexAttribute("uv",l,rl),i.getVertexAttribute("uv",c,ol),h.uv=new Le().addScaledVector(sl,u.x).addScaledVector(rl,u.y).addScaledVector(ol,u.z)),r&&(i.getVertexAttribute("uv1",a,sl),i.getVertexAttribute("uv1",l,rl),i.getVertexAttribute("uv1",c,ol),h.uv1=new Le().addScaledVector(sl,u.x).addScaledVector(rl,u.y).addScaledVector(ol,u.z)),o&&(i.getVertexAttribute("normal",a,qf),i.getVertexAttribute("normal",l,Xf),i.getVertexAttribute("normal",c,$f),h.normal=new T().addScaledVector(qf,u.x).addScaledVector(Xf,u.y).addScaledVector($f,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new T,materialIndex:0};Ao.getNormal(tl,nl,il,f.normal),h.face=f,h.barycoord=u}return h}var es=class extends rn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Rt,h=Rt,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ti=class extends Ze{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Cr=new Ee,Kf=new Ee,hl=[],Jf=new Ii,y1=new Ee,go=new Ye,vo=new ei,Eo=class extends Ye{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ti(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,y1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ii),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cr),Jf.copy(e.boundingBox).applyMatrix4(Cr),this.boundingBox.union(Jf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ei),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cr),vo.copy(e.boundingSphere).applyMatrix4(Cr),this.boundingSphere.union(vo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(go.geometry=this.geometry,go.material=this.material,go.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vo.copy(this.boundingSphere),vo.applyMatrix4(n),e.ray.intersectsSphere(vo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Cr),Kf.multiplyMatrices(n,Cr),go.matrixWorld=Kf,go.raycast(e,hl);for(let o=0,a=hl.length;o<a;o++){let l=hl[o];l.instanceId=r,l.object=this,t.push(l)}hl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ti(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new es(new Float32Array(s*this.count),s,this.count,Wr,an));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ws=new ei,x1=new Le(.5,.5),ul=new T,Ks=class{constructor(e=new vi,t=new vi,n=new vi,s=new vi,r=new vi,o=new vi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=jn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],v=r[8],x=r[9],m=r[10],p=r[11],g=r[12],b=r[13],S=r[14],w=r[15];if(s[0].setComponents(c-o,d-h,p-v,w-g).normalize(),s[1].setComponents(c+o,d+h,p+v,w+g).normalize(),s[2].setComponents(c+a,d+u,p+x,w+b).normalize(),s[3].setComponents(c-a,d-u,p-x,w-b).normalize(),n)s[4].setComponents(l,f,m,S).normalize(),s[5].setComponents(c-l,d-f,p-m,w-S).normalize();else if(s[4].setComponents(c-l,d-f,p-m,w-S).normalize(),t===jn)s[5].setComponents(c+l,d+f,p+m,w+S).normalize();else if(t===So)s[5].setComponents(l,f,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ws)}intersectsSprite(e){Ws.center.set(0,0,0);let t=x1.distanceTo(e.center);return Ws.radius=.7071067811865476+t,Ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ws)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ul.x=s.normal.x>0?e.max.x:e.min.x,ul.y=s.normal.y>0?e.max.y:e.min.y,ul.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ul)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zf=new Ee,Ul=class i{constructor(){this.coordinateSystem=jn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Zf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ks),n[s].setFromProjectionMatrix(Zf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ks),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Br=class extends ji{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Fl=new T,kl=new T,Qf=new Ee,yo=new Or,dl=new ei,Su=new T,jf=new T,Ol=class extends Bt{constructor(e=new at,t=new Br){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Fl.fromBufferAttribute(t,s-1),kl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Fl.distanceTo(kl);e.setAttribute("lineDistance",new ct(n,1))}else Ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dl.copy(n.boundingSphere),dl.applyMatrix4(s),dl.radius+=r,e.ray.intersectsSphere(dl)===!1)return;Qf.copy(s).invert(),yo.copy(e.ray).applyMatrix4(Qf);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),v=Math.min(h.count,o.start+o.count);for(let x=d,m=v-1;x<m;x+=c){let p=h.getX(x),g=h.getX(x+1),b=fl(this,e,yo,l,p,g,x);b&&t.push(b)}if(this.isLineLoop){let x=h.getX(v-1),m=h.getX(d),p=fl(this,e,yo,l,x,m,v-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),v=Math.min(f.count,o.start+o.count);for(let x=d,m=v-1;x<m;x+=c){let p=fl(this,e,yo,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=fl(this,e,yo,l,v-1,d,v-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function fl(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Fl.fromBufferAttribute(a,s),kl.fromBufferAttribute(a,r),t.distanceSqToSegment(Fl,kl,Su,jf)>n)return;Su.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Su);if(!(c<e.near||c>e.far))return{distance:c,point:jf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var ep=new T,tp=new T,Js=class extends Ol{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)ep.fromBufferAttribute(t,s),tp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ep.distanceTo(tp);e.setAttribute("lineDistance",new ct(n,1))}else Ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Bl=class extends ji{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},np=new Ee,Eu=new Or,pl=new ei,ml=new T,Zs=class extends Bt{constructor(e=new at,t=new Bl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pl.copy(n.boundingSphere),pl.applyMatrix4(s),pl.radius+=r,e.ray.intersectsSphere(pl)===!1)return;np.copy(s).invert(),Eu.copy(e.ray).applyMatrix4(np);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let v=f,x=d;v<x;v++){let m=c.getX(v);ml.fromBufferAttribute(u,m),ip(ml,m,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let v=f,x=d;v<x;v++)ml.fromBufferAttribute(u,v),ip(ml,v,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ip(i,e,t,n,s,r,o){let a=Eu.distanceSqToPoint(i);if(a<t){let l=new T;Eu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ro=class extends rn{constructor(e=[],t=ss,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Qs=class extends rn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var zn=class extends rn{constructor(e,t,n=Gn,s,r,o,a=Rt,l=Rt,c,h=Ri,u=1){if(h!==Ri&&h!==Ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Co=class extends zn{constructor(e,t=Gn,n=ss,s,r,o=Rt,a=Rt,l,c=Ri){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Po=class extends rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Te=class i extends at{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;v("z","y","x",-1,-1,n,t,e,o,r,0),v("z","y","x",1,-1,n,t,-e,o,r,1),v("x","z","y",1,1,e,n,t,s,o,2),v("x","z","y",1,-1,e,n,-t,s,o,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(u,2));function v(x,m,p,g,b,S,w,_,y,M,L){let C=S/y,D=w/M,F=S/2,P=w/2,U=_/2,z=y+1,V=M+1,B=0,Y=0,W=new T;for(let J=0;J<V;J++){let le=J*D-P;for(let K=0;K<z;K++){let de=K*C-F;W[x]=de*g,W[m]=le*b,W[p]=U,c.push(W.x,W.y,W.z),W[x]=0,W[m]=0,W[p]=_>0?1:-1,h.push(W.x,W.y,W.z),u.push(K/y),u.push(1-J/M),B+=1}}for(let J=0;J<M;J++)for(let le=0;le<y;le++){let K=f+le+z*J,de=f+le+z*(J+1),$=f+(le+1)+z*(J+1),ce=f+(le+1)+z*J;l.push(K,de,ce),l.push(de,$,ce),Y+=6}a.addGroup(d,Y,L),d+=Y,f+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Oe=class i extends at{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],v=0,x=[],m=n/2,p=0;g(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new ct(u,3)),this.setAttribute("normal",new ct(f,3)),this.setAttribute("uv",new ct(d,2));function g(){let S=new T,w=new T,_=0,y=(t-e)/n;for(let M=0;M<=r;M++){let L=[],C=M/r,D=C*(t-e)+e;for(let F=0;F<=s;F++){let P=F/s,U=P*l+a,z=Math.sin(U),V=Math.cos(U);w.x=D*z,w.y=-C*n+m,w.z=D*V,u.push(w.x,w.y,w.z),S.set(z,y,V).normalize(),f.push(S.x,S.y,S.z),d.push(P,1-C),L.push(v++)}x.push(L)}for(let M=0;M<s;M++)for(let L=0;L<r;L++){let C=x[L][M],D=x[L+1][M],F=x[L+1][M+1],P=x[L][M+1];(e>0||L!==0)&&(h.push(C,D,P),_+=3),(t>0||L!==r-1)&&(h.push(D,F,P),_+=3)}c.addGroup(p,_,0),p+=_}function b(S){let w=v,_=new Le,y=new T,M=0,L=S===!0?e:t,C=S===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,m*C,0),f.push(0,C,0),d.push(.5,.5),v++;let D=v;for(let F=0;F<=s;F++){let U=F/s*l+a,z=Math.cos(U),V=Math.sin(U);y.x=L*V,y.y=m*C,y.z=L*z,u.push(y.x,y.y,y.z),f.push(0,C,0),_.x=z*.5+.5,_.y=V*.5*C+.5,d.push(_.x,_.y),v++}for(let F=0;F<s;F++){let P=w+F,U=D+F;S===!0?h.push(U,U+1,P):h.push(U+1,U,P),M+=3}c.addGroup(p,M,S===!0?1:2),p+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Io=class i extends Oe{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},zl=class i extends at{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new ct(r,3)),this.setAttribute("normal",new ct(r.slice(),3)),this.setAttribute("uv",new ct(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(g){let b=new T,S=new T,w=new T;for(let _=0;_<t.length;_+=3)d(t[_+0],b),d(t[_+1],S),d(t[_+2],w),l(b,S,w,g)}function l(g,b,S,w){let _=w+1,y=[];for(let M=0;M<=_;M++){y[M]=[];let L=g.clone().lerp(S,M/_),C=b.clone().lerp(S,M/_),D=_-M;for(let F=0;F<=D;F++)F===0&&M===_?y[M][F]=L:y[M][F]=L.clone().lerp(C,F/D)}for(let M=0;M<_;M++)for(let L=0;L<2*(_-M)-1;L++){let C=Math.floor(L/2);L%2===0?(f(y[M][C+1]),f(y[M+1][C]),f(y[M][C])):(f(y[M][C+1]),f(y[M+1][C+1]),f(y[M+1][C]))}}function c(g){let b=new T;for(let S=0;S<r.length;S+=3)b.x=r[S+0],b.y=r[S+1],b.z=r[S+2],b.normalize().multiplyScalar(g),r[S+0]=b.x,r[S+1]=b.y,r[S+2]=b.z}function h(){let g=new T;for(let b=0;b<r.length;b+=3){g.x=r[b+0],g.y=r[b+1],g.z=r[b+2];let S=m(g)/2/Math.PI+.5,w=p(g)/Math.PI+.5;o.push(S,1-w)}v(),u()}function u(){for(let g=0;g<o.length;g+=6){let b=o[g+0],S=o[g+2],w=o[g+4],_=Math.max(b,S,w),y=Math.min(b,S,w);_>.9&&y<.1&&(b<.2&&(o[g+0]+=1),S<.2&&(o[g+2]+=1),w<.2&&(o[g+4]+=1))}}function f(g){r.push(g.x,g.y,g.z)}function d(g,b){let S=g*3;b.x=e[S+0],b.y=e[S+1],b.z=e[S+2]}function v(){let g=new T,b=new T,S=new T,w=new T,_=new Le,y=new Le,M=new Le;for(let L=0,C=0;L<r.length;L+=9,C+=6){g.set(r[L+0],r[L+1],r[L+2]),b.set(r[L+3],r[L+4],r[L+5]),S.set(r[L+6],r[L+7],r[L+8]),_.set(o[C+0],o[C+1]),y.set(o[C+2],o[C+3]),M.set(o[C+4],o[C+5]),w.copy(g).add(b).add(S).divideScalar(3);let D=m(w);x(_,C+0,g,D),x(y,C+2,b,D),x(M,C+4,S,D)}}function x(g,b,S,w){w<0&&g.x===1&&(o[b]=g.x-1),S.x===0&&S.z===0&&(o[b]=w/2/Math.PI+.5)}function m(g){return Math.atan2(g.z,-g.x)}function p(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Lo=class i extends zl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ts=class i extends at{constructor(e=[new Le(0,-.5),new Le(.5,0),new Le(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=nt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new T,f=new Le,d=new T,v=new T,x=new T,m=0,p=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:m=e[g+1].x-e[g].x,p=e[g+1].y-e[g].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=e[g+1].x-e[g].x,p=e[g+1].y-e[g].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(v)}for(let g=0;g<=t;g++){let b=n+g*h*s,S=Math.sin(b),w=Math.cos(b);for(let _=0;_<=e.length-1;_++){u.x=e[_].x*S,u.y=e[_].y,u.z=e[_].x*w,o.push(u.x,u.y,u.z),f.x=g/t,f.y=_/(e.length-1),a.push(f.x,f.y);let y=l[3*_+0]*S,M=l[3*_+1],L=l[3*_+0]*w;c.push(y,M,L)}}for(let g=0;g<t;g++)for(let b=0;b<e.length-1;b++){let S=b+g*e.length,w=S,_=S+e.length,y=S+e.length+1,M=S+1;r.push(w,_,M),r.push(y,M,_)}this.setIndex(r),this.setAttribute("position",new ct(o,3)),this.setAttribute("uv",new ct(a,2)),this.setAttribute("normal",new ct(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var ns=class i extends at{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],v=[],x=[],m=[];for(let p=0;p<h;p++){let g=p*f-o;for(let b=0;b<c;b++){let S=b*u-r;v.push(S,-g,0),x.push(0,0,1),m.push(b/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let g=0;g<a;g++){let b=g+c*p,S=g+c*(p+1),w=g+1+c*(p+1),_=g+1+c*p;d.push(b,S,_),d.push(S,w,_)}this.setIndex(d),this.setAttribute("position",new ct(v,3)),this.setAttribute("normal",new ct(x,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Do=class i extends at{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new T,v=new Le;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),v.x=(d.x/t+1)/2,v.y=(d.y/t+1)/2,h.push(v.x,v.y)}u+=f}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let g=p+m,b=g,S=g+n+1,w=g+n+2,_=g+1;a.push(b,S,_),a.push(S,w,_)}}this.setIndex(a),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Nt=class i extends at{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new T,f=new T,d=[],v=[],x=[],m=[];for(let p=0;p<=n;p++){let g=[],b=p/n,S=o+b*a,w=e*Math.cos(S),_=Math.sqrt(e*e-w*w),y=0;p===0&&o===0?y=.5/t:p===n&&l===Math.PI&&(y=-.5/t);for(let M=0;M<=t;M++){let L=M/t,C=s+L*r;u.x=-_*Math.cos(C),u.y=w,u.z=_*Math.sin(C),v.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(L+y,1-b),g.push(c++)}h.push(g)}for(let p=0;p<n;p++)for(let g=0;g<t;g++){let b=h[p][g+1],S=h[p][g],w=h[p+1][g],_=h[p+1][g+1];(p!==0||o>0)&&d.push(b,S,_),(p!==n-1||l<Math.PI)&&d.push(S,w,_)}this.setIndex(d),this.setAttribute("position",new ct(v,3)),this.setAttribute("normal",new ct(x,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ni=class i extends at{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new T,d=new T,v=new T;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let p=0;p<=s;p++){let g=p/s*r;d.x=(e+t*Math.cos(m))*Math.cos(g),d.y=(e+t*Math.cos(m))*Math.sin(g),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),f.x=e*Math.cos(g),f.y=e*Math.sin(g),v.subVectors(d,f).normalize(),h.push(v.x,v.y,v.z),u.push(p/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let p=(s+1)*x+m-1,g=(s+1)*(x-1)+m-1,b=(s+1)*(x-1)+m,S=(s+1)*x+m;l.push(p,g,S),l.push(g,b,S)}this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function tr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(sp(s))s.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(sp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function bn(i){let e={};for(let t=0;t<i.length;t++){let n=tr(i[t]);for(let s in n)e[s]=n[s]}return e}function sp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function _1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function td(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}var $p={clone:tr,merge:bn},b1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,S1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,it=class extends ji{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=b1,this.fragmentShader=S1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=tr(e.uniforms),this.uniformsGroups=_1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Fe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Le().fromArray(s.value);break;case"v3":this.uniforms[n].value=new T().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Re().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ue().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ee().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Vl=class extends it{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Gl=class extends ji{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Hl=class extends ji{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Pr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function gl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var vs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wl=class extends vs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wu,endingEnd:wu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Tu:r=e,a=2*t-n;break;case Au:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Tu:o=e,l=2*n-t;break;case Au:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,v=(n-t)/(s-t),x=v*v,m=x*v,p=-f*m+2*f*x-f*v,g=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*v+1,b=(-1-d)*m+(1.5+d)*x+.5*v,S=d*m-d*x;for(let w=0;w!==a;++w)r[w]=p*o[h+w]+g*o[c+w]+b*o[l+w]+S*o[u+w];return r}},ql=class extends vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Xl=class extends vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},$l=class extends vs{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let v=(n-t)/(s-t),x=1-v;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*v;return r}let f=a*2,d=e-1;for(let v=0;v!==a;++v){let x=o[c+v],m=o[l+v],p=d*f+v*2,g=u[p],b=u[p+1],S=e*f+v*2,w=h[S],_=h[S+1],y=w1(n,t,g,w,s);r[v]=Yp(y,x,b,_,m)}return r}};function Yp(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function M1(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function w1(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Yp(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=M1(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Vn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Pr(t,this.TimeBufferType),this.values=Pr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Pr(e.times,Array),values:Pr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),gl(e.settings)&&(n.settings={inTangents:Pr(e.settings.inTangents,Array),outTangents:Pr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new $l(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case xo:t=this.InterpolantFactoryMethodDiscrete;break;case Pl:t=this.InterpolantFactoryMethodLinear;break;case _l:t=this.InterpolantFactoryMethodSmooth;break;case Mu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ge("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xo;case this.InterpolantFactoryMethodLinear:return Pl;case this.InterpolantFactoryMethodSmooth:return _l;case this.InterpolantFactoryMethodBezier:return Mu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;gl(this.settings)&&(rp(this.settings.inTangents,e),rp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;gl(this.settings)&&(op(this.settings.inTangents,e),op(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(qe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){qe("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){qe("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Jg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){qe("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===_l,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let v=0;v!==n;++v){let x=t[u+v];if(x!==t[f+v]||x!==t[d+v]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,gl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function rp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function op(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Vn.prototype.ValueTypeName="";Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=Pl;var ys=class extends Vn{constructor(e,t,n){super(e,t,n)}};ys.prototype.ValueTypeName="bool";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=xo;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Yl=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}};Yl.prototype.ValueTypeName="color";var Kl=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}};Kl.prototype.ValueTypeName="number";var Jl=class extends vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)ke.slerpFlat(r,0,o,c-a,o,c,l);return r}},No=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Jl(this.times,this.values,this.getValueSize(),e)}};No.prototype.ValueTypeName="quaternion";No.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends Vn{constructor(e,t,n){super(e,t,n)}};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=xo;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Zl=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}};Zl.prototype.ValueTypeName="vector";var Ql=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],v=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Kp=new Ql,jl=class{constructor(e){this.manager=e!==void 0?e:Kp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};jl.DEFAULT_MATERIAL_NAME="__DEFAULT";var vl=new T,yl=new ke,Ai=new T,Uo=class extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vl,yl,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vl,yl,Ai.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(vl,yl,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vl,yl,Ai.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ms=new T,ap=new Le,lp=new Le,Tn=class extends Uo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Il*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(jh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Il*2*Math.atan(Math.tan(jh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ms.x,ms.y).multiplyScalar(-e/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ms.x,ms.y).multiplyScalar(-e/ms.z)}getViewSize(e,t){return this.getViewBounds(e,ap,lp),t.subVectors(lp,ap)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(jh*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var _s=class extends Uo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var zr=class extends at{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Ir=-90,Lr=1,Vr=class extends Bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Tn(Ir,Lr,e,t);s.layers=this.layers,this.add(s);let r=new Tn(Ir,Lr,e,t);r.layers=this.layers,this.add(r);let o=new Tn(Ir,Lr,e,t);o.layers=this.layers,this.add(o);let a=new Tn(Ir,Lr,e,t);a.layers=this.layers,this.add(a);let l=new Tn(Ir,Lr,e,t);l.layers=this.layers,this.add(l);let c=new Tn(Ir,Lr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===So)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},ec=class extends Tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var nd="\\[\\]\\.:\\/",T1=new RegExp("["+nd+"]","g"),id="[^"+nd+"]",A1="[^"+nd.replace("\\.","")+"]",E1=/((?:WC+[\/:])*)/.source.replace("WC",id),R1=/(WCOD+)?/.source.replace("WCOD",A1),C1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",id),P1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",id),I1=new RegExp("^"+E1+R1+C1+P1+"$"),L1=["material","materials","bones","map"],xl=["__proto__","constructor","prototype"],Ru=class{constructor(e,t,n){let s=n||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},It=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(T1,"")}static parseTrackName(e){let t=I1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);L1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(xl.includes(n)||xl.includes(t.objectIndex)||xl.includes(s)||xl.includes(r)){qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;qe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=Ru;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var RM=new Float32Array(1);var Cu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function sd(i,e,t,n){let s=D1(n);switch(t){case Ku:return i*e;case Wr:return i*e/s.components*s.byteLength;case rc:return i*e/s.components*s.byteLength;case Ss:return i*e*2/s.components*s.byteLength;case oc:return i*e*2/s.components*s.byteLength;case Ju:return i*e*3/s.components*s.byteLength;case zt:return i*e*4/s.components*s.byteLength;case ac:return i*e*4/s.components*s.byteLength;case Bo:case zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Vo:case Go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cc:case uc:return Math.max(i,16)*Math.max(e,8)/4;case lc:case hc:return Math.max(i,8)*Math.max(e,8)/2;case dc:case fc:case mc:case gc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case pc:case Ho:case vc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case _c:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case bc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Sc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Mc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case wc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Tc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ec:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Cc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Pc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ic:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Lc:case Dc:case Nc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Uc:case Fc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Wo:case kc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function D1(i){switch(i){case En:case qu:return{byteLength:1,components:1};case Hr:case Xu:case ln:return{byteLength:2,components:1};case ic:case sc:return{byteLength:2,components:4};case Gn:case nc:case an:return{byteLength:4,components:1};case $u:case Yu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function vm(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function V1(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),l.onUploadCallback();let v;if(h instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)v=i.HALF_FLOAT;else if(h instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)v=i.SHORT;else if(h instanceof Uint32Array)v=i.UNSIGNED_INT;else if(h instanceof Int32Array)v=i.INT;else if(h instanceof Int8Array)v=i.BYTE;else if(h instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:v,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let v=1;v<f.length;v++){let x=f[d],m=f[v];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,f[d]=m)}f.length=d+1;for(let v=0,x=f.length;v<x;v++){let m=f[v];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var G1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,H1=`#ifdef USE_ALPHAHASH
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
#endif`,W1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,q1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,X1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Y1=`#ifdef USE_AOMAP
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
#endif`,K1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,J1=`#ifdef USE_BATCHING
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
#endif`,Z1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Q1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,j1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ev=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tv=`#ifdef USE_IRIDESCENCE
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
#endif`,nv=`#ifdef USE_BUMPMAP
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
#endif`,iv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ov=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,av=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,lv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,uv=`#define PI 3.141592653589793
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
} // validated`,dv=`vec3 transformedNormal = objectNormal;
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
#endif`,fv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vv="gl_FragColor = linearToOutputTexel( gl_FragColor );",yv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xv=`#ifdef USE_ENVMAP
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
#endif`,_v=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,bv=`#ifdef USE_ENVMAP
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
#endif`,Sv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mv=`#ifdef USE_ENVMAP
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
#endif`,wv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Av=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ev=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rv=`#ifdef USE_GRADIENTMAP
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
}`,Cv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Iv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Dv=`#ifdef USE_ANISOTROPY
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
#endif`,Nv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Uv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ov=`PhysicalMaterial material;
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
#endif`,Bv=`uniform sampler2D dfgLUT;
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
}`,zv=`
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
#endif`,Vv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Wv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$v=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zv=`#if defined( USE_POINTS_UV )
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
#endif`,Qv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ey=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ty=`#if defined( USE_MORPHCOLORS )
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
#endif`,ny=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iy=`#ifdef USE_MORPHTARGETS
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
#endif`,sy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ry=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,oy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ay=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ly=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,hy=`#ifdef USE_NORMALMAP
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
#endif`,uy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,py=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,my=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_y=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,by=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,My=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ty=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ay=`float getShadowMask() {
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
}`,Ey=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ry=`#ifdef USE_SKINNING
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
#endif`,Cy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Py=`#ifdef USE_SKINNING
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
#endif`,Iy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ly=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ny=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Uy=`#ifdef USE_TRANSMISSION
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
#endif`,Fy=`#ifdef USE_TRANSMISSION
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
#endif`,ky=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Oy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,By=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gy=`uniform sampler2D t2D;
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
}`,Hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wy=`uniform float backgroundBlurriness;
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
}`,qy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$y=`#include <common>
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
}`,Yy=`#if DEPTH_PACKING == 3200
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
}`,Ky=`#define DISTANCE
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
}`,Jy=`#define DISTANCE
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
}`,Zy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jy=`uniform float scale;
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
}`,ex=`uniform vec3 diffuse;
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
}`,tx=`#include <common>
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
}`,nx=`uniform vec3 diffuse;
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
}`,ix=`#define LAMBERT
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
}`,sx=`#define LAMBERT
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
}`,rx=`#define MATCAP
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
}`,ox=`#define MATCAP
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
}`,ax=`#define NORMAL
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
}`,lx=`#define NORMAL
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
}`,cx=`#define PHONG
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
}`,hx=`#define PHONG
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
}`,ux=`#define STANDARD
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
}`,dx=`#define STANDARD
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
}`,fx=`#define TOON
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
}`,px=`#define TOON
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
}`,mx=`uniform float size;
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
}`,gx=`uniform vec3 diffuse;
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
}`,vx=`#include <common>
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
}`,yx=`uniform vec3 color;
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
}`,xx=`uniform float rotation;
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
}`,_x=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:G1,alphahash_pars_fragment:H1,alphamap_fragment:W1,alphamap_pars_fragment:q1,alphatest_fragment:X1,alphatest_pars_fragment:$1,aomap_fragment:Y1,aomap_pars_fragment:K1,batching_pars_vertex:J1,batching_vertex:Z1,begin_vertex:Q1,beginnormal_vertex:j1,bsdfs:ev,iridescence_fragment:tv,bumpmap_pars_fragment:nv,clipping_planes_fragment:iv,clipping_planes_pars_fragment:sv,clipping_planes_pars_vertex:rv,clipping_planes_vertex:ov,color_fragment:av,color_pars_fragment:lv,color_pars_vertex:cv,color_vertex:hv,common:uv,defaultnormal_vertex:dv,displacementmap_pars_vertex:fv,displacementmap_vertex:pv,emissivemap_fragment:mv,emissivemap_pars_fragment:gv,colorspace_fragment:vv,colorspace_pars_fragment:yv,envmap_fragment:xv,envmap_common_pars_fragment:_v,envmap_pars_fragment:bv,envmap_pars_vertex:Sv,envmap_physical_pars_fragment:Dv,envmap_vertex:Mv,fog_vertex:wv,fog_pars_vertex:Tv,fog_fragment:Av,fog_pars_fragment:Ev,gradientmap_pars_fragment:Rv,lightmap_pars_fragment:Cv,lights_lambert_fragment:Pv,lights_lambert_pars_fragment:Iv,lights_pars_begin:Lv,lights_toon_fragment:Nv,lights_toon_pars_fragment:Uv,lights_phong_fragment:Fv,lights_phong_pars_fragment:kv,lights_physical_fragment:Ov,lights_physical_pars_fragment:Bv,lights_fragment_begin:zv,lights_fragment_maps:Vv,lights_fragment_end:Gv,lightprobes_pars_fragment:Hv,logdepthbuf_fragment:Wv,logdepthbuf_pars_fragment:qv,logdepthbuf_pars_vertex:Xv,logdepthbuf_vertex:$v,map_fragment:Yv,map_pars_fragment:Kv,map_particle_fragment:Jv,map_particle_pars_fragment:Zv,metalnessmap_fragment:Qv,metalnessmap_pars_fragment:jv,morphinstance_vertex:ey,morphcolor_vertex:ty,morphnormal_vertex:ny,morphtarget_pars_vertex:iy,morphtarget_vertex:sy,normal_fragment_begin:ry,normal_fragment_maps:oy,normal_pars_fragment:ay,normal_pars_vertex:ly,normal_vertex:cy,normalmap_pars_fragment:hy,clearcoat_normal_fragment_begin:uy,clearcoat_normal_fragment_maps:dy,clearcoat_pars_fragment:fy,iridescence_pars_fragment:py,opaque_fragment:my,packing:gy,premultiplied_alpha_fragment:vy,project_vertex:yy,dithering_fragment:xy,dithering_pars_fragment:_y,roughnessmap_fragment:by,roughnessmap_pars_fragment:Sy,shadowmap_pars_fragment:My,shadowmap_pars_vertex:wy,shadowmap_vertex:Ty,shadowmask_pars_fragment:Ay,skinbase_vertex:Ey,skinning_pars_vertex:Ry,skinning_vertex:Cy,skinnormal_vertex:Py,specularmap_fragment:Iy,specularmap_pars_fragment:Ly,tonemapping_fragment:Dy,tonemapping_pars_fragment:Ny,transmission_fragment:Uy,transmission_pars_fragment:Fy,uv_pars_fragment:ky,uv_pars_vertex:Oy,uv_vertex:By,worldpos_vertex:zy,background_vert:Vy,background_frag:Gy,backgroundCube_vert:Hy,backgroundCube_frag:Wy,cube_vert:qy,cube_frag:Xy,depth_vert:$y,depth_frag:Yy,distance_vert:Ky,distance_frag:Jy,equirect_vert:Zy,equirect_frag:Qy,linedashed_vert:jy,linedashed_frag:ex,meshbasic_vert:tx,meshbasic_frag:nx,meshlambert_vert:ix,meshlambert_frag:sx,meshmatcap_vert:rx,meshmatcap_frag:ox,meshnormal_vert:ax,meshnormal_frag:lx,meshphong_vert:cx,meshphong_frag:hx,meshphysical_vert:ux,meshphysical_frag:dx,meshtoon_vert:fx,meshtoon_frag:px,points_vert:mx,points_frag:gx,shadow_vert:vx,shadow_frag:yx,sprite_vert:xx,sprite_frag:_x},Jo=class extends Xt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ro(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Te(5,5,5),r=new it({name:"CubemapFromEquirect",uniforms:tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$t,blending:is});r.uniforms.tEquirect.value=t;let o=new Ye(s,r),a=t.minFilter;return t.minFilter===si&&(t.minFilter=Mt),new Vr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Gc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Vr(1,10,null),this._boxMesh=new Ye(new Te(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ss||e.mapping===bs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Hc(i,e,t){return new Jo(i,{minFilter:si,generateMipmaps:e,type:ln,colorSpace:_o,depthBuffer:t})}function Xr(i,e,t){return new it({name:i,uniforms:e,vertexShader:Qe.cube_vert,fragmentShader:t,side:$t,blending:is,depthTest:!1,depthWrite:!1})}function Jp(i){return Xr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Zp(i){return Xr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var bx=256,Qp=256,Sx=512,ad=class{constructor(e){this._cubeMapGenerator=new Gc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Bc(6/r),16),bx),a=Math.min(2*o,Qp),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Hc(o,!1,!1),n.texture.minFilter=Mt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Mx());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ss||e.mapping===bs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Bc(s),Qp),Sx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Hc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Mx(){return Xr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Se={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},Fi={basic:{uniforms:bn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:bn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Fe(0)},envMapIntensity:{value:1}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:bn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:bn([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:bn([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:bn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:bn([Se.points,Se.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:bn([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:bn([Se.common,Se.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:bn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:bn([Se.sprite,Se.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distance:{uniforms:bn([Se.common,Se.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distance_vert,fragmentShader:Qe.distance_frag},shadow:{uniforms:bn([Se.lights,Se.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};Fi.physical={uniforms:bn([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var zc={r:0,b:0,g:0},wx=new Ee,ym=new Ue;ym.set(-1,0,0,0,1,0,0,0,1);function Tx(i,e,t,n,s,r){let o=new Fe(0),a=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,v=null;function x(w){let _=w.isScene===!0?w.background:null;if(_&&_.isTexture){let y=_.mapping;(y===ss||y===bs||y===ko||y===Oo)&&w.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=m(w):_=e.get(_)}return _}function m(w){let _=w.background,y=d.get(w);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},d.set(w,y));let M=w.backgroundBlurriness;if(y.texture!==_||y.version!==_.pmremVersion||y.blurriness!==M){let L=_.image;if(!(L&&(_.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;v===null&&(v=new ad(i)),y.renderTarget=v.fromTexture(_,M,y.renderTarget),y.texture!==_&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),_.addEventListener("dispose",y.onTextureDispose),y.texture=_),y.version=_.pmremVersion,y.blurriness=M}return y.renderTarget.texture}function p(w){let _=!1,y=x(w);y===null?b(o,a):y&&y.isColor&&(b(y,1),_=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(w,_){let y=x(_);y&&y.isCubeTexture?(c===void 0&&(c=new Ye(new Te(1,1,1),new it({name:"BackgroundCubeMaterial",uniforms:tr(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,L,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(wx.makeRotationFromEuler(_.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ym),c.material.toneMapped=rt.getTransfer(y.colorSpace)!==_t,(h!==y||u!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,f=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Ye(new ns(2,2),new it({name:"BackgroundMaterial",uniforms:tr(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=rt.getTransfer(y.colorSpace)!==_t,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,f=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function b(w,_){w.getRGB(zc,td(i)),t.buffers.color.setClear(zc.r,zc.g,zc.b,_,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return o},setClearColor:function(w,_=1){o.set(w),a=_,b(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,b(o,a)},render:p,addToRenderList:g,dispose:S}}function Ax(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(D,F,P,U,z){let V=!1,B=u(D,U,P,F);r!==B&&(r=B,c(r.object)),V=d(D,U,P,z),V&&v(D,U,P,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,S(D,F,P,U),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function u(D,F,P,U){let z=U.wireframe===!0,V=n[F.id];V===void 0&&(V={},n[F.id]=V);let B=D.isInstancedMesh===!0?D.id:0,Y=V[B];Y===void 0&&(Y={},V[B]=Y);let W=Y[P.id];W===void 0&&(W={},Y[P.id]=W);let J=W[z];return J===void 0&&(J=f(l()),W[z]=J),J}function f(D){let F=[],P=[],U=[];for(let z=0;z<t;z++)F[z]=0,P[z]=0,U[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:P,attributeDivisors:U,object:D,attributes:{},index:null}}function d(D,F,P,U){let z=r.attributes,V=F.attributes,B=0,Y=P.getAttributes();for(let W in Y)if(Y[W].location>=0){let le=z[W],K=V[W];if(K===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(K=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(K=D.instanceColor)),le===void 0||le.attribute!==K||K&&le.data!==K.data)return!0;B++}return r.attributesNum!==B||r.index!==U}function v(D,F,P,U){let z={},V=F.attributes,B=0,Y=P.getAttributes();for(let W in Y)if(Y[W].location>=0){let le=V[W];le===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(le=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(le=D.instanceColor));let K={};K.attribute=le,le&&le.data&&(K.data=le.data),z[W]=K,B++}r.attributes=z,r.attributesNum=B,r.index=U}function x(){let D=r.newAttributes;for(let F=0,P=D.length;F<P;F++)D[F]=0}function m(D){p(D,0)}function p(D,F){let P=r.newAttributes,U=r.enabledAttributes,z=r.attributeDivisors;P[D]=1,U[D]===0&&(i.enableVertexAttribArray(D),U[D]=1),z[D]!==F&&(i.vertexAttribDivisor(D,F),z[D]=F)}function g(){let D=r.newAttributes,F=r.enabledAttributes;for(let P=0,U=F.length;P<U;P++)F[P]!==D[P]&&(i.disableVertexAttribArray(P),F[P]=0)}function b(D,F,P,U,z,V,B){B===!0?i.vertexAttribIPointer(D,F,P,z,V):i.vertexAttribPointer(D,F,P,U,z,V)}function S(D,F,P,U){x();let z=U.attributes,V=P.getAttributes(),B=F.defaultAttributeValues;for(let Y in V){let W=V[Y];if(W.location>=0){let J=z[Y];if(J===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(J=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(J=D.instanceColor)),J!==void 0){let le=J.normalized,K=J.itemSize,de=e.get(J);if(de===void 0)continue;let $=de.buffer,ce=de.type,fe=de.bytesPerElement,we=ce===i.INT||ce===i.UNSIGNED_INT||J.gpuType===nc;if(J.isInterleavedBufferAttribute){let se=J.data,Be=se.isInterleavedBuffer===!0?se.stride:se.itemSize,gt=J.offset;if(se.isInstancedInterleavedBuffer||se.isInstancedBufferAttribute){for(let Ve=0;Ve<W.locationSize;Ve++)p(W.location+Ve,se.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Ve=0;Ve<W.locationSize;Ve++)m(W.location+Ve);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Ve=0;Ve<W.locationSize;Ve++)b(W.location+Ve,K/W.locationSize,ce,le,Be*fe,(gt+K/W.locationSize*Ve)*fe,we)}else{if(J.isInstancedBufferAttribute){for(let se=0;se<W.locationSize;se++)p(W.location+se,J.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let se=0;se<W.locationSize;se++)m(W.location+se);i.bindBuffer(i.ARRAY_BUFFER,$);for(let se=0;se<W.locationSize;se++)b(W.location+se,K/W.locationSize,ce,le,K*fe,K/W.locationSize*se*fe,we)}}else if(B!==void 0){let le=B[Y];if(le!==void 0)switch(le.length){case 2:i.vertexAttrib2fv(W.location,le);break;case 3:i.vertexAttrib3fv(W.location,le);break;case 4:i.vertexAttrib4fv(W.location,le);break;default:i.vertexAttrib1fv(W.location,le)}}}}g()}function w(){L();for(let D in n){let F=n[D];for(let P in F){let U=F[P];for(let z in U){let V=U[z];for(let B in V)h(V[B].object),delete V[B];delete U[z]}}delete n[D]}}function _(D){if(n[D.id]===void 0)return;let F=n[D.id];for(let P in F){let U=F[P];for(let z in U){let V=U[z];for(let B in V)h(V[B].object),delete V[B];delete U[z]}}delete n[D.id]}function y(D){for(let F in n){let P=n[F];for(let U in P){let z=P[U];if(z[D.id]===void 0)continue;let V=z[D.id];for(let B in V)h(V[B].object),delete V[B];delete z[D.id]}}}function M(D){for(let F in n){let P=n[F],U=D.isInstancedMesh===!0?D.id:0,z=P[U];if(z!==void 0){for(let V in z){let B=z[V];for(let Y in B)h(B[Y].object),delete B[Y];delete z[V]}delete P[U],Object.keys(P).length===0&&delete n[F]}}}function L(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:_,releaseStatesOfObject:M,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:g}}function Ex(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Rx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==zt&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let M=y===ln&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==En&&y!==an&&!M&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ge("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),g=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:g,maxVaryings:b,maxFragmentUniforms:S,maxSamples:w,samples:_}}function Cx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new vi,a=new Ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let v=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||v===null||v.length===0||r&&!m)r?h(null):c();else{let g=r?0:n,b=g*4,S=p.clippingState||null;l.value=S,S=h(v,f,b,d);for(let w=0;w!==b;++w)S[w]=t[w];p.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=g}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,v){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,v!==!0||m===null){let p=d+x*4,g=f.matrixWorldInverse;a.getNormalMatrix(g),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,S=d;b!==x;++b,S+=4)o.copy(u[b]).applyMatrix4(g,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var jp=256,Px=3,Ix=20,xm=256,_m=16,Lx=3,Dx=new T,Nx=new Fe,Wc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Gc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Dx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,v=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Nx));let m=new Vr(n,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=v,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(jp,Bc(e))}_fromTexture(e,t){e.mapping===ss||e.mapping===bs?this._setSize(e.image.length===0?jp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Hc(e,!1,!1),n=Math.log2(e)-Px;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Hc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Ux(),this._integrationMaterial=Fx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/_m);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Lx)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(xm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=kx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Ux(){return Xr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xm}u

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
	`)}function Fx(){return Xr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_m}},`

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
	`)}function kx(){return Xr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ix}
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
	`)}function Ox(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===ko||d===Oo)if(e.has(f)){let v=e.get(f).texture;return a(v,f.mapping)}else{let v=f.image;if(v&&v.height>0){let x=new Jo(v.height);return x.fromEquirectangularTexture(i,f),e.set(f,x),f.addEventListener("dispose",c),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,v=d===ko||d===Oo,x=d===ss||d===bs;if(v||x){let m=t.get(f),p=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new Wc(i)),m=v?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let g=f.image;return v&&g&&g.height>0||x&&g&&l(g)?(n===null&&(n=new Wc(i)),m=v?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,d){return d===ko?f.mapping=ss:d===Oo&&(f.mapping=bs),f}function l(f){let d=0,v=6;for(let x=0;x<v;x++)f[x]!==void 0&&d++;return d===v}function c(f){let d=f.target;d.removeEventListener("dispose",c);let v=e.get(d);v!==void 0&&(e.delete(d),v.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let v=t.get(d);v!==void 0&&(t.delete(d),v.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Bx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ei("WebGLRenderer: "+n+" extension not supported."),s}}}function zx(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(v=>delete s[v]);function a(v){l(v.target)}function l(v){v.index!==null&&e.remove(v.index);for(let m in v.attributes)e.remove(v.attributes[m]);v.removeEventListener("dispose",a),delete s[v.id],o.unregister(v);let x=r.get(v);x&&(e.remove(x),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function c(v,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function h(v){let x=v.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function u(v){let x=v.index,m=v.attributes.position,p=0;if(m===void 0)return;let g=x!==null?x.count:m.count-1,b=m.count>=65535?Ys:$s,S=new b(Math.ceil(g/3)*6,1),w=S.array;if(x!==null){let y=x.array;p=x.version;for(let M=0,L=0;M<g;M+=3){let C=y[M+0],D=y[M+1],F=y[M+2];w[L++]=C,w[L++]=D,w[L++]=D,w[L++]=F,w[L++]=F,w[L++]=C}}else{p=m.version;for(let y=0,M=0;y<g;y+=3){let L=y+0,C=y+1,D=y+2;w[M++]=L,w[M++]=C,w[M++]=C,w[M++]=D,w[M++]=D,w[M++]=L}}S.version=p;let _=r.get(v);_&&e.remove(_),r.set(v,S)}function f(v){let x=r.get(v);if(x){let m=v.index;m!==null&&x.version<m.version&&u(v)}else u(v);return r.get(v)}function d(){for(let v in s){let x=s[v].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Vx(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),t.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let m=0;m<d;m++)x+=f[m];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Gx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:qe("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Hx(i,e,t){let n=new WeakMap,s=new Re;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let L=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",L)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],g=a.morphAttributes.color||[],b=0;d===!0&&(b=1),v===!0&&(b=2),x===!0&&(b=3);let S=a.attributes.position.count*b,w=1;S>e.maxTextureSize&&(w=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let _=new Float32Array(S*w*4*u),y=new wo(_,S,w,u);y.type=an,y.needsUpdate=!0;let M=b*4;for(let C=0;C<u;C++){let D=m[C],F=p[C],P=g[C],U=S*w*4*C;for(let z=0;z<D.count;z++){let V=z*M;d===!0&&(s.fromBufferAttribute(D,z),_[U+V+0]=s.x,_[U+V+1]=s.y,_[U+V+2]=s.z,_[U+V+3]=0),v===!0&&(s.fromBufferAttribute(F,z),_[U+V+4]=s.x,_[U+V+5]=s.y,_[U+V+6]=s.z,_[U+V+7]=0),x===!0&&(s.fromBufferAttribute(P,z),_[U+V+8]=s.x,_[U+V+9]=s.y,_[U+V+10]=s.z,_[U+V+11]=P.itemSize===4?s.w:1)}}f={count:u,texture:y,size:new Le(S,w)},n.set(a,f),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let v=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Wx(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var qx={[Fu]:"LINEAR_TONE_MAPPING",[ku]:"REINHARD_TONE_MAPPING",[Ou]:"CINEON_TONE_MAPPING",[Bu]:"ACES_FILMIC_TONE_MAPPING",[Vu]:"AGX_TONE_MAPPING",[Gu]:"NEUTRAL_TONE_MAPPING",[zu]:"CUSTOM_TONE_MAPPING"};function Xx(i,e,t,n,s,r){let o=new Xt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new at;h.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ct([0,2,0,0,2,0],2));let u=new Vl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ye(h,u),d=new _s(-1,1,1,-1,0,1),v=null,x=null,m=!1,p,g=null,b=[],S=!1,w=performance.now();this.setSize=function(_,y){o.setSize(_,y),a!==null&&a.setSize(_,y),l!==null&&l.setSize(_,y);for(let M=0;M<b.length;M++){let L=b[M];L.setSize&&L.setSize(_,y)}},this.setEffects=function(_){b=_,S=b.length>0&&b[0].isRenderPass===!0;let y=o.width,M=o.height;b.length>0&&a===null&&(a=new Xt(y,M,{type:ln,depthBuffer:!1,stencilBuffer:!1}),l=new Xt(y,M,{type:ln,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&b.some(C=>C.needsDepthTexture===!0);L!==(o.depthTexture!==null)&&(L===!0&&c===null&&(c=new zn(y,M),r===!0&&(c.format=Ni,c.type=er)),o.dispose(),o.depthTexture=L?c:null,o.resolveDepthBuffer=L,o.storeMultisampledDepthBuffer=L);for(let C=0;C<b.length;C++){let D=b[C];D.setSize&&D.setSize(y,M),L&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(_,y){if(m||_.toneMapping===ii&&b.length===0)return!1;if(g=y,y!==null){let M=y.width,L=y.height;(o.width!==M||o.height!==L)&&this.setSize(M,L)}return S===!1&&_.setRenderTarget(o),p=_.toneMapping,_.toneMapping=ii,!0},this.hasRenderPass=function(){return S},this.end=function(_){_.toneMapping=p,m=!0;let y=performance.now(),M=(y-w)/1e3;w=y;let L=o,C=a;for(let D=0;D<b.length;D++){let F=b[D];F.enabled!==!1&&(F.render(_,C,L,M),F.needsSwap!==!1&&(L=C,C=C===a?l:a))}if(v!==_.outputColorSpace||x!==_.toneMapping){v=_.outputColorSpace,x=_.toneMapping,u.defines={},rt.getTransfer(v)===_t&&(u.defines.SRGB_TRANSFER="");let D=qx[x];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=L.texture,_.setRenderTarget(g),_.render(f,d),g=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var bm=new rn,Sm=new zn(1,1),Mm=new Co(1),wm=new wo,Tm=new Nl,Am=new Ro,em=[],tm=[],nm=new Float32Array(16),im=new Float32Array(9),sm=new Float32Array(4);function $r(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=em[s];if(r===void 0&&(r=new Float32Array(s),em[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Xc(i,e){let t=tm[e];t===void 0&&(t=new Int32Array(e),tm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function $x(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2fv(this.addr,e),jt(t,e)}}function Kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;i.uniform3fv(this.addr,e),jt(t,e)}}function Jx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4fv(this.addr,e),jt(t,e)}}function Zx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Qt(t,n))return;sm.set(n),i.uniformMatrix2fv(this.addr,!1,sm),jt(t,n)}}function Qx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Qt(t,n))return;im.set(n),i.uniformMatrix3fv(this.addr,!1,im),jt(t,n)}}function jx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Qt(t,n))return;nm.set(n),i.uniformMatrix4fv(this.addr,!1,nm),jt(t,n)}}function e_(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function t_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2iv(this.addr,e),jt(t,e)}}function n_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3iv(this.addr,e),jt(t,e)}}function i_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4iv(this.addr,e),jt(t,e)}}function s_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function r_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2uiv(this.addr,e),jt(t,e)}}function o_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3uiv(this.addr,e),jt(t,e)}}function a_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4uiv(this.addr,e),jt(t,e)}}function $c(i){return i.version===0&&(i.compareFunction=Qu,i.needsUpdate=!0),i}function l_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=$c(Sm):r=bm,t.setTexture2D(e||r,s)}function c_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Tm,s)}function h_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=$c(Mm):r=Am,t.setTextureCube(e||r,s)}function u_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||wm,s)}function d_(i){switch(i){case 5126:return $x;case 35664:return Yx;case 35665:return Kx;case 35666:return Jx;case 35674:return Zx;case 35675:return Qx;case 35676:return jx;case 5124:case 35670:return e_;case 35667:case 35671:return t_;case 35668:case 35672:return n_;case 35669:case 35673:return i_;case 5125:return s_;case 36294:return r_;case 36295:return o_;case 36296:return a_;case 35678:case 36198:case 36298:case 36306:case 35682:return l_;case 35679:case 36299:case 36307:return c_;case 35680:case 36300:case 36308:case 36293:return h_;case 36289:case 36303:case 36311:case 36292:return u_}}function f_(i,e){i.uniform1fv(this.addr,e)}function p_(i,e){let t=$r(e,this.size,2);i.uniform2fv(this.addr,t)}function m_(i,e){let t=$r(e,this.size,3);i.uniform3fv(this.addr,t)}function g_(i,e){let t=$r(e,this.size,4);i.uniform4fv(this.addr,t)}function v_(i,e){let t=$r(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function y_(i,e){let t=$r(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function x_(i,e){let t=$r(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function __(i,e){i.uniform1iv(this.addr,e)}function b_(i,e){i.uniform2iv(this.addr,e)}function S_(i,e){i.uniform3iv(this.addr,e)}function M_(i,e){i.uniform4iv(this.addr,e)}function w_(i,e){i.uniform1uiv(this.addr,e)}function T_(i,e){i.uniform2uiv(this.addr,e)}function A_(i,e){i.uniform3uiv(this.addr,e)}function E_(i,e){i.uniform4uiv(this.addr,e)}function R_(i,e,t){let n=this.cache,s=e.length,r=Xc(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=$c(Sm):o=bm;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function C_(i,e,t){let n=this.cache,s=e.length,r=Xc(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Tm,r[o])}function P_(i,e,t){let n=this.cache,s=e.length,r=Xc(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=$c(Mm):o=Am;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function I_(i,e,t){let n=this.cache,s=e.length,r=Xc(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||wm,r[o])}function L_(i){switch(i){case 5126:return f_;case 35664:return p_;case 35665:return m_;case 35666:return g_;case 35674:return v_;case 35675:return y_;case 35676:return x_;case 5124:case 35670:return __;case 35667:case 35671:return b_;case 35668:case 35672:return S_;case 35669:case 35673:return M_;case 5125:return w_;case 36294:return T_;case 36295:return A_;case 36296:return E_;case 35678:case 36198:case 36298:case 36306:case 35682:return R_;case 35679:case 36299:case 36307:return C_;case 35680:case 36300:case 36308:case 36293:return P_;case 36289:case 36303:case 36311:case 36292:return I_}}var ld=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=d_(t.type)}},cd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=L_(t.type)}},hd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},rd=/(\w+)(\])?(\[|\.)?/g;function rm(i,e){i.seq.push(e),i.map[e.id]=e}function D_(i,e,t){let n=i.name,s=n.length;for(rd.lastIndex=0;;){let r=rd.exec(n),o=rd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){rm(t,c===void 0?new ld(a,i,e):new cd(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new hd(a),rm(t,u)),t=u}}}var qr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);D_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function om(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var N_=37297,U_=0;function F_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var am=new Ue;function k_(i){rt._getMatrix(am,rt.workingColorSpace,i);let e=`mat3( ${am.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(i)){case bo:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function lm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+F_(i.getShaderSource(e),a)}else return r}function O_(i,e){let t=k_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var B_={[Fu]:"Linear",[ku]:"Reinhard",[Ou]:"Cineon",[Bu]:"ACESFilmic",[Vu]:"AgX",[Gu]:"Neutral",[zu]:"Custom"};function z_(i,e){let t=B_[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Vc=new T;function V_(){rt.getLuminanceCoefficients(Vc);let i=Vc.x.toFixed(4),e=Vc.y.toFixed(4),t=Vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function G_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ko).join(`
`)}function H_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function W_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ko(i){return i!==""}function cm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function hm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var q_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ud(i){return i.replace(q_,X_)}function X_(i,e){let t=Qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ud(t)}var $_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function um(i){return i.replace($_,Y_)}function Y_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var K_={[Fo]:"SHADOWMAP_TYPE_PCF",[Gr]:"SHADOWMAP_TYPE_VSM"};function J_(i){return K_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Z_={[bs]:"ENVMAP_MODE_REFRACTION"};function Q_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Z_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var j_={[Uu]:"ENVMAP_BLENDING_MULTIPLY",[Pp]:"ENVMAP_BLENDING_MIX",[Ip]:"ENVMAP_BLENDING_ADD"};function eb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":j_[i.combine]||"ENVMAP_BLENDING_NONE"}function tb(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=J_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Q_(t),u=eb(t),f=G_(t),d=H_(r),v=s.createProgram(),x,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ko).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ko).join(`
`),m.length>0&&(m+=`
`)):(x=[dm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ko).join(`
`),m=[dm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ii?"#define TONE_MAPPING":"",t.toneMapping!==ii?Qe.tonemapping_pars_fragment:"",t.toneMapping!==ii?z_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,O_("linearToOutputTexel",t.outputColorSpace),V_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ko).join(`
`)),o=ud(o),o=cm(o,t),o=hm(o,t),a=ud(a),a=cm(a,t),a=hm(a,t),o=um(o),a=um(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===bt?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bt?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let g=p+x+o,b=p+m+a,S=om(s,s.VERTEX_SHADER,g),w=om(s,s.FRAGMENT_SHADER,b);s.attachShader(v,S),s.attachShader(v,w),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function _(C){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(v)||"",F=s.getShaderInfoLog(S)||"",P=s.getShaderInfoLog(w)||"",U=D.trim(),z=F.trim(),V=P.trim(),B=!0,Y=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,S,w);else{let W=lm(s,S,"vertex"),J=lm(s,w,"fragment");qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+W+`
`+J)}else U!==""?Ge("WebGLProgram: Program Info Log:",U):(z===""||V==="")&&(Y=!1);Y&&(C.diagnostics={runnable:B,programLog:U,vertexShader:{log:z,prefix:x},fragmentShader:{log:V,prefix:m}})}s.deleteShader(S),s.deleteShader(w),y=new qr(s,v),M=W_(s,v)}let y;this.getUniforms=function(){return y===void 0&&_(this),y};let M;this.getAttributes=function(){return M===void 0&&_(this),M};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(v,N_)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=U_++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=w,this}var nb=0,dd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new fd(e),t.set(e,n)),n}},fd=class{constructor(e){this.id=nb++,this.code=e,this.usedTimes=0}};function ib(i){return i===Ss||i===Ho||i===Wo}function sb(i,e,t,n,s,r){let o=new To,a=new dd,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return l.add(y),y===0?"uv":`uv${y}`}function v(y,M,L,C,D,F){let P=C.fog,U=D.geometry,z=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?C.environment:null,V=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,B=e.get(y.envMap||z,V),Y=f[y.type],W=n.precision;y.precision!==null&&(W=n.getMaxPrecision(y.precision),W!==y.precision&&Ge("WebGLProgram.getParameters:",y.precision,"not supported, using",W,"instead."));let J=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,le=J!==void 0?J.length:0,K=0;U.morphAttributes.position!==void 0&&(K=1),U.morphAttributes.normal!==void 0&&(K=2),U.morphAttributes.color!==void 0&&(K=3);let de,$,ce,fe;if(Y){let be=Fi[Y];de=be.vertexShader,$=be.fragmentShader}else{de=y.vertexShader,$=y.fragmentShader;let be=a.getVertexShaderStage(y),Je=a.getFragmentShaderStage(y);a.update(y,be,Je),ce=be.id,fe=Je.id}let we=i.getRenderTarget(),se=i.state.buffers.depth.getReversed(),Be=D.isInstancedMesh===!0,gt=D.isBatchedMesh===!0,Ve=!!y.map,ot=!!y.matcap,At=!!B,je=At&&B.isPMREMTexture===!0,Kt=!!y.aoMap,wt=!!y.lightMap,Mn=!!y.bumpMap&&y.wireframe===!1,vt=!!y.normalMap,Dn=!!y.displacementMap,Gt=!!y.emissiveMap,yt=!!y.metalnessMap,St=!!y.roughnessMap,ft=y.anisotropy>0,O=y.clearcoat>0,tn=y.diffuseRoughness>0,xt=y.dispersion>0,Lt=y.retroreflectivity>0,me=y.iridescence>0,Jt=y.sheen>0,He=y.transmission>0,$e=ft&&!!y.anisotropyMap,I=O&&!!y.clearcoatMap,E=O&&!!y.clearcoatNormalMap,G=O&&!!y.clearcoatRoughnessMap,re=tn&&!!y.diffuseRoughnessMap,ne=me&&!!y.iridescenceMap,ue=me&&!!y.iridescenceThicknessMap,ge=Jt&&!!y.sheenColorMap,j=Jt&&!!y.sheenRoughnessMap,te=!!y.specularMap,pe=!!y.specularColorMap,Ae=!!y.specularIntensityMap,N=He&&!!y.transmissionMap,Z=He&&!!y.thicknessMap,oe=!!y.gradientMap,he=!!y.alphaMap,xe=y.alphaTest>0,_e=!!y.alphaHash,We=!!y.extensions,ae=ii;y.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(ae=i.toneMapping);let Ke=je?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,De={shaderID:Y,shaderType:y.type,shaderName:y.name,vertexShader:de,fragmentShader:$,defines:y.defines,customVertexShaderID:ce,customFragmentShaderID:fe,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:W,batching:gt,batchingColor:gt&&D._colorsTexture!==null,instancing:Be,instancingColor:Be&&D.instanceColor!==null,instancingMorph:Be&&D.morphTexture!==null,outputColorSpace:we===null?i.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:rt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Ve,matcap:ot,envMap:At,envMapMode:At&&B.mapping,envMapPMREM:je,envMapMaxLod:je?Ke.length-1:null,envMapSize:je?Ke[0].width:null,aoMap:Kt,lightMap:wt,bumpMap:Mn,normalMap:vt,displacementMap:Dn,emissiveMap:Gt,normalMapObjectSpace:vt&&y.normalMapType===Np,normalMapTangentSpace:vt&&y.normalMapType===Zu,packedNormalMap:vt&&y.normalMapType===Zu&&ib(y.normalMap.format),metalnessMap:yt,roughnessMap:St,anisotropy:ft,anisotropyMap:$e,clearcoat:O,clearcoatMap:I,clearcoatNormalMap:E,clearcoatRoughnessMap:G,diffuseRoughness:tn,diffuseRoughnessMap:re,dispersion:xt,retroreflection:Lt,iridescence:me,iridescenceMap:ne,iridescenceThicknessMap:ue,sheen:Jt,sheenColorMap:ge,sheenRoughnessMap:j,specularMap:te,specularColorMap:pe,specularIntensityMap:Ae,transmission:He,transmissionMap:N,thicknessMap:Z,gradientMap:oe,opaque:y.transparent===!1&&y.blending===Di&&y.alphaToCoverage===!1,alphaMap:he,alphaTest:xe,alphaHash:_e,combine:y.combine,mapUv:Ve&&d(y.map.channel),aoMapUv:Kt&&d(y.aoMap.channel),lightMapUv:wt&&d(y.lightMap.channel),bumpMapUv:Mn&&d(y.bumpMap.channel),normalMapUv:vt&&d(y.normalMap.channel),displacementMapUv:Dn&&d(y.displacementMap.channel),emissiveMapUv:Gt&&d(y.emissiveMap.channel),metalnessMapUv:yt&&d(y.metalnessMap.channel),roughnessMapUv:St&&d(y.roughnessMap.channel),anisotropyMapUv:$e&&d(y.anisotropyMap.channel),clearcoatMapUv:I&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(y.sheenRoughnessMap.channel),specularMapUv:te&&d(y.specularMap.channel),specularColorMapUv:pe&&d(y.specularColorMap.channel),specularIntensityMapUv:Ae&&d(y.specularIntensityMap.channel),transmissionMapUv:N&&d(y.transmissionMap.channel),thicknessMapUv:Z&&d(y.thicknessMap.channel),alphaMapUv:he&&d(y.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(vt||ft),vertexNormals:!!U.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!U.attributes.uv&&(Ve||he),fog:!!P,useFog:y.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||U.attributes.normal===void 0&&vt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:se,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:K,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ae,decodeVideoTexture:Ve&&y.map.isVideoTexture===!0&&rt.getTransfer(y.map.colorSpace)===_t,decodeVideoTextureEmissive:Gt&&y.emissiveMap.isVideoTexture===!0&&rt.getTransfer(y.emissiveMap.colorSpace)===_t,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ot,flipSided:y.side===$t,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:We&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&y.extensions.multiDraw===!0||gt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function x(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let L in y.defines)M.push(L),M.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(m(M,y),p(M,y)),M.push(y.customProgramCacheKey),M.join()}function m(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapPMREM),y.push(M.envMapMaxLod),y.push(M.envMapSize),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.diffuseRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.numSunLights),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numSunLightShadows),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbeGrids),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function p(y,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function g(y){let M=f[y.type],L;if(M){let C=Fi[M];L=$p.clone(C.uniforms)}else L=y.uniforms;return L}function b(y,M){let L=h.get(M);return L!==void 0?++L.usedTimes:(L=new tb(i,M,y,s),c.push(L),h.set(M,L)),L}function S(y){if(--y.usedTimes===0){let M=c.indexOf(y);c[M]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function w(y){a.remove(y)}function _(){a.dispose()}return{getParameters:v,getProgramCacheKey:x,getUniforms:g,acquireProgram:b,releaseProgram:S,releaseShaderCache:w,programs:c,dispose:_}}function rb(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function ob(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function fm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function pm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,v,x,m,p){let g=i[e];return g===void 0?(g={id:f.id,object:f,geometry:d,material:v,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:p},i[e]=g):(g.id=f.id,g.object=f,g.geometry=d,g.material=v,g.materialVariant=o(f),g.groupOrder=x,g.renderOrder=f.renderOrder,g.z=m,g.group=p),e++,g}function l(f,d,v,x,m,p,g){g.reversedDepth===!0&&(m=-m);let b=a(f,d,v,x,m,p);v.transmission>0?n.push(b):v.transparent===!0?s.push(b):t.push(b)}function c(f,d,v,x,m,p){let g=a(f,d,v,x,m,p);v.transmission>0?n.unshift(g):v.transparent===!0?s.unshift(g):t.unshift(g)}function h(f,d){t.length>1&&t.sort(f||ob),n.length>1&&n.sort(d||fm),s.length>1&&s.sort(d||fm)}function u(){for(let f=e,d=i.length;f<d;f++){let v=i[f];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function ab(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new pm,i.set(n,[o])):s>=r.length?(o=new pm,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function lb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new T,color:new Fe};break;case"SpotLight":t={position:new T,direction:new T,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new T,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new T,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new T,halfWidth:new T,halfHeight:new T};break}return i[e.id]=t,t}}}function cb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var hb=0;function ub(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function db(i){let e=new lb,t=cb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new T,r=new Ee,o=new Ee;function a(c){let h=0,u=0,f=0,d=0,v=0,x=0,m=0,p=0,g=0,b=0,S=0,w=0,_=0,y=0,M=0,L=0;c.sort(ub);for(let D=0,F=c.length;D<F;D++){let P=c[D],U=P.color,z=P.intensity,V=P.distance,B=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ss?B=P.shadow.map.texture:B=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=U.r*z,u+=U.g*z,f+=U.b*z;else if(P.isSunLight){let Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,J=t.get(P);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[v]=J,n.sunShadowMap[v]=B;let le=W.getViewportCount();for(let K=0;K<le;K++)n.sunShadowMatrix[x+K]=W.getMatrix(K),n.sunShadowCascade[x+K]=W._cascadeData[K];x+=le,v++}n.sun[d]=Y,d++}else if(P.isDirectionalLight){let Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,J=t.get(P);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,n.directionalShadow[m]=J,n.directionalShadowMap[m]=B,n.directionalShadowMatrix[m]=P.shadow.matrix,w++}n.directional[m]=Y,m++}else if(P.isSpotLight){let Y=e.get(P);Y.position.setFromMatrixPosition(P.matrixWorld),Y.color.copy(U).multiplyScalar(z),Y.distance=V,Y.coneCos=Math.cos(P.angle),Y.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Y.decay=P.decay,n.spot[g]=Y;let W=P.shadow;if(P.map&&(n.spotLightMap[M]=P.map,M++,W.updateMatrices(P),P.castShadow&&L++),n.spotLightMatrix[g]=W.matrix,P.castShadow){let J=t.get(P);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,n.spotShadow[g]=J,n.spotShadowMap[g]=B,y++}g++}else if(P.isRectAreaLight){let Y=e.get(P);Y.color.copy(U).multiplyScalar(z),Y.halfWidth.set(P.width*.5,0,0),Y.halfHeight.set(0,P.height*.5,0),n.rectArea[b]=Y,b++}else if(P.isPointLight){let Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),Y.distance=P.distance,Y.decay=P.decay,P.castShadow){let W=P.shadow,J=t.get(P);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,J.shadowCameraNear=W.camera.near,J.shadowCameraFar=W.camera.far,n.pointShadow[p]=J,n.pointShadowMap[p]=B,n.pointShadowMatrix[p]=P.shadow.matrix,_++}n.point[p]=Y,p++}else if(P.isHemisphereLight){let Y=e.get(P);Y.skyColor.copy(P.color).multiplyScalar(z),Y.groundColor.copy(P.groundColor).multiplyScalar(z),n.hemi[S]=Y,S++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.sunLength!==d||C.directionalLength!==m||C.pointLength!==p||C.spotLength!==g||C.rectAreaLength!==b||C.hemiLength!==S||C.numSunShadows!==v||C.numDirectionalShadows!==w||C.numPointShadows!==_||C.numSpotShadows!==y||C.numSpotMaps!==M)&&(n.sun.length=d,n.directional.length=m,n.spot.length=g,n.rectArea.length=b,n.point.length=p,n.hemi.length=S,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+M-L,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=L,C.sunLength=d,C.directionalLength=m,C.pointLength=p,C.spotLength=g,C.rectAreaLength=b,C.hemiLength=S,C.numSunShadows=v,C.numDirectionalShadows=w,C.numPointShadows=_,C.numSpotShadows=y,C.numSpotMaps=M,n.version=hb++)}function l(c,h){let u=0,f=0,d=0,v=0,x=0,m=0,p=h.matrixWorldInverse;for(let g=0,b=c.length;g<b;g++){let S=c[g];if(S.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(p),u++}else if(S.isDirectionalLight){let w=n.directional[f];w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),f++}else if(S.isSpotLight){let w=n.spot[v];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),v++}else if(S.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),o.identity(),r.copy(S.matrixWorld),r.premultiply(p),o.extractRotation(r),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),x++}else if(S.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),d++}else if(S.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:n}}function mm(i){let e=new db(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function fb(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new mm(i),e.set(s,[a])):r>=o.length?(a=new mm(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var pb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mb=`uniform sampler2D shadow_pass;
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
}`,gb=[new T(1,0,0),new T(-1,0,0),new T(0,1,0),new T(0,-1,0),new T(0,0,1),new T(0,0,-1)],vb=[new T(0,-1,0),new T(0,-1,0),new T(0,0,1),new T(0,0,-1),new T(0,-1,0),new T(0,-1,0)],gm=new Ee,Yo=new T,od=new T;function yb(i,e,t){let n=new Ks,s=new Le,r=new Le,o=new Re,a=new Gl,l=new Hl,c={},h=t.maxTextureSize,u={[Li]:$t,[$t]:Li,[Ot]:Ot},f=new it({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:pb,fragmentShader:mb}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let v=new at;v.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ye(v,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fo;let p=this.type;this.render=function(_,y,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;this.type===up&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fo);let L=i.getRenderTarget(),C=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),F=i.state;F.setBlending(is),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let P=p!==this.type;P&&y.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(z=>z.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,z=_.length;U<z;U++){let V=_[U],B=V.shadow;if(B===void 0){Ge("WebGLShadowMap:",V,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let Y=B.getFrameExtents();s.multiply(Y),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,B.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=W,B.map===null||P===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Gr){if(V.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Xt(s.x,s.y,{format:Ss,type:ln,minFilter:Mt,magFilter:Mt,generateMipmaps:!1}),B.map.texture.name=V.name+".shadowMap",B.map.depthTexture=new zn(s.x,s.y,an),B.map.depthTexture.name=V.name+".shadowMapDepth",B.map.depthTexture.format=Ri,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Rt,B.map.depthTexture.magFilter=Rt}else V.isPointLight?(B.map=new Jo(s.x),B.map.depthTexture=new Co(s.x,Gn)):(B.map=new Xt(s.x,s.y),B.map.depthTexture=new zn(s.x,s.y,Gn)),B.map.depthTexture.name=V.name+".shadowMap",B.map.depthTexture.format=Ri,this.type===Fo?(B.map.depthTexture.compareFunction=W?Xo:qo,B.map.depthTexture.minFilter=Mt,B.map.depthTexture.magFilter=Mt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Rt,B.map.depthTexture.magFilter=Rt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let J=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();V.isPointLight!==!0&&B.updateMatrices(V,M);let le=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:M.layers;for(let K=0;K<J;K++){let de=B.getCamera(K);if(V.isPointLight){let $=B.camera,ce=B.matrix,fe=V.distance||$.far;fe!==$.far&&($.far=fe,$.updateProjectionMatrix()),Yo.setFromMatrixPosition(V.matrixWorld),$.position.copy(Yo),od.copy($.position),od.add(gb[K]),$.up.copy(vb[K]),$.lookAt(od),$.updateMatrixWorld(),ce.makeTranslation(-Yo.x,-Yo.y,-Yo.z),gm.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),B._frustum.setFromProjectionMatrix(gm,$.coordinateSystem,$.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,K),i.clear();else{K===0&&(i.setRenderTarget(B.map),i.clear());let $=B.getViewport(K);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),F.viewport(o)}n=B.getFrustum(K),S(y,M,de,V,le,this.type)}B.isPointLightShadow!==!0&&this.type===Gr&&g(B,M),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(L,C,D)};function g(_,y){let M=e.update(x);f.defines.VSM_SAMPLES!==_.blurSamples&&(f.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null?_.mapPass=new Xt(s.x,s.y,{format:Ss,type:ln}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),f.uniforms.shadow_pass.value=_.map.depthTexture,f.uniforms.resolution.value.set(_.map.width,_.map.height),f.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(y,null,M,f,x,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value.set(_.map.width,_.map.height),d.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(y,null,M,d,x,null)}function b(_,y,M,L){let C=null,D=M.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(D!==void 0)C=D;else if(C=M.isPointLight===!0?l:a,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let F=C.uuid,P=y.uuid,U=c[F];U===void 0&&(U={},c[F]=U);let z=U[P];z===void 0&&(z=C.clone(),U[P]=z,y.addEventListener("dispose",w)),C=z}if(C.visible=y.visible,C.wireframe=y.wireframe,L===Gr?C.side=y.shadowSide!==null?y.shadowSide:y.side:C.side=y.shadowSide!==null?y.shadowSide:u[y.side],C.alphaMap=y.alphaMap,C.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,C.map=y.map,C.clipShadows=y.clipShadows,C.clippingPlanes=y.clippingPlanes,C.clipIntersection=y.clipIntersection,C.displacementMap=y.displacementMap,C.displacementScale=y.displacementScale,C.displacementBias=y.displacementBias,C.wireframeLinewidth=y.wireframeLinewidth,C.linewidth=y.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let F=i.properties.get(C);F.light=M}return C}function S(_,y,M,L,C,D){if(_.visible===!1)return;if(_.layers.test(C)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&D===Gr)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,_.matrixWorld);let U=e.update(_),z=_.material;if(Array.isArray(z)){let V=U.groups;for(let B=0,Y=V.length;B<Y;B++){let W=V[B],J=z[W.materialIndex];if(J&&J.visible){let le=b(_,J,L,D);_.onBeforeShadow(i,_,y,M,U,le,W),i.renderBufferDirect(M,null,U,le,_,W),_.onAfterShadow(i,_,y,M,U,le,W)}}}else if(z.visible){let V=b(_,z,L,D);_.onBeforeShadow(i,_,y,M,U,V,null),i.renderBufferDirect(M,null,U,V,_,null),_.onAfterShadow(i,_,y,M,U,V,null)}}let P=_.children;for(let U=0,z=P.length;U<z;U++)S(P[U],y,M,L,C,D)}function w(_){_.target.removeEventListener("dispose",w);for(let M in c){let L=c[M],C=_.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function xb(i,e){function t(){let N=!1,Z=new Re,oe=null,he=new Re(0,0,0,0);return{setMask:function(xe){oe!==xe&&!N&&(i.colorMask(xe,xe,xe,xe),oe=xe)},setLocked:function(xe){N=xe},setClear:function(xe,_e,We,ae,Ke){Ke===!0&&(xe*=ae,_e*=ae,We*=ae),Z.set(xe,_e,We,ae),he.equals(Z)===!1&&(i.clearColor(xe,_e,We,ae),he.copy(Z))},reset:function(){N=!1,oe=null,he.set(-1,0,0,0)}}}function n(){let N=!1,Z=!1,oe=null,he=null,xe=null;return{setReversed:function(_e){if(Z!==_e){let We=e.get("EXT_clip_control");_e?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),Z=_e;let ae=xe;xe=null,this.setClear(ae)}},getReversed:function(){return Z},setTest:function(_e){_e?se(i.DEPTH_TEST):Be(i.DEPTH_TEST)},setMask:function(_e){oe!==_e&&!N&&(i.depthMask(_e),oe=_e)},setFunc:function(_e){if(Z&&(_e=qp[_e]),he!==_e){switch(_e){case Sl:i.depthFunc(i.NEVER);break;case Ml:i.depthFunc(i.ALWAYS);break;case wl:i.depthFunc(i.LESS);break;case Nr:i.depthFunc(i.LEQUAL);break;case Tl:i.depthFunc(i.EQUAL);break;case Al:i.depthFunc(i.GEQUAL);break;case El:i.depthFunc(i.GREATER);break;case Rl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=_e}},setLocked:function(_e){N=_e},setClear:function(_e){xe!==_e&&(xe=_e,Z&&(_e=1-_e),i.clearDepth(_e))},reset:function(){N=!1,oe=null,he=null,xe=null,Z=!1}}}function s(){let N=!1,Z=null,oe=null,he=null,xe=null,_e=null,We=null,ae=null,Ke=null;return{setTest:function(De){N||(De?se(i.STENCIL_TEST):Be(i.STENCIL_TEST))},setMask:function(De){Z!==De&&!N&&(i.stencilMask(De),Z=De)},setFunc:function(De,be,Je){(oe!==De||he!==be||xe!==Je)&&(i.stencilFunc(De,be,Je),oe=De,he=be,xe=Je)},setOp:function(De,be,Je){(_e!==De||We!==be||ae!==Je)&&(i.stencilOp(De,be,Je),_e=De,We=be,ae=Je)},setLocked:function(De){N=De},setClear:function(De){Ke!==De&&(i.clearStencil(De),Ke=De)},reset:function(){N=!1,Z=null,oe=null,he=null,xe=null,_e=null,We=null,ae=null,Ke=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,v=[],x=null,m=!1,p=null,g=null,b=null,S=null,w=null,_=null,y=null,M=new Fe(0,0,0),L=0,C=!1,D=null,F=null,P=null,U=null,z=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Y=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=Y>=1):W.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=Y>=2);let J=null,le={},K=i.getParameter(i.SCISSOR_BOX),de=i.getParameter(i.VIEWPORT),$=new Re().fromArray(K),ce=new Re().fromArray(de);function fe(N,Z,oe,he){let xe=new Uint8Array(4),_e=i.createTexture();i.bindTexture(N,_e),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let We=0;We<oe;We++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(Z+We,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return _e}let we={};we[i.TEXTURE_2D]=fe(i.TEXTURE_2D,i.TEXTURE_2D,1),we[i.TEXTURE_CUBE_MAP]=fe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[i.TEXTURE_2D_ARRAY]=fe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),we[i.TEXTURE_3D]=fe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),se(i.DEPTH_TEST),o.setFunc(Nr),vt(!1),Dn(Pu),se(i.CULL_FACE),wt(is);function se(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Be(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function gt(N,Z){return N===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===Z&&f[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),f[i.DRAW_FRAMEBUFFER]=Z,f[i.READ_FRAMEBUFFER]=Z,!0):f[N]===Z?!1:(i.bindFramebuffer(N,Z),f[N]=Z,!0)}function Ve(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),f[N]||null}function ot(N,Z){let oe=v,he=!1;if(N){oe=d.get(Z),oe===void 0&&(oe=[],d.set(Z,oe));let xe=N.textures;if(oe.length!==xe.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let _e=0,We=xe.length;_e<We;_e++)oe[_e]=i.COLOR_ATTACHMENT0+_e;oe.length=xe.length,he=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,he=!0);he&&i.drawBuffers(oe)}function At(N){return x!==N?(i.useProgram(N),x=N,!0):!1}let je={[js]:i.FUNC_ADD,[fp]:i.FUNC_SUBTRACT,[pp]:i.FUNC_REVERSE_SUBTRACT};je[mp]=i.MIN,je[gp]=i.MAX;let Kt={[vp]:i.ZERO,[yp]:i.ONE,[xp]:i.SRC_COLOR,[Du]:i.SRC_ALPHA,[Tp]:i.SRC_ALPHA_SATURATE,[Mp]:i.DST_COLOR,[bp]:i.DST_ALPHA,[_p]:i.ONE_MINUS_SRC_COLOR,[Nu]:i.ONE_MINUS_SRC_ALPHA,[wp]:i.ONE_MINUS_DST_COLOR,[Sp]:i.ONE_MINUS_DST_ALPHA,[Ap]:i.CONSTANT_COLOR,[Ep]:i.ONE_MINUS_CONSTANT_COLOR,[Rp]:i.CONSTANT_ALPHA,[Cp]:i.ONE_MINUS_CONSTANT_ALPHA};function wt(N,Z,oe,he,xe,_e,We,ae,Ke,De){if(N===is){m===!0&&(Be(i.BLEND),m=!1);return}if(m===!1&&(se(i.BLEND),m=!0),N!==dp){if(N!==p||De!==C){if((g!==js||w!==js)&&(i.blendEquation(i.FUNC_ADD),g=js,w=js),De)switch(N){case Di:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case on:i.blendFunc(i.ONE,i.ONE);break;case Iu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:qe("WebGLState: Invalid blending: ",N);break}else switch(N){case Di:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case on:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Iu:qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lu:qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qe("WebGLState: Invalid blending: ",N);break}b=null,S=null,_=null,y=null,M.set(0,0,0),L=0,p=N,C=De}return}xe=xe||Z,_e=_e||oe,We=We||he,(Z!==g||xe!==w)&&(i.blendEquationSeparate(je[Z],je[xe]),g=Z,w=xe),(oe!==b||he!==S||_e!==_||We!==y)&&(i.blendFuncSeparate(Kt[oe],Kt[he],Kt[_e],Kt[We]),b=oe,S=he,_=_e,y=We),(ae.equals(M)===!1||Ke!==L)&&(i.blendColor(ae.r,ae.g,ae.b,Ke),M.copy(ae),L=Ke),p=N,C=!1}function Mn(N,Z){N.side===Ot?Be(i.CULL_FACE):se(i.CULL_FACE);let oe=N.side===$t;Z&&(oe=!oe),vt(oe),N.blending===Di&&N.transparent===!1?wt(is):wt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let he=N.stencilWrite;a.setTest(he),he&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),yt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):Be(i.SAMPLE_ALPHA_TO_COVERAGE)}function vt(N){D!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),D=N)}function Dn(N){N!==cp?(se(i.CULL_FACE),N!==F&&(N===Pu?i.cullFace(i.BACK):N===hp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Be(i.CULL_FACE),F=N}function Gt(N){N!==P&&(B&&i.lineWidth(N),P=N)}function yt(N,Z,oe){N?(se(i.POLYGON_OFFSET_FILL),(U!==Z||z!==oe)&&(U=Z,z=oe,o.getReversed()&&(Z=-Z,oe=-oe),i.polygonOffset(Z,oe))):Be(i.POLYGON_OFFSET_FILL)}function St(N){N?se(i.SCISSOR_TEST):Be(i.SCISSOR_TEST)}function ft(N){N===void 0&&(N=i.TEXTURE0+V-1),J!==N&&(i.activeTexture(N),J=N)}function O(N,Z,oe){oe===void 0&&(J===null?oe=i.TEXTURE0+V-1:oe=J);let he=le[oe];he===void 0&&(he={type:void 0,texture:void 0},le[oe]=he),(he.type!==N||he.texture!==Z)&&(J!==oe&&(i.activeTexture(oe),J=oe),i.bindTexture(N,Z||we[N]),he.type=N,he.texture=Z)}function tn(){let N=le[J];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function xt(){try{i.compressedTexImage2D(...arguments)}catch(N){qe("WebGLState:",N)}}function Lt(){try{i.compressedTexImage3D(...arguments)}catch(N){qe("WebGLState:",N)}}function me(){try{i.texSubImage2D(...arguments)}catch(N){qe("WebGLState:",N)}}function Jt(){try{i.texSubImage3D(...arguments)}catch(N){qe("WebGLState:",N)}}function He(){try{i.compressedTexSubImage2D(...arguments)}catch(N){qe("WebGLState:",N)}}function $e(){try{i.compressedTexSubImage3D(...arguments)}catch(N){qe("WebGLState:",N)}}function I(){try{i.texStorage2D(...arguments)}catch(N){qe("WebGLState:",N)}}function E(){try{i.texStorage3D(...arguments)}catch(N){qe("WebGLState:",N)}}function G(){try{i.texImage2D(...arguments)}catch(N){qe("WebGLState:",N)}}function re(){try{i.texImage3D(...arguments)}catch(N){qe("WebGLState:",N)}}function ne(N){return u[N]!==void 0?u[N]:i.getParameter(N)}function ue(N,Z){u[N]!==Z&&(i.pixelStorei(N,Z),u[N]=Z)}function ge(N){$.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),$.copy(N))}function j(N){ce.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),ce.copy(N))}function te(N,Z){let oe=c.get(Z);oe===void 0&&(oe=new WeakMap,c.set(Z,oe));let he=oe.get(N);he===void 0&&(he=i.getUniformBlockIndex(Z,N.name),i.uniformBlockBinding(Z,he,he),oe.set(N,he))}function pe(N,Z,oe){let xe=c.get(Z).get(N);l[xe]!==oe&&(i.bindBufferBase(i.UNIFORM_BUFFER,xe,oe),l[xe]=oe)}function Ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},J=null,le={},f={},l={},d=new WeakMap,v=[],x=null,m=!1,p=null,g=null,b=null,S=null,w=null,_=null,y=null,M=new Fe(0,0,0),L=0,C=!1,D=null,F=null,P=null,U=null,z=null,$.set(0,0,i.canvas.width,i.canvas.height),ce.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:se,disable:Be,bindFramebuffer:gt,getBoundFramebuffer:Ve,drawBuffers:ot,useProgram:At,setBlending:wt,setMaterial:Mn,setFlipSided:vt,setCullFace:Dn,setLineWidth:Gt,setPolygonOffset:yt,setScissorTest:St,activeTexture:ft,bindTexture:O,unbindTexture:tn,compressedTexImage2D:xt,compressedTexImage3D:Lt,texImage2D:G,texImage3D:re,pixelStorei:ue,getParameter:ne,updateUBOMapping:te,uniformBlockBinding:pe,texStorage2D:I,texStorage3D:E,texSubImage2D:me,texSubImage3D:Jt,compressedTexSubImage2D:He,compressedTexSubImage3D:$e,scissor:ge,viewport:j,reset:Ae}}function _b(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Le,h=new WeakMap,u=new Set,f,d=new WeakMap,v=new Set,x=new FinalizationRegistry(I=>v.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,E){return m?new OffscreenCanvas(I,E):Mo("canvas")}function g(I,E,G){let re=1,ne=$e(I);if((ne.width>G||ne.height>G)&&(re=G/Math.max(ne.width,ne.height)),re<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ue=Math.floor(re*ne.width),ge=Math.floor(re*ne.height);f===void 0&&(f=p(ue,ge));let j=E?p(ue,ge):f;return j.width=ue,j.height=ge,j.getContext("2d").drawImage(I,0,0,ue,ge),Ge("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+ue+"x"+ge+")."),j}else return"data"in I&&Ge("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),I;return I}function b(I){return I.type===an&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function S(I){i.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(I,E,G,re,ne,ue=!1){if(I!==null){if(i[I]!==void 0)return i[I];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ge;re&&(ge=e.get("EXT_texture_norm16"),ge||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=E;if(E===i.RED&&(G===i.FLOAT&&(j=i.R32F),G===i.HALF_FLOAT&&(j=i.R16F),G===i.UNSIGNED_BYTE&&(j=i.R8),G===i.UNSIGNED_SHORT&&ge&&(j=ge.R16_EXT),G===i.SHORT&&ge&&(j=ge.R16_SNORM_EXT)),E===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.R8UI),G===i.UNSIGNED_SHORT&&(j=i.R16UI),G===i.UNSIGNED_INT&&(j=i.R32UI),G===i.BYTE&&(j=i.R8I),G===i.SHORT&&(j=i.R16I),G===i.INT&&(j=i.R32I)),E===i.RG&&(G===i.FLOAT&&(j=i.RG32F),G===i.HALF_FLOAT&&(j=i.RG16F),G===i.UNSIGNED_BYTE&&(j=i.RG8),G===i.UNSIGNED_SHORT&&ge&&(j=ge.RG16_EXT),G===i.SHORT&&ge&&(j=ge.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RG8UI),G===i.UNSIGNED_SHORT&&(j=i.RG16UI),G===i.UNSIGNED_INT&&(j=i.RG32UI),G===i.BYTE&&(j=i.RG8I),G===i.SHORT&&(j=i.RG16I),G===i.INT&&(j=i.RG32I)),E===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGB8UI),G===i.UNSIGNED_SHORT&&(j=i.RGB16UI),G===i.UNSIGNED_INT&&(j=i.RGB32UI),G===i.BYTE&&(j=i.RGB8I),G===i.SHORT&&(j=i.RGB16I),G===i.INT&&(j=i.RGB32I)),E===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),G===i.UNSIGNED_INT&&(j=i.RGBA32UI),G===i.BYTE&&(j=i.RGBA8I),G===i.SHORT&&(j=i.RGBA16I),G===i.INT&&(j=i.RGBA32I)),E===i.RGB&&(G===i.UNSIGNED_SHORT&&ge&&(j=ge.RGB16_EXT),G===i.SHORT&&ge&&(j=ge.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),E===i.RGBA){let te=ue?bo:rt.getTransfer(ne);G===i.FLOAT&&(j=i.RGBA32F),G===i.HALF_FLOAT&&(j=i.RGBA16F),G===i.UNSIGNED_BYTE&&(j=te===_t?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&ge&&(j=ge.RGBA16_EXT),G===i.SHORT&&ge&&(j=ge.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function y(I,E){let G;return I?E===null||E===Gn||E===er?G=i.DEPTH24_STENCIL8:E===an?G=i.DEPTH32F_STENCIL8:E===Hr&&(G=i.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Gn||E===er?G=i.DEPTH_COMPONENT24:E===an?G=i.DEPTH_COMPONENT32F:E===Hr&&(G=i.DEPTH_COMPONENT16),G}function M(I,E){return b(I)===!0||I.isFramebufferTexture&&I.minFilter!==Rt&&I.minFilter!==Mt?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function L(I){let E=new WeakRef(I);n.get(I).__ref=E,v.add(E),x.register(I,E,E)}function C(I){let E=n.get(I).__ref;E!==void 0&&(v.delete(E),x.unregister(E))}function D(I){P(I.target)}function F(I){U(I.target)}function P(I){I.removeEventListener("dispose",D),C(I),V(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function U(I){I.removeEventListener("dispose",F),C(I),Y(I)}function z(){for(let I of v){let E=I.deref();E!==void 0&&(E.isRenderTarget===!0?U(E):P(E))}v.clear(),u.clear()}function V(I){let E=n.get(I);if(E.__webglInit===void 0)return;let G=I.source,re=d.get(G);if(re){let ne=re[E.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&B(I),Object.keys(re).length===0&&d.delete(G)}n.remove(I)}function B(I){let E=n.get(I);i.deleteTexture(E.__webglTexture);let G=I.source,re=d.get(G);delete re[E.__cacheKey],o.memory.textures--}function Y(I){let E=n.get(I);E.__depthDisposeCallback&&E.__depthDisposeCallback();let G=I.depthTexture;if(G&&G.renderTarget===I&&P(G),I.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(E.__webglFramebuffer[ne]))for(let ue=0;ue<E.__webglFramebuffer[ne].length;ue++)i.deleteFramebuffer(E.__webglFramebuffer[ne][ue]);else i.deleteFramebuffer(E.__webglFramebuffer[ne]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ne])}else{if(Array.isArray(E.__webglFramebuffer))for(let ne=0;ne<E.__webglFramebuffer.length;ne++)i.deleteFramebuffer(E.__webglFramebuffer[ne]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ne=0;ne<E.__webglColorRenderbuffer.length;ne++)E.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ne]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let re=I.textures;for(let ne=0,ue=re.length;ne<ue;ne++){let ge=n.get(re[ne]);ge.__webglTexture&&(i.deleteTexture(ge.__webglTexture),o.memory.textures--),n.remove(re[ne])}n.remove(I)}let W=0;function J(){W=0}function le(){return W}function K(I){W=I}function de(){let I=W;return I>=s.maxTextures&&Ge("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,I}function $(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.mipmapsAutoUpdate),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function ce(I,E){let G=n.get(I);if(I.isVideoTexture&&Jt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let re=I.image;if(re===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{wt(G,I,E);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+E)}function fe(I,E){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){wt(G,I,E);return}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+E)}function we(I,E){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){wt(G,I,E);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+E)}function se(I,E){let G=n.get(I);if(I.version>0&&G.__version!==I.version){Mn(G,I,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+E)}let Be={[Xs]:i.REPEAT,[An]:i.CLAMP_TO_EDGE,[Cl]:i.MIRRORED_REPEAT},gt={[Rt]:i.NEAREST,[tc]:i.NEAREST_MIPMAP_NEAREST,[Wu]:i.NEAREST_MIPMAP_LINEAR,[Mt]:i.LINEAR,[Lp]:i.LINEAR_MIPMAP_NEAREST,[si]:i.LINEAR_MIPMAP_LINEAR},Ve={[Fp]:i.NEVER,[Qu]:i.ALWAYS,[kp]:i.LESS,[qo]:i.LEQUAL,[Op]:i.EQUAL,[Xo]:i.GEQUAL,[Bp]:i.GREATER,[zp]:i.NOTEQUAL};function ot(I,E){let G=E.magFilter,re=E.minFilter;if(E.type===an&&E.format!==Ri&&E.format!==Ni&&e.has("OES_texture_float_linear")===!1&&((G!==Rt||re!==Rt&&re!==tc)&&Ei("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Rt,re=re!==Rt&&re!==Mt&&E.mipmaps.length>0?tc:Rt),i.texParameteri(I,i.TEXTURE_WRAP_S,Be[E.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Be[E.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Be[E.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,gt[G]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,gt[re]),E.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Ve[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Rt||E.minFilter!==Wu&&E.minFilter!==si||E.type===an&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function At(I,E){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",D),L(E));let re=E.source,ne=d.get(re);ne===void 0&&(ne={},d.set(re,ne));let ue=$(E);if(ue!==I.__cacheKey){ne[ue]===void 0&&(ne[ue]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),ne[ue].usedTimes++;let ge=ne[I.__cacheKey];ge!==void 0&&(ne[I.__cacheKey].usedTimes--,ge.usedTimes===0&&B(E)),I.__cacheKey=ue,I.__webglTexture=ne[ue].texture}return G}function je(I,E,G){return Math.floor(Math.floor(I/G)/E)}function Kt(I,E,G,re){let ue=I.updateRanges;if(ue.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,G,re,E.data);else{ue.sort((Ae,N)=>Ae.start-N.start);let ge=0;for(let Ae=1;Ae<ue.length;Ae++){let N=ue[ge],Z=ue[Ae],oe=N.start+N.count,he=je(Z.start,E.width,4),xe=je(N.start,E.width,4);Z.start<=oe+1&&he===xe&&je(Z.start+Z.count-1,E.width,4)===he?N.count=Math.max(N.count,Z.start+Z.count-N.start):(++ge,ue[ge]=Z)}ue.length=ge+1;let j=t.getParameter(i.UNPACK_ROW_LENGTH),te=t.getParameter(i.UNPACK_SKIP_PIXELS),pe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Ae=0,N=ue.length;Ae<N;Ae++){let Z=ue[Ae],oe=Math.floor(Z.start/4),he=Math.ceil(Z.count/4),xe=oe%E.width,_e=Math.floor(oe/E.width),We=he,ae=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(i.UNPACK_SKIP_ROWS,_e),t.texSubImage2D(i.TEXTURE_2D,0,xe,_e,We,ae,G,re,E.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,j),t.pixelStorei(i.UNPACK_SKIP_PIXELS,te),t.pixelStorei(i.UNPACK_SKIP_ROWS,pe)}}function wt(I,E,G){let re=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(re=i.TEXTURE_3D);let ne=At(I,E),ue=E.source;t.bindTexture(re,I.__webglTexture,i.TEXTURE0+G);let ge=n.get(ue);if(ue.version!==ge.__version||ne===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ae=rt.getPrimaries(rt.workingColorSpace),Ke=E.colorSpace===Hn?null:rt.getPrimaries(E.colorSpace),De=E.colorSpace===Hn||ae===Ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let te=g(E.image,!1,s.maxTextureSize);te=He(E,te);let pe=r.convert(E.format,E.colorSpace),Ae=r.convert(E.type),N=_(E.internalFormat,pe,Ae,E.normalized,E.colorSpace,E.isVideoTexture);ot(re,E);let Z,oe=E.mipmaps,he=E.isVideoTexture!==!0,xe=ge.__version===void 0||ne===!0,_e=ue.dataReady,We=M(E,te);if(E.isDepthTexture)N=y(E.format===Ni,E.type),xe&&(he?t.texStorage2D(i.TEXTURE_2D,1,N,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,N,te.width,te.height,0,pe,Ae,null));else if(E.isDataTexture)if(oe.length>0){he&&xe&&t.texStorage2D(i.TEXTURE_2D,We,N,oe[0].width,oe[0].height);for(let ae=0,Ke=oe.length;ae<Ke;ae++)Z=oe[ae],he?_e&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Z.width,Z.height,pe,Ae,Z.data):t.texImage2D(i.TEXTURE_2D,ae,N,Z.width,Z.height,0,pe,Ae,Z.data);E.generateMipmaps=!1}else he?(xe&&t.texStorage2D(i.TEXTURE_2D,We,N,te.width,te.height),_e&&Kt(E,te,pe,Ae)):t.texImage2D(i.TEXTURE_2D,0,N,te.width,te.height,0,pe,Ae,te.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){he&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,We,N,oe[0].width,oe[0].height,te.depth);for(let ae=0,Ke=oe.length;ae<Ke;ae++)if(Z=oe[ae],E.format!==zt)if(pe!==null)if(he){if(_e)if(E.layerUpdates.size>0){let De=sd(Z.width,Z.height,E.format,E.type);for(let be of E.layerUpdates){let Je=Z.data.subarray(be*De/Z.data.BYTES_PER_ELEMENT,(be+1)*De/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,be,Z.width,Z.height,1,pe,Je)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Z.width,Z.height,te.depth,pe,Z.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,N,Z.width,Z.height,te.depth,0,Z.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?_e&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Z.width,Z.height,te.depth,pe,Ae,Z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,N,Z.width,Z.height,te.depth,0,pe,Ae,Z.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{he&&xe&&t.texStorage2D(i.TEXTURE_2D,We,N,oe[0].width,oe[0].height);for(let ae=0,Ke=oe.length;ae<Ke;ae++)Z=oe[ae],E.format!==zt?pe!==null?he?_e&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,Z.width,Z.height,pe,Z.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,N,Z.width,Z.height,0,Z.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?_e&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Z.width,Z.height,pe,Ae,Z.data):t.texImage2D(i.TEXTURE_2D,ae,N,Z.width,Z.height,0,pe,Ae,Z.data)}else if(E.isDataArrayTexture)if(he){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,We,N,te.width,te.height,te.depth),_e)if(E.layerUpdates.size>0){let ae=sd(te.width,te.height,E.format,E.type);for(let Ke of E.layerUpdates){let De=te.data.subarray(Ke*ae/te.data.BYTES_PER_ELEMENT,(Ke+1)*ae/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ke,te.width,te.height,1,pe,Ae,De)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,pe,Ae,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,N,te.width,te.height,te.depth,0,pe,Ae,te.data);else if(E.isData3DTexture)he?(xe&&t.texStorage3D(i.TEXTURE_3D,We,N,te.width,te.height,te.depth),_e&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,pe,Ae,te.data)):t.texImage3D(i.TEXTURE_3D,0,N,te.width,te.height,te.depth,0,pe,Ae,te.data);else if(E.isFramebufferTexture){if(xe)if(he)t.texStorage2D(i.TEXTURE_2D,We,N,te.width,te.height);else{let ae=te.width,Ke=te.height;for(let De=0;De<We;De++)t.texImage2D(i.TEXTURE_2D,De,N,ae,Ke,0,pe,Ae,null),ae>>=1,Ke>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ae=i.canvas;if(ae.getAttribute("content")!=="drawable"&&ae.setAttribute("content","drawable"),te.hasAttribute("drawable")||te.setAttribute("drawable",""),te.parentNode!==ae){ae.appendChild(te),u.add(E),ae.onpaint=Je=>{let Ht=Je.changedElements;for(let ui of u)Ht.includes(ui.image)&&(ui.needsUpdate=!0)},ae.requestPaint();return}let Ke;try{Ke=ae.getElementImageDefaultSize(te)}catch(Je){if(Je.name!=="InvalidStateError")throw Je;ae.requestPaint();return}let De=Math.ceil(Ke.width),be=Math.ceil(Ke.height);if(De===0||be===0)return;(xe||I.__width!==De||I.__height!==be)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,De,be,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=De,I.__height=be),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,te,{width:De,height:be}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(oe.length>0){if(he&&xe){let ae=$e(oe[0]);t.texStorage2D(i.TEXTURE_2D,We,N,ae.width,ae.height)}for(let ae=0,Ke=oe.length;ae<Ke;ae++)Z=oe[ae],he?_e&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,pe,Ae,Z):t.texImage2D(i.TEXTURE_2D,ae,N,pe,Ae,Z);E.generateMipmaps=!1}else if(he){if(xe){let ae=$e(te);t.texStorage2D(i.TEXTURE_2D,We,N,ae.width,ae.height)}_e&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,Ae,te)}else t.texImage2D(i.TEXTURE_2D,0,N,pe,Ae,te);b(E)&&E.mipmapsAutoUpdate===!0&&S(re),ge.__version=ue.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function Mn(I,E,G){if(E.image.length!==6)return;let re=At(I,E),ne=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+G);let ue=n.get(ne);if(ne.version!==ue.__version||re===!0){t.activeTexture(i.TEXTURE0+G);let ge=rt.getPrimaries(rt.workingColorSpace),j=E.colorSpace===Hn?null:rt.getPrimaries(E.colorSpace),te=E.colorSpace===Hn||ge===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let pe=E.isCompressedTexture||E.image[0].isCompressedTexture,Ae=E.image[0]&&E.image[0].isDataTexture,N=[];for(let be=0;be<6;be++)!pe&&!Ae?N[be]=g(E.image[be],!0,s.maxCubemapSize):N[be]=Ae?E.image[be].image:E.image[be],N[be]=He(E,N[be]);let Z=N[0],oe=r.convert(E.format,E.colorSpace),he=r.convert(E.type),xe=_(E.internalFormat,oe,he,E.normalized,E.colorSpace),_e=E.isVideoTexture!==!0,We=ue.__version===void 0||re===!0,ae=ne.dataReady,Ke=M(E,Z);ot(i.TEXTURE_CUBE_MAP,E);let De;if(E.isDepthTexture){if(xe=y(E.format===Ni,E.type),We)if(_e)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,xe,Z.width,Z.height);else for(let be=0;be<6;be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,xe,Z.width,Z.height,0,oe,he,null)}else if(pe){_e&&We&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,xe,Z.width,Z.height);for(let be=0;be<6;be++){De=N[be].mipmaps;for(let Je=0;Je<De.length;Je++){let Ht=De[Je];E.format!==zt?oe!==null?_e?ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Je,0,0,Ht.width,Ht.height,oe,Ht.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Je,xe,Ht.width,Ht.height,0,Ht.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Je,0,0,Ht.width,Ht.height,oe,he,Ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Je,xe,Ht.width,Ht.height,0,oe,he,Ht.data)}}}else{if(De=E.mipmaps,_e&&We){De.length>0&&Ke++;let be=$e(N[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,xe,be.width,be.height)}for(let be=0;be<6;be++)if(Ae){_e?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,N[be].width,N[be].height,oe,he,N[be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,xe,N[be].width,N[be].height,0,oe,he,N[be].data);for(let Je=0;Je<De.length;Je++){let ui=De[Je].image[be].image;_e?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Je+1,0,0,ui.width,ui.height,oe,he,ui.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Je+1,xe,ui.width,ui.height,0,oe,he,ui.data)}}else{_e?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,oe,he,N[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,xe,oe,he,N[be]);for(let Je=0;Je<De.length;Je++){let Ht=De[Je];_e?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Je+1,0,0,oe,he,Ht.image[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Je+1,xe,oe,he,Ht.image[be])}}}b(E)&&E.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),ue.__version=ne.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function vt(I,E,G,re,ne,ue){let ge=r.convert(G.format,G.colorSpace),j=r.convert(G.type),te=_(G.internalFormat,ge,j,G.normalized,G.colorSpace),pe=n.get(E),Ae=n.get(G);if(Ae.__renderTarget=E,!pe.__hasExternalTextures){let N=Math.max(1,E.width>>ue),Z=Math.max(1,E.height>>ue);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,ue,te,N,Z,E.depth,0,ge,j,null):t.texImage2D(ne,ue,te,N,Z,0,ge,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),me(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,ne,Ae.__webglTexture,0,Lt(E)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,ne,Ae.__webglTexture,ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Dn(I,E,G){if(i.bindRenderbuffer(i.RENDERBUFFER,I),E.depthBuffer){let re=E.depthTexture,ne=re&&re.isDepthTexture?re.type:null,ue=y(E.stencilBuffer,ne),ge=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;me(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt(E),ue,E.width,E.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt(E),ue,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ue,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,I)}else{let re=E.textures;for(let ne=0;ne<re.length;ne++){let ue=re[ne],ge=r.convert(ue.format,ue.colorSpace),j=r.convert(ue.type),te=_(ue.internalFormat,ge,j,ue.normalized,ue.colorSpace);me(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt(E),te,E.width,E.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt(E),te,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,te,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Gt(I,E,G){let re=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=n.get(E.depthTexture);ne.__renderTarget=E;let ue=re?E.depthTexture.image[0]:E.depthTexture.image;(!ne.__webglTexture||ue.width!==E.width||ue.height!==E.height)&&(ue.width=E.width,ue.height=E.height,E.depthTexture.needsUpdate=!0),re?se(E.depthTexture,0):ce(E.depthTexture,0);let ge=ne.__webglTexture,j=Lt(E),te=re?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,pe=E.depthTexture.format===Ni?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Ri)me(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,te,ge,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,pe,te,ge,0);else if(E.depthTexture.format===Ni)me(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,te,ge,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,pe,te,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yt(I){let E=n.get(I),G=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let re=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),re){let ne=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,re.removeEventListener("dispose",ne)};re.addEventListener("dispose",ne),E.__depthDisposeCallback=ne}E.__boundDepthTexture=re}if(I.depthTexture&&!E.__autoAllocateDepthBuffer)if(G)for(let re=0;re<6;re++)Gt(E.__webglFramebuffer[re],I,re);else I.texture.mipmaps.length>0?Gt(E.__webglFramebuffer[0],I,0):Gt(E.__webglFramebuffer,I,0);else if(G){E.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[re]),E.__webglDepthbuffer[re]===void 0)E.__webglDepthbuffer[re]=i.createRenderbuffer(),Dn(E.__webglDepthbuffer[re],I,!1);else{let ne=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=E.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,ue)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Dn(E.__webglDepthbuffer,I,!1);else{let ne=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function St(I,E,G){let re=n.get(I);E!==void 0&&vt(re.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&yt(I)}function ft(I){let E=I.texture,G=n.get(I),re=n.get(E);I.addEventListener("dispose",F),L(I);let ne=I.textures,ue=I.isWebGLCubeRenderTarget===!0,ge=ne.length>1;if(ge||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=E.version,o.memory.textures++),ue){G.__webglFramebuffer=[];for(let j=0;j<6;j++)if(E.mipmaps.length>0){G.__webglFramebuffer[j]=[];for(let te=0;te<E.mipmaps.length;te++)G.__webglFramebuffer[j][te]=i.createFramebuffer()}else G.__webglFramebuffer[j]=i.createFramebuffer()}else{if(E.mipmaps.length>0){G.__webglFramebuffer=[];for(let j=0;j<E.mipmaps.length;j++)G.__webglFramebuffer[j]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(ge)for(let j=0,te=ne.length;j<te;j++){let pe=n.get(ne[j]);pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&me(I)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let j=0;j<ne.length;j++){let te=ne[j];G.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[j]);let pe=r.convert(te.format,te.colorSpace),Ae=r.convert(te.type),N=_(te.internalFormat,pe,Ae,te.normalized,te.colorSpace,I.isXRRenderTarget===!0),Z=Lt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,N,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,G.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Dn(G.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ue){t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),ot(i.TEXTURE_CUBE_MAP,E);for(let j=0;j<6;j++)if(E.mipmaps.length>0)for(let te=0;te<E.mipmaps.length;te++)vt(G.__webglFramebuffer[j][te],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,te);else vt(G.__webglFramebuffer[j],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);b(E)?S(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let j=0,te=ne.length;j<te;j++){let pe=ne[j],Ae=n.get(pe),N=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(N=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(N,Ae.__webglTexture),ot(N,pe),vt(G.__webglFramebuffer,I,pe,i.COLOR_ATTACHMENT0+j,N,0),b(pe)&&S(N)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(j=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,re.__webglTexture),ot(j,E),E.mipmaps.length>0)for(let te=0;te<E.mipmaps.length;te++)vt(G.__webglFramebuffer[te],I,E,i.COLOR_ATTACHMENT0,j,te);else vt(G.__webglFramebuffer,I,E,i.COLOR_ATTACHMENT0,j,0);b(E)?S(j):E.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&yt(I)}function O(I){let E=I.textures;for(let G=0,re=E.length;G<re;G++){let ne=E[G];if(b(ne)&&ne.mipmapsAutoUpdate===!0){let ue=w(I),ge=n.get(ne).__webglTexture;t.bindTexture(ue,ge),S(ue),t.unbindTexture()}}}let tn=[];function xt(I){if(I.samples>0){if(me(I)===!1){let E=I.textures,G=I.width,re=I.height,ne=i.COLOR_BUFFER_BIT,ue=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=n.get(I),j=E.length>1;if(j)for(let pe=0;pe<E.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let pe=0;pe<E.length;pe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ge.__webglColorRenderbuffer[pe]);let Ae=n.get(E[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ae,0)}i.blitFramebuffer(0,0,G,re,0,0,G,re,ne,i.NEAREST),l===!0&&(tn.length=0,tn.push(i.COLOR_ATTACHMENT0+pe),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&tn.push(ue),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,tn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let pe=0;pe<E.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,ge.__webglColorRenderbuffer[pe]);let Ae=n.get(E[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,Ae,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let E=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Lt(I){return Math.min(s.maxSamples,I.samples)}function me(I){let E=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Jt(I){let E=o.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function He(I,E){let G=I.colorSpace,re=I.format,ne=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==_o&&G!==Hn&&(rt.getTransfer(G)===_t?(re!==zt||ne!==En)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qe("WebGLTextures: Unsupported texture color space:",G)),E}function $e(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=de,this.resetTextureUnits=J,this.getTextureUnits=le,this.setTextureUnits=K,this.setTexture2D=ce,this.setTexture2DArray=fe,this.setTexture3D=we,this.setTextureCube=se,this.rebindTextures=St,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=me,this.dispose=z}function bb(i,e){function t(n,s=Hn){let r,o=rt.getTransfer(s);if(n===En)return i.UNSIGNED_BYTE;if(n===ic)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$u)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===qu)return i.BYTE;if(n===Xu)return i.SHORT;if(n===Hr)return i.UNSIGNED_SHORT;if(n===nc)return i.INT;if(n===Gn)return i.UNSIGNED_INT;if(n===an)return i.FLOAT;if(n===ln)return i.HALF_FLOAT;if(n===Ku)return i.ALPHA;if(n===Ju)return i.RGB;if(n===zt)return i.RGBA;if(n===Ri)return i.DEPTH_COMPONENT;if(n===Ni)return i.DEPTH_STENCIL;if(n===Wr)return i.RED;if(n===rc)return i.RED_INTEGER;if(n===Ss)return i.RG;if(n===oc)return i.RG_INTEGER;if(n===ac)return i.RGBA_INTEGER;if(n===Bo||n===zo||n===Vo||n===Go)if(o===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lc||n===cc||n===hc||n===uc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===lc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===cc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===uc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dc||n===fc||n===pc||n===mc||n===gc||n===Ho||n===vc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===dc||n===fc)return o===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===pc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===mc)return r.COMPRESSED_R11_EAC;if(n===gc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ho)return r.COMPRESSED_RG11_EAC;if(n===vc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===yc||n===xc||n===_c||n===bc||n===Sc||n===Mc||n===wc||n===Tc||n===Ac||n===Ec||n===Rc||n===Cc||n===Pc||n===Ic)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===yc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_c)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Mc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Tc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ac)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ec)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Rc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Cc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ic)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Lc||n===Dc||n===Nc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Lc)return o===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Dc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Uc||n===Fc||n===Wo||n===kc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Uc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===er?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Sb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mb=`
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

}`,pd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Po(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new it({vertexShader:Sb,fragmentShader:Mb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ye(new ns(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},md=class extends Ci{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,v=null,x=typeof XRWebGLBinding<"u",m=new pd,p={},g=t.getContextAttributes(),b=null,S=null,w=[],_=[],y=new Le,M=null,L=null,C=new Tn;C.viewport=new Re;let D=new Tn;D.viewport=new Re;let F=[C,D],P=new ec,U=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ce=w[$];return ce===void 0&&(ce=new kr,w[$]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function($){let ce=w[$];return ce===void 0&&(ce=new kr,w[$]=ce),ce.getGripSpace()},this.getHand=function($){let ce=w[$];return ce===void 0&&(ce=new kr,w[$]=ce),ce.getHandSpace()};function V($){let ce=_.indexOf($.inputSource);if(ce===-1)return;let fe=w[ce];fe!==void 0&&(fe.update($.inputSource,$.frame,c||o),fe.dispatchEvent({type:$.type,data:$.inputSource}))}function B(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",Y);for(let $=0;$<w.length;$++){let ce=_[$];ce!==null&&(_[$]=null,w[$].disconnect(ce))}U=null,z=null,m.reset();for(let $ in p)delete p[$];if(e.setRenderTarget(b),d=null,f=null,u=null,s=null,S=null,de.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(y.width,y.height,!1),L!==null){let $=L.camera;$.fov=L.fov,$.zoom=L.zoom,$.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",B),s.addEventListener("inputsourceschange",Y),g.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,we=null,se=null;g.depth&&(se=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=g.stencil?Ni:Ri,we=g.stencil?er:Gn);let Be={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Be),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Xt(f.textureWidth,f.textureHeight,{format:zt,type:En,depthTexture:new zn(f.textureWidth,f.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let fe={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Xt(d.framebufferWidth,d.framebufferHeight,{format:zt,type:En,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),de.setContext(s),de.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y($){for(let ce=0;ce<$.removed.length;ce++){let fe=$.removed[ce],we=_.indexOf(fe);we>=0&&(_[we]=null,w[we].disconnect(fe))}for(let ce=0;ce<$.added.length;ce++){let fe=$.added[ce],we=_.indexOf(fe);if(we===-1){for(let Be=0;Be<w.length;Be++)if(Be>=_.length){_.push(fe),we=Be;break}else if(_[Be]===null){_[Be]=fe,we=Be;break}if(we===-1)break}let se=w[we];se&&se.connect(fe)}}function W($,ce){ce===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ce.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ce=$.near,fe=$.far;m.texture!==null&&(m.depthNear>0&&(ce=m.depthNear),m.depthFar>0&&(fe=m.depthFar)),P.near=D.near=C.near=ce,P.far=D.far=C.far=fe,(U!==P.near||z!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),U=P.near,z=P.far),P.layers.mask=$.layers.mask|6,C.layers.mask=P.layers.mask&-5,D.layers.mask=P.layers.mask&-3;let we=$.parent,se=P.cameras;W(P,we);for(let Be=0;Be<se.length;Be++)W(se[Be],we);P.projectionMatrix.copy(C.projectionMatrix),P.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&$.isPerspectiveCamera&&(L={camera:$,fov:$.fov,zoom:$.zoom}),J($,P,we)};function J($,ce,fe){fe===null?$.matrix.copy(ce.matrixWorld):($.matrix.copy(fe.matrixWorld),$.matrix.invert(),$.matrix.multiply(ce.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ce.projectionMatrix),$.projectionMatrixInverse.copy(ce.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Il*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function($){return p[$]};let le=null;function K($,ce){if(h=ce.getViewerPose(c||o),v=ce,h!==null){let fe=h.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let we=!1;fe.length!==P.cameras.length&&(P.cameras.length=0,we=!0);for(let Ve=0;Ve<fe.length;Ve++){let ot=fe[Ve],At=null;if(d!==null)At=d.getViewport(ot);else{let Kt=u.getViewSubImage(f,ot);At=Kt.viewport,Ve===0&&(e.setRenderTargetTextures(S,Kt.colorTexture,Kt.depthStencilTexture),e.setRenderTarget(S))}let je=F[Ve];je===void 0&&(je=new Tn,je.layers.enable(Ve),je.viewport=new Re,F[Ve]=je),je.matrix.fromArray(ot.transform.matrix),je.matrix.decompose(je.position,je.quaternion,je.scale),je.projectionMatrix.fromArray(ot.projectionMatrix),je.projectionMatrixInverse.copy(je.projectionMatrix).invert(),je.viewport.set(At.x,At.y,At.width,At.height),Ve===0&&(P.matrix.copy(je.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),we===!0&&P.cameras.push(je)}let se=s.enabledFeatures;if(se&&se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Ve=u.getDepthInformation(fe[0]);Ve&&Ve.isValid&&Ve.texture&&m.init(Ve,s.renderState)}if(se&&se.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let Ve=0;Ve<fe.length;Ve++){let ot=fe[Ve].camera;if(ot){let At=p[ot];At||(At=new Po,p[ot]=At);let je=u.getCameraImage(ot);At.sourceTexture=je}}}}for(let fe=0;fe<w.length;fe++){let we=_[fe],se=w[fe];we!==null&&se!==void 0&&se.update(we,ce,c||o)}le&&le($,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),v=null}let de=new vm;de.setAnimationLoop(K),this.setAnimationLoop=function($){le=$},this.dispose=function(){}}},wb=new Ee,Em=new Ue;Em.set(-1,0,0,0,1,0,0,0,1);function Tb(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,td(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,g,b,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),v(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,g,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===$t&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===$t&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let g=e.get(p),b=g.envMap,S=g.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(wb.makeRotationFromEuler(S)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Em),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,g,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*g,m.scale.value=b*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,g){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===$t&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=g.texture,m.transmissionSamplerSize.value.set(g.width,g.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let g=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(g.matrixWorld),m.nearDistance.value=g.shadow.camera.near,m.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ab(i,e,t,n){let s={},r={};function o(g,b){let S=b.program;n.uniformBlockBinding(g,S,s[g.id])}function a(g,b){let S=s[g.id];S===void 0&&(v(g),S=l(g),s[g.id]=S,g.addEventListener("dispose",m));let w=b.program;n.updateUBOMapping(g,w);let _=e.render.frame;r[g.id]!==_&&(c(g),r[g.id]=_)}function l(g){let b=i.createBuffer(),S=g.__size,w=g.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,S,w),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(g){let b=s[g.id],S=g.uniforms,w=g.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let _=0,y=S.length;_<y;_++){let M=S[_];if(Array.isArray(M))for(let L=0,C=M.length;L<C;L++)h(M[L],_,L,w);else h(M,_,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(g,b,S,w){if(f(g,b,S,w)===!0){let _=g.__offset,y=g.value;if(Array.isArray(y)){let M=0;for(let L=0;L<y.length;L++){let C=y[L],D=x(C,!0);u(C,g.__data,M),M+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,g.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,g.__data)}}function u(g,b,S){typeof g=="number"||typeof g=="boolean"?b[S]=g:g.isMatrix3?(b[S]=g.elements[0],b[S+1]=g.elements[1],b[S+2]=g.elements[2],b[S+3]=0,b[S+4]=g.elements[3],b[S+5]=g.elements[4],b[S+6]=g.elements[5],b[S+7]=0,b[S+8]=g.elements[6],b[S+9]=g.elements[7],b[S+10]=g.elements[8],b[S+11]=0):ArrayBuffer.isView(g)?b.set(g.subarray(0,b.length-S),S):g.toArray(b,S)}function f(g,b,S,w){let _=g.value,y=b+"_"+S;if(Array.isArray(_)){w[y]===void 0&&(w[y]=[]);let M=w[y],L=!1;for(let C=0;C<_.length;C++)d(_[C],M,C)===!0&&(L=!0);return L}return d(_,w,y)}function d(g,b,S){if(b[S]===void 0)return typeof g=="number"||typeof g=="boolean"?b[S]=g:ArrayBuffer.isView(g)?b[S]=g.slice():b[S]=g.clone(),!0;{let w=b[S];if(typeof g=="number"||typeof g=="boolean"){if(w!==g)return b[S]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(w.equals(g)===!1)return w.copy(g),!0}}return!1}function v(g){let b=g.uniforms,S=0,w=16;for(let y=0,M=b.length;y<M;y++){let L=Array.isArray(b[y])?b[y]:[b[y]];for(let C=0,D=L.length;C<D;C++){let F=L[C],P=Array.isArray(F.value)?F.value:[F.value],U=Array.isArray(b[y])||Array.isArray(F.value),z=S;for(let B=0,Y=P.length;B<Y;B++){let W=P[B],J=x(W,U),le=S%w,K=le%J.boundary,de=le+K;S+=K,de!==0&&w-de<J.storage&&(S+=w-de),B===0&&(z=S),S+=J.storage}let V=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new V((S-z)/Float32Array.BYTES_PER_ELEMENT),F.__offset=z}}let _=S%w;return _>0&&(S+=w-_),g.__size=S,g.__cache={},this}function x(g,b){let S={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(S.boundary=4,S.storage=4):g.isVector2?(S.boundary=8,S.storage=8):g.isVector3||g.isColor?(S.boundary=16,S.storage=12):g.isVector4?(S.boundary=16,S.storage=16):g.isMatrix3?(S.boundary=16,S.storage=48):g.isMatrix4?(S.boundary=16,S.storage=64):g.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(S.boundary=16,S.storage=g.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",g),b===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(g){let b=g.target;b.removeEventListener("dispose",m),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let g in s)i.deleteBuffer(s[g]);s={},r={}}return{bind:o,update:a,dispose:p}}var Eb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ui=null;function Rb(){return Ui===null&&(Ui=new es(Eb,16,16,Ss,ln),Ui.name="DFG_LUT",Ui.minFilter=Mt,Ui.magFilter=Mt,Ui.wrapS=An,Ui.wrapT=An,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}var qc=class{constructor(e={}){let{canvas:t=Gp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=En}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=o;let x=d,m=new Set([ac,oc,rc]),p=new Set([En,Gn,Hr,er,ic,sc]),g=new Uint32Array(4),b=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,_=null,y=[],M=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,D=!1,F=null,P=null,U=null,z=null;this._outputColorSpace=qt;let V=0,B=0,Y=null,W=-1,J=null,le=new Re,K=new Re,de=null,$=new Fe(0),ce=0,fe=t.width,we=t.height,se=1,Be=null,gt=null,Ve=new Re(0,0,fe,we),ot=new Re(0,0,fe,we),At=!1,je=new Ks,Kt=new Ul,wt=!1,Mn=!1,vt=new Ee,Dn=new T,Gt=new Re,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},St=!1;function ft(){return Y===null?se:1}let O=n;function tn(R,k){return t.getContext(R,k)}let xt,Lt,me,Jt,He,$e,I,E,G,re,ne,ue,ge,j,te,pe,Ae,N,Z,oe,he,xe,_e;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ke,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",be,!1),O===null){let k="webgl2";if(O=tn(k,R),O===null)throw tn(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}We()}catch(R){throw t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",be,!1),qe("WebGLRenderer: "+R.message),R}function We(){xt=new Bx(O),xt.init(),he=new bb(O,xt),Lt=new Rx(O,xt,e,he),me=new xb(O,xt),Lt.reversedDepthBuffer&&f&&me.buffers.depth.setReversed(!0),P=O.createFramebuffer(),U=O.createFramebuffer(),z=O.createFramebuffer(),Jt=new Gx(O),He=new rb,$e=new _b(O,xt,me,He,Lt,he,Jt),I=new Ox(C),E=new V1(O),xe=new Ax(O,E),G=new zx(O,E,Jt,xe),re=new Wx(O,G,E,xe,Jt),N=new Hx(O,Lt,$e),te=new Cx(He),ne=new sb(C,I,xt,Lt,xe,te),ue=new Tb(C,He),ge=new ab,j=new fb(xt),Ae=new Tx(C,I,me,re,v,l),pe=new yb(C,re,Lt),_e=new Ab(O,Jt,Lt,me),Z=new Ex(O,xt,Jt),oe=new Vx(O,xt,Jt),Jt.programs=ne.programs,C.capabilities=Lt,C.extensions=xt,C.properties=He,C.renderLists=ge,C.shadowMap=pe,C.state=me,C.info=Jt}x!==En&&(L=new Xx(x,t.width,t.height,a,s,r));let ae=new md(C,O);this.xr=ae,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let R=xt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=xt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(R){R===void 0||R===se||(se=R,this.setSize(fe,we,!1))},this.getSize=function(R){return R.set(fe,we)},this.setSize=function(R,k,X=!0){if(ae.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}fe=R,we=k,t.width=Math.floor(R*se),t.height=Math.floor(k*se),X===!0&&(t.style.width=R+"px",t.style.height=k+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,R,k)},this.getDrawingBufferSize=function(R){return R.set(fe*se,we*se).floor()},this.setDrawingBufferSize=function(R,k,X){fe=R,we=k,se=X,t.width=Math.floor(R*X),t.height=Math.floor(k*X),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,R,k)},this.setEffects=function(R){if(x===En){qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let k=0;k<R.length;k++)if(R[k].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(le)},this.getViewport=function(R){return R.copy(Ve)},this.setViewport=function(R,k,X,H){R.isVector4?Ve.set(R.x,R.y,R.z,R.w):Ve.set(R,k,X,H),me.viewport(le.copy(Ve).multiplyScalar(ft()).round())},this.getScissor=function(R){return R.copy(ot)},this.setScissor=function(R,k,X,H){R.isVector4?ot.set(R.x,R.y,R.z,R.w):ot.set(R,k,X,H),me.scissor(K.copy(ot).multiplyScalar(ft()).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(R){me.setScissorTest(At=R)},this.setOpaqueSort=function(R){Be=R},this.setTransparentSort=function(R){gt=R},this.getClearColor=function(R){return R.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(R=!0,k=!0,X=!0){let H=0;if(R){let q=!1;if(Y!==null){let ve=Y.texture.format;q=m.has(ve)}if(q){let ve=Y.texture.type,Ce=p.has(ve),ye=Ae.getClearColor(),Me=Ae.getClearAlpha(),ze=ye.r,Xe=ye.g,st=ye.b;Ce?(g[0]=ze,g[1]=Xe,g[2]=st,g[3]=Me,O.clearBufferuiv(O.COLOR,0,g)):(b[0]=ze,b[1]=Xe,b[2]=st,b[3]=Me,O.clearBufferiv(O.COLOR,0,b))}else H|=O.COLOR_BUFFER_BIT}k&&(H|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(H|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&O.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),F=R},this.dispose=function(){t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",be,!1),L!==null&&L.dispose(),Ae.dispose(),ge.dispose(),j.dispose(),$e.dispose(),He.dispose(),I.dispose(),re.dispose(),G.dispose(),xe.dispose(),_e.dispose(),ne.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",cf),ae.removeEventListener("sessionend",hf),Ns.stop()};function Ke(R){R.preventDefault(),ju("WebGLRenderer: Context Lost."),D=!0}function De(){ju("WebGLRenderer: Context Restored."),D=!1;let R=Jt.autoReset,k=pe.enabled,X=pe.autoUpdate,H=pe.needsUpdate,q=pe.type;We(),Jt.autoReset=R,pe.enabled=k,pe.autoUpdate=X,pe.needsUpdate=H,pe.type=q}function be(R){qe("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Je(R){let k=R.target;k.removeEventListener("dispose",Je),Ht(k)}function Ht(R){ui(R),He.remove(R)}function ui(R){let k=He.get(R).programs;k!==void 0&&(k.forEach(function(X){ne.releaseProgram(X)}),(R.isShaderMaterial||R.isNodeMaterial)&&ne.releaseShaderCache(R))}this.renderBufferDirect=function(R,k,X,H,q,ve){k===null&&(k=yt);let Ce=q.isMesh&&q.matrixWorld.determinantAffine()<0,ye=kg(R,k,X,H,q);me.setMaterial(H,Ce);let Me=X.index,ze=1;if(H.wireframe===!0){if(Me=G.getWireframeAttribute(X),Me===void 0)return;ze=2}let Xe=X.drawRange,st=X.attributes.position,Ie=Xe.start*ze,tt=(Xe.start+Xe.count)*ze;ve!==null&&(Ie=Math.max(Ie,ve.start*ze),tt=Math.min(tt,(ve.start+ve.count)*ze)),Me!==null?(Ie=Math.max(Ie,0),tt=Math.min(tt,Me.count)):st!=null&&(Ie=Math.max(Ie,0),tt=Math.min(tt,st.count));let kt=tt-Ie;if(kt<0||kt===1/0)return;xe.setup(q,H,ye,X,Me);let Et,Tt=Z;if(Me!==null&&(Et=E.get(Me),Tt=oe,Tt.setIndex(Et)),q.isMesh)H.wireframe===!0?(me.setLineWidth(H.wireframeLinewidth*ft()),Tt.setMode(O.LINES)):Tt.setMode(O.TRIANGLES);else if(q.isLine){let vn=H.linewidth;vn===void 0&&(vn=1),me.setLineWidth(vn*ft()),q.isLineSegments?Tt.setMode(O.LINES):q.isLineLoop?Tt.setMode(O.LINE_LOOP):Tt.setMode(O.LINE_STRIP)}else q.isPoints?Tt.setMode(O.POINTS):q.isSprite&&Tt.setMode(O.TRIANGLES);if(q.isBatchedMesh)if(xt.get("WEBGL_multi_draw"))Tt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let vn=q._multiDrawStarts,Pe=q._multiDrawCounts,wn=q._multiDrawCount,pt=Me?E.get(Me).bytesPerElement:1,Us=He.get(H).currentProgram.getUniforms();for(let yn=0;yn<wn;yn++)Us.setValue(O,"_gl_DrawID",yn),Tt.render(vn[yn]/pt,Pe[yn])}else if(q.isInstancedMesh)Tt.renderInstances(Ie,kt,q.count);else if(X.isInstancedBufferGeometry){let vn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Pe=Math.min(X.instanceCount,vn);Tt.renderInstances(Ie,kt,Pe)}else Tt.render(Ie,kt)};function lf(R,k,X,H){F!==null&&R.isNodeMaterial&&F.setObject(H,R),wt===!0&&te.setState(R,X,!1),R.transparent===!0&&R.side===Ot&&R.forceSinglePass===!1?(R.side=$t,R.needsUpdate=!0,co(R,k,H),R.side=Li,R.needsUpdate=!0,co(R,k,H),R.side=Ot):co(R,k,H)}this.compile=function(R,k,X=null){X===null&&(X=R),F!==null&&F.renderStart(R,k,X),_=j.get(X),_.init(k),M.push(_),X.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(_.pushLight(q),q.castShadow&&_.pushShadow(q))}),R!==X&&R.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(_.pushLight(q),q.castShadow&&_.pushShadow(q))}),_.setupLights(),F!==null&&F.updateLights(_.state.lightsArray),Mn=this.localClippingEnabled,wt=te.init(this.clippingPlanes,Mn),wt===!0&&te.setGlobalState(this.clippingPlanes,k),F!==null&&pe.render(_.state.shadowsArray,X,k);let H=new Set;return R.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let ve=q.material;if(ve)if(Array.isArray(ve))for(let Ce=0;Ce<ve.length;Ce++){let ye=ve[Ce];lf(ye,X,k,q),H.add(ye)}else lf(ve,X,k,q),H.add(ve)}),_=M.pop(),F!==null&&F.renderEnd(),H},this.compileAsync=function(R,k,X=null){let H=this.compile(R,k,X);return new Promise(q=>{function ve(){if(H.forEach(function(Ce){let Me=He.get(Ce).currentProgram;(Me===void 0||Me.isReady())&&H.delete(Ce)}),H.size===0){q(R);return}setTimeout(ve,10)}xt.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Wh=null;function Ug(R){Wh&&Wh(R)}function cf(){Ns.stop()}function hf(){Ns.start()}let Ns=new vm;Ns.setAnimationLoop(Ug),typeof self<"u"&&Ns.setContext(self),this.setAnimationLoop=function(R){Wh=R,ae.setAnimationLoop(R),R===null?Ns.stop():Ns.start()},ae.addEventListener("sessionstart",cf),ae.addEventListener("sessionend",hf),this.render=function(R,k){if(k!==void 0&&k.isCamera!==!0){qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;F!==null&&F.renderStart(R,k);let X=ae.enabled===!0&&ae.isPresenting===!0,H=L!==null&&(Y===null||X)&&L.begin(C,Y);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(k),k=ae.getCamera()),R.isScene===!0&&R.onBeforeRender(C,R,k,Y),_=j.get(R,M.length),_.init(k),_.state.textureUnits=$e.getTextureUnits(),M.push(_),vt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Kt.setFromArrayCamera(k):je.setFromProjectionMatrix(vt,jn,k.reversedDepth),Mn=this.localClippingEnabled,wt=te.init(this.clippingPlanes,Mn),w=ge.get(R,y.length),w.init(),y.push(w),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Ce=C.xr.getDepthSensingMesh();Ce!==null&&qh(Ce,k,-1/0,C.sortObjects)}qh(R,k,0,C.sortObjects),w.finish(),F!==null&&F.updateLights(_.state.lightsArray),C.sortObjects===!0&&w.sort(Be,gt),St=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,St&&Ae.addToRenderList(w,R),this.info.autoReset===!0&&this.info.reset(),wt===!0&&te.beginShadows();let q=_.state.shadowsArray;if(pe.render(q,R,k),wt===!0&&te.endShadows(),(H&&L.hasRenderPass())===!1){let Ce=w.opaque,ye=w.transmissive;if(_.setupLights(),k.isArrayCamera){let Me=k.cameras;if(ye.length>0)for(let ze=0,Xe=Me.length;ze<Xe;ze++){let st=Me[ze];df(Ce,ye,R,st)}St&&Ae.render(R);for(let ze=0,Xe=Me.length;ze<Xe;ze++){let st=Me[ze];uf(w,R,st,st.viewport)}}else ye.length>0&&df(Ce,ye,R,k),St&&Ae.render(R),uf(w,R,k)}Y!==null&&B===0&&($e.updateMultisampleRenderTarget(Y),$e.updateRenderTargetMipmap(Y)),H&&L.end(C),R.isScene===!0&&R.onAfterRender(C,R,k),xe.resetDefaultState(),W=-1,J=null,M.pop(),M.length>0?(_=M[M.length-1],$e.setTextureUnits(_.state.textureUnits),wt===!0&&te.setGlobalState(C.clippingPlanes,_.state.camera)):_=null,y.pop(),y.length>0?w=y[y.length-1]:w=null,F!==null&&F.renderEnd()};function qh(R,k,X,H){if(R.visible===!1)return;if(R.layers.test(k.layers)){if(R.isGroup)X=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(k);else if(R.isLight)_.pushLight(R),R.castShadow&&_.pushShadow(R);else if(R.isSprite){let Ce=k.isArrayCamera?Kt:je;if(!R.frustumCulled||R.intersectsFrustum(Ce)){H&&Gt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(vt);let ye=re.update(R),Me=R.material;Me.visible&&w.push(R,ye,Me,X,Gt.z,null,k)}}else if(R.isMesh||R.isLine||R.isPoints){let Ce=k.isArrayCamera?Kt:je;if(!R.frustumCulled||R.intersectsFrustum(Ce)){let ye=re.update(R),Me=R.material;if(H&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Gt.copy(R.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),Gt.copy(ye.boundingSphere.center)),Gt.applyMatrix4(R.matrixWorld).applyMatrix4(vt)),Array.isArray(Me)){let ze=ye.groups;for(let Xe=0,st=ze.length;Xe<st;Xe++){let Ie=ze[Xe],tt=Me[Ie.materialIndex];tt&&tt.visible&&w.push(R,ye,tt,X,Gt.z,Ie,k)}}else Me.visible&&w.push(R,ye,Me,X,Gt.z,null,k)}}}let ve=R.children;for(let Ce=0,ye=ve.length;Ce<ye;Ce++)qh(ve[Ce],k,X,H)}function uf(R,k,X,H){let{opaque:q,transmissive:ve,transparent:Ce}=R;_.setupLightsView(X),wt===!0&&te.setGlobalState(C.clippingPlanes,X),H&&me.viewport(le.copy(H)),q.length>0&&Na(q,k,X),ve.length>0&&Na(ve,k,X),Ce.length>0&&Na(Ce,k,X),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function df(R,k,X,H){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[H.id]===void 0){let Ie=xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[H.id]=new Xt(1,1,{generateMipmaps:!0,type:Ie?ln:En,minFilter:si,samples:Math.max(4,Lt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rt.workingColorSpace})}let ve=_.state.transmissionRenderTarget[H.id],Ce=H.viewport||le;ve.setSize(Ce.z*C.transmissionResolutionScale,Ce.w*C.transmissionResolutionScale);let ye=C.getRenderTarget(),Me=C.getActiveCubeFace(),ze=C.getActiveMipmapLevel();C.setRenderTarget(ve),C.getClearColor($),ce=C.getClearAlpha(),ce<1&&C.setClearColor(16777215,.5),C.clear(),St&&Ae.render(X);let Xe=C.toneMapping;C.toneMapping=ii;let st=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),_.setupLightsView(H),wt===!0&&te.setGlobalState(C.clippingPlanes,H),Na(R,X,H),$e.updateMultisampleRenderTarget(ve),$e.updateRenderTargetMipmap(ve),xt.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let tt=0,kt=k.length;tt<kt;tt++){let Et=k[tt],{object:Tt,geometry:vn,material:Pe,group:wn}=Et;if(Pe.side===Ot&&Tt.layers.test(H.layers)){let pt=Pe.side;Pe.side=$t,Pe.needsUpdate=!0,ff(Tt,X,H,vn,Pe,wn),Pe.side=pt,Pe.needsUpdate=!0,Ie=!0}}Ie===!0&&($e.updateMultisampleRenderTarget(ve),$e.updateRenderTargetMipmap(ve))}C.setRenderTarget(ye,Me,ze),C.setClearColor($,ce),st!==void 0&&(H.viewport=st),C.toneMapping=Xe}function Na(R,k,X){let H=k.isScene===!0?k.overrideMaterial:null;for(let q=0,ve=R.length;q<ve;q++){let Ce=R[q],{object:ye,geometry:Me,group:ze}=Ce,Xe=Ce.material;Xe.allowOverride===!0&&H!==null&&(Xe=H),ye.layers.test(X.layers)&&ff(ye,k,X,Me,Xe,ze)}}function ff(R,k,X,H,q,ve){F!==null&&q.isNodeMaterial&&F.setObject(R,q),R.onBeforeRender(C,k,X,H,q,ve),R.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),q.onBeforeRender(C,k,X,H,R,ve),q.transparent===!0&&q.side===Ot&&q.forceSinglePass===!1?(q.side=$t,q.needsUpdate=!0,C.renderBufferDirect(X,k,H,q,R,ve),q.side=Li,q.needsUpdate=!0,C.renderBufferDirect(X,k,H,q,R,ve),q.side=Ot):C.renderBufferDirect(X,k,H,q,R,ve),R.onAfterRender(C,k,X,H,q,ve)}function pf(R){let k=0;for(let X of R)X.texture!==null&&k++;return k}function co(R,k,X){k.isScene!==!0&&(k=yt);let H=He.get(R),q=_.state.lights,ve=_.state.shadowsArray,Ce=q.state.version,ye=ne.getParameters(R,q.state,ve,k,X,_.state.lightProbeGridArray),Me=ne.getProgramCacheKey(ye),ze=H.programs;H.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?k.environment:null,H.fog=k.fog;let Xe=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;H.envMap=I.get(R.envMap||H.environment,Xe),H.envMapRotation=H.environment!==null&&R.envMap===null?k.environmentRotation:R.envMapRotation,ze===void 0&&(R.addEventListener("dispose",Je),ze=new Map,H.programs=ze,H.programVariants=new Map);let st=ze.get(Me);if(st!==void 0){if(H.currentProgram===st&&H.lightsStateVersion===Ce)return gf(R,ye),st}else ye.uniforms=ne.getUniforms(R),F!==null&&R.isNodeMaterial&&F.build(R,X,ye),R.onBeforeCompile(ye,C),st=ne.acquireProgram(ye,Me),ze.set(Me,st),H.uniforms=ye.uniforms;let Ie=H.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ie.clippingPlanes=te.uniform),gf(R,ye),H.needsLights=Bg(R),H.lightsStateVersion=Ce,H.needsLights&&(Ie.ambientLightColor.value=q.state.ambient,Ie.sunLights.value=q.state.sun,Ie.sunLightShadows.value=q.state.sunShadow,Ie.directionalLights.value=q.state.directional,Ie.directionalLightShadows.value=q.state.directionalShadow,Ie.spotLights.value=q.state.spot,Ie.spotLightShadows.value=q.state.spotShadow,Ie.rectAreaLights.value=q.state.rectArea,Ie.ltc_1.value=q.state.rectAreaLTC1,Ie.ltc_2.value=q.state.rectAreaLTC2,Ie.pointLights.value=q.state.point,Ie.pointLightShadows.value=q.state.pointShadow,Ie.hemisphereLights.value=q.state.hemi,Ie.sunShadowMatrix.value=q.state.sunShadowMatrix,Ie.sunShadowCascade.value=q.state.sunShadowCascade,Ie.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ie.spotLightMatrix.value=q.state.spotLightMatrix,Ie.spotLightMap.value=q.state.spotLightMap,Ie.pointShadowMatrix.value=q.state.pointShadowMatrix),H.numLightProbeGrids=pf(_.state.lightProbeGridArray),H.currentProgram=st,H.uniformsList=null,st}function Fg(R,k,X,H,q){let ve=He.get(R),Ce=ve.currentProgram.id+","+H+","+q,ye=ve.programVariants.get(Ce);return ye===void 0?(ye=co(R,k,X),ve.programVariants.set(Ce,ye)):(ve.currentProgram=ye,ve.uniformsList=null,ve.outputColorSpace=H,ve.toneMapping=q),ye}function mf(R){if(R.uniformsList===null){let k=R.currentProgram.getUniforms();R.uniformsList=qr.seqWithValue(k.seq,R.uniforms)}return R.uniformsList}function gf(R,k){let X=He.get(R);X.outputColorSpace=k.outputColorSpace,X.batching=k.batching,X.batchingColor=k.batchingColor,X.instancing=k.instancing,X.instancingColor=k.instancingColor,X.instancingMorph=k.instancingMorph,X.skinning=k.skinning,X.morphTargets=k.morphTargets,X.morphNormals=k.morphNormals,X.morphColors=k.morphColors,X.morphTargetsCount=k.morphTargetsCount,X.numClippingPlanes=k.numClippingPlanes,X.numIntersection=k.numClipIntersection,X.vertexAlphas=k.vertexAlphas,X.vertexTangents=k.vertexTangents,X.toneMapping=k.toneMapping}function kg(R,k,X,H,q){k.isScene!==!0&&(k=yt),$e.resetTextureUnits();let ve=k.fog,Ce=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?k.environment:null,ye=Y===null?C.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:rt.workingColorSpace,Me=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,ze=I.get(H.envMap||Ce,Me),Xe=H.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,st=!!X.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ie=!!X.morphAttributes.position,tt=!!X.morphAttributes.normal,kt=!!X.morphAttributes.color,Et=ii;H.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Et=C.toneMapping);let Tt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,vn=Tt!==void 0?Tt.length:0,Pe=He.get(H),wn=_.state.lights;if(wt===!0&&(Mn===!0||R!==J)){let Pt=R===J&&H.id===W;te.setState(H,R,Pt)}let pt=!1,Us=!1;H.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==wn.state.version||q.isBatchedMesh&&Pe.batching===!1||!q.isBatchedMesh&&Pe.batching===!0||q.isBatchedMesh&&Pe.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Pe.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Pe.instancing===!1||!q.isInstancedMesh&&Pe.instancing===!0||q.isSkinnedMesh&&Pe.skinning===!1||!q.isSkinnedMesh&&Pe.skinning===!0||q.isInstancedMesh&&Pe.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Pe.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Pe.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Pe.instancingMorph===!1&&q.morphTexture!==null||Pe.envMap!==ze||H.fog===!0&&Pe.fog!==ve||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==te.numPlanes||Pe.numIntersection!==te.numIntersection)||Pe.vertexAlphas!==Xe||Pe.vertexTangents!==st||Pe.morphTargets!==Ie||Pe.morphNormals!==tt||Pe.morphColors!==kt||Pe.morphTargetsCount!==vn||Pe.numLightProbeGrids!==pf(_.state.lightProbeGridArray)?pt=!0:(Pe.outputColorSpace!==ye||Pe.toneMapping!==Et)&&(Us=!0):(pt=!0,Pe.__version=H.version);let yn=Pe.currentProgram;(pt===!0||Us===!0)&&(yn=Us===!0?Fg(H,k,q,ye,Et):co(H,k,q),F&&H.isNodeMaterial&&F.onUpdateProgram(H,yn,Pe));let Ua=!1,hs=!1,Fs=!1,lt=yn.getUniforms(),nn=Pe.uniforms;if(me.useProgram(yn.program)&&(Ua=!0,hs=!0,Fs=!0),H.id!==W&&(W=H.id,hs=!0),Ua||J!==R){me.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),lt.setValue(O,"projectionMatrix",R.projectionMatrix),lt.setValue(O,"viewMatrix",R.matrixWorldInverse);let Zt=lt.map.cameraPosition;Zt!==void 0&&Zt.setValue(O,Dn.setFromMatrixPosition(R.matrixWorld)),Lt.logarithmicDepthBuffer&&lt.setValue(O,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&lt.setValue(O,"isOrthographic",R.isOrthographicCamera===!0),J!==R&&(J=R,hs=!0,Fs=!0)}if(Pe.needsLights&&(wn.state.sunShadowMap.length>0&&lt.setValue(O,"sunShadowMap",wn.state.sunShadowMap,$e),wn.state.directionalShadowMap.length>0&&lt.setValue(O,"directionalShadowMap",wn.state.directionalShadowMap,$e),wn.state.spotShadowMap.length>0&&lt.setValue(O,"spotShadowMap",wn.state.spotShadowMap,$e),wn.state.pointShadowMap.length>0&&lt.setValue(O,"pointShadowMap",wn.state.pointShadowMap,$e)),q.isSkinnedMesh){lt.setOptional(O,q,"bindMatrix"),lt.setOptional(O,q,"bindMatrixInverse");let Pt=q.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),lt.setValue(O,"boneTexture",Pt.boneTexture,$e))}q.isBatchedMesh&&(lt.setOptional(O,q,"batchingTexture"),lt.setValue(O,"batchingTexture",q._matricesTexture,$e),lt.setOptional(O,q,"batchingIdTexture"),lt.setValue(O,"batchingIdTexture",q._indirectTexture,$e),lt.setOptional(O,q,"batchingColorTexture"),q._colorsTexture!==null&&lt.setValue(O,"batchingColorTexture",q._colorsTexture,$e));let di=X.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0)&&N.update(q,X,yn),(hs||Pe.receiveShadow!==q.receiveShadow)&&(Pe.receiveShadow=q.receiveShadow,lt.setValue(O,"receiveShadow",q.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&k.environment!==null&&(nn.envMapIntensity.value=k.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=Rb()),hs){if(lt.setValue(O,"toneMappingExposure",C.toneMappingExposure),Pe.needsLights&&Og(nn,Fs),ve&&H.fog===!0&&ue.refreshFogUniforms(nn,ve),ue.refreshMaterialUniforms(nn,H,se,we,_.state.transmissionRenderTarget[R.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){let Pt=S,Zt=0;for(let wi of _.state.lightProbeGridArray)wi.texture!==null&&(Pt.textures[Zt]=wi.texture,Pt.min[Zt]=wi.boundingBox.min,Pt.max[Zt]=wi.boundingBox.max,Pt.resolution[Zt]=wi.resolution,Pt.intensity[Zt]=wi.intensity,Zt++);for(let wi in Pt)Pt[wi].length=Zt;nn.probesSH.value=Pt.textures,nn.probesMin.value=Pt.min,nn.probesMax.value=Pt.max,nn.probesResolution.value=Pt.resolution,nn.probesIntensity.value=Pt.intensity}qr.upload(O,mf(Pe),nn,$e)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(qr.upload(O,mf(Pe),nn,$e),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&lt.setValue(O,"center",q.center),lt.setValue(O,"modelViewMatrix",q.modelViewMatrix),lt.setValue(O,"normalMatrix",q.normalMatrix),lt.setValue(O,"modelMatrix",q.matrixWorld),H.uniformsGroups!==void 0){let Pt=H.uniformsGroups;for(let Zt=0,wi=Pt.length;Zt<wi;Zt++){let yf=Pt[Zt];_e.update(yf,yn),_e.bind(yf,yn)}}return yn}function Og(R,k){R.ambientLightColor.needsUpdate=k,R.sunLights.needsUpdate=k,R.sunLightShadows.needsUpdate=k,R.directionalLights.needsUpdate=k,R.directionalLightShadows.needsUpdate=k,R.pointLights.needsUpdate=k,R.pointLightShadows.needsUpdate=k,R.spotLights.needsUpdate=k,R.spotLightShadows.needsUpdate=k,R.rectAreaLights.needsUpdate=k,R.hemisphereLights.needsUpdate=k}function Bg(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(R,k,X){let H=He.get(R);H.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),He.get(R.texture).__webglTexture=k,He.get(R.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:X,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,k){let X=He.get(R);X.__webglFramebuffer=k,X.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(R,k=0,X=0){Y=R,V=k,B=X;let H=null,q=!1,ve=!1;if(R){let ye=He.get(R);if(ye.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(O.FRAMEBUFFER,ye.__webglFramebuffer),le.copy(R.viewport),K.copy(R.scissor),de=R.scissorTest,me.viewport(le),me.scissor(K),me.setScissorTest(de),W=-1;return}else if(ye.__webglFramebuffer===void 0)$e.setupRenderTarget(R);else if(ye.__hasExternalTextures)$e.rebindTextures(R,He.get(R.texture).__webglTexture,He.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Xe=R.depthTexture;if(ye.__boundDepthTexture!==Xe){if(Xe!==null&&He.has(Xe)&&(R.width!==Xe.image.width||R.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(R)}}let Me=R.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(ve=!0);let ze=He.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ze[k])?H=ze[k][X]:H=ze[k],q=!0):R.samples>0&&$e.useMultisampledRTT(R)===!1?H=He.get(R).__webglMultisampledFramebuffer:Array.isArray(ze)?H=ze[X]:H=ze,le.copy(R.viewport),K.copy(R.scissor),de=R.scissorTest}else le.copy(Ve).multiplyScalar(se).round(),K.copy(ot).multiplyScalar(se).round(),de=At;if(X!==0&&(H=P),me.bindFramebuffer(O.FRAMEBUFFER,H)&&me.drawBuffers(R,H),me.viewport(le),me.scissor(K),me.setScissorTest(de),q){let ye=He.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+k,ye.__webglTexture,X)}else if(ve){let ye=k;for(let Me=0;Me<R.textures.length;Me++){let ze=He.get(R.textures[Me]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Me,ze.__webglTexture,X,ye)}}else if(R!==null&&X!==0){let ye=He.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ye.__webglTexture,X)}W=-1};function vf(R){let k=He.get(R);return(k.__readFormat!==R.format||k.__readType!==R.type)&&(k.__readFormat=R.format,k.__readType=R.type,k.__formatReadable=Lt.textureFormatReadable(R.format),k.__typeReadable=Lt.textureTypeReadable(R.type)),k}this.readRenderTargetPixels=function(R,k,X,H,q,ve,Ce,ye=0){if(!(R&&R.isWebGLRenderTarget)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=He.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ce!==void 0&&(Me=Me[Ce]),Array.isArray(Me)&&(Me=Me[0]),Me){let ze=me.getBoundFramebuffer(O.READ_FRAMEBUFFER);me.bindFramebuffer(O.READ_FRAMEBUFFER,Me);try{let Xe=R.textures[ye],st=Xe.format,Ie=Xe.type;R.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ye);let tt=vf(Xe);if(tt.__formatReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(tt.__typeReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=R.width-H&&X>=0&&X<=R.height-q&&O.readPixels(k,X,H,q,he.convert(st),he.convert(Ie),ve)}finally{me.bindFramebuffer(O.READ_FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(R,k,X,H,q,ve,Ce,ye=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=He.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ce!==void 0&&(Me=Me[Ce]),Array.isArray(Me)&&(Me=Me[0]),Me)if(k>=0&&k<=R.width-H&&X>=0&&X<=R.height-q){let ze=me.getBoundFramebuffer(O.READ_FRAMEBUFFER);me.bindFramebuffer(O.READ_FRAMEBUFFER,Me);let Xe=R.textures[ye],st=Xe.format,Ie=Xe.type;R.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ye);let tt=vf(Xe);if(tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let kt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,kt),O.bufferData(O.PIXEL_PACK_BUFFER,ve.byteLength,O.STREAM_READ),O.readPixels(k,X,H,q,he.convert(st),he.convert(Ie),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),me.bindFramebuffer(O.READ_FRAMEBUFFER,ze);let Et=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Wp(O,Et,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,kt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ve),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(kt),O.deleteSync(Et),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,k=null,X=0){let H=Math.pow(2,-X),q=Math.floor(R.image.width*H),ve=Math.floor(R.image.height*H),Ce=k!==null?k.x:0,ye=k!==null?k.y:0;$e.setTexture2D(R,0),me.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,X,0,0,Ce,ye,q,ve),me.unbindTexture()},this.copyTextureToTexture=function(R,k,X=null,H=null,q=0,ve=0){let Ce,ye,Me,ze,Xe,st,Ie,tt,kt,Et=R.isCompressedTexture?R.mipmaps[ve]:R.image;if(X!==null)Ce=X.max.x-X.min.x,ye=X.max.y-X.min.y,Me=X.isBox3?X.max.z-X.min.z:1,ze=X.min.x,Xe=X.min.y,st=X.isBox3?X.min.z:0;else{let lt=Math.pow(2,-q);Ce=Math.floor(R.width*lt),ye=Math.floor(R.height*lt),R.isDataArrayTexture?Me=Et.depth:R.isData3DTexture?Me=Math.floor(Et.depth*lt):Me=1,ze=0,Xe=0,st=0}H!==null?(Ie=H.x,tt=H.y,kt=H.z):(Ie=0,tt=0,kt=0);let Tt=he.convert(k.format),vn=he.convert(k.type),Pe;k.isData3DTexture?($e.setTexture3D(k,0),Pe=O.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?($e.setTexture2DArray(k,0),Pe=O.TEXTURE_2D_ARRAY):($e.setTexture2D(k,0),Pe=O.TEXTURE_2D),me.activeTexture(O.TEXTURE0),me.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,k.flipY),me.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),me.pixelStorei(O.UNPACK_ALIGNMENT,k.unpackAlignment);let wn=me.getParameter(O.UNPACK_ROW_LENGTH),pt=me.getParameter(O.UNPACK_IMAGE_HEIGHT),Us=me.getParameter(O.UNPACK_SKIP_PIXELS),yn=me.getParameter(O.UNPACK_SKIP_ROWS),Ua=me.getParameter(O.UNPACK_SKIP_IMAGES);me.pixelStorei(O.UNPACK_ROW_LENGTH,Et.width),me.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Et.height),me.pixelStorei(O.UNPACK_SKIP_PIXELS,ze),me.pixelStorei(O.UNPACK_SKIP_ROWS,Xe),me.pixelStorei(O.UNPACK_SKIP_IMAGES,st);let hs=R.isDataArrayTexture||R.isData3DTexture,Fs=k.isDataArrayTexture||k.isData3DTexture;if(R.isDepthTexture){let lt=He.get(R),nn=He.get(k),di=He.get(lt.__renderTarget),Pt=He.get(nn.__renderTarget);me.bindFramebuffer(O.READ_FRAMEBUFFER,di.__webglFramebuffer),me.bindFramebuffer(O.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Zt=0;Zt<Me;Zt++)hs&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,He.get(R).__webglTexture,q,st+Zt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,He.get(k).__webglTexture,ve,kt+Zt)),O.blitFramebuffer(ze,Xe,ze+Ce,Xe+ye,Ie,tt,Ie+Ce,tt+ye,O.DEPTH_BUFFER_BIT,O.NEAREST);me.bindFramebuffer(O.READ_FRAMEBUFFER,null),me.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(q!==0||R.isRenderTargetTexture||He.has(R)){let lt=He.get(R),nn=He.get(k);me.bindFramebuffer(O.READ_FRAMEBUFFER,U),me.bindFramebuffer(O.DRAW_FRAMEBUFFER,z);for(let di=0;di<Me;di++)hs?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,lt.__webglTexture,q,st+di):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,lt.__webglTexture,q),Fs?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,nn.__webglTexture,ve,kt+di):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,nn.__webglTexture,ve),q!==0?O.blitFramebuffer(ze,Xe,ze+Ce,Xe+ye,Ie,tt,Ie+Ce,tt+ye,O.COLOR_BUFFER_BIT,O.NEAREST):Fs?O.copyTexSubImage3D(Pe,ve,Ie,tt,kt+di,ze,Xe,Ce,ye):O.copyTexSubImage2D(Pe,ve,Ie,tt,ze,Xe,Ce,ye);me.bindFramebuffer(O.READ_FRAMEBUFFER,null),me.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Fs?R.isDataTexture||R.isData3DTexture?O.texSubImage3D(Pe,ve,Ie,tt,kt,Ce,ye,Me,Tt,vn,Et.data):k.isCompressedArrayTexture?O.compressedTexSubImage3D(Pe,ve,Ie,tt,kt,Et.width,Et.height,Me,Tt,Et.data):O.texSubImage3D(Pe,ve,Ie,tt,kt,Ce,ye,Me,Tt,vn,Et):R.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ve,Ie,tt,Ce,ye,Tt,vn,Et.data):R.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ve,Ie,tt,Et.width,Et.height,Tt,Et.data):O.texSubImage2D(O.TEXTURE_2D,ve,Ie,tt,Ce,ye,Tt,vn,Et);me.pixelStorei(O.UNPACK_ROW_LENGTH,wn),me.pixelStorei(O.UNPACK_IMAGE_HEIGHT,pt),me.pixelStorei(O.UNPACK_SKIP_PIXELS,Us),me.pixelStorei(O.UNPACK_SKIP_ROWS,yn),me.pixelStorei(O.UNPACK_SKIP_IMAGES,Ua),ve===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&O.generateMipmap(Pe),me.unbindTexture()},this.initRenderTarget=function(R){He.get(R).__webglFramebuffer===void 0&&$e.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?$e.setTextureCube(R,0):R.isData3DTexture?$e.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?$e.setTexture2DArray(R,0):$e.setTexture2D(R,0),me.unbindTexture()},this.resetState=function(){V=0,B=0,Y=null,me.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}};var Ne=Math.PI/180,gd=2451545,Zo=9.80665,ie=(i,e,t)=>i<e?e:i>t?t:i,Qo=(i,e,t)=>i+(e-i)*t,ki=(i,e,t)=>{let n=ie((t-i)/(e-i),0,1);return n*n*(3-2*n)},Rn=(i,e)=>1-Math.exp(-i*e);var Cb=i=>i.getTime()/864e5+24405875e-1,rs=i=>(Cb(i)-gd)*86400,jo=i=>new Date((i/86400+gd-24405875e-1)*864e5);function Rm(i){let e=jo(i);return Number.isNaN(e.getTime())?"beyond the calendar":e.toISOString().slice(0,16).replace("T"," ")+" UTC"}var Pb={pressure:101.325,density:1.225,scaleHeight:8200,temperature:288,top:12e4,rayleigh:[56e-7,14e-6,305e-7],rayleighH:8e3,mie:[42e-7,42e-7,42e-7],mieAbsorb:[45e-8,45e-8,45e-8],mieH:1200,mieG:[.8,.8,.8],ozone:[65e-8,1881e-9,85e-9],albedo:.3},Ib={pressure:.61,density:.02,scaleHeight:11100,temperature:210,top:11e4,rayleigh:[12e-8,28e-8,65e-8],rayleighH:11100,mie:[23e-6,176e-7,116e-7],mieAbsorb:[5e-7,28e-7,74e-7],mieH:11e3,mieG:[.62,.68,.79],albedo:.22},Lb={pressure:9200,density:65,scaleHeight:15900,temperature:737,top:16e4,rayleigh:[4e-6,6e-6,5e-6],rayleighH:15900,mie:[3e-5,22e-6,9e-6],mieAbsorb:[2e-7,2e-6,9e-6],mieH:14e3,mieG:[.7,.7,.7],albedo:.5},Db={pressure:147,density:5.4,scaleHeight:21e3,temperature:94,top:4e5,rayleigh:[12e-7,22e-7,34e-7],rayleighH:21e3,mie:[16e-6,105e-7,42e-7],mieAbsorb:[3e-7,24e-7,6e-6],mieH:45e3,mieG:[.55,.55,.55],albedo:.2},Nb={pressure:.001,density:1e-5,scaleHeight:5e4,temperature:44,top:22e4,rayleigh:[12e-8,26e-8,55e-8],rayleighH:45e3,mie:[2e-7,2e-7,22e-8],mieAbsorb:[0,0,0],mieH:4e4,mieG:[.6,.6,.6],albedo:.5},Yc=(i,e,t)=>({pressure:100,density:i,scaleHeight:e,temperature:130,top:e*13,rayleigh:[35e-8*t[0],8e-7*t[1],17e-7*t[2]],rayleighH:e,mie:[7e-7,7e-7,7e-7],mieAbsorb:[0,0,0],mieH:e*.6,mieG:[.6,.6,.6],albedo:.5}),ee=[{id:"sun",name:"Sun",parent:null,kind:"star",gm:132712440018e9,radius:6957e5,spin:[286.13,63.87,84.176,14.1844],color:16773597,albedo:1,blurb:"Our star. Its surface is about 5,500 \xB0C and it holds 99.8% of the mass of the Solar System."},{id:"mercury",name:"Mercury",parent:"sun",kind:"rock",gm:22032e9,radius:2439400,spin:[281.0103,61.4155,329.5988,6.1385108],map:"mercury",height:"mercury",color:9406592,albedo:.14,rough:.55,craters:1,blurb:"The smallest planet and the closest to the Sun. Days reach 430 \xB0C and nights fall to -180 \xB0C."},{id:"venus",name:"Venus",parent:"sun",kind:"rock",gm:324859e9,radius:6051e3,spin:[272.76,67.16,160.2,-1.4813688],air:Lb,deck:{height:62e3,map:"venus_clouds",color:15785134},map:"venus",tint:[.5,1.85,2.6],height:"venus",color:15258530,albedo:.69,rough:.35,craters:.05,blurb:"Hidden under thick acid clouds. The air at the ground presses 92 times harder than on Earth."},{id:"earth",name:"Earth",parent:"sun",kind:"rock",gm:3986004418e5,radius:6371e3,spin:[0,90,190.147,360.9856235],air:Pb,map:"earth",height:"earth",color:8363460,albedo:.37,rough:.45,craters:0,blurb:"Home. The only world known to carry oceans, breathable air and life."},{id:"moon",name:"Moon",parent:"earth",kind:"rock",gm:49048695e5,radius:1737400,spin:[269.9949,66.5392,38.3213,13.17635815],orbit:3844e5,map:"moon",height:"moon",color:10657688,albedo:.12,rough:.5,craters:1,patches:["p_taurus","p_apollo17","p_tranquility","p_hadley","p_tycho","p_copernicus"],blurb:"Earth\u2019s only natural moon. Twelve people have walked here, all between 1969 and 1972."},{id:"mars",name:"Mars",parent:"sun",kind:"rock",gm:4282837e7,radius:3396190,spin:[317.68143,52.8865,176.63,350.89198226],air:Ib,map:"mars",height:"mars",color:12614222,albedo:.17,rough:.45,craters:.45,patches:["p_olympus","p_valles","p_gale_wide","p_gale","p_jezero_wide","p_jezero"],blurb:"A cold desert with the tallest volcano and one of the longest canyons in the Solar System."},{id:"phobos",name:"Phobos",parent:"mars",kind:"rock",gm:708700,radius:11100,spin:[317.68,52.9,35.06,1128.844585],orbit:9376e3,map:"phobos",height:"phobos",color:7168602,albedo:.07,rough:.5,craters:1,blurb:"A 22 km lump that circles Mars three times a day and is slowly spiralling in."},{id:"deimos",name:"Deimos",parent:"mars",kind:"rock",gm:96200,radius:6200,spin:[316.65,53.52,79.41,285.161897],orbit:23463e3,color:8089702,albedo:.07,rough:.7,craters:.5,blurb:"The smaller moon of Mars. You could jump off it and never come back down."},{id:"vesta",name:"Vesta",parent:"sun",kind:"rock",gm:17288e6,radius:262700,spin:[309.031,42.235,285.39,1617.3329428],map:"vesta",height:"vesta",color:10327178,albedo:.42,rough:.5,craters:1,blurb:"The brightest asteroid. A giant impact tore a hole at its south pole deeper than Everest is high."},{id:"ceres",name:"Ceres",parent:"sun",kind:"rock",gm:626325e5,radius:47e4,spin:[291.418,66.764,170.65,952.1532],map:"ceres",height:"ceres",color:7302764,albedo:.09,rough:.5,craters:1,blurb:"The largest object in the asteroid belt, with bright salt deposits in Occator crater."},{id:"jupiter",name:"Jupiter",parent:"sun",kind:"gas",gm:126686534e9,radius:71492e3,squash:.93513,spin:[268.056595,64.495303,284.95,870.536],air:Yc(.16,27e3,[1,1,1]),map:"jupiter",color:13219226,albedo:.52,blurb:"The largest planet. The Great Red Spot is a storm wider than Earth."},{id:"io",name:"Io",parent:"jupiter",kind:"rock",gm:5959916e6,radius:1821600,spin:[268.05,64.5,200.39,203.4889538],orbit:4218e5,map:"io",color:14206058,albedo:.63,rough:.35,craters:0,blurb:"The most volcanic world known, squeezed and heated by Jupiter\u2019s gravity."},{id:"europa",name:"Europa",parent:"jupiter",kind:"rock",gm:3202739e6,radius:1560800,spin:[268.08,64.51,36.022,101.3747235],orbit:6711e5,map:"europa",color:13878443,albedo:.67,rough:.22,craters:.04,blurb:"A cracked shell of ice over a salt-water ocean that may be 100 km deep."},{id:"ganymede",name:"Ganymede",parent:"jupiter",kind:"rock",gm:9887834e6,radius:2631200,spin:[268.2,64.57,44.064,50.3176081],orbit:10704e5,map:"ganymede",color:9406070,albedo:.43,rough:.35,craters:.6,blurb:"The largest moon in the Solar System, bigger than Mercury."},{id:"callisto",name:"Callisto",parent:"jupiter",kind:"rock",gm:7179289e6,radius:2410300,spin:[268.72,64.83,259.51,21.5710715],orbit:18827e5,map:"callisto",color:6971221,albedo:.17,rough:.4,craters:1,blurb:"The most heavily cratered object known. Its surface is four billion years old."},{id:"saturn",name:"Saturn",parent:"sun",kind:"gas",gm:37931187e9,radius:60268e3,squash:.90204,spin:[40.589,83.537,38.9,810.7939024],air:Yc(.19,59500,[1,.9,.7]),map:"saturn",color:14469536,albedo:.47,blurb:"The ringed planet. The main rings span 280,000 km but are often only about 10 m thick."},{id:"enceladus",name:"Enceladus",parent:"saturn",kind:"rock",gm:72027e5,radius:252100,spin:[40.66,83.52,6.32,262.7318996],orbit:238042e3,map:"enceladus",color:15660022,albedo:1,rough:.35,craters:.35,blurb:"A bright ice moon that sprays its hidden ocean into space from its south pole."},{id:"tethys",name:"Tethys",parent:"saturn",kind:"rock",gm:41207e6,radius:531100,spin:[40.66,83.52,8.95,190.6979085],orbit:29467e4,map:"tethys",color:14079700,albedo:.8,rough:.45,craters:1,blurb:"Nearly pure water ice, with a canyon that runs three quarters of the way around it."},{id:"dione",name:"Dione",parent:"saturn",kind:"rock",gm:73113e6,radius:561400,spin:[40.66,83.52,357.6,131.5349316],orbit:37742e4,map:"dione",color:12895428,albedo:.7,rough:.45,craters:1,blurb:"An icy moon with bright cliffs hundreds of metres high."},{id:"rhea",name:"Rhea",parent:"saturn",kind:"rock",gm:15394e7,radius:763800,spin:[40.38,83.55,235.16,79.6900478],orbit:52707e4,map:"rhea",color:12171187,albedo:.7,rough:.45,craters:1,blurb:"Saturn\u2019s second largest moon, an old and battered ball of ice."},{id:"titan",name:"Titan",parent:"saturn",kind:"rock",gm:8978138e6,radius:2574700,spin:[39.4827,83.4279,186.5855,22.5769768],orbit:122187e4,air:Db,deck:{height:13e4,color:14260805},map:"titan",color:14262862,albedo:.22,rough:.3,craters:.03,blurb:"The only moon with thick air. Its lakes and rain are liquid methane."},{id:"iapetus",name:"Iapetus",parent:"saturn",kind:"rock",gm:1205e8,radius:734500,spin:[318.16,75.03,355.2,4.5379572],orbit:356084e4,map:"iapetus",color:9141356,albedo:.3,rough:.5,craters:1,blurb:"One half is as dark as coal and the other as bright as snow."},{id:"uranus",name:"Uranus",parent:"sun",kind:"gas",gm:5793939e9,radius:25559e3,squash:.97707,spin:[257.311,-15.175,203.81,-501.1600928],air:Yc(.42,27700,[.5,.95,1]),color:11918303,albedo:.51,blurb:"An ice giant that rolls around the Sun on its side."},{id:"miranda",name:"Miranda",parent:"uranus",kind:"rock",gm:44e8,radius:235800,spin:[257.43,-15.08,30.7,-254.6906892],orbit:1299e5,color:11118500,albedo:.32,rough:.95,craters:.8,blurb:"A patchwork moon. It has a cliff about 20 km high. No full map exists, so its ground here is generated."},{id:"titania",name:"Titania",parent:"uranus",kind:"rock",gm:228e9,radius:788900,spin:[257.43,-15.1,77.74,-41.3514316],orbit:4363e5,color:10261388,albedo:.35,rough:.5,craters:1,blurb:"The largest moon of Uranus. No full map exists, so its ground here is generated."},{id:"neptune",name:"Neptune",parent:"sun",kind:"gas",gm:6836529e9,radius:24764e3,squash:.98292,spin:[299.36,43.46,249.978,541.1397757],air:Yc(.45,19700,[.42,.85,1.1]),color:10274781,albedo:.44,blurb:"The most distant planet, with winds above 2,000 km/h. Its true colour is close to that of Uranus."},{id:"triton",name:"Triton",parent:"neptune",kind:"rock",gm:14276e8,radius:1353400,spin:[299.36,41.17,296.53,-61.2572637],orbit:354759e3,map:"triton",color:13156270,albedo:.76,rough:.25,craters:.08,blurb:"It orbits backwards, so it was probably captured. Nitrogen geysers erupt from its ice."},{id:"pluto",name:"Pluto",parent:"sun",kind:"rock",gm:871e9,radius:1188300,spin:[132.993,-6.163,302.695,56.3625225],air:Nb,map:"pluto",height:"pluto",color:13216651,albedo:.52,rough:.4,craters:.35,blurb:"A dwarf planet with a heart-shaped glacier of frozen nitrogen and mountains of water ice."},{id:"charon",name:"Charon",parent:"pluto",kind:"rock",gm:1058e8,radius:606e3,spin:[132.993,-6.163,122.695,56.3625225],orbit:19596e3,map:"charon",height:"charon",color:9276040,albedo:.3,rough:.45,craters:.6,blurb:"Half as wide as Pluto. The two always show each other the same face."}],ht=Object.fromEntries(ee.map((i,e)=>[i.id,e]));var Cm=[["Proxima Centauri",-1.5477184,-2.9902948,2.5875601,2990,.00157,.154,.122,15.52,"M5.5V","The nearest star to the Sun. A small red star that flares often, with at least one planet the size of the Earth."],["Alpha Centauri B",-1.6237793,-2.9399588,2.7547368,5260,.5,.863,.909,5.72,"K1V","It circles its bigger sister once in 80 years."],["Alpha Centauri A",-1.6240913,-2.9400954,2.7548814,5790,1.52,1.22,1.079,4.39,"G2V","Almost a twin of the Sun, and the third brightest star of our night sky."],["Barnard's Star",-.0568308,2.8114833,5.2581849,3200,.0034,.187,.144,13.22,"M4.0V","It crosses our sky faster than any other star: the width of the Moon in 180 years."],["Wolf 359",-7.499693,.0316714,-2.3388752,2810,8386e-7,.1222,.09,16.53,"M6.0V","One of the faintest stars known nearby. A thousand of them give less light than the Sun."],["Lalande 21185",-6.5165811,3.8209193,-3.4493195,3560,.02703,.4322,.39,10.44,"M2.0V",""],["Sirius A",-1.6326123,-5.5521955,-6.5085598,9940,25.4,1.711,2.063,1.41,"A1V","The brightest star of our night sky: 25 times the light of the Sun."],["Sirius B",-1.6328833,-5.552305,-6.508672,25200,.056,.0084,1.018,11.31,"DA2","A white dwarf: the mass of the Sun, packed into a ball smaller than the Earth."],["UV Ceti B",7.5763695,-3.8695578,-2.1301926,2810,.001582,.1678,.1,15.84,"M6.0V","Its flares can make it many times brighter within seconds."],["UV Ceti A",7.5764121,-3.8694981,-2.1302263,2935,.001511,.1503,.102,15.39,"M5.5V",""],["Ross 154",1.9149557,-.1503489,9.5143365,3320,.003993,.191,.17,13.06,"M3.5V",""],["Ross 248",7.3683906,6.8207529,-2.3219823,2935,.002626,.1982,.136,14.79,"M5.5V",""],["Epsilon Eridani",6.1847159,-4.871729,-6.909347,5080,.34,.735,.82,6.2,"K2V","A young star, less than a billion years old, inside wide belts of dust."],["Lacaille 9352",8.4507711,-4.9537857,4.3647218,3755,.03854,.4638,.486,9.76,"M0.5V",""],["Ross 128",-10.9905708,-.0923011,-.6014063,3210,.003472,.1905,.168,13.49,"M4.0V",""],["EZ Aquarii B",10.0458045,-1.2063467,4.5865055,3060,7807e-7,.09942,.11,15.61,"M5.0V",""],["EZ Aquarii A",10.0458189,-1.206343,4.5865172,3060,7388e-7,.09671,.11,15.67,"M5.0V",""],["61 Cygni A",6.4752774,8.9740267,2.7543716,4440,.1511,.6569,.7,7.49,"K5.0V","The first star whose distance was ever measured, by Friedrich Bessel in 1838."],["61 Cygni B",6.4765783,8.972951,2.7548173,4050,.09711,.633,.63,8.31,"K7.0V",""],["Procyon A",-4.7927965,-3.1634044,-9.9208036,6530,6.93,2.048,1.499,2.65,"F5IV","A star close to the end of its calm life. It has begun to swell."],["Procyon B",-4.7927331,-3.1632088,-9.9209218,7740,49e-5,.0123,.602,12.97,"DQ6.5","A white dwarf: the bare core that is left of a star like the Sun."],["Struve 2398 A",1.0780895,11.366702,1.2939449,3430,.01778,.3776,.334,11.17,"M3.0V",""],["Struve 2398 B",1.0782796,11.3666111,1.2945849,3320,.01106,.3179,.248,11.96,"M3.5V",""],["Groombridge 34 A",8.3279742,7.1420977,-3.8260647,3610,.02776,.426,.38,10.32,"M1.5V",""],["Groombridge 34 B",8.3290036,7.1438839,-3.8271384,3320,.003203,.1711,.15,13.3,"M3.5V",""],["DX Cancri",-6.3413907,1.5351793,-9.6873825,2745,6792e-7,.1152,.09,17.01,"M6.5V",""],["Epsilon Indi",5.6765256,-7.8491836,6.8551487,4440,.2641,.8686,.754,6.89,"K5V",""],["Tau Ceti",10.2932282,-4.9994304,-3.3084933,5340,.49,.793,.783,5.68,"G8.5V","A calm star like the Sun, a little smaller and much older."],["GJ 1061",5.023181,-10.4582491,-3.0010895,2935,.0017,.1594,.113,15.26,"M5.5V",""],["YZ Ceti",11.0172057,-4.6862381,-1.8994956,3135,.002335,.1638,.13,14.17,"M4.5V",""],["Luyten's Star",-4.5771515,-3.5081558,-10.9191565,3320,.01092,.3159,.26,11.97,"M3.5V",""],["Teegarden's Star",8.7096725,.0700499,-8.9616799,2745,5582e-7,.1045,.08,17.22,"M6.5V",""],["Kapteyn's Star",1.8982405,-11.8546202,-4.52704,3610,.01681,.3315,.281,10.87,"M1.5V","A very old visitor from the halo of the galaxy. It circles the Milky Way the wrong way round."],["Lacaille 8760",7.6440869,-4.840121,9.2612716,3850,.09322,.6862,.6,8.68,"M0.0V",""],["SCR 1845-6357",1.1208752,-8.532427,9.8287435,2475,1929e-7,.07553,.07,19.38,"M8.5V",""],["Kruger 60 B",6.4304704,11.223201,-1.8904598,3210,.003783,.1989,.176,13.4,"M4.0V",""],["Kruger 60 A",6.4306132,11.22324,-1.8904339,3430,.01014,.2851,.271,11.78,"M3.0V",""],["DENIS J1048-3956",-9.6244064,-9.0095032,.5100767,2475,1967e-7,.07628,.08,19.36,"M8.5V",""],["Ross 614 A",-1.7068918,-5.8673748,-11.8840314,3135,.006323,.2696,.223,13.09,"M4.5V",""],["Ross 614 B",-1.7068753,-5.8673356,-11.8840783,2935,7395e-7,.1052,.111,16.17,"M5.5V",""],["Wolf 1061",-5.2292565,2.2147864,12.8511516,3430,.009047,.2693,.294,11.9,"M3.0V",""],["Van Maanen's Star",13.6884848,.0261185,-3.2619405,6130,16e-5,.011,.67,14.21,"DZ7","The nearest white dwarf that lives alone. It is no bigger than the Earth."],["Gliese 1",11.2638369,-7.9969964,3.1774437,3610,.0268,.4185,.46,10.36,"M1.5V",""],["TZ Arietis",12.291927,.1914239,-7.8351752,3135,.002683,.1756,.14,14.02,"M4.5V",""],["Wolf 424 A",-14.262712,2.9294161,1.003789,2935,.00232,.1863,.143,14.93,"M5.5V",""],["Wolf 424 B",-14.2627349,2.9294214,1.0037286,2680,7855e-7,.13,.131,14.92,"M7V",""],["Gliese 687",-.5622862,14.8208412,-.4870926,3430,.02312,.4306,.401,10.88,"M3.0V",""],["Gliese 674",-1.3830223,-5.9483094,13.5352726,3430,.01908,.3911,.35,11.09,"M3.0V",""],["LHS 292",-13.8709378,-4.4692544,-2.9593233,2745,5174e-7,.1006,.08,17.31,"M6.5V",""],["Gliese 876",14.1469966,-1.7584426,5.3826672,3320,.0125,.338,.37,11.82,"M3.5V",""],["LHS 288",-7.1796752,-13.649508,3.2367683,2935,.001394,.1444,.11,15.48,"M5.5V",""],["GJ 1002",15.662598,-2.0857563,.4028408,2935,.001595,.1545,.11,15.33,"M5.5V",""],["Groombridge 1618",-9.1881086,9.2002934,-9.1262657,4050,.1125,.6813,.67,8.15,"K7.0V",""],["Gliese 412 A",-11.2719321,9.0205639,-6.8901221,3660,.02566,.3984,.48,10.32,"M1.0V",""],["WX Ursae Majoris",-11.2732242,9.0201321,-6.8885734,2935,8418e-7,.1122,.1,16.03,"M5.5V",""],["AD Leonis",-13.7918824,2.480096,-8.1163724,3430,.02398,.4385,.4,10.84,"M3.0V",""],["Gliese 832",8.5302884,-8.6985212,10.6783008,3610,.03164,.4547,.45,10.18,"M1.5V",""],["Gliese 682",-1.1676141,-5.844433,15.2065656,3210,.009021,.3071,.27,12.45,"M4V",""],["Keid B",7.1364464,-7.7763677,-12.4645949,16500,.013,.014,.573,11.02,"DA4","The first white dwarf ever seen, by William Herschel in 1783."],["Keid C",7.136796,-7.7758281,-12.4647314,3210,.006907,.2687,.204,12.74,"M4V",""],["Keid A",7.1423456,-7.7739353,-12.4627332,5228,.4249,.7947,.84,5.93,"K0.5V","Also called 40 Eridani: three stars of three very different kinds."],["EV Lacertae",11.1894526,12.035397,-1.1862716,3320,.01396,.3571,.35,11.7,"M3.5V","In 2008 it threw out a flare thousands of times stronger than any seen on the Sun."],["70 Ophiuchi A",.3973738,7.3061723,15.0199586,5270,.5333,.876,.9,5.66,"K0V",""],["70 Ophiuchi B",.3972919,7.3062936,15.0202915,4440,.1552,.6658,.7,7.46,"K5V",""],["Altair",7.6827731,8.1882526,12.4024359,7700,10.6,1.8,1.79,2.22,"A7V","It turns once in nine hours, so fast that it bulges at the middle."],["EI Cancri A",-11.0941584,.7310659,-12.5946494,2935,.001367,.143,.12,15.5,"M5.5V",""],["EI Cancri B",-11.0942208,.7308535,-12.5946443,2810,9812e-7,.1322,.1,16.36,"M6V",""],["Gliese 3379",-.0043186,-6.0132054,-15.886124,3320,.005437,.2229,.231,12.73,"M3.5V",""],["Gliese 445",-3.3556505,15.3456739,-6.8498042,3320,.008933,.2857,.14,12.19,"M3.5V","The Voyager 1 probe will pass this star in about 40,000 years."],["2MASS J1540-5101",-6.2393523,-8.8240375,13.6035206,2680,.001216,.1618,.09,16.63,"M7V",""],["Gliese 526",-15.3400767,7.2128738,5.18442,3660,.04192,.5092,.28,9.78,"M1V",""],["Stein 2051 A",3.5040403,10.7314063,-14.0103061,3210,.01008,.3246,.252,12.33,"M4V",""],["Stein 2051 B",3.5032405,10.7315699,-14.0103808,10080,.001453,.0125,.675,13.72,"DC5","In 2017 the Hubble telescope weighed this white dwarf by watching it bend the light of a star behind it."],["Gliese 251",-3.6079954,3.2817664,-17.5494738,3430,.01592,.3573,.36,11.29,"M3V",""],["LP 816-60",11.987468,.1788966,13.8663563,3320,.005315,.2204,.224,12.75,"M3.5V",""],["LSR J1835+3259",2.4094851,15.3856538,10.0848744,2475,173e-6,.07153,.075,19.5,"M8.5V",""],["Gliese 205",2.3062942,-8.4226198,-16.4273169,3660,.04714,.54,.556,9.17,"M1V",""],["Gliese 229",-.8045099,-13.3498888,-13.1992379,3610,.0398,.51,.579,9.34,"M1.5V",""],["Sigma Draconis",2.5625261,18.5635676,-1.4970298,5270,.442,.7975,.85,5.87,"K0V",""],["Ross 47",1.4344572,-3.5656907,-18.4931355,3210,.006816,.2669,.35,12.76,"M4V",""],["Gliese 570 A",-12.7771567,-1.4602364,14.2548959,4600,.258,.7998,.802,6.79,"K4V",""],["Gliese 570 B",-12.7779632,-1.4601057,14.2571226,3610,.0619,.636,.55,9.45,"M1.5V",""],["Gliese 693",-.6087668,-10.7145691,15.9300657,3430,.008956,.268,.26,11.91,"M3V",""],["Gliese 754",4.6595236,-7.5868288,17.0925209,3210,.003864,.201,.173,13.37,"M4V",""],["Gliese 908",19.236232,1.1014398,.5104504,3660,.0307,.4358,.37,10.12,"M1V",""],["Gliese 752 A",6.3283925,8.8109821,15.9532762,3495,.03681,.5233,.46,10.24,"M2.5V",""],["VB 10",6.3316097,8.8051288,15.9552313,2570,3162e-7,.08969,.075,18.59,"M8V","One of the smallest stars there can be. With less mass it would not shine at all."],["Gliese 588",-8.7181735,-7.0699579,15.6997996,3495,.03036,.4752,.43,10.45,"M2.5V",""],["Eta Cassiopeiae A",10.0614316,14.1398969,-8.5166857,5930,1.196,1.036,.972,4.6,"G0V",""],["Eta Cassiopeiae B",10.0625004,14.1401494,-8.5169188,4050,.0714,.5427,.57,8.65,"K7V",""],["36 Ophiuchi B",-3.3603004,-1.2028469,19.08703,5185,.337,.7194,.85,6.21,"K1V",""],["36 Ophiuchi A",-3.3614191,-1.2021865,19.0875287,5142,.3472,.7423,.85,6.2,"K1.5V",""],["36 Ophiuchi C",-3.2979826,-1.1781103,19.1000919,4440,.1576,.6709,.71,7.45,"K5V",""],["YZ Canis Minoris",-8.5974387,-5.8495943,-16.5349443,3210,.01034,.3288,.308,12.3,"M4V",""],["GJ 1005 B",18.7631316,-5.4956974,1.0003199,3060,.001215,.124,.112,15.13,"M5V",""],["GJ 1005 A",18.7631415,-5.4957123,1.0002979,3320,.005529,.2247,.179,12.71,"M3.5V",""],["HR 7703 A",8.5825382,-5.3029792,16.8146166,4975,.3069,.7458,.65,6.41,"K2.5V",""],["HR 7703 B",8.5831385,-5.3029557,16.814935,3210,.007835,.2862,.24,12.6,"M4V",""],["82 Eridani",9.2561153,-16.7307025,-4.7618529,5490,.652,.8926,.7,5.35,"G8V",""],["Gliese 268",-4.6458669,5.4240093,-18.4043179,3135,.01018,.3421,.226,12.57,"M4.5V",""],["Delta Pavonis",4.2786659,-13.9924593,13.4772234,5490,1.278,1.25,1.051,4.62,"G8IV","The nearest star like the Sun that is starting to grow old and swell."],["Gliese 784",7.8188627,-8.3774612,16.5209809,3850,.06789,.5856,.5564,9.02,"M0V",""],["G 240-72",-.3433977,20.1978216,-1.5326637,5600,1384e-7,.0125,.6,15.25,"DX9",""],["Gliese 555",-15.5663906,.8814984,13.147404,3210,.01,.3234,.3072,12.34,"M4.0V",""],["EQ Pegasi A",19.0589328,7.3260781,-.6136678,3320,.01904,.417,.3962,11.37,"M3.5V",""],["EQ Pegasi B",19.0592068,7.3261336,-.6141637,3135,.004673,.2317,.2201,13.42,"M4.5V",""],["Gliese 581",-13.1267339,3.6589525,15.3811171,3430,.01221,.3129,.2973,11.57,"M3.0V",""],["Gliese 338 A",-9.3921899,11.7795395,-14.1337017,3850,.09712,.7005,.6654,8.63,"M0V",""],["Gliese 338 B",-9.3935234,11.7801671,-14.1346256,4050,.06844,.5314,.5397,8.69,"K7V",""],["LHS 2090",-13.6358627,1.6714493,-15.5360011,2745,6349e-7,.1114,.1058,17.08,"M6.5V",""],["Furuhjelm 46 A",-3.0169153,19.3250185,7.1354245,3430,.0226,.4257,.4044,10.9,"M3V",""],["Furuhjelm 46 B",-3.016929,19.3250852,7.1354541,3320,.01977,.425,.4038,11.32,"M3.5V",""],["LP 944-20",9.8220043,-16.7068896,-7.9870241,2380,1888e-7,.08082,.07677,19.65,"M9V",""],["LP 658-2",.4426492,-9.7346503,-18.6136818,4582,6204e-8,.0125,.6,15.4,"DZ11",""],["GL Virginis",-20.6159631,4.4137442,-.0474537,3060,.001742,.1485,.1411,14.74,"M5V",""],["Gliese 625",-4.9454696,20.2374412,3.5359919,3560,.01455,.3171,.3013,11.11,"M2.0V",""],["Gliese 644 B",-5.8319306,5.1986644,19.7037289,3210,.01042,.33,.5864,10.94,"M4V",""],["Gliese 644 A",-5.8319124,5.1986559,19.7037415,3430,.0279,.473,.4494,10.68,"M3V",""],["Gliese 643",-5.836577,5.1981165,19.709502,3320,.005697,.2281,.2167,12.68,"M3.5V",""],["GJ 1128",-6.3120721,-19.868252,3.9196293,3210,.00282,.1717,.1631,13.71,"M4.0V",""],["VB 8",-5.8245204,5.19599,19.7244375,2680,4382e-7,.0971,.09224,17.74,"M7.0V",""],["HD 219134",11.328515,17.3803559,-4.9829654,4850,.3019,.7782,.7592,6.5,"K3V","At least five planets are known here, two of them rocky."],["GJ 3737",-16.7921393,-11.2377405,8.0021531,3135,.003867,.2108,.2003,13.62,"M4.5V",""],["Gliese 408",-19.5940288,5.7496676,-8.2080341,3430,.02324,.4317,.4102,10.87,"M3.0V",""],["Xi Bootis B",-15.2490451,12.2344023,10.1117608,4600,.09964,.497,.5884,7.82,"K4V",""],["Xi Bootis A",-15.2492044,12.2345482,10.1122358,5490,.5425,.8142,.8688,5.55,"G8V",""],["Gliese 299",-11.8812091,-4.1907608,-18.1316474,3135,.003674,.2055,.1952,13.68,"M4.5V",""],["GJ 3522",-15.3707723,-3.1858597,-15.5279122,3320,.01316,.3467,.3294,11.77,"M3.5V",""],["Gliese 829",16.6964672,11.2631691,9.1295866,3430,.01813,.3813,.3622,11.14,"M3V",""],["Scholz's Star",-7.4986613,-11.2940481,-17.5420482,2380,3025e-7,.1023,.09718,19.14,"M9.5V","About 70,000 years ago it passed less than one light-year from the Sun."],["LTT 1445 B",15.0470086,-11.9482844,-11.4878245,3320,.008936,.2857,.2714,12.19,"M3.5V",""],["LTT 1445 A",15.0471719,-11.9487702,-11.4879871,3430,.007964,.2527,.2401,12.04,"M3.0V",""],["Gliese 880",20.6522783,8.187735,2.8431398,3560,.03334,.48,.646,9.46,"M2.0V",""],["Gliese 402",-21.5435315,-.1950398,-7.2215105,3060,.00455,.24,.4018,12.46,"M5.0V",""],["Gliese 393",-21.1625259,-3.2239719,-8.2832405,3495,.03139,.4833,.4591,10.41,"M2.5V",""],["Gliese 809",7.3594042,21.7291804,-.9184175,3560,.03334,.48,.6746,9.36,"M2.0V",""],["LSPM J2146+3813",15.0752015,17.002072,3.4662442,3060,.005153,.2554,.2426,13.56,"M5V",""],["LHS 3003",-14.5486501,-4.3413213,17.2808483,2680,3773e-7,.0901,.0856,17.9,"M7.0V",""],["GJ 1068",6.3267174,-21.9781402,-3.7842541,3135,.00203,.1527,.1451,14.32,"M4.5V",""],["GJ 1286",23.2499853,.11045,2.7078331,2935,.001485,.1491,.1416,15.41,"M5.5V",""],["Gliese 105 C",18.172235,-3.2659145,-14.6345847,2810,3115e-7,.07447,.07075,17.61,"M6V",""],["Gliese 105 A",18.1721262,-3.2657925,-14.6347981,4850,.2934,.7672,.7543,6.53,"K3V",""],["Gliese 105 B",18.1812619,-3.2639426,-14.6513259,3135,.007069,.285,.357,12.37,"M4.5V",""],["GJ 4274",20.510329,-2.8782802,11.304403,3135,.002721,.1768,.168,14,"M4.5V",""],["Gliese 667 A",-3.4476945,-4.8532216,22.8607791,4850,.09329,.4326,.5795,7.77,"K3V","From its planets you would see three suns in the sky."],["Gliese 667 B",-3.447539,-4.8533241,22.8608499,4440,.04873,.3731,.4991,8.72,"K5V",""],["Gliese 667 C",-3.4511065,-4.8535975,22.8619808,3610,.007583,.2226,.2115,11.73,"M1.5V",""],["HD 4628",23.6109807,.0348928,-5.5301782,4975,.313,.7531,.7656,6.39,"K2.5V",""],["Beta Hydri",5.3333352,-22.0089788,8.8861306,5870,3.49,1.81,1.343,3.43,"G2IV","What the Sun will look like in about two billion years."],["GJ 3991",-3.9150681,22.6617921,9.23916,3320,.001317,.1097,.1042,14.27,"M3.5V",""],["TW Piscis Austrini",20.3164719,-9.6055512,10.4719743,4440,.2217,.7958,.7072,7.08,"K5V",""],["107 Piscium",20.98054,3.8810557,-12.6507855,5185,.4745,.8536,.8424,5.83,"K1V",""],["G 141-36",5.1496617,12.6269616,20.7675229,2810,7936e-7,.1189,.1129,16.59,"M6V",""],["Gliese 514",-22.6086428,7.8364315,6.8091443,3660,.04929,.5522,.5246,9.61,"M1.0V",""],["GJ 4053",.8311341,24.911207,.1286317,3135,.002621,.1735,.1649,14.04,"M4.5V",""],["Mu Cassiopeiae",13.7531935,17.1156862,-12.0230629,5660,.4469,.6952,.8309,5.71,"G5V",""],["Vega",3.1329934,22.0583496,11.4396498,9600,40,2.5,2.15,.6,"A0V","It was the pole star 14,000 years ago, and will be again."],["Fomalhaut",21.0387879,-9.0598156,10.3249706,8590,16.6,1.84,1.92,1.73,"A3V","A young star inside a huge ring of dust."],["Gliese 673",-3.7427496,10.7392225,22.4401589,4050,.1229,.7122,.6175,8.06,"K7V",""],["Tabit",7.8724275,-6.981317,-24.1209028,6427,2.833,1.358,1.271,3.63,"F6V","Also called Pi3 Orionis: the brightest star of Orion's shield."],["G 99-47",.4111401,-8.2130123,-25.1644604,5663,1448e-7,.0125,.6,14.56,"DA8.9",""],["Gliese 293",-4.7718474,-26.1594956,1.6756108,5727,1515e-7,.0125,.6,13.17,"DC8.8",""],["p Eridani B",13.4842474,-22.8766474,3.080405,5100,.2987,.7001,.7574,6.38,"K2V",""],["p Eridani A",13.4852448,-22.8764858,3.0804623,5100,.3367,.7433,.7785,6.25,"K2V",""],["Gliese 884",23.9643572,-6.8946933,9.9552012,4050,.09796,.6357,.5861,8.3,"K7V",""],["Chi Draconis",.739931,26.9989784,-2.9523829,6303,2.083,1.21,1.184,3.97,"F7V",""],["WD 2359-434",19.8208263,-17.1320727,7.22232,8690,8026e-7,.0125,.6,13.3,"DA5.8",""],["Mu Herculis",-1.4217106,21.1670768,17.0179437,5560,2.54,1.71,1.243,3.81,"G5IV",""],["Wolf 489",-24.8034105,6.0235322,9.4998772,5040,9083e-8,.0125,.6,15.09,"DZ10",""],["Gliese 185",6.3138517,-18.8679886,-18.6587028,4050,.06866,.5322,.5401,8.69,"K7V",""],["Chara",-20.5177277,17.962929,-4.4714639,5930,1.191,1.034,1.041,4.6,"G0V","Also called Beta Canum Venaticorum. Few stars are more like the Sun."],["Gliese 318",-15.1066701,-20.9258094,-10.2845459,9164,9926e-7,.0125,.6,12.25,"DA5.5",""],["61 Virginis",-24.8950993,-4.4973281,11.6125349,5547,.8236,.9827,.9563,5.08,"G7V",""],["GJ 1276",26.5063742,.1121229,8.5244129,4582,6204e-8,.0125,.6,16.04,"DZ11",""],["Zeta Tucanae",11.8740812,-23.7341547,9.1536563,5992,1.235,1.031,1.05,4.56,"F9.5V",""],["Chi1 Orionis",.6495036,-1.5559963,-28.2056476,5930,1.085,.9868,1.019,4.7,"G0V",""],["Alula Australis B",-23.880785,11.9160685,-9.969349,5770,.7287,.8542,.9298,5.16,"G2V",""],["Alula Australis A",-23.8809976,11.9161603,-9.969111,6118,1.068,.92,1.015,4.7,"F8.5V","The first pair of stars shown to circle each other by the law of gravity."],["Gliese 250",-6.4297883,-13.3731053,-24.3761229,4850,.2138,.6549,.7013,6.87,"K3V",""],["41 Arae",-3.4979499,-11.4186314,26.067607,5490,.4208,.7171,.8195,5.83,"G8V",""],["HD 192310",14.2490224,-3.5246814,24.7077337,5100,.4228,.8328,.8204,6,"K2V",""],["HR 1614",7.3292202,-13.6907052,-24.3081656,4850,.3043,.7813,.7606,6.49,"K3V",""],["Gamma Leporis A",1.8156155,-20.797101,-20.1297623,6427,2.315,1.227,1.213,3.85,"F6V",""],["Gamma Leporis B",1.8097828,-20.8002261,-20.1418232,5100,.287,.6863,.7505,6.43,"K2V",""],["Delta Eridani",16.4159757,-14.2249945,-20.1725559,5e3,3,2.3,1.304,3.73,"K0IV",""],["LHS 1126",26.9938981,-12.3143326,-.0388652,5600,1384e-7,.0125,.6,14.71,"DQ9",""],["Gliese 283",-12.0673273,-18.4434291,-20.0987299,8400,7009e-7,.0125,.6,13.25,"DA6",""],["Groombridge 1830",-23.6520131,16.5027654,-7.944704,5490,.2055,.5011,.695,6.61,"G8V","A very old star that rushes past us on its way through the halo of the galaxy."],["Beta Comae Berenices",-25.2232869,16.1232109,1.9255834,5930,1.417,1.128,1.083,4.41,"G0V",""]];var Cn=9460730472580800,na=31,et=[{name:"Sun",at:new T,T:5772,L:1,R:1,M:1,V:4.83,kind:"G2V",note:"Our star, with the planets and moons of the Solar System around it."},...Cm.map(([i,e,t,n,s,r,o,a,l,c,h])=>({name:i,at:new T(e,t,n),T:s,L:r,R:o,M:a,V:l,kind:c,note:h}))];function Ms(i,e=new Fe){let t=Math.log(ie(i,2300,3e4)/5772);return e.setRGB(Math.exp(.0988+t*(-.6258+t*(.1789-t*.0015))),Math.exp(-.0282+t*(.1025+t*(-.2182+t*.0872))),Math.exp(-.0687+t*(.9735+t*(-.9178+t*(.6535-t*.1954)))))}function nr(i){let e=Ms(et[i].T),t=Math.max(e.r,e.g,e.b),n=s=>Math.round(255*Math.pow(s/t,1/2.2));return i?n(e.r)<<16|n(e.g)<<8|n(e.b):16773597}var Pm=i=>i.note||{D:"A white dwarf: the small hot core that is left when a star like the Sun has burned out.",M:"A red dwarf: smaller, cooler and much fainter than the Sun. Most stars are like this one.",K:"An orange star, a little smaller and cooler than the Sun.",G:"A yellow star much like the Sun."}[i.kind[0]]||"A white star, hotter and brighter than the Sun.",ea={...ee[0]},ta=0;function Im(i){let e=et[i];ta=i,Object.assign(ee[0],{name:e.name,gm:ea.gm*e.M,radius:ea.radius*e.R,color:i?nr(i):ea.color})}var ri=()=>ta?et[ta].name:"the Sun",Lm=i=>ea.radius*et[i].R,Dm=ea.gm;var Vm=23.4392911*Ne,Nm=Math.cos(Vm),Um=Math.sin(Vm);function ir(i,e,t,n=new T){return n.set(i,-Um*e+Nm*t,-(Nm*e+Um*t))}var vd={mercury:[[.38709927,.20563593,7.00497902,252.2503235,77.45779628,48.33076593],[37e-8,1906e-8,-.00594749,149472.67411175,.16047689,-.12534081]],venus:[[.72333566,.00677672,3.39467605,181.9790995,131.60246718,76.67984255],[39e-7,-4107e-8,-7889e-7,58517.81538729,.00268329,-.27769418]],earth:[[1.00000261,.01671123,-1531e-8,100.46457166,102.93768193,0],[562e-8,-4392e-8,-.01294668,35999.37244981,.32327364,0]],mars:[[1.52371034,.0933941,1.84969142,-4.55343205,-23.94362959,49.55953891],[1847e-8,7882e-8,-.00813131,19140.30268499,.44441088,-.29257343]],jupiter:[[5.202887,.04838624,1.30439695,34.39644051,14.72847983,100.47390909],[-11607e-8,-13253e-8,-.00183714,3034.74612775,.21252668,.20469106]],saturn:[[9.53667594,.05386179,2.48599187,49.95424423,92.59887831,113.66242448],[-.0012506,-50991e-8,.00193609,1222.49362201,-.41897216,-.28867794]],uranus:[[19.18916464,.04725744,.77263783,313.23810451,170.9542763,74.01692503],[-.00196176,-4397e-8,-.00242939,428.48202785,.40805281,.04240589]],neptune:[[30.06992276,.00859048,1.77004347,-55.12002969,44.96476227,131.78422574],[26291e-8,5105e-8,35372e-8,218.45945325,-.32241464,-.00508664]],pluto:[[39.48211675,.2488273,17.14001206,238.92903833,224.06891629,110.30393684],[-31596e-8,517e-7,4818e-8,145.20780515,-.04062942,-.01183482]],ceres:[[2.76566,.07851,10.58682,0,153.905,80.2676],[0,0,0,.21428*36525,0,0]],vesta:[[2.36166,.0884,7.14218,0,254.8252,103.8096],[0,0,0,.27154*36525,0,0]]};vd.ceres[0][3]=291.3755+153.905-.21428*8055.5,vd.vesta[0][3]=7.0315+254.8252-.27154*8055.5;function Ub(i,e){i=i-2*Math.PI*Math.round(i/(2*Math.PI));let t=e<.8?i+e*Math.sin(i):Math.PI*Math.sign(i||1);for(let n=0;n<12;n++){let s=(t-e*Math.sin(t)-i)/(1-e*Math.cos(t));if(t-=s,Math.abs(s)<1e-13)break}return t}function Fb(i,e,t){let[n,s]=vd[i],r=e/86400/36525,o=(n[0]+s[0]*r)*149597870700,a=n[1]+s[1]*r,l=(n[2]+s[2]*r)*Ne,c=n[3]+s[3]*r,h=n[4]+s[4]*r,u=n[5]+s[5]*r,f=Ub((c-h)%360*Ne,a),d=o*(Math.cos(f)-a),v=o*Math.sqrt(1-a*a)*Math.sin(f),x=(h-u)*Ne,m=u*Ne,p=Math.cos(x),g=Math.sin(x),b=Math.cos(m),S=Math.sin(m),w=Math.cos(l),_=Math.sin(l),y=(p*b-g*S*w)*d+(-g*b-p*S*w)*v,M=(p*S+g*b*w)*d+(-g*S+p*b*w)*v,L=g*_*d+p*_*v;return t.set(y,L,-M)}var kb=[[0,0,1,0,6288774,-20905355],[2,0,-1,0,1274027,-3699111],[2,0,0,0,658314,-2955968],[0,0,2,0,213618,-569925],[0,1,0,0,-185116,48888],[0,0,0,2,-114332,-3149],[2,0,-2,0,58793,246158],[2,-1,-1,0,57066,-152138],[2,0,1,0,53322,-170733],[2,-1,0,0,45758,-204586],[0,1,-1,0,-40923,-129620],[1,0,0,0,-34720,108743],[0,1,1,0,-30383,104755],[2,0,0,-2,15327,10321],[0,0,1,2,-12528,0],[0,0,1,-2,10980,79661],[4,0,-1,0,10675,-34782],[0,0,3,0,10034,-23210],[4,0,-2,0,8548,-21636],[2,1,-1,0,-7888,24208],[2,1,0,0,-6766,30824],[1,0,-1,0,-5163,-8379],[1,1,0,0,4987,-16675],[2,-1,1,0,4036,-12831],[2,0,2,0,3994,-10445],[4,0,0,0,3861,-11650],[2,0,-3,0,3665,14403],[0,1,-2,0,-2689,-7003],[2,0,-1,2,-2602,0],[2,-1,-2,0,2390,10056],[1,0,1,0,-2348,6322],[2,-2,0,0,2236,-9884],[0,1,2,0,-2120,5751],[0,2,0,0,-2069,0],[2,-2,-1,0,2048,-4950],[2,0,1,-2,-1773,4130],[2,0,0,2,-1595,0],[4,-1,-1,0,1215,-3958],[0,0,2,2,-1110,0]],Ob=[[0,0,0,1,5128122],[0,0,1,1,280602],[0,0,1,-1,277693],[2,0,0,-1,173237],[2,0,-1,1,55413],[2,0,-1,-1,46271],[2,0,0,1,32573],[0,0,2,1,17198],[2,0,1,-1,9266],[0,0,2,-1,8822],[2,-1,0,-1,8216],[2,0,-2,-1,4324],[2,0,1,1,4200],[2,1,0,-1,-3359],[2,-1,-1,1,2463],[2,-1,0,1,2211],[2,-1,-1,-1,2065],[0,1,-1,-1,-1870],[4,0,-1,-1,1828],[0,1,0,1,-1794],[0,0,0,3,-1749],[0,1,-1,1,-1565],[1,0,0,1,-1491],[0,1,1,1,-1475],[0,1,1,-1,-1410],[0,1,0,-1,-1344],[1,0,0,-1,-1335],[0,0,3,1,1107],[4,0,0,-1,1021]],Bb=69.2;function Fm(i,e){let t=(i+Bb)/86400/36525,n=1-.002516*t,s=218.3164477+481267.88123421*t,r=(297.8501921+445267.1114034*t)*Ne,o=(357.5291092+35999.0502909*t)*Ne,a=(134.9633964+477198.8675055*t)*Ne,l=(93.272095+483202.0175233*t)*Ne,c=0,h=385000560,u=0;for(let[m,p,g,b,S,w]of kb){let _=m*r+p*o+g*a+b*l,y=p?n**Math.abs(p):1;c+=y*S*Math.sin(_),h+=y*w*Math.cos(_)}for(let[m,p,g,b,S]of Ob)u+=(p?n:1)*S*Math.sin(m*r+p*o+g*a+b*l);let f=(119.75+131.849*t)*Ne,d=s*Ne;c+=3958*Math.sin(f)+1962*Math.sin(d-l)+318*Math.sin((53.09+479264.29*t)*Ne),u+=-2235*Math.sin(d)+382*Math.sin((313.45+481266.484*t)*Ne)+175*(Math.sin(f-l)+Math.sin(f+l))+127*Math.sin(d-a)-115*Math.sin(d+a);let v=(s+c*1e-6-1.396971*t)%360*Ne,x=(u*1e-6-.0130564*t*Math.sin((174.876-s-c*1e-6)*Ne))*Ne;return e.set(h*Math.cos(x)*Math.cos(v),h*Math.sin(x),-h*Math.cos(x)*Math.sin(v))}var ia=new T,yd=new T,xd=new T,zb=new Ee;function Gm(i,e,t,n,s){let r=e/86400,[o,a,l,c]=i.spin,h=l+c*r%360;if(i.id==="moon"){let m=(125.045-.0529921*r)*Ne,p=(250.089-.1059842*r)*Ne,g=(260.008+13.0120009*r)*Ne,b=(176.625+13.3407154*r)*Ne;o+=-3.8787*Math.sin(m)-.1204*Math.sin(p)+.07*Math.sin(g),a+=1.5419*Math.cos(m)+.0239*Math.cos(p)-.0278*Math.cos(g),h+=3.561*Math.sin(m)+.1208*Math.sin(p)-.0642*Math.sin(g)+.0158*Math.sin(b)}let u=o*Ne,f=a*Ne,d=h*Ne;ir(Math.cos(f)*Math.cos(u),Math.cos(f)*Math.sin(u),Math.sin(f),n),ir(-Math.sin(u),Math.cos(u),0,t),s.crossVectors(n,t);let v=Math.cos(d),x=Math.sin(d);t.multiplyScalar(v).addScaledVector(s,x).normalize(),s.crossVectors(t,n).normalize()}function km(i,e,t){return Gm(ee[i],e,ia,yd,xd),t.setFromRotationMatrix(zb.makeBasis(ia,yd,xd))}function _d(i,e,t){let n=ee[i];return n.parent?n.id==="moon"?Fm(e,t):n.orbit?(Gm(n,e,ia,yd,xd),t.copy(ia).multiplyScalar(-n.orbit)):(Fb(n.id,e,t),n.id==="earth"&&t.addScaledVector(Fm(e,ia),-1/82.30057),t):t.set(0,0,0)}var Kc=ee.map(i=>i.parent?ht[i.parent]:-1),Hm=new T;function Om(i,e,t=new T){_d(i,e,t);for(let n=Kc[i];n>0;n=Kc[n])t.add(_d(n,e,Hm));return t}var Bm=new T,zm=new T;function Vb(i,e,t=new T){return Om(i,e+8,Bm),Om(i,e-8,zm),t.subVectors(Bm,zm).divideScalar(16)}var ws=class{pos=ee.map(()=>new T);vel=ee.map(()=>new T);rot=ee.map(()=>new ke);omega=ee.map(()=>new T);parent=Kc;t=NaN;home=0;star(e,t){return t.copy(et[e].at).sub(et[this.home].at).multiplyScalar(Cn)}move(e){this.home=e,this.t=NaN}turn(e,t){km(e,t,this.rot[e]),this.t=NaN}update(e){if(e!==this.t){this.t=e;for(let t=0;t<ee.length;t++){let n=Kc[t];_d(t,e,this.pos[t]),n>0?this.pos[t].add(this.pos[n]):n===0&&this.home&&this.pos[t].add(this.star(0,Hm)),Vb(t,e,this.vel[t]),km(t,e,this.rot[t]),this.omega[t].set(0,1,0).applyQuaternion(this.rot[t]).multiplyScalar(ee[t].spin[3]*Ne/86400)}}}};function Oi(i,e,t=new T){let n=i*Ne,s=e*Ne;return t.set(Math.cos(n)*Math.cos(s),Math.sin(n),-Math.cos(n)*Math.sin(s))}function Ts(i){return[Math.asin(Math.max(-1,Math.min(1,i.y/i.length())))/Ne,Math.atan2(-i.z,i.x)/Ne]}var Vt=i=>i.kind!=="rock",Zc=[[0,157e5,24e10],[.1,131e5,135e9],[.2,94e5,4e10],[.3,68e5,11e9],[.4,51e5,27e8],[.5,39e5,7e8],[.6,31e5,2e8],[.7,23e5,6e7],[.8,137e4,17e6],[.9,6e5,2e6],[.95,27e4,3e5],[.99,55e3,4e3],[.999,14e3,3],[1,5772,.1]],Gb={jupiter:[165,2e4,4e7],saturn:[134,11700,15e6],uranus:[76,5e3,8e6],neptune:[72,5400,8e6]},Hb={sun:[[.998,"Surface"],[.713,"Convection zone"],[.25,"Radiative zone"],[0,"Core"]],jupiter:[[.995,"Clouds"],[.85,"Liquid hydrogen"],[.2,"Metallic hydrogen"],[0,"Core"]],saturn:[[.995,"Clouds"],[.55,"Liquid hydrogen"],[.2,"Metallic hydrogen"],[0,"Core"]],uranus:[[.995,"Clouds"],[.8,"Hydrogen and helium"],[.22,"Hot ice mantle"],[0,"Rock core"]],neptune:[[.995,"Clouds"],[.8,"Hydrogen and helium"],[.22,"Hot ice mantle"],[0,"Rock core"]]};function Wm(i,e){e=ie(e,0,1);let t=Hb[i.id]?.find(a=>e>=a[0])?.[1]??"";if(i.kind==="star"){let a=1;for(;a<Zc.length-1&&Zc[a][0]<e;)a++;let[l,c,h]=Zc[a-1],[u,f,d]=Zc[a],v=(e-l)/(u-l);return{layer:t,kelvin:Qo(c,f,v)*et[ta].T/et[0].T,bar:Math.exp(Qo(Math.log(h),Math.log(d),v))}}let[n,s,r]=Gb[i.id]??[150,8e3,1e7],o=e>1e-6?Math.sin(Math.PI*e)/(Math.PI*e):1;return{layer:t,kelvin:n+(s-n)*Math.pow(1-e,.55),bar:1+r*o*o}}function qm(i,e){if(i.kind==="rock")return 1;if(i.kind==="star"){let s=10.54*e;return e<.01?10.54*10.54*10.54/6:(2-Math.exp(-s)*(s*s+2*s+2))/(2-Math.exp(-10.54)*(10.54*10.54+2*10.54+2))/(e*e*e)}let t=Math.PI*e;return e<.01?Math.PI*Math.PI/3:(Math.sin(t)-t*Math.cos(t))/(Math.PI*e*e*e)}var yi=ee.map(i=>{if(!i.parent)return 1/0;let e=ee[ht[i.parent]],t=i.orbit??{mercury:.387,venus:.723,earth:1,mars:1.524,vesta:2.36,ceres:2.77,jupiter:5.2,saturn:9.54,uranus:19.2,neptune:30.1,pluto:39.5}[i.id]*149597870700;return Math.max(t*Math.pow(i.gm/e.gm,.4),i.radius*3)}),Xm=ee.map((i,e)=>ee.map((t,n)=>t.parent&&ht[t.parent]===e?n:-1).filter(t=>t>=0)),Wb=ee.map((i,e)=>{let t=new Set([0,e,...Xm[e]]);if(i.parent){let n=ht[i.parent];if(t.add(n),n!==0)for(let s of Xm[n])t.add(s)}return[...t]});function $m(i,e){let t=0;for(let n=1;n<ee.length;n++)i.distanceTo(e.pos[n])<yi[n]&&yi[n]<yi[t]&&(t=n);return t}var bd=new T,Qc=new T;function sr(i,e,t,n){let s=e.length(),r=ee[i].radius;n.copy(e).multiplyScalar(s<r?-ee[i].gm*qm(ee[i],s/r)/(r*r*r):-ee[i].gm/(s*s*s));for(let o of Wb[i]){if(o===i)continue;Qc.subVectors(t.pos[o],t.pos[i]),bd.subVectors(Qc,e);let a=Math.max(bd.length(),ee[o].radius*.5),l=Qc.length(),c=ee[o].gm;n.addScaledVector(bd,c/(a*a*a)).addScaledVector(Qc,-c/(l*l*l))}return n}var Bi=i=>i!=="main"&&i!=="hover",Si={main:[1,2.5,5,10,15,20,30,45,60,90],hover:[5,15,40,80,150,250,400,700,1200,2e3],cruise:Array.from({length:20},(i,e)=>1e4*Math.pow(10*299792458/1e4,e/19)),fast:Array.from({length:10},(i,e)=>(e+1)*10*299792458),super:Array.from({length:10},(i,e)=>(e+1)*100*299792458),star:Array.from({length:10},(i,e)=>1e4*299792458*Math.pow(1e3,e/9))},jc=1.5,rr="the edge of your range",hn={name:"Petrel",mass:62e3,length:27,feet:[new T(0,-3.05,-8.2),new T(-4.1,-3.05,4.6),new T(4.1,-3.05,4.6)],hull:[new T(0,-.8,-13),new T(0,-1.5,-4),new T(0,-1.2,11),new T(-9,-.4,7),new T(9,-.4,7),new T(0,2.6,6)],twist:new T(.9,.6,1.8),spin:new T(.75,.5,1.5),hoverPush:28,sidePush:9,wing:165};function sa(i){let e=ee[i],t=Math.abs(e.spin[3])*Math.PI/180/86400,n=Math.cbrt(e.gm/(t*t)),s=n>e.radius*1.05&&n<yi[i]*.6;return{natural:s,radius:s?n:Math.min(e.radius*1.6+(e.air?.top??0)*.3,e.radius+2e7)}}var xi=new T,Yr=new T,os=new T,Sd=new T,Md=new ke,_i=new ke,wd=new T,Td=new T,Ad=new T,Ym=new T,bi=new T,as=new T,Ed=new T,eh=new T,Kr=new T,Rd=new T,th=class{ref=0;pos=new T;vel=new T;quat=new ke;omega=new T;t=0;mode="main";level={main:4,hover:3,cruise:8,fast:3,super:3,star:5};hold="steady";throttle=0;gearDown=!0;gear=1;landed=!1;parkPos=new T;parkQuat=new ke;still=0;hullHealth=100;skin=280;heat=0;gForce=1;dynamic=0;crashed=null;cruiseSpeed=0;limitedBy=null;fx={main:0,lift:0,rcs:new T,boost:!1,contact:0,slip:0};around={inside:1,depth:null,body:ee[0],alt:1e12,agl:1e12,up:new T(0,1,0),surfaceVel:new T,vSurf:0,climb:0,density:0,pressure:0,mach:0,soundSpeed:340,g:0};targetDir=null;mate=null;keep=null;carried=new ke;ride=new T;invincible=!1;events=[];sky=new ws;ground;g={h:0,normal:new T(0,1,0),size:0};groundKnown=!1;constructor(e){this.ground=e}get body(){return ee[this.ref]}get limit(){return Si[this.mode][this.level[this.mode]-1]}get light(){return Bi(this.mode)}get forward(){return new T(0,0,-1).applyQuaternion(this.quat)}get upAxis(){return new T(0,1,0).applyQuaternion(this.quat)}setLevel(e){this.level[this.mode]=ie(Math.round(e),1,Si[this.mode].length)}teleport(e,t,n,s,r){e&&this.goHome(0),this.atEdge=!1,this.ref=e,this.pos.copy(t),this.vel.copy(n),this.quat.copy(s),this.omega.set(0,0,0),this.t=r,this.throttle=0,this.landed=!1,this.crashed=null,this.hullHealth=100,this.skin=280,this.heat=0,this.cruiseSpeed=0,this.still=0,this.mode="main",this.hold="steady",this.keep=null,this.carried.identity(),this.events.length=0,this.sky.t=NaN,this.sky.update(r),this.measure(),this.gear=this.gearDown?1:0}airVelocity(e){return e.crossVectors(this.sky.omega[this.ref],this.pos)}toBody(e,t){return t.copy(e).applyQuaternion(_i.copy(this.sky.rot[this.ref]).invert())}measure(){let e=this.around,t=this.body,n=this.pos.length();e.body=t,e.up.copy(this.pos).divideScalar(n||1);let s=t.radius;if(t.squash){let o=this.toBody(e.up,xi).y;s=t.radius/Math.sqrt(1-o*o+o*o/(t.squash*t.squash))}e.alt=n-s,this.groundKnown=t.kind==="rock"&&e.alt<Math.max(6e4,t.radius*.6)&&this.ground(this.ref,this.toBody(this.pos,xi),this.g),e.agl=this.groundKnown?e.alt-this.g.h:Vt(t)?1e9:e.alt,e.inside=Vt(t)&&e.alt<0?n/s:1,e.depth=e.inside<1?Wm(t,e.inside):null,e.surfaceVel.copy(this.vel).sub(this.airVelocity(xi)),e.vSurf=e.surfaceVel.length(),e.climb=e.surfaceVel.dot(e.up);let r=t.air;if(r&&e.alt<r.top){let o=Math.exp(-Math.max(-r.scaleHeight,e.alt)/r.scaleHeight);e.density=r.density*o,e.pressure=r.pressure*o,e.soundSpeed=Math.sqrt(1.35*(e.pressure*1e3)/Math.max(e.density,1e-12)),e.mach=e.vSurf/e.soundSpeed}else e.density=e.pressure=e.mach=0;e.g=sr(this.ref,this.pos,this.sky,xi).length()}canCruise(){let e=this.around,t=this.body;if(this.landed)return"Take off first.";if(Vt(t))return null;let n=this.cruiseFloor(t);return e.alt<n?`Climb above ${Math.round(n/1e3)} km to use the light drive.`:null}cruiseFloor(e){return e.air?e.air.top*(e.kind==="gas"?.6:1):e.radius<5e5?1500:12e3}setMode(e){if(e===this.mode)return null;if(Bi(e)){let n=this.canCruise();if(n)return n;if(this.keep=null,this.events.push({type:"mode",value:0}),this.light)return this.throttle=ie(this.throttle*this.limit/Si[e][this.level[e]-1],this.throttle>.5?1:0,1),this.mode=e,null;this.cruiseSpeed=Math.max(100,this.vel.length())}if(e==="hover"&&this.around.alt>Math.max(12e4,this.body.radius*.35))return`Too high to hover. Come closer to ${this.body.name}.`;let t=this.mode;return this.keep=null,this.ride.set(0,0,0),this.mode=e,this.throttle=0,Bi(t)&&this.leaveCruise(),this.events.push({type:"mode",value:0}),null}leaveCruise(){let e=this.body,t=this.pos.length(),n=this.forward,s=xi.copy(this.pos).divideScalar(t);if(this.cruiseSpeed=0,Vt(e)&&t<e.radius*1.001){this.airVelocity(this.vel);return}if(t>yi[this.ref]*.5&&this.ref!==0){this.vel.set(0,0,0);return}let r=n.addScaledVector(s,-n.dot(s));r.lengthSq()<.01&&r.crossVectors(this.sky.omega[this.ref],this.pos),r.lengthSq()<1e-20&&r.set(1,0,0).cross(s),this.vel.copy(r.normalize()).multiplyScalar(Math.sqrt(e.gm/t))}step(e,t,n){let s=e*t;this.events.length=0,this.carried.identity();let r=this.around.inside;if(this.gear+=ie((this.gearDown?1:0)-this.gear,-e/2.2,e/2.2),this.fx.boost=n.boost,!this.crashed){if(this.keep&&(this.throttle>.02||n.lift||n.side||n.boost||this.mode!=="main")&&(this.keep=null,this.events.push({type:"adrift",value:0})),this.landed)this.parked(s,n);else if(this.keep)this.turn(e,n),this.circle(s);else if(this.light)this.cruise(e,t,n);else if(this.turn(e,n),this.quiet(n)&&s>.05)this.coast(s);else{let o=this.around.agl<60||this.gear<1&&this.around.agl<40?.004166666666666667:.01,a=Math.max(1,Math.ceil(s/o)),l=this.t;for(let c=0;c<a&&!this.crashed&&!this.landed;c++)this.push(s/a,n,(c+1)/a===1||c%8===7,l+s*(c+1)/a)}this.sky.update(this.t),!this.keep&&!this.landed&&(this.changeRef(),this.changeStar()),this.measure(),r<1!=this.around.inside<1&&this.events.push({type:"enter",value:this.around.inside<1?1:0}),this.warm(Math.abs(s))}}setTime(e){let t=this.sky.rot[this.ref].clone();if(this.t=e,this.sky.update(e),this.landed)this.parked(0,{pitch:0,yaw:0,roll:0,lift:0,side:0,throttle:0,boost:!1,brake:!1});else if(this.keep?.fixed)this.circle(0);else if(this.around.alt<Math.max(3e5,this.body.radius*.2)&&this.ref){let n=this.sky.rot[this.ref].clone().multiply(t.invert());this.pos.applyQuaternion(n),this.vel.applyQuaternion(n),this.quat.premultiply(n)}this.changeRef(),this.measure()}startKeep(e,t){(this.light||this.mode==="hover")&&this.setMode("main");let n=this.pos.length(),s=this.body,r=sa(this.ref);this.throttle=0,this.landed=!1,this.hold="steady",this.omega.set(0,0,0);let o=t?t.clone():new T().crossVectors(this.pos,this.vel);o.lengthSq()<1e-6&&o.set(0,1,0).applyQuaternion(this.sky.rot[this.ref]),this.keep={fixed:e,radius:n,natural:!e||r.natural&&Math.abs(n/r.radius-1)<.002,place:this.toBody(this.pos,new T),axis:o.normalize(),rate:Math.sqrt(s.gm/n)/n},this.circle(0)}circle(e){let t=this.keep;if(t.fixed){let n=Md.copy(this.sky.rot[this.ref]).invert();this.t+=e,this.sky.update(this.t),this.carried.copy(this.sky.rot[this.ref]).multiply(n),this.pos.copy(t.place).applyQuaternion(this.sky.rot[this.ref]),this.airVelocity(this.vel)}else this.t+=e,this.carried.setFromAxisAngle(t.axis,t.rate*e%(Math.PI*2)),this.pos.applyQuaternion(this.carried).addScaledVector(t.axis,-this.pos.dot(t.axis)).setLength(t.radius),this.vel.crossVectors(t.axis,this.pos).multiplyScalar(t.rate);this.quat.premultiply(this.carried).normalize(),this.fx.main*=.9,this.fx.lift*=.9,this.gForce+=(0-this.gForce)*.1,this.dynamic=0}quiet(e){return this.throttle===0&&!e.lift&&!e.side&&!e.boost&&this.mode==="main"&&this.around.density<1e-10&&this.around.agl>4e3}goHome(e){e!==this.sky.home&&(this.sky.move(e),this.skyB.move(e),this.mid.move(e),Im(e))}get sunAway(){return Sd.copy(this.pos).add(this.sky.pos[this.ref]).length()/Math.sqrt(et[this.sky.home].L)}place(e){return e.copy(this.pos).add(this.sky.pos[this.ref]).divideScalar(Cn).add(et[this.sky.home].at)}changeStar(){if(this.ref||this.pos.length()<5*149597870700)return;let e=this.place(xi),t=this.sky.home,n=t,s=this.pos.length()/Cn*.8;et.forEach((r,o)=>{let a=r.at.distanceTo(e);a<s&&(s=a,n=o)}),n!==t&&(this.pos.sub(this.sky.star(n,Yr)),this.goHome(n),this.sky.update(this.t),this.events.push({type:"star",value:n}))}changeRef(){let e=xi.copy(this.pos).add(this.sky.pos[this.ref]),t=$m(e,this.sky);t!==this.ref&&(yi[t]>yi[this.ref]&&this.pos.length()<yi[this.ref]*1.02||(this.pos.copy(e).sub(this.sky.pos[t]),this.vel.add(this.sky.vel[this.ref]).sub(this.sky.vel[t]),this.light&&this.vel.copy(this.forward).multiplyScalar(this.cruiseSpeed),this.ref=t))}turn(e,t){let n=Math.abs(t.pitch)+Math.abs(t.yaw)+Math.abs(t.roll)>.02,s=xi.set(t.pitch*hn.spin.x,-t.yaw*hn.spin.y,-t.roll*hn.spin.z),r=!0;if(n){if(this.mode==="hover"&&!t.roll){let a=os.copy(this.around.up).applyQuaternion(_i.copy(this.quat).invert()),l=t.yaw*.3*ie(this.around.vSurf/60,0,1);s.z=ie((Math.atan2(-a.x,a.y)-l)*2.2,-1,1)}}else{let a=this.holdDirection(Yr);a?this.aim(a,s):this.mode==="hover"&&this.fx.contact&&this.throttle<.02&&t.lift<=0?r=!1:this.mode==="hover"?this.level3(s):this.hold==="free"?r=!1:this.around.density>1e-9&&s.add(os.crossVectors(this.pos,this.vel).divideScalar(this.pos.lengthSq()).applyQuaternion(_i.copy(this.quat).invert()))}let o=this.fx.rcs;o.set(0,0,0);for(let a of["x","y","z"]){let l=hn.twist[a]*e,c=n||r?ie(s[a]-this.omega[a],-l,l):0;this.omega[a]+=c,o[a]=l>0?c/l:0}this.spin(e)}spin(e){let t=this.omega.length();t>1e-7&&this.quat.multiply(Md.setFromAxisAngle(os.copy(this.omega).divideScalar(t),t*e)).normalize()}aim(e,t,n){let s=os.copy(e).applyQuaternion(_i.copy(this.quat).invert()),r=Math.acos(ie(-s.z,-1,1)),o=Math.hypot(s.x,s.y),a=(h,u,f)=>Math.sign(h)*Math.min(f,Math.sqrt(2*u*.55*Math.abs(h)),Math.abs(h)*2.6),l=o>1e-6?s.y/o*r:r>1?r:0,c=o>1e-6?-s.x/o*r:0;if(t.set(a(l,hn.twist.x,hn.spin.x),a(c,hn.twist.y,hn.spin.y),0),n&&r<.5){let h=os.copy(n).applyQuaternion(_i);t.z=a(Math.atan2(-h.x,h.y),hn.twist.z,hn.spin.z*.6)}}level3(e){let t=os.copy(this.around.up).applyQuaternion(_i.copy(this.quat).invert()),n=Math.atan2(-t.x,t.y),s=Math.atan2(-t.z,Math.hypot(t.x,t.y));e.z=ie(n*2,-.9,.9),e.x=this.throttle<.02||this.around.agl<25?ie(-s*1.6,-.5,.5):0}holdDirection(e){let t=this.around.alt>4e4||!this.body.air,n=t&&this.mode==="main"?this.vel:this.around.surfaceVel;switch(this.hold){case"prograde":case"retrograde":return n.lengthSq()<.25?null:e.copy(n).normalize().multiplyScalar(this.hold==="prograde"?1:-1);case"normal":case"antinormal":return e.crossVectors(this.pos,this.vel).normalize().multiplyScalar(this.hold==="normal"?1:-1);case"out":return e.copy(this.around.up);case"in":return e.copy(this.around.up).negate();case"level":return e.copy(n.lengthSq()>100?n:this.forward),e.addScaledVector(this.around.up,-e.dot(this.around.up)),e.lengthSq()>1e-6?e.normalize():null;case"target":return this.targetDir?e.copy(this.targetDir):null;default:return null}}acc=new T;push(e,t,n,s){this.t=s,n?this.sky.update(s):this.around.agl<100&&this.sky.turn(this.ref,s);let r=this.around,o=r.up.copy(this.pos).normalize(),a=this.acc;sr(this.ref,this.pos,this.sky,a);let l=Sd.copy(a),c=this.airVelocity(xi),h=Yr.copy(this.vel).sub(c),u=os.set(0,0,0),f=t.boost?jc:1;if(this.mode==="main"){let d=t.boost?jc:this.throttle;if(this.fx.main=Rn(6,e)*(Math.min(1,d)*(.35+.65*Math.sqrt(this.limit/90))-this.fx.main)+this.fx.main,u.set(t.side*(this.mate?2:hn.sidePush),t.lift*(this.mate?2:14),-d*this.limit).applyQuaternion(this.quat),this.fx.lift=Math.abs(t.lift)*.5,t.brake){let v=this.mate?bi.copy(this.vel).sub(this.mate.vel):bi.copy(h);(this.mate||r.agl<2e4)&&u.addScaledVector(v,-ie(hn.sidePush/Math.max(v.length(),.001),0,1.5))}}else{let d=bi.set(0,0,-1).applyQuaternion(this.quat),v=Vt(this.body)?4e4:r.agl,x=this.limit*f,m=Math.max(6,25+v*1.1),p=as.copy(d).multiplyScalar((t.boost?1:this.throttle)*Math.min(x,m));p.addScaledVector(Ed.set(1,0,0).applyQuaternion(this.quat),t.side*Math.min(20,3+v*.2));let g=2.5+Math.max(0,v)*.22,b=t.lift*(t.lift>0?ie(g,2.5,260)*ie(this.limit/150,1,4):Math.min(g,Math.sqrt(60*Math.max(v,1))+2.5,Math.max(260*ie(this.limit/250,1,6),this.limit<1500?0:Math.sqrt(60*Math.max(r.agl-5e4,0)))));r.density>0&&(b=Math.max(b,-Math.cbrt(9e4/(174e-6*Math.sqrt(r.density/.9)))));let S=p.dot(o)+b,w=-(.9+Math.max(0,v-As)*.42);S<w&&(b+=w-S),p.addScaledVector(o,b);let _=this.throttle<.02&&t.lift<=0&&!t.side&&v<As+.35,y=p.sub(h).multiplyScalar(_?0:1.7),M=hn.hoverPush*(1+Math.min(2,this.limit/500))*f;y.length()>M&&y.setLength(M),_&&y.addScaledVector(o,-.6-r.g*.35),u.copy(y).sub(l),u.length()>3*M+r.g&&u.setLength(3*M+r.g);let L=Math.max(0,u.dot(d));this.fx.main+=Rn(5,e)*(ie(L/40+this.throttle*.25,0,1)-this.fx.main),this.fx.lift+=Rn(8,e)*(ie(u.dot(o)/Math.max(r.g,1)*.45+.15,.1,1)-this.fx.lift)}if(r.density=this.body.air&&this.pos.length()-this.body.radius<this.body.air.top?this.body.air.density*Math.exp(-Math.max(-this.body.air.scaleHeight,r.alt)/this.body.air.scaleHeight):0,r.density>1e-9){let d=h.length();bi.copy(h).applyQuaternion(_i.copy(this.quat).invert());let v=.5*r.density*d/hn.mass,x=ie((d/r.soundSpeed-.8)/.4,0,1);as.set(-bi.x*v*90,-bi.y*v*hn.wing*(4.2-2.4*x),-bi.z*v*(3.4+6*x+this.gear*6));let m=d/e/2;if(as.length()>m&&as.setLength(m),this.mode!=="hover"){u.add(as.applyQuaternion(this.quat));let p=ie(v*5,0,1.2)*e;d>20&&(this.omega.x+=ie(bi.y/d,-1,1)*p*-.35,this.omega.y+=ie(bi.x/d,-1,1)*p*-.6)}else u.addScaledVector(as.applyQuaternion(this.quat),Math.min(.06,6/Math.max(as.length(),1e-6)));this.dynamic=.5*r.density*d*d}else this.dynamic=0;this.groundKnown&&this.pos.length()-this.body.radius-this.g.h<45&&this.touch(e,u,h,t),a.add(u),this.gForce+=Rn(9,e)*(u.length()/Zo-this.gForce),this.vel.addScaledVector(a,e),this.pos.addScaledVector(this.vel,e)}touch(e,t,n,s){let r=this.sky.rot[this.ref],o=Ed.set(0,0,0),a=0,l=0,c=eh.copy(this.omega).applyQuaternion(this.quat),h=(d,v,x)=>{let m=bi.copy(d);m.y+=x,m.applyQuaternion(this.quat);let p=as.copy(this.pos).add(m),g=p.length();if(!this.ground(this.ref,this.toBody(p,Kr),this.g))return;let b=this.body.radius+this.g.h-g;if(b<=0)return;let S=Kr.copy(this.g.normal).applyQuaternion(r),w=Rd.copy(c).cross(m).add(n),_=-w.dot(S);_>l&&(l=_),v?a++:_>1.5&&this.damage((_-1.5)*2.2,"scrape"),b>1.2&&this.pos.addScaledVector(S,b-1.2);let y=v?55:90,M=v?11:13,L=Math.max(0,Math.min(b,.8)*y+_*M),C=S.multiplyScalar(L),D=w.addScaledVector(this.g.normal.clone().applyQuaternion(r),_),F=D.length();F>1e-4&&C.addScaledVector(D,-Math.min(L*.85,F/e*.3)/F),t.add(C),o.add(m.cross(C))},u=(1-this.gear)*1.5;if(this.gear>.6)for(let d of hn.feet)h(d,!0,u);for(let d of hn.hull)h(d,!1,0);l>9&&this.damage((l-9)*4.5,"touchdown"),l>38&&!this.invincible&&this.crash(`The ship hit the ground at ${Math.round(l)} m/s.`),a||l>0?(this.fx.contact===0&&l>.25&&this.events.push({type:"touchdown",value:l}),this.fx.contact=1,o.applyQuaternion(_i.copy(this.quat).invert()),this.omega.x+=o.x*e*.022,this.omega.y+=o.y*e*.012,this.omega.z+=o.z*e*.03,this.omega.multiplyScalar(1-2.2*e)):this.fx.contact=0;let f=a>=2&&this.throttle<.02&&s.lift<=0&&!s.side&&!s.boost&&n.length()<.45&&this.omega.length()<.08;this.still=f?this.still+e:0,this.still>.35&&this.park(),this.ground(this.ref,this.toBody(this.pos,Kr),this.g)}park(){this.landed=!0,this.still=0,this.sky.update(this.t),_i.copy(this.sky.rot[this.ref]).invert(),this.parkPos.copy(this.pos).applyQuaternion(_i),this.parkQuat.copy(_i).multiply(this.quat),this.omega.set(0,0,0)}parked(e,t){let n=this.sky.rot[this.ref],s=this.carried.copy(n).invert().clone();if(this.t+=e,this.sky.update(this.t),this.carried.copy(n).multiply(s),this.ground(this.ref,this.parkPos,this.g)){let r=this.body.radius+this.g.h+As,o=this.parkPos.length();this.parkPos.multiplyScalar(1+(r-o)*(Math.abs(r-o)<60?.2:1)/o);let a=this.g.normal,l=xi.set(0,1,0).applyQuaternion(this.parkQuat);l.angleTo(a)<.7&&this.parkQuat.premultiply(Md.setFromUnitVectors(l,Yr.copy(l).lerp(a,.1).normalize())).normalize()}this.pos.copy(this.parkPos).applyQuaternion(n),this.quat.copy(n).multiply(this.parkQuat),this.airVelocity(this.vel),this.fx.main+=(0-this.fx.main)*.1,this.fx.lift+=(0-this.fx.lift)*.1,this.fx.rcs.set(0,0,0),this.gForce+=.1*(this.around.g/Zo-this.gForce),this.fx.contact=1,(t.lift>0||this.throttle>.02||t.boost)&&(this.landed=!1,this.mode!=="hover"&&t.lift>0&&(this.mode="hover"),this.pos.addScaledVector(this.around.up,.02),this.events.push({type:"liftoff",value:0}))}skyB=new ws;mid=new ws;coast(e){this.fx.main*=.9,this.fx.lift*=.9,this.gForce+=(0-this.gForce)*.1,this.dynamic=0;let t=this.t;this.sky.update(t);let n=e>2;n&&this.skyB.update(t+e);let s=0,r=this.body.kind==="star"?0:this.body.radius+(this.body.air?this.body.air.top:9e3);for(;s<e-1e-9;){let o=this.pos.length(),a=Math.min(e-s,Math.max(.05,.012*Math.sqrt(o*o*o/this.body.gm))),l=c=>{if(!n)return this.sky;let h=(s+a*c)/e;for(let u=0;u<ee.length;u++)this.mid.pos[u].lerpVectors(this.sky.pos[u],this.skyB.pos[u],h);return this.mid};if(sr(this.ref,this.pos,l(0),wd),sr(this.ref,bi.copy(this.pos).addScaledVector(this.vel,a/2),l(.5),Td),eh.copy(this.vel).addScaledVector(wd,a/2),sr(this.ref,as.copy(this.pos).addScaledVector(eh,a/2),l(.5),Ad),Kr.copy(this.vel).addScaledVector(Td,a/2),sr(this.ref,Ed.copy(this.pos).addScaledVector(Kr,a),l(1),Ym),Rd.copy(this.vel).addScaledVector(Ad,a),this.pos.addScaledVector(this.vel,a/6).addScaledVector(eh,a/3).addScaledVector(Kr,a/3).addScaledVector(Rd,a/6),this.vel.addScaledVector(wd,a/6).addScaledVector(Td,a/3).addScaledVector(Ad,a/3).addScaledVector(Ym,a/6),s+=a,this.t=t+s,this.pos.length()<r)break}}get react(){return this.mode==="star"?1.4:2.6}atEdge=!1;cruise(e,t,n){this.turn(e,n);let s=Math.max(1,Math.ceil(t)),r=e*t/s;for(let o=0;o<s;o++){let a=xi.set(0,0,-1).applyQuaternion(this.quat),l=n.boost?jc:this.throttle,c=1/0;this.limitedBy=null;let h=Yr.copy(this.pos).add(this.sky.pos[this.ref]);for(let b=0;b<ee.length;b++){let S=ee[b],w=os.copy(h).sub(this.sky.pos[b]),_=w.length(),y=_-S.radius,M=w.dot(a)/Math.max(_,1),L=this.react*(M>0?1-.72*M:1),C=Vt(S)?Math.max(y/L,Math.min(S.radius*.06,Math.max(S.radius*.002,_/L))):Math.max(1500,y/L);C<c&&(c=C,this.limitedBy=S.name)}let u=this.place(Sd),f=u.length(),d=this.atEdge;if(this.atEdge=!1,f>na-6){let b=u.dot(a)/f,S=(na-f)*Cn;if(b>.02){let w=Math.max(0,S/this.react/b);w<c&&(c=w,this.limitedBy=rr),this.atEdge=S<.05*Cn,this.atEdge&&!d&&this.events.push({type:"edge",value:0})}}let v=this.limit*l,x=Math.max(1,Math.min(v,c*(n.boost?jc:1)));v<=c&&(this.limitedBy=null);let m=x>this.cruiseSpeed?1.5:3.2;this.cruiseSpeed=Math.max(1,this.cruiseSpeed)*Math.pow(x/Math.max(1,this.cruiseSpeed),Rn(m,r)),x<=1.01&&this.cruiseSpeed<30&&(this.cruiseSpeed=0),this.vel.copy(a).multiplyScalar(this.cruiseSpeed),this.pos.addScaledVector(this.vel,r).addScaledVector(this.ride,r),this.t+=r;let p=this.body.radius+this.cruiseFloor(this.body)*.8,g=this.pos.length();if(!Vt(this.body)&&g<p){this.pos.setLength(p),this.sky.update(this.t),this.measure(),this.mode="main",this.throttle=0,this.leaveCruise(),this.events.push({type:"mode",value:1});break}}this.fx.main+=(ie(.4+.5*this.throttle,0,1)-this.fx.main)*.1,this.fx.lift*=.9,this.gForce+=(0-this.gForce)*.1,this.dynamic=0}warm(e){let t=this.around,n=this.light?0:t.vSurf;if(this.heat=t.density>0?174e-6*Math.sqrt(t.density/.9)*n*n*n:0,t.depth){this.skin+=(t.depth.kelvin-this.skin)*Rn(.5,Math.min(e,5)),!this.invincible&&(this.body.kind==="star"||t.depth.bar>50)&&this.crash(this.body.kind==="star"?`The ship evaporated in ${ri()}.`:`${this.body.name}'s air crushed the ship. There is no ground here to land on.`);return}this.skin=Math.min(this.skin,3e3);let s=Math.max(this.sunAway,1e6),r=3828e23/(4*Math.PI*s*s)*.09,o=Math.pow((this.heat+r+90)/(.85*567e-10),.25);this.skin+=(o-this.skin)*Rn(o>this.skin?.5:.12,Math.min(e,5));let a=t.surfaceVel.lengthSq()>1?Yr.copy(t.surfaceVel).normalize().dot(os.set(0,-1,0).applyQuaternion(this.quat)):0,l=1450+850*ie(a*1.7+.15,0,1);this.skin>l&&!this.invincible&&(this.hullHealth-=(this.skin-l)/100*1.2*Math.min(e,1),this.events.push({type:"heat",value:this.skin}),this.hullHealth<=0&&this.crash("The hull burned through. Keep the dark belly towards the flow, and slow down higher up."))}damage(e,t){this.invincible||(this.hullHealth-=e,t==="scrape"&&this.events.push({type:t,value:e}),this.hullHealth<=0&&this.crash("The hull broke apart on the ground."))}crash(e){this.crashed||this.invincible||(this.crashed=e,this.hullHealth=0,this.events.push({type:"crash",value:1}))}},As=3.03;var Km={off:"",climb:"Climbing",turn:"Turning",travel:"Travelling",approach:"Approaching",descend:"Coming down",land:"Landing",orbit:"Entering orbit",brake:"Slowing down"},nh=i=>(i.kind==="body"||i.kind==="orbit")&&i.star||0,zi=(i,e,t)=>e.body===t&&(t!==0||nh(e)===i.sky.home),ls=i=>i.body?ee[i.body].radius:Lm(nh(i)),In=new T,qb=new T,un=new T,ra=new T,Jr=class i{phase="off";goal=null;here=!1;message=null;ship;constructor(e){this.ship=e}get on(){return this.phase!=="off"}stop(e=null){this.phase="off",this.here=!1,this.message=e,this.ship.ride.set(0,0,0)}static locate(e,t,n){return n.copy(e.sky.pos[t.body]).sub(e.sky.pos[e.ref]).sub(e.pos),!t.body&&nh(t)!==e.sky.home&&n.add(e.sky.star(nh(t),un)),t.kind==="orbit"?n.add(i.gate(e,t,un)).length():t.kind==="station"&&e.mate?n.copy(e.mate.pos).sub(e.pos).length():(t.kind==="site"&&n.add(Oi(t.site.lat,t.site.lon,un).applyQuaternion(e.sky.rot[t.body]).multiplyScalar(ee[t.body].radius+(t.body===e.ref?e.around.alt-e.around.agl:0))),n.length())}static gate(e,t,n){return t.axis?(n.copy(e.pos).add(e.sky.pos[e.ref]).sub(e.sky.pos[t.body]),n.addScaledVector(t.axis,-n.dot(t.axis)),n.lengthSq()<1&&n.set(1,0,0).cross(t.axis),n.setLength(t.radius)):Oi(t.lat,t.lon,n).applyQuaternion(e.sky.rot[t.body]).multiplyScalar(t.radius)}drive="super";goTo(e){let t=this.ship;if(t.crashed)return null;if(this.goal=e,this.here=!1,this.drive=i.locate(t,e,In)>.02*Cn?"star":Bi(t.mode)?t.mode:"super",e.kind==="orbit"&&!Vt(ee[e.body])&&e.radius<ee[e.body].radius+t.cruiseFloor(ee[e.body]))return"That orbit is too low.";let n=ee[e.body];return e.kind==="body"&&zi(t,e,t.ref)&&!t.landed&&t.around.alt<n.radius*1.2&&!t.light?t.mode==="hover"||t.around.alt<t.cruiseFloor(n)?(this.phase="climb",null):`You are already at ${e.name}.`:(this.phase=t.canCruise()?"climb":"turn",this.phase==="turn"&&t.mode==="hover"&&Vt(t.body)&&t.setMode(this.drive),e.kind==="site"&&e.body===t.ref&&t.around.alt<Math.max(6e4,n.radius*.1)&&i.locate(t,e,In)<6e4&&(this.phase="descend"),null)}landHere(){let e=this.ship;if(e.landed)return"You are already on the ground.";if(e.body.kind!=="rock")return`${e.body.name} has no ground to land on.`;if(e.light||e.around.alt>Math.max(6e4,e.body.radius*.1)){let[n,s]=Ts(e.toBody(e.pos,new T));return this.goTo(dn({id:"here",name:e.body.name,body:e.body.id,lat:n,lon:s,note:""}))}let t=e.setMode("hover");return t||(this.here=!0,this.goal=null,this.phase="land",null)}point(e,t,n){let s=this.ship,r=qb;return s.aim(e,r,n),t.pitch=r.x/.75,t.yaw=-r.y/.5,t.roll=-r.z/1.5,Math.abs(t.pitch)+Math.abs(t.yaw)+Math.abs(t.roll)<.021&&(t.yaw=.021),ra.set(0,0,-1).applyQuaternion(s.quat).angleTo(e)}course(e,t){let n=this.ship,s=i.locate(n,e,t);t.divideScalar(s);for(let r=0;r<ee.length;r++){let o=ee[r],a=zi(n,e,r);un.copy(n.sky.pos[r]).sub(n.sky.pos[n.ref]).sub(n.pos);let l=un.length(),c=o.radius*(r===0?a?1.3:2.5:1.12)+(a?0:3e4);if(a&&e.kind==="body"||l>s*1.001+(a?o.radius:0))continue;un.divideScalar(l);let h=l>c?Math.asin(c/l):Math.PI/2+.12,u=t.angleTo(un);if(!(a&&u<h&&s<l)&&u<h){let f=ra.copy(t).addScaledVector(un,-t.dot(un));f.lengthSq()<1e-10&&f.set(0,1,0).cross(un),t.copy(un).multiplyScalar(Math.cos(h)).addScaledVector(f.normalize(),Math.sin(h))}}return s}update(e){let t=this.ship;if(!this.on)return;if(t.crashed)return this.stop();let n=this.goal;switch(this.phase){case"climb":{if(!t.canCruise()||!t.landed&&t.mode==="main"&&t.around.alt>t.cruiseFloor(t.body)){this.phase="turn";break}if(t.landed){e.lift=1;break}if(t.mode!=="hover"){let o=t.setMode("hover");if(o)return this.stop(o)}if(t.level.hover=Si.hover.length,t.gearDown=t.around.agl<60,t.around.agl<250){e.lift=1,t.throttle=0;break}let r=this.point(In.copy(t.around.up).addScaledVector(ra.set(0,0,-1).applyQuaternion(t.quat).addScaledVector(t.around.up,-ra.dot(t.around.up)).normalize(),.35).normalize(),e);t.throttle=r<.5?1:0,e.lift=r<.5?0:1;break}case"turn":{if(!n)return this.stop();if(t.mode==="hover"&&!Vt(t.body)&&t.setMode("main"),t.throttle=0,this.course(n,In),this.point(In,e)<.06){if(t.setMode(this.drive)){this.phase="climb";break}this.phase="travel"}break}case"travel":{if(!n)return this.stop();if(!t.light)return this.stop("Light drive switched off.");let s=this.course(n,In),r=this.point(In,e);t.level[t.mode]=Si[t.mode].length;let o=ls(n),a=6e5/t.limit;if(t.throttle=r>.35?a:r>.05?.2:1,n.kind==="body"&&ee[n.body].id==="saturn"&&s<o*400){let l=un.set(0,1,0).applyQuaternion(t.sky.rot[n.body]),c=l.dot(t.sky.pos[n.body])<0?1:-1,h=new T().copy(t.pos).add(t.sky.pos[t.ref]).sub(t.sky.pos[n.body]);h.addScaledVector(l,-h.dot(l)).normalize().addScaledVector(l,c*.42).normalize().multiplyScalar(o*3.1);let u=h.add(t.sky.pos[n.body]).sub(t.sky.pos[t.ref]).sub(t.pos),f=u.length(),d=this.point(u.divideScalar(f),e);t.throttle=d>.35?a:Math.min(1,Math.max(2e3,f/t.react)/t.limit),f<o*.02&&(this.arrive(),t.hold="in",this.stop("Arrived at Saturn. You are in orbit above the rings."))}else if(n.kind==="body"){let l=o+Math.max(t.cruiseFloor(ee[n.body])*1.6,o*(ee[n.body].kind==="star"?.8:.32)),c=s-l,h=Math.max(400,c/t.react);t.throttle=Math.min(t.throttle,h/t.limit),(c<Math.max(1500,o*.004)||t.around.alt+o<l&&zi(t,n,t.ref))&&(this.arrive(),this.stop(`Arrived at ${n.name}. You are in orbit.`))}else if(n.kind==="orbit")!n.axis&&t.ref===n.body&&s<n.radius&&t.ride.crossVectors(t.sky.omega[n.body],i.gate(t,n,un)),t.throttle=Math.min(t.throttle,Math.max(300,s/t.react)/t.limit),s<Math.max(400,n.radius*2e-5)&&t.ref===n.body&&(t.setMode("main"),t.pos.copy(i.gate(t,n,un)),t.startKeep(!n.axis,n.axis),n.axis||(t.hold="in"),this.stop(n.axis?`In orbit around ${ee[n.body].name}.`:`Holding still above one place on ${ee[n.body].name}.`));else if(n.kind==="station"){let l=t.mate;if(!l){if(t.ref===n.body&&t.around.alt<3e6)return this.stop("The station is out of reach.");t.throttle=Math.min(t.throttle,Math.max(400,s-75e5)/t.react/t.limit);break}t.ride.copy(l.vel);let c=s-420;t.throttle=Math.min(t.throttle,Math.max(12,c/t.react)/t.limit),c<15&&(t.setMode("main"),t.vel.copy(l.vel),this.stop("You are beside the station and moving with it. Dock by hand."))}else if(t.ref===n.body){let l=t.cruiseFloor(ee[n.body]),c=Oi(n.site.lat,n.site.lon,un).applyQuaternion(t.sky.rot[n.body]).multiplyScalar(o+l*1.25).sub(t.pos),h=c.length();if(h<Math.max(o*1.5,l*6)){c.divideScalar(h);let u=this.point(c,e),f=Math.max(300,h/t.react);t.throttle=u>.5?a:Math.min(1,f/t.limit)}if(h<Math.max(2500,l*.12)||t.around.alt<l*1.3&&h<l*1.5){t.setMode("main"),t.vel.copy(t.airVelocity(un));let u=t.setMode("hover");if(u)return this.stop(u);this.phase="descend"}}break}case"descend":case"land":this.landing(e,n);break;default:this.stop()}}keepOrbit=!0;arrive(){this.ship.setMode("main"),this.keepOrbit&&this.ship.startKeep(!1)}flatTo(e){i.locate(this.ship,e,In);let t=this.ship.around.up;return In.addScaledVector(t,-In.dot(t)).length()}landing(e,t){let n=this.ship,s=n.around.up,r=n.around.agl;if(n.landed){if(!this.here&&t&&this.flatTo(t)>60){e.lift=1;return}return this.stop(this.here||!t?"Touchdown.":`Touchdown at ${t.name}.`)}if(n.mode!=="hover"){let l=n.setMode("hover");if(l)return this.stop(l)}n.level.hover=Si.hover.length,r<220&&(n.gearDown=!0);let o=0;In.set(0,0,0),!this.here&&t&&(o=this.flatTo(t));let a=ra.set(0,0,-1).applyQuaternion(n.quat);if(o>60){let l=In.divideScalar(o),c=Math.acos(ie(a.clone().addScaledVector(s,-a.dot(s)).normalize().dot(l),-1,1));this.point(l,e,s);let h=Math.min(2e3,Math.sqrt(18*o)*.8,20+r*.9);n.throttle=c<.4?ie(h/Math.min(n.limit,Math.max(6,25+r*1.1)),0,1):0;let u=Math.max(40,Math.min(o*.5,6e4));e.lift=ie((u-r)/Math.max(60,u*.35),-1,.7),r<0&&(e.lift=1)}else{if(n.throttle=0,o>1.5){let l=un.set(1,0,0).applyQuaternion(n.quat);e.side=ie(In.dot(l)/12*1,-1,1);let c=In.dot(a);n.throttle=ie(c/14,0,1)*ie(6/Math.min(n.limit,Math.max(6,25+r*1.1)),0,1),c<-4&&r>12&&this.point(In.clone().normalize(),e,s)}r<As+.8&&(e.side=0,n.throttle=0),e.lift=r>As+.3?-1:0}}},cs=i=>({kind:"body",body:0,star:i,name:et[i].name}),sn=i=>i==="sun"?cs(0):{kind:"body",body:ht[i],name:ee[ht[i]].name},dn=i=>({kind:"site",body:ht[i.body],name:i.name,site:i});function Cd(i,e,t){let n=sa(i);return{kind:"orbit",body:i,name:`${ee[i].name}, fixed orbit`,radius:n.radius,lat:n.natural?0:e,lon:t}}function Jm(i,e,t,n){let s=new T(0,1,0).applyQuaternion(i.sky.rot[e]),r=new T().copy(i.pos).add(i.sky.pos[i.ref]).sub(i.sky.pos[e]),o=s;return n==="poles"&&(o=r.clone().cross(s)),n==="here"&&(o=r.clone().cross(i.ref===e&&i.vel.lengthSq()>1?i.vel:i.forward),o.dot(s)<0&&i.around.vSurf<100&&o.negate()),o.lengthSq()<1e-6*r.lengthSq()&&(o=s),{kind:"orbit",body:e,star:e?void 0:i.sky.home,name:`${ee[e].name}, orbit`,radius:ee[e].radius+t,lat:0,lon:0,axis:o.normalize()}}var Wn=[{id:"apollo17",name:"Taurus-Littrow",body:"moon",lat:20.1905,lon:30.7723,note:"Apollo 17, 1972. The last people on the Moon worked in this valley.",base:!0},{id:"apollo11",name:"Tranquility Base",body:"moon",lat:.6741,lon:23.473,note:"Apollo 11, 1969. The first footprints on another world."},{id:"hadley",name:"Hadley Rille",body:"moon",lat:26.1322,lon:3.6339,note:"Apollo 15, 1971. A lava channel 300 m deep below 4 km mountains."},{id:"tycho",name:"Tycho crater",body:"moon",lat:-43.05,lon:-11,note:"An 85 km crater with a 1.6 km mountain in the middle."},{id:"copernicus",name:"Copernicus crater",body:"moon",lat:9.3,lon:-20.2,note:"Terraced walls almost 4 km high."},{id:"ksc",name:"Cape Canaveral",body:"earth",lat:28.6084,lon:-80.6043,note:"Launch Complex 39A, where Apollo 11 left for the Moon.",base:!0},{id:"algiers",name:"Algiers",body:"earth",lat:36.72,lon:3.09,note:"The white city on the Mediterranean coast."},{id:"lagos",name:"Lagos",body:"earth",lat:6.5,lon:3.35,note:"The largest city in Africa, on the Gulf of Guinea."},{id:"eclipse",name:"Eclipse path, Spain",body:"earth",lat:42.6,lon:-4.4,note:"In the middle of the Moon's shadow on 12 August 2026."},{id:"everest",name:"Mount Everest",body:"earth",lat:27.96,lon:86.83,note:"The highest mountain on Earth, 8,849 m."},{id:"canyon",name:"Grand Canyon",body:"earth",lat:36.1,lon:-112.09,note:"Carved 1.8 km deep by the Colorado River."},{id:"richat",name:"Eye of the Sahara",body:"earth",lat:21.124,lon:-11.4,note:"Rings of rock 40 km wide that astronauts use as a landmark."},{id:"jezero",name:"Jezero crater",body:"mars",lat:18.4447,lon:77.4508,note:"The Perseverance rover landed here in 2021, beside an ancient river delta.",base:!0},{id:"gale",name:"Gale crater",body:"mars",lat:-4.5895,lon:137.4417,note:"The Curiosity rover landed here in 2012, at the foot of Mount Sharp."},{id:"olympus",name:"Olympus Mons",body:"mars",lat:18.35,lon:-133.1,note:"The summit crater of the tallest volcano known, 21 km up."},{id:"valles",name:"Valles Marineris",body:"mars",lat:-9.8,lon:-71.5,note:"A canyon up to 7 km deep and as long as the United States is wide."},{id:"occator",name:"Occator crater",body:"ceres",lat:19.6,lon:-120.7,note:"Bright salt left behind by brine from below."},{id:"pluto",name:"Sputnik Planitia",body:"pluto",lat:24,lon:176,note:"A glacier of frozen nitrogen: the heart of Pluto."}],oi=i=>Wn.find(e=>e.id===i);var jm=new Float64Array(1),Zm=new Int32Array(jm.buffer);function e0(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t=i.getIndex(),n=Object.values(i.attributes),s=0;for(let _ of n)s+=_.itemSize;let r=n.length>0?n[0].count:0,o=t?t.count:r,a=e*.5,l=Math.pow(10,Math.log10(1/e)),c=a*l,h=new Float64Array(r*s),u=0;for(let _ of n){let y=_.itemSize;for(let M=0;M<r;M++)for(let L=0;L<y;L++){let C=Math.trunc(_.getComponent(M,L)*l+c)+0;h[M*s+u+L]=C===C?C:.5}u+=y}let f=1;for(;f<r*2;)f<<=1;let d=f-1,v=new Uint32Array(f).fill(4294967295),x=new Uint32Array(r).fill(4294967295),m=new Uint32Array(r),p=new Uint32Array(o),g=0;for(let _=0;_<o;_++){let y=t?t.getX(_):_,M=x[y];if(M===4294967295){let L=y*s,C=-2128831035;for(let F=0;F<s;F++)jm[0]=h[L+F],C^=Zm[0]^Zm[1],C=Math.imul(C,2654435761),C^=C>>>16;C=Math.imul(C,2246822507),C^=C>>>13,C=Math.imul(C,3266489909),C^=C>>>16;let D=C&d;for(;;){let F=v[D];if(F===4294967295){m[g]=y,M=g++,v[D]=y;break}let P=F*s,U=!0;for(let z=0;z<s;z++)if(h[P+z]!==h[L+z]){U=!1;break}if(U){M=x[F];break}D=D+1&d}x[y]=M}p[_]=M}let b=m.subarray(0,g),S=new Map,w=i.clone();for(let _ in i.attributes)w.setAttribute(_,Qm(i.attributes[_],b,S));for(let _ in i.morphAttributes)w.morphAttributes[_]=i.morphAttributes[_].map(y=>Qm(y,b,S));return w.setIndex(g>65535?new Ys(p.buffer,1):new $s(p,1)),w}function Qm(i,e,t=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,o=n?t.get(s):void 0;if(o===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let h=0;h<r;h++)l[c*r+h]=s.array[e[c]*r+h];o=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),o.setUsage(s.usage),n&&t.set(s,o)}let a=n?new i.constructor(o,i.itemSize,i.offset,i.normalized):o;return a.name=i.name,n||(a.gpuType=i.gpuType),a}function Es(i,e,t,n){let s=Math.imul(i,668265261)^Math.imul(e,374761393)^Math.imul(t,2654435761)^Math.imul(n,2246822507);return s=Math.imul(s^s>>>15,739982445),s=Math.imul(s^s>>>12,695872825),(s^s>>>15)>>>0}var Xb=[1,-1,1,-1,1,-1,1,-1,0,0,0,0,1,-1,0,0],$b=[1,1,-1,-1,0,0,0,0,1,-1,1,-1,1,1,-1,-1],Yb=[0,0,0,0,1,1,-1,-1,1,1,-1,-1,0,0,1,-1],Rs=(i,e,t,n)=>(i&=15,Xb[i]*e+$b[i]*t+Yb[i]*n);function Pd(i,e,t,n){let s=Math.floor(i),r=Math.floor(e),o=Math.floor(t);i-=s,e-=r,t-=o;let a=i*i*i*(i*(i*6-15)+10),l=e*e*e*(e*(e*6-15)+10),c=t*t*t*(t*(t*6-15)+10),h=Rs(Es(s,r,o,n),i,e,t),u=Rs(Es(s+1,r,o,n),i-1,e,t),f=Rs(Es(s,r+1,o,n),i,e-1,t),d=Rs(Es(s+1,r+1,o,n),i-1,e-1,t),v=Rs(Es(s,r,o+1,n),i,e,t-1),x=Rs(Es(s+1,r,o+1,n),i-1,e,t-1),m=Rs(Es(s,r+1,o+1,n),i,e-1,t-1),p=Rs(Es(s+1,r+1,o+1,n),i-1,e-1,t-1),g=h+(u-h)*a,b=f+(d-f)*a,S=v+(x-v)*a,w=m+(p-m)*a,_=g+(b-g)*l;return _+(S+(w-S)*l-_)*c}function oa(i){let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Zr=[[[1,0,0],[0,0,-1],[0,1,0]],[[-1,0,0],[0,0,1],[0,1,0]],[[0,1,0],[1,0,0],[0,0,-1]],[[0,-1,0],[1,0,0],[0,0,1]],[[0,0,1],[1,0,0],[0,1,0]],[[0,0,-1],[-1,0,0],[0,1,0]]],Ut=32,Mi=65;function ih(i,e,t,n){let[s,r,o]=Zr[i],a=Math.tan(e*Math.PI/4),l=Math.tan(t*Math.PI/4),c=1/Math.sqrt(1+a*a+l*l);return n[0]=(s[0]+a*r[0]+l*o[0])*c,n[1]=(s[1]+a*r[1]+l*o[1])*c,n[2]=(s[2]+a*r[2]+l*o[2])*c,n}function t0(i,e,t,n){let s=Math.abs(i),r=Math.abs(e),o=Math.abs(t),a=s>=r&&s>=o?i>0?0:1:r>=o?e>0?2:3:t>0?4:5,[l,c,h]=Zr[a],u=i*l[0]+e*l[1]+t*l[2];return n[0]=Math.atan((i*c[0]+e*c[1]+t*c[2])/u)*4/Math.PI,n[1]=Math.atan((i*h[0]+e*h[1]+t*h[2])/u)*4/Math.PI,a}var Qr=(i,e)=>i*Math.PI/2/2**e;var qn=`
#include <common>
#include <logdepthbuf_pars_vertex>
`,Xn=`
#include <logdepthbuf_vertex>
`,Nn=`
#include <common>
#include <logdepthbuf_pars_fragment>
`,$n=`
#include <logdepthbuf_fragment>
`,aa=`
uniform float uNear, uFar, uLogDepth;
float viewDepth(float d){
  if (uLogDepth > 0.) return d >= 1. ? 1e20 : exp2(d * 2. / uLogDepth) - 1.;
  return d <= 0. ? 1e20 : uNear * uFar / (uNear + d * (uFar - uNear));
}
`,n0=`
uniform float uNear, uFar, uLogDepth; uniform vec3 uFwd;
void writeDepth(vec3 p){
  float z = max(dot(p, uFwd), uNear);
  gl_FragDepth = uLogDepth > 0. ? log2(z + 1.) * uLogDepth * .5 : uNear * (uFar - z) / (z * (uFar - uNear));
}
`,Yt=`
float hash12(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float hash13(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
vec3 hash33(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
float vnoise(vec3 p){
  vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(mix(hash13(i), hash13(i + vec3(1,0,0)), f.x), mix(hash13(i + vec3(0,1,0)), hash13(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(hash13(i + vec3(0,0,1)), hash13(i + vec3(1,0,1)), f.x), mix(hash13(i + vec3(0,1,1)), hash13(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float fbm(vec3 p){ float a = .5, s = 0.; for (int i = 0; i < 5; i++) { s += a * vnoise(p); p = p * 2.03 + 17.1; a *= .5; } return s; }
`,Vi=`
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
`,sh=`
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
`,rh=`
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
`,i0=`
out vec2 vUv;
void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }
`,or="uniform vec3 uTint; uniform vec4 uHot; vec3 star(vec3 c){ return mix(c * uTint, dot(c, vec3(.3, .5, .2)) * uHot.rgb, uHot.a); }";var Un="assets/",oh=8192,s0=i=>{oh=i};async function ar(i,e,t=!1){let n=await fetch(e);if(!n.ok)throw new Error(`Could not load ${e}`);let s=await n.blob(),r=await createImageBitmap(s,{colorSpaceConversion:"none",premultiplyAlpha:"none"});if(r.width>oh){let o=await createImageBitmap(r,{resizeWidth:oh,resizeHeight:Math.round(r.height*oh/r.width),resizeQuality:"high"});r.close(),r=o}i.image=r,i.format=t?Wr:zt,i.needsUpdate=!0}function lr(i){let e=new rn(Object.assign(document.createElement("canvas"),{width:1,height:1}));return e.flipY=!1,e.wrapS=Xs,e.wrapT=An,e.minFilter=si,e.magFilter=Mt,e.anisotropy=8,e.colorSpace=i?qt:Hn,e.premultiplyAlpha=!1,e}function cr(i,e,t,n,s=!1){let r=new es(i,e,t,zt,En);return r.wrapS=r.wrapT=n?Xs:An,r.minFilter=si,r.magFilter=Mt,r.generateMipmaps=!0,r.anisotropy=8,s&&(r.colorSpace=qt),r.needsUpdate=!0,r}var Gi=(i,e,t,n=255,s=!1)=>cr(new Uint8Array([i,e,t,n]),1,1,!0,s);function Kb(i,e,t){let n=new Float32Array(e*e).map(()=>t()),s=new Float32Array(i*i);for(let r=0;r<i;r++)for(let o=0;o<i;o++){let a=o/i*e,l=r/i*e,c=Math.floor(a),h=Math.floor(l),u=a-c,f=l-h;u=u*u*(3-2*u),f=f*f*(3-2*f);let d=(c+1)%e,v=(h+1)%e;s[r*i+o]=(n[h*e+c]*(1-u)+n[h*e+d]*u)*(1-f)+(n[v*e+c]*(1-u)+n[v*e+d]*u)*f}return s}function r0(i=512){let e=oa(77),t=new Float32Array(i*i),n=new Float32Array(i*i).fill(.5);for(let o=4,a=.3;o<=i/2;o*=2,a*=.62){let l=Kb(i,o,e);for(let c=0;c<t.length;c++)t[c]+=(l[c]-.5)*a,n[c]+=(l[c]-.5)*a*.55}let s=(o,a,l,c,h)=>{for(let u=0;u<o;u++){let f=e()*i,d=e()*i,v=a+(l-a)*e()**4,x=h*(e()-.35),m=.75+e()*.5;for(let p=Math.floor(-v*1.6);p<=v*1.6;p++)for(let g=Math.floor(-v*1.6);g<=v*1.6;g++){let b=Math.hypot(g*m,p/m)/v;if(b>1.5)continue;let S=(Math.floor(d+p)+i)%i*i+(Math.floor(f+g)+i)%i;t[S]+=c(b,v),b<1&&(n[S]+=x*(1-b*b))}}};s(260,5,26,(o,a)=>(o<1?-(1-o*o)*.1:(1.5-o)*.05)*Math.min(1,a/14),.02),s(2600,1.2,7,(o,a)=>o<1?Math.sqrt(1-o*o)*.035*a:0,.3);let r=new Uint8Array(i*i*4);for(let o=0;o<i;o++)for(let a=0;a<i;a++){let l=o*i+a,c=t[o*i+(a+1)%i]-t[o*i+(a+i-1)%i],h=t[(o+1)%i*i+a]-t[(o+i-1)%i*i+a],u=7,f=1/Math.hypot(c*u,h*u,1);r[l*4]=127.5-127.5*c*u*f,r[l*4+1]=127.5-127.5*h*u*f,r[l*4+2]=Math.max(0,Math.min(255,n[l]*255)),r[l*4+3]=Math.max(0,Math.min(255,127.5+t[l]*200))}return cr(r,i,i,!0)}var fn=class{pos=[];nor=[];uv=[];tint=[];surf=[];idx=[];c=new Fe;v=new T;n3=new Ue;add(e,t,n=new Ee){let s=e.getAttribute("position"),r=e.getAttribute("normal"),o=e.getAttribute("uv"),a=this.pos.length/3;this.n3.getNormalMatrix(n),this.c.set(t.color);let l=n.determinant()<0;for(let u=0;u<s.count;u++)this.v.fromBufferAttribute(s,u).applyMatrix4(n),this.pos.push(this.v.x,this.v.y,this.v.z),this.v.fromBufferAttribute(r,u).applyMatrix3(this.n3).normalize(),this.nor.push(this.v.x,this.v.y,this.v.z),this.uv.push(o?o.getX(u):0,o?o.getY(u):0),this.tint.push(this.c.r,this.c.g,this.c.b),this.surf.push(t.rough??.6,t.metal??0,t.glow??0,t.lamp??0);let c=e.index,h=c?c.count:s.count;for(let u=0;u<h;u+=3){let f=a+(c?c.getX(u):u),d=a+(c?c.getX(u+1):u+1),v=a+(c?c.getX(u+2):u+2);l?this.idx.push(f,v,d):this.idx.push(f,d,v)}return this}build(){let e=new at,t=(n,s)=>new Ze(new Float32Array(n),s);return e.setAttribute("position",t(this.pos,3)),e.setAttribute("normal",t(this.nor,3)),e.setAttribute("uv",t(this.uv,2)),e.setAttribute("tint",t(this.tint,3)),e.setAttribute("surf",t(this.surf,4)),e.setIndex(this.idx),e}},Jb=`
${qn}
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
  ${Xn}
}`,Zb=`
precision highp float;
${Nn}
in vec3 vW, vN, vTint, vP; in vec4 vSurf; in vec2 vUv;
out vec4 frag;
uniform sampler2D tPaint, tSurf;
uniform vec3 uSunDir, uSunLight, uSunRaw, uUp, uGround, uInside, uAround; // uAround: glow of the fluid when flying inside a world
uniform vec4 uCap;      // world below: cosine of its edge, light bounce, inside air, near-shadow on
uniform vec4 uGlow;
uniform vec3 uLampPos, uLampDir; uniform float uLampOn;
${Vi}
${rh}
float shipShadow(vec3 w, vec3 N, float sl){
  if (uCap.w < .5) return 1.;
  if (uShadowInfo.x > .5) return sunShadow(w, N, sl);
  vec3 p = (uShadowM[0] * vec4(w + N * uShadowSize.x * uShadowInfo.z * (1.2 + 2.2 * sl), 1.)).xyz, e = abs(p - .5);
  return max(e.x, e.y) > .485 ? 1. : shadowTap(tShadow0, p, 2e-5);
}
void main(){
  ${$n}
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
}`;function o0(i,e){return{...i,...e,uSunDir:{value:new T(1,0,0)},uSunLight:{value:new Fe},uSunRaw:{value:new Fe},uUp:{value:new T(0,1,0)},uGround:{value:new Fe},uAround:{value:new Fe(0,0,0)},uCap:{value:new Re(1,0,0,0)},uLampPos:{value:new T},uLampDir:{value:new T(0,0,-1)},uLampOn:{value:0}}}function ai(i,e={}){return new it({glslVersion:bt,vertexShader:Jb,fragmentShader:Zb,side:e.both?Ot:Li,defines:e.paint?{PAINT:"1"}:{},uniforms:{...i,tPaint:{value:e.paint?.map??Gi(255,255,255)},tSurf:{value:e.paint?.surf??Gi(128,128,0)},uGlow:{value:e.glow??new Re(1,0,0,0)},uInside:{value:e.inside??new Fe(0,0,0)}}})}var Qb=new gs({colorWrite:!1,side:Ot}),Ln=class{mesh;shadow;constructor(e,t){this.mesh=new Ye(e,t),this.shadow=new Ye(e,Qb);for(let n of[this.mesh,this.shadow])n.frustumCulled=!1,n.matrixAutoUpdate=!1,n.matrixWorldAutoUpdate=!1,n.userData.keep=!0}place(e){this.mesh.matrixWorld.copy(e),this.shadow.matrixWorld.copy(e)}show(e,t=e){this.mesh.visible=e,this.shadow.visible=t}};function la(i,e){let t=new Lo(1,e);t.deleteAttribute("uv"),t.deleteAttribute("normal"),t=e0(t,.001);let n=t.getAttribute("position"),s=new T,r=oa(i),o=Array.from({length:9},()=>({n:new T(r()-.5,r()-.5,r()-.5).normalize(),d:.55+r()*.35}));for(let a=0;a<n.count;a++){s.fromBufferAttribute(n,a);for(let l of o){let c=s.dot(l.n)-l.d;c>0&&s.addScaledVector(l.n,-c*.85)}s.multiplyScalar(1+.16*Pd(s.x*2.1,s.y*2.1,s.z*2.1,i)+.06*Pd(s.x*6,s.y*6,s.z*6,i)),n.setXYZ(a,s.x,s.y*.72,s.z)}return t.computeVertexNormals(),new fn().add(t,{color:16777215,rough:.95}).build()}var ah=new T,jb=new T,a0=new ke,eS=new ke,tS=new T,Id=new Ee,l0=new T(0,1,0),nS=new T(1,1,1),iS=new gs({colorWrite:!1}),lh=class{kinds=[la(3,3),la(11,3),la(29,3),la(47,2),la(71,2)];patches=new Map;mats=new Map;frame=0;body=null;shared;scene;shade;constructor(e,t,n){this.shared=e,this.scene=t,this.shade=n}material(e){let t=this.mats.get(e.id);if(!t){t=ai(this.shared);let n=[e.color>>16&255,e.color>>8&255,e.color&255].map(o=>Math.pow(o/255,2.2)),s=n[0]*.3+n[1]*.5+n[2]*.2,r=e.albedo*.95/Math.max(s,.02);t.fragmentShader=t.fragmentShader.replace("vec3 base = vTint;",`vec3 base = vec3(${n.map(o=>(o*r).toFixed(4)).join(", ")}) * (.75 + .5 * fract(vP.x * 13.1 + vP.y * 7.7) * .4);`),this.mats.set(e.id,t)}return t}make(e,t,n){let s=oa(n.face*73856093^n.x*19349663^n.y*83492791^n.level),r=2**n.level,o=this.kinds.map(()=>[]),a=e.id==="mars"?.012:.007+.006*(e.craters??.5),l=Math.min(260,Math.round(a*n.size*n.size*(.4+1.2*s()))),c={h:0,normal:new T,size:0};for(let u=0;u<l;u++){let[f,d,v]=ih(n.face,(n.x+s())/r*2-1,(n.y+s())/r*2-1,[]),x=.09/Math.pow(s()+.004,.62)*(s()>.985?2.2:1),m=s()*6.28,p=Math.floor(s()*this.kinds.length);t.groundAt(ah.set(f,d,v).multiplyScalar(e.radius),c)<0||(jb.set(f,d,v),ah.multiplyScalar(1+(c.h+x*.28)/e.radius).sub(n.center),a0.setFromUnitVectors(l0,c.normal).multiply(eS.setFromAxisAngle(l0,m)),o[p].push(new Ee().compose(ah,a0,tS.set(x*(.8+s()*.6),x*(.7+s()*.5),x))))}let h={meshes:[],shadows:[],center:n.center.clone(),seen:0};return o.forEach((u,f)=>{if(!u.length)return;let d=new Float32Array(u.length*16);u.forEach((x,m)=>x.toArray(d,m*16));let v=new ti(d,16);for(let[x,m]of[[this.material(e),h.meshes],[iS,h.shadows]]){let p=new Eo(this.kinds[f],x,u.length);p.instanceMatrix=v,p.frustumCulled=!1,p.matrixAutoUpdate=!1,p.matrixWorldAutoUpdate=!1,p.userData.keep=!0,m.push(p)}}),this.scene.children.push(...h.meshes),this.shade.children.push(...h.shadows),h}drop(e){let t=this.patches.get(e);for(let[n,s]of[[this.scene,t.meshes],[this.shade,t.shadows]]){n.children=n.children.filter(r=>!s.includes(r));for(let r of s)r.dispose()}this.patches.delete(e)}update(e,t,n,s,r){if(this.frame++,this.body!==e){for(let a of[...this.patches.keys()])this.drop(a);this.body=e}if(t&&t.ready&&r<900&&e.kind==="rock"&&e.id!=="earth"&&e.id!=="venus"&&e.id!=="titan"&&this.frame%6===0){let a=Math.max(3,Math.round(Math.log2(e.radius*Math.PI*.5/95))),l=0;for(let c of t.near(a,420)){let h=this.patches.get(c.key);if(h)h.seen=this.frame;else if(l++<2){let u=this.make(e,t,c);u.seen=this.frame,this.patches.set(c.key,u)}}}for(let[a,l]of this.patches){if(this.frame-l.seen>40){this.drop(a);continue}Id.compose(ah.copy(l.center).applyQuaternion(s).add(n),s,nS);for(let c of l.meshes)c.matrixWorld.copy(Id);for(let c of l.shadows)c.matrixWorld.copy(Id)}}};var jr={ceres:{w:2048,h:1024,q:4,min:-27933.3,max:17012.1},charon:{w:2048,h:1024,q:6,min:-14074.7,max:6870.2},earth:{w:4096,h:2048,q:5,min:-10348.2,max:6451.2},mars:{w:4096,h:2048,q:5,min:-8163.9,max:21155.3},mercury:{w:4096,h:2048,q:6,min:-5372.9,max:4469.6},moon:{w:4096,h:2048,q:4,min:-9069.3,max:10650.8},p_apollo17:{w:1024,h:1024,q:.1,min:-2924.1,max:-1349,body:"moon",rect:[30.566747,20.008622,30.953253,20.371378],size:11e3},p_copernicus:{w:1024,h:1024,q:1,min:-3692.8,max:826,body:"moon",rect:[-22.588618,7.146659,-17.571382,12.093341],size:15e4},p_gale:{w:1024,h:1024,q:.25,min:-4616.9,max:-474.9,body:"mars",rect:[137.146105,-4.903059,137.653895,-4.396941],size:3e4},p_gale_wide:{w:512,h:512,q:2,min:-4600.3,max:1333.1,body:"mars",rect:[135.567161,-7.224473,139.632839,-3.175527],size:24e4},p_hadley:{w:1024,h:1024,q:1,min:-3067.2,max:2908.7,body:"moon",rect:[1.42608,24.151327,5.83392,28.108673],size:12e4},p_jezero:{w:1024,h:1024,q:.5,min:-2715.8,max:-1494.6,body:"mars",rect:[77.092149,18.099459,77.767851,18.740541],size:38e3},p_jezero_wide:{w:512,h:512,q:2,min:-4155.7,max:686.1,body:"mars",rect:[75.366452,16.375527,79.633548,20.424473],size:24e4},p_olympus:{w:1024,h:1024,q:2,min:-2796.8,max:21199.9,body:"mars",rect:[-140.922232,11.901758,-126.677768,25.398242],size:8e5},p_taurus:{w:1024,h:1024,q:1,min:-3788.3,max:478.4,body:"moon",rect:[28.651784,18.211327,32.868216,22.168673],size:12e4},p_tranquility:{w:768,h:768,q:.5,min:-2506.4,max:-1076.3,body:"moon",rect:[21.988892,-.810005,24.957108,2.158005],size:9e4},p_tycho:{w:1024,h:1024,q:1,min:-3539.3,max:1828.7,body:"moon",rect:[-14.759067,-45.783341,-7.960933,-40.836659],size:15e4},p_valles:{w:1280,h:1280,q:2,min:-5499,max:6913.3,body:"mars",rect:[-78.697337,-17.091772,-63.302663,-1.908228],size:9e5},phobos:{w:512,h:256,q:1,min:-2940,max:2917},pluto:{w:2048,h:1024,q:6,min:-4040,max:6084.9},venus:{w:2048,h:1024,q:8,min:-2885.4,max:11366.9},vesta:{w:2048,h:1024,q:8,min:-50739,max:30267.5}};var sS=`
${qn}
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
  ${Xn}
}`,rS=`
precision highp float;
${Nn}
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
${Vi}
${sh}
#ifdef TILE
${rh}
#endif
${Yt}

vec4 globe(sampler2D t, vec2 ll){
  vec2 a = dFdx(ll), b = dFdy(ll);
  a.x -= round(a.x); b.x -= round(b.x);
  return textureGrad(t, ll, a, b);
}

void main(){
  ${$n}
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
}`;function Ld(i,e){return{tMap:{value:i.map},tSlopes:{value:i.slopes},tSoil:{value:i.soil},uRot:{value:new Ue},uSun:{value:new T(1,0,0)},uSunE:{value:new T},uShine:{value:new T(0,1,0)},uShineE:{value:new T},uRadius:{value:1},uOwnAir:{value:0},uTime:{value:0},uSlopeRange:{value:new Le(0,1)},uTint:{value:new T(1,1,1)},uVeil:{value:0},uBlock:{value:[0,0,0,0].map(()=>new Re)},uSunAng:{value:.00465},...e}}function ca(i,e,t){return new it({glslVersion:bt,vertexShader:sS,fragmentShader:rS,uniforms:{...i,...e},defines:t})}var c0=i=>new it({glslVersion:bt,vertexShader:"in vec3 morph; uniform float uSplit; void main(){ vec4 w = modelMatrix * vec4(position, 1.); w = modelMatrix * vec4(position + morph * smoothstep(.62, .95, length(w.xyz) / uSplit), 1.); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:"precision highp float; out vec4 frag; void main(){ frag = vec4(1.); }",uniforms:{uSplit:i},side:2,colorWrite:!1});var pn=Ut+1,h0=Ut*4,oS=(()=>{let i=new Float32Array((pn*pn+h0)*2);for(let e=0,t=0;e<pn;e++)for(let n=0;n<pn;n++)i[t++]=n/Ut,i[t++]=e/Ut;for(let e=0,t=pn*pn*2;e<4;e++)for(let n=0;n<Ut;n++){let[s,r]=e===0?[n,0]:e===1?[Ut,n]:e===2?[Ut-n,Ut]:[0,Ut-n];i[t++]=s/Ut,i[t++]=r/Ut}return new Ze(i,2)})(),aS=(()=>{let i=[];for(let e=0;e<Ut;e++)for(let t=0;t<Ut;t++){let n=e*pn+t;i.push(n,n+1,n+pn+1,n,n+pn+1,n+pn)}for(let e=0;e<4;e++)for(let t=0;t<Ut;t++){let n=l=>{let c=l%Ut,h=l===Ut?(e+1)%4:e;return h===0?c:h===1?c*pn+Ut:h===2?Ut*pn+Ut-c:(Ut-c)*pn},s=n(t),r=n(t+1),o=pn*pn+e*Ut+t,a=pn*pn+(e*Ut+t+1)%h0;i.push(s,o,r,r,o,a)}return new Ze(new Uint16Array(i),1)})(),lS=cr(new Uint8Array([128,128,128,255]),1,1,!1,!0),Dd=new ke,eo=new T,ch=class{group=new Bt;shadowGroup=new Bt;maxLevel;body;index;pool;shared;defines;roots;frame=0;count=0;split=new Map;soilLevel;detail=2.6;gaze=null;gazeDir=new T;paintOn=!1;offline=!1;eye=new T;drawn=0;constructor(e,t,n,s,r){this.body=e,this.index=t,this.pool=n,this.shared=s,this.defines={TILE:"1",...r},this.maxLevel=Math.max(2,Math.ceil(Math.log2(Qr(e.radius,0)/24))),this.soilLevel=Math.log2(Qr(e.radius,0)/3.2),this.roots=Zr.map((o,a)=>this.node(a,0,0,0,null));for(let o of[this.group,this.shadowGroup])o.matrixAutoUpdate=!1,o.matrixWorldAutoUpdate=!1}node(e,t,n,s,r){let o=[0,0,0],a=2**t;return ih(e,-1+2*(n+.5)/a,-1+2*(s+.5)/a,o),{face:e,level:t,x:n,y:s,size:Qr(this.body.radius,t),kids:null,parent:r,job:0,data:null,mesh:null,shadow:null,center:new T(...o).multiplyScalar(this.body.radius),used:0,paint:"none",paintJob:0,photo:null,retryAt:0}}get ready(){return this.roots.every(e=>e.data)}update(e,t,n){this.frame++,Dd.copy(t).invert(),this.eye.copy(e).negate().applyQuaternion(Dd),this.group.children.length=0,this.shadowGroup.children.length=0,this.drawn=0;let s=this.eye.length(),o=this.body.radius+Math.min(...this.roots.map(a=>a.data?.min??0));this.horizon=Math.sqrt(Math.max(0,s*s-o*o)),this.low=o,this.gaze&&this.gazeDir.copy(this.gaze.dir).applyQuaternion(Dd);for(let[a,l]of this.split)l.value=this.splitAt(a);for(let a of this.roots)this.visit(a,e,t,n);this.frame%60===0&&this.prune()}horizon=0;low=0;distance(e){let t=this.eye.distanceTo(e.center);return Math.max(t-e.size*.62,e.data?Math.max(0,this.eye.length()-this.body.radius-e.data.max):0,.5)}request(e,t,n){if(e.data||n<e.retryAt)return;let s=t/e.size+e.level*.02;if(e.job){this.pool.setPriority(e.job,s);return}e.job=this.pool.request("tile",this.index,e.face,e.level,e.x,e.y,s,r=>{if(e.job=0,!r||r.type!=="tile"){e.retryAt=n+2;return}this.receive(e,r)})}receive(e,t){e.data=t,e.center.fromArray(t.center),t.partial&&(this.offline=!0);let n=new at;n.setAttribute("position",new Ze(t.positions,3)),n.setAttribute("morph",new Ze(t.morph,3)),n.setAttribute("uv",oS),n.setIndex(aS);let s=new es(t.shade,Mi,Mi,zt,ln);s.minFilter=s.magFilter=Mt,s.wrapS=s.wrapT=An,s.needsUpdate=!0;let r=this.splitUniform(e.level),o=[0,3,6,9].map(v=>{let x=Math.round(this.soilLevel)-v-e.level;if(x>=0)return new T(2**x,0,0);let m=2**-x;return new T(1/m,e.x%m/m,e.y%m/m)}),[,a,l]=Zr[e.face],c=e.center.clone().normalize(),h=new T(...a).addScaledVector(c,-c.dot(eo.set(a[0],a[1],a[2]))).normalize(),u=new T(...l).addScaledVector(c,-c.dot(eo.set(l[0],l[1],l[2]))).normalize(),f=Qr(this.body.radius,Math.round(this.soilLevel)),d=ca(this.shared,{uTile:{value:e.center},uSplit:r,tShade:{value:s},tPaint:{value:lS},uPaint:{value:0},uPaintAt:{value:new T(0,0,1)},uOwnShade:{value:e.level>=4||!this.body.height?1:0},uSoil:{value:o},uSoilSize:{value:[f,f*8,f*64,f*512]},uTu:{value:h},uTv:{value:u}},this.defines);e.mesh=new Ye(n,d),e.shadow=new Ye(n,c0(r));for(let v of[e.mesh,e.shadow])v.matrixAutoUpdate=!1,v.matrixWorldAutoUpdate=!1,v.frustumCulled=!1;this.count++}splitUniform(e){let t=this.split.get(e);return t||this.split.set(e,t={value:1}),t.value=this.splitAt(e),t}splitAt(e){return e===0?1e30:this.detail*Qr(this.body.radius,e-1)*1.05}want(e){if(!this.gaze)return this.detail;let t=eo.copy(e.center).sub(this.eye).length();return t<e.size||Math.acos(Math.max(-1,Math.min(1,eo.dot(this.gazeDir)/t)))<this.gaze.spread+e.size*.75/t?this.detail:this.gaze.base}visit(e,t,n,s){e.used=this.frame;let r=this.distance(e);if(!e.data){this.request(e,r,s);return}let o=this.body.radius+e.data.max,a=Math.sqrt(Math.max(0,o*o-this.low*this.low));if(!(e.level>0&&r>this.horizon+a+e.size*.2)){if(e.level<this.maxLevel&&r<e.size*this.want(e)){e.kids??=[0,1,2,3].map(c=>this.node(e.face,e.level+1,e.x*2+(c&1),e.y*2+(c>>1),e));let l=!0;for(let c of e.kids)c.data||(this.request(c,this.distance(c),s),c.used=this.frame,l=!1);if(l){for(let c of e.kids)this.visit(c,t,n,s);return}}this.draw(e,t,n,s,r)}}draw(e,t,n,s,r){let o=e.mesh,a=eo.copy(e.center).applyQuaternion(n).add(t);o.matrixWorld.makeRotationFromQuaternion(n).setPosition(a),this.group.children.push(o),this.drawn++,r<14e3&&(e.shadow.matrixWorld.copy(o.matrixWorld),this.shadowGroup.children.push(e.shadow)),this.paintOn&&e.level>=5&&this.painting(e,s,r)}askPaint(e,t,n){if(e.paintJob){this.pool.setPriority(e.paintJob,n);return}e.paint!=="none"||t<=e.retryAt||!e.mesh||(e.paint="asked",e.paintJob=this.pool.request("paint",this.index,e.face,e.level,e.x,e.y,n,s=>{e.paintJob=0;let r=s;if(e.mesh){if(!r?.data){e.paint=r?.offline||!r?"none":"missing",e.retryAt=t+15;return}e.photo=cr(r.data,r.size,r.size,!1,!0),e.paint="ready"}}))}painting(e,t,n){let s=e.mesh.material.uniforms,r=e,o=0;for(;r&&r.paint!=="ready";)r=r.parent,o++;if(r!==e){let l=e;for(let c=0;c<3&&l.parent&&l.level>5;c++)l=l.parent;(!r||o>3)&&(l.used=this.frame,this.askPaint(l,t,n/e.size)),this.askPaint(e,t,n/e.size+(r?1.5:3))}if(!r)return;let a=2**o;s.tPaint.value=r.photo,s.uPaintAt.value.set(e.x%a/a,e.y%a/a,1/a),s.uPaint.value<1&&(s.uPaint.value=Math.min(1,s.uPaint.value+.06))}free(e){if(e.job&&this.pool.cancel(e.job),e.paintJob&&this.pool.cancel(e.paintJob),e.job=e.paintJob=0,!e.mesh)return;e.mesh.material.uniforms.tShade.value.dispose(),e.photo?.dispose(),e.photo=null,e.mesh.geometry.dispose(),e.mesh=e.shadow=null,e.data=null,e.paint="none",this.count--}prune(){let e=this.count>900?60:420,t=n=>{n.kids&&(n.kids.forEach(t),n.kids.every(s=>!s.kids&&this.frame-s.used>e)&&(n.kids.forEach(s=>this.free(s)),n.kids=null))};this.roots.forEach(t)}dispose(){let e=t=>{t.kids?.forEach(e),this.free(t)};this.roots.forEach(e),this.group.children.length=this.shadowGroup.children.length=0}st=[0,0];groundAt(e,t){let n=t0(e.x,e.y,e.z,this.st),s=(this.st[0]+1)/2,r=(this.st[1]+1)/2,o=this.roots[n];if(!o.data)return-1;for(;o.kids;){let h=2**(o.level+1),u=Math.min(h-1,Math.floor(s*h)),f=Math.min(h-1,Math.floor(r*h)),d=o.kids[(u&1)+(f&1)*2];if(!d.data)break;o=d}let a=2**o.level,l=o.data.heights,c=(h,u)=>{let f=Math.max(0,Math.min(Mi-1.0001,(s*a-o.x)*(Mi-1)+h)),d=Math.max(0,Math.min(Mi-1.0001,(r*a-o.y)*(Mi-1)+u)),v=Math.floor(f),x=Math.floor(d),m=f-v,p=d-x,g=x*Mi+v;return(l[g]*(1-m)+l[g+1]*m)*(1-p)+(l[g+Mi]*(1-m)+l[g+Mi+1]*m)*p};if(t.h=c(0,0),t.size=o.size,t.normal){let h=o.size/(Mi-1),u=Math.max(1,3/h),[,f,d]=Zr[n],v=eo.copy(e).normalize(),x=(c(u,0)-c(-u,0))/(2*u*h),m=(c(0,u)-c(0,-u))/(2*u*h),p=t.normal.copy(v),g=new T(...f).addScaledVector(v,-v.dot(new T(...f))).normalize(),b=new T(...d).addScaledVector(v,-v.dot(new T(...d))).normalize();p.addScaledVector(g,-x).addScaledVector(b,-m).normalize()}return o.level}*near(e,t){let n=[...this.roots];for(;n.length;){let s=n.pop();if(!(!s.data||this.eye.distanceTo(s.center)-s.size*.75>t)){if(s.level===e){yield{key:`${s.face}/${s.level}/${s.x}/${s.y}`,center:s.center,size:s.size,face:s.face,level:s.level,x:s.x,y:s.y};continue}s.kids&&n.push(...s.kids)}}}};var u0=new at;u0.setAttribute("position",new Ze(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));var cS=new _s,Yn=class{material;mesh;constructor(e,t,n={}){this.material=new it({glslVersion:bt,vertexShader:i0,fragmentShader:`precision highp float;
in vec2 vUv;
out vec4 frag;
`+e,uniforms:t,defines:n,depthTest:!1,depthWrite:!1,blending:is}),this.mesh=new Ye(u0,this.material),this.mesh.frustumCulled=!1}get u(){return this.material.uniforms}render(e,t){e.setRenderTarget(t),e.render(this.mesh,cS)}};var Nd=(i,e,t=ln)=>new Xt(i,e,{type:t,format:zt,minFilter:Mt,magFilter:Mt,depthBuffer:!1,generateMipmaps:!1}),hh=class{transmit=Nd(256,64);multi=Nd(32,32);sky=Nd(64,1);body=null;uniforms={uAir:{value:new Re(0,6371,6471,1)},uAirCenter:{value:new T},uRay:{value:new T},uMie:{value:new T},uMieAbs:{value:new T},uMieG:{value:new T},uOzone:{value:new T},uAirH:{value:new Le(8,1.2)},uSunSize:{value:.00465},tTransmit:{value:this.transmit.texture},tMulti:{value:this.multi.texture},tSkyLight:{value:this.sky.texture}};passT=new Yn(Vi+`
    void main(){
      vec2 uv = (vUv * vec2(256., 64.) - .5) / vec2(255., 63.);
      float b = uAir.y, t = uAir.z, H = sqrt((t - b) * (t + b)), rho = H * uv.y, r = sqrt(rho * rho + b * b);
      float lo = t - r, hi = rho + H, d = lo + uv.x * (hi - lo);
      float mu = d <= 0. ? 1. : clamp((H * H - rho * rho - d * d) / (2. * r * d), -1., 1.);
      vec3 od = vec3(0.), a, m; const int N = 48;
      for (int i = 0; i < N; i++) { float s = d * (float(i) + .5) / float(N); od += airExtinct(max(0., sqrt(r * r + s * s + 2. * r * mu * s) - b), a, m); }
      frag = vec4(exp(-od * d / float(N)), 1.);
    }`,this.uniforms);passM=new Yn(Vi+`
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
    }`,{...this.uniforms,uAlbedo:{value:.3}});passS=new Yn(Vi+`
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
    }`,this.uniforms);use(e,t){let n=this.uniforms;if(n.uAir.value.x=t?1:0,!t||t===this.body)return;this.body=t;let s=t.air,r=t.radius/1e3,o=1e3;n.uAir.value.set(1,r,r+s.top/1e3,1),n.uRay.value.fromArray(s.rayleigh).multiplyScalar(o),n.uMie.value.fromArray(s.mie).multiplyScalar(o),n.uMieAbs.value.fromArray(s.mieAbsorb).multiplyScalar(o),n.uMieG.value.fromArray(s.mieG),n.uOzone.value.fromArray(s.ozone??[0,0,0]).multiplyScalar(o),n.uAirH.value.set(s.rayleighH/1e3,s.mieH/1e3),this.passM.u.uAlbedo.value=s.albedo,this.passT.render(e,this.transmit),this.passM.render(e,this.multi),this.passS.render(e,this.sky),e.setRenderTarget(null)}sunlight(e,t,n,s,r){let o=e.air,a=e.radius,l=a+o.top,c=a+Math.max(0,t),h=-Math.sqrt(Math.max(0,(c-a)*(c+a)))/c,u=Math.min(1,Math.max(0,(n-h+s)/(2*s)));if(u===0)return r.setRGB(0,0,0);if(c>l){let x=c*n,m=x*x-(c-l)*(c+l);if(n>0||m<0)return r.setRGB(1,1,1);n=(c*n+(-x-Math.sqrt(m)))/l,c=l-1}let f=-c*n+Math.sqrt(Math.max(0,c*c*(n*n-1)+l*l)),d=24,v=[0,0,0];for(let x=0;x<d;x++){let m=f*(x+.5)/d,p=Math.max(0,Math.sqrt(c*c+m*m+2*c*n*m)-a),g=Math.exp(-p/o.rayleighH),b=Math.exp(-p/o.mieH),S=o.ozone?Math.max(0,1-Math.abs(p-25e3)/15e3):0;for(let w=0;w<3;w++)v[w]+=o.rayleigh[w]*g+(o.mie[w]+o.mieAbsorb[w])*b+(o.ozone?o.ozone[w]*S:0)}return r.setRGB(u*Math.exp(-v[0]*f/d),u*Math.exp(-v[1]*f/d),u*Math.exp(-v[2]*f/d))}};var Ud=7,dh=class{mesh;u={uShell:{value:Array.from({length:Ud},()=>new Re)},uUp:{value:new T},uCold:{value:new T},uWarm:{value:new T},uHot:{value:new T},uLook:{value:new Re},uSky:{value:new Re},uT:{value:0},uFlash:{value:new Re}};light=new T;last=new T;constructor(){this.mesh=new Ye(new Nt(1,32,16),new it({glslVersion:bt,uniforms:this.u,side:$t,depthTest:!1,depthWrite:!1,defines:{SHELLS:Ud},vertexShader:"out vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * viewMatrix * vec4(position * 100., 1.); }",fragmentShader:`precision highp float; in vec3 vD; out vec4 frag; ${Yt}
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
          frag = vec4(c, 1.); }`})),this.mesh.frustumCulled=!1,this.mesh.matrixAutoUpdate=this.mesh.matrixWorldAutoUpdate=!1,this.mesh.renderOrder=-100}update(e,t,n,s,r,o,a,l){let c=this.u,h=Math.min(1e12,t.distanceTo(this.last)/Math.max(l,.001));this.last.copy(t);let u=140;c.uShell.value.forEach((g,b)=>{let S=1-ki(.8,3.5,h*.05/u),w=_=>{let y=_/u;return y-512*Math.floor(y/512)};g.set(w(t.x),w(t.y),w(t.z),(b===Ud-1?1:S)*(.6+b*.12)),uh.set(g.x-256,g.y-256,g.z-256).applyQuaternion(s),g.x=uh.x,g.y=uh.y,g.z=uh.z,u*=b===0?9:13}),c.uUp.value.copy(t).normalize().applyQuaternion(s),c.uT.value=a%5e3;let f=c.uLook.value,d=c.uCold.value,v=c.uWarm.value,x=c.uHot.value,m=c.uSky.value,p=g=>{let b=0;for(;b<g.length-2&&g[b+1][0]>n;)b++;let S=g[b],w=g[b+1],_=1-ki(w[0],S[0],n),y=(M,L)=>M.fromArray(S[L]).lerp(hS.fromArray(w[L]),_);y(d,1),y(v,2),y(x,3),f.fromArray(S[4]).lerp(uS.fromArray(w[4]),_)};if(m.set(0,0,0,0),c.uFlash.value.w=0,e.kind==="star")p([[1,[.42,.07,.008],[1.15,.36,.05],[2.1,1.15,.4],[2.6,.45,.16,.12]],[.74,[.85,.24,.03],[1.5,.66,.16],[2.3,1.5,.7],[2.2,.35,.12,.15]],[.6,[1.25,.6,.18],[1.8,1.15,.5],[2.3,1.8,1.1],[1.5,-.2,.1,.25]],[.28,[1.5,1.05,.55],[1.95,1.6,1.1],[2.3,2.1,1.8],[1.4,0,.08,.35]],[.1,[.3,.46,1.05],[.75,1.05,1.7],[1.7,1.95,2.3],[2.1,0,.05,.8]],[0,[.22,.36,1.15],[.6,.95,1.8],[1.8,2.05,2.5],[2.4,0,0,1.1]]]);else{let g={jupiter:[[.3,.09,.02],[1,.42,.12],[1.5,1,.55]],saturn:[[.28,.13,.03],[.95,.56,.2],[1.45,1.15,.7]],uranus:[[.02,.16,.2],[.14,.62,.66],[.75,1.3,1.25]],neptune:[[.015,.06,.24],[.1,.32,.85],[.6,1,1.5]]},[b,S,w]=g[e.id]??g.jupiter,_=(P,U)=>P.map(z=>z*U);p([[1,_(b,.02),_(b,.05),_(b,.09),[2.2,.35,.05,0]],[.985,_(b,.1),_(b,.25),_(S,.22),[2.6,.4,.22,0]],[.9,_(b,.6),_(S,.45),_(S,1),[2.6,.3,.22,.08]],[.7,b,S,w,[2.3,.1,.16,.25]],[.25,S,w,_(w,1.35),[1.9,0,.1,.5]],[0,_(w,.8),_(w,1.1),_(w,1.6),[2.2,0,0,.9]]]);let y=(1-n)*e.radius,M=Math.exp(-y/26e4),L=dS(e.color);m.set(L.x*r.x,L.y*r.y,L.z*r.z,M);let C=Math.floor(o/3.7),D=P=>{let U=Math.sin((C+P)*91.7)*43758.5453;return U-Math.floor(U)},F=o/3.7-C;D(0)>.45&&n>.93&&c.uFlash.value.set(D(1)-.5,D(2)-.8,D(3)-.5,0).normalize().setW(1.6*ki(0,.06,F)*Math.exp(-F*9)*ki(.93,.97,n)*(1-M))}this.light.copy(v).lerp(x,.25),this.light.x+=m.x*m.w*.5,this.light.y+=m.y*m.w*.5,this.light.z+=m.z*m.w*.5}},uh=new T,hS=new T,uS=new Re,dS=i=>new T(((i>>16)/255)**2.2,((i>>8&255)/255)**2.2,((i&255)/255)**2.2);var fS=new Nt(1,192,96),to=745e5,fh=14022e4,ph=class{mesh;u;body;constructor(e,t,n){this.body=e,this.u={tMap:{value:t},tRing:{value:n},uRot:{value:new Ue},uSun:{value:new T},uSunE:{value:new T},uTime:{value:0},uBlock:{value:[0,0,0,0].map(()=>new Re)},uSunAng:{value:.001},uCenter:{value:new T},uClose:{value:0}};let s={};t&&(s.MAP="1"),n&&(s.RING="1"),e.id==="neptune"&&(s.NEPTUNE="1"),this.mesh=new Ye(fS,new it({glslVersion:bt,uniforms:this.u,defines:s,vertexShader:`${qn} out vec3 vP, vW; void main(){ vP = position; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; ${Xn} }`,fragmentShader:`precision highp float; ${Nn}
        in vec3 vP, vW; out vec4 frag; uniform sampler2D tMap, tRing; uniform mat3 uRot; uniform vec3 uSun, uSunE, uCenter; uniform float uTime, uClose; ${Yt} ${sh}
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
        void main(){ ${$n}
          vec3 p = normalize(vP); vec3 N = normalize(uRot * normalize(vP / vec3(1., ${((e.squash??1)**2).toFixed(5)}, 1.))), V = normalize(-vW);
          float nl = dot(N, uSun), nv = max(dot(N, V), 0.);
          float lit = max(nl, 0.) * smoothstep(-.02, .1, nl) + .0;
          float s = sunSeen(vW * .001, uSun);
          #ifdef RING
            // the rings throw thin curved shadows on the clouds
            vec3 pole = uRot * vec3(0., 1., 0.), rel = vW - uCenter; float dn = dot(uSun, pole), t = -dot(rel, pole) / dn;
            if (t > 0.) { float r = length(rel + uSun * t); if (r > ${to.toFixed(1)} && r < ${fh.toFixed(1)}) s *= 1. - .92 * texture(tRing, vec2((r - ${to.toFixed(1)}) / ${(fh-to).toFixed(1)}, .5)).a; }
          #endif
          vec3 c = tops(p) / PI_ * uSunE * lit * s * pow(max(nv, .02), .3) * .92;
          #ifdef RING
            c += tops(p) / PI_ * uSunE * .012 * (1. - smoothstep(-.1, .3, nl)); // ringshine on the night side
          #endif
          frag = vec4(c, 1.); }`})),this.mesh.frustumCulled=!1,this.mesh.matrixAutoUpdate=!1,this.mesh.matrixWorldAutoUpdate=!1}update(e,t,n){let s=this.body.radius;this.mesh.matrixWorld.compose(e,t,new T(s,s*(this.body.squash??1),s)),this.u.uRot.value.setFromMatrix4(d0.makeRotationFromQuaternion(t)),this.u.uCenter.value.copy(e),this.u.uTime.value=n%1e8,this.u.uClose.value=Math.max(0,Math.min(1,1.6-(e.length()-s)/(s*.6)))}},d0=new Ee,mh=class{mesh;u;constructor(e,t){this.u={tRing:{value:e},uSun:{value:new T},uSunE:{value:new T},uCenter:{value:new T},uPole:{value:new T}},this.mesh=new Ye(new Do(to,fh,256,8),new it({glslVersion:bt,uniforms:this.u,side:Ot,transparent:!0,depthWrite:!1,blending:Di,vertexShader:`${qn} out vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; ${Xn} }`,fragmentShader:`precision highp float; ${Nn} in vec3 vW; out vec4 frag; uniform sampler2D tRing; uniform vec3 uSun, uSunE, uCenter, uPole; ${Yt}
        void main(){ ${$n}
          vec3 rel = vW - uCenter; float r = length(rel), x = (r - ${to.toFixed(1)}) / ${(fh-to).toFixed(1)}; if (x < 0. || x > 1.) discard;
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
          frag = vec4(col / max(alpha, .02), alpha); }`})),this.mesh.frustumCulled=!1,this.mesh.matrixAutoUpdate=!1,this.mesh.matrixWorldAutoUpdate=!1,this.mesh.renderOrder=10}update(e,t){this.mesh.matrixWorld.makeRotationFromQuaternion(t).multiply(d0.makeRotationX(-Math.PI/2)).setPosition(e),this.u.uCenter.value.copy(e),this.u.uPole.value.set(0,1,0).applyQuaternion(t)}};var ha=(i,e,t={})=>new Xt(i,e,{type:ln,format:zt,minFilter:Mt,magFilter:Mt,depthBuffer:!1,generateMipmaps:!1,...t}),pS=`
uniform sampler2D tColor, tDepth, tClouds, tPuff;
uniform vec3 uRight, uUp, uFwd, uSun, uSunE;
uniform vec4 uPole;     // planet's north, and how much it is squashed
uniform mat3 uToBody;
uniform float uSeed, uCloudH, uCloudTurn, uOvercast, uTimeS;
uniform vec4 uFog;       // colour and strength of the cloud the camera is inside
${aa}
${Vi}
${Yt}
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
}`,mS=`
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
}`,gh=class{scene;lit;mips=[];ups=[];meter=ha(64,64,{generateMipmaps:!0,minFilter:si});expose=[0,1].map(()=>new Xt(1,1,{type:an,format:zt,minFilter:Rt,magFilter:Rt,depthBuffer:!1}));flip=0;air;down;up;lum;adapt;final;w=0;h=0;samples=-1;view;constructor(e,t,n){this.view={uRight:{value:new T},uUp:{value:new T},uFwd:{value:new T},uNear:{value:.1},uFar:{value:1e13},uLogDepth:{value:0},tDepth:{value:null}},this.air=new Yn(pS,{...e,...this.view,tColor:{value:null},tClouds:{value:t},uSun:{value:new T},uSunE:{value:new T},uPole:{value:new Re(0,1,0,0)},uToBody:{value:new Ue},uSeed:{value:0},uCloudH:{value:5.5},uCloudTurn:{value:0},uOvercast:{value:1},uTimeS:{value:0},uFog:{value:new Re}},{STEPS:n}),this.down=new Yn(`uniform sampler2D tSrc; uniform vec2 uPx; uniform float uFirst;
      vec3 s(vec2 o){ vec3 c = texture(tSrc, vUv + o * uPx).rgb; return uFirst > .5 ? min(c, vec3(180.)) : c; }
      void main(){ vec3 a = s(vec2(0.)), b = s(vec2(-1,-1)) + s(vec2(1,-1)) + s(vec2(-1,1)) + s(vec2(1,1)), c = s(vec2(-2,0)) + s(vec2(2,0)) + s(vec2(0,-2)) + s(vec2(0,2)), d = s(vec2(-2,-2)) + s(vec2(2,-2)) + s(vec2(-2,2)) + s(vec2(2,2)); frag = vec4(a * .125 + b * .125 + c * .0625 + d * .03125, 1.); }`,{tSrc:{value:null},uPx:{value:new Le},uFirst:{value:0}}),this.up=new Yn(`uniform sampler2D tSrc, tBase; uniform vec2 uPx; uniform float uK;
      vec3 s(vec2 o){ return texture(tSrc, vUv + o * uPx).rgb; }
      void main(){ vec3 c = s(vec2(0.)) * 4. + (s(vec2(-1,0)) + s(vec2(1,0)) + s(vec2(0,-1)) + s(vec2(0,1))) * 2. + s(vec2(-1,-1)) + s(vec2(1,-1)) + s(vec2(-1,1)) + s(vec2(1,1)); frag = vec4(mix(texture(tBase, vUv).rgb, c / 16., uK), 1.); }`,{tSrc:{value:null},tBase:{value:null},uPx:{value:new Le},uK:{value:.62}}),this.lum=new Yn("uniform sampler2D tSrc; void main(){ vec2 q = vUv - .5; vec3 c = min(texture(tSrc, vUv).rgb, vec3(3.)); float l = dot(c, vec3(.2126, .7152, .0722)), w = exp(-dot(q, q) * 3.5); frag = vec4(l * l * w, w, 0., 1.); }",{tSrc:{value:null}}),this.adapt=new Yn(`uniform sampler2D tSrc, tOld, tDepth; uniform vec4 uSunAt; uniform vec3 uK; uniform vec2 uLim; uniform float uSunFar; ${aa}
      void main(){ vec2 m = textureLod(tSrc, vec2(.5), 6.).rg; float l = sqrt(m.x / max(m.y, 1e-4)); float want = clamp(uK.x / (l + 1e-4), uLim.x, uLim.y); vec2 old = texture(tOld, vec2(.5)).rg;
        float rate = want < old.r ? uK.z * 2.2 : uK.z; float e = old.r <= 0. || uK.y > .5 ? want : exp(mix(log(old.r), log(want), 1. - exp(-rate)));
        float s = 0.; if (uSunAt.w > 0.) for (int i = 0; i < 24; i++) { float a = float(i) * 2.399963, r = sqrt((float(i) + .5) / 24.) * .92; vec2 p = uSunAt.xy + vec2(cos(a), sin(a)) * r * uSunAt.zw; if (p.x < 0. || p.x > 1. || p.y < 0. || p.y > 1.) { p = clamp(p, .001, .999); } s += viewDepth(texture(tDepth, p).r) > uSunFar ? 1. : 0.; }
        s /= 24.; frag = vec4(e, uK.y > .5 ? s : mix(old.g, s, .5), l, 1.); }`,{tSrc:{value:null},tOld:{value:null},...this.view,uSunAt:{value:new Re},uK:{value:new T(.2,1,.05)},uLim:{value:new Le(.4,5)},uSunFar:{value:1}}),this.final=new Yn(mS,{tColor:{value:null},tBloom:{value:null},tExpose:{value:null},uFlare:{value:new Re},uFlareC:{value:new T(1,1,1)},uFx:{value:new T(1,.06,0)},uHeat:{value:new Re(1,.35,.1,0)},uDim:{value:1},uBlur:{value:0}})}resize(e,t,n,s){if(t===this.w&&n===this.h&&s===this.samples)return;this.w=t,this.h=n,this.samples=s,this.scene?.dispose(),this.scene?.depthTexture?.dispose(),this.lit?.dispose();for(let o of[...this.mips,...this.ups])o.dispose();let r=new zn(t,n,an);this.scene=ha(t,n,{depthBuffer:!0,depthTexture:r,samples:s}),this.lit=ha(t,n),this.mips=[],this.ups=[];for(let o=0,a=t>>1,l=n>>1;o<7&&Math.min(a,l)>=6;o++,a>>=1,l>>=1)this.mips.push(ha(a,l)),this.ups.push(ha(a,l));this.view.tDepth.value=r}finish(e,t,n,s){this.air.u.tColor.value=this.scene.texture,this.air.u.uSeed.value=Math.random(),this.air.render(e,this.lit),s();let r=this.lit.texture;this.mips.forEach((l,c)=>{this.down.u.tSrc.value=r,this.down.u.uFirst.value=c===0?1:0,this.down.u.uPx.value.set(1/(l.width*2),1/(l.height*2)),this.down.render(e,l),r=l.texture});for(let l=this.mips.length-2;l>=0;l--)this.up.u.tSrc.value=r,this.up.u.tBase.value=this.mips[l].texture,this.up.u.uPx.value.set(1/this.mips[l+1].width,1/this.mips[l+1].height),this.up.render(e,this.ups[l]),r=this.ups[l].texture;this.lum.u.tSrc.value=this.mips[Math.min(1,this.mips.length-1)].texture,this.lum.render(e,this.meter);let o=this.expose[this.flip],a=this.expose[this.flip^=1];this.adapt.u.tSrc.value=this.meter.texture,this.adapt.u.tOld.value=o.texture,this.adapt.u.uK.value.set(.18,n?1:0,t*1.6),this.adapt.render(e,a),this.final.u.tColor.value=this.lit.texture,this.final.u.tBloom.value=r,this.final.u.tExpose.value=a.texture,this.final.render(e,null)}get exposure(){return this.adapt.u}};var vh=class{scene=new Qi;sizes=[70,900,16e3];cams=this.sizes.map(()=>new _s);targets;size;frame=0;uniforms;enabled=!0;constructor(e,t){this.size=t,this.scene.matrixWorldAutoUpdate=!1;let n=e.capabilities.reversedDepthBuffer;this.targets=this.sizes.map(()=>{let s=new zn(t,t,Gn);return s.compareFunction=n?Xo:qo,s.minFilter=s.magFilter=Mt,new Xt(t,t,{depthTexture:s,generateMipmaps:!1})});for(let s of this.targets)e.setRenderTarget(s),e.clear(!0,!0,!1);e.setRenderTarget(null),this.uniforms={tShadow0:{value:this.targets[0].depthTexture},tShadow1:{value:this.targets[1].depthTexture},tShadow2:{value:this.targets[2].depthTexture},uShadowM:{value:this.sizes.map(()=>new Ee)},uShadowInfo:{value:new Re(0,n?1:0,1/t,0)},uShadowSize:{value:new T(...this.sizes)}}}q=new ke;m=new Ee;a=new T;x=new T;y=new T;render(e,t,n,s,r,o,a=!1){let l=this.uniforms;if(l.uShadowInfo.value.x=t&&this.enabled&&!a?1:0,!t||!this.enabled)return;this.frame++;let c=Math.abs(n.y)>.9?this.x.set(1,0,0):this.x.set(0,1,0);this.m.lookAt(n,this.a.set(0,0,0),c),this.q.setFromRotationMatrix(this.m),this.x.set(1,0,0).applyQuaternion(this.q),this.y.set(0,1,0).applyQuaternion(this.q),this.a.copy(s).applyQuaternion(r);let h=l.uShadowInfo.value.y>.5;for(let u=0;u<(a?1:3);u++){if(u===2&&this.frame%4!==1&&this.frame>8){this.shift(u);continue}let f=this.sizes[u],d=f/2,v=this.cams[u],x=f/this.size,m=u===0?o:null,p=m?m.dot(this.x):0,g=m?m.dot(this.y):0,b=this.a.dot(this.x)+p,S=this.a.dot(this.y)+g,w=p-(b-Math.round(b/x)*x),_=g-(S-Math.round(S/x)*x),y=Math.max(f*1.5,9e3);v.left=-d,v.right=d,v.top=d,v.bottom=-d,v.near=0,v.far=y*2,v.position.copy(this.x).multiplyScalar(w).addScaledVector(this.y,_).addScaledVector(n,y),v.quaternion.copy(this.q),v.updateMatrixWorld(!0),v.updateProjectionMatrix(),e.setRenderTarget(this.targets[u]),e.clear(!0,!0,!1),e.render(this.scene,v);let M=l.uShadowM.value[u];M.set(.5,0,0,.5,0,.5,0,.5,0,0,h?1:.5,h?0:.5,0,0,0,1).multiply(v.projectionMatrix).multiply(v.matrixWorldInverse),this.last[u].copy(this.a),this.base[u].copy(M)}e.setRenderTarget(null)}last=this.sizes.map(()=>new T);base=this.sizes.map(()=>new Ee);shift(e){let t=this.a.clone().sub(this.last[e]);this.uniforms.uShadowM.value[e].copy(this.base[e]).multiply(this.m.makeTranslation(t.x,t.y,t.z))}};var gS=`
#ifdef GALAXY
in vec2 aDir; in vec4 aData; // direction folded onto a square; distance, temperature, dust in front of it, light
#define SMALL 2.6
#else
in vec4 light;
#define SMALL 1.7
#endif
uniform float uPixel, uGain; uniform vec3 uShip; // light-years from the Sun
uniform vec3 uBeta; // velocity as a share of light speed
out vec3 vC;
// Moving very fast squeezes the sky forwards and shifts its colours. Both are real effects.
vec3 aberrate(vec3 n, out float doppler){
  float b = length(uBeta);
  if (b < 1e-4) { doppler = 1.; return n; }
  vec3 d = uBeta / b; float c = dot(n, d), g = 1. / sqrt(1. - b * b);
  doppler = g * (1. + b * c);
  return normalize((n + d * ((g - 1.) * c + g * b)) / doppler);
}
void main(){
  vec3 c, n; float f;
#if defined(GALAXY)
  n = vec3(aDir, 1. - abs(aDir.x) - abs(aDir.y)); if (n.z < 0.) n.xy = (1. - abs(n.yx)) * vec2(n.x < 0. ? -1. : 1., n.y < 0. ? -1. : 1.);
  float far = 32. * exp2(17. * aData.x), x = log(.43313 * pow(10., aData.y)); vec3 to = normalize(n) * far - uShip; float now = max(length(to), 8.); n = to / now;
  c = exp(vec3(.0988, -.0282, -.0687) + x * (vec3(-.6258, .1025, .9735) + x * (vec3(.1789, -.2182, -.9178) + x * (vec3(-.0015, .0872, .6535) - x * vec3(0., 0., .1954))))) * exp(aData.z * 6. * vec3(.12, 0., -.18));
  uint h = uint(gl_VertexID) * 747796405u + 2891336453u; h = ((h >> ((h >> 28) + 4u)) ^ h) * 277803737u; // like real stars: many faint ones, a few bright ones
  f = exp2(aData.w * 12. - 6.) * pow(far / now, 1.72) * .254 / (float(h >> 8) / 16777216. + .02);
#elif defined(PLACE)
  vec3 to = position - uShip; float now = max(length(to), 1.); n = to / now; c = light.rgb; f = light.w * pow(now, -1.72);
#else
  n = position; c = light.rgb; f = light.w;
#endif
  float dop; n = aberrate(normalize(n), dop); vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * n, 1.); p.z = p.w * .5; gl_Position = p;
  f *= uGain * min(dop * sqrt(dop), 4.); float s = clamp(SMALL + 1.5 * log2(1. + f * 2.2), SMALL, 9.), px = s * uPixel * 1.5; gl_PointSize = max(px, 2.); f *= min(1., px * px / 4.); // a dot smaller than two pixels becomes fainter instead
  float sh = clamp((dop - 1.) * .3, -.45, .45); vC = c * vec3(1. - sh, 1., 1. + sh) * f / (s * s) * 7.;
}`,vS=1280852295,fa=4,ua=6*fa*fa,f0=.036,yh=i=>1.35*Math.pow(10,-.4*i*.86);function yS(i,e){let t=4600*(1/(.92*i+1.7)+1/(.92*i+.62))/100,n=t<=66?255:329.7*Math.pow(t-60,-.1332),s=t<=66?99.47*Math.log(t)-161.12:288.12*Math.pow(t-60,-.0755),r=t>=66?255:t<=19?0:138.52*Math.log(t-10)-305.04,o=a=>Math.pow(Math.max(0,Math.min(255,a))/255,2.2);return e.setRGB(o(n),o(s),o(r))}var da=new T,Cs=new Fe,xh=class{group=new Bt;shared={uBeta:{value:new T},uPixel:{value:1},uGain:{value:1},uShip:{value:new T}};galaxyGain={value:f0};dots=new at;dotPos=new Float32Array((ee.length+et.length)*3);dotLum=new Float32Array((ee.length+et.length)*4);near;lines=null;galaxy=null;start=new Uint32Array(ua+1);middle=[];wide=[];names=[];constellations=[];share;constructor(e){this.share=e,this.group.matrixAutoUpdate=!1,this.dots.setAttribute("position",new Ze(this.dotPos,3)),this.dots.setAttribute("light",new Ze(this.dotLum,4)),this.near=this.add(new Zs(this.dots,this.material()),-98);for(let t=0;t<ua;t++){let n=t>>4,s=t>>2&3,r=t&3,o=(l,c)=>{let h=[0,0,0];return h[n>>1]=n&1?-1:1,h[((n>>1)+1)%3]=Math.tan((l/fa-.5)*Math.PI/2),h[((n>>1)+2)%3]=Math.tan((c/fa-.5)*Math.PI/2),new T(h[0],h[1],h[2]).normalize()},a=o(r+.5,s+.5);this.middle.push(a),this.wide.push(Math.max(...[0,1,2,3].map(l=>a.angleTo(o(r+(l&1),s+(l>>1))))))}this.loadGalaxy(),this.loadStars()}add(e,t){return e.frustumCulled=!1,e.matrixAutoUpdate=!1,e.renderOrder=t,this.group.add(e),e}material(e){return new it({glslVersion:bt,depthTest:!1,depthWrite:!1,blending:on,defines:e?{[e]:1}:{},uniforms:e==="GALAXY"?{...this.shared,uGain:this.galaxyGain}:this.shared,vertexShader:gS,fragmentShader:"precision highp float; in vec3 vC; out vec4 frag; void main(){ vec2 q = gl_PointCoord * 2. - 1.; float r = dot(q, q); if (r > 1.) discard; frag = vec4(vC * exp(-r * 4.5) * (1. - r), 1.); }"})}async loadGalaxy(){let e=await(await fetch(`${Un}sky/galaxy.bin`)).arrayBuffer(),t=new Uint32Array(e,0,2+ua+1);if(t[0]!==vS||t[1]!==fa)return;this.start=t.slice(2);let n=this.start[ua],s=new Int16Array(e,t.byteLength),r=new Uint8Array(e,t.byteLength),o=new Int16Array(n*2),a=new Uint8Array(n*4);for(let c=0;c<n;c++){o[c*2]=s[c*4],o[c*2+1]=s[c*4+1];for(let h=0;h<4;h++)a[c*4+h]=r[c*8+4+h]}let l=new at;l.setAttribute("aDir",new Ze(o,2,!0)),l.setAttribute("aData",new Ze(a,4,!0)),l.boundingSphere=new ei,this.galaxy=this.add(new Zs(l,[this.material("GALAXY")]),-100)}async loadStars(){let e=new DataView(await(await fetch(`${Un}sky/stars.bin`)).arrayBuffer()),t=Math.floor(e.byteLength/10),n=new Float32Array(t*3),s=new Float32Array(t*4);for(let u=0;u<t;u++){let f=u*10,d=x=>e.getInt16(f+x*2,!0);da.set(d(0),d(1),d(2)).setLength(16*Math.pow(2,e.getUint16(f+6,!0)/6e3)).toArray(n,u*3),yS(e.getUint8(f+9)/80-.5,Cs);let v=1/(.3*Cs.r+.5*Cs.g+.2*Cs.b);s[u*4]=Cs.r*v,s[u*4+1]=Cs.g*v,s[u*4+2]=Cs.b*v,s[u*4+3]=yh(e.getUint8(f+8)/20-2)*Math.pow(da.length(),1.72)}let r=new at;r.setAttribute("position",new Ze(n,3)),r.setAttribute("light",new Ze(s,4)),this.add(new Zs(r,this.material("PLACE")),-99);let o=await(await fetch(`${Un}sky/sky.json`)).json(),a=et.filter((u,f)=>f&&u.V+5*Math.log10(u.at.length()/32.6156)<4.6&&!u.name.endsWith(" B")).map(u=>({name:u.name.replace(/ A$/,""),at:u.at}));this.names=[...o.names.map(([u,f,d,v])=>({name:v,at:new T(u,f,d)})),...a];let l=(u,f)=>ir(Math.cos(f*Ne)*Math.cos(u*Ne),Math.cos(f*Ne)*Math.sin(u*Ne),Math.sin(f*Ne));this.constellations=o.cons.map(([u,f,d])=>({name:u,dir:l(f,d)}));let c=[];for(let u of o.lines)for(let f of u)for(let d=0;d+3<f.length;d+=2)c.push(...l(f[d],f[d+1]).toArray(),...l(f[d+2],f[d+3]).toArray());let h=new at;h.setAttribute("position",new Ze(new Float32Array(c.map(u=>u*1e6)),3)),this.lines=this.add(new Js(h,new Br({color:1384491,blending:on,depthTest:!1,depthWrite:!1,toneMapped:!1})),-97),this.lines.visible=this.wantLines}only(e){for(let t of this.group.children)t!==this.near&&(t.visible=!e&&(t!==this.lines||this.wantLines))}wantLines=!1;showLines(e){this.wantLines=e,this.lines&&(this.lines.visible=e)}get linesShown(){return this.wantLines}update(e,t,n,s,r,o,a){let l=this.shared,c=l.uShip.value.copy(t).divideScalar(Cn).add(et[e.home].at);if(l.uBeta.value.copy(a),l.uPixel.value=o/1e3,et.forEach((x,m)=>{let p=e.star(m,da).sub(t).length(),g=ee[0].radius/p*o/(2*r),b=x.V+5*Math.log10(Math.max(p/Cn,1e-9)/32.6156);this.setDot(ee.length+m,da.divideScalar(p),Ms(x.T,Cs),Math.min(yh(b),400)*(m===e.home?1-ie((g-.4)/.5,0,1):1))}),this.dots.attributes.position.needsUpdate=this.dots.attributes.light.needsUpdate=!0,!this.galaxy)return;let h=this.galaxy.geometry,u=a.length()>.05,f=this.share*(u&&this.share<.8?.6:1),d=Math.atan(Math.hypot(s,r))+c.length()/64+.03,v=da.set(0,0,-1).applyQuaternion(n);this.galaxyGain.value=f0/f*(1-.8*a.length()),h.groups.length=0;for(let x=0;x<ua;x++){if(!u&&v.angleTo(this.middle[x])>d+this.wide[x])continue;let m=this.start[x],p=Math.floor((this.start[x+1]-m)*f),g=h.groups.at(-1);g&&g.start+g.count===m?g.count+=p:h.addGroup(m,p,0)}}setDot(e,t,n,s){t.toArray(this.dotPos,e*3),this.dotLum[e*4]=n.r,this.dotLum[e*4+1]=n.g,this.dotLum[e*4+2]=n.b,this.dotLum[e*4+3]=s}};var pa=40,ma=9e3,xS=210,p0=`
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
`,_h=class{group=new Bt;threads=[];flash;spots;localEvent;localSpot;per;thin={value:.001};local={value:1};at=new T(9,9,9);constructor(e,t){let n=this.spots=new Float32Array(ma*3);for(let g=0;g<ma;g++){let b=1-2*(g+.5)/ma,S=Math.sqrt(1-b*b),w=g*2.399963;n.set([Math.cos(w)*S,b,Math.sin(w)*S],g*3)}let s=new it({glslVersion:bt,uniforms:{...e,uThin:this.thin,uLocal:this.local},side:Ot,transparent:!0,depthWrite:!1,blending:on,vertexShader:`${qn} ${p0}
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
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); ${Xn}
        }`,fragmentShader:`precision highp float; ${Nn} in vec2 vQ; in float vA, vHeat, vSeed, vBody; out vec4 frag; uniform float uStorm; ${Yt} ${or}
        void main(){ ${$n}
          float n = vnoise(vec3(vQ.x * 17. - uStorm * 1.5, vSeed, vQ.y * 1.3)) * .65 + vnoise(vec3(vQ.x * 53. - uStorm * 3.1, vSeed + 9., vQ.y * 2.6)) * .35;
          if (vBody > .5) n = n * .45 + fbm(vec3(vQ.x * 9. - uStorm * .9, vSeed, vQ.y * 2.2)) * .75;
          float soft = max(exp(-vQ.y * vQ.y * 3.4) - .034, 0.), heat = clamp(vHeat * (.35 + n) + soft * .22 - .12, 0., 1.);
          vec3 c = mix(vec3(1., .13, .015), vec3(1., .62, .2), smoothstep(.15, .75, heat)); c = mix(c, vec3(1., .93, .75), smoothstep(.72, 1., heat));
          frag = vec4(star(c * soft * vA * (.25 + 1.5 * n * n + heat * .9) * 1.15), 1.); }`}),r=Math.round(170*t),o=Math.round(70*t),a=16,l=26,c=[],h=[],u=[];for(let g=0;g<r;g++)for(let b=0;b<a;b++)c.push(g+1),h.push(b+1),u.push(0);for(let g=0;g<o;g++)for(let b=0;b<l;b++)c.push(r+g+1),h.push(b+1),u.push(1);this.threads.push(this.own(new Ye(this.ribbons(c,h,u),s))),this.per=10;let f=Math.round(xS*Math.min(1,t)),d=[],v=[],x=[];for(let g=0;g<f;g++)for(let b=0;b<this.per;b++)d.push(0),v.push(b+1),x.push(g%4===0?1:0);let m=this.ribbons(d,v,x);this.localEvent=m.getAttribute("aEvent"),this.localSpot=m.getAttribute("aSpot"),this.localEvent.setUsage(Oc),this.localSpot.setUsage(Oc),this.threads.push(this.own(new Ye(m,s)));let p=new zr;p.setAttribute("position",new Ze(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),p.setIndex([0,1,2,0,2,3]),p.setAttribute("aEvent",new ti(new Float32Array(Array.from({length:o},(g,b)=>r+b+1)),1)),p.setAttribute("aSpot",new ti(new Float32Array(o*4),4)),p.instanceCount=o,this.flash=this.own(new Ye(p,new it({glslVersion:bt,uniforms:{...e,uLocal:this.local},transparent:!0,depthWrite:!1,blending:on,side:Ot,vertexShader:`${qn} ${p0} uniform vec3 uRight, uUp; out vec2 vQ; out float vK, vT;
        void main(){ storm(); vec3 p = place(Dir * (1. + S * .12)); vQ = position.xy; vT = T; vK = smoothstep(0., .012, T) * exp(-T * 13.) * smoothstep(-.05, .22, dot(Dir * uToBody, normalize(-p)));
          float size = S * uR * (.55 + 2.2 * T); p += (uRight * position.x + uUp * position.y) * size - normalize(p) * min(size, .5 * length(p)); /* in front of the surface it sits on */ gl_Position = vK < .004 ? vec4(0., 0., -9., 1.) : projectionMatrix * viewMatrix * vec4(p, 1.); ${Xn} }`,fragmentShader:`precision highp float; ${Nn} in vec2 vQ; in float vK, vT; out vec4 frag; ${Yt} ${or}
        void main(){ ${$n} float r = length(vQ); if (r > 1.) discard; float n = vnoise(vec3(vQ / max(r, .01) * 4., vT * 20.)); float g = pow(1. - r, 2.2) * (.7 + .6 * n) + exp(-r * r * 60.) * 2.;
          frag = vec4(star(mix(vec3(1., .45, .12), vec3(1., .95, .85), clamp(g, 0., 1.)) * g * vK * 5.5), 1.); }`}))),this.flash.renderOrder=7}ribbons(e,t,n){let s=new zr,r=new Float32Array((pa+1)*6),o=[];for(let l=0;l<=pa;l++)r.set([l/pa,-1,0,l/pa,1,0],l*6),l<pa&&o.push(l*2,l*2+1,l*2+2,l*2+1,l*2+3,l*2+2);s.setAttribute("position",new Ze(r,3)),s.setIndex(o);let a=(l,c,h)=>s.setAttribute(l,new ti(c,h));return a("aEvent",new Float32Array(e),1),a("aThread",new Float32Array(t),1),a("aKind",new Float32Array(n),1),a("aSpot",new Float32Array(e.length*4),4),s.instanceCount=e.length,s}own(e){return e.frustumCulled=!1,e.matrixAutoUpdate=!1,e.matrixWorldAutoUpdate=!1,e.renderOrder=6,this.group.add(e),e}update(e,t,n,s,r){let o=e.length()/t-1,a=s&&o<.5;if(this.threads[0].visible=this.flash.visible=s,this.threads[1].visible=a,this.thin.value=r*.75,!a)return;this.local.value=Math.min(1,Math.max(.001,(.5-o)/.3));let l=_S.copy(e).negate().applyQuaternion(bS.copy(n).invert()).normalize();if(l.distanceTo(this.at)<.012)return;this.at.copy(l);let c=this.spots,h=this.localEvent.count/this.per,u=[],f=Math.cos(Math.min(1.2,2.2*Math.sqrt(h*1.25/ma)));for(let v=0;v<ma;v++){let x=c[v*3]*l.x+c[v*3+1]*l.y+c[v*3+2]*l.z;x>f&&u.push({i:v,d:x})}u.sort((v,x)=>x.d-v.d);let d=[[],[]];for(let v of u)d[v.i%4===0?1:0].push(v.i);for(let v=0;v<h;v++){let x=d[v%4===0?1:0].shift()??-1;for(let m=0;m<this.per;m++){let p=v*this.per+m;this.localEvent.setX(p,1e3+x),x<0?this.localSpot.setXYZW(p,0,0,-1,1e-7):this.localSpot.setXYZW(p,c[x*3],c[x*3+1],c[x*3+2],.01+.034*(x*.618034%1)**2)}}this.localEvent.needsUpdate=this.localSpot.needsUpdate=!0}},_S=new T,bS=new ke;var g0=260,m0=`
uniform vec3 uC; uniform float uR; uniform mat3 uToBody;
// nearest approach of the line of sight to the centre, in solar radii, measured from the centre
vec3 closest(vec3 d){ return -(uC - d * dot(d, uC)) / uR; }
`,bh=class{group=new Bt;storms;u;disc;corona;halo;constructor(e,t){this.u={...e,uTime:{value:0},uStorm:{value:0},uNearness:{value:0},uClose:{value:0},uFine:{value:0},uRight:{value:new T},uUp:{value:new T},uC:{value:new T},uR:{value:1},uToBody:{value:new Ue},uPole:{value:new T(0,1,0)},uTint:{value:new Fe(1,1,1)},uHot:{value:new Re}};let n=new Nt(1,128,64),s=`${qn} out vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; ${Xn} }`;this.disc=new Ye(n,new it({glslVersion:bt,uniforms:this.u,side:$t,vertexShader:s,fragmentShader:`precision highp float; ${Nn} in vec3 vW; out vec4 frag; uniform float uTime, uStorm, uNearness, uFine; ${Yt} ${or} ${m0} ${n0}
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
          frag = vec4(star(mix(c * ${g0.toFixed(1)} * mix(1., .006, uNearness), fire * 1.05, uNearness * uNearness)), 1.); }`}));let r=`
      vec3 glow(vec3 d, float r, float lat, float t){
        float rays = fbm(vec3(d * 3.2 + t)) * .75 + fbm(vec3(d * 11. + t * 2. + r * .12)) * .45;
        float stream = pow(1. - abs(lat), 3.) * .8 + .45; // long streamers near the equator, short plumes at the poles
        float f = pow(1. / r, 3.4) * (.35 + rays * 1.15) * stream + pow(1. / r, 9.) * .9;
        vec3 c = vec3(1., .97, .94) * f * smoothstep(7., 3., r) * .55;
        float pr = smoothstep(.62, .8, fbm(vec3(d * 6.5 + 4. + t))); // prominences
        return c + vec3(1., .22, .16) * pr * smoothstep(.09, 0., r - 1. - .045 * pr) * 1.6 * (1. - uNearness);
      }`;this.corona=new Ye(new ns(2,2),new it({glslVersion:bt,uniforms:this.u,blending:on,transparent:!0,depthWrite:!1,vertexShader:`${qn} uniform vec3 uRight, uUp; out vec2 vQ; void main(){ vQ = position.xy * 7.; vec4 w = modelMatrix * vec4(0., 0., 0., 1.); w.xyz += (uRight * position.x + uUp * position.y) * 7. * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * viewMatrix * w; ${Xn} if (gl_Position.w > 0.) gl_Position /= gl_Position.w; /* so far away, dividing later loses precision */ }`,fragmentShader:`precision highp float; ${Nn} in vec2 vQ; out vec4 frag; uniform float uTime, uClose, uNearness; uniform vec3 uRight, uUp, uPole; ${Yt} ${or} ${r}
        void main(){ ${$n}
          float r = length(vQ); if (r < .97 || r > 7. || uClose >= 1.) discard; vec3 d = (uRight * vQ.x + uUp * vQ.y) / r;
          frag = vec4(star(glow(d, r, dot(d, uPole), uTime * .00006) * (1. - uClose)), 1.); }`})),this.halo=new Ye(n,new it({glslVersion:bt,uniforms:this.u,side:$t,blending:on,transparent:!0,depthWrite:!1,vertexShader:s,fragmentShader:`precision highp float; ${Nn} in vec3 vW; out vec4 frag; uniform float uTime, uClose, uNearness; uniform vec3 uPole; ${Yt} ${or} ${r} ${m0}
        void main(){ ${$n}
          vec3 d = normalize(vW), q = closest(d), me = -uC / uR; float r = length(q);
          if (dot(d, uC) < 0.) { r = length(me); q = me; }
          if (r < .9996 || r > 7.) discard;
          // low over the surface the glow hugs the horizon and the sky above turns black
          float high = length(me) - 1., low = 1. - smoothstep(.05, 1.4, high), lift = dot(d, uC) < 0. ? 1. + 2. * dot(d, normalize(me)) : (r - 1.) / max(high, 1e-4);
          vec3 e = q / r; frag = vec4(star(glow(e, max(r, 1.), dot(e, uPole), uTime * .00006) * uClose * mix(vec3(1.), vec3(.7, .36, .2), uNearness) * mix(1., .62 * exp(-2.6 * lift) + .02, low)), 1.); }`})),this.corona.renderOrder=5,this.halo.renderOrder=4,this.storms=new _h(this.u,t);for(let o of[this.disc,this.corona,this.halo])o.frustumCulled=!1,o.matrixAutoUpdate=!1,o.matrixWorldAutoUpdate=!1,this.group.add(o);this.group.add(this.storms.group),this.group.matrixAutoUpdate=!1}update(e,t,n,s,r,o,a,l,c,h,u){let f=this.u,d=e.length(),v=t/d,x=p=>Math.max(0,Math.min(1,p)),m=Ms(u,wS);f.uTint.value.copy(h),f.uHot.value.set(1.5*m.r**1.7,1.5*m.g**1.7,1.5*m.b**1.7,.92*ki(5900,8200,u)),f.uTime.value=s%1e6,f.uStorm.value=r%2e4,f.uNearness.value=c?1:x((v-.02)/.12),f.uClose.value=c?1:x((v-.075)/.05),f.uFine.value=x(1.3-(d/t-1)/.12),f.uRight.value.copy(o),f.uUp.value.copy(a),f.uC.value.copy(e),f.uR.value=t,f.uToBody.value.setFromMatrix4(SS.makeRotationFromQuaternion(MS.copy(n).invert())),f.uPole.value.set(0,1,0).applyQuaternion(n),this.disc.matrixWorld.makeScale(t*1.002,t*1.002,t*1.002).setPosition(e),this.corona.matrixWorld.makeScale(t,t,t).setPosition(e),this.halo.matrixWorld.makeScale(t*7.2,t*7.2,t*7.2).setPosition(e),this.halo.visible=f.uClose.value>0,this.corona.visible=f.uClose.value<1,this.storms.update(e,t,n,c||v>.03,l)}},SS=new Ee,MS=new ke,wS=new Fe;var _0={low:{scale:.7,samples:2,detail:1.7,shadow:1024,steps:8,maps:4096,storms:.5,stars:.28},medium:{scale:.85,samples:2,detail:2.2,shadow:1536,steps:11,maps:4096,storms:.75,stars:.5},high:{scale:1,samples:4,detail:2.8,shadow:2048,steps:14,maps:8192,storms:1,stars:.75},ultra:{scale:1.25,samples:4,detail:3.6,shadow:4096,steps:20,maps:8192,storms:1.3,stars:1}},TS=new Set(["p_taurus","p_apollo17","p_tranquility","p_hadley","p_tycho","p_copernicus","p_jezero"]),Fd=3.3,v0=new Nt(1,128,64),AS=new T,y0=new Ee,Ct=new T,Ps=new T,no=new ke,ut=new Fe,ES=new Fe;function x0(i,e){if(e>=1+i)return 0;if(e<=Math.abs(i-1))return Math.min(1,i*i);let t=Math.acos(ie((e*e+1-i*i)/(2*e),-1,1)),n=Math.acos(ie((e*e+i*i-1)/(2*e*i),-1,1));return ie((t+i*i*n-.5*Math.sqrt(Math.max(0,(1+i-e)*(e+1-i)*(e-1+i)*(e+1+i))))/Math.PI,0,1)}var Sh=class{renderer;scene=new Qi;camera=new Tn(60,1,.08,4e13);air=new hh;stars;sun;deep=new dh;insideOf=-1;storm=100;shadows;post;visuals;solid;rings;pool;soil=r0();clouds=lr(!1);night=lr(!1);patchTex=new Map;quality;autoScale=1;onlineEarth=!0;blind=!1;time=0;gaze=null;home=null;sunHere=new Fe(1,1,1);sunTint=new Fe(1,1,1);sunFar=1;sunDir=new T(1,0,0);energyHere=Fd;depth=1;beta=new T;airBody=null;constructor(e,t,n){let s=document.createElement("canvas").getContext("webgl2");if(!s)throw new Error("webgl2");let r=!!s.getExtension("EXT_clip_control");s.getExtension("WEBGL_lose_context")?.loseContext(),this.quality=n,this.pool=t;let o=this.renderer=new qc({canvas:e,antialias:!1,powerPreference:"high-performance",reversedDepthBuffer:r,logarithmicDepthBuffer:!r,stencil:!1,alpha:!1});o.toneMapping=ii,o.autoClear=!1,o.info.autoReset=!1,o.setClearColor(0,1),s0(Math.min(n.maps,o.capabilities.maxTextureSize)),this.shadows=new vh(o,n.shadow),this.post=new gh(this.air.uniforms,this.clouds,n.steps),this.stars=new xh(n.stars),this.sun=new bh(this.post.view,n.storms),this.solid=o0(this.air.uniforms,this.shadows.uniforms),ar(this.clouds,`${Un}maps/earth_clouds.webp`,!0).catch(()=>{}),ar(this.night,`${Un}maps/earth_night.webp`,!0).catch(()=>{});let a=lr(!0);a.wrapS=1001,ar(a,`${Un}maps/saturn_ring.png`).catch(()=>{}),this.rings=new mh(a,ee[ht.saturn].radius),this.visuals=ee.map(l=>this.makeVisual(l,a)),t.onSlopes=l=>{let c=this.visuals[l.body],h=cr(l.data,l.w,l.h,!0);h.wrapT=1001,c.slopes?.dispose(),c.slopes=h,c.shared.tSlopes.value=h,c.shared.uSlopeRange.value.set(l.min,l.max)},this.scene.matrixWorldAutoUpdate=!1,this.camera.matrixWorldAutoUpdate=!0}groundFor(e,t,n){let s={...this.air.uniforms,...this.shadows.uniforms,uLampPos:this.solid.uLampPos,uLampDir:this.solid.uLampDir,uLampOn:this.solid.uLampOn};return e.id==="earth"&&Object.assign(s,{tNight:{value:this.night},tClouds:{value:this.clouds},uCloudTurn:{value:0}}),e.patches&&Object.assign(s,{tPatch0:{value:Gi(128,128,128)},tPatch1:{value:Gi(128,128,128)},uPatch0:{value:new Re(0,0,1,1)},uPatch1:{value:new Re(0,0,1,1)},uPatchOn:{value:{x:0,y:0,isVector2:!0}}}),Ld({map:t,slopes:n,soil:this.soil},s)}definesFor(e){let t={};return e.id==="earth"&&(t.EARTH="1"),e.patches&&(t.PATCH="1"),t}makeVisual(e,t){let n={def:e,rel:new T,px:0,dist:1e30,shared:null,map:null,slopes:null,asked:!1,loaded:!1,globe:null,giant:null,deck:null,surface:null,sun:new T(1,0,0),energy:1};if(e.kind==="star")return n;if(n.map=e.map?lr(!0):Gi(255,255,255,255,!0),e.kind==="gas")return n.giant=new ph(e,e.map?n.map:null,e.id==="saturn"?t:null),n;if(n.slopes=Gi(128,128,128),n.shared=this.groundFor(e,n.map,n.slopes),n.shared.uRadius.value=e.radius,ut.set(e.color),n.shared.uTint.value.set(ut.r,ut.g,ut.b),n.globe=this.still(new Ye(v0,ca(n.shared,{},this.definesFor(e)))),e.deck){n.shared.uVeil.value=.94;let s=e.deck.map?lr(!0):Gi(255,255,255,255,!0),r=Ld({map:s,slopes:Gi(128,128,128),soil:this.soil},{...this.air.uniforms});r.uRadius.value=e.radius+e.deck.height,ut.set(e.deck.color),r.uTint.value.set(ut.r,ut.g,ut.b),n.deck={mesh:this.still(new Ye(v0,ca(r,{},{}))),shared:r,map:s,loaded:!e.deck.map}}return n}still(e){return e.matrixAutoUpdate=!1,e.matrixWorldAutoUpdate=!1,e.frustumCulled=!1,e}prepare(e){let t=this.visuals[e];t.asked||!t.def.map||(t.asked=!0,ar(t.map,`${Un}maps/${t.def.map}.webp`).then(()=>{t.loaded=!0;let n=t.def.tint??[1,1,1];t.shared?.uTint.value.set(n[0],n[1],n[2])},()=>{t.asked=!1}),t.deck&&!t.deck.loaded&&ar(t.deck.map,`${Un}maps/${t.def.deck.map}.webp`).then(()=>{t.deck.loaded=!0,t.deck.shared.uTint.value.set(1,1,1)},()=>{}))}openSurface(e){let t=this.visuals[e],n=t.def;if(t.surface)return t.surface;this.prepare(e);let s=n.height?jr[n.height]:null;this.pool.addWorld({body:e,id:n.id,radius:n.radius,rough:n.rough??.4,craters:n.craters??0,assets:new URL(Un,location.href).href,height:n.height,patches:n.patches??[],live:n.id==="earth"&&this.onlineEarth,slopeStep:s&&s.w>2048&&this.quality.maps<8192?2:1,mapRes:n.map?2*Math.PI*n.radius/2048:n.radius*.12});for(let r of n.patches??[]){if(this.patchTex.has(r)||!jr[r])continue;let o=lr(!1);o.wrapS=1001,this.patchTex.set(r,o),TS.has(r)&&ar(o,`${Un}maps/${r}.webp`,!0).then(()=>{o.userData.ok=!0},()=>{})}return t.surface=new ch(n,e,this.pool,t.shared,this.definesFor(n)),t.surface}closeSurface(e){let t=this.visuals[e];t.surface&&(t.surface.dispose(),this.pool.dropWorld(e),t.surface=null)}surface(e){return this.visuals[e].surface}resize(e,t){let n=Math.min(window.devicePixelRatio||1,2),s=this.renderer;s.setPixelRatio(1);let r=this.quality.scale*this.autoScale*(n>1?Math.sqrt(n):1),o=Math.max(64,Math.round(e*r)),a=Math.max(64,Math.round(t*r));(s.domElement.width!==o||s.domElement.height!==a)&&s.setSize(o,a,!1),this.camera.aspect=e/t,this.post.resize(s,o,a,this.quality.samples)}place(e,t){let n=this.camera,s=this.renderer.domElement.height;n.fov!==t.fov&&(n.fov=t.fov),n.position.set(0,0,0),n.quaternion.copy(t.quat),n.updateProjectionMatrix(),n.updateMatrixWorld(!0);let r=s/(2*Math.tan(t.fov*Math.PI/360));this.time=e.t;let o=e.pos[t.ref],a=et[e.home],l=this.sunFar=Math.max(.05,Ps.copy(o).add(t.pos).length()/149597870700/Math.sqrt(a.L)),c=Ms(et[0].T,ES);if(e.home){let{r:u,g:f,b:d}=c,v=Ms(a.T,this.sunTint);v.setRGB(v.r/u,v.g/f,v.b/d)}else this.sunTint.setRGB(1,1,1);let h=Math.pow(ie(l,.05,45),1.65);for(let u=0;u<ee.length;u++){let f=this.visuals[u];if(f.rel.subVectors(e.pos[u],o).sub(t.pos),f.dist=f.rel.length(),f.px=f.dist<=f.def.radius?1e6:Math.asin(f.def.radius/f.dist)*r,u>0){let d=e.pos[u].length();f.sun.copy(e.pos[u]).multiplyScalar(-1/d),f.energy=Fd/(d/149597870700)**2*h}}this.insideOf=-1;for(let u=0;u<ee.length;u++){let f=this.visuals[u],d=f.def;!Vt(d)||f.dist>d.radius||(this.depth=f.dist/this.rim(u,e),this.depth<1&&(this.insideOf=u))}this.sunDir.copy(this.visuals[0].rel).normalize(),this.energyHere=Fd/l**2*h}blockers(e,t){let n=this.visuals[e],s=0;for(let r=1;r<ee.length&&s<4;r++){if(r===e)continue;let o=this.visuals[r];Ct.subVectors(o.rel,n.rel);let a=Ct.dot(n.sun);if(a<=0||a>5e10)continue;Ct.addScaledVector(n.sun,-a).length()<n.def.radius+o.def.radius+a*.0095&&t[s++].set(o.rel.x/1e3,o.rel.y/1e3,o.rel.z/1e3,o.def.radius/1e3)}for(;s<4;)t[s++].w=0}sunSeen(e){let t=Ct.subVectors(this.visuals[0].rel,e),n=t.length(),s=ee[0].radius/n;t.divideScalar(n);let r=1;for(let o=1;o<ee.length;o++){let a=this.visuals[o];Ps.subVectors(a.rel,e);let l=Ps.length(),c=a.def.radius*(a.def.squash??1),h=Ps.dot(t);if(h<=0||l<=c||h>n)continue;let u=Math.asin(c/l),f=Math.acos(ie(h/l,-1,1));f>u+s||(r*=1-x0(u/s,f/s))}return r}render(e,t,n,s,r,o){let a=this.renderer,l=this.scene,c=this.camera;a.info.reset();let h=l.children.filter(P=>P.userData.keep);l.children.length=0,l.children.push(this.stars.group,...h);let u=this.visuals.map((P,U)=>({i:U,k:P.dist/P.def.radius})).filter(P=>this.visuals[P.i].def.kind==="rock"&&(P.k<30||P.i===this.gaze?.body&&P.k<400&&this.visuals[P.i].px>250)).sort((P,U)=>P.k-U.k).slice(0,2).map(P=>P.i);this.visuals.forEach((P,U)=>{P.surface&&!u.includes(U)&&U!==this.home?.body&&P.dist/P.def.radius>45&&this.closeSurface(U)});let f=this.insideOf;if(this.home&&ee[this.home.body].kind==="rock"&&this.home.rel.length()<ee[this.home.body].radius*3){let P=this.openSurface(this.home.body);P.detail=this.quality.detail,P.gaze=null,P.update(this.home.rel,e.rot[this.home.body],n)}this.stars.only(!!this.gaze&&!this.gaze.stars);let d=-1,v=.006;f<0&&this.visuals.forEach((P,U)=>{P.def.air&&P.def.radius/P.dist>v&&(v=P.def.radius/P.dist,d=U)});let x=this.airBody=d>=0?ee[d]:null;this.air.use(a,x);let m=this.post.air.u,p=f<0?this.sunSeen(r):0;if(this.sunHere.copy(this.sunTint).multiplyScalar(p),this.air.uniforms.uSunSize.value=ie(ee[0].radius/this.visuals[0].dist,1e-4,.2),m.uFog.value.w=0,x){let P=this.visuals[d],U=this.air.uniforms;U.uAirCenter.value.copy(P.rel).multiplyScalar(.001);let z=P.dist<x.radius+x.air.top;U.uAir.value.w=z?Math.max(this.moonShade(d,r),.004):1,no.copy(e.rot[d]);let V=Ct.set(0,1,0).applyQuaternion(no),B=x.squash??1;m.uPole.value.set(V.x,V.y,V.z,1/B-1),m.uToBody.value.setFromMatrix4(y0.makeRotationFromQuaternion(no)).transpose(),m.uSun.value.copy(P.sun),m.uSunE.value.setScalar(P.energy),m.uOvercast.value=x.id==="earth"?1:0,m.uTimeS.value=n%5e3;let Y=Ps.copy(r).sub(P.rel),W=Y.length()-x.radius;if(W<x.air.top*1.5){let J=Y.normalize().dot(P.sun);this.air.sunlight(x,W,J,U.uSunSize.value,ut),this.sunHere.multiply(ut)}if(x.kind==="gas"){let J=this.dayAt(P,Ps.copy(P.rel).negate(),x),le=1-ie((P.dist-this.rim(d,e))/(x.air.scaleHeight*.8),0,1);m.uFog.value.set(J.x,J.y,J.z,le*le)}if(x.deck){let J=Math.exp(-(((P.dist-x.radius-x.deck.height)/5e3)**2)),le=ie(Ct.copy(P.rel).normalize().dot(P.sun)*-1+.1,.01,1);ut.set(x.deck.color).multiplyScalar(P.energy*.25*le),m.uFog.value.set(ut.r,ut.g,ut.b,J)}}if(this.visuals.forEach((P,U)=>{if(U===0)return;let z=P.def;P.px>2&&this.prepare(U);let V=P.px>.6,B=e.pos[U].length()/149597870700,Y=-Ct.copy(P.rel).normalize().dot(P.sun),W=ie((1+Y)/2,5e-4,1)**1.4,J=-26.74+5*Math.log10(B)-2.5*Math.log10(Math.max(1e-30,z.albedo*(z.radius/P.dist)**2*W));ut.set(z.color);let le=.3*ut.r+.5*ut.g+.2*ut.b;if(this.stars.setDot(U,Ct,ut.multiplyScalar(1/le),yh(J)*(1-ie((P.px-.6)/.9,0,1))),!V)return;let K=u.includes(U)&&P.px>14;if(P.giant){P.giant.update(P.rel,e.rot[U],this.time),P.giant.u.uSun.value.copy(P.sun),P.giant.u.uSunE.value.setScalar(P.energy),P.giant.u.uSunAng.value=ee[0].radius/e.pos[U].length(),this.blockers(U,P.giant.u.uBlock.value),l.children.push(P.giant.mesh),z.id==="saturn"&&(this.rings.update(P.rel,e.rot[U]),this.rings.u.uSun.value.copy(P.sun),this.rings.u.uSunE.value.setScalar(P.energy),l.children.push(this.rings.mesh));return}let de=P.shared;this.light(U,de,e);let $=P.dist-z.radius,ce=z.deck&&$>z.deck.height;if(P.deck&&ce){let se=P.deck.shared,Be=z.radius+z.deck.height;for(let gt of["uSun","uSunE","uRot"])se[gt].value.copy(de[gt].value);if(se.uBlock.value=de.uBlock.value,P.deck.mesh.matrixWorld.compose(P.rel,e.rot[U],Ct.set(Be,Be,Be)),l.children.push(P.deck.mesh),$>z.deck.height*3)return}K&&this.openSurface(U);let fe=this.home?.body===U?null:P.surface,we=this.gaze?.body===U?this.gaze:null;fe&&(fe.detail=this.quality.detail*ie(60/c.fov,1,we?1e5:3),fe.gaze=we?{dir:we.dir,spread:we.spread,base:this.quality.detail}:null,fe.paintOn=z.id==="earth"&&this.onlineEarth,fe.update(P.rel,e.rot[U],n),z.patches&&this.choosePatches(P,fe)),fe?.ready?ce||l.children.push(fe.group):ce||(P.globe.matrixWorld.compose(P.rel,e.rot[U],Ct.set(z.radius,z.radius,z.radius)),l.children.push(P.globe))}),this.blind)return;if(f>=0){let P=this.visuals[f],U=Ct.copy(P.rel).negate().applyQuaternion(no.copy(e.rot[f]).invert()).clone(),z=this.dayAt(P,Ct.copy(P.rel).negate(),P.def),V=ut.set(P.def.color);this.deep.update(P.def,U,this.depth,e.rot[f],z.set(z.x/Math.max(V.r,.01),z.y/Math.max(V.g,.01),z.z/Math.max(V.b,.01)),n,this.storm,t),l.children.length=0,l.children.push(this.deep.mesh,...h)}let g=this.visuals[0],b=this.gaze?.body===0&&this.gaze.filter;this.sun.update(g.rel,g.def.radius,e.rot[0],this.time,this.storm,Ct.set(1,0,0).applyQuaternion(c.quaternion),Ps.set(0,1,0).applyQuaternion(c.quaternion),2*Math.tan(c.fov*Math.PI/360)/a.domElement.height,b,this.sunTint,et[e.home].T),f<0&&l.children.push(this.sun.group);let S=this.visuals[u[0]??-1],w=S?.surface,_=this.shadows.scene.children.filter(P=>P.userData.keep);this.shadows.scene.children.length=0,this.shadows.scene.children.push(..._),!!w&&w.ready&&S.dist-S.def.radius<72e3?(this.shadows.scene.children.push(w.shadowGroup),this.shadows.render(a,Ct.copy(S.rel).normalize().dot(S.sun)<.12,S.sun,w.eye,e.rot[u[0]],r)):this.shadows.render(a,p>0,this.sunDir,Ct.set(0,0,0),no.identity(),r,!0),this.lightSolids(r,x);let M=Math.tan(c.fov*Math.PI/360),L=M*c.aspect,C=this.post.view;this.stars.update(e,Ct.copy(this.visuals[0].rel).negate().clone(),c.quaternion,L,M,a.domElement.height,this.beta),C.uRight.value.set(1,0,0).applyQuaternion(c.quaternion).multiplyScalar(L),C.uUp.value.set(0,1,0).applyQuaternion(c.quaternion).multiplyScalar(M),C.uFwd.value.set(0,0,-1).applyQuaternion(c.quaternion),C.uNear.value=c.near,C.uFar.value=c.far,C.uLogDepth.value=a.capabilities.logarithmicDepthBuffer?2/(Math.log(c.far+1)/Math.LN2):0,a.setRenderTarget(this.post.scene),a.clear(!0,!0,!1),a.render(l,c);let D=this.post.final.u,F=this.post.exposure;if(F.uLim.value.y=b?.7:f<0?5/(1+10*ee[0].radius/g.dist):5,Ct.copy(this.sunDir).applyQuaternion(no.copy(c.quaternion).invert()),Ct.z<0&&f<0&&!b){let P=.5-Ct.x/Ct.z/L/2,U=.5-Ct.y/Ct.z/M/2,z=Math.tan(Math.min(1.4,ee[0].radius/g.dist))/2,V=this.sunHere,B=Math.max(V.r,V.g,V.b),Y=ie(1.6-2*Math.max(Math.abs(P-.5),Math.abs(U-.5)),0,1),W=x?ie(1-(this.visuals[d].dist-x.radius)/(x.air.scaleHeight*3.2),0,1)*ie(x.air.density*4,0,1):0,J=g.def.radius/g.dist;D.uFlare.value.set(P,U,Y*(B>0?1:0)*ie(Math.pow(.00465/J,-.35),.25,1.4)*ie(1.2-J*9,0,1)*(.35+.65*(1-W))*(1-ki(1.6,4,Math.log10(this.sunFar))),Math.max(.02,1-W*1.15)*ie(.03/J,.05,1)),D.uFlareC.value.set(V.r,V.g*.96,V.b*.9),F.uSunAt.value.set(P,U,z/L,z/M),F.uSunFar.value=Math.min(g.dist*.5,1e19)}else D.uFlare.value.z=0,F.uSunAt.value.w=0;D.uFx.value.set(c.aspect,.055,n%10),this.post.finish(a,t,s,o)}rim(e,t){let n=this.visuals[e],s=new T().copy(n.rel).applyQuaternion(new ke().copy(t.rot[e]).invert()).divideScalar(-n.dist).y,r=n.def.squash??1;return n.def.radius/Math.sqrt(1-s*s+s*s/(r*r))}dayAt(e,t,n){let s=ie(t.normalize().dot(e.sun)*.9+.08,.004,1)*e.energy*.28;return ut.set(n.color),AS.set(ut.r,ut.g,ut.b).multiplyScalar(s)}lightSolids(e,t){let n=this.solid,s=1,r=0;this.visuals.forEach((c,h)=>{if(h===0)return;let u=c.def.radius/Ps.subVectors(c.rel,e).length();u>r&&(r=u,s=h)}),r=Math.min(1,r);let o=this.visuals[s],a=o.def;n.uSunDir.value.copy(this.sunDir),n.uSunLight.value.copy(this.sunHere).multiplyScalar(this.energyHere),n.uSunRaw.value.copy(this.sunTint).multiplyScalar(this.energyHere),n.uUp.value.subVectors(e,o.rel).normalize(),ut.set(a.color),n.uGround.value.copy(ut).multiplyScalar(a.albedo*1.1/Math.max(.05,.3*ut.r+.5*ut.g+.2*ut.b)),n.uAround.value.setRGB(.8,.9,1.1).multiplyScalar(.035*ki(1.8,3.2,Math.log10(this.sunFar)));let l=ie((ee[0].radius/this.visuals[0].dist-.1)/.6,0,1);if(l>0&&n.uAround.value.setRGB(.5,.24,.09).multiply(this.sunTint).multiplyScalar(l),n.uLampOn.value>0&&n.uAround.value.addScalar(.16*n.uLampOn.value),this.insideOf>=0){let c=this.deep.light;n.uAround.value.setRGB(c.x,c.y,c.z).multiplyScalar(1.5),n.uUp.value.subVectors(e,this.visuals[this.insideOf].rel).normalize(),n.uSunDir.value.copy(n.uUp.value).negate(),n.uSunLight.value.setRGB(c.x,c.y,c.z).multiplyScalar(1.4),n.uSunRaw.value.setScalar(0),n.uCap.value.set(1,0,0,0);return}n.uCap.value.set(Math.sqrt(Math.max(0,1-r*r)),r*r,t===a&&o.dist<a.radius+(a.air?.top??0)?1:0,this.shadows.enabled?1:0)}moonShade(e,t){let n=1,s=this.visuals[0].rel,r=s.length();for(let o=1;o<ee.length;o++){if(o===e||ee[o].parent!==ee[e].id&&ee[e].parent!==ee[o].id)continue;let a=this.visuals[o],l=Ct.subVectors(a.rel,t).length(),c=a.def.radius/l,h=ee[0].radius/r,u=Ct.angleTo(s);Ct.dot(s)<=0||u>c+h||(n*=1-x0(c/h,u/h))}return n}light(e,t,n){let s=this.visuals[e];t.uRot.value.setFromMatrix4(y0.makeRotationFromQuaternion(n.rot[e])),t.uSun.value.copy(s.sun),t.uSunE.value.setScalar(s.energy),t.uTime.value=this.time%3600,t.uSunAng.value=ee[0].radius/n.pos[e].length(),this.blockers(e,t.uBlock.value);let r=s.def.parent?ht[s.def.parent]:0;if(t.uShineE.value.set(0,0,0),r>0){let o=this.visuals[r],a=Ct.subVectors(o.rel,s.rel),l=a.length();a.divideScalar(l);let c=ie((1-a.dot(o.sun))/2,0,1)**1.5,h=s.energy*o.def.albedo*(o.def.radius/l)**2*c*.67;t.uShine.value.copy(a),ut.set(o.def.color),t.uShineE.value.set(ut.r,ut.g,ut.b).multiplyScalar(h*2)}t.uOwnAir.value=this.airBody===s.def?1:0}choosePatches(e,t){let n=Math.asin(ie(t.eye.y/t.eye.length(),-1,1))*57.29578,s=Math.atan2(-t.eye.z,t.eye.x)*57.29578,r=e.shared,o=r.uPatchOn.value,a=(e.def.patches??[]).filter(l=>this.patchTex.get(l)?.userData.ok).map(l=>{let c=jr[l].rect,h=(c[0]+c[2])/2,u=(c[1]+c[3])/2,f=Math.max(Math.abs(s-h)/(c[2]-c[0]),Math.abs(n-u)/(c[3]-c[1]));return{p:l,k:f,size:jr[l].size}}).filter(l=>l.k<8).sort((l,c)=>l.k*l.size-c.k*c.size).slice(0,2).sort((l,c)=>c.size-l.size);o.x=o.y=0,a.forEach((l,c)=>{(c?r.tPatch1:r.tPatch0).value=this.patchTex.get(l.p),(c?r.uPatch1:r.uPatch0).value.fromArray(jr[l.p].rect),c?o.y=1:o.x=1})}};var hr=[[-13.5,.05,-.42,-.52],[-13.3,.32,-.22,-.68],[-12.5,.82,.1,-.93],[-11.2,1.3,.52,-1.14],[-10.4,1.52,.8,-1.24],[-9.4,1.74,1.4,-1.33],[-8.4,1.9,1.9,-1.4],[-7.4,2.02,2.08,-1.45],[-5,2.2,2.08,-1.5],[-1,2.34,2,-1.5],[4,2.36,1.92,-1.5],[8,2.22,1.78,-1.4],[11,1.92,1.5,-1.12],[12.4,1.66,1.24,-.86]],Od=-13.5,RS=12.4,kd=RS-Od;function CS(i){let e=0;for(;e<hr.length-2&&hr[e+1][0]<i;)e++;let t=s=>hr[Math.max(0,Math.min(hr.length-1,s))],n=Math.max(0,Math.min(1,(i-hr[e][0])/(hr[e+1][0]-hr[e][0])));return[1,2,3].map(s=>{let r=t(e+1)[0]-t(e)[0],o=(t(e+1)[s]-t(e-1)[s])/(t(e+1)[0]-t(e-1)[0])*r,a=(t(e+2)[s]-t(e)[s])/(t(e+2)[0]-t(e)[0])*r,l=n*n,c=l*n;return(2*c-3*l+1)*t(e)[s]+(c-2*l+n)*o+(3*l-2*c)*t(e+1)[s]+(c-l)*a})}function PS(i,e,t=new T){let n=Od+e*kd,[s,r,o]=CS(n),a=(i-.25)*Math.PI*2,l=Math.cos(a),c=Math.sin(a),h=-.45+Math.max(0,r-1)*.12,u=c>=0,f=u?.86:.62,d=Math.sign(l)*Math.pow(Math.abs(l),u?.8:.72)*s;return t.set(d,h+Math.sign(c)*Math.pow(Math.abs(c),f)*(u?r-h:h-o),n)}function w0(i,e,t,n=!1){let s=new Float32Array((i+1)*(e+1)*3),r=new Float32Array((i+1)*(e+1)*2),o=[],a=new T;for(let c=0,h=0;c<=e;c++)for(let u=0;u<=i;u++,h++)t(u/i,c/e,a),a.toArray(s,h*3),r[h*2]=u/i,r[h*2+1]=c/e;for(let c=0;c<e;c++)for(let h=0;h<i;h++){let u=c*(i+1)+h;o.push(u,u+1,u+i+2,u,u+i+2,u+i+1)}let l=new at;if(l.setAttribute("position",new Ze(s,3)),l.setAttribute("uv",new Ze(r,2)),l.setIndex(o),l.computeVertexNormals(),n){let c=l.getAttribute("normal"),h=new T,u=new T;for(let f=0;f<=e;f++){let d=f*(i+1),v=d+i;h.fromBufferAttribute(c,d).add(u.fromBufferAttribute(c,v)).normalize(),c.setXYZ(d,h.x,h.y,h.z),c.setXYZ(v,h.x,h.y,h.z)}}return l}var IS=()=>w0(96,150,(i,e,t)=>PS(i,e*e*.25+e*.75,t),!0);function T0(){let i=IS(),e=i.getAttribute("uv");for(let t=0;t<e.count;t++){let n=e.getY(t);e.setY(t,n*n*.25+n*.75)}return new fn().add(i,{color:16777215}).build()}var LS=i=>2.6*(.2969*Math.sqrt(i)-.126*i-.3516*i*i+.2843*i**3-.1015*i**4),DS=[[1.5,-.62,-6.6,10.6,.62],[2.6,-.62,-2.6,10.6,.74],[4.1,-.6,.6,10.4,.66],[6.4,-.52,3.6,10.1,.4],[8.9,-.42,6.1,9.9,.2]],NS=[[8.9,-.42,6.1,9.9,.2],[9.25,-.1,6.35,10,.2],[9.75,1.4,7.7,10.5,.15],[10.15,2.75,8.95,10.9,.08]];function b0(i,e){return w0(48,28,(t,n,s)=>{let r=n*(i.length-1),o=Math.min(i.length-2,Math.floor(r)),a=r-o,l=i[o].map((d,v)=>d+(i[o+1][v]-d)*a),c=t<.5,h=(1-Math.cos((c?1-t*2:t*2-1)*Math.PI))/2,u=LS(h)*l[4]*(c?-1:1)*.5,f=e?Math.min(1,n*2.2):0;s.set(l[0]-u*f,l[1]+u*(1-f),l[2]+(l[3]-l[2])*h)},!0)}var Q=(i=0,e=0,t=0,n=0,s=0,r=0,o=1,a=o,l=o)=>new Ee().compose(new T(i,e,t),new ke().setFromEuler(new Pi(n,s,r)),new T(o,a,l)),US=new Ee().makeScale(-1,1,1),S0={color:14276818,rough:.42},ga={color:1513499,rough:.62},ur={color:9277590,rough:.32,metal:1},FS={color:14239759,rough:.4},Mh={color:5591116,rough:.38,metal:1},M0=(i,e,t)=>new ts([0,.08,.2,.4,.65,.85,1].map(n=>new Le(i+(e-i)*Math.pow(n,.62),n*t)),40),A0=[{p:new T(0,.2,14.05),r:.98},{p:new T(-4.1,-.52,12.75),r:.62},{p:new T(4.1,-.52,12.75),r:.62}],Bd=[new T(-1.05,-1.42,-8),new T(1.05,-1.42,-8),new T(-1.2,-1.42,7.6),new T(1.2,-1.42,7.6)];function E0(){let i=new fn,e=(r,o,a=new Ee)=>{i.add(r,o,a),i.add(r,o,US.clone().multiply(a))},t=(r,o)=>{let a=kS(r,(l,c)=>o||l>.5?1:0,l=>Math.abs(l-.5)<.1);e(a[0],ga),e(a[1],S0),e(a[2],{color:2829360,rough:.5})};t(b0(DS,!1),!1),t(b0(NS,!0),!0),e(new Te(5.4,.035,.05),{color:3487290,rough:.8},Q(5.8,-.4,9.15,0,.09,.03)),e(new Te(.05,.03,1.2),{color:3487290,rough:.8},Q(6.4,-.41,9.6));let n=new ts([[0,0],[.3,.12],[.58,.45],[.78,1.1],[.88,2.2],[.9,6],[.84,9],[.7,11]].map(r=>new Le(r[0],r[1])),40);e(n,S0,Q(4.1,-.52,.9,Math.PI/2,0,0,1.05,1,.92)),e(new Oe(.905,.905,.42,40,1,!0),FS,Q(4.1,-.52,4.2,Math.PI/2,0,0,1.06,1,.93)),e(new Oe(.71,.86,1.1,40,1,!0),Mh,Q(4.1,-.52,11.35,-Math.PI/2,0,0,1.05,1,.92)),e(new Oe(.93,.93,7.2,24,1,!0,-Math.PI/2+.15,Math.PI-.3),ga,Q(4.1,-.52,5.6,Math.PI/2,0,0,1.06,1,.95));let s=r=>({color:10470655,rough:1,glow:26*(r>.8?1:.9),lamp:1});i.add(M0(.42,.98,1.65),Mh,Q(0,.2,12.4,Math.PI/2)),i.add(new Oe(.4,.4,.02,32),s(1),Q(0,.2,12.5,Math.PI/2)),e(M0(.3,.62,1),Mh,Q(4.1,-.52,11.75,Math.PI/2)),e(new Oe(.29,.29,.02,32),s(.5),Q(4.1,-.52,11.82,Math.PI/2));for(let r of[.35,.65,.95])i.add(new ni(.42+.56*Math.pow(r,.62),.025,6,40),ur,Q(0,.2,12.4+1.65*r));i.add(new Oe(1,1,.1,40),ga,Q(0,.2,12.38,Math.PI/2,0,0,1.62,1,1.02)),i.add(new ni(.5,.08,8,32),ur,Q(0,.2,12.45)),i.add(new Oe(.78,.9,.34,40),{color:12172221,rough:.4,metal:.6},Q(0,2.1,-4.4)),i.add(new ni(.62,.06,8,40),ur,Q(0,2.28,-4.4,Math.PI/2)),i.add(new Oe(.55,.55,.03,40),ga,Q(0,2.27,-4.4));for(let r of Bd)i.add(new Oe(.36,.42,.16,28),Mh,Q(r.x,r.y-.06,r.z)),i.add(new Oe(.3,.3,.02,28),{color:10930431,rough:1,glow:14,lamp:2},Q(r.x,r.y-.145,r.z));for(let[r,o,a,l]of[[1.42,-.2,-10.6,0],[2.1,.7,9.6,0]])for(let c of[-.24,.24])e(new Oe(.09,.06,.12,14),ur,Q(r,o,a+c,0,l,-Math.PI/2+.25));return i.add(new Te(.04,.42,.5),ga,Q(0,2.2,1.2,-.35)),i.add(new Oe(.012,.022,.9,8),ur,Q(.42,-.5,-13.3,Math.PI/2)),i.add(new Te(.05,.1,.34),{color:1113936,glow:9},Q(9.32,-.1,7.1)),i.add(new Te(.05,.1,.34),{color:16717832,glow:9},Q(-9.32,-.1,7.1)),e(new Te(.04,.12,.2),{color:16777215,glow:30,lamp:3},Q(10.18,2.62,10.4)),i.add(new Te(.16,.05,.16),{color:16719888,glow:24,lamp:3},Q(0,2.02,4)),i.build()}function kS(i,e,t){let n=i.index,s=i.getAttribute("uv"),r=[[],[],[]];for(let o=0;o<n.count;o+=3){let a=n.getX(o),l=n.getX(o+1),c=n.getX(o+2),h=(s.getX(a)+s.getX(l)+s.getX(c))/3,u=(s.getY(a)+s.getY(l)+s.getY(c))/3;r[t(h)?2:e(h,u)].push(a,l,c)}return r.map(o=>{let a=i.clone();return a.setIndex(o),a})}function R0(i){let e=new fn,t=i?2:1.62,n=i?.45:.33,s={color:1710619,rough:.92},r=-t;e.add(new Oe(.12,.12,t*.62,16),{color:15132386,rough:.35},Q(0,-t*.31,0)),e.add(new Oe(.075,.075,t*.5,16),{color:14211806,rough:.12,metal:1},Q(0,-t*.75,0)),e.add(new Oe(.045,.045,t*.85,10),{color:13619146,rough:.4},Q(0,-t*.36,t*.24,.62)),e.add(new Te(.05,t*.3,.16),ur,Q(0,-t*.66,-.13,.12)),e.add(new Oe(.06,.06,i?.72:.5,12),ur,Q(0,r,0,0,0,Math.PI/2));for(let o of[-1,1]){let a=o*(i?.27:.18),l=i?.26:.18;e.add(new ts([[n*.55,-l/2],[n*.92,-l/2],[n,-l/3],[n,l/3],[n*.92,l/2],[n*.55,l/2]].map(c=>new Le(c[0],c[1])),36),s,Q(a,r,0,0,0,Math.PI/2)),e.add(new Oe(n*.56,n*.56,l*.8,24),{color:12106688,rough:.35,metal:1},Q(a,r,0,0,0,Math.PI/2))}if(!i)for(let o of[-1,1])e.add(new Oe(.1,.07,.1,18),{color:16773848,glow:12},Q(o*.17,-.55,-.12,Math.PI/2-.15));return e.build()}var zd=[{hinge:new T(0,-1.1,-8.2),main:!1,fold:1.62},{hinge:new T(-4.1,-.6,4.6),main:!0,fold:-1.6},{hinge:new T(4.1,-.6,4.6),main:!0,fold:-1.6}];function C0(){let t=()=>{let p=document.createElement("canvas");return p.width=2048,p.height=4096,p},n=t(),s=t(),r=n.getContext("2d"),o=s.getContext("2d"),a=p=>p*2048,l=p=>(p-Od)/kd*4096,c=7,h=()=>(c=c*16807%2147483647)/2147483647;r.fillStyle="#e4e2db",r.fillRect(0,0,2048,4096),o.fillStyle="rgb(160,110,0)",o.fillRect(0,0,2048,4096);let u=[];for(let p=0;p<4096;)u.push(p),p+=120+h()*190;u.push(4096);for(let p=0;p<u.length-1;p++)for(let g=a(.2);g<a(.8);){let b=90+h()*190,S=214+h()*18;if(r.fillStyle=`rgb(${S},${S-1},${S-6})`,r.fillRect(g,u[p],b,u[p+1]-u[p]),o.fillStyle=`rgb(160,${96+h()*40},0)`,o.fillRect(g,u[p],b,u[p+1]-u[p]),r.strokeStyle="rgba(70,72,78,.55)",r.lineWidth=2,r.strokeRect(g,u[p],b,u[p+1]-u[p]),o.strokeStyle="rgb(60,190,0)",o.lineWidth=4,o.strokeRect(g,u[p],b,u[p+1]-u[p]),h()>.55){r.fillStyle="rgba(60,62,66,.5)";for(let w=10;w<b-8;w+=16)r.fillRect(g+w,u[p]+7,3,3),r.fillRect(g+w,u[p+1]-10,3,3)}g+=b}let f=p=>.245+.03*Math.exp(-p/330)+.012*Math.sin(p/4096*5),d=34;for(let p=0;p<4096;p+=d)for(let g=-d;g<2048+d;g+=d){let b=(g+(p/d&1)*d/2)/2048;if(Math.min(Math.abs(b),Math.abs(1-b))>f(p)&&p>70)continue;let w=20+h()*14+(h()>.96?12:0);r.fillStyle=`rgb(${w},${w},${w+2})`,r.fillRect(b*2048,p,d,d),o.fillStyle=`rgb(150,${150+h()*40},0)`,o.fillRect(b*2048,p,d,d),r.strokeStyle="rgba(105,105,108,.45)",r.lineWidth=1.2,r.strokeRect(b*2048,p,d,d),o.strokeStyle="rgb(70,220,0)",o.lineWidth=2.5,o.strokeRect(b*2048,p,d,d)}for(let p=0;p<260;p++){let g=h()*2048,b=h()*4096*.8,S=120+h()*700,w=r.createLinearGradient(0,b,0,b+S);w.addColorStop(0,`rgba(50,40,30,${h()*.07})`),w.addColorStop(1,"rgba(50,40,30,0)"),r.fillStyle=w,r.fillRect(g,b,4+h()*26,S)}for(let p of[0,1]){let g=b=>a(p?1-b:b);r.fillStyle="#d64a12",r.beginPath(),r.moveTo(g(.318),l(-9.6)),r.lineTo(g(.33),l(-9.6)),r.lineTo(g(.345),l(6)),r.lineTo(g(.41),l(12.4)),r.lineTo(g(.36),l(12.4)),r.lineTo(g(.322),l(6)),r.closePath(),r.fill()}let v=(p,g,b,S,w,_="#22252a")=>{r.save(),r.translate(a(w?1-g:g),l(b)),r.rotate(w?Math.PI/2:-Math.PI/2),r.scale(1,-1),r.scale(4096/kd/158,2048/13.2/158),r.font=`700 ${S}px "B612", "Segoe UI", sans-serif`,r.textAlign="center",r.textBaseline="middle",r.fillStyle=_,r.fillText(p,0,0),r.restore()};for(let p of[!1,!0])v("PETREL",.375,-3.2,118,p),v("SV-01",.38,8.4,62,p),v("RESCUE",.3,-6.9,20,p,"#b83c0c");for(let p of[0,1]){let g=w=>a(p?1-w:w),b=Math.min(g(.288),g(.372)),S=Math.abs(g(.372)-g(.288));r.strokeStyle="#3c3f45",r.lineWidth=5,r.beginPath(),r.roundRect(b,l(-7.35),S,l(-6.35)-l(-7.35),26),r.stroke(),o.strokeStyle="rgb(20,200,0)",o.lineWidth=7,o.beginPath(),o.roundRect(b,l(-7.35),S,l(-6.35)-l(-7.35),26),o.stroke()}let x=(p,g,b)=>{for(let S of[0,1])for(let[w,_]of[[r,g],[o,b?"rgb(150,120,0)":"rgb(130,8,0)"]])w.beginPath(),p.forEach(([y,M],L)=>w[L?"lineTo":"moveTo"](a(S?1-y:y),l(M))),w.closePath(),w.fillStyle=_,w.fill(),b&&(w.strokeStyle=_,w.lineWidth=b,w.lineJoin="round",w.stroke())};x([[.5,-10.55],[.42,-10.42],[.33,-9.75],[.325,-8.05],[.4,-8],[.5,-8.35]],"#141518",22),x([[.494,-10.42],[.43,-10.3],[.405,-9],[.494,-8.75]],"#07090c",0),x([[.42,-10.25],[.352,-9.72],[.348,-9],[.393,-8.95]],"#07090c",0),x([[.386,-8.75],[.347,-8.78],[.345,-8.2],[.39,-8.17]],"#07090c",0);let m=(p,g)=>{let b=new Qs(p);return b.flipY=!1,b.anisotropy=8,b.colorSpace=g?qt:Hn,b.wrapS=1e3,b};return{map:m(n,!0),surf:m(s,!1)}}var Ah={x:0,y:1.02,z:-8.05},va={color:3356477,rough:.72},io={color:1776928,rough:.85},dr={color:10132632,rough:.7},wh={color:10396328,rough:.35,metal:1};function ya(i,e,t,n,s,r){let o=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],a=Math.hypot(o[0],o[1],o[2]),l=Math.atan2(o[0],o[2]),c=-Math.asin(o[1]/a),h=Q((e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2).multiply(new Ee().makeRotationY(l)).multiply(new Ee().makeRotationX(c));i.add(new Te(n,s,a),r,h)}function OS(){let i=new fn,e=[[-1.02,.62,-6.9],[-1.02,.6,-8.35],[-.86,.55,-9.15],[-.42,.52,-9.62],[.42,.52,-9.62],[.86,.55,-9.15],[1.02,.6,-8.35],[1.02,.62,-6.9]],t=[[-.78,1.62,-6.9],[-.74,1.62,-7.95],[-.62,1.58,-8.45],[-.34,1.52,-8.78],[.34,1.52,-8.78],[.62,1.58,-8.45],[.74,1.62,-7.95],[.78,1.62,-6.9]];for(let n=0;n<7;n++)ya(i,e[n],e[n+1],.11,.08,dr),ya(i,t[n],t[n+1],.1,.09,dr);for(let n of[1,2,3,4,5,6])ya(i,e[n],t[n],n===3||n===4?.05:.075,.05,dr);for(let n of[1,2,3,4,5,6])ya(i,e[n],t[n],n===3||n===4?.028:.045,.075,io);i.add(new Te(1.56,.05,1.95),dr,Q(0,1.67,-7.85,.02)),i.add(new Te(2.3,2.6,.06),dr,Q(0,.4,-6.88)),i.add(new Te(2.3,.05,3),io,Q(0,-.45,-8.2));for(let n of[-1,1]){i.add(new Te(.06,1.1,1.6),dr,Q(n*1.07,.06,-7.6)),i.add(new Te(.06,1.1,1.15),dr,Q(n*.98,0,-8.75,0,n*.28)),i.add(new Te(.4,.5,1.5),va,Q(n*.82,0,-7.85)),i.add(new Te(.36,.02,1.42),io,Q(n*.82,.26,-7.85));for(let s=0;s<18;s++){let r=n*(.72+s%3*.1),o=-8.4+Math.floor(s/3)*.17;s*7%5<2?i.add(new Oe(.018,.022,.035,14),wh,Q(r,.285,o)):i.add(new Te(.055,.02,.04),{color:[16756816,8246176,14673642][s%3],rough:.5,glow:.35},Q(r,.275,o))}}i.add(new Te(1.86,.03,.62),io,Q(0,.605,-9.24,-.16)),i.add(new Te(1.86,.05,.05),io,Q(0,.655,-8.94)),i.add(new Te(1.8,.5,.05),va,Q(0,.425,-9.03,-.3)),i.add(new Te(1.74,.08,.3),va,Q(0,.15,-8.82,.1));for(let n=0;n<22;n++){let s=-.8+n*.076;i.add(new Te(.03,.012,.05),{color:n%5===0?16751164:13620956,rough:.5,glow:n%5===0?.6:.18},Q(s,.198,-8.78,.1))}i.add(new Te(.34,.5,.9),va,Q(0,-.18,-8.55)),i.add(new Te(.62,.05,.7),va,Q(0,1.63,-8.2,.1));for(let n=0;n<35;n++){let s=-.24+n%7*.08,r=-8.45+Math.floor(n/7)*.12;i.add(new Te(.035,.02,.035),{color:[14673642,8246176,16756816][n*5%3],rough:.5,glow:n*11%4?.12:.7},Q(s,1.6,r,.1))}for(let n of[-1,1])ya(i,[n*.52,1.5,-8.5],[n*.6,1.52,-7.5],.025,.025,wh);return i.build()}function BS(){let i=new fn;return i.add(new Oe(.05,.065,.05,20),io,Q(0,.02,0)),i.add(new Oe(.012,.014,.12,12),wh,Q(0,.08,0)),i.add(new Oe(.02,.024,.13,16),{color:1316118,rough:.6},Q(0,.19,0)),i.add(new Nt(.027,18,12),{color:1316118,rough:.5},Q(0,.262,-.006,0,0,0,1,.9,1.25)),i.add(new Oe(.007,.007,.012,10),{color:13777438,rough:.4},Q(.008,.288,0)),i.build()}function zS(){let i=new fn;return i.add(new Te(.022,.16,.03),wh,Q(0,.08,0)),i.add(new Oe(.024,.024,.11,18),{color:1316118,rough:.55},Q(0,.17,0,0,0,Math.PI/2)),i.add(new Oe(.0245,.0245,.02,18),{color:14239759,rough:.45},Q(0,.17,0,0,0,Math.PI/2)),i.build()}var P0={w:1536,h:384},Th=class{parts;canvas=document.createElement("canvas");ink;tex;inside=new Fe(.02,.022,.026);m=new Ee;base={stick:Q(.74,.27,-8.32),lever:Q(-.72,.27,-8.3)};glow=new Re(1,0,0,0);constructor(e){this.canvas.width=P0.w,this.canvas.height=P0.h,this.ink=this.canvas.getContext("2d"),this.tex=new Qs(this.canvas),this.tex.colorSpace=qt,this.tex.anisotropy=8;let t=ai(e,{inside:this.inside,glow:this.glow,both:!0}),n=new fn,s=new Te(1.7,.36,.004),r=s.getAttribute("uv");for(let a=0;a<r.count;a++)(a<16||a>19)&&r.setXY(a,0,0);n.add(s,{color:16777215,rough:.12,glow:1},Q(0,.445,-8.997,-.3));let o=ai(e,{inside:this.inside,glow:this.glow});o.uniforms.tScreen={value:this.tex},o.fragmentShader=o.fragmentShader.replace("uniform vec4 uGlow;","uniform vec4 uGlow; uniform sampler2D tScreen;").replace("vec3 base = vTint;","vec3 base = vec3(.012);").replace("col += vTint * vSurf.z * gl;","vec3 px = texture(tScreen, vUv).rgb; col += px * uGlow.x * .9;"),this.parts=[new Ln(OS(),t),new Ln(BS(),t),new Ln(zS(),t),new Ln(n.build(),o)]}touch(){this.tex.needsUpdate=!0}update(e,t,n){this.glow.x=.05+n,this.inside.setRGB(.13,.137,.15).multiplyScalar(.05+n),this.parts[0].place(e),this.parts[3].place(e),this.parts[1].place(this.m.copy(e).multiply(this.base.stick).multiply(Q(0,0,0,t.pitch*.28,-t.yaw*.3,-t.roll*.3))),this.parts[2].place(this.m.copy(e).multiply(this.base.lever).multiply(Q(0,0,0,.5-t.throttle*1)))}show(e){for(let t of this.parts)t.show(e,e)}};var xa=`
precision highp float;
uniform sampler2D tDepth; uniform vec2 uRes; uniform float uTime;
${aa}
${Yt}
// 1 in front of what is already drawn, fading softly where the two meet
float clear_(float z, float soft){ float d = viewDepth(texture(tDepth, gl_FragCoord.xy / uRes).r); return clamp((d - z) / soft, 0., 1.); }
`,Eh=class{scene=new Qi;view;flames=[];plasma;dust;streaks;fire;m=new Ee;q=new ke;v=new T;s=new T;constructor(e,t,n){this.view={...e,uRes:{value:new Le(1,1)},uTime:{value:0}},this.scene.matrixWorldAutoUpdate=!1;let s=new Oe(1,1,1,40,40,!0);s.translate(0,.5,0).rotateX(Math.PI/2);let r=()=>new it({glslVersion:bt,transparent:!0,depthTest:!1,depthWrite:!1,blending:on,side:Ot,uniforms:{...this.view,uP:{value:new Re},uC:{value:new T}},vertexShader:"uniform vec4 uP; out vec3 vN, vW; out float s; void main(){ s = position.z; float wide = mix(1. + .5 * s - 1.4 * s * s, 1. + 3.6 * pow(s, .72), uP.y); vec3 p = vec3(position.xy * max(wide, .02), position.z); vec4 w = modelMatrix * vec4(p, 1.); vW = w.xyz; vN = mat3(modelMatrix) * vec3(position.xy, 0.); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`${xa}
      uniform vec4 uP; /* power, vacuum 0-1, seed, length in radii */ uniform vec3 uC; in vec3 vN, vW; in float s; out vec4 frag;
      void main(){ float f = abs(dot(normalize(vN), normalize(vW))); float z = -(viewMatrix * vec4(vW, 1.)).z;
        float n = vnoise(vec3(vN.xy * .7, s * 9. - uTime * 26. + uP.z)) * .5 + .75;
        float core = pow(f, mix(3.2, 2.6, uP.y)) * n;
        float fall = pow(1. - s, mix(1.4, 3.4, uP.y)) * smoothstep(0., mix(.015, .05, uP.y), s);
        float rings = mix(1. + 1.5 * pow(.5 + .5 * cos(s * uP.w * 2.4), 6.) * (1. - s), 1., uP.y);
        vec3 c = mix(uC, vec3(1., .95, .9), clamp(core * fall * 1.4 * (1. - uP.y * .7), 0., 1.));
        frag = vec4(c * core * fall * rings * uP.x * mix(7., .8, uP.y) * clear_(z, .6), 1.); }`});for(let m of A0)this.flames.push({mesh:this.own(new Ye(s,r())),at:m.p,r:m.r*.9,main:!0});for(let m of Bd)this.flames.push({mesh:this.own(new Ye(s,r())),at:m.clone().setY(m.y-.2),r:.29,main:!1});let o=new at,a=[t,n].map(m=>m.getAttribute("position")),l=[t,n].map(m=>m.getAttribute("normal")),c=a[0].count,h=new Float32Array((c+a[1].count)*3),u=new Float32Array(h.length);h.set(a[0].array),h.set(a[1].array,c*3),u.set(l[0].array),u.set(l[1].array,c*3),o.setAttribute("position",new Ze(h,3)),o.setAttribute("normal",new Ze(u,3)),o.setIndex([...Array.from(t.index.array),...Array.from(n.index.array,m=>m+c)]),this.plasma=this.own(new Ye(o,new it({glslVersion:bt,transparent:!0,depthTest:!1,depthWrite:!1,blending:on,side:Ot,uniforms:{...this.view,uFlow:{value:new T},uHot:{value:0}},vertexShader:`${Yt} uniform vec3 uFlow; uniform float uHot, uTime; out vec3 vN, vW; out float vT, vF; void main(){ float lee = clamp(.35 - dot(normal, uFlow) * -1., 0., 1.); float n = hash13(floor(position * 3.) + floor(uTime * 24.)); vT = lee * (.35 + n); vF = max(-dot(normal, uFlow), 0.); vec3 p = position + normal * .12 - uFlow * -1. * vT * 15. * uHot; vec4 w = modelMatrix * vec4(p, 1.); vW = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`${xa} uniform float uHot; in vec3 vN, vW; in float vT, vF; out vec4 frag; void main(){ float z = -(viewMatrix * vec4(vW, 1.)).z; float rim = 1. - abs(dot(normalize(vN), normalize(vW))); vec3 c = mix(vec3(1., .32, .07), vec3(1., .5, .75), clamp(vT, 0., 1.)); float a = vF * vF * (.35 + rim) + rim * exp(-vT * 2.2) * .16 * step(.01, vT); frag = vec4(c * a * uHot * 1.6 * clear_(z - .4, .5), 1.); }`}))),this.dust=this.own(new Ye(new ns(2,2).rotateX(-Math.PI/2),new it({glslVersion:bt,transparent:!0,depthTest:!1,depthWrite:!1,blending:Di,side:Ot,uniforms:{...this.view,uDust:{value:new Re}},vertexShader:"out vec2 q; out vec3 vW; void main(){ q = position.xz; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`${xa} uniform vec4 uDust; in vec2 q; in vec3 vW; out vec4 frag; void main(){ float r = length(q), z = -(viewMatrix * vec4(vW, 1.)).z; vec2 d = q / max(r, .001); float n = fbm(vec3(d * 5., r * 7. - uTime * 3.2)) * .8 + fbm(vec3(d * 13., r * 16. - uTime * 6.)) * .4; float a = smoothstep(1., .25, r) * smoothstep(.02, .18, r) * smoothstep(.3, .85, n); frag = vec4(uDust.rgb, a * uDust.a * clear_(z, 2.5)); }`}))),this.fire=this.own(new Ye(new Nt(1,48,32),new it({glslVersion:bt,transparent:!0,depthTest:!1,depthWrite:!1,blending:on,uniforms:{...this.view,uAge:{value:0}},vertexShader:`${Yt} uniform float uAge; out vec3 vN, vW, vP; void main(){ vP = position; vec3 p = position * (.75 + .5 * fbm(position * 3. + uAge * 2.)); vec4 w = modelMatrix * vec4(p, 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`${xa} uniform float uAge; in vec3 vN, vW, vP; out vec4 frag; void main(){ float f = abs(dot(vN, normalize(vW))), n = fbm(vP * 4. + uAge * 3.); vec3 c = mix(vec3(1., .16, .03), vec3(1., .8, .45), smoothstep(.35, .8, n + (1. - uAge) * .4)); frag = vec4(c * smoothstep(uAge * .75, 1., n + .35) * f * pow(1. - uAge, 1.4) * 14. * clear_(-(viewMatrix * vec4(vW, 1.)).z, 6.), 1.); }`})));let f=420,d=new Float32Array(f*6),v=new Float32Array(f*2);for(let m=0;m<f;m++){let p=[Math.random(),Math.random(),Math.random()];d.set([...p,...p],m*6),v[m*2+1]=1}let x=new at;x.setAttribute("position",new Ze(d,3)),x.setAttribute("end",new Ze(v,1)),this.streaks=new Js(x,new it({glslVersion:bt,transparent:!0,depthTest:!1,depthWrite:!1,blending:on,uniforms:{...this.view,uShift:{value:new T},uTrail:{value:new T},uBox:{value:60},uInk:{value:new Re}},vertexShader:"in float end; uniform vec3 uShift, uTrail; uniform float uBox; out float a; out vec3 vW; void main(){ vec3 p = (fract(position + uShift) - .5) * uBox; float d = length(p); a = smoothstep(.5, .25, d / uBox) * smoothstep(3., 12., d) * (1. - end * .9); p += uTrail * end; vW = p; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }",fragmentShader:`${xa} uniform vec4 uInk; in float a; in vec3 vW; out vec4 frag; void main(){ frag = vec4(uInk.rgb * uInk.a * a * clear_(-(viewMatrix * vec4(vW, 1.)).z, 1.), 1.); }`})),this.own(this.streaks)}own(e){return e.frustumCulled=!1,e.matrixAutoUpdate=!1,e.matrixWorldAutoUpdate=!1,this.scene.add(e),e}shift=new T;update(e,t){this.view.uTime.value=t.time%1e3;let n=Math.max(0,Math.min(1,1-t.pressure/45));for(let l of this.flames){let c=l.main?t.main:t.lift,h=c>.02&&t.own;if(l.mesh.visible=h,!h)continue;let u=l.mesh.material,f=(l.main?7+9*c:3.2+2.5*c)*(1+n*.6)*(t.boost&&l.main?1.35:1)*l.r*(1+.04*Math.sin(t.time*61));this.q.setFromAxisAngle(this.s.set(1,0,0),l.main?0:Math.PI/2),l.mesh.matrixWorld.copy(e).multiply(this.m.compose(l.at,this.q,this.s.set(l.r,l.r,f))),u.uniforms.uP.value.set((.25+c)*(l.main?1:.55),n,l.at.x*3+l.at.z,f/l.r),t.cruise?u.uniforms.uC.value.set(...t.drive==="star"?[.45,1,.75]:t.drive==="super"?[1,.35,.8]:t.drive==="fast"?[.6,.4,1]:[.25,.75,1]):u.uniforms.uC.value.set(.3,.5,1)}let s=this.plasma.material;if(this.plasma.visible=t.heat>.01&&t.own,this.plasma.matrixWorld.copy(e),s.uniforms.uFlow.value.copy(t.flow).negate(),s.uniforms.uHot.value=Math.min(1.6,t.heat),this.dust.visible=!!t.ground&&t.lift>.05&&t.ground.height<32,t.ground&&this.dust.visible){let l=t.ground,c=(1-l.height/32)*Math.min(1,t.lift*1.6),h=10+24*c;this.dust.matrixWorld.compose(this.v.copy(l.below).addScaledVector(l.up,.5),this.q.setFromUnitVectors(this.s.set(0,1,0),l.up),this.s.set(h,h,h)),this.dust.material.uniforms.uDust.value.set(l.color.x,l.color.y,l.color.z,c*.85)}if(this.fire.visible=t.blast>0,t.blast>0){let l=1-t.blast,c=8+75*Math.sqrt(l);this.fire.matrixWorld.compose(t.at,this.q.identity(),this.s.set(c,c,c)),this.fire.material.uniforms.uAge.value=l}let r=this.streaks.material,o=Math.min(t.speed,4e3),a=Math.min(1,t.speed/60);this.streaks.visible=t.speed>4,this.v.copy(t.vel).normalize(),this.shift.addScaledVector(this.v,-Math.min(o,700)*t.dt/60);for(let l of["x","y","z"])this.shift[l]-=Math.floor(this.shift[l]);r.uniforms.uShift.value.copy(this.shift),r.uniforms.uTrail.value.copy(this.v).multiplyScalar(.12+Math.min(o,900)*.012),r.uniforms.uInk.value.set(.75,.85,1,a*.1*t.bright)}render(e,t,n){this.view.uRes.value.set(t.width,t.height),e.setRenderTarget(t),e.render(this.scene,n)}};var Rh=class{hull;rest;legs;cockpit;glow;matrix=new Ee;lights=new Re(1,0,0,0);inside=!1;one=new T(1,1,1);m=new Ee;constructor(e,t,n,s){let r=T0(),o=E0();this.hull=new Ln(r,ai(e,{paint:C0(),glow:this.lights})),this.rest=new Ln(o,ai(e,{glow:this.lights,both:!0}));let a=ai(e,{glow:this.lights});this.legs=zd.map(l=>new Ln(R0(l.main),a)),this.cockpit=new Th(e),this.glow=new Eh(t,r,o);for(let l of[this.hull,this.rest,...this.legs,...this.cockpit.parts])n.children.push(l.mesh),s.children.push(l.shadow)}update(e,t,n,s,r){this.matrix.compose(e,t,this.one);let o=s%1.3<.07||s%1.3>.16&&s%1.3<.21?1:0;this.lights.set(1,r.main,Math.max(r.lift,0),o),this.hull.place(this.matrix),this.rest.place(this.matrix),this.hull.show(!this.inside),this.rest.show(!this.inside);let a=n*n*(3-2*n);this.legs.forEach((l,c)=>{l.show(!this.inside&&n>.02);let h=zd[c];l.place(this.m.copy(this.matrix).multiply(Q(h.hinge.x,h.hinge.y+(1-a)*.3,h.hinge.z,(1-a)*h.fold)))}),this.cockpit.show(this.inside)}hide(e){for(let t of[this.hull,this.rest,...this.legs])t.show(!1,!e&&t.shadow.visible);e&&this.cockpit.show(!1)}};var Ch=class{workers=[];queue=new Map;running=new Map;nextId=1;onSlopes=()=>{};onError=()=>{};constructor(e,t=Math.max(2,Math.min(5,(navigator.hardwareConcurrency||4)-1))){for(let n=0;n<t;n++){let s=new Worker(e),r={w:s,busy:0};s.onmessage=o=>this.receive(o.data,r),s.onerror=o=>this.onError(o.message),this.workers.push(r)}}addWorld(e){this.workers.forEach((t,n)=>t.w.postMessage({...e,type:"world",slopes:n===0}))}dropWorld(e){for(let t of this.workers)t.w.postMessage({type:"drop",body:e})}request(e,t,n,s,r,o,a,l){let c=this.nextId++;return this.queue.set(c,{msg:{type:e,id:c,body:t,face:n,level:s,x:r,y:o},priority:a,done:l}),c}setPriority(e,t){let n=this.queue.get(e);n&&(n.priority=t)}cancel(e){return this.queue.delete(e)}get waiting(){return this.queue.size+this.running.size}pump(){if(!this.queue.size)return;let e=0;for(let n of this.workers)e+=Math.max(0,3-n.busy);if(!e)return;let t=[...this.queue.values()].sort((n,s)=>n.priority-s.priority).slice(0,e);for(let n of t){let s=this.workers.reduce((r,o)=>o.busy<r.busy?o:r);s.busy++,this.queue.delete(n.msg.id),this.running.set(n.msg.id,{job:n,worker:this.workers.indexOf(s)}),s.w.postMessage(n.msg)}}receive(e,t){if(e.type==="slopes")return this.onSlopes(e);e.type==="error"&&this.onError(e.message);let n=e.id!==void 0?this.running.get(e.id):void 0;n&&(this.running.delete(e.id),t.busy--,n.job.done(e.type==="error"?null:e))}};var I0=9460730472580800,Kn=(i,e=0)=>i.toLocaleString("en",{minimumFractionDigits:e,maximumFractionDigits:e});function Ft(i){let e=Math.abs(i);return Number.isFinite(i)?e<1e3?`${Kn(i,e<10?1:0)} m`:e<1e5?`${Kn(i/1e3,1)} km`:e<1e9?`${Kn(i/1e3)} km`:e<.1*149597870700?`${Kn(i/1e9,2)} million km`:e<1e3*149597870700?`${Kn(i/149597870700,2)} AU`:e<.1*I0?`${Kn(i/149597870700)} AU`:`${Kn(i/I0,2)} light-years`:"open"}function fr(i){let e=Math.abs(i);return e<1e3?`${Kn(i,e<20?1:0)} m/s`:e<.01*299792458?`${Kn(i/1e3,e<1e5?2:0)} km/s`:e>=1e6*299792458?`${Kn(i/299792458/1e6,2)} million c`:`${Kn(i/299792458,e<299792458?3:e<1e4*299792458?2:0)} c`}function pr(i){return Number.isFinite(i)?(i=Math.max(0,Math.round(i)),i<60?`${i} s`:i<3600?`${Math.floor(i/60)} min ${String(i%60).padStart(2,"0")} s`:i<172800?`${Math.floor(i/3600)} h ${String(Math.floor(i%3600/60)).padStart(2,"0")} min`:i<800*86400?`${Kn(i/86400,1)} days`:`${Kn(i/31557600,1)} years`):"never"}var Ph=(i,e)=>`${Math.abs(i).toFixed(2)}\xB0${i<0?"S":"N"} ${Math.abs(e).toFixed(2)}\xB0${e<0?"W":"E"}`;var Vd=new T,L0=new T;function so(i,e,t,n){let s=i.length(),r=e.lengthSq(),o=i.dot(e);Vd.crossVectors(i,e),L0.copy(i).multiplyScalar(r-t/s).addScaledVector(e,-o).divideScalar(t);let a=L0.length(),l=r/2-t/s,c=-t/(2*l),h=Vd.length(),u=h>0?Math.acos(Math.max(-1,Math.min(1,Vd.dot(n)/h))):0,f=h*h/(t*(1+a));if(l>=0||a>=1)return{a:c,e:a,inc:u,rp:f,ra:1/0,period:1/0,toPeri:o<0?VS(s,o,c,a,t):1/0,toApo:1/0,escaping:!0};let d=Math.sqrt(t/(c*c*c)),v=2*Math.PI/d,x=(1-s/c)/Math.max(a,1e-12),m=o/(Math.max(a,1e-12)*Math.sqrt(t*c)),p=Math.atan2(m,x)-a*m;p<0&&(p+=2*Math.PI);let g=(2*Math.PI-p)/d;return{a:c,e:a,inc:u,rp:f,ra:c*(1+a),period:v,toPeri:g,toApo:(g+v/2)%v,escaping:!1}}function VS(i,e,t,n,s){let r=Math.acosh(Math.max(1,(1-i/t)/n))*Math.sign(e);return Math.abs((n*Math.sinh(r)-r)*Math.sqrt(-(t*t*t)/s))}var dt={hud:"#9dffc4",dim:"rgba(157,255,196,.5)",text:"#eceae4",amber:"#ffb454",red:"#ff5a4a",accent:"#ff7a3c"},Is=new T,Fn=new T,D0=new ke;function N0(i,e,t,n){let s=i.overlay,r=Math.min(devicePixelRatio||1,2);(s.width!==Math.round(e*r)||s.height!==Math.round(t*r))&&(s.width=Math.round(e*r),s.height=Math.round(t*r));let o=s.getContext("2d");if(o.setTransform(r,0,0,r,0,0),o.clearRect(0,0,e,t),!n||!i.hudOn||i.loading<1||i.ship.crashed)return;let a=i.ship,l=t/2/Math.tan(i.cam.fov*Ne/2);D0.copy(i.cam.quat).invert();let c=g=>{Is.copy(g).applyQuaternion(D0);let b=Math.max(1e-6,Math.abs(Is.z));return[e/2+Is.x/b*l,t/2-Is.y/b*l,Is.z<0]},h=(g,b=0)=>g[2]&&g[0]>-b&&g[0]<e+b&&g[1]>-b&&g[1]<t+b;o.lineWidth=1.5,o.lineCap="round",o.textBaseline="middle",o.shadowColor="rgba(0,0,0,.65)",o.shadowBlur=3;let u=[[0,0,300,80],[e-540,0,540,60],[0,t-120,320,120],[e-320,t-120,320,120],[e/2-270,t-130,540,130]],f=(g,b,S,w)=>u.some(_=>g<_[0]+_[2]&&g+S>_[0]&&b<_[1]+_[3]&&b+w>_[1])?!1:(u.push([g,b,S,w]),!0);if(i.view==="scope"){o.font="13px B612, sans-serif",o.textAlign="center",o.fillStyle="rgba(236,234,228,.82)",i.world.visuals.forEach(g=>{let b=c(Fn.copy(g.rel).normalize());h(b,-20)&&Math.hypot(b[0]-e/2,b[1]-t/2)<t*.43&&g.px<t*.09&&f(b[0]-30,b[1]+Math.max(6,g.px)+6,60,16)&&o.fillText(g.def.name,b[0],b[1]+Math.max(6,g.px)+15)}),o.shadowBlur=0;return}let d=a.keep&&i.target?.kind==="orbit"?null:i.target;if(d){let g=i.bearing(d,Fn),b=c(Fn),S=d.kind==="body"?Math.asin(Math.min(1,ls(d)/Math.max(g,1)))*l:0;if(o.strokeStyle=o.fillStyle=dt.accent,o.font="700 13px B612, sans-serif",h(b)&&S<t*.6){let w=ie(S*1.15+6,13,t*.45),_=Math.min(9,w*.5);o.beginPath();for(let[D,F]of[[-1,-1],[1,-1],[1,1],[-1,1]])o.moveTo(b[0]+D*w,b[1]+F*(w-_)),o.lineTo(b[0]+D*w,b[1]+F*w),o.lineTo(b[0]+D*(w-_),b[1]+F*w);o.stroke();let y=`${d.name}  ${Ft(Math.max(0,g-(d.kind==="body"?ls(d):0)))}`,M=o.measureText(y).width,L=ie(b[0]-M/2,8,e-M-8),C=b[1]+w+15>t-90?b[1]-w-14:b[1]+w+15;f(L-4,C-10,M+8,20),f(b[0]-w,b[1]-w,w*2,w*2),o.textAlign="left",o.fillText(y,L,C)}else if(!h(b)){let w=Is.x,_=-Is.y,y=Math.hypot(w,_)||1;w/=y,_/=y;let M=e/2+w*Math.min(e*.36,t*.6),L=t*.47+_*t*.25;o.save(),o.translate(M,L),o.rotate(Math.atan2(_,w)),o.beginPath(),o.moveTo(12,0),o.lineTo(-5,-8),o.lineTo(-1,0),o.lineTo(-5,8),o.closePath(),o.fill(),o.restore(),o.textAlign="center",o.fillText(d.name,ie(M,60,e-60),L+(_>.5?-20:20))}}let v=a.mode==="main"&&(a.around.alt>4e4||!a.body.air)&&a.around.agl>15e3,x=a.mate?Fn.copy(a.vel).sub(a.mate.vel):v?Fn.copy(a.vel):Fn.copy(a.around.surfaceVel),m=x.length();if(!a.light&&!a.landed&&m>(a.mate?.15:1.5)){x.divideScalar(m),o.strokeStyle=dt.hud;let g=c(x);if(h(g)&&(o.beginPath(),o.arc(g[0],g[1],7,0,7),o.moveTo(g[0]-7,g[1]),o.lineTo(g[0]-16,g[1]),o.moveTo(g[0]+7,g[1]),o.lineTo(g[0]+16,g[1]),o.moveTo(g[0],g[1]-7),o.lineTo(g[0],g[1]-13),o.stroke()),g=c(x.negate()),h(g)){o.beginPath(),o.arc(g[0],g[1],7,0,7);for(let b of[.8,2.36,3.93,5.5])o.moveTo(g[0],g[1]),o.lineTo(g[0]+Math.cos(b)*7,g[1]+Math.sin(b)*7);o.stroke()}}if(!a.landed){let g=c(Fn.copy(a.forward));h(g)&&(o.strokeStyle=dt.hud,o.beginPath(),o.moveTo(g[0]-15,g[1]),o.lineTo(g[0]-7,g[1]),o.lineTo(g[0],g[1]+6),o.lineTo(g[0]+7,g[1]),o.lineTo(g[0]+15,g[1]),o.stroke())}if(i.view!=="chase"&&a.around.alt<3e5&&a.body.kind!=="star"){let g=a.around.up,b=Fn.copy(a.forward),S=b.clone().addScaledVector(g,-b.dot(g));if(S.lengthSq()>.01){S.normalize();let w=S.clone().cross(g);o.font='11px "B612 Mono", monospace',o.fillStyle=o.strokeStyle=dt.dim,o.textAlign="left",o.lineWidth=1.2;for(let _=-80;_<=80;_+=10){let y=S.clone().multiplyScalar(Math.cos(_*Ne)).addScaledVector(g,Math.sin(_*Ne)),M=_===0?.2:.075,L=_===0?.05:.035,C=[-M,-L,L,M].map(D=>c(Is.copy(y).addScaledVector(w,D).normalize().clone()));C.every(D=>h(D,200))&&(o.setLineDash(_<0?[5,4]:[]),o.beginPath(),o.moveTo(C[0][0],C[0][1]),o.lineTo(C[1][0],C[1][1]),o.moveTo(C[2][0],C[2][1]),o.lineTo(C[3][0],C[3][1]),o.stroke(),_&&o.fillText(String(_),C[3][0]+6,C[3][1]))}o.setLineDash([])}}let p=a.place(new T);if(i.settings.labels&&!a.around.depth&&(a.mode==="star"||i.deep)){o.font="12px B612, sans-serif",o.textAlign="left",o.lineWidth=1;let g=i.world.visuals[0],b=et.map((S,w)=>({star:S,k:w,far:S.at.distanceTo(p)})).filter(S=>!(d?.kind==="body"&&!d.body&&(d.star??0)===S.k)).sort((S,w)=>(S.k?S.far:0)-(w.k?w.far:0)).slice(0,24);for(let{star:S,far:w}of b){if(w<.002)continue;let _=c(Fn.copy(S.at).sub(p).divideScalar(w));if(!h(_)||g.dist<1e14&&g.rel.angleTo(Fn)<Math.asin(Math.min(1,g.def.radius/g.dist))+.02)continue;let y=`${S.name}  ${w.toFixed(1)} ly`;f(_[0]+6,_[1]-9,o.measureText(y).width+10,18)&&(o.strokeStyle="rgba(236,234,228,.4)",o.fillStyle="rgba(236,234,228,.78)",o.beginPath(),o.arc(_[0],_[1],5,0,7),o.stroke(),o.fillText(y,_[0]+10,_[1]))}}if(i.settings.labels&&!a.around.depth&&!a.sky.home){o.font="12px B612, sans-serif",o.textAlign="left",o.lineWidth=1;let g=a.body,b=i.world.visuals.map((S,w)=>({b:S,i:w})).filter(({b:S,i:w})=>w!==a.ref&&S.px<60&&(!S.def.parent||S.def.parent==="sun"||S.def.parent===g.id||S.def.parent===g.parent&&g.parent!=="sun"||S.px>1.5)&&!(d?.kind==="body"&&d.body===w)).sort((S,w)=>w.b.px-S.b.px);for(let{b:S,i:w}of b){let _=c(Fn.copy(S.rel).normalize());if(!h(_)||w===0)continue;let y=i.world.visuals[a.ref],M=y.rel.length(),L=y.rel.dot(Fn)/M;if(S.dist>M&&L>0&&Math.sqrt(1-Math.min(1,L*L))*M<y.def.radius)continue;let C=o.measureText(S.def.name).width,D=Math.max(5,S.px+4);f(_[0]+D,_[1]-9,C+10,18)&&(o.strokeStyle="rgba(236,234,228,.45)",o.fillStyle="rgba(236,234,228,.78)",o.beginPath(),o.arc(_[0],_[1],D,-.7,.7),o.stroke(),o.fillText(S.def.name,_[0]+D+6,_[1]))}}if(i.settings.constellations&&!a.around.depth&&a.around.density<.05){o.font="11px B612, sans-serif",o.fillStyle="rgba(170,196,255,.6)",o.textAlign="center";for(let g of i.world.stars.constellations){let b=c(g.dir);h(b)&&o.fillText(g.name,b[0],b[1])}o.fillStyle="rgba(236,234,228,.55)",o.textAlign="left";for(let g of i.world.stars.names){let b=Fn.copy(g.at).sub(p).length();if(b<.01)continue;let S=c(Fn.divideScalar(b));h(S)&&f(S[0]+6,S[1]-7,60,14)&&o.fillText(g.name,S[0]+7,S[1])}}o.shadowBlur=0}var Gd=0,_a=new T,U0=new T,F0=new T;function k0(i){if(i.now-Gd<.08&&i.now>=Gd)return;Gd=i.now;let e=i.model.cockpit.ink,t=i.ship,n=t.around,s=384;e.setTransform(1,0,0,1,0,0),e.fillStyle="#020605",e.fillRect(0,0,1536,s);let r=(g,b,S,w,_=dt.hud,y="left",M=!1)=>{e.font=`${M?700:400} ${w}px "B612 Mono", monospace`,e.fillStyle=_,e.textAlign=y,e.textBaseline="alphabetic",e.fillText(g,b,S)};for(let g=0;g<3;g++)e.strokeStyle="#17382a",e.lineWidth=3,e.strokeRect(g*512+10,10,492,s-20);let o=(g,b,S,w=dt.hud)=>{r(b,34,62+g*56,24,"#5d8f76"),r(S,478,62+g*56,34,w,"right",!0)};o(0,"SPEED",fr(t.light?t.cruiseSpeed:t.mate?i.closing():n.alt>1e5&&t.mode==="main"?t.vel.length():n.vSurf)),o(1,"HEIGHT",Ft(Math.max(0,t.groundKnown?n.agl-3:n.alt))),o(2,"CLIMB",fr(t.light?0:n.climb),n.climb<-30&&n.agl<3e3?dt.red:dt.hud),o(3,"FORCE",`${t.gForce.toFixed(1)} g`,t.gForce>5?dt.amber:dt.hud),o(4,"SKIN",`${Math.round(t.skin-273)} \xB0C`,t.skin>1700?dt.red:t.skin>1100?dt.amber:dt.hud),o(5,"HULL",`${Math.round(t.hullHealth)} %`,t.hullHealth<40?dt.red:dt.hud);let a=768,l=176,c=142;_a.copy(n.up),U0.copy(t.forward),F0.set(1,0,0).applyQuaternion(t.quat);let h=Math.asin(ie(U0.dot(_a),-1,1)),u=Math.atan2(-F0.dot(_a),t.upAxis.dot(_a));e.save(),e.beginPath(),e.arc(a,l,c,0,7),e.clip(),e.translate(a,l),e.rotate(-u);let f=c/(45*Ne),d=h*f;e.fillStyle="#1c5f9c",e.fillRect(-c,-c*4+d,c*2,c*4),e.fillStyle="#6a4322",e.fillRect(-c,d,c*2,c*4),e.strokeStyle=e.fillStyle="#f2f0ea",e.lineWidth=3,e.beginPath(),e.moveTo(-c,d),e.lineTo(c,d),e.stroke(),e.lineWidth=2,e.font='16px "B612 Mono", monospace',e.textAlign="left";for(let g=-80;g<=80;g+=10)if(g){let b=d-g*Ne*f,S=g%20?18:36;e.beginPath(),e.moveTo(-S,b),e.lineTo(S,b),e.stroke(),g%20||e.fillText(String(Math.abs(g)),S+8,b+6)}e.restore(),e.strokeStyle=dt.accent,e.lineWidth=5,e.beginPath(),e.moveTo(a-70,l),e.lineTo(a-26,l),e.lineTo(a,l+20),e.lineTo(a+26,l),e.lineTo(a+70,l),e.stroke(),e.strokeStyle="#2b4a3c",e.lineWidth=4,e.beginPath(),e.arc(a,l,c,0,7),e.stroke(),r(mr[t.mode].toUpperCase(),540,352,22,dt.hud,"left",!0),r(i.pilot.on?"AUTOPILOT":ba[t.hold].toUpperCase(),1e3,352,20,i.pilot.on?dt.amber:"#5d8f76","right"),e.strokeStyle="#2b4a3c",e.lineWidth=2,e.strokeRect(544,40,26,262);let v=ie(t.fx.boost?1:t.throttle,0,1);e.fillStyle=t.fx.boost?dt.amber:dt.hud,e.fillRect(547,40+259*(1-v)+3,20,256*v),r(`L${t.level[t.mode]}`,557,326,20,dt.hud,"center",!0);let x=1194,m=186,p=t.body;if(r(p.name.toUpperCase(),1048,50,24,dt.hud,"left",!0),p.kind!=="star"&&!t.light&&!n.depth){let g=so(t.pos,t.vel,p.gm,_a),b=g.escaping||g.ra>p.radius*400?t.pos.length()*1.6:g.ra,S=118/Math.max(b,p.radius*1.02);e.fillStyle="#143326",e.strokeStyle="#2f7a58",e.lineWidth=2,e.beginPath(),e.arc(x,m,p.radius*S,0,7),e.fill(),e.stroke();let w=g.e,_=g.rp*(1+w),y=t.pos.dot(t.vel),M=t.pos.length(),L=ie((_/M-1)/Math.max(w,1e-6),-1,1),C=(y<0?-1:1)*Math.acos(L);if(t.landed)r("ON THE GROUND",1048,350,22,"#5d8f76");else{e.strokeStyle=dt.hud,e.lineWidth=2.5,e.beginPath();let D=!1;for(let P=0;P<=180;P++){let U=-Math.PI+P/180*Math.PI*2,z=1+w*Math.cos(U),V=_/z;if(z<=.02||V*S>176){D=!1;continue}let B=x+Math.cos(U)*V*S,Y=m-Math.sin(U)*V*S;D?e.lineTo(B,Y):e.moveTo(B,Y),D=!0}e.stroke(),e.fillStyle=dt.accent,e.beginPath(),e.arc(x+Math.cos(C)*M*S,m-Math.sin(C)*M*S,7,0,7),e.fill();let F=(P,U,z,V=dt.hud)=>{r(U,1510,86+P*66,18,"#5d8f76","right"),r(z,1510,112+P*66,22,V,"right",!0)};F(0,"HIGHEST",g.escaping?"escaping":Ft(g.ra-p.radius)),F(1,"LOWEST",g.rp<p.radius?"ground":Ft(g.rp-p.radius),g.rp<p.radius?dt.amber:dt.hud),F(2,"ONE TURN",pr(g.period))}}else n.depth?(r(n.depth.layer.toUpperCase(),1048,100,22,dt.amber,"left",!0),r(`${Math.round(n.depth.kelvin-273).toLocaleString("en")} \xB0C`,1048,140,24),r(`${Ft(n.inside*p.radius)} to centre`,1048,176,20,"#5d8f76")):t.light&&(r(mr[t.mode].toUpperCase(),1048,100,22,dt.amber,"left",!0),r(t.limitedBy?t.limitedBy===rr?rr:`slowed by ${t.limitedBy}`:"free space",1048,136,20,"#5d8f76"));i.target&&(r(i.target.name.toUpperCase(),1048,326,20,dt.accent,"left",!0),r(Ft(i.reach(i.target)),1048,356,24,dt.accent,"left",!0)),i.model.cockpit.touch()}var mn={color:14079697,rough:.5},li={color:8685452,rough:.55},Sa={color:2434859,rough:.7},Jn={color:10791086,rough:.35,metal:1},Ih={color:12945973,rough:.3,metal:1},O0={color:14239759,rough:.5},Wd={color:858687,rough:.14,metal:.25},Hd={color:16767392,rough:.2,glow:3.2},B0=(i,e)=>new ts([[0,-e/2-i*.28],[i*.45,-e/2-i*.22],[i*.8,-e/2-i*.06],[i,-e/2+i*.14],[i,e/2-i*.14],[i*.8,e/2+i*.06],[i*.45,e/2+i*.22],[0,e/2+i*.28]].map(t=>new Le(t[0],t[1])),36);function GS(i,e,t,n){let s=Math.round((t-e)/(n*1.4)),r=(t-e)/s;for(let o of[-n/2,n/2])for(let a of[-n/2,n/2])i.add(new Te(t-e,.14,.14),Jn,Q((e+t)/2,o,a));for(let o=0;o<=s;o++)for(let a of[-1,1])i.add(new Te(.1,n,.1),Jn,Q(e+o*r,0,a*n/2)),i.add(new Te(.1,.1,n),Jn,Q(e+o*r,a*n/2,0)),o<s&&i.add(new Te(Math.hypot(r,n),.08,.08),Jn,Q(e+(o+.5)*r,0,a*n/2,0,0,Math.atan2(n,r)*(o%2?1:-1)))}function HS(i,e,t,n,s,r){let o=Math.round(s/2.6);i.add(new Te(.16,s,.16),Jn,Q(e,t+s/2,n));for(let a of[-1,1])for(let l=0;l<o;l++)i.add(new Te(r,s/o-.12,.05),Wd,Q(e+a*(r/2+.22),t+(l+.5)*(s/o),n)),i.add(new Te(r,.07,.07),Ih,Q(e+a*(r/2+.22),t+l*(s/o),n))}var Lh={x:0,y:-13.5,z:-16};function z0(){let i=new fn;GS(i,-52,52,4.2);for(let t of[-46,-31,31,46]){HS(i,t,3,0,33,5.4),i.add(new Te(1,1,1),Ih,Q(t,2.6,0));for(let n of[1]){i.add(new Te(.16,33,.16),Jn,Q(t,-3-33/2,0));for(let o of[-1,1])for(let a=0;a<12;a++)i.add(new Te(5.4,33/12-.12,.05),Wd,Q(t+o*2.92*n,-3-(a+.5)*(33/12),0))}}for(let t of[-15,15])for(let n=0;n<5;n++)i.add(new Te(3.1,.06,13),{color:15658730,rough:.35},Q(t+(n-2)*3.3,2.6,9.6,.04*(n%2?1:-1)));let e=(t,n,s,r,o,a,l=Math.PI/2,c=0)=>{i.add(B0(r,o),a,Q(t,n,s,l,0,c)),i.add(new ni(r*1.01,.07,6,40),li,Q(t,n,s,l-Math.PI/2,c?Math.PI/2:0,0))};e(0,-5.4,-6,2.3,12,mn),e(0,-5.4,8.5,2.3,13,mn),e(0,-5.4,-19,2,11,Ih),e(0,-5.4,22,2.1,11,mn),e(9.6,-5.4,.5,2.1,12,mn,0,Math.PI/2),e(-9.6,-5.4,.5,2.1,12,mn,0,Math.PI/2),e(0,1.4,-11,2.2,6,mn,0),i.add(new Nt(2.4,30,18),mn,Q(0,-5.4,.5)),i.add(new Oe(.7,.7,5,20),Jn,Q(0,-2,.5));for(let[t,n,s]of[[2.32,-5,-8],[2.32,-5,-5],[2.32,-5,7],[2.32,-5,10],[-2.32,-5,-8],[-2.32,-5,-5],[-2.32,-5,7],[-2.32,-5,10]])i.add(new Te(.1,.5,.8),Hd,Q(t,n,s));i.add(new Oe(1.5,1.1,1,8),li,Q(0,-8.1,8.5)),i.add(new Oe(1,.75,.5,8),Hd,Q(0,-8.75,8.5)),i.add(new Oe(.95,1.05,2.4,30),li,Q(0,-8.4,-20.4)),i.add(new ni(.95,.12,10,40),Jn,Q(0,-9.65,-20.4,Math.PI/2));for(let t=0;t<8;t++){let n=t/8*Math.PI*2;i.add(new Te(.14,.1,.14),{color:4259728,rough:.5,glow:14},Q(Math.cos(n)*1.35,-9.5,-20.4+Math.sin(n)*1.35))}i.add(new ni(26,1.3,14,90,Math.PI*1.35),mn,Q(0,0,31,0,0,.5)),i.add(new Oe(1,1,8,20),li,Q(0,0,28,Math.PI/2));for(let t=0;t<4;t++)i.add(new Oe(.4,.4,25,12),Jn,Q(Math.cos(.5+t*1.35)*12.6,Math.sin(.5+t*1.35)*12.6,31,0,0,.5+t*1.35-Math.PI/2));i.add(new Nt(1.7,26,10,0,6.3,0,.85),mn,Q(4,4.6,-3,2.6)),i.add(new Oe(.1,.1,3,8),Jn,Q(4,3.4,-3));for(let[t,n]of[[-53,16719888],[53,2162528]])i.add(new Nt(.3,12,8),{color:n,glow:22,lamp:3},Q(t,0,0));return i.build()}function V0(){let i=new fn,e=14;i.add(new Oe(23,24.5,e,64),{color:7829626,rough:.9},Q(0,.25-e/2,0)),i.add(new Oe(20.5,20.5,.04,64),{color:4934992,rough:.92},Q(0,.26,0)),i.add(new ni(17,.35,4,72),{color:15263455,rough:.8},Q(0,.24,0,Math.PI/2,0,0,1,1,.3));for(let[o,a,l,c]of[[-3.2,0,1.1,11],[3.2,0,1.1,11],[0,0,6,1.1]])i.add(new Te(l,.05,c),{color:15263455,rough:.8},Q(o,.27,a));for(let o=0;o<20;o++){let a=o/20*Math.PI*2;i.add(new Oe(.16,.2,.3,10),Sa,Q(Math.cos(a)*21.8,.4,Math.sin(a)*21.8)),i.add(new Nt(.15,10,8),{color:o%5?16757333:6356890,glow:16},Q(Math.cos(a)*21.8,.6,Math.sin(a)*21.8))}let t=(o,a,l)=>{i.add(new Oe(l,l*1.02,e,44,1,!0),li,Q(o,1.4-e/2,a)),i.add(new Nt(l,44,16,0,Math.PI*2,0,Math.PI/2),mn,Q(o,1.4,a,0,0,0,1,.72,1));for(let c=0;c<10;c++){let h=c/10*Math.PI*2+.2;i.add(new Te(.16,.8,1.2),Hd,Q(o+Math.cos(h)*l,.85,a+Math.sin(h)*l,0,-h)),i.add(new Te(.12,.12,l*.95),O0,Q(o,1.42+l*.7,a,0,h))}};t(47,-12,9),t(66,6,7),t(46,14,6);let n=(o,a,l,c)=>i.add(new Oe(1.5,1.5,Math.hypot(l-o,c-a),22),mn,Q((o+l)/2,1.2,(a+c)/2,Math.PI/2,0,-Math.atan2(l-o,c-a)));n(47,-12,66,6),n(47,-12,46,14),n(22,-4,39,-10),i.add(new Oe(.18,.5,26,10),Jn,Q(58,12,-20));for(let o=0;o<5;o++)i.add(new Te(3-o*.45,.1,.1),Jn,Q(58,6+o*4,-20));i.add(new Nt(.3,10,8),{color:16719888,glow:26,lamp:3},Q(58,25.2,-20)),i.add(new Nt(4.4,32,12,0,6.3,0,.95),mn,Q(76,8.4,-16,2.3,.5)),i.add(new Oe(.5,1.2,18,14),li,Q(76,-2,-16));for(let o=0;o<4;o++)i.add(B0(2,7),o%2?mn:Ih,Q(30+o*5.2,2.4,32)),i.add(new Te(4.4,12,4.4),li,Q(30+o*5.2,-6.6,32));for(let o=0;o<4;o++)for(let a=0;a<6;a++){let l=-44-o*9,c=-22+a*8.6;i.add(new Te(4.2,.08,7.4),Wd,Q(l,2.6,c,0,0,.5)),i.add(new Oe(.12,.12,12,8),Jn,Q(l,-3.5,c))}let s=Q(26,.75,-17,0,.6),r=(o,a,l,c=0,h=0,u=0)=>s.clone().multiply(Q(o,a,l,c,h,u));i.add(new Te(2.3,1.5,4.2),mn,r(0,1.35,0)),i.add(new Te(2.1,.8,.1),Sa,r(0,1.65,-2.12)),i.add(new Te(2.5,.2,5),Sa,r(0,.5,0)),i.add(new Te(2.32,.2,4.22),O0,r(0,1.05,0));for(let o of[-1.35,1.35])for(let a of[-1.7,0,1.7])i.add(new Oe(.62,.62,.42,22),Sa,r(o,.1,a,0,0,Math.PI/2));return i.add(new Oe(.2,.2,.1,14),{color:16773328,glow:12},r(-.7,1.05,-2.15,Math.PI/2)),i.add(new Oe(.2,.2,.1,14),{color:16773328,glow:12},r(.7,1.05,-2.15,Math.PI/2)),i.build()}function G0(){let i=new fn,e=88;for(let t of[-5,5])for(let n of[-5,5])i.add(new Te(.8,e+10,.8),{color:10238498,rough:.7},Q(t,e/2-5,n));for(let t=4;t<e;t+=7){for(let n of[-5,5])i.add(new Te(10,.45,.45),li,Q(0,t,n)),i.add(new Te(.45,.45,10),li,Q(n,t,0)),i.add(new Te(12.2,.25,.25),li,Q(0,t+3.5,n,0,0,.61));i.add(new Te(9.6,.12,9.6),Sa,Q(0,t,0))}return i.add(new Oe(.15,.7,24,12),mn,Q(0,e+12,0)),i.add(new Nt(.5,10,8),{color:16719888,glow:26,lamp:3},Q(0,e+24,0)),i.add(new Te(17,1.3,1.6),li,Q(-12,58,0)),i.add(new Io(4.4,5,24),li,Q(40,70,40)),i.add(new Oe(4.4,4.4,16,30),mn,Q(40,60,40)),i.add(new Oe(1.4,2.6,60,20),mn,Q(40,24,40)),i.build()}var Sn=ht.earth,WS=42e4,Ma=ee[Sn].radius+WS,qd=Math.sqrt(ee[Sn].gm/Ma**3),Xd=51.6*Ne,Dh=140*Ne,H0=ir(Math.cos(Dh),Math.sin(Dh),0),W0=ir(-Math.sin(Dh)*Math.cos(Xd),Math.cos(Dh)*Math.cos(Xd),Math.sin(Xd));function oo(i,e,t){let n=qd*i%(Math.PI*2),s=Math.cos(n),r=Math.sin(n);e.copy(H0).multiplyScalar(s*Ma).addScaledVector(W0,r*Ma),t.copy(H0).multiplyScalar(-r*Ma*qd).addScaledVector(W0,s*Ma*qd)}var q0=22.5,$d=new Ee,gr=new T,Yd=new T,Kd=new ke,X0=new T(1,1,1),ro={h:0,size:0},Nh=class{pos=new T;vel=new T;quat=new ke;hub=null;bases;glow=new Re(1,0,0,0);shared;scene;shade;constructor(e,t,n){this.shared=e,this.scene=t,this.shade=n,this.bases=Wn.filter(s=>s.base).map(s=>{let r=Oi(s.lat,s.lon),o=new T(0,1,0).addScaledVector(r,-r.y).normalize(),a=o.clone().cross(r);return{site:s,body:ht[s.body],dir:r,turn:new ke().setFromRotationMatrix(new Ee().makeBasis(a,r,o.negate())),h:0,size:1e9,parts:[]}})}add(e){return this.scene.children.push(e.mesh),this.shade.children.push(e.shadow),e}pad(e,t,n){for(let s of this.bases)s.body!==e||s.size>1e8||(gr.copy(t).normalize(),gr.dot(s.dir)<.99999*Math.cos(q0/ee[e].radius))||gr.sub(s.dir).length()*ee[e].radius<q0&&(n.h=s.h,n.normal.copy(s.dir))}update(e,t,n,s,r){this.glow.w=r%1.6<.12?1:0,oo(t,this.pos,this.vel);let o=gr.copy(this.pos).normalize(),a=Yd.copy(this.vel).normalize();this.quat.setFromRotationMatrix($d.makeBasis(o.clone().cross(a).negate(),o,a.clone().negate()));let l=gr.copy(s(Sn)).add(this.pos),c=l.length();c<8e4&&!this.hub&&(this.hub=this.add(new Ln(z0(),ai(this.shared,{glow:this.glow})))),this.hub&&(this.hub.show(c<9e4,c<200),this.hub.place($d.compose(l,this.quat,X0)));for(let h of this.bases){let u=n(h.body),f=ee[h.body].radius,d=gr.copy(h.dir).multiplyScalar(f).applyQuaternion(e.rot[h.body]).add(s(h.body)).length(),v=!!u&&d<3e4;if(v&&u.groundAt(Yd.copy(h.dir).multiplyScalar(f),ro)>=0&&ro.size<600&&ro.size<h.size*.99){h.size=ro.size;let m=-1e9,p=new T(1,0,0).applyQuaternion(h.turn),g=new T(0,0,1).applyQuaternion(h.turn);for(let b=0;b<33;b++){let S=b*2.4,w=24*Math.sqrt(b/32);u.groundAt(Yd.copy(h.dir).multiplyScalar(f).addScaledVector(p,Math.cos(S)*w).addScaledVector(g,Math.sin(S)*w),ro)>=0&&(m=Math.max(m,ro.h))}h.h=m+.32}let x=v&&h.size<1e8;if(x&&!h.parts.length){let m=ai(this.shared,{glow:this.glow,both:!0});h.parts.push(this.add(new Ln(V0(),m))),h.site.id==="ksc"&&h.parts.push(this.add(new Ln(G0(),m)))}h.parts.length&&(Kd.copy(e.rot[h.body]).multiply(h.turn),h.parts.forEach((m,p)=>{m.show(x,x&&d<9e3);let g=p?new T(-30,0,-62):new T;m.place($d.compose(gr.copy(h.dir).multiplyScalar(f+h.h-.27).applyQuaternion(e.rot[h.body]).add(s(h.body)).add(g.applyQuaternion(Kd)),Kd,X0))}))}}};var Uh=class{ctx=null;out;musicOut;noise;loops={};next=0;chord=0;volume=.7;music=!0;start(){if(this.ctx){this.ctx.resume();return}try{this.ctx=new AudioContext}catch{return}let e=this.ctx,t=e.createDynamicsCompressor();this.out=e.createGain(),this.out.connect(t),t.connect(e.destination),this.musicOut=e.createGain(),this.musicOut.gain.value=0,this.musicOut.connect(this.out),this.noise=e.createBuffer(1,e.sampleRate*3,e.sampleRate);let n=this.noise.getChannelData(0);for(let r=0,o=0;r<n.length;r++){let a=Math.random()*2-1;o=.985*o+.12*a,n[r]=o+a*.12}let s=(r,o,a,l,c)=>{let h=e.createGain(),u=e.createBiquadFilter(),f=e.createBufferSource();h.gain.value=0,u.type=o,u.frequency.value=a,u.Q.value=l,f.buffer=this.noise,f.loop=!0,f.connect(u),u.connect(h),h.connect(this.out),f.start(0,Math.random()*2);let d;if(c){d=e.createOscillator(),d.type=c[0],d.frequency.value=c[1];let v=e.createGain();v.gain.value=.16,d.connect(v),v.connect(u),d.start()}this.loops[r]={gain:h,filter:u,osc:d}};s("main","lowpass",260,.6,["sawtooth",42]),s("lift","bandpass",620,.7,["sawtooth",96]),s("rcs","highpass",2600,.5),s("wind","bandpass",480,.5),s("drive","lowpass",420,6,["triangle",58]),s("cabin","lowpass",180,.4)}suspend(e){this.ctx&&(e?this.ctx.suspend():this.ctx.resume())}update(e){let t=this.ctx;if(!t)return;let n=t.currentTime,s=(o,a,l,c)=>{let h=this.loops[o];h.gain.gain.setTargetAtTime(e.quiet?0:a,n,.06),l&&h.filter.frequency.setTargetAtTime(l,n,.08),c&&h.osc?.frequency.setTargetAtTime(c,n,.1)};this.out.gain.setTargetAtTime(this.volume,n,.05);let r=e.inside?.75:.45+.55*e.air;s("main",e.main*.85*r,90+e.main*(140+520*e.air),34+e.main*20),s("lift",e.lift*.3*r,380+e.lift*420,82+e.lift*40),s("rcs",e.rcs*.05*r),s("wind",e.wind*.55,300+e.wind*900),s("drive",e.drive*.4,260+e.pitch*900,44+e.pitch*90),s("cabin",.07*(e.inside?1:.35)),this.musicOut.gain.setTargetAtTime(this.music?.12:0,n,1.5),this.music&&n>this.next&&this.pad(n)}pad(e){let t=this.ctx,n=[[110,164.8,246.9,329.6],[98,146.8,220,370],[82.4,164.8,207.7,311.1],[123.5,185,246.9,293.7],[73.4,146.8,220,329.6]],s=n[this.chord++%n.length];this.next=e+9,s.forEach((r,o)=>{let a=t.createOscillator(),l=t.createOscillator(),c=t.createGain(),h=t.createBiquadFilter();a.type="triangle",l.type="sine",a.frequency.value=r,l.frequency.value=r*1.004,h.type="lowpass",h.frequency.value=700,c.gain.setValueAtTime(0,e),c.gain.linearRampToValueAtTime(.16/(1+o*.35),e+3.5+o*.4),c.gain.linearRampToValueAtTime(0,e+12.5),a.connect(h),l.connect(h),h.connect(c),c.connect(this.musicOut),a.start(e),l.start(e),a.stop(e+13),l.stop(e+13)})}tone(e,t=.09,n=.12,s="sine",r=1){let o=this.ctx;if(!o)return;let a=o.createOscillator(),l=o.createGain(),c=o.currentTime;a.type=s,a.frequency.setValueAtTime(e,c),a.frequency.exponentialRampToValueAtTime(e*r,c+t),l.gain.setValueAtTime(n,c),l.gain.exponentialRampToValueAtTime(8e-4,c+t),a.connect(l),l.connect(this.out),a.start(c),a.stop(c+t+.02)}click(){this.tone(1150,.04,.06)}good(){this.tone(660,.16,.1),setTimeout(()=>this.tone(990,.3,.1),120)}bad(){this.tone(220,.22,.14,"square")}alarm(){this.tone(880,.12,.1,"square"),setTimeout(()=>this.tone(660,.12,.1,"square"),140)}thump(e){this.burst(.25+ie(e,0,1)*.5,160,ie(.15+e*.7,0,1)),this.tone(70,.3,.3*ie(e+.3,0,1),"sine",.5)}boom(){this.burst(2.6,420,1),this.tone(60,1.6,.6,"sine",.35)}burst(e,t,n){let s=this.ctx;if(!s)return;let r=s.createBufferSource(),o=s.createGain(),a=s.createBiquadFilter(),l=s.currentTime;r.buffer=this.noise,a.type="lowpass",a.frequency.setValueAtTime(t*3,l),a.frequency.exponentialRampToValueAtTime(t*.5,l+e),o.gain.setValueAtTime(n,l),o.gain.exponentialRampToValueAtTime(.001,l+e),r.connect(a),a.connect(o),o.connect(this.out),r.start(l),r.stop(l+e)}};var ao={faster:"KeyW",slower:"KeyS",yawLeft:"KeyA",yawRight:"KeyD",rollLeft:"KeyQ",rollRight:"KeyE",noseUp:"ArrowDown",noseDown:"ArrowUp",turnLeft:"ArrowLeft",turnRight:"ArrowRight",up:"Space",down:"KeyC",slideLeft:"KeyZ",slideRight:"KeyR",boost:"ShiftLeft",cut:"KeyX",hover:"KeyH",cruise:"KeyJ",gear:"KeyG",land:"KeyL",autopilot:"KeyP",hold:"KeyF",view:"KeyV",map:"KeyM",next:"KeyT",engine1:"Digit1",engine2:"Digit2",engine3:"Digit3",engine4:"Digit4",engine5:"Digit5",engine6:"Digit6",scope:"KeyB",orbit:"KeyO",pauseTime:"KeyK",warpUp:"Period",warpDown:"Comma",help:"F1"},$0=new Map([["Space","Space"],["ShiftLeft","Shift"],["ArrowUp","\u2191"],["ArrowDown","\u2193"],["ArrowLeft","\u2190"],["ArrowRight","\u2192"],["Period","."],["Comma",","],["F1","F1"],...[1,2,3,4,5,6].map(i=>[`Digit${i}`,String(i)])]);async function Y0(){let i=navigator.keyboard;try{(await i?.getLayoutMap())?.forEach((t,n)=>{/^(Key|Period|Comma)/.test(n)&&$0.set(n,t.toUpperCase())})}catch{}}var wa=i=>$0.get(ao[i])??ao[i].replace("Key",""),Fh=class{down=new Set;touch={pitch:0,yaw:0,up:0,faster:0,boost:!1};look={x:0,y:0,zoom:0,dragging:!1};onAction=()=>{};enabled=!1;pads=[];pressed=new Set;constructor(e){let t=n=>n.target instanceof HTMLInputElement||n.target instanceof HTMLSelectElement||n.target instanceof HTMLTextAreaElement;addEventListener("keydown",n=>{if(t(n))return;if(n.code==="Escape"){this.onAction("menu");return}if(!this.enabled||n.ctrlKey||n.metaKey||n.altKey)return;let s=n.code==="ShiftRight"?"ShiftLeft":n.code;if(n.key==="+"||s==="NumpadAdd"||s==="Equal"&&n.key!=="-"){this.onAction("levelUp"),n.preventDefault();return}if(n.key==="-"||s==="NumpadSubtract"||s==="Minus"){this.onAction("levelDown"),n.preventDefault();return}let r=Object.keys(ao).find(o=>ao[o]===s);r&&(n.preventDefault(),n.repeat||(this.down.add(s),this.onAction(r)))}),addEventListener("keyup",n=>this.down.delete(n.code==="ShiftRight"?"ShiftLeft":n.code)),addEventListener("blur",()=>this.clear()),e.addEventListener("contextmenu",n=>n.preventDefault()),e.addEventListener("pointerdown",n=>{this.look.dragging=!0,e.setPointerCapture(n.pointerId)}),e.addEventListener("pointerup",()=>{this.look.dragging=!1}),e.addEventListener("pointercancel",()=>{this.look.dragging=!1}),e.addEventListener("pointermove",n=>{this.look.dragging&&(this.look.x+=n.movementX,this.look.y+=n.movementY)}),e.addEventListener("wheel",n=>{n.preventDefault(),this.look.zoom+=Math.sign(n.deltaY)},{passive:!1})}clear(){this.down.clear()}held(e){return this.enabled&&this.down.has(ao[e])}axis(e,t){return(this.held(t)?1:0)-(this.held(e)?1:0)}pad(){this.pads=navigator.getGamepads?navigator.getGamepads().filter(s=>!!s&&s.mapping==="standard"):[];let e=this.pads[0];if(!e||!this.enabled)return null;let t=s=>Math.abs(s)<.12?0:(s-Math.sign(s)*.12)/.88,n=[[0,"autopilot"],[1,"cut"],[2,"hover"],[3,"cruise"],[8,"map"],[9,"menu"],[10,"gear"],[11,"view"],[12,"levelUp"],[13,"levelDown"],[14,"land"],[15,"next"]];for(let[s,r]of n){let o=e.buttons[s]?.pressed;o&&!this.pressed.has(s)?(this.pressed.add(s),this.onAction(r)):o||this.pressed.delete(s)}return{x:t(e.axes[0]),y:t(e.axes[1]),rx:t(e.axes[2]),ry:t(e.axes[3]),lt:e.buttons[6].value,rt:e.buttons[7].value,lb:e.buttons[4].pressed,rb:e.buttons[5].pressed,b:s=>e.buttons[s].pressed}}};var K0="petrel-settings",J0="petrel-missions",qS={quality:"auto",volume:.7,music:!0,invertPitch:!1,tough:!1,onlineEarth:!0,labels:!0,constellations:!1,fov:62,autoOrbit:"moving"},Z0=(i,e)=>{try{let t=localStorage.getItem(i);return t?{...e,...JSON.parse(t)}:e}catch{return e}},Q0=(i,e)=>{try{localStorage.setItem(i,JSON.stringify(e))}catch{}},j0=()=>Z0(K0,qS),eg=i=>Q0(K0,i),kh=()=>Z0(J0,{}),tg=i=>Q0(J0,{...kh(),[i]:!0});var Ta=Math.tan(30*Ne),XS=120,Aa=3e8,Oh=new T,ng=new T,$S=new Ee,Bh=class{target=null;power=1;want=1;tracking=!0;autoFocus=!0;autoPower=!0;focus=.5;sharp=.5;look=new T(0,0,-1);toTarget=new T(0,0,-1);far=1;pan={x:0,y:0};slide=0;aim=new ke;body=0;widen=1;get blur(){let e=Math.abs(this.focus-this.sharp);return e<.006?0:Math.min(.09,e*.22)}get focused(){return this.blur===0}get field(){return 2*Math.atan(Ta/this.power)}point(e){this.target=e,this.pan.x=this.pan.y=0,this.autoPower=!0,this.tracking=!0,this.focus=this.focus>.5?.12:.88,this.slide=0}fit(e){let t=this.target,n=ee[t.body],s=t.kind==="body"?n.radius*(n.id==="saturn"?2.5:1.35):t.kind==="station"?110:t.kind==="site"?t.body===e.ref?6e3:n.radius*.12:n.radius;return ie(Ta*this.far/s,1,Aa)}update(e,t,n,s,r,o){let a=this.target;this.far=Math.max(1,r(a,this.toTarget)),n.zoom&&(this.want=ie(this.want*Math.pow(.8,n.zoom),1,Aa),this.autoPower=!1),this.autoPower&&(this.want=this.fit(e)),this.power=Math.exp(Math.log(this.power)+(Math.log(this.want)-Math.log(this.power))*Rn(5,t));let l=2*Ta/this.power/s,c=(S,w)=>w.setFromRotationMatrix($S.lookAt(ng.set(0,0,0),S,Math.abs(S.y)>.985?new T(1,0,0):new T(0,1,0)));this.tracking?(this.pan.x-=n.x*l,this.pan.y+=n.y*l,c(this.toTarget,this.aim),this.look.set(this.pan.x,this.pan.y,-1).normalize().applyQuaternion(this.aim)):(n.x||n.y)&&(c(this.look,this.aim),this.look.set(-n.x*l,n.y*l,-1).normalize().applyQuaternion(this.aim)),this.sharp=.5+.2*Math.sin(Math.log10(this.far)*1.3)+.14*Math.sin(Math.log10(this.power)*2.1),this.autoFocus?(this.slide+=((this.sharp-this.focus)*46-this.slide*8.5)*Math.min(t,.05),this.focus=ie(this.focus+this.slide*Math.min(t,.05),0,1)):this.slide=0;let h=ee[a.body],u=Oh.copy(e.sky.pos[a.body]).sub(e.sky.pos[e.ref]).sub(e.pos),f=u.length();u.divideScalar(f||1);let d=a.body===0&&f<h.radius*400&&this.blocked(e)!==e.body.name?f:Math.min(f,h.radius*XS),v=f/d,x=this.look.dot(u),m=Ta/this.power*v,p=ng.copy(this.look).addScaledVector(u,-x).clone(),g=p.length(),b=x>0?g/x:9;if(this.body=a.body,a.kind!=="station"&&a.body!==e.ref&&m<.7&&b*v<.7){this.widen=v,o.ref=a.body,o.pos.copy(u).multiplyScalar(-d);let S=new T().copy(u);g>1e-15&&S.addScaledVector(p.divideScalar(g),b*v).normalize(),c(S,o.quat),this.seen.copy(S)}else this.widen=1,o.ref=e.ref,o.pos.copy(e.pos).addScaledVector(e.around.up,5),c(this.look,o.quat),this.seen.copy(this.look);o.fov=ie(2*Math.atan(Ta/this.power*this.widen)/Ne,1e-7,80)}seen=new T;blocked(e){let t=this.target;for(let n=0;n<ee.length;n++){if(n===t.body&&t.kind==="body")continue;Oh.copy(e.sky.pos[n]).sub(e.sky.pos[e.ref]).sub(e.pos);let s=Oh.dot(this.toTarget);if(!(s<=0||s>this.far+(n===t.body?-ee[n].radius*.02:0))&&Oh.addScaledVector(this.toTarget,-s).length()<ee[n].radius*.998)return ee[n].name}return null}};var Zn=[1,2,5,10,50,100,1e3,1e4,1e5,1e6],Jd=["hover","main","cruise","fast","super","star"],ig=rs(new Date("1900-01-01T00:00:00Z")),sg=rs(new Date("2100-01-01T00:00:00Z")),mr={main:"Main engines",hover:"Hover",cruise:"Light drive",fast:"Faster light drive",super:"Super light drive",star:"Star drive"},og={main:"Main",hover:"Hover",cruise:"Light",fast:"Faster",super:"Super",star:"Star"},ba={steady:"Steady",prograde:"Along your path",retrograde:"Against your path",normal:"Orbit north",antinormal:"Orbit south",out:"Away from the world",in:"At the world",target:"At the target",level:"Level with the horizon",free:"Free spin"},rg=["steady","level","prograde","retrograde","target","out"],kn=new T,Ls=new T,YS=new Ee,vr=new ke,KS=new ke,yr=(i,e,t=new ke)=>t.setFromRotationMatrix(YS.lookAt(new T,i,e));function JS(i){let e=document.createElement("canvas").getContext("webgl2"),t=e?.getExtension("WEBGL_debug_renderer_info"),n=e&&t?String(e.getParameter(t.UNMASKED_RENDERER_WEBGL)):"";return e?.getExtension("WEBGL_lose_context")?.loseContext(),i<=4||/SwiftShader|llvmpipe|Mali|Adreno|PowerVR|Intel(?!.*Arc)|Radeon\(TM\) Graphics|Vega \d+ Graphics/i.test(n)?"medium":"high"}var zh=class{settings=j0();screen="title";world;ship;pilot;model;built;sound=new Uh;input;pool;rocks;sky=new ws;view="chase";warp=0;frozen=!1;scope=new Bh;panel=null;lastLight="cruise";target=null;mission=null;step=0;elapsed=0;flags={dark:0};sunSeen=1;messages=[];loading=0;dim=0;now=0;fps=60;failed=null;cam={ref:0,pos:new T,quat:new ke,fov:60};overlay;hudOn=!0;lastStart=null;slow=0;snap=3;blast=0;lostAt=0;matePos=new T;mateVel=new T;changed=new Set;constructor(e,t){this.overlay=t;let n=navigator.hardwareConcurrency||4,s=this.settings,r=_0[s.quality==="auto"?JS(n):s.quality];this.pool=new Ch("ground.js",ie(n-2,2,6)),this.world=new Sh(e,this.pool,r),this.world.onlineEarth=s.onlineEarth,this.world.stars.showLines(s.constellations),this.model=new Rh(this.world.solid,this.world.post.view,this.world.scene,this.world.shadows.scene),this.built=new Nh(this.world.solid,this.world.scene,this.world.shadows.scene),this.rocks=new lh(this.world.solid,this.world.scene,this.world.shadows.scene),this.ship=new th((o,a,l)=>{let c=this.world.surface(o);return!c||!c.ready||c.groundAt(a,l)<0?!1:(this.built.pad(o,a,l),!0)}),this.pilot=new Jr(this.ship),this.input=new Fh(t),this.input.onAction=o=>this.act(o),Y0(),this.applySettings(),this.backdrop()}subscribe(e){return this.changed.add(e),()=>{this.changed.delete(e)}}refresh(){for(let e of this.changed)e()}go(e){this.screen=e,this.input.enabled=e==="flight",this.input.clear(),e==="title"&&!this.mission&&this.lastStart&&(this.lastStart=null),this.refresh()}say(e,t="info"){this.messages.at(-1)?.text===e&&this.now-this.messages.at(-1).at<3||(this.messages=[...this.messages.slice(-2),{text:e,kind:t,at:this.now}],this.refresh())}applySettings(){let e=this.settings;eg(e),this.sound.volume=e.volume,this.sound.music=e.music,this.ship.invincible=!e.tough,this.world.stars.showLines(e.constellations),this.refresh()}whenSun(e,t,n,s){let r=Math.min(Math.abs(360/ee[e].spin[3])*86400||26e5,3e7),o=c=>(this.sky.update(c),Math.asin(ie(kn.copy(t).applyQuaternion(this.sky.rot[e]).dot(Ls.copy(this.sky.pos[e]).normalize().negate()),-1,1))/Ne),a=s,l=1e9;for(let c=0;c<=200;c++){let h=s+c/200*r*1.06,u=o(h),f=o(h+r/2e3)>u,d=Math.abs(u-n)+(f?0:4);d<l&&(l=d,a=h)}return a}begin(e,t){this.lastStart=e,this.mission=t,this.step=0,this.elapsed=0,this.flags.dark=0,this.messages=[],this.warp=0,this.frozen=!1,this.panel=null,this.blast=0,this.lostAt=0,this.pilot.stop(),this.target=t?.steps[0].target??null;let n=this.ship;n.goHome(e.kind==="spot"&&e.star||0);let s=e.time?rs(new Date(e.time)):e.kind==="spot"&&e.at!==void 0?e.at:rs(new Date);if(n.mate=null,n.gearDown=e.kind==="site"||e.kind==="spot"&&e.how==="ground",e.kind==="station"){let r=new T,o=new T;for(let l=0;l<90&&(oo(s,r,o),this.sky.update(s),!(kn.copy(r).normalize().dot(Ls.copy(this.sky.pos[Sn]).normalize().negate())>.45&&o.dot(Ls)>0));l++)s+=62;oo(s,r,o);let a=o.clone().normalize();n.teleport(Sn,r.clone().addScaledVector(a,-e.away).addScaledVector(kn.copy(r).normalize(),-26),o,yr(a,kn),s),n.level.main=1}else if(e.kind==="spot")this.arriveAt(e,s);else{let r=e.kind==="orbit"?null:oi(e.site),o=ht[e.kind==="orbit"?e.body:r.body],a=ee[o],l=e.kind==="orbit"?Oi(e.lat??0,e.lon??0):Oi(r.lat,r.lon),h=((p,g)=>{let b=new T(0,1,0).addScaledVector(p,-p.y).normalize(),S=b.clone().cross(p);return b.multiplyScalar(Math.cos(g*Ne)).addScaledVector(S,Math.sin(g*Ne))})(l,e.heading??90);if(e.kind==="air"&&e.away){let p=e.away/a.radius,g=l.clone().multiplyScalar(Math.cos(p)).addScaledVector(h,-Math.sin(p)).normalize();h=h.multiplyScalar(Math.cos(p)).addScaledVector(l,Math.sin(p)).normalize(),l=g}e.sun!==void 0&&!e.time&&o&&(s=this.whenSun(o,l,e.sun,s)),this.sky.update(s);let u=this.sky.rot[o],f=l.clone().applyQuaternion(u),d=h.clone().applyQuaternion(u),v=e.kind==="site"?5e3:e.alt,x=f.clone().multiplyScalar(a.radius+v),m=new T().crossVectors(this.sky.omega[o],x);e.kind==="orbit"&&m.copy(d).multiplyScalar(a.gm?Math.sqrt(a.gm/x.length()):0),e.kind==="air"&&m.addScaledVector(d,e.speed).addScaledVector(f,e.climb??0),n.teleport(o,x,m,yr(d,f),s),n.level.main=5,n.level.hover=3,n.level.cruise=8,(e.kind==="site"||e.kind==="air"&&e.mode==="hover")&&(n.mode="hover")}this.view="chase",this.zoom=1,this.head.yaw=this.head.pitch=0,this.orbitCam.yaw=n.gearDown?.55:.25,this.orbitCam.pitch=.16,this.orbitCam.dist=46,this.orbitCam.frame.copy(n.quat),this.orbitCam.idle=0,this.loading=0,this.loadStart=this.now,this.placing=e.kind==="site"||e.kind==="spot"&&e.how==="ground"?0:e.kind==="spot"&&e.how==="air"?3e3:null,this.snap=6,this.dim=0,this.go("flight"),this.input.enabled=!1}restart(){this.lastStart&&this.begin(this.lastStart,this.mission)}loadStart=0;placing=null;arriveAt(e,t){let n=this.ship,s=ht[e.body],r=ee[s],o=Vt(r);this.sky.update(t);let a=Oi(e.lat,e.lon),l=new T(0,1,0).addScaledVector(a,-a.y);l.lengthSq()<1e-8&&l.set(1,0,0);let c=this.sky.rot[s],h=a.clone().applyQuaternion(c),u=l.normalize().cross(a).applyQuaternion(c),f=r.radius/Math.sqrt(1-a.y**2+a.y**2/(r.squash??1)**2),d=e.how==="inside"?Math.max(f*(1-(e.depth??1)),r.radius*2e-4):e.how==="orbit"?r.radius+Math.max(n.cruiseFloor(r)*1.5,r.radius*(r.kind==="star"?.8:o?.5:.12)):f+(o?r.kind==="star"?.05*r.radius:r.air.scaleHeight*1.5:5e3),v=h.clone().multiplyScalar(d),x=new T().crossVectors(this.sky.omega[s],v);e.how==="orbit"&&x.copy(u).multiplyScalar(Math.sqrt(r.gm/d)),n.teleport(s,v,x,yr(u,h),t),e.how==="orbit"?(n.startKeep(!1),o&&(n.quat.copy(yr(h.clone().negate(),u)),n.hold="in")):n.mode="hover",n.level.main=5,n.level.hover=3}quickGo(e,t,n,s,r,o=0){let{mission:a,step:l,elapsed:c,target:h}=this,u={...this.ship.level};this.begin({kind:"spot",body:ee[e].id,star:o,lat:t,lon:n,how:s,depth:r,at:this.ship.t},a),this.step=l,this.elapsed=c,this.target=h,Object.assign(this.ship.level,u),this.sound.good(),this.refresh()}prepare(){let e=this.ship,t=e.around.alt<6e4&&e.body.kind==="rock",n=this.now-this.loadStart,s=this.world.surface(e.ref),r={h:0,normal:new T,size:1e9},o=!t;if(t&&s?.ready){let l=e.toBody(e.pos,new T);if(s.groundAt(l,r)>=0){if(this.built.pad(e.ref,l,r),this.placing!==null){let c=e.around.up;e.pos.copy(c).multiplyScalar(e.body.radius+r.h+As+this.placing),e.airVelocity(e.vel)}o=r.size<(e.around.alt<9e3||this.placing===0?90:3e3)||n>25}}let a=o&&n>.9&&(!e.ref||this.world.visuals[e.ref].loaded!==!1)?1:.94*(1-Math.exp(-n/4));this.loading=Math.max(this.loading,Math.min(a,.94)),(o&&n>.9||n>40)&&(this.placing===0&&e.park(),this.placing=null,this.loading=1,this.snap=3,this.input.enabled=this.screen==="flight",this.world.onlineEarth&&e.body.id==="earth"&&s?.offline&&this.say("Satellite photos are not reachable, so Earth uses the built-in map.","warn"),this.refresh())}backdrop(){this.ship.goHome(0);let e=this.ship,t=rs(new Date("2026-10-22T09:00:00Z")),n=ht.earth;this.sky.update(t);let s=this.sky.pos[n].clone().normalize().negate(),r=new T(0,1,0).cross(s).normalize(),o=s.clone().multiplyScalar(.42).addScaledVector(r,.86).addScaledVector(new T(0,1,0),.2).normalize(),a=o.clone().multiplyScalar(ee[n].radius+42e4),l=r.clone().addScaledVector(o,-r.dot(o)).normalize().negate();e.gearDown=!1,e.teleport(n,a,l.clone().multiplyScalar(Math.sqrt(ee[n].gm/a.length())),yr(l,o),t),this.orbitCam.yaw=2.5,this.orbitCam.pitch=.2,this.orbitCam.dist=40,this.orbitCam.frame.copy(e.quat),this.loading=1,this.view="chase",this.target=null,this.mission=null,this.snap=5,this.dim=0}toTitle(){this.pilot.stop(),this.warp=0,this.frozen=!1,this.panel=null,this.world.gaze=this.world.home=null,this.backdrop(),this.lastStart=null,this.go("title")}act(e){let t=this.ship;if(this.sound.start(),e==="menu"){this.screen==="flight"?this.loading>=1&&this.go("pause"):this.screen==="pause"||this.screen==="map"?this.go("flight"):this.screen!=="title"&&this.screen!=="lost"&&this.screen!=="won"&&this.go(this.lastStart?"pause":"title");return}if(this.screen!=="flight"||this.loading<1||t.crashed)return;let n=s=>(s?(this.say(s,"warn"),this.sound.bad()):this.sound.click(),!s);switch(e){case"levelUp":case"levelDown":{this.pilotOff(),t.setLevel(t.level[t.mode]+(e==="levelUp"?1:-1)),this.sound.click();break}case"cut":t.throttle=0,this.pilotOff(),t.mode==="main"&&this.input.held("cut")&&this.sound.click();break;case"hover":this.engine(t.mode==="hover"?"main":"hover");break;case"cruise":this.engine(t.light?t.around.inside<1?"hover":"main":this.lastLight);break;case"engine1":case"engine2":case"engine3":case"engine4":case"engine5":case"engine6":this.engine(Jd[+e[6]-1]);break;case"scope":this.useScope(this.view!=="scope");break;case"orbit":this.panel=this.panel==="orbit"?null:"orbit",this.sound.click();break;case"pauseTime":this.frozen=!this.frozen,this.sound.click();break;case"gear":t.gearDown=!t.gearDown,this.sound.click(),this.say(t.gearDown?"Wheels coming down.":"Wheels folding away.");break;case"land":n(this.pilot.landHere())&&this.say("Landing here.");break;case"autopilot":if(this.pilot.on){this.pilotOff();break}if(!this.target){this.say(`Choose a target first: press ${wa("map")}.`,"warn"),this.sound.bad();break}this.flyTo(this.target);break;case"hold":{let s=this.target?rg:rg.filter(r=>r!=="target");t.hold=s[(s.indexOf(t.hold)+1)%s.length],this.say(`Nose: ${ba[t.hold].toLowerCase()}.`),this.sound.click();break}case"view":{let s=["chase","cockpit","nose"];this.useScope(!1),this.view=s[(s.indexOf(this.view)+1)%3],this.head.yaw=this.head.pitch=0,this.zoom=1,this.snap=1,this.sound.click();break}case"map":this.go("map"),this.sound.click();break;case"next":{let s=this.nearby(),r=s.findIndex(a=>a.name===this.target?.name),o=s[(r+1)%s.length];this.setTarget(o),this.view==="scope"&&this.scope.point(o);break}case"warpUp":this.setWarp(this.warp+1);break;case"warpDown":this.setWarp(this.warp-1);break;case"help":this.go("controls");break;default:}this.refresh()}engine(e){let t=this.ship,n=t.mode,s=t.around.inside<1;if(this.pilotOff(),e===n&&!t.keep)return;let r=t.setMode(e);if(r){this.say(r,"warn"),this.sound.bad(),this.refresh();return}this.sound.click(),Bi(e)&&(this.lastLight=e);let o=e==="cruise"?"10":e==="fast"?"100":e==="super"?"1000":"10 million",a=`Raise the level and hold ${wa("faster")}.`;this.say(Bi(e)?`${mr[e]}: up to ${o} times the speed of light. ${a}`:e==="hover"?"Hover: the computer holds you up.":Bi(n)&&this.deep?"Light drive off. You are in open space between the stars.":Bi(n)&&!s?`Light drive off. You are in orbit around ${t.ref?t.body.name:ri()}.`:"Main engines: you fly by momentum now."),this.refresh()}useScope(e,t){if(e===(this.view==="scope")&&!t)return;if(this.snap=2,this.sound.click(),!e){this.view="chase",this.world.gaze=this.world.home=null,this.refresh();return}this.view="scope";let n=t??this.scope.target??this.target;if(n&&!n.body&&!zi(this.ship,n,0)&&(n=null),n)this.scope.point(n);else{let s=this.ship,r=ee.map((o,a)=>({b:o,k:o.radius/this.reach(sn(o.id)),i:a})).filter(o=>o.i&&o.i!==s.ref).sort((o,a)=>a.k-o.k);for(let{b:o}of r){let a=sn(o.id);if(this.scope.point(a),this.scope.far=this.bearing(a,this.scope.toTarget),!this.scope.blocked(s))break}}this.refresh()}enterOrbit(e,t){this.flyTo(t.fixed?Cd(e,t.lat,t.lon):Jm(this.ship,e,t.height,t.tilt))}below(){return Ts(this.ship.toBody(this.ship.pos,new T))}setTime(e){Number.isFinite(e)&&(this.pilotOff(),this.ship.setTime(ie(e,ig,sg)),this.warp=0,this.snap=3,this.orbitCam.frame.copy(this.ship.quat),this.sound.click(),this.refresh())}get rate(){return this.frozen?0:this.warp<0?-Zn[-this.warp-1]:Zn[this.warp]}pilotOff(){this.pilot.on&&(this.pilot.stop(),this.ship.throttle=0,this.say("Autopilot off. You have control."))}setTarget(e){this.target=e,e&&(this.say(`Target: ${e.name}.`),this.sound.click()),this.refresh()}flyTo(e){let t=this.settings.autoOrbit;this.pilot.keepOrbit=t!=="off",this.target=e,this.warp=0,this.frozen=!1;let[n,s]=this.ship.ref===e.body?this.below():[0,0],r=this.pilot.goTo(t==="fixed"&&e.kind==="body"&&e.body?Cd(e.body,n,s):e);r?(this.say(r,"warn"),this.sound.bad()):(this.say(`Autopilot: flying to ${e.name}.`),this.sound.good()),this.refresh()}nearby(){let e=n=>n.map(s=>({t:s,d:this.reach(s)})).sort((s,r)=>s.d-r.d).slice(0,12).map(s=>s.t);if(this.deep)return e(et.map((n,s)=>cs(s)).filter(n=>!zi(this.ship,n,0)||this.ship.pos.length()>1e3*149597870700));let t=ee.map(n=>sn(n.id));return this.ship.ref===Sn&&t.push({kind:"station",body:Sn,name:"Meridian Station"}),e(t.filter(n=>n.body!==this.ship.ref||n.kind==="station"))}get deep(){return!this.ship.ref&&(this.ship.sky.home!==0||this.ship.pos.length()>1e3*149597870700)}reach(e){return e.kind==="station"?this.toStation(kn).length():Jr.locate(this.ship,e,kn)}bearing(e,t){e.kind==="station"?this.toStation(t):Jr.locate(this.ship,e,t);let n=t.length();return t.divideScalar(n||1),n}toStation(e){return oo(this.ship.t,e,new T),e.add(this.ship.sky.pos[Sn]).sub(this.ship.sky.pos[this.ship.ref]).sub(this.ship.pos)}closing(){return this.ship.mate?kn.copy(this.ship.vel).sub(this.ship.mate.vel).length():1e9}dockGap(){return this.ship.mate?kn.set(Lh.x,Lh.y,Lh.z).applyQuaternion(this.built.quat).add(this.ship.mate.pos).sub(this.ship.pos).length():1e9}topWarp(e){let t=this.ship;if(t.landed||t.keep&&!this.pilot.on)return Zn.length-1;if(t.light)return 3;if(!t.quiet(e))return t.around.agl<2e3||this.pilot.on?1:2;let n=t.pos.length(),s=Math.sqrt(n**3/t.body.gm),r=t.around.climb<0?t.around.agl/-t.around.climb:1e12,o=0;for(;o<Zn.length-1&&Zn[o+1]<Math.min(s*3,r/2);)o++;return o}setWarp(e){let t=this.ship,n=this.topWarp(this.commands()),s=t.landed||t.keep&&!this.pilot.on,r=ie(e,-Zn.length,Zn.length-1);if(this.frozen=!1,r<0&&!s){this.say("Time runs backwards only while you are landed or in an auto orbit.","warn"),this.warp=Math.max(this.warp,0),this.refresh();return}r>n&&r>this.warp?(this.say(n===0?"Time can only run faster while you coast.":`Time can run up to ${Zn[n]} times faster here.`,"warn"),this.warp=Math.min(this.warp,n)):(this.warp=r,this.sound.click()),this.refresh()}commands(){let e=this.input,t=this.settings.invertPitch?-1:1,n=e.pad(),s=e.touch;return{pitch:ie((e.axis("noseDown","noseUp")+s.pitch+(n?n.y:0))*t,-1,1),yaw:ie(e.axis("yawLeft","yawRight")+e.axis("turnLeft","turnRight")+s.yaw+(n?n.x:0),-1,1),roll:ie(e.axis("rollLeft","rollRight")+(n?(n.rb?1:0)-(n.lb?1:0):0),-1,1),lift:ie(e.axis("down","up")+s.up+(n?-n.ry:0),-1,1),side:ie(e.axis("slideLeft","slideRight")+(n?n.rx:0),-1,1),throttle:ie(e.axis("slower","faster")+s.faster+(n?n.rt-n.lt:0),-1,1),boost:e.held("boost")||s.boost,brake:e.held("cut")}}frame(e){let t=e/1e3,n=t-this.now,s=ie(n,.001,.1);this.now=t,n<.5&&this.pace(n);let r=this.ship,o=this.screen==="flight"&&this.loading>=1,a=this.screen==="title"||!this.lastStart,l=this.commands(),c=this.rate;if((o||a)&&(this.world.storm+=s*(a?1:ie(c,-20,20))),o&&this.frozen)this.elapsed+=s;else if(o){let h=Math.abs(l.pitch)+Math.abs(l.yaw)+Math.abs(l.roll)+Math.abs(l.lift)+Math.abs(l.side)+Math.abs(l.throttle)>.15||l.boost;this.pilot.on&&h&&this.pilotOff(),this.pilot.on?(l={pitch:0,yaw:0,roll:0,lift:0,side:0,throttle:0,boost:!1,brake:!1},this.pilot.update(l),!this.pilot.on&&this.pilot.message&&(this.say(this.pilot.message,"good"),this.sound.good())):l.throttle&&(r.throttle=ie(r.throttle+l.throttle*s*.75,0,1)),this.target?(r.targetDir??=new T,this.bearing(this.target,r.targetDir)):r.targetDir=null;let u=this.topWarp(l);this.warp>u&&(this.warp=u,u<2&&this.say("Time is back to normal.")),this.warp<0&&!r.landed&&!r.keep&&(this.warp=0),(r.t+s*c*2>sg||r.t+s*c*2<ig)&&(this.warp=0,this.say("The planets are only worked out for the years 1900 to 2100.","warn")),r.step(s,this.rate,l),this.orbitCam.frame.premultiply(r.carried),this.findMate(),this.hear(r),this.elapsed+=s,this.follow(s)}else a&&(r.step(s,6,l),this.orbitCam.yaw+=s*.012);this.camera(s,o),this.draw(s,o,l),this.loading<1&&this.prepare(),this.dim=Math.min(1,this.dim+(this.loading>=1?s*1.4:0)),this.pool.pump()}pace(e){this.fps=Qo(this.fps,1/Math.max(e,.001),.05),this.slow=e>1/38?this.slow+1:e<1/55?this.slow-.4:this.slow*.98,this.slow>45&&(this.world.autoScale=Math.max(.4,this.world.autoScale*.86),this.slow=0),this.slow<-260&&(this.world.autoScale=Math.min(1,this.world.autoScale*1.1),this.slow=0)}findMate(){let e=this.ship;if(e.ref!==Sn){e.mate=null;return}oo(e.t,this.matePos,this.mateVel);let t=this.matePos.distanceTo(e.pos),n=t<6e3||this.pilot.on&&this.pilot.goal?.kind==="station"&&t<7e6;e.mate=n?{pos:this.matePos,vel:this.mateVel}:null}warned=0;hear(e){for(let n of e.events)n.type==="touchdown"&&(this.sound.thump(n.value/6),n.value>9&&!e.invincible&&this.say(`Hard landing: ${n.value.toFixed(1)} m/s.`,"warn")),n.type==="scrape"&&this.sound.thump(.6),n.type==="mode"&&n.value===1&&(this.say(`Light drive off: too close to ${e.body.name}. You are in orbit.`,"warn"),this.pilot.stop()),n.type==="enter"&&this.say(n.value?e.ref?`Entering ${e.body.name}. There is no ground: you can fly on to the core.`:`Entering ${ri()}. Your ship cannot burn: you can fly on to the core.`:`You are back outside ${e.ref?e.body.name:ri()}.`,"good"),n.type==="star"&&this.say(`The nearest star is now ${ri()}.`),n.type==="edge"&&(this.pilotOff(),this.say(`This is as far as the ship can go: ${na} light-years from the Sun.`,"warn")),n.type==="adrift"&&this.say("Auto orbit off. You have control."),n.type==="heat"&&this.now-this.warned>1.2&&(this.warned=this.now,this.sound.alarm(),this.say("The hull is burning. Turn the belly towards the flow.","warn")),n.type==="crash"&&(this.blast=1,this.sound.boom(),this.lostAt=this.now+2.6,this.pilot.stop(),this.warp=0);let t=e.around;!this.pilot.on&&!e.landed&&!e.light&&t.climb<-12&&t.agl/-t.climb<7&&t.agl<4e3&&this.now-this.warned>.9&&(this.warned=this.now,this.sound.alarm(),this.say("Ground ahead: pull up.","warn")),e.mode==="hover"&&!e.landed?t.agl<45&&t.climb<0&&t.vSurf<60&&!e.gearDown?e.gearDown=!0:t.agl>90&&t.vSurf>60&&e.gearDown&&(e.gearDown=!1):e.mode!=="hover"&&e.gearDown&&t.agl>600&&(e.gearDown=!1),this.lostAt&&this.now>this.lostAt&&(this.lostAt=0,this.go("lost"))}follow(e){let t=this.mission;if(this.flags.dark=this.sunSeen<1e-4?this.flags.dark+e*Math.max(0,this.rate):this.flags.dark,!(!t||this.ship.crashed||this.step>=t.steps.length)&&t.steps[this.step].done(this)){if(this.step++,this.sound.good(),this.step<t.steps.length){let n=t.steps[this.step].target;n&&(this.target=n),this.refresh();return}tg(t.id),this.warp=0,this.go("won")}}stay(){this.mission=null,this.go("flight")}orbitCam={yaw:.3,pitch:.16,dist:46,frame:new ke,idle:0,shake:0};head={yaw:0,pitch:0};zoom=1;camera(e,t){let n=this.ship,s=this.input.look,r=this.orbitCam,o=this.cam,a=n.around,l=s.x,c=s.y;if(s.x=s.y=0,o.ref=n.ref,this.view==="scope"){let u=this.scope;u.update(n,e,{x:l,y:c,zoom:s.zoom},innerHeight,(f,d)=>this.bearing(f,d),o),this.world.gaze={body:u.body,dir:u.seen,spread:Math.atan(Math.tan(o.fov*Ne/2)*Math.hypot(1,innerWidth/innerHeight)),stars:u.widen<3,filter:u.widen>1||this.sunSeen>.001},this.world.home=o.ref!==n.ref?{body:n.ref,rel:kn.copy(n.pos).negate().clone()}:null,s.zoom=0;return}if(this.view==="chase"){s.zoom&&(r.dist=ie(r.dist*Math.pow(1.14,s.zoom),19,320)),l||c?(r.yaw-=l*.0052,r.pitch=ie(r.pitch+c*.0045,-1.45,1.5),r.idle=0):r.idle+=e,t&&r.idle>5&&!n.landed&&(n.throttle>.02||a.vSurf>15)&&!s.dragging&&(r.yaw=Math.atan2(Math.sin(r.yaw),Math.cos(r.yaw)),r.yaw*=1-Rn(.7,e),r.pitch+=(.16-r.pitch)*Rn(.7,e));let u=kn.set(0,0,-1).applyQuaternion(n.quat),f=Ls.copy(u).addScaledVector(a.up,-u.dot(a.up)),d=Vt(n.body)?Math.max(0,a.alt):a.agl,v=f.lengthSq()>.02&&!n.light?ie(n.landed||n.mode==="hover"?1.2-d/9e4:.75-d/4e4,0,1):0;if(vr.copy(n.quat),v>0){let w=n.mode==="hover"||n.landed?0:.8;vr.slerp(yr(f.normalize().lerp(u,w).normalize(),a.up,KS),v)}r.frame.slerp(vr,this.snap>0?1:Rn(n.light?5:3.6,e));let x=Math.cos(r.pitch),m=Ls.set(Math.sin(r.yaw)*x,Math.sin(r.pitch),Math.cos(r.yaw)*x).multiplyScalar(r.dist).applyQuaternion(r.frame),p=kn.set(0,1,0).applyQuaternion(r.frame),g=new T().copy(n.pos).addScaledVector(p,r.dist*.07);o.pos.copy(g).add(m);let b=this.world.surface(n.ref),S={h:0,size:0};if(b&&a.agl<3e3&&b.groundAt(n.toBody(o.pos,new T),S)>=0){let w=o.pos.length(),_=n.body.radius+S.h+1.6;w<_&&o.pos.multiplyScalar(_/w)}yr(g.sub(o.pos).normalize(),p,o.quat),o.fov=this.settings.fov*(n.light?1+.16*ie(Math.log10(Math.max(1,n.cruiseSpeed/1e6))/3.5,0,1.4):1)}else{this.head.yaw=ie(this.head.yaw-l*.0035/this.zoom,-2,2),this.head.pitch=ie(this.head.pitch-c*.0035/this.zoom,-.9,1.1),s.zoom&&(this.zoom=ie(this.zoom*Math.pow(.86,s.zoom),1,12));let u=this.view==="cockpit"?kn.set(Ah.x,Ah.y,Ah.z):kn.set(0,.4,-14.2);o.pos.copy(n.pos).add(u.applyQuaternion(n.quat)),o.quat.copy(n.quat).multiply(vr.setFromAxisAngle(Ls.set(0,1,0),this.head.yaw)).multiply(vr.setFromAxisAngle(Ls.set(1,0,0),this.head.pitch-(this.view==="cockpit"?.17:0))),o.fov=(this.settings.fov+4)/this.zoom}s.zoom=0;let h=n.crashed||!t?0:ie(n.dynamic/6e4,0,1)*.5+(n.fx.boost?.25:0)+n.fx.main*.1*(n.mode==="main"?1:.3);if(r.shake+=(h-r.shake)*Rn(5,e),r.shake>.005){let u=this.now*40,f=r.shake*(this.view==="chase"?.0016:.003);o.quat.multiply(vr.set(Math.sin(u*1.7)*f,Math.sin(u*2.3+1)*f,Math.sin(u*1.3+2)*f,1).normalize())}}draw(e,t,n){let s=this.world,r=this.ship,o=innerWidth,a=innerHeight,l=r.around,c=new T().copy(r.pos).add(r.sky.pos[r.ref]).sub(r.sky.pos[this.cam.ref]).sub(this.cam.pos),h=this.view==="scope";s.resize(o,a);let u=r.light&&!h?Math.tanh(r.cruiseSpeed/299792458*.8)*(r.mode==="star"?.6:.93):0;s.beta.copy(r.forward).multiplyScalar(u),s.place(r.sky,this.cam);let f=!!r.crashed,d=this.view!=="chase";this.model.inside=this.view==="cockpit"&&!f,this.model.update(c,r.quat,r.gear,this.now,{main:r.fx.main,lift:r.fx.lift,lamps:!0}),(f||this.view==="nose"||h)&&this.model.hide(f||h),s.post.final.u.uBlur.value=h?this.scope.blur:0;let v=ie(s.energyHere*(.2*(l.density>.02?1:.35))*Math.max(.02,s.sunHere.g),.004,.6);this.model.inside&&(k0(this),this.model.cockpit.update(this.model.matrix,{pitch:n.pitch,yaw:n.yaw,roll:n.roll,throttle:r.throttle},v));let x=r.gear>.5&&!f&&s.sunHere.g<.35?1.4*(1-s.sunHere.g/.35):0;s.solid.uLampOn.value=x,x&&(s.solid.uLampPos.value.set(0,-1.6,-9).applyQuaternion(r.quat).add(c),s.solid.uLampDir.value.set(0,-.5,-.86).normalize().applyQuaternion(r.quat)),this.built.update(r.sky,r.t,M=>s.surface(M),M=>s.visuals[M].rel,this.now);let m=s.visuals[r.ref];this.rocks.update(r.body,s.surface(r.ref),m.rel,r.sky.rot[r.ref],l.agl),s.post.final.u.uDim.value=this.dim*this.dim*(3-2*this.dim);let p=ie((r.skin-900)/1300,0,1.3)*(r.heat>2e4?1:0);s.post.final.u.uHeat.value.w=this.view==="cockpit"?p*.8:0,this.sunSeen=1;let g=kn.copy(l.surfaceVel).normalize().applyQuaternion(vr.copy(r.quat).invert()),b=r.groundKnown&&l.agl<40&&r.body.kind==="rock"&&!r.landed,S=r.light?r.vel:r.mate?Ls.copy(r.vel).sub(r.mate.vel):l.surfaceVel,w=s.solid.uGround.value,_=s.solid.uSunLight.value;s.blind=this.loading<1,s.render(r.sky,e,this.now,this.snap>0,c,()=>{this.model.glow.update(this.model.matrix,{time:this.now,dt:t?e:0,main:r.fx.main,lift:r.fx.lift,boost:r.fx.boost,cruise:r.light,pressure:l.pressure,heat:p,flow:g,vel:S,speed:t&&!this.frozen&&!h&&(r.light||r.mate||l.agl<12e3||l.density>1e-4)?S.length():0,drive:r.mode,own:!d&&!f,bright:(.25+.75*ie(s.sunHere.g,0,1))*(r.light?.6:.4),blast:this.blast,at:c,ground:b?{up:l.up,below:new T().copy(c).addScaledVector(l.up,-l.agl),height:l.agl,color:new T(w.r*_.r,w.g*_.g,w.b*_.b).multiplyScalar(.32),vacuum:l.density<.001}:null}),this.model.glow.render(s.renderer,s.post.lit,s.camera)}),this.sunSeen=s.sunSeen(c),this.blast>0&&(this.blast=Math.max(0,this.blast-e/2.2)),this.snap>0&&this.snap--;let y=ie(l.pressure/40,0,1);this.sound.update({main:t?r.fx.main:0,lift:t?r.fx.lift:0,rcs:t?ie(Math.abs(r.fx.rcs.x)+Math.abs(r.fx.rcs.y)+Math.abs(r.fx.rcs.z),0,1):0,wind:t?ie(Math.sqrt(r.dynamic/3e4),0,1):0,drive:t&&r.light?.5+.5*r.throttle:0,pitch:r.light?ie(Math.log10(Math.max(1,r.cruiseSpeed/1e4))/5.5,0,1):0,inside:d,air:y,quiet:f||t&&this.frozen}),N0(this,o,a,t||this.screen==="pause"||this.screen==="map")}get pilotText(){return this.pilot.on?Km[this.pilot.phase]:""}get date(){return jo(this.ship.t)}siteTargets(e){return e}};var ag=(i,e,t)=>i.ship.body.id===oi(e).body&&i.reach(dn(oi(e)))<t,lg=i=>so(i.ship.pos,i.ship.vel,i.ship.body.gm,new T(0,1,0).applyQuaternion(i.ship.sky.rot[i.ship.ref])),cg=(i,e)=>i.ship.body.id===e,Ea={kind:"station",body:ht.earth,name:"Meridian Station"},Hi=[{id:"first",title:"First flight",place:"Taurus-Littrow, Moon",minutes:4,brief:"Learn to fly in the valley where Apollo 17 landed. Take off from the base, cross the valley floor, and set the ship down again.",start:{kind:"site",site:"apollo17",heading:262,sun:22},steps:[{text:"Rise to 40 metres",hint:"Hold the key. The flight computer balances gravity for you.",keys:["up"],done:i=>i.ship.around.agl>40},{text:"Fly forward: reach 40 m/s",hint:"W adds speed up to the limit of your level. Plus and minus change the level.",keys:["faster"],done:i=>!i.ship.landed&&i.ship.around.vSurf>40},{text:"Get 2 km away from the base",hint:"Turn with these keys. Hold Shift to go half as fast again.",keys:["yawLeft","yawRight"],done:i=>i.reach(dn(oi("apollo17")))>2e3},{text:"Stop, then come down on your wheels",hint:"X stops the ship. Hold C to descend: it slows by itself near the ground.",keys:["cut","down"],done:i=>i.ship.landed&&i.reach(dn(oi("apollo17")))>1e3},{text:"Fly back and land on the pad",hint:"Fly by hand, or press P and let the autopilot do it.",keys:["autopilot"],target:dn(oi("apollo17")),done:i=>i.ship.landed&&ag(i,"apollo17",40)}],end:"You can take off, fly and land. Everything else is a longer version of this."},{id:"orbit",title:"Eight minutes to space",place:"Cape Canaveral, Earth",minutes:6,brief:"Leave from the pad where Apollo 11 left. Climb out of the air, then fly sideways fast enough that you keep falling around the Earth.",start:{kind:"site",site:"ksc",heading:90,sun:18},steps:[{text:"Lift off and climb to 300 m",keys:["up"],done:i=>i.ship.around.agl>300},{text:"Switch to the main engines",hint:"H changes between hovering and main engines. Raise the nose first with the down arrow.",keys:["noseUp","hover"],done:i=>i.ship.mode==="main"&&!i.ship.landed},{text:"Raise the nose to 45\xB0 and climb above 100 km",hint:"Give full throttle with W. More levels with plus give more push.",keys:["faster"],done:i=>i.ship.around.alt>1e5},{text:"Level the nose and burn until the low end of your path is above 120 km",hint:"F once keeps the nose level with the horizon, so that the push goes sideways. Your path is shown below your height.",keys:["hold","faster"],done:i=>{let e=lg(i);return!e.escaping&&e.rp-i.ship.body.radius>12e4}},{text:"Cut the engines and let the Earth turn below you",keys:["cut"],done:i=>i.ship.throttle===0&&i.ship.mode==="main"}],end:"You are in orbit. With the engines off you will stay here for years."},{id:"dock",title:"Meet the station",place:"Low Earth orbit",minutes:5,brief:"Meridian Station flies 420 km up at 7.7 km/s. You start behind it. Close the gap slowly and stop beside the docking arm.",start:{kind:"station",away:900},steps:[{text:"Move towards the station: get within 300 m",hint:"Use level 1 and short pushes. In space nothing slows you down.",keys:["faster","\u2212"],target:Ea,done:i=>i.reach(Ea)<300},{text:"Stop next to it: within 120 m and slower than 1 m/s",hint:"X cuts the engines and matches the speed of the station.",keys:["cut"],target:Ea,done:i=>i.reach(Ea)<120&&i.closing()<1},{text:"Drift to the green ring: within 40 m, slower than 0.5 m/s",hint:"Small thrusters move you up, down and sideways.",keys:["up","down","slideLeft","slideRight"],target:Ea,done:i=>i.dockGap()<40&&i.closing()<.5}],end:"Contact. The station crew is waiting on the other side of the hatch."},{id:"entry",title:"Coming home",place:"Above the Atlantic, Earth",minutes:6,brief:"You are falling into the air at 6.6 km/s, which is 24,000 km/h. Keep the black belly forward so that the heat shield takes the fire, then land near Algiers.",start:{kind:"air",site:"algiers",alt:88e3,away:41e5,speed:6600,heading:35,climb:-150,mode:"main",sun:30},steps:[{text:"Raise the nose to about 40\xB0 and hold it there",hint:"Watch the skin temperature. If it climbs too far, show more belly.",keys:["noseUp"],done:i=>i.ship.around.alt<75e3||i.ship.skin>1100},{text:"Slow down below 1 km/s without burning up",hint:"This takes about ten minutes. Run time five times faster with this key.",keys:["warpUp"],done:i=>i.ship.around.vSurf<1e3&&i.ship.around.alt<7e4},{text:"Switch to hovering and land anywhere on dry ground",hint:"Press L to let the autopilot land, or fly to Algiers first.",keys:["hover","land"],target:dn(oi("algiers")),done:i=>i.ship.landed}],end:"Home. The hull is still warm."},{id:"mars",title:"The river that dried",place:"Jezero crater, Mars",minutes:5,brief:"Perseverance drove here to look for old life. Drop from orbit through thin air and land on the pad inside the crater.",start:{kind:"orbit",body:"mars",alt:18e4,lat:14,lon:60,heading:75,sun:24},steps:[{text:"Turn around and brake: bring your low point under 40 km",hint:"Press F until the nose points against your path. Then use the engines.",keys:["hold","faster"],target:dn(oi("jezero")),done:i=>lg(i).rp-i.ship.body.radius<4e4||i.ship.around.alt<6e4},{text:"Come below 25 km and switch to hovering",keys:["hover"],target:dn(oi("jezero")),done:i=>cg(i,"mars")&&i.ship.mode==="hover"&&i.ship.around.alt<25e3},{text:"Land within 2 km of the base",keys:["down","autopilot"],target:dn(oi("jezero")),done:i=>i.ship.landed&&ag(i,"jezero",2e3)}],end:"You are parked on the floor of a lake that dried up three and a half billion years ago."},{id:"rings",title:"Above the rings",place:"Saturn",minutes:5,brief:"Light from the Sun needs more than an hour to reach Saturn. Your super light drive needs a minute and a half. Cross the space between the planets and look down on the rings.",start:{kind:"orbit",body:"earth",alt:9e5,lat:-20,lon:10,heading:60,sun:40},steps:[{text:"Choose Saturn as your target",hint:"Open the map and pick Saturn, or press T until it is chosen.",keys:["map","next"],done:i=>i.target?.body===ht.saturn},{text:"Turn towards it and start the light drive",hint:"P does everything for you. By hand: F until the nose holds the target, then J.",keys:["autopilot","cruise"],target:sn("saturn"),done:i=>i.ship.light},{text:"Go faster than light",hint:"Raise the level with plus and hold W. The drive slows down by itself near worlds.",target:sn("saturn"),done:i=>i.ship.cruiseSpeed>299792458},{text:"Arrive at Saturn",hint:"Ten times the speed of light still takes eight minutes. The super light drive is a hundred times faster.",keys:["engine5"],target:sn("saturn"),done:i=>cg(i,"saturn")&&i.ship.mode==="main"&&i.ship.around.alt<4*ee[ht.saturn].radius}],end:"Billions of pieces of ice, from dust to houses, in a sheet about ten metres thick."},{id:"eclipse",title:"Two minutes of night",place:"Northern Spain, 12 August 2026",minutes:4,brief:"The shadow of the Moon crosses Spain just before sunset. Climb to clear air, turn to the Sun, and wait for the light to go out.",start:{kind:"air",site:"eclipse",alt:9500,away:0,speed:0,heading:284,mode:"hover",time:"2026-08-12T18:27:15Z"},steps:[{text:"Find the Sun, low in the west",hint:"Sit in the nose with this key, twice. Scroll to look closer and drag to look around.",keys:["view"],done:i=>i.elapsed>20},{text:"Wait for the last bead of sunlight to disappear",hint:"Less than a minute now. The shadow comes from behind the Sun at 3 km/s.",done:i=>i.sunSeen<1e-4},{text:"Look: the corona, and planets in the daytime sky",done:i=>i.flags.dark>25}],end:"The next total eclipse over Spain is less than a year away, on 2 August 2027."}];var vg,ci,hg,Zd=Object.is,Vh=0,yg=[],Gh=[],gn=mt,ug=gn.__r,dg=gn.diffed,fg=gn.__c,pg=gn.unmount;function jd(i){var e=vg++;gn.__h&&gn.__h(ci,e,Vh||i),Vh=0;var t=ci.__H||(ci.__H={__:[],__h:[]});return t.__[e]||(t.__[e]={})}function en(i){return Vh=1,ZS(bg,i)}function ZS(i,e,t){var n,s=jd(2);return s.t=i,s.__c||(s.__=[t?t(e):bg(void 0,e),function(r){var o=(s.__N||s.__)[0],a=s.t(o,r);Zd(o,a)||(s.__N=[a,s.__[1]],s.__c.setState({}))}],s.__c=ci,ci.__f||(ci.__f=!0,ci.shouldComponentUpdate=(n=ci.shouldComponentUpdate,function(r,o,a){var l=this.__H;if(!l)return!0;var c=!1,h=this.props!=r;if(l.__.some(function(f){f.__N&&(c=!0,Zd(f.__[0],f.__N[0])||(h=!0))}),n){var u=n.call(this,r,o,a);return c?u||h:u}return!c||h}))),s.__}function Ds(i,e){var t=jd(3);!gn.__s&&_g(t.__H,e)&&(t.__P=!0,t.__=i,t.u=e,ci.__H.__h.push(t))}function hi(i){return Vh=5,ef(function(){return{current:i}},[])}function ef(i,e){var t=jd(7);return _g(t.__H,e)&&(t.__=i(),t.__H=e),t.__}function xg(i){for(var e,t=[],n=function(){try{Ra(e)}catch(s){i?gn.__e(s,{__:(e=e.__P)&&e.__v}):(e.__c=function(){throw s},t.push(e))}};e=Gh.shift();)n();Gh=t}function QS(){var i;do for(xg(1);i=yg.shift();){var e=i.__H;if(i.__P&&e)try{e.__h.some(Ra),e.__h.some(Qd),e.__h=[]}catch(t){e.__h=[],gn.__e(t,i.__v)}}while(Gh.length)}gn.__k=xg,gn.__r=function(i){ug&&ug(i);var e=i.__c,t=e.__H;t&&(ci==e?e.__h=[]:(t.__h.some(Ra),t.__h.some(Qd)),t.__h=[],t.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0})),ci=e,vg=0},gn.diffed=function(i){dg&&dg(i);var e=i.__c;e&&e.__H&&(e.__H.__h.length&&gg(yg.push(e)),e.__H.__.some(function(t){t.u&&(t.__H=t.u)})),ci=null},gn.__c=function(i,e){e.some(function(t){try{t.__h.some(Ra),t.__h=t.__h.filter(function(n){return!n.__||Qd(n)})}catch(n){t.__h=[function(){throw n}]}}),fg&&fg(i,e)},gn.unmount=function(i){pg&&pg(i);var e,t,n=i.__c;n&&n.__H&&(n.__H.__.some(function(s){try{if(s.__P&&s.__c){if(t===void 0){for(t=i.__;t&&(!t.__c||!t.__c.__P);)t=t.__;t=t&&t.__c}s.__P=t,gg(Gh.push(s))}else Ra(s)}catch(r){e=r}}),n.__H=void 0,e&&gn.__e(e,n.__v))};var mg=typeof requestAnimationFrame=="function";function jS(i){var e=function(){clearTimeout(t),mg&&cancelAnimationFrame(n),setTimeout(i)},t=setTimeout(e,35),n=mg&&requestAnimationFrame(e)}function gg(i){i!=1&&hg==gn.requestAnimationFrame||((hg=gn.requestAnimationFrame)||jS)(QS)}function Ra(i){var e=i.__c;typeof e=="function"&&(i.__c=void 0,e())}function Qd(i){i.__c=i.__()}function _g(i,e){return!i||i.length!=e.length||e.some(function(t,n){return!Zd(t,i[n])})}function bg(i,e){return typeof e=="function"?e(i):e}var eM=Symbol.for("pv"),tM=0;function A(i,e,t,n,s,r){e||(e={});var o,a,l=e;if("ref"in l&&typeof i!="function")for(a in l={},e)a=="ref"?o=e[a]:l[a]=e[a];var c={type:i,props:l,key:t,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:eM,__v:--tM,__i:-1,__u:0};return(s||r)&&(c.__source=s,c.__self=r),mt.vnode&&mt.vnode(c),c}var Wi=i=>i.currentTarget.blur(),nM=i=>{let e=i.warp<0?-Zn[-i.warp-1]:Zn[i.warp];return`${e<0?"\u2212":""}${Math.abs(e).toLocaleString("en")}\xD7`};function tf({g:i}){return A("div",{class:`clock${i.frozen||i.warp?" changed":""}`,children:[A("div",{children:[A("button",{onClick:()=>i.act("warpDown"),title:"Slower, then backwards","aria-label":"Slower time",children:"\u2212"}),A("button",{class:"hold",onClick:()=>i.act("pauseTime"),"aria-label":i.frozen?"Start time":"Stop time",title:i.frozen?"Start time":"Stop time",children:i.frozen?A("svg",{viewBox:"0 0 12 12",children:A("path",{d:"M2 1 11 6 2 11Z"})}):A("svg",{viewBox:"0 0 12 12",children:A("path",{d:"M2 1h3v10H2zM7 1h3v10H7z"})})}),A("b",{children:i.frozen?"Stopped":nM(i)}),A("button",{onClick:()=>i.act("warpUp"),title:"Faster","aria-label":"Faster time",children:"+"})]}),A("button",{class:"date",onClick:()=>{i.panel=i.panel==="time"?null:"time",i.refresh()},title:"Choose a date",children:Rm(i.ship.t)})]})}var iM=[["1 hour",3600],["1 day",86400],["30 days",86400*30],["1 year",86400*365.25]];function nf({g:i}){let e=i.ship,t=e.landed||!!e.keep,n=jo(e.t).toISOString().slice(0,16),s=(t?[-1e4,-100]:[]).concat([1,10,100,1e3,1e4,1e5,1e6]);return A("aside",{class:"panel time",children:[A("header",{children:[A("h2",{children:"Time"}),A(Sg,{g:i})]}),A("label",{class:"line",children:["Date and time, UTC",A("input",{type:"datetime-local",min:"1900-01-01T00:00",max:"2099-12-31T23:59",value:n,onChange:r=>{let o=new Date(r.currentTarget.value+"Z");Number.isNaN(o.getTime())||i.setTime(rs(o)),Wi(r)}})]}),A("div",{class:"jumps",children:iM.map(([r,o])=>A("span",{children:[A("button",{class:"small",onClick:()=>i.setTime(e.t-o),"aria-label":`Back ${r}`,children:"\u2212"}),r,A("button",{class:"small",onClick:()=>i.setTime(e.t+o),"aria-label":`Forward ${r}`,children:"+"})]}))}),A("h3",{children:"Speed of time"}),A("div",{class:"chips",children:s.map(r=>{let o=r<0?-Zn.indexOf(-r)-1:Zn.indexOf(r);return A("button",{class:`small${!i.frozen&&i.warp===o?" on":""}`,onClick:()=>i.setWarp(o),children:[r<0?"\u2212":"",Math.abs(r).toLocaleString("en"),"\xD7"]})})}),A("p",{class:"hint",children:t?"Time can run at any speed here, backwards too.":"Land or start an auto orbit to use every speed, backwards too."}),A("button",{onClick:()=>i.setTime(rs(new Date)),children:"Back to now"})]})}var Sg=({g:i})=>A("button",{class:"small",onClick:()=>{i.panel=null,i.refresh()},children:"Close"});function Mg({g:i}){let e=i.ship,t=i.target?.kind==="body"&&!i.target.body&&!zi(i.ship,i.target,0)?null:i.target,[n,s]=en(!1),r=n&&t?t.body:e.ref,o=ee[r],a=i.settings,l=(o.kind==="star"?o.radius*.06:o.kind==="gas"?o.air.top:e.cruiseFloor(o))*1.15,c=Math.min(r?yi[r]*.5:3e11,o.radius*60),h=Math.log(c/l),[u,f]=en(a.autoOrbit==="fixed"),[d,v]=en(()=>ie(Math.log(Math.max(e.around.alt,l)/l)/h,0,1)),[x,m]=en("here"),p=l*Math.exp(h*d),g=o.radius+p,b=sa(r),[S,w]=r===e.ref?i.below():[0,0],_=()=>{i.enterOrbit(r,u?{fixed:!0,lat:S,lon:w}:{fixed:!1,height:p,tilt:x}),i.panel=null,i.refresh()};return A("aside",{class:"panel orbit",children:[A("header",{children:[A("h2",{children:"Auto orbit"}),A(Sg,{g:i})]}),t&&t.body!==e.ref&&A("div",{class:"chips",children:[A("button",{class:`small${n?"":" on"}`,onClick:()=>s(!1),children:e.body.name}),A("button",{class:`small${n?" on":""}`,onClick:()=>s(!0),children:ee[t.body].name})]}),A("fieldset",{class:"kind",children:[A("label",{children:[A("input",{type:"radio",name:"kind",checked:!u,onChange:y=>{f(!1),Wi(y)}}),A("span",{children:["Moving",A("small",{children:["Circles ",o.name,", like the space station"]})]})]}),A("label",{children:[A("input",{type:"radio",name:"kind",checked:u,onChange:y=>{f(!0),Wi(y)}}),A("span",{children:["Fixed",A("small",{children:"Stays above one place, like a geostationary satellite"})]})]})]}),u?A("dl",{children:[A("dt",{children:"Height"}),A("dd",{children:Ft(b.radius-o.radius)}),A("dt",{children:"One turn"}),A("dd",{children:pr(86400*360/Math.abs(o.spin[3]))})]}):A(Dt,{children:[A("label",{class:"line",children:["Height: ",Ft(p),A("input",{type:"range",min:"0",max:"1",step:"0.002",value:d,onInput:y=>v(+y.currentTarget.value),onChange:Wi})]}),A("dl",{children:[A("dt",{children:"One turn"}),A("dd",{children:pr(2*Math.PI*Math.sqrt(g**3/o.gm))}),A("dt",{children:"Speed"}),A("dd",{children:[(Math.sqrt(o.gm/g)/1e3).toFixed(2)," km/s"]})]}),A("label",{class:"line",children:["Direction",A("select",{value:x,onChange:y=>{m(y.currentTarget.value),Wi(y)},children:[A("option",{value:"here",children:"The way I am heading"}),A("option",{value:"equator",children:"Around the equator"}),A("option",{value:"poles",children:"Over both poles"})]})]})]}),u&&A("p",{class:"hint",children:b.natural?`Over the equator, at the only height where one turn takes exactly as long as ${o.name} needs to spin once.`:`${o.name} turns too slowly for a natural fixed orbit, so the ship's engines hold it in place.`}),A("button",{class:"main",onClick:_,children:e.keep&&r===e.ref?"Change orbit":"Enter orbit"}),A("label",{class:"line",children:["When the autopilot arrives at a world",A("select",{value:a.autoOrbit,onChange:y=>{a.autoOrbit=y.currentTarget.value,i.applySettings(),Wi(y)},children:[A("option",{value:"moving",children:"Start a moving orbit"}),A("option",{value:"fixed",children:"Start a fixed orbit"}),A("option",{value:"off",children:"Do nothing"})]})]})]})}var sM=i=>i<10?i.toFixed(1):Math.round(i).toLocaleString("en"),rM=i=>{let e=i/299792458;return e<1.5?e<.9?"less than a second":"1 second":e<90?`${Math.round(e)} seconds`:e<5400?`${Math.round(e/60)} minutes`:`${(e/3600).toFixed(1)} hours`};function wg({g:i}){let e=i.scope,t=e.target,n=ee[t.body],s=e.far-(t.kind==="body"?n.radius:0),r=e.blocked(i.ship),o=e.field*57.29578,a=u=>{let[f,d]=u.split(":"),v=f==="body"?sn(d):f==="site"?dn(Wn.find(x=>x.id===d)):{kind:"station",body:Sn,name:"Meridian Station"};i.useScope(!0,v)},l=t.kind==="body"?`body:${n.id}`:t.kind==="site"?`site:${t.site.id}`:"station:0",c=Wn.filter(u=>u.id!=="eclipse"),h=({k:u,children:f})=>A("label",{class:"tick",children:[A("input",{type:"checkbox",checked:e[u],onChange:d=>{e[u]=d.currentTarget.checked,u==="tracking"&&e.tracking&&e.point(t),Wi(d),i.refresh()}}),f]});return A(Dt,{children:[A("div",{class:"eyepiece"}),A("aside",{class:"panel scope",children:[A("header",{children:[A("h2",{children:"Telescope"}),A("button",{class:"small",onClick:()=>i.useScope(!1),children:["Close ",A(qi,{a:"scope"})]})]}),A("label",{class:"line",children:["Look at",A("select",{value:l,onChange:u=>{a(u.currentTarget.value),Wi(u)},children:[A("optgroup",{label:"Worlds",children:ee.filter(u=>u.id!=="sun"||!i.ship.sky.home).map(u=>A("option",{value:`body:${u.id}`,children:[u.parent&&u.parent!=="sun"?"  ":"",u.name]}))}),A("optgroup",{label:"Places",children:[A("option",{value:"station:0",children:"Meridian Station"}),c.map(u=>A("option",{value:`site:${u.id}`,children:[u.name,", ",ee.find(f=>f.id===u.body).name]})),t.kind==="site"&&!c.includes(t.site)&&A("option",{value:`site:${t.site.id}`,children:t.name})]})]})]}),A("div",{class:"ticks",children:[A(h,{k:"tracking",children:"Auto tracking"}),A(h,{k:"autoFocus",children:"Auto focus"}),A(h,{k:"autoPower",children:"Auto zoom"})]}),A("label",{class:"line",children:["Magnified ",sM(e.power)," times",A("input",{type:"range",min:"0",max:"1",step:"0.001",value:Math.log(e.want)/Math.log(Aa),onInput:u=>{e.want=Math.exp(+u.currentTarget.value*Math.log(Aa)),e.autoPower=!1},onChange:Wi})]}),A("label",{class:"line",children:["Focus: ",e.focused?"sharp":e.autoFocus?"searching":"blurred",A("input",{type:"range",min:"0",max:"1",step:"0.002",disabled:e.autoFocus,value:e.focus,onInput:u=>{e.focus=+u.currentTarget.value},onChange:Wi})]}),A("dl",{children:[A("dt",{children:"Distance"}),A("dd",{children:Ft(Math.max(0,s))}),A("dt",{children:"Light takes"}),A("dd",{children:rM(s)}),A("dt",{children:"View is"}),A("dd",{children:o>1?`${o.toFixed(1)}\xB0 wide`:o*60>1?`${(o*60).toFixed(1)}\u2032 wide`:`${(o*3600).toFixed(o*3600<.1?4:1)}\u2033 wide`})]}),r&&A("p",{class:"hint warn",children:[r," is in the way from here.",e.widen>1?" This is the view from beside it.":""]}),A("button",{onClick:()=>{i.useScope(!1),i.flyTo(t)},children:"Fly there"})]}),A("p",{class:"scopehelp",children:["Scroll to zoom, drag to look around, ",A(qi,{a:"next"})," for the next target"]})]})}function Pa(i,e=0){let[,t]=en(0);Ds(()=>{let n=()=>t(o=>o+1),s=i.subscribe(n),r=e?setInterval(n,1e3/e):0;return()=>{s(),clearInterval(r)}},[i,e])}var qi=({a:i})=>A("kbd",{children:i.length===1||i==="Esc"?i:wa(i)}),oM=i=>i<1e6?`${Math.round(i-273).toLocaleString("en")} \xB0C`:`${(i/1e6).toFixed(1)} million \xB0C`,aM=i=>i<1e3?`${i<10?i.toFixed(1):Math.round(i)} bar`:i<1e6?`${Math.round(i).toLocaleString("en")} bar`:i<1e9?`${(i/1e6).toFixed(1)} million bar`:`${(i/1e9).toFixed(0)} billion bar`,lM=(i,e)=>i==="main"?`${e} m/s\xB2`:fr(e),Tg=new T;function Ag({g:i}){Pa(i,10);let e=i.ship,t=e.around,n=i.mission,s=i.target;if(i.loading<1)return A("div",{class:"loading",children:[A("p",{children:i.mission?i.mission.title:"Preparing your flight"}),A("div",{class:"bar",children:A("i",{style:{width:`${i.loading*100}%`}})}),A("small",{children:i.mission?i.mission.place:"Building the ground from survey data"})]});if(e.crashed||!i.hudOn)return null;let r=e.mode==="main"&&t.alt>(e.body.air?e.body.air.top:3e4),o=e.light,a=o?e.cruiseSpeed:e.mate?i.closing():r?e.vel.length():t.vSurf,l=o?a>299792458?"faster than light":mr[e.mode].toLowerCase():e.mate?"relative to the station":r?`around ${e.body.name}`:Vt(e.body)?t.depth?"through the gas":e.body.kind==="star"?"over the surface":"over the clouds":"over the ground",c=t.depth,h=i.view==="scope",u=r&&!c&&e.body.kind!=="star"?so(e.pos,e.vel,e.body.gm,Tg.set(0,1,0).applyQuaternion(e.sky.rot[e.ref])):null,f=e.groundKnown&&t.agl<2e4?Math.max(0,t.agl-3.03):t.alt,d=i.messages.filter(M=>i.now-M.at<5.5),[v,x]=Ts(e.toBody(e.pos,Tg)),m=Si[e.mode].length,p=e.level[e.mode],g=ie(e.throttle,0,1),b=n?.steps[i.step],S=s?i.reach(s)-(s.kind==="body"?ls(s):0):0,w=s&&a>1?S/a:1/0;if(h)return A("div",{class:"hud scoped",children:[A(wg,{g:i}),A(tf,{g:i}),i.panel==="time"&&A(nf,{g:i}),A("div",{class:"says","aria-live":"polite",children:d.map(M=>A("p",{class:M.kind,children:M.text},M.at+M.text))})]});let _=i.view==="cockpit",y=Math.asin(ie(e.forward.dot(t.up),-1,1))/Ne;return A("div",{class:`hud${_?" inside":""}`,children:[A("section",{class:`where${c?" deep":""}`,children:n&&b?A(Dt,{children:[A("h2",{children:n.title}),A("p",{class:"goal",children:b.text}),b.hint&&A("p",{class:"hint",children:b.hint}),b.keys&&A("p",{class:"keys",children:b.keys.map(M=>A(qi,{a:M}))}),A("div",{class:"steps",children:n.steps.map((M,L)=>A("i",{class:L<i.step?"done":L===i.step?"now":""}))})]}):A(Dt,{children:[A("h2",{children:e.body.name}),A("p",{class:"hint",children:c?"":e.body.kind!=="star"&&(e.keep?.fixed||t.alt<e.body.radius*3)?Ph(v,x):"Open space"}),c&&A(Dt,{children:[A("p",{class:"goal",children:c.layer}),A("p",{class:"hint",children:[oM(c.kelvin)," outside, ",aM(c.bar)]}),A("p",{class:"hint",children:[Ft(t.inside*e.body.radius)," to the centre"]})]})]})}),s&&!(e.keep&&s.kind==="orbit")&&A("section",{class:"target",children:[A("h2",{children:s.name}),A("p",{children:[Ft(Math.max(0,S)),Number.isFinite(w)&&w<3e7&&!e.landed?A("span",{children:[" \xB7 ",pr(w)]}):null]}),A("button",{class:"small",onClick:()=>i.act("autopilot"),children:[i.pilot.on?"Take control":"Fly there"," ",A(qi,{a:"autopilot"})]})]}),A("div",{class:"says","aria-live":"polite",children:d.map(M=>A("p",{class:M.kind,children:M.text},M.at+M.text))}),!_&&A("section",{class:"speed",children:[A("b",{children:fr(a)}),A("small",{children:l}),A("div",{class:"gauge",title:"Throttle",children:A("i",{class:e.fx.boost?"boost":"",style:{width:`${(e.fx.boost?1:g)*100}%`}})}),A("small",{children:[e.fx.boost?"Boost 150%":`Throttle ${Math.round(g*100)}%`,!o&&!e.landed&&t.alt<4e5&&e.body.kind!=="star"?`, nose ${Math.abs(Math.round(y))}\xB0 ${y<-.5?"down":"up"}`:""]})]}),!_&&A("section",{class:"height",children:[A("b",{children:Ft(c?-f:f)}),A("small",{children:e.landed?"on the ground":e.groundKnown&&t.agl<2e4?"above the ground":c?e.body.kind==="gas"?"below the clouds":"below the surface":e.body.kind==="star"&&t.alt>e.body.radius?`from ${ri()}`:"above "+(e.body.kind==="star"?ri():e.body.name)}),!o&&!e.landed&&A("small",{class:t.climb<-25&&t.agl<2500?"bad":"",children:[t.climb>=0?"Climbing":"Falling"," ",fr(Math.abs(t.climb))]}),u&&A("small",{children:u.escaping?"Leaving for good":`Path: ${u.rp<e.body.radius?"meets the ground":Ft(u.rp-e.body.radius)} to ${Ft(u.ra-e.body.radius)}`}),!c&&(e.skin>700||e.heat>5e4)&&A("small",{class:e.skin>1700?"bad":"warn",children:["Hull ",Math.round(e.skin-273)," \xB0C"]}),e.gForce>3&&A("small",{class:e.gForce>7?"bad":"warn",children:[e.gForce.toFixed(1)," g"]}),e.hullHealth<99.5&&A("small",{class:e.hullHealth<40?"bad":"warn",children:["Hull ",Math.round(e.hullHealth),"%"]})]}),A("section",{class:"modes",children:[A("div",{class:"level",children:[A("button",{onClick:()=>i.act("levelDown"),"aria-label":"Lower level",children:"\u2212"}),A("span",{children:["Level ",A("b",{children:p})," of ",m,A("small",{children:["up to ",lM(e.mode,Si[e.mode][p-1])]})]}),A("button",{onClick:()=>i.act("levelUp"),"aria-label":"Higher level",children:"+"})]}),A("div",{class:"pick",children:Jd.map((M,L)=>A("button",{class:e.mode===M?"on":"",title:mr[M],onClick:()=>i.engine(M),children:[og[M],A(qi,{a:String(L+1)})]}))}),A("p",{children:[e.keep?`Auto orbit, ${e.keep.fixed?"fixed above one place":"moving"}`:"",i.pilot.on?`Autopilot: ${i.pilotText.toLowerCase()}`:e.hold!=="steady"&&e.mode==="main"?`Nose ${ba[e.hold].toLowerCase()}`:"",o&&e.limitedBy?e.limitedBy===rr?`at ${rr}`:`slowed down near ${e.limitedBy}`:"",e.gearDown?"wheels down":""].filter(Boolean).join(" \xB7 ")})]}),A(tf,{g:i}),i.panel==="time"&&A(nf,{g:i}),i.panel==="orbit"&&A(Mg,{g:i}),A("nav",{class:"corner",children:[A(Ca,{onClick:()=>i.act("map"),k:"map",children:"Map"}),A(Ca,{onClick:()=>i.act("scope"),k:"scope",children:"Telescope"}),A(Ca,{onClick:()=>i.act("orbit"),k:"orbit",children:"Orbit"}),A(Ca,{onClick:()=>i.act("view"),k:"view",children:"View"}),A(Ca,{onClick:()=>i.act("menu"),k:"Esc",children:"Menu"})]}),A(cM,{g:i})]})}var Ca=({onClick:i,k:e,children:t})=>A("button",{class:"small",onClick:i,children:[t," ",A(qi,{a:e})]});function cM({g:i}){if(!matchMedia("(pointer: coarse)").matches)return null;let e=i.input.touch,t=(s,r)=>({onPointerDown:o=>{o.currentTarget.setPointerCapture(o.pointerId),i.sound.start(),s()},onPointerUp:r,onPointerCancel:r}),n=s=>{let r=s.currentTarget.getBoundingClientRect();e.yaw=ie((s.clientX-r.left)/r.width*2-1,-1,1),e.pitch=ie((s.clientY-r.top)/r.height*2-1,-1,1)};return A("div",{class:"touch",children:[A("div",{class:"stick",onPointerDown:s=>{s.currentTarget.setPointerCapture(s.pointerId),n(s)},onPointerMove:s=>{(s.pressure>0||s.buttons)&&n(s)},onPointerUp:()=>{e.yaw=e.pitch=0},onPointerCancel:()=>{e.yaw=e.pitch=0},children:A("i",{})}),A("div",{class:"pads",children:[A("button",{...t(()=>{e.up=1},()=>{e.up=0}),children:"Up"}),A("button",{...t(()=>{e.faster=1},()=>{e.faster=0}),children:"Faster"}),A("button",{...t(()=>{e.up=-1},()=>{e.up=0}),children:"Down"}),A("button",{...t(()=>{e.faster=-1},()=>{e.faster=0}),children:"Slower"}),A("button",{onClick:()=>i.act("cut"),children:"Stop"}),A("button",{onClick:()=>i.act("land"),children:"Land"})]})]})}var hM=new T(1,0,0),uM=new T(0,1,0),Ia=new T,dM=new ke,Eg=new ke,fM=i=>`#${i.toString(16).padStart(6,"0")}`,pM=et.map((i,e)=>({k:e,rank:e?i.V+5*Math.log10(i.at.length())-(i.at.length()<13?5:0):-99})).sort((i,e)=>i.rank-e.rank).map(i=>i.k);function Rg({g:i,star:e,onStar:t}){let n=hi(null),s=hi({yaw:.5,pitch:.45,zoom:1,moved:0}),r=hi([]);return Ds(()=>{let o=0,a=()=>{o=requestAnimationFrame(a);let l=n.current;if(!l)return;let c=Math.min(devicePixelRatio||1,2),h=l.clientWidth,u=l.clientHeight,f=s.current;(l.width!==Math.round(h*c)||l.height!==Math.round(u*c))&&(l.width=Math.round(h*c),l.height=Math.round(u*c));let d=l.getContext("2d"),v=Math.min(h,u)/2/31*f.zoom;d.setTransform(c,0,0,c,0,0),d.clearRect(0,0,h,u),Eg.setFromAxisAngle(uM,f.yaw).premultiply(dM.setFromAxisAngle(hM,f.pitch));let x=_=>{Ia.copy(_).applyQuaternion(Eg);let y=1/(1-Ia.z/140);return{x:h/2+Ia.x*v*y,y:u/2-Ia.y*v*y,z:Ia.z}},m=new T;d.lineWidth=1,d.textAlign="left",d.textBaseline="middle";for(let _ of[10,20,30]){d.strokeStyle="rgba(236,234,228,.13)",d.beginPath();for(let M=0;M<=72;M++){let L=M*Math.PI/36,C=x(m.set(Math.cos(L)*_,0,Math.sin(L)*_));M?d.lineTo(C.x,C.y):d.moveTo(C.x,C.y)}d.stroke();let y=x(m.set(_,0,0));d.fillStyle="rgba(236,234,228,.4)",d.font="11px B612, sans-serif",d.fillText(`${_} light-years`,y.x+4,y.y-7)}let p=et.map((_,y)=>({s:_,i:y,p:x(_.at)}));r.current=p.map(_=>_.p);for(let{s:_,i:y,p:M}of[...p].sort((L,C)=>L.p.z-C.p.z)){let L=.55+.45*ie((M.z+30)/60,0,1),C=ie(3.4+Math.log10(_.L)*.85,1.5,6)*(.8+.4*L)*Math.sqrt(Math.min(f.zoom,3));if(d.globalAlpha=L,d.fillStyle=fM(nr(y)),d.beginPath(),d.arc(M.x,M.y,C,0,7),d.fill(),d.globalAlpha=1,y===e){let D=x(m.set(_.at.x,0,_.at.z));d.strokeStyle="rgba(255,122,60,.6)",d.beginPath(),d.moveTo(M.x,M.y),d.lineTo(D.x,D.y),d.stroke(),d.strokeStyle="#ff7a3c",d.lineWidth=2,d.beginPath(),d.arc(M.x,M.y,C+5,0,7),d.stroke(),d.lineWidth=1}}let g=[],b=(_,y,M,L,C)=>{let D=[y+7,M-8,d.measureText(_).width+4,16];!C&&g.some(F=>D[0]<F[0]+F[2]&&D[0]+D[2]>F[0]&&D[1]<F[1]+F[3]&&D[1]+D[3]>F[1])||(g.push(D),d.fillStyle=L,d.fillText(_,y+9,M))},S=x(i.ship.place(m));d.fillStyle="#9dffc4",d.beginPath(),d.moveTo(S.x,S.y-9),d.lineTo(S.x+6,S.y+5),d.lineTo(S.x,S.y+2),d.lineTo(S.x-6,S.y+5),d.fill(),d.font="700 12px B612, sans-serif",b("You",S.x,S.y-14,"#9dffc4",!0),d.font="12px B612, sans-serif",e!==null&&b(et[e].name,p[e].p.x,p[e].p.y,"#ff9a68",!0);let w=0;for(let _ of pM){let y=p[_].p;if(w>=24*f.zoom**2)break;_!==e&&y.x>0&&y.x<h&&y.y>0&&y.y<u&&(b(et[_].name,y.x,y.y,"rgba(236,234,228,.72)",!1),w++)}};return a(),()=>cancelAnimationFrame(o)},[e]),A("canvas",{class:"flat",ref:n,onPointerDown:o=>{o.currentTarget.setPointerCapture(o.pointerId),s.current.moved=0},onPointerMove:o=>{if(!o.buttons)return;let a=s.current;a.moved+=Math.abs(o.movementX)+Math.abs(o.movementY),a.yaw+=o.movementX*.008,a.pitch=ie(a.pitch+o.movementY*.006,-1.5,1.5)},onWheel:o=>{o.preventDefault(),s.current.zoom=ie(s.current.zoom*Math.pow(1.15,-Math.sign(o.deltaY)),1,12)},onClick:o=>{if(s.current.moved>6)return;let a=o.currentTarget.getBoundingClientRect(),l=r.current.map((c,h)=>({i:h,d:Math.hypot(c.x-o.clientX+a.left,c.y-o.clientY+a.top)})).sort((c,h)=>c.d-h.d)[0];l&&l.d<24&&t(l.i)}},"stars")}var lo=new Map;function mM(i){let e=lo.get(i);if(!e&&(e=fetch(`${Un}maps/${i}.webp`).then(t=>t.blob()).then(t=>createImageBitmap(t,{resizeWidth:4096,resizeHeight:2048,resizeQuality:"medium"})).catch(()=>null),lo.set(i,e),lo.size>5)){let t=[...lo.keys()][0];lo.get(t).then(n=>n?.close()),lo.delete(t)}return e}var gM=new T,vM=new ke;function sf(i,e){let t=i.ship.sky;return e?Ts(gM.copy(t.pos[e]).negate().applyQuaternion(vM.copy(t.rot[e]).invert())):[0,i.ship.ref?0:i.below()[1]]}function Cg({g:i,body:e,spot:t,onSpot:n}){let s=hi(null),r=hi({lon:0,lat:0,zoom:1}),o=hi(null),a=hi(t);a.current=t;let l=ee[e],c=Wn.filter(d=>d.body===l.id&&d.id!=="eclipse"),h=d=>Math.min(d.clientWidth/360,d.clientHeight/180)*r.current.zoom,u=d=>{let v=r.current,x=h(d),m=Math.max(0,90-d.clientHeight/2/x);v.lat=ie(v.lat,-m,m),v.lon=(v.lon+540)%360-180,v.zoom<=1.001&&(v.lon=0)};Ds(()=>{let d=0,v=null,x=!1;r.current={lon:0,lat:0,zoom:1},l.map&&mM(l.map).then(g=>{x||(v=g)});let m=g=>`rgb(${[16,8,0].map(b=>Math.min(255,Math.round((l.color>>b&255)*g))).join(",")})`,p=()=>{d=requestAnimationFrame(p);let g=s.current;if(!g)return;let b=Math.min(devicePixelRatio||1,2),S=g.clientWidth,w=g.clientHeight;(g.width!==Math.round(S*b)||g.height!==Math.round(w*b))&&(g.width=Math.round(S*b),g.height=Math.round(w*b));let _=g.getContext("2d"),y=r.current,M=h(g),L=S/2-(y.lon+180)*M,C=w/2-(90-y.lat)*M,D=360*M,F=180*M;_.setTransform(b,0,0,b,0,0),_.clearRect(0,0,S,w),_.save(),y.zoom<=1.001&&(_.beginPath(),_.rect(L,C,D,F),_.clip());for(let V=-1;V<=1;V++){let B=L+V*D;if(!(B>S||B+D<0))if(v)_.drawImage(v,B,C,D,F);else{let Y=_.createLinearGradient(0,C,0,C+F);for(let W=0;W<=12;W++)Y.addColorStop(W/12,m(.62+(l.kind==="gas"?.16:.07)*Math.sin(W*2.3)+.12*Math.sin(W/12*Math.PI)));_.fillStyle=Y,_.fillRect(B,C,D+1,F)}}if(l.kind!=="star"){let[V,B]=sf(i,e),Y=Math.tan((Math.abs(V)<.05?.05:V)*Ne);_.fillStyle="rgba(0,4,16,.5)";for(let W=-1;W<=1;W++){let J=L+W*D;if(!(J>S||J+D<0)){_.beginPath(),_.moveTo(J,V>0?C+F:C);for(let le=0;le<=360;le+=4)_.lineTo(J+le*M,C+(90-Math.atan(-Math.cos((le-180-B)*Ne)/Y)/Ne)*M);_.lineTo(J+D,V>0?C+F:C),_.fill()}}}let P=(V,B)=>[S/2+(((B-y.lon+540)%360+360)%360-180)*M,C+(90-V)*M];_.strokeStyle="rgba(255,255,255,.13)",_.lineWidth=1,_.beginPath();for(let V=-180;V<180;V+=30){let[B]=P(0,V);_.moveTo(B,C),_.lineTo(B,C+F)}for(let V=-60;V<=60;V+=30){let[,B]=P(V,0);_.moveTo(0,B),_.lineTo(S,B)}_.stroke(),_.font="12px B612, sans-serif",_.textBaseline="middle",_.shadowColor="rgba(0,0,0,.9)",_.shadowBlur=4;let U=[];for(let V of c){let[B,Y]=P(V.lat,V.lon),W=_.measureText(V.name).width,J=B+W+14<S;_.fillStyle="#fff",_.beginPath(),_.arc(B,Y,3.5,0,7),_.fill(),!U.some(([le,K,de])=>Math.abs(K-Y)<14&&B<le+de&&le<B+W+10)&&(U.push([B,Y,W+14]),_.textAlign=J?"left":"right",_.fillText(V.name,B+(J?8:-8),Y))}if(i.ship.ref===e&&i.ship.pos.length()<l.radius*30){let[V,B]=P(...i.below());_.fillStyle="#9dffc4",_.beginPath(),_.moveTo(V,B-9),_.lineTo(V+6,B+6),_.lineTo(V,B+2),_.lineTo(V-6,B+6),_.fill(),_.font="700 12px B612, sans-serif",_.textAlign="center",_.fillText("You",V,B-17)}let z=a.current;if(z){let[V,B]=P(z.lat,z.lon);_.strokeStyle="#ff7a3c",_.lineWidth=2,_.beginPath(),_.arc(V,B,9,0,7);for(let[Y,W]of[[1,0],[-1,0],[0,1],[0,-1]])_.moveTo(V+Y*5,B+W*5),_.lineTo(V+Y*15,B+W*15);_.stroke()}_.restore()};return p(),()=>{x=!0,cancelAnimationFrame(d)}},[e]);let f=d=>{let v=s.current,x=v.getBoundingClientRect(),m=h(v),p=r.current;return{lat:p.lat+(x.height/2-(d.clientY-x.top))/m,lon:(p.lon+(d.clientX-x.left-x.width/2)/m+540)%360-180}};return A("canvas",{ref:s,class:"flat","aria-label":`Map of ${l.name}`,onPointerDown:d=>{o.current={x:d.clientX,y:d.clientY,moved:!1},d.currentTarget.setPointerCapture(d.pointerId)},onPointerMove:d=>{let v=o.current;if(!v)return;let x=d.clientX-v.x,m=d.clientY-v.y;if(!v.moved&&Math.hypot(x,m)<5)return;v.moved=!0,v.x=d.clientX,v.y=d.clientY;let p=s.current,g=h(p);r.current.lon-=x/g,r.current.lat+=m/g,u(p)},onPointerUp:d=>{let v=o.current;if(o.current=null,!v||v.moved)return;let x=f(d),m=h(s.current);if(Math.abs(x.lat)>90)return;let p=c.map(g=>({x:g,d:Math.hypot(g.lat-x.lat,g.lon-x.lon)*m})).sort((g,b)=>g.d-b.d)[0];p&&p.d<12?n({lat:p.x.lat,lon:p.x.lon},p.x):n({lat:+x.lat.toFixed(4),lon:+x.lon.toFixed(4)})},onWheel:d=>{d.preventDefault();let v=s.current,x=r.current,m=f(d);x.zoom=ie(x.zoom*Math.pow(.84,Math.sign(d.deltaY)),1,60);let p=f(d);x.lon+=m.lon-p.lon,x.lat+=m.lat-p.lat,u(v)}})}var rf=i=>Ph(i.lat,i.lon);var of=i=>`#${i.toString(16).padStart(6,"0")}`,La=i=>ee.filter(e=>e.parent===i),Hh=new T,af=i=>i<.01?i.toFixed(5):i<10?i.toFixed(2):String(Math.round(i));function Pg({g:i}){Pa(i,4);let[e,t]=en("sun"),[n,s]=en(i.target??(i.ship.ref?sn(i.ship.body.id):cs(i.ship.sky.home))),r=n.kind==="body"&&!n.body?n.star??0:null,o=r!==null&&!zi(i.ship,n,0),[a,l]=en(i.deep||!!r),[c,h]=en(!1),[u,f]=en(n.kind==="site"?{lat:n.site.lat,lon:n.site.lon}:null),[d,v]=en("ground"),x=hi(null),m=hi([]),p=ee[n.body],g=Wn.filter(K=>K.body===p.id&&K.id!=="eclipse");Ds(()=>{let K=0,de=()=>{K=requestAnimationFrame(de);let $=x.current;if(!$)return;let ce=Math.min(devicePixelRatio||1,2),fe=$.clientWidth,we=$.clientHeight;($.width!==Math.round(fe*ce)||$.height!==Math.round(we*ce))&&($.width=Math.round(fe*ce),$.height=Math.round(we*ce));let se=$.getContext("2d"),Be=i.ship.sky,gt=ht[e],Ve=La(e),ot=gt?Be.pos[gt]:Be.star(0,new T),At=Math.min(fe,we)/2-34;se.setTransform(ce,0,0,ce,0,0),se.clearRect(0,0,fe,we),se.translate(fe/2,we/2);let je=Math.max(...Ve.map(yt=>Hh.subVectors(Be.pos[ht[yt.id]],ot).length()),(gt?ee[gt].radius:0)*8),Kt=e==="sun"?.4:.6,wt=yt=>At*Math.pow(yt/je,Kt);m.current=[];let Mn=(yt,St,ft,O)=>{let tn=yt?ee[yt]:{name:"Sun",color:nr(0)},xt=n.body===yt&&!r;m.current.push({x:St+fe/2,y:ft+we/2,r:O,i:yt}),se.fillStyle=of(tn.color),se.beginPath(),se.arc(St,ft,O,0,7),se.fill(),xt&&(se.strokeStyle="#ff7a3c",se.lineWidth=2,se.beginPath(),se.arc(St,ft,O+5,0,7),se.stroke()),se.fillStyle=xt?"#ff9a68":"rgba(236,234,228,.85)",se.font="12px B612, sans-serif",se.textAlign="center",se.fillText(tn.name,St,ft+O+17)};se.lineWidth=1;for(let yt of Ve){let St=ht[yt.id],ft=Hh.subVectors(Be.pos[St],ot);se.strokeStyle="rgba(236,234,228,.14)",se.beginPath(),se.arc(0,0,wt(ft.length()),0,7),se.stroke()}Mn(gt,0,0,e==="sun"?9:Math.max(11,Math.min(30,wt(ee[gt].radius))));for(let yt of Ve){let St=ht[yt.id],ft=Hh.subVectors(Be.pos[St],ot),O=ft.length(),tn=Math.hypot(ft.x,ft.z)||1,xt=wt(O);Mn(St,ft.x/tn*xt,ft.z/tn*xt,3+Math.min(6,Math.log10(yt.radius/2e5)*2.6+1))}let vt=Hh.copy(i.ship.pos).add(Be.pos[i.ship.ref]).sub(ot),Dn=vt.length(),Gt=Math.hypot(vt.x,vt.z)||1;if(Dn<je*1.5){let yt=wt(Dn),St=vt.x/Gt*yt,ft=vt.z/Gt*yt;se.fillStyle="#9dffc4",se.beginPath(),se.moveTo(St,ft-9),se.lineTo(St+6,ft+5),se.lineTo(St,ft+2),se.lineTo(St-6,ft+5),se.fill(),se.font="700 12px B612, sans-serif",se.fillText("You",St,ft-16)}};return de(),()=>cancelAnimationFrame(K)},[e,n,c,a]);let b=Vt(p),S=La("sun"),w=n.body,_=K=>{(K.body!==n.body||!K.body||K.kind!=="site")&&f(null),K.kind==="site"&&f({lat:K.site.lat,lon:K.site.lon}),s(K)},y=K=>{let de=ee[K];de.parent==="sun"&&La(de.id).length&&n.body===K&&t(de.id),_(sn(de.id))},M=(K,de)=>{f(K),s(de?dn(de):w?sn(p.id):cs(i.ship.sky.home))},L=(K,de=!1)=>A("button",{class:`row${w===ht[K]&&!r?" on":""}${de?" sub":""}`,onClick:()=>{_(sn(K)),t(de?ee[ht[K]].parent:"sun")},children:[A("i",{style:{background:of(K==="sun"?nr(0):ee[ht[K]].color)}}),sn(K).name,A("small",{children:Ft(Math.max(0,i.reach(sn(K))-ls(sn(K))))})]},K),C=()=>{h(!1),l(!0)},D=(K,de)=>{l(!1),h(K),de&&t(de)},F=ef(()=>et.map((K,de)=>({k:de,d:i.reach(cs(de))})).sort((K,de)=>K.d-de.d),[a]),P=ls(n),U=r===null?null:et[r],z=(U?Dm*U.M:p.gm)/P**2/Zo,V=p.parent==="sun"||!p.parent?p.id:p.parent,B=()=>u&&n.kind==="body"&&!b?dn({id:"spot",name:rf(u),body:p.id,lat:u.lat,lon:u.lon,note:""}):n,Y=b?[["air",p.kind==="star"?"Just above the surface":"Just above the clouds"],["orbit","In orbit"],["half","Halfway to the core"],["core","In the core"]]:[["ground","On the ground"],["air","In the air, 3 km up"],["orbit","In orbit"]],W=Y.some(K=>K[0]===d)?d:Y[0][0],J=()=>{let[K,de]=sf(i,w),$=u??{lat:K*.5+8,lon:(de-50+540)%360-180};W==="half"||W==="core"?i.quickGo(w,$.lat,$.lon,"inside",W==="core"?.97:.5,r??0):i.quickGo(w,$.lat,$.lon,W,void 0,r??0)},le=(K,de)=>A("input",{type:"number",step:"any",min:-de,max:de,placeholder:K==="lat"?"Latitude":"Longitude","aria-label":K==="lat"?"Latitude, north is positive":"Longitude, east is positive",value:u?.[K]??"",onChange:$=>{let ce=parseFloat($.currentTarget.value);Number.isFinite(ce)&&M({lat:0,lon:0,...u,[K]:Math.max(-de,Math.min(de,ce))})}});return A("div",{class:"sheet map",children:[A("div",{class:"worlds",children:[A("h1",{children:"Map"}),a?F.map(({k:K,d:de})=>A("button",{class:`row${r===K?" on":""}`,onClick:()=>_(cs(K)),children:[A("i",{style:{background:of(nr(K))}}),et[K].name,A("small",{children:de<.1*Cn?Ft(de):`${(de/Cn).toFixed(1)} ly`})]})):A(Dt,{children:[L("sun"),S.map(K=>A(Dt,{children:[L(K.id),V===K.id&&La(K.id).map(de=>L(de.id,!0))]}))]})]}),A("div",{class:"chart",children:[A("div",{class:"tabs",children:[A("button",{class:`small${a?" on":""}`,onClick:C,children:"Nearest stars"}),A("button",{class:`small${!a&&!c&&e==="sun"?" on":""}`,onClick:()=>D(!1,"sun"),children:"Solar System"}),V!=="sun"&&La(V).length>0&&A("button",{class:`small${!a&&!c&&e===V?" on":""}`,onClick:()=>D(!1,V),children:[ee[ht[V]].name," and moons"]}),!o&&A("button",{class:`small${c?" on":""}`,onClick:()=>D(!0),children:["Map of ",w?p.name:ri()]})]}),a?A(Rg,{g:i,star:r,onStar:K=>_(cs(K))}):c&&!o?A(Cg,{g:i,body:w,spot:u,onSpot:M},p.id):A("canvas",{ref:x,onClick:K=>{let de=K.currentTarget.getBoundingClientRect(),$=K.clientX-de.left,ce=K.clientY-de.top,fe=m.current.map(we=>({q:we,d:Math.hypot(we.x-$,we.y-ce)-we.r})).sort((we,se)=>we.d-se.d)[0];fe&&fe.d<24&&y(fe.q.i)}},"space"),a&&A("p",{class:"hint",children:"These are real stars in their real places, up to 30 light-years from the Sun. Drag to turn, scroll to zoom, click a star to choose it."}),!a&&c&&!o&&A("p",{class:"hint",children:"Click anywhere to choose a place. Scroll to zoom, drag to move. The dark part is in night now."})]}),A("div",{class:"about",children:[A("h2",{children:n.name}),A("p",{children:n.kind==="site"?n.site.note:U&&r?Pm(U):p.blurb}),A("dl",{children:[A("dt",{children:"Distance"}),A("dd",{children:Ft(Math.max(0,i.reach(n)-(n.kind==="body"?P:0)))}),U&&r?A(Dt,{children:[A("dt",{children:"From the Sun"}),A("dd",{children:[U.at.length().toFixed(2)," light-years"]})]}):null,A("dt",{children:"Size across"}),A("dd",{children:Ft(P*2)}),U&&A(Dt,{children:[A("dt",{children:"Surface"}),A("dd",{children:[(Math.round(U.T/10)*10-273).toLocaleString("en")," \xB0C"]})]}),U&&r?A(Dt,{children:[A("dt",{children:"Size, Sun = 1"}),A("dd",{children:af(U.R)}),A("dt",{children:"Light, Sun = 1"}),A("dd",{children:af(U.L)}),A("dt",{children:"Mass, Sun = 1"}),A("dd",{children:af(U.M)})]}):null,U&&A(Dt,{children:[A("dt",{children:"Type"}),A("dd",{children:U.kind})]}),A("dt",{children:"Gravity"}),A("dd",{children:[z<1e3?z.toFixed(2):Math.round(z).toLocaleString("en")," g"]})]}),n.kind!=="station"&&A("section",{class:"quick",children:[A("h3",{children:["Quick go",u?` to ${rf(u)}`:""]}),A("div",{class:"line",children:[le("lat",90),le("lon",180)]}),A("select",{value:W,"aria-label":"Where to arrive",onChange:K=>v(K.currentTarget.value),children:Y.map(([K,de])=>A("option",{value:K,children:de}))}),A("button",{class:"main",onClick:J,children:"Go now"})]}),A("div",{class:"go",children:[A("button",{onClick:()=>{i.go("flight"),i.flyTo(B())},children:"Fly there"}),A("button",{onClick:()=>{i.setTarget(B()),i.go("flight")},children:"Set as target"}),!o&&A("button",{onClick:()=>{i.go("flight"),i.useScope(!0,B())},children:"Telescope"})]}),(g.length>0||w===Sn)&&A(Dt,{children:[A("h3",{children:"Places"}),A("div",{class:"places",children:[w===Sn&&A("button",{class:`row${n.kind==="station"?" on":""}`,onClick:()=>_({kind:"station",body:Sn,name:"Meridian Station"}),children:"Meridian Station"}),g.map(K=>A("button",{class:`row${n.name===K.name?" on":""}`,onClick:()=>_(dn(K)),children:K.name}))]})]}),A("button",{class:"close",onClick:()=>i.go("flight"),children:"Back to the ship"})]})]})}function Lg({g:i}){switch(Pa(i),i.screen){case"title":return A(yM,{g:i});case"missions":return A(xM,{g:i});case"free":return A(bM,{g:i});case"settings":return A(wM,{g:i});case"controls":return A(MM,{g:i});case"credits":return A(TM,{g:i});case"map":return A(Pg,{g:i});case"pause":return A(AM,{g:i});case"lost":return A(Ig,{g:i,title:"The ship is lost",text:i.ship.crashed??"",children:[A("button",{class:"main",autofocus:!0,onClick:()=>i.restart(),children:"Try again"}),A("button",{onClick:()=>i.toTitle(),children:"Main menu"})]});case"won":{let e=Hi.findIndex(n=>n.id===i.mission?.id),t=Hi[e+1];return A(Ig,{g:i,title:"Mission complete",text:i.mission?.end??"",children:[t&&A("button",{class:"main",autofocus:!0,onClick:()=>i.begin(t.start,t),children:["Next: ",t.title]}),A("button",{onClick:()=>i.stay(),children:"Keep flying here"}),A("button",{onClick:()=>i.toTitle(),children:"Main menu"})]})}default:return A(Ag,{g:i})}}function yM({g:i}){let e=kh(),t=Hi.find(s=>!e[s.id])??Hi[0],n=!e.first;return A("div",{class:"title",children:[A("header",{children:[A("h1",{children:"Spaceship Simulator"}),A("p",{children:"The real Solar System, at its real size."})]}),A("nav",{children:[A("button",{class:"main",onClick:()=>{i.sound.start(),i.begin(t.start,t)},children:n?"Start flying":`Next mission: ${t.title}`}),A("button",{onClick:()=>i.go("missions"),children:"Missions"}),A("button",{onClick:()=>i.go("free"),children:"Free flight"}),A("button",{onClick:()=>i.go("controls"),children:"Controls"}),A("button",{onClick:()=>i.go("settings"),children:"Settings"}),A("button",{onClick:()=>i.go("credits"),children:"Credits"})]}),A("small",{class:"version",children:["Version ","2.2.0"]})]})}var Da=({g:i,title:e,children:t,wide:n})=>A("div",{class:"sheet",children:A("div",{class:`page${n?" wide":""}`,children:[A("button",{class:"close",onClick:()=>i.act("menu"),children:["Back ",A(qi,{a:"Esc"})]}),A("h1",{children:e}),t]})});function xM({g:i}){let e=kh(),[t,n]=en(Math.max(0,Hi.findIndex(r=>!e[r.id]))),s=Hi[t];return A(Da,{g:i,title:"Missions",wide:!0,children:A("div",{class:"split",children:[A("ol",{class:"list",children:Hi.map((r,o)=>A("li",{children:A("button",{class:`row${o===t?" on":""}`,onClick:()=>n(o),onDblClick:()=>i.begin(r.start,r),children:[A("span",{children:[r.title,A("small",{children:r.place})]}),e[r.id]&&A("em",{children:"Done"})]})}))}),A("div",{class:"detail",children:[A("h2",{children:s.title}),A("p",{children:s.brief}),A("ul",{children:s.steps.map(r=>A("li",{children:r.text}))}),A("p",{class:"hint",children:["About ",s.minutes," minutes"]}),A("button",{class:"main",onClick:()=>i.begin(s.start,s),children:"Start mission"})]})]})})}var _M={morning:20,noon:88,sunset:1.2,night:-30};function bM({g:i}){let[e,t]=en("site:apollo17"),[n,s]=en("morning"),[r,o]=e.split(":"),a=Wn.find(h=>h.id===o),l=ee.find(h=>h.id===(a?.body??o)),c=()=>{let h=n==="now"?{}:{sun:_M[n]};return r==="station"?{kind:"station",away:700}:r==="site"?{kind:"site",site:o,heading:90,...h}:{kind:"orbit",body:o,alt:l.kind==="star"?l.radius*6:l.kind==="gas"?l.radius*.9:l.air?Math.max(l.air.top*1.6,l.radius*.07):Math.max(8e3,l.radius*.06),lat:12,lon:0,heading:80,...l.kind==="star"?{}:h}};return A(Da,{g:i,title:"Free flight",wide:!0,children:A("div",{class:"split",children:[A("div",{class:"list tall",children:[A("h3",{children:"On the ground"}),Wn.map(h=>A("button",{class:`row${e===`site:${h.id}`?" on":""}`,onClick:()=>t(`site:${h.id}`),children:A("span",{children:[h.name,A("small",{children:ee.find(u=>u.id===h.body).name})]})})),A("h3",{children:"In orbit"}),A("button",{class:`row${r==="station"?" on":""}`,onClick:()=>t("station:earth"),children:A("span",{children:["Meridian Station",A("small",{children:"Earth"})]})}),ee.map(h=>A("button",{class:`row${e===`orbit:${h.id}`?" on":""}`,onClick:()=>t(`orbit:${h.id}`),children:A("span",{children:h.name})}))]}),A("div",{class:"detail",children:[A("h2",{children:r==="station"?"Meridian Station":a?.name??l.name}),A("p",{children:r==="station"?"A station 420 km above the Earth, circling it every 93 minutes.":a?.note??l.blurb}),r!=="station"&&l.kind!=="star"&&A("fieldset",{children:[A("legend",{children:"Light"}),["now","morning","noon","sunset","night"].map(h=>A("label",{children:[A("input",{type:"radio",name:"light",checked:n===h,onChange:()=>s(h)}),h==="now"?"Right now":h[0].toUpperCase()+h.slice(1)]}))]}),A("button",{class:"main",onClick:()=>i.begin(c(),null),children:"Start flight"})]})]})})}var SM=[["Speed",[[["faster","slower"],"More or less throttle, inside your level"],[["+","\u2212"],"Next or previous level: this changes your top speed"],[["boost"],"Hold for 150% of the level. It never runs out"],[["cut"],"Cut the engines and stop"]]],["Steering",[[["yawLeft","yawRight"],"Turn left and right"],[["noseDown","noseUp"],"Nose down and up"],[["rollLeft","rollRight"],"Roll"],[["up","down"],"Rise and descend"],[["slideLeft","slideRight"],"Slide left and right"]]],["Flying",[[["1","2"],"Hover, main engines"],[["3","4","5"],"Light drive, faster light drive, super light drive: up to 10, 100 and 1000 times the speed of light"],[["6"],"Star drive: up to 10 million times. A minute to the nearest stars, and as far as 30 light-years"],[["cruise"],"Light drive on or off"],[["orbit"],"Auto orbit: moving, or fixed above one place"],[["hold"],"Hold the nose along your path, against it, or at the target"],[["land"],"Land here by autopilot"],[["autopilot"],"Fly to the target by autopilot"],[["gear"],"Wheels"]]],["Looking around",[[["view"],"Outside, cockpit, nose"],[["scope"],"Telescope"],[["map"],"Maps, targets and quick go"],[["next"],"Next target"],[["warpDown","warpUp"],"Slower or faster time, and backwards"],[["pauseTime"],"Stop time"],[["Esc"],"Menu"]]]];function MM({g:i}){return A(Da,{g:i,title:"Controls",wide:!0,children:[A("p",{class:"lead",children:"Drag to look around. Scroll to move the camera, or to look closer from inside. A game controller works too."}),A("div",{class:"columns",children:SM.map(([e,t])=>A("section",{children:[A("h3",{children:e}),A("dl",{class:"controls",children:t.map(([n,s])=>A(Dt,{children:[A("dt",{children:n.map(r=>A(qi,{a:r}))}),A("dd",{children:s})]}))})]}))})]})}function wM({g:i}){let e=i.settings,[t,n]=en(!1),s=(o,a,l=!1)=>{e[o]=a,i.applySettings(),l&&n(!0)},r=({k:o,children:a,note:l,again:c})=>A("label",{class:"check",children:[A("input",{type:"checkbox",checked:e[o],onChange:h=>s(o,h.currentTarget.checked,c)}),A("span",{children:[a,l&&A("small",{children:l})]})]});return A(Da,{g:i,title:"Settings",children:[A("label",{class:"field",children:["Picture quality",A("select",{value:e.quality,onChange:o=>s("quality",o.currentTarget.value,!0),children:[A("option",{value:"auto",children:"Automatic"}),A("option",{value:"low",children:"Low, for old computers"}),A("option",{value:"medium",children:"Medium"}),A("option",{value:"high",children:"High"}),A("option",{value:"ultra",children:"Ultra, for strong graphics cards"})]})]}),A("label",{class:"field",children:["Sound volume",A("input",{type:"range",min:"0",max:"1",step:"0.05",value:e.volume,onInput:o=>s("volume",+o.currentTarget.value)})]}),A("label",{class:"field",children:["Field of view: ",e.fov,"\xB0",A("input",{type:"range",min:"40",max:"85",step:"1",value:e.fov,onInput:o=>s("fov",+o.currentTarget.value)})]}),A(r,{k:"music",children:"Music"}),A(r,{k:"onlineEarth",again:!0,note:"Loads photos of the ground near you from Esri and heights from Amazon, over the internet.",children:"Satellite photos of Earth"}),A(r,{k:"tough",note:"Hard landings, heat, and the inside of the Sun and gas planets can destroy the ship.",children:"Realistic damage"}),A(r,{k:"invertPitch",children:"Swap nose up and nose down"}),A(r,{k:"labels",children:"Names of planets and moons"}),A(r,{k:"constellations",children:"Constellations and star names"}),t&&A("p",{class:"notice",children:["Quality and photo changes start after a restart. ",A("button",{class:"small",onClick:()=>location.reload(),children:"Restart now"})]})]})}function TM({g:i}){return A(Da,{g:i,title:"Credits",children:[A("p",{class:"lead",children:"The maps are real measurements. The ship, the station, the bases and the light drive are invented."}),A("dl",{class:"credits",children:[["Moon","Colour from the LROC Wide Angle Camera (NASA, GSFC, Arizona State University). Heights from the LOLA laser on the same spacecraft, with LROC stereo terrain at landing sites."],["Mars","Viking colour mosaic and MOLA heights (NASA, JPL, USGS), with CTX and HiRISE terrain at landing sites."],["Earth","Blue Marble and Black Marble (NASA Earth Observatory). Heights from Terrain Tiles on AWS. Photos near the ground: Esri World Imagery, Maxar, Earthstar Geographics and the GIS user community."],["Other worlds","Mercury (MESSENGER), Venus (Magellan), the moons of Jupiter and Saturn (Voyager, Galileo, Cassini), Pluto and Charon (New Horizons), Ceres and Vesta (Dawn), Phobos (Viking): NASA, JPL, ESA and USGS Astrogeology."],["Jupiter, Saturn, Venus clouds, Earth clouds","Solar System Scope, CC BY 4.0."],["Sky","Stars from the d3-celestial catalogue (Olaf Frohn, BSD), with their distances from the Hipparcos satellite (ESA). The stars you can fly to come from the lists of nearest stars on Wikipedia, which collect the measurements of Gaia, Hipparcos and RECONS. The Milky Way is 725,800 separate stars, placed at random after the real shape of the galaxy."],["Positions","Orbits from JPL, the Moon after Jean Meeus, spin from the IAU."],["Letters","B612, the typeface made for Airbus cockpits (SIL Open Font License)."]].map(([t,n])=>A(Dt,{children:[A("dt",{children:t}),A("dd",{children:n})]}))}),A("p",{class:"hint",children:"Written by Claude Opus 5.6."})]})}function AM({g:i}){return A("div",{class:"title pause",children:[A("header",{children:[A("h1",{children:"Paused"}),A("p",{children:i.mission?i.mission.title:i.ship.body.name})]}),A("nav",{children:[A("button",{class:"main",autofocus:!0,onClick:()=>i.go("flight"),children:"Continue"}),A("button",{onClick:()=>i.go("map"),children:"Map"}),A("button",{onClick:()=>i.go("controls"),children:"Controls"}),A("button",{onClick:()=>i.go("settings"),children:"Settings"}),A("button",{onClick:()=>i.restart(),children:"Start again"}),A("button",{onClick:()=>i.toTitle(),children:"Main menu"})]})]})}var Ig=({title:i,text:e,children:t})=>A("div",{class:"title pause",children:[A("header",{children:[A("h1",{children:i}),A("p",{children:e})]}),A("nav",{children:t})]});var Ng=document.getElementById("ui"),Dg=(i,e)=>Qh(A("div",{class:"title pause",children:A("header",{children:[A("h1",{children:i}),A("p",{children:e})]})}),Ng);try{let i=new zh(document.getElementById("view"),document.getElementById("marks")),e=!1;Qh(A(Lg,{g:i}),Ng);let t=n=>{requestAnimationFrame(t),e||i.frame(n)};requestAnimationFrame(t),document.addEventListener("visibilitychange",()=>{e=document.hidden,i.sound.suspend(e),e&&i.screen==="flight"&&i.loading>=1&&!i.pilot.on&&i.go("pause")}),document.getElementById("view").addEventListener("webglcontextlost",()=>Dg("The graphics card stopped","Reload the page to continue. If this happens often, choose a lower picture quality in the settings.")),Object.assign(window,{game:i,missions:Hi})}catch(i){console.error(i),Dg("This browser cannot show the game","It needs WebGL 2. Update your browser, or turn on hardware acceleration in its settings.")}})();
