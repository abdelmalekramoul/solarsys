"use strict";(()=>{var Ip=0,Ku=1,Lp=2;var Yo=1,Dp=2,Qr=3,Bi=0,Jt=1,Gt=2,ls=0,zi=1,cn=2,Ju=3,Zu=4,ac=5;var nr=100,Np=101,kp=102,Fp=103,Up=104,Op=200,lc=201,Bp=202,zp=203,Qu=204,Ko=205,Vp=206,Gp=207,Hp=208,Wp=209,qp=210,Xp=211,$p=212,Yp=213,Kp=214,Cl=0,Pl=1,Il=2,Hr=3,Ll=4,Dl=5,Nl=6,kl=7,ju=0,Jp=1,Zp=2,ai=0,ed=1,td=2,nd=3,id=4,sd=5,rd=6,od=7;var ad=300,cs=301,Cs=302,Jo=303,Zo=304,ns=1e3,Dn=1001,Fl=1002,Dt=1003,cc=1004;var ld=1005;var St=1006,Qp=1007;var li=1008;var Nn=1009,cd=1010,hd=1011,jr=1012,hc=1013,$n=1014,un=1015,dn=1016,uc=1017,dc=1018,ir=1020,ud=35902,dd=35899,fd=1021,pd=1022,Wt=1023,ki=1026,Vi=1027,Ps=1028,fc=1029,Is=1030,pc=1031;var mc=1033,Qo=33776,jo=33777,ea=33778,ta=33779,gc=35840,vc=35841,yc=35842,xc=35843,bc=36196,_c=37492,Sc=37496,Mc=37488,wc=37489,na=37490,Tc=37491,Ac=37808,Ec=37809,Rc=37810,Cc=37811,Pc=37812,Ic=37813,Lc=37814,Dc=37815,Nc=37816,kc=37817,Fc=37818,Uc=37819,Oc=37820,Bc=37821,zc=36492,Vc=36494,Gc=36495,Hc=36283,Wc=36284,ia=36285,qc=36286;var Io=2300,Ul=2301,El=2302,Gu=2303,Hu=2400,Wu=2401,qu=2402;var jp=3200;var md=0,e0=1,Yn="",Yt="srgb",Lo="srgb-linear",Do="linear",_t="srgb";var Rl=7680;var t0=519,n0=512,i0=513,s0=514,sa=515,r0=516,o0=517,ra=518,gd=519,a0=35044,Xc=35048;var ut="300 es",ii=2e3,No=2001;function D1(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var N1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(N1.Float16Array=Float16Array);function k1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ko(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function l0(){let i=ko("canvas");return i.style.display="block",i}var jf={},Wr=null;function vd(...i){let e="THREE."+i.shift();Wr?Wr("log",e,...i):console.log(e,...i)}function c0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ge(...i){i=c0(i);let e="THREE."+i.shift();if(Wr)Wr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Xe(...i){i=c0(i);let e="THREE."+i.shift();if(Wr)Wr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ni(...i){let e=i.join(" ");e in jf||(jf[e]=!0,Ge(...i))}function h0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var u0={[Cl]:Cl,[Il]:Nl,[Ll]:Ll,[Hr]:Dl,[Pl]:Pl,[Nl]:Il,[kl]:kl,[Dl]:Hr},Fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var yu=Math.PI/180,Ol=180/Math.PI;function oa(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[t&63|128]+wn[t>>8&255]+"-"+wn[t>>16&255]+wn[t>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function rt(i,e,t){return Math.max(e,Math.min(t,i))}function F1(i,e){return(i%e+e)%e}function xu(i,e,t){return(1-t)*i+t*e}function $c(i){return Math.pow(2,Math.floor(Math.log2(i)))}function yd(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function U1(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=yd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function O1(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=yd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ae=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Be=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],f=r[o+0],u=r[o+1],v=r[o+2],x=r[o+3];if(d!==x||l!==f||c!==u||h!==v){let m=l*f+c*u+h*v+d*x;m<0&&(f=-f,u=-u,v=-v,x=-x,m=-m);let p=1-a;if(m<.9995){let g=Math.acos(m),_=Math.sin(g);p=Math.sin(p*g)/_,a=Math.sin(a*g)/_,l=l*p+f*a,c=c*p+u*a,h=h*p+v*a,d=d*p+x*a}else{l=l*p+f*a,c=c*p+u*a,h=h*p+v*a,d=d*p+x*a;let g=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=g,c*=g,h*=g,d*=g}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],f=r[o+1],u=r[o+2],v=r[o+3];return e[t]=a*v+h*d+l*u-c*f,e[t+1]=l*v+h*f+c*d-a*u,e[t+2]=c*v+h*u+a*f-l*d,e[t+3]=h*v-a*d-l*f-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),f=l(n/2),u=l(s/2),v=l(r/2);switch(o){case"XYZ":this._x=f*h*d+c*u*v,this._y=c*u*d-f*h*v,this._z=c*h*v+f*u*d,this._w=c*h*d-f*u*v;break;case"YXZ":this._x=f*h*d+c*u*v,this._y=c*u*d-f*h*v,this._z=c*h*v-f*u*d,this._w=c*h*d+f*u*v;break;case"ZXY":this._x=f*h*d-c*u*v,this._y=c*u*d+f*h*v,this._z=c*h*v+f*u*d,this._w=c*h*d-f*u*v;break;case"ZYX":this._x=f*h*d-c*u*v,this._y=c*u*d+f*h*v,this._z=c*h*v-f*u*d,this._w=c*h*d+f*u*v;break;case"YZX":this._x=f*h*d+c*u*v,this._y=c*u*d+f*h*v,this._z=c*h*v-f*u*d,this._w=c*h*d-f*u*v;break;case"XZY":this._x=f*h*d-c*u*v,this._y=c*u*d-f*h*v,this._z=c*h*v+f*u*d,this._w=c*h*d+f*u*v;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],f=n+a+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>d){let u=2*Math.sqrt(1+n-a-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>d){let u=2*Math.sqrt(1+a-n-d);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},T=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ep.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ep.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bu.copy(this).projectOnVector(e),this.sub(bu)}reflect(e){return this.sub(bu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bu=new T,ep=new Be,Oe=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],u=n[5],v=n[8],x=s[0],m=s[3],p=s[6],g=s[1],_=s[4],S=s[7],w=s[2],b=s[5],y=s[8];return r[0]=o*x+a*g+l*w,r[3]=o*m+a*_+l*b,r[6]=o*p+a*S+l*y,r[1]=c*x+h*g+d*w,r[4]=c*m+h*_+d*b,r[7]=c*p+h*S+d*y,r[2]=f*x+u*g+v*w,r[5]=f*m+u*_+v*b,r[8]=f*p+u*S+v*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,f=a*l-h*r,u=c*r-o*l,v=t*d+n*f+s*u;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/v;return e[0]=d*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=u*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Ni("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_u.makeScale(e,t)),this}rotate(e){return Ni("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_u.makeRotation(-e)),this}translate(e,t){return Ni("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_u.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_u=new Oe,tp=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),np=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function B1(){let i={enabled:!0,workingColorSpace:Lo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_t&&(s.r=ts(s.r),s.g=ts(s.g),s.b=ts(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_t&&(s.r=Gr(s.r),s.g=Gr(s.g),s.b=Gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yn?Do:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Lo]:{primaries:e,whitePoint:n,transfer:Do,toXYZ:tp,fromXYZ:np,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Yt},outputColorSpaceConfig:{drawingBufferColorSpace:Yt}},[Yt]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:tp,fromXYZ:np,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Yt}}}),i}var at=B1();function ts(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Rr,Bl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Rr===void 0&&(Rr=ko("canvas")),Rr.width=e.width,Rr.height=e.height;let s=Rr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Rr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ko("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ts(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ts(t[n]/255)*255):t[n]=ts(t[n]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},z1=0,qr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:z1++}),this.uuid=oa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Su(s[o].image)):r.push(Su(s[o]))}else r=Su(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Su(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Bl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}var V1=0,Mu=new T,hn=class i extends Fi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Dn,s=Dn,r=St,o=li,a=Wt,l=Nn,c=i.DEFAULT_ANISOTROPY,h=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:V1++}),this.uuid=oa(),this.name="",this.source=new qr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mu).x}get height(){return this.source.getSize(Mu).y}get depth(){return this.source.getSize(Mu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ad)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ns:e.x=e.x-Math.floor(e.x);break;case Dn:e.x=e.x<0?0:1;break;case Fl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ns:e.y=e.y-Math.floor(e.y);break;case Dn:e.y=e.y<0?0:1;break;case Fl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=ad;hn.DEFAULT_ANISOTROPY=1;var Te=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=rt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],v=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(v+m)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,S=(u+1)/2,w=(p+1)/2,b=(h+f)/4,y=(d+x)/4,M=(v+m)/4;return _>S&&_>w?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=b/n,r=y/n):S>w?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=b/s,r=M/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=y/r,s=M/r),this.set(n,s,r,t),this}let g=Math.sqrt((m-v)*(m-v)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(g)<.001&&(g=1),this.x=(m-v)/g,this.y=(d-x)/g,this.z=(f-h)/g,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zl=class extends Fi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:St,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Te(0,0,e,t),this.scissorTest=!1,this.viewport=new Te(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new hn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:St,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new qr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kt=class extends zl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Fo=class extends hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xr=class extends hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ce=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,d,f,u,v,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,d,f,u,v,x,m)}set(e,t,n,s,r,o,a,l,c,h,d,f,u,v,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=f,p[3]=u,p[7]=v,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Cr.setFromMatrixColumn(e,0).length(),r=1/Cr.setFromMatrixColumn(e,1).length(),o=1/Cr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=o*h,u=o*d,v=a*h,x=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=u+v*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=v+u*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,u=l*d,v=c*h,x=c*d;t[0]=f+x*a,t[4]=v*a-u,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=u*a-v,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,u=l*d,v=c*h,x=c*d;t[0]=f-x*a,t[4]=-o*d,t[8]=v+u*a,t[1]=u+v*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,u=o*d,v=a*h,x=a*d;t[0]=l*h,t[4]=v*c-u,t[8]=f*c+x,t[1]=l*d,t[5]=x*c+f,t[9]=u*c-v,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,u=o*c,v=a*l,x=a*c;t[0]=l*h,t[4]=x-f*d,t[8]=v*d+u,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=u*d+v,t[10]=f-x*d}else if(e.order==="XZY"){let f=o*l,u=o*c,v=a*l,x=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=f*d+x,t[5]=o*h,t[9]=u*d-v,t[2]=v*d-u,t[6]=a*h,t[10]=x*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(G1,e,H1)}lookAt(e,t,n){let s=this.elements;return Hn.subVectors(e,t),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),xs.crossVectors(n,Hn),xs.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),xs.crossVectors(n,Hn)),xs.normalize(),Za.crossVectors(Hn,xs),s[0]=xs.x,s[4]=Za.x,s[8]=Hn.x,s[1]=xs.y,s[5]=Za.y,s[9]=Hn.y,s[2]=xs.z,s[6]=Za.z,s[10]=Hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],u=n[13],v=n[2],x=n[6],m=n[10],p=n[14],g=n[3],_=n[7],S=n[11],w=n[15],b=s[0],y=s[4],M=s[8],P=s[12],C=s[1],L=s[5],k=s[9],N=s[13],B=s[2],G=s[6],D=s[10],U=s[14],H=s[3],V=s[7],j=s[11],ce=s[15];return r[0]=o*b+a*C+l*B+c*H,r[4]=o*y+a*L+l*G+c*V,r[8]=o*M+a*k+l*D+c*j,r[12]=o*P+a*N+l*U+c*ce,r[1]=h*b+d*C+f*B+u*H,r[5]=h*y+d*L+f*G+u*V,r[9]=h*M+d*k+f*D+u*j,r[13]=h*P+d*N+f*U+u*ce,r[2]=v*b+x*C+m*B+p*H,r[6]=v*y+x*L+m*G+p*V,r[10]=v*M+x*k+m*D+p*j,r[14]=v*P+x*N+m*U+p*ce,r[3]=g*b+_*C+S*B+w*H,r[7]=g*y+_*L+S*G+w*V,r[11]=g*M+_*k+S*D+w*j,r[15]=g*P+_*N+S*U+w*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],f=e[10],u=e[14],v=e[3],x=e[7],m=e[11],p=e[15],g=l*u-c*f,_=a*u-c*d,S=a*f-l*d,w=o*u-c*h,b=o*f-l*h,y=o*d-a*h;return t*(x*g-m*_+p*S)-n*(v*g-m*w+p*b)+s*(v*_-x*w+p*y)-r*(v*S-x*b+m*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],f=e[10],u=e[11],v=e[12],x=e[13],m=e[14],p=e[15],g=t*a-n*o,_=t*l-s*o,S=t*c-r*o,w=n*l-s*a,b=n*c-r*a,y=s*c-r*l,M=h*x-d*v,P=h*m-f*v,C=h*p-u*v,L=d*m-f*x,k=d*p-u*x,N=f*p-u*m,B=g*N-_*k+S*L+w*C-b*P+y*M;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/B;return e[0]=(a*N-l*k+c*L)*G,e[1]=(s*k-n*N-r*L)*G,e[2]=(x*y-m*b+p*w)*G,e[3]=(f*b-d*y-u*w)*G,e[4]=(l*C-o*N-c*P)*G,e[5]=(t*N-s*C+r*P)*G,e[6]=(m*S-v*y-p*_)*G,e[7]=(h*y-f*S+u*_)*G,e[8]=(o*k-a*C+c*M)*G,e[9]=(n*C-t*k-r*M)*G,e[10]=(v*b-x*S+p*g)*G,e[11]=(d*S-h*b-u*g)*G,e[12]=(a*P-o*L-l*M)*G,e[13]=(t*L-n*P+s*M)*G,e[14]=(x*_-v*w-m*g)*G,e[15]=(h*w-d*_+f*g)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,d=a+a,f=r*c,u=r*h,v=r*d,x=o*h,m=o*d,p=a*d,g=l*c,_=l*h,S=l*d,w=n.x,b=n.y,y=n.z;return s[0]=(1-(x+p))*w,s[1]=(u+S)*w,s[2]=(v-_)*w,s[3]=0,s[4]=(u-S)*b,s[5]=(1-(f+p))*b,s[6]=(m+g)*b,s[7]=0,s[8]=(v+_)*y,s[9]=(m-g)*y,s[10]=(1-(f+x))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Cr.set(s[0],s[1],s[2]).length(),a=Cr.set(s[4],s[5],s[6]).length(),l=Cr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),vi.copy(this);let c=1/o,h=1/a,d=1/l;return vi.elements[0]*=c,vi.elements[1]*=c,vi.elements[2]*=c,vi.elements[4]*=h,vi.elements[5]*=h,vi.elements[6]*=h,vi.elements[8]*=d,vi.elements[9]*=d,vi.elements[10]*=d,t.setFromRotationMatrix(vi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=ii,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),f=(t+e)/(t-e),u=(n+s)/(n-s),v,x;if(l)v=r/(o-r),x=o*r/(o-r);else if(a===ii)v=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===No)v=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ii,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),f=-(t+e)/(t-e),u=-(n+s)/(n-s),v,x;if(l)v=1/(o-r),x=o/(o-r);else if(a===ii)v=-2/(o-r),x=-(o+r)/(o-r);else if(a===No)v=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=v,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Cr=new T,vi=new Ce,G1=new T(0,0,0),H1=new T(1,1,1),xs=new T,Za=new T,Hn=new T,ip=new Ce,sp=new Be,Ui=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ip.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ip,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sp.setFromEuler(this),this.setFromQuaternion(sp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ui.DEFAULT_ORDER="XYZ";var Uo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},W1=0,rp=new T,Pr=new Be,Ji=new Ce,Qa=new T,wo=new T,q1=new T,X1=new Be,op=new T(1,0,0),ap=new T(0,1,0),lp=new T(0,0,1),cp={type:"added"},$1={type:"removed"},Ir={type:"childadded",child:null},wu={type:"childremoved",child:null},Tu=!0,Au=!0,Bt=class i extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:W1++}),this.uuid=oa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new T,t=new Ui,n=new Be,s=new T(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ce},normalMatrix:{value:new Oe}}),this.matrix=new Ce,this.matrixWorld=new Ce,this.matrixAutoUpdate=Tu,this.matrixWorldAutoUpdate=Au,this.matrixWorldNeedsUpdate=!1,this.layers=new Uo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Pr.setFromAxisAngle(e,t),this.quaternion.multiply(Pr),this}rotateOnWorldAxis(e,t){return Pr.setFromAxisAngle(e,t),this.quaternion.premultiply(Pr),this}rotateX(e){return this.rotateOnAxis(op,e)}rotateY(e){return this.rotateOnAxis(ap,e)}rotateZ(e){return this.rotateOnAxis(lp,e)}translateOnAxis(e,t){return rp.copy(e).applyQuaternion(this.quaternion),this.position.add(rp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(op,e)}translateY(e){return this.translateOnAxis(ap,e)}translateZ(e){return this.translateOnAxis(lp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Qa.copy(e):Qa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(wo,Qa,this.up):Ji.lookAt(Qa,wo,this.up),this.quaternion.setFromRotationMatrix(Ji),s&&(Ji.extractRotation(s.matrixWorld),Pr.setFromRotationMatrix(Ji),this.quaternion.premultiply(Pr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cp),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($1),wu.child=e,this.dispatchEvent(wu),wu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cp),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,e,q1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,X1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),f=o(e.skeletons),u=o(e.animations),v=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),v.length>0&&(n.nodes=v)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Tu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Tu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Au}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Au=e}};Bt.DEFAULT_UP=new T(0,1,0);var Js=class extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Y1={type:"move"},$r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Js,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Js,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Js,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,v=.005;c.inputState.pinching&&f>u+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=u-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Y1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Js;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},d0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},qs={h:0,s:0,l:0};function Eu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Fe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=at.workingColorSpace){if(e=F1(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Eu(o,r,e+1/3),this.g=Eu(o,r,e),this.b=Eu(o,r,e-1/3)}return at.colorSpaceToWorking(this,s),this}setStyle(e,t=Yt){function n(r){r!==void 0&&parseFloat(r)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yt){let n=d0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ts(e.r),this.g=ts(e.g),this.b=ts(e.b),this}copyLinearToSRGB(e){return this.r=Gr(e.r),this.g=Gr(e.g),this.b=Gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yt){return at.workingToColorSpace(Tn.copy(this),e),Math.round(rt(Tn.r*255,0,255))*65536+Math.round(rt(Tn.g*255,0,255))*256+Math.round(rt(Tn.b*255,0,255))}getHexString(e=Yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(Tn.copy(this),t);let n=Tn.r,s=Tn.g,r=Tn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=Yt){at.workingToColorSpace(Tn.copy(this),e);let t=Tn.r,n=Tn.g,s=Tn.b;return e!==Yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(yi),this.setHSL(yi.h+e,yi.s+t,yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(yi),e.getHSL(qs),yi.s===0&&(yi.h=qs.h),qs.s===0&&(qs.h=yi.h);let n=xu(yi.h,qs.h,t),s=xu(yi.s,qs.s,t),r=xu(yi.l,qs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new Fe;Fe.NAMES=d0;var is=class extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ui,this.environmentIntensity=1,this.environmentRotation=new Ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},xi=new T,Zi=new T,Ru=new T,Qi=new T,Lr=new T,Dr=new T,hp=new T,Cu=new T,Pu=new T,Iu=new T,Lu=new Te,Du=new Te,Nu=new Te,Oo=class i{constructor(e=new T,t=new T,n=new T){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),xi.subVectors(e,t),s.cross(xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){xi.subVectors(s,t),Zi.subVectors(n,t),Ru.subVectors(e,t);let o=xi.dot(xi),a=xi.dot(Zi),l=xi.dot(Ru),c=Zi.dot(Zi),h=Zi.dot(Ru),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(c*l-a*h)*f,v=(o*h-a*l)*f;return r.set(1-u-v,v,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qi.x),l.addScaledVector(o,Qi.y),l.addScaledVector(a,Qi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Lu.setScalar(0),Du.setScalar(0),Nu.setScalar(0),Lu.fromBufferAttribute(e,t),Du.fromBufferAttribute(e,n),Nu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Lu,r.x),o.addScaledVector(Du,r.y),o.addScaledVector(Nu,r.z),o}static isFrontFacing(e,t,n,s){return xi.subVectors(n,t),Zi.subVectors(e,t),xi.cross(Zi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),xi.cross(Zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Lr.subVectors(s,n),Dr.subVectors(r,n),Cu.subVectors(e,n);let l=Lr.dot(Cu),c=Dr.dot(Cu);if(l<=0&&c<=0)return t.copy(n);Pu.subVectors(e,s);let h=Lr.dot(Pu),d=Dr.dot(Pu);if(h>=0&&d<=h)return t.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Lr,o);Iu.subVectors(e,r);let u=Lr.dot(Iu),v=Dr.dot(Iu);if(v>=0&&u<=v)return t.copy(r);let x=u*c-l*v;if(x<=0&&c>=0&&v<=0)return a=c/(c-v),t.copy(n).addScaledVector(Dr,a);let m=h*v-u*d;if(m<=0&&d-h>=0&&u-v>=0)return hp.subVectors(r,s),a=(d-h)/(d-h+(u-v)),t.copy(s).addScaledVector(hp,a);let p=1/(m+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(Lr,o).addScaledVector(Dr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Oi=class{constructor(e=new T(1/0,1/0,1/0),t=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,bi):bi.fromBufferAttribute(r,o),bi.applyMatrix4(e.matrixWorld),this.expandByPoint(bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ja.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ja.copy(n.boundingBox)),ja.applyMatrix4(e.matrixWorld),this.union(ja)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,bi),bi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(To),el.subVectors(this.max,To),Nr.subVectors(e.a,To),kr.subVectors(e.b,To),Fr.subVectors(e.c,To),!ku(K1,Nr,kr,Fr,el)))return!1;bs.subVectors(kr,Nr),_s.subVectors(Fr,kr),Xs.subVectors(Nr,Fr);let t=[0,-bs.z,bs.y,0,-_s.z,_s.y,0,-Xs.z,Xs.y,bs.z,0,-bs.x,_s.z,0,-_s.x,Xs.z,0,-Xs.x,-bs.y,bs.x,0,-_s.y,_s.x,0,-Xs.y,Xs.x,0];return ku(t,Nr,kr,Fr,el)?(tl.crossVectors(bs,_s),t=[tl.x,tl.y,tl.z],ku(t,Nr,kr,Fr,el)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ji=[new T,new T,new T,new T,new T,new T,new T,new T],bi=new T,ja=new Oi,Nr=new T,kr=new T,Fr=new T,bs=new T,_s=new T,Xs=new T,To=new T,el=new T,tl=new T,$s=new T,K1=[1,0,0,0,1,0,0,0,1];function ku(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){$s.fromArray(i,r);let a=s.x*Math.abs($s.x)+s.y*Math.abs($s.y)+s.z*Math.abs($s.z),l=e.dot($s),c=t.dot($s),h=n.dot($s);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var $t=new T,nl=new Ae,J1=0,Ke=class extends Fi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:J1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=a0,this.updateRanges=[],this.gpuType=un,this.version=0,this._normalizationScale=e!==void 0?yd(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)nl.fromBufferAttribute(this,t),nl.applyMatrix3(e),this.setXY(t,nl.x,nl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):U1(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):O1(e,this.array)}};var Zs=class extends Ke{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Qs=class extends Ke{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ht=class extends Ke{constructor(e,t,n){super(new Float32Array(e),t,n)}},Z1=new Oi,Ao=new T,Fu=new T,si=class{constructor(e=new T,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Z1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ao.subVectors(e,this.center);let t=Ao.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ao,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ao.copy(e.center).add(Fu)),this.expandByPoint(Ao.copy(e.center).sub(Fu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Q1=0,ni=new Ce,Uu=new Bt,Ur=new T,Wn=new Oi,Eo=new Oi,Li=new T,il=new T,sl=new T,st=class i extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Q1++}),this.uuid=oa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(D1(e)?Qs:Zs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Oe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ni.makeRotationFromQuaternion(e),this.applyMatrix4(ni),this}rotateX(e){return ni.makeRotationX(e),this.applyMatrix4(ni),this}rotateY(e){return ni.makeRotationY(e),this.applyMatrix4(ni),this}rotateZ(e){return ni.makeRotationZ(e),this.applyMatrix4(ni),this}translate(e,t,n){return ni.makeTranslation(e,t,n),this.applyMatrix4(ni),this}scale(e,t,n){return ni.makeScale(e,t,n),this.applyMatrix4(ni),this}lookAt(e){return Uu.lookAt(e),Uu.updateMatrix(),this.applyMatrix4(Uu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ur).negate(),this.translate(Ur.x,Ur.y,Ur.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ht(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Wn.setFromBufferAttribute(r),this.morphTargetsRelative?(il.addVectors(this.boundingBox.min,Wn.min),sl.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(il),this.boundingBox.expandByPoint(sl)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(e){let n=this.boundingSphere.center;if(Wn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Eo.setFromBufferAttribute(a),this.morphTargetsRelative?(il.addVectors(Wn.min,Eo.min),sl.addVectors(Wn.max,Eo.max),Wn.expandByPoint(il),Wn.expandByPoint(sl)):(Wn.expandByPoint(Eo.min),Wn.expandByPoint(Eo.max))}Wn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Li.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Li));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Li.fromBufferAttribute(a,c),l&&(Ur.fromBufferAttribute(e,c),Li.add(Ur)),s=Math.max(s,n.distanceToSquared(Li))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ke(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new T,l[P]=new T;let h=new T,d=new T,f=new T,u=new Ae,v=new Ae,x=new Ae,m=new T,p=new T;function g(P,C,L){c[P]=c[C]=c[L]=1,h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,C),f.fromBufferAttribute(n,L),u.fromBufferAttribute(r,P),v.fromBufferAttribute(r,C),x.fromBufferAttribute(r,L),d.sub(h),f.sub(h),v.sub(u),x.sub(u);let k=1/(v.x*x.y-x.x*v.y);isFinite(k)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(f,-v.y).multiplyScalar(k),p.copy(f).multiplyScalar(v.x).addScaledVector(d,-x.x).multiplyScalar(k),a[P].add(m),a[C].add(m),a[L].add(m),l[P].add(p),l[C].add(p),l[L].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let P=0,C=_.length;P<C;++P){let L=_[P],k=L.start,N=L.count;for(let B=k,G=Math.min(e.count,k+N);B<G;B+=3)g(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let S=new T,w=new T,b=new T,y=new T;function M(P){b.fromBufferAttribute(s,P),y.copy(b);let C=a[P];S.copy(C),S.sub(b.multiplyScalar(b.dot(C))).normalize(),S.lengthSq()===0&&(Math.abs(y.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(y,S).normalize()),w.crossVectors(y,C);let k=w.dot(l[P])<0?-1:1;o.setXYZW(P,S.x,S.y,S.z,k)}for(let P=0,C=n.count;P<C;++P)c[P]&&M(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ke(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let s=new T,r=new T,o=new T,a=new T,l=new T,c=new T,h=new T,d=new T;if(e)for(let f=0,u=e.count;f<u;f+=3){let v=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,v),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,u=t.count;f<u;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Li.fromBufferAttribute(e,t),Li.normalize(),e.setXYZ(t,Li.x,Li.y,Li.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h),u=0,v=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?u=l[x]*a.data.stride+a.offset:u=l[x]*h;for(let p=0;p<h;p++)f[v++]=c[u++]}return new Ke(f,h,d)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=e(f,n);l.push(u)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ou=new T,j1=new T,ev=new Oe,_i=class{constructor(e=new T(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ou.subVectors(n,t).cross(j1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ou),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ev.getNormalMatrix(e),s=this.coplanarPoint(Ou).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},tv=0,ss=class extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tv++}),this.uuid=oa(),this.name="",this.type="Material",this.blending=zi,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qu,this.blendDst=Ko,this.blendEquation=nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=Hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=t0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rl,this.stencilZFail=Rl,this.stencilZPass=Rl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Fe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new _i().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ae().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var es=new T,Bu=new T,rl=new T,ol=new T,Yr=class{constructor(e=new T,t=new T(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,es)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=es.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(es.copy(this.origin).addScaledVector(this.direction,t),es.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Bu.copy(e).add(t).multiplyScalar(.5),rl.copy(t).sub(e).normalize(),ol.copy(this.origin).sub(Bu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(rl),a=ol.dot(this.direction),l=-ol.dot(rl),c=ol.lengthSq(),h=Math.abs(1-o*o),d,f,u,v;if(h>0)if(d=o*l-a,f=o*a-l,v=r*h,d>=0)if(f>=-v)if(f<=v){let x=1/h;d*=x,f*=x,u=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f<=-v?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=v?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Bu).addScaledVector(rl,f),u}intersectSphere(e,t){if(e.radius<0)return null;es.subVectors(e.center,this.origin);let n=es.dot(this.direction),s=es.dot(es)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,es)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=e.x-o.x,f=e.y-o.y,u=e.z-o.z,v=t.x-o.x,x=t.y-o.y,m=t.z-o.z,p=n.x-o.x,g=n.y-o.y,_=n.z-o.z,S=Math.abs(l),w=Math.abs(c),b=Math.abs(h),y,M,P,C,L,k,N,B,G,D,U,H;if(S>=w&&S>=b?(P=l,k=d,G=v,H=p,l>=0?(y=c,M=h,C=f,L=u,N=x,B=m,D=g,U=_):(y=h,M=c,C=u,L=f,N=m,B=x,D=_,U=g)):w>=b?(P=c,k=f,G=x,H=g,c>=0?(y=h,M=l,C=u,L=d,N=m,B=v,D=_,U=p):(y=l,M=h,C=d,L=u,N=v,B=m,D=p,U=_)):(P=h,k=u,G=m,H=_,h>=0?(y=l,M=c,C=d,L=f,N=v,B=x,D=p,U=g):(y=c,M=l,C=f,L=d,N=x,B=v,D=g,U=p)),P===0)return null;let V=y/P,j=M/P,ce=1/P,J=C-V*k,le=L-j*k,$=N-V*G,ue=B-j*G,xe=D-V*H,we=U-j*H,se=xe*ue-we*$,Ne=J*we-le*xe,pt=$*le-ue*J;if(s){if(se<0||Ne<0||pt<0)return null}else if((se<0||Ne<0||pt<0)&&(se>0||Ne>0||pt>0))return null;let Ue=se+Ne+pt;if(Ue===0)return null;let nt=ce*(se*k+Ne*G+pt*H);return(Ue>0?nt<0:nt>0)?null:this.at(nt/Ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ms=class extends ss{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=ju,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},up=new Ce,Ys=new Yr,al=new si,dp=new T,ll=new T,cl=new T,hl=new T,fp=new T,pp=new T,mp=new T,ul=new Ae,dl=new Ae,fl=new Ae,zu=new Te,pl=new Te,gp=new T,ml=new T,Je=class extends Bt{constructor(e=new st,t=new Ms){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){pl.setScalar(0);for(let c=0,h=o.length;c<h;c++){let d=l[c];d!==0&&(zu.fromBufferAttribute(o[c],t),a?pl.addScaledVector(zu,d):pl.addScaledVector(zu.sub(n),d))}n.add(pl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),al.copy(n.boundingSphere),al.applyMatrix4(r),Ys.copy(e.ray).recast(e.near),!(al.containsPoint(Ys.origin)===!1&&(Ys.intersectSphere(al,dp)===null||Ys.origin.distanceToSquared(dp)>(e.far-e.near)**2))&&(up.copy(r).invert(),Ys.copy(e.ray).applyMatrix4(up),!(n.boundingBox!==null&&Ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ys)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,x=f.length;v<x;v++){let m=f[v],p=o[m.materialIndex],g=Math.max(m.start,u.start),_=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let S=g,w=_;S<w;S+=3){let b=a.getX(S),y=a.getX(S+1),M=a.getX(S+2);s=gl(this,p,e,n,c,h,d,b,y,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let v=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let m=v,p=x;m<p;m+=3){let g=a.getX(m),_=a.getX(m+1),S=a.getX(m+2);s=gl(this,o,e,n,c,h,d,g,_,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,x=f.length;v<x;v++){let m=f[v],p=o[m.materialIndex],g=Math.max(m.start,u.start),_=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let S=g,w=_;S<w;S+=3){let b=S,y=S+1,M=S+2;s=gl(this,p,e,n,c,h,d,b,y,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let v=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let m=v,p=x;m<p;m+=3){let g=m,_=m+1,S=m+2;s=gl(this,o,e,n,c,h,d,g,_,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function nv(i,e,t,n,s,r,o,a){let l;if(e.side===Jt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Bi,a),l===null)return null;ml.copy(a),ml.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ml);return c<t.near||c>t.far?null:{distance:c,point:ml.clone(),object:i}}function gl(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,ll),i.getVertexAttribute("position",l,cl),i.getVertexAttribute("position",c,hl);let h=nv(i,e,t,n,ll,cl,hl,gp);if(h){let d=new T;Oo.getBarycoord(gp,ll,cl,hl,d),s&&(i.getVertexAttribute("uv",a,ul),i.getVertexAttribute("uv",l,dl),i.getVertexAttribute("uv",c,fl),h.uv=new Ae().addScaledVector(ul,d.x).addScaledVector(dl,d.y).addScaledVector(fl,d.z)),r&&(i.getVertexAttribute("uv1",a,ul),i.getVertexAttribute("uv1",l,dl),i.getVertexAttribute("uv1",c,fl),h.uv1=new Ae().addScaledVector(ul,d.x).addScaledVector(dl,d.y).addScaledVector(fl,d.z)),o&&(i.getVertexAttribute("normal",a,fp),i.getVertexAttribute("normal",l,pp),i.getVertexAttribute("normal",c,mp),h.normal=new T().addScaledVector(fp,d.x).addScaledVector(pp,d.y).addScaledVector(mp,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new T,materialIndex:0};Oo.getNormal(ll,cl,hl,f.normal),h.face=f,h.barycoord=d}return h}var rs=class extends hn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Dt,h=Dt,d,f){super(null,o,a,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ri=class extends Ke{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Or=new Ce,vp=new Ce,vl=[],yp=new Oi,iv=new Ce,Ro=new Je,Co=new si,Bo=class extends Je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ri(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,iv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Oi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Or),yp.copy(e.boundingBox).applyMatrix4(Or),this.boundingBox.union(yp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new si),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Or),Co.copy(e.boundingSphere).applyMatrix4(Or),this.boundingSphere.union(Co)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ro.geometry=this.geometry,Ro.material=this.material,Ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Co.copy(this.boundingSphere),Co.applyMatrix4(n),e.ray.intersectsSphere(Co)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Or),vp.multiplyMatrices(n,Or),Ro.matrixWorld=vp,Ro.raycast(e,vl);for(let o=0,a=vl.length;o<a;o++){let l=vl[o];l.instanceId=r,l.object=this,t.push(l)}vl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ri(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new rs(new Float32Array(s*this.count),s,this.count,Ps,un));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ks=new si,sv=new Ae(.5,.5),yl=new T,js=class{constructor(e=new _i,t=new _i,n=new _i,s=new _i,r=new _i,o=new _i){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ii,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],u=r[7],v=r[8],x=r[9],m=r[10],p=r[11],g=r[12],_=r[13],S=r[14],w=r[15];if(s[0].setComponents(c-o,u-h,p-v,w-g).normalize(),s[1].setComponents(c+o,u+h,p+v,w+g).normalize(),s[2].setComponents(c+a,u+d,p+x,w+_).normalize(),s[3].setComponents(c-a,u-d,p-x,w-_).normalize(),n)s[4].setComponents(l,f,m,S).normalize(),s[5].setComponents(c-l,u-f,p-m,w-S).normalize();else if(s[4].setComponents(c-l,u-f,p-m,w-S).normalize(),t===ii)s[5].setComponents(c+l,u+f,p+m,w+S).normalize();else if(t===No)s[5].setComponents(l,f,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ks.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ks)}intersectsSprite(e){Ks.center.set(0,0,0);let t=sv.distanceTo(e.center);return Ks.radius=.7071067811865476+t,Ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ks)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(yl.x=s.normal.x>0?e.max.x:e.min.x,yl.y=s.normal.y>0?e.max.y:e.min.y,yl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(yl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xp=new Ce,Vl=class i{constructor(){this.coordinateSystem=ii,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];xp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new js),n[s].setFromProjectionMatrix(xp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new js),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Kr=class extends ss{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Gl=new T,Hl=new T,bp=new Ce,Po=new Yr,xl=new si,Vu=new T,_p=new T,Wl=class extends Bt{constructor(e=new st,t=new Kr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Gl.fromBufferAttribute(t,s-1),Hl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Gl.distanceTo(Hl);e.setAttribute("lineDistance",new ht(n,1))}else Ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xl.copy(n.boundingSphere),xl.applyMatrix4(s),xl.radius+=r,e.ray.intersectsSphere(xl)===!1)return;bp.copy(s).invert(),Po.copy(e.ray).applyMatrix4(bp);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let u=Math.max(0,o.start),v=Math.min(h.count,o.start+o.count);for(let x=u,m=v-1;x<m;x+=c){let p=h.getX(x),g=h.getX(x+1),_=bl(this,e,Po,l,p,g,x);_&&t.push(_)}if(this.isLineLoop){let x=h.getX(v-1),m=h.getX(u),p=bl(this,e,Po,l,x,m,v-1);p&&t.push(p)}}else{let u=Math.max(0,o.start),v=Math.min(f.count,o.start+o.count);for(let x=u,m=v-1;x<m;x+=c){let p=bl(this,e,Po,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=bl(this,e,Po,l,v-1,u,v-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function bl(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Gl.fromBufferAttribute(a,s),Hl.fromBufferAttribute(a,r),t.distanceSqToSegment(Gl,Hl,Vu,_p)>n)return;Vu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Vu);if(!(c<e.near||c>e.far))return{distance:c,point:_p.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Sp=new T,Mp=new T,er=class extends Wl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Sp.fromBufferAttribute(t,s),Mp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Sp.distanceTo(Mp);e.setAttribute("lineDistance",new ht(n,1))}else Ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ql=class extends ss{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wp=new Ce,Xu=new Yr,_l=new si,Sl=new T,ws=class extends Bt{constructor(e=new st,t=new ql){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_l.copy(n.boundingSphere),_l.applyMatrix4(s),_l.radius+=r,e.ray.intersectsSphere(_l)===!1)return;wp.copy(s).invert(),Xu.copy(e.ray).applyMatrix4(wp);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let v=f,x=u;v<x;v++){let m=c.getX(v);Sl.fromBufferAttribute(d,m),Tp(Sl,m,l,s,e,t,this)}}else{let f=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let v=f,x=u;v<x;v++)Sl.fromBufferAttribute(d,v),Tp(Sl,v,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Tp(i,e,t,n,s,r,o){let a=Xu.distanceSqToPoint(i);if(a<t){let l=new T;Xu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var zo=class extends hn{constructor(e=[],t=cs,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},tr=class extends hn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var qn=class extends hn{constructor(e,t,n=$n,s,r,o,a=Dt,l=Dt,c,h=ki,d=1){if(h!==ki&&h!==Vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Vo=class extends qn{constructor(e,t=$n,n=cs,s,r,o=Dt,a=Dt,l,c=ki){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Go=class extends hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ee=class i extends st{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],f=0,u=0;v("z","y","x",-1,-1,n,t,e,o,r,0),v("z","y","x",1,-1,n,t,-e,o,r,1),v("x","z","y",1,1,e,n,t,s,o,2),v("x","z","y",1,-1,e,n,-t,s,o,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(d,2));function v(x,m,p,g,_,S,w,b,y,M,P){let C=S/y,L=w/M,k=S/2,N=w/2,B=b/2,G=y+1,D=M+1,U=0,H=0,V=new T;for(let j=0;j<D;j++){let ce=j*L-N;for(let J=0;J<G;J++){let le=J*C-k;V[x]=le*g,V[m]=ce*_,V[p]=B,c.push(V.x,V.y,V.z),V[x]=0,V[m]=0,V[p]=b>0?1:-1,h.push(V.x,V.y,V.z),d.push(J/y),d.push(1-j/M),U+=1}}for(let j=0;j<M;j++)for(let ce=0;ce<y;ce++){let J=f+ce+G*j,le=f+ce+G*(j+1),$=f+(ce+1)+G*(j+1),ue=f+(ce+1)+G*j;l.push(J,le,ue),l.push(le,$,ue),H+=6}a.addGroup(u,H,P),u+=H,f+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ze=class i extends st{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],u=[],v=0,x=[],m=n/2,p=0;g(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ht(d,3)),this.setAttribute("normal",new ht(f,3)),this.setAttribute("uv",new ht(u,2));function g(){let S=new T,w=new T,b=0,y=(t-e)/n;for(let M=0;M<=r;M++){let P=[],C=M/r,L=C*(t-e)+e;for(let k=0;k<=s;k++){let N=k/s,B=N*l+a,G=Math.sin(B),D=Math.cos(B);w.x=L*G,w.y=-C*n+m,w.z=L*D,d.push(w.x,w.y,w.z),S.set(G,y,D).normalize(),f.push(S.x,S.y,S.z),u.push(N,1-C),P.push(v++)}x.push(P)}for(let M=0;M<s;M++)for(let P=0;P<r;P++){let C=x[P][M],L=x[P+1][M],k=x[P+1][M+1],N=x[P][M+1];(e>0||P!==0)&&(h.push(C,L,N),b+=3),(t>0||P!==r-1)&&(h.push(L,k,N),b+=3)}c.addGroup(p,b,0),p+=b}function _(S){let w=v,b=new Ae,y=new T,M=0,P=S===!0?e:t,C=S===!0?1:-1;for(let k=1;k<=s;k++)d.push(0,m*C,0),f.push(0,C,0),u.push(.5,.5),v++;let L=v;for(let k=0;k<=s;k++){let B=k/s*l+a,G=Math.cos(B),D=Math.sin(B);y.x=P*D,y.y=m*C,y.z=P*G,d.push(y.x,y.y,y.z),f.push(0,C,0),b.x=G*.5+.5,b.y=D*.5*C+.5,u.push(b.x,b.y),v++}for(let k=0;k<s;k++){let N=w+k,B=L+k;S===!0?h.push(B,B+1,N):h.push(B+1,B,N),M+=3}c.addGroup(p,M,S===!0?1:2),p+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ho=class i extends ze{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xl=class i extends st{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new ht(r,3)),this.setAttribute("normal",new ht(r.slice(),3)),this.setAttribute("uv",new ht(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(g){let _=new T,S=new T,w=new T;for(let b=0;b<t.length;b+=3)u(t[b+0],_),u(t[b+1],S),u(t[b+2],w),l(_,S,w,g)}function l(g,_,S,w){let b=w+1,y=[];for(let M=0;M<=b;M++){y[M]=[];let P=g.clone().lerp(S,M/b),C=_.clone().lerp(S,M/b),L=b-M;for(let k=0;k<=L;k++)k===0&&M===b?y[M][k]=P:y[M][k]=P.clone().lerp(C,k/L)}for(let M=0;M<b;M++)for(let P=0;P<2*(b-M)-1;P++){let C=Math.floor(P/2);P%2===0?(f(y[M][C+1]),f(y[M+1][C]),f(y[M][C])):(f(y[M][C+1]),f(y[M+1][C+1]),f(y[M+1][C]))}}function c(g){let _=new T;for(let S=0;S<r.length;S+=3)_.x=r[S+0],_.y=r[S+1],_.z=r[S+2],_.normalize().multiplyScalar(g),r[S+0]=_.x,r[S+1]=_.y,r[S+2]=_.z}function h(){let g=new T;for(let _=0;_<r.length;_+=3){g.x=r[_+0],g.y=r[_+1],g.z=r[_+2];let S=m(g)/2/Math.PI+.5,w=p(g)/Math.PI+.5;o.push(S,1-w)}v(),d()}function d(){for(let g=0;g<o.length;g+=6){let _=o[g+0],S=o[g+2],w=o[g+4],b=Math.max(_,S,w),y=Math.min(_,S,w);b>.9&&y<.1&&(_<.2&&(o[g+0]+=1),S<.2&&(o[g+2]+=1),w<.2&&(o[g+4]+=1))}}function f(g){r.push(g.x,g.y,g.z)}function u(g,_){let S=g*3;_.x=e[S+0],_.y=e[S+1],_.z=e[S+2]}function v(){let g=new T,_=new T,S=new T,w=new T,b=new Ae,y=new Ae,M=new Ae;for(let P=0,C=0;P<r.length;P+=9,C+=6){g.set(r[P+0],r[P+1],r[P+2]),_.set(r[P+3],r[P+4],r[P+5]),S.set(r[P+6],r[P+7],r[P+8]),b.set(o[C+0],o[C+1]),y.set(o[C+2],o[C+3]),M.set(o[C+4],o[C+5]),w.copy(g).add(_).add(S).divideScalar(3);let L=m(w);x(b,C+0,g,L),x(y,C+2,_,L),x(M,C+4,S,L)}}function x(g,_,S,w){w<0&&g.x===1&&(o[_]=g.x-1),S.x===0&&S.z===0&&(o[_]=w/2/Math.PI+.5)}function m(g){return Math.atan2(g.z,-g.x)}function p(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Wo=class i extends Xl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},os=class i extends st{constructor(e=[new Ae(0,-.5),new Ae(.5,0),new Ae(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=rt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,d=new T,f=new Ae,u=new T,v=new T,x=new T,m=0,p=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:m=e[g+1].x-e[g].x,p=e[g+1].y-e[g].y,u.x=p*1,u.y=-m,u.z=p*0,x.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=e[g+1].x-e[g].x,p=e[g+1].y-e[g].y,u.x=p*1,u.y=-m,u.z=p*0,v.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),l.push(u.x,u.y,u.z),x.copy(v)}for(let g=0;g<=t;g++){let _=n+g*h*s,S=Math.sin(_),w=Math.cos(_);for(let b=0;b<=e.length-1;b++){d.x=e[b].x*S,d.y=e[b].y,d.z=e[b].x*w,o.push(d.x,d.y,d.z),f.x=g/t,f.y=b/(e.length-1),a.push(f.x,f.y);let y=l[3*b+0]*S,M=l[3*b+1],P=l[3*b+0]*w;c.push(y,M,P)}}for(let g=0;g<t;g++)for(let _=0;_<e.length-1;_++){let S=_+g*e.length,w=S,b=S+e.length,y=S+e.length+1,M=S+1;r.push(w,b,M),r.push(y,M,b)}this.setIndex(r),this.setAttribute("position",new ht(o,3)),this.setAttribute("uv",new ht(a,2)),this.setAttribute("normal",new ht(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var as=class i extends st{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=e/a,f=t/l,u=[],v=[],x=[],m=[];for(let p=0;p<h;p++){let g=p*f-o;for(let _=0;_<c;_++){let S=_*d-r;v.push(S,-g,0),x.push(0,0,1),m.push(_/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let g=0;g<a;g++){let _=g+c*p,S=g+c*(p+1),w=g+1+c*(p+1),b=g+1+c*p;u.push(_,S,b),u.push(S,w,b)}this.setIndex(u),this.setAttribute("position",new ht(v,3)),this.setAttribute("normal",new ht(x,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},qo=class i extends st{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=e,f=(t-e)/s,u=new T,v=new Ae;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;u.x=d*Math.cos(p),u.y=d*Math.sin(p),l.push(u.x,u.y,u.z),c.push(0,0,1),v.x=(u.x/t+1)/2,v.y=(u.y/t+1)/2,h.push(v.x,v.y)}d+=f}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let g=p+m,_=g,S=g+n+1,w=g+n+2,b=g+1;a.push(_,S,b),a.push(S,w,b)}}this.setIndex(a),this.setAttribute("position",new ht(l,3)),this.setAttribute("normal",new ht(c,3)),this.setAttribute("uv",new ht(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ut=class i extends st{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new T,f=new T,u=[],v=[],x=[],m=[];for(let p=0;p<=n;p++){let g=[],_=p/n,S=o+_*a,w=e*Math.cos(S),b=Math.sqrt(e*e-w*w),y=0;p===0&&o===0?y=.5/t:p===n&&l===Math.PI&&(y=-.5/t);for(let M=0;M<=t;M++){let P=M/t,C=s+P*r;d.x=-b*Math.cos(C),d.y=w,d.z=b*Math.sin(C),v.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),m.push(P+y,1-_),g.push(c++)}h.push(g)}for(let p=0;p<n;p++)for(let g=0;g<t;g++){let _=h[p][g+1],S=h[p][g],w=h[p+1][g],b=h[p+1][g+1];(p!==0||o>0)&&u.push(_,S,b),(p!==n-1||l<Math.PI)&&u.push(S,w,b)}this.setIndex(u),this.setAttribute("position",new ht(v,3)),this.setAttribute("normal",new ht(x,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var oi=class i extends st{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],f=new T,u=new T,v=new T;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let p=0;p<=s;p++){let g=p/s*r;u.x=(e+t*Math.cos(m))*Math.cos(g),u.y=(e+t*Math.cos(m))*Math.sin(g),u.z=t*Math.sin(m),c.push(u.x,u.y,u.z),f.x=e*Math.cos(g),f.y=e*Math.sin(g),v.subVectors(u,f).normalize(),h.push(v.x,v.y,v.z),d.push(p/s),d.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let p=(s+1)*x+m-1,g=(s+1)*(x-1)+m-1,_=(s+1)*(x-1)+m,S=(s+1)*x+m;l.push(p,g,S),l.push(g,_,S)}this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function sr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Ap(s))s.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Ap(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function An(i){let e={};for(let t=0;t<i.length;t++){let n=sr(i[t]);for(let s in n)e[s]=n[s]}return e}function Ap(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function rv(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function xd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var f0={clone:sr,merge:An},ov=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,av=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,je=class extends ss{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ov,this.fragmentShader=av,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sr(e.uniforms),this.uniformsGroups=rv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Fe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ae().fromArray(s.value);break;case"v3":this.uniforms[n].value=new T().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Te().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Oe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ce().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},$l=class extends je{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Yl=class extends ss{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Kl=class extends ss{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Br(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ml(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ts=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Jl=class extends Ts{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hu,endingEnd:Hu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Wu:r=e,a=2*t-n;break;case qu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Wu:o=e,l=2*n-t;break;case qu:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,v=(n-t)/(s-t),x=v*v,m=x*v,p=-f*m+2*f*x-f*v,g=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*v+1,_=(-1-u)*m+(1.5+u)*x+.5*v,S=u*m-u*x;for(let w=0;w!==a;++w)r[w]=p*o[h+w]+g*o[c+w]+_*o[l+w]+S*o[d+w];return r}},Zl=class extends Ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),d=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*d+o[l+f]*h;return r}},Ql=class extends Ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},jl=class extends Ts{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let v=(n-t)/(s-t),x=1-v;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*v;return r}let f=a*2,u=e-1;for(let v=0;v!==a;++v){let x=o[c+v],m=o[l+v],p=u*f+v*2,g=d[p],_=d[p+1],S=e*f+v*2,w=h[S],b=h[S+1],y=cv(n,t,g,w,s);r[v]=p0(y,x,_,b,m)}return r}};function p0(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function lv(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function cv(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=p0(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=lv(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Xn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Br(t,this.TimeBufferType),this.values=Br(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Br(e.times,Array),values:Br(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ml(e.settings)&&(n.settings={inTangents:Br(e.settings.inTangents,Array),outTangents:Br(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Jl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new jl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Io:t=this.InterpolantFactoryMethodDiscrete;break;case Ul:t=this.InterpolantFactoryMethodLinear;break;case El:t=this.InterpolantFactoryMethodSmooth;break;case Gu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ge("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Io;case this.InterpolantFactoryMethodLinear:return Ul;case this.InterpolantFactoryMethodSmooth:return El;case this.InterpolantFactoryMethodBezier:return Gu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ml(this.settings)&&(Ep(this.settings.inTangents,e),Ep(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ml(this.settings)&&(Rp(this.settings.inTangents,e),Rp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Xe("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Xe("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&k1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Xe("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===El,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*n,f=d-n,u=d+n;for(let v=0;v!==n;++v){let x=t[d+v];if(x!==t[f+v]||x!==t[u+v]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,f=o*n;for(let u=0;u!==n;++u)t[f+u]=t[d+u]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ml(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ep(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Rp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Xn.prototype.ValueTypeName="";Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=Ul;var As=class extends Xn{constructor(e,t,n){super(e,t,n)}};As.prototype.ValueTypeName="bool";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=Io;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var ec=class extends Xn{constructor(e,t,n,s){super(e,t,n,s)}};ec.prototype.ValueTypeName="color";var tc=class extends Xn{constructor(e,t,n,s){super(e,t,n,s)}};tc.prototype.ValueTypeName="number";var nc=class extends Ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Be.slerpFlat(r,0,o,c-a,o,c,l);return r}},Xo=class extends Xn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new nc(this.times,this.values,this.getValueSize(),e)}};Xo.prototype.ValueTypeName="quaternion";Xo.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends Xn{constructor(e,t,n){super(e,t,n)}};Es.prototype.ValueTypeName="string";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=Io;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var ic=class extends Xn{constructor(e,t,n,s){super(e,t,n,s)}};ic.prototype.ValueTypeName="vector";var sc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],v=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},m0=new sc,rc=class{constructor(e){this.manager=e!==void 0?e:m0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};rc.DEFAULT_MATERIAL_NAME="__DEFAULT";var wl=new T,Tl=new Be,Di=new T,$o=class extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ce,this.projectionMatrix=new Ce,this.projectionMatrixInverse=new Ce,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(wl,Tl,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wl,Tl,Di.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(wl,Tl,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wl,Tl,Di.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ss=new T,Cp=new Ae,Pp=new Ae,Ln=class extends $o{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ol*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(yu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ol*2*Math.atan(Math.tan(yu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z)}getViewSize(e,t){return this.getViewBounds(e,Cp,Pp),t.subVectors(Pp,Cp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(yu*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Rs=class extends $o{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Jr=class extends st{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var zr=-90,Vr=1,Zr=class extends Bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ln(zr,Vr,e,t);s.layers=this.layers,this.add(s);let r=new Ln(zr,Vr,e,t);r.layers=this.layers,this.add(r);let o=new Ln(zr,Vr,e,t);o.layers=this.layers,this.add(o);let a=new Ln(zr,Vr,e,t);a.layers=this.layers,this.add(a);let l=new Ln(zr,Vr,e,t);l.layers=this.layers,this.add(l);let c=new Ln(zr,Vr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===No)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,f,u),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},oc=class extends Ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var bd="\\[\\]\\.:\\/",hv=new RegExp("["+bd+"]","g"),_d="[^"+bd+"]",uv="[^"+bd.replace("\\.","")+"]",dv=/((?:WC+[\/:])*)/.source.replace("WC",_d),fv=/(WCOD+)?/.source.replace("WCOD",uv),pv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_d),mv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_d),gv=new RegExp("^"+dv+fv+pv+mv+"$"),vv=["material","materials","bones","map"],Al=["__proto__","constructor","prototype"],$u=class{constructor(e,t,n){let s=n||kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},kt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(hv,"")}static parseTrackName(e){let t=gv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);vv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(Al.includes(n)||Al.includes(t.objectIndex)||Al.includes(s)||Al.includes(r)){Xe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Xe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kt.Composite=$u;kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray];kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var OM=new Float32Array(1);var Yu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Sd(i,e,t,n){let s=yv(n);switch(t){case fd:return i*e;case Ps:return i*e/s.components*s.byteLength;case fc:return i*e/s.components*s.byteLength;case Is:return i*e*2/s.components*s.byteLength;case pc:return i*e*2/s.components*s.byteLength;case pd:return i*e*3/s.components*s.byteLength;case Wt:return i*e*4/s.components*s.byteLength;case mc:return i*e*4/s.components*s.byteLength;case Qo:case jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ea:case ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vc:case xc:return Math.max(i,16)*Math.max(e,8)/4;case gc:case yc:return Math.max(i,8)*Math.max(e,8)/2;case bc:case _c:case Mc:case wc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sc:case na:case Tc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ac:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ec:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Rc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Pc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ic:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Dc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case kc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Oc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Bc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case zc:case Vc:case Gc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Hc:case Wc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ia:case qc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function yv(i){switch(i){case Nn:case cd:return{byteLength:1,components:1};case jr:case hd:case dn:return{byteLength:2,components:1};case uc:case dc:return{byteLength:2,components:4};case $n:case hc:case un:return{byteLength:4,components:1};case ud:case dd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function U0(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Av(i){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,f=h.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,h,d),l.onUploadCallback();let v;if(h instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)v=i.HALF_FLOAT;else if(h instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)v=i.SHORT;else if(h instanceof Uint32Array)v=i.UNSIGNED_INT;else if(h instanceof Int32Array)v=i.INT;else if(h instanceof Int8Array)v=i.BYTE;else if(h instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:v,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let d=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,d);else{f.sort(s);let u=0;for(let v=1;v<f.length;v++){let x=f[u],m=f[v];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++u,f[u]=m)}f.length=u+1;for(let v=0,x=f.length;v<x;v++){let m=f[v];i.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Ev=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rv=`#ifdef USE_ALPHAHASH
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
#endif`,Cv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Iv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dv=`#ifdef USE_AOMAP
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
#endif`,Nv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kv=`#ifdef USE_BATCHING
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
#endif`,Fv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Uv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ov=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zv=`#ifdef USE_IRIDESCENCE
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
#endif`,Vv=`#ifdef USE_BUMPMAP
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
#endif`,Gv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$v=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Yv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Kv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jv=`#define PI 3.141592653589793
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
} // validated`,Zv=`vec3 transformedNormal = objectNormal;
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
#endif`,Qv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ey=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ty=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ny="gl_FragColor = linearToOutputTexel( gl_FragColor );",iy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sy=`#ifdef USE_ENVMAP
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
#endif`,ry=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,oy=`#ifdef USE_ENVMAP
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
#endif`,ay=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ly=`#ifdef USE_ENVMAP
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
#endif`,cy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,uy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fy=`#ifdef USE_GRADIENTMAP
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
}`,py=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,my=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,yy=`#ifdef USE_ANISOTROPY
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
#endif`,xy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,by=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_y=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,My=`PhysicalMaterial material;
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
#endif`,wy=`uniform sampler2D dfgLUT;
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
}`,Ty=`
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
#endif`,Ay=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ey=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ry=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Cy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Py=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Iy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ly=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ny=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ky=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fy=`#if defined( USE_POINTS_UV )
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
#endif`,Uy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Oy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,By=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zy=`#if defined( USE_MORPHCOLORS )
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
#endif`,Vy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gy=`#ifdef USE_MORPHTARGETS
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
#endif`,Hy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$y=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ky=`#ifdef USE_NORMALMAP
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
#endif`,Jy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ex=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ix=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ox=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ax=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ux=`float getShadowMask() {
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
}`,dx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fx=`#ifdef USE_SKINNING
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
#endif`,px=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mx=`#ifdef USE_SKINNING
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
#endif`,gx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bx=`#ifdef USE_TRANSMISSION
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
#endif`,Sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ax=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ex=`uniform sampler2D t2D;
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
}`,Rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cx=`uniform float backgroundBlurriness;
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
}`,Px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ix=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lx=`#include <common>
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
}`,Dx=`#if DEPTH_PACKING == 3200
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
}`,Nx=`#define DISTANCE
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
}`,kx=`#define DISTANCE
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
}`,Fx=`varying vec3 vWorldDirection;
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
}`,Ox=`uniform float scale;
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
}`,Bx=`uniform vec3 diffuse;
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
}`,zx=`#include <common>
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
}`,Vx=`uniform vec3 diffuse;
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
}`,Gx=`#define LAMBERT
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
}`,Hx=`#define LAMBERT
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
}`,Wx=`#define MATCAP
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
}`,qx=`#define MATCAP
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
}`,Xx=`#define NORMAL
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
}`,$x=`#define NORMAL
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
}`,Yx=`#define PHONG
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
}`,Kx=`#define PHONG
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
}`,Jx=`#define STANDARD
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
}`,Qx=`#define TOON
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
}`,jx=`#define TOON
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
}`,eb=`uniform float size;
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
}`,tb=`uniform vec3 diffuse;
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
}`,nb=`#include <common>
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
}`,ib=`uniform vec3 color;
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
}`,sb=`uniform float rotation;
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
}`,rb=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:Ev,alphahash_pars_fragment:Rv,alphamap_fragment:Cv,alphamap_pars_fragment:Pv,alphatest_fragment:Iv,alphatest_pars_fragment:Lv,aomap_fragment:Dv,aomap_pars_fragment:Nv,batching_pars_vertex:kv,batching_vertex:Fv,begin_vertex:Uv,beginnormal_vertex:Ov,bsdfs:Bv,iridescence_fragment:zv,bumpmap_pars_fragment:Vv,clipping_planes_fragment:Gv,clipping_planes_pars_fragment:Hv,clipping_planes_pars_vertex:Wv,clipping_planes_vertex:qv,color_fragment:Xv,color_pars_fragment:$v,color_pars_vertex:Yv,color_vertex:Kv,common:Jv,defaultnormal_vertex:Zv,displacementmap_pars_vertex:Qv,displacementmap_vertex:jv,emissivemap_fragment:ey,emissivemap_pars_fragment:ty,colorspace_fragment:ny,colorspace_pars_fragment:iy,envmap_fragment:sy,envmap_common_pars_fragment:ry,envmap_pars_fragment:oy,envmap_pars_vertex:ay,envmap_physical_pars_fragment:yy,envmap_vertex:ly,fog_vertex:cy,fog_pars_vertex:hy,fog_fragment:uy,fog_pars_fragment:dy,gradientmap_pars_fragment:fy,lightmap_pars_fragment:py,lights_lambert_fragment:my,lights_lambert_pars_fragment:gy,lights_pars_begin:vy,lights_toon_fragment:xy,lights_toon_pars_fragment:by,lights_phong_fragment:_y,lights_phong_pars_fragment:Sy,lights_physical_fragment:My,lights_physical_pars_fragment:wy,lights_fragment_begin:Ty,lights_fragment_maps:Ay,lights_fragment_end:Ey,lightprobes_pars_fragment:Ry,logdepthbuf_fragment:Cy,logdepthbuf_pars_fragment:Py,logdepthbuf_pars_vertex:Iy,logdepthbuf_vertex:Ly,map_fragment:Dy,map_pars_fragment:Ny,map_particle_fragment:ky,map_particle_pars_fragment:Fy,metalnessmap_fragment:Uy,metalnessmap_pars_fragment:Oy,morphinstance_vertex:By,morphcolor_vertex:zy,morphnormal_vertex:Vy,morphtarget_pars_vertex:Gy,morphtarget_vertex:Hy,normal_fragment_begin:Wy,normal_fragment_maps:qy,normal_pars_fragment:Xy,normal_pars_vertex:$y,normal_vertex:Yy,normalmap_pars_fragment:Ky,clearcoat_normal_fragment_begin:Jy,clearcoat_normal_fragment_maps:Zy,clearcoat_pars_fragment:Qy,iridescence_pars_fragment:jy,opaque_fragment:ex,packing:tx,premultiplied_alpha_fragment:nx,project_vertex:ix,dithering_fragment:sx,dithering_pars_fragment:rx,roughnessmap_fragment:ox,roughnessmap_pars_fragment:ax,shadowmap_pars_fragment:lx,shadowmap_pars_vertex:cx,shadowmap_vertex:hx,shadowmask_pars_fragment:ux,skinbase_vertex:dx,skinning_pars_vertex:fx,skinning_vertex:px,skinnormal_vertex:mx,specularmap_fragment:gx,specularmap_pars_fragment:vx,tonemapping_fragment:yx,tonemapping_pars_fragment:xx,transmission_fragment:bx,transmission_pars_fragment:_x,uv_pars_fragment:Sx,uv_pars_vertex:Mx,uv_vertex:wx,worldpos_vertex:Tx,background_vert:Ax,background_frag:Ex,backgroundCube_vert:Rx,backgroundCube_frag:Cx,cube_vert:Px,cube_frag:Ix,depth_vert:Lx,depth_frag:Dx,distance_vert:Nx,distance_frag:kx,equirect_vert:Fx,equirect_frag:Ux,linedashed_vert:Ox,linedashed_frag:Bx,meshbasic_vert:zx,meshbasic_frag:Vx,meshlambert_vert:Gx,meshlambert_frag:Hx,meshmatcap_vert:Wx,meshmatcap_frag:qx,meshnormal_vert:Xx,meshnormal_frag:$x,meshphong_vert:Yx,meshphong_frag:Kx,meshphysical_vert:Jx,meshphysical_frag:Zx,meshtoon_vert:Qx,meshtoon_frag:jx,points_vert:eb,points_frag:tb,shadow_vert:nb,shadow_frag:ib,sprite_vert:sb,sprite_frag:rb},ca=class extends Kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new zo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ee(5,5,5),r=new je({name:"CubemapFromEquirect",uniforms:sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jt,blending:ls});r.uniforms.tEquirect.value=t;let o=new Je(s,r),a=t.minFilter;return t.minFilter===li&&(t.minFilter=St),new Zr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Jc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Zr(1,10,null),this._boxMesh=new Je(new Ee(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===cs||e.mapping===Cs?(this._cubemapMaterial===null&&(this._cubemapMaterial=v0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=g0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=v0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=g0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Zc(i,e,t){return new ca(i,{minFilter:li,generateMipmaps:e,type:dn,colorSpace:Lo,depthBuffer:t})}function to(i,e,t){return new je({name:i,uniforms:e,vertexShader:et.cube_vert,fragmentShader:t,side:Jt,blending:ls,depthTest:!1,depthWrite:!1})}function g0(i){return to(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function v0(i){return to(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ob=256,y0=256,ab=512,Td=class{constructor(e){this._cubeMapGenerator=new Jc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max($c(6/r),16),ob),a=Math.min(2*o,y0),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Zc(o,!1,!1),n.texture.minFilter=St);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=lb());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(d.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===cs||e.mapping===Cs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max($c(s),y0),ab);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Zc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function lb(){return to("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Se={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},Hi={basic:{uniforms:An([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:An([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Fe(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:An([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:An([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:An([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Fe(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:An([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:An([Se.points,Se.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:An([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:An([Se.common,Se.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:An([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:An([Se.sprite,Se.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:An([Se.common,Se.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:An([Se.lights,Se.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Hi.physical={uniforms:An([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var Yc={r:0,b:0,g:0},cb=new Ce,O0=new Oe;O0.set(-1,0,0,0,1,0,0,0,1);function hb(i,e,t,n,s,r){let o=new Fe(0),a=s===!0?0:1,l,c,h=null,d=0,f=null,u=new WeakMap,v=null;function x(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let y=b.mapping;(y===cs||y===Cs||y===Jo||y===Zo)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(w):b=e.get(b)}return b}function m(w){let b=w.background,y=u.get(w);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},u.set(w,y));let M=w.backgroundBlurriness;if(y.texture!==b||y.version!==b.pmremVersion||y.blurriness!==M){let P=b.image;if(!(P&&(b.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;v===null&&(v=new Td(i)),y.renderTarget=v.fromTexture(b,M,y.renderTarget),y.texture!==b&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),b.addEventListener("dispose",y.onTextureDispose),y.texture=b),y.version=b.pmremVersion,y.blurriness=M}return y.renderTarget.texture}function p(w){let b=!1,y=x(w);y===null?_(o,a):y&&y.isColor&&(_(y,1),b=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(w,b){let y=x(b);y&&y.isCubeTexture?(c===void 0&&(c=new Je(new Ee(1,1,1),new je({name:"BackgroundCubeMaterial",uniforms:sr(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(cb.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(O0),c.material.toneMapped=at.getTransfer(y.colorSpace)!==_t,(h!==y||d!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,f=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Je(new as(2,2),new je({name:"BackgroundMaterial",uniforms:sr(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=at.getTransfer(y.colorSpace)!==_t,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,f=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function _(w,b){w.getRGB(Yc,xd(i)),t.buffers.color.setClear(Yc.r,Yc.g,Yc.b,b,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return o},setClearColor:function(w,b=1){o.set(w),a=b,_(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,_(o,a)},render:p,addToRenderList:g,dispose:S}}function ub(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(L,k,N,B,G){let D=!1,U=d(L,B,N,k);r!==U&&(r=U,c(r.object)),D=u(L,B,N,G),D&&v(L,B,N,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,S(L,k,N,B),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function d(L,k,N,B){let G=B.wireframe===!0,D=n[k.id];D===void 0&&(D={},n[k.id]=D);let U=L.isInstancedMesh===!0?L.id:0,H=D[U];H===void 0&&(H={},D[U]=H);let V=H[N.id];V===void 0&&(V={},H[N.id]=V);let j=V[G];return j===void 0&&(j=f(l()),V[G]=j),j}function f(L){let k=[],N=[],B=[];for(let G=0;G<t;G++)k[G]=0,N[G]=0,B[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:N,attributeDivisors:B,object:L,attributes:{},index:null}}function u(L,k,N,B){let G=r.attributes,D=k.attributes,U=0,H=N.getAttributes();for(let V in H)if(H[V].location>=0){let ce=G[V],J=D[V];if(J===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&(J=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&(J=L.instanceColor)),ce===void 0||ce.attribute!==J||J&&ce.data!==J.data)return!0;U++}return r.attributesNum!==U||r.index!==B}function v(L,k,N,B){let G={},D=k.attributes,U=0,H=N.getAttributes();for(let V in H)if(H[V].location>=0){let ce=D[V];ce===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&(ce=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&(ce=L.instanceColor));let J={};J.attribute=ce,ce&&ce.data&&(J.data=ce.data),G[V]=J,U++}r.attributes=G,r.attributesNum=U,r.index=B}function x(){let L=r.newAttributes;for(let k=0,N=L.length;k<N;k++)L[k]=0}function m(L){p(L,0)}function p(L,k){let N=r.newAttributes,B=r.enabledAttributes,G=r.attributeDivisors;N[L]=1,B[L]===0&&(i.enableVertexAttribArray(L),B[L]=1),G[L]!==k&&(i.vertexAttribDivisor(L,k),G[L]=k)}function g(){let L=r.newAttributes,k=r.enabledAttributes;for(let N=0,B=k.length;N<B;N++)k[N]!==L[N]&&(i.disableVertexAttribArray(N),k[N]=0)}function _(L,k,N,B,G,D,U){U===!0?i.vertexAttribIPointer(L,k,N,G,D):i.vertexAttribPointer(L,k,N,B,G,D)}function S(L,k,N,B){x();let G=B.attributes,D=N.getAttributes(),U=k.defaultAttributeValues;for(let H in D){let V=D[H];if(V.location>=0){let j=G[H];if(j===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(j=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(j=L.instanceColor)),j!==void 0){let ce=j.normalized,J=j.itemSize,le=e.get(j);if(le===void 0)continue;let $=le.buffer,ue=le.type,xe=le.bytesPerElement,we=ue===i.INT||ue===i.UNSIGNED_INT||j.gpuType===hc;if(j.isInterleavedBufferAttribute){let se=j.data,Ne=se.isInterleavedBuffer===!0?se.stride:se.itemSize,pt=j.offset;if(se.isInstancedInterleavedBuffer||se.isInstancedBufferAttribute){for(let Ue=0;Ue<V.locationSize;Ue++)p(V.location+Ue,se.meshPerAttribute);L.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Ue=0;Ue<V.locationSize;Ue++)m(V.location+Ue);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Ue=0;Ue<V.locationSize;Ue++)_(V.location+Ue,J/V.locationSize,ue,ce,Ne*xe,(pt+J/V.locationSize*Ue)*xe,we)}else{if(j.isInstancedBufferAttribute){for(let se=0;se<V.locationSize;se++)p(V.location+se,j.meshPerAttribute);L.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let se=0;se<V.locationSize;se++)m(V.location+se);i.bindBuffer(i.ARRAY_BUFFER,$);for(let se=0;se<V.locationSize;se++)_(V.location+se,J/V.locationSize,ue,ce,J*xe,J/V.locationSize*se*xe,we)}}else if(U!==void 0){let ce=U[H];if(ce!==void 0)switch(ce.length){case 2:i.vertexAttrib2fv(V.location,ce);break;case 3:i.vertexAttrib3fv(V.location,ce);break;case 4:i.vertexAttrib4fv(V.location,ce);break;default:i.vertexAttrib1fv(V.location,ce)}}}}g()}function w(){P();for(let L in n){let k=n[L];for(let N in k){let B=k[N];for(let G in B){let D=B[G];for(let U in D)h(D[U].object),delete D[U];delete B[G]}}delete n[L]}}function b(L){if(n[L.id]===void 0)return;let k=n[L.id];for(let N in k){let B=k[N];for(let G in B){let D=B[G];for(let U in D)h(D[U].object),delete D[U];delete B[G]}}delete n[L.id]}function y(L){for(let k in n){let N=n[k];for(let B in N){let G=N[B];if(G[L.id]===void 0)continue;let D=G[L.id];for(let U in D)h(D[U].object),delete D[U];delete G[L.id]}}}function M(L){for(let k in n){let N=n[k],B=L.isInstancedMesh===!0?L.id:0,G=N[B];if(G!==void 0){for(let D in G){let U=G[D];for(let H in U)h(U[H].object),delete U[H];delete G[D]}delete N[B],Object.keys(N).length===0&&delete n[k]}}}function P(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:g}}function db(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function fb(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==Wt&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let M=y===dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Nn&&y!==un&&!M&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ge("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),g=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:g,maxVaryings:_,maxFragmentUniforms:S,maxSamples:w,samples:b}}function pb(i){let e=this,t=null,n=0,s=!1,r=!1,o=new _i,a=new Oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||n!==0||s;return s=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,u){let v=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||v===null||v.length===0||r&&!m)r?h(null):c();else{let g=r?0:n,_=g*4,S=p.clippingState||null;l.value=S,S=h(v,f,_,u);for(let w=0;w!==_;++w)S[w]=t[w];p.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=g}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,u,v){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,v!==!0||m===null){let p=u+x*4,g=f.matrixWorldInverse;a.getNormalMatrix(g),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,S=u;_!==x;++_,S+=4)o.copy(d[_]).applyMatrix4(g,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var x0=256,mb=3,gb=20,B0=256,z0=16,vb=3,yb=new T,xb=new Fe,Qc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Jc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=yb}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,v=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(xb));let m=new Zr(n,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=v,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(x0,$c(e))}_fromTexture(e,t){e.mapping===cs||e.mapping===Cs?this._setSize(e.image.length===0?x0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Zc(e,!1,!1),n=Math.log2(e)-mb;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Zc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=bb(),this._integrationMaterial=_b());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/z0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-vb)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(B0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Sb());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function bb(){return to("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${B0}u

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
	`)}function _b(){return to("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:z0}},`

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
	`)}function Sb(){return to("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gb}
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
	`)}function Mb(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,u=!1){return f==null?null:u?o(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===Jo||u===Zo)if(e.has(f)){let v=e.get(f).texture;return a(v,f.mapping)}else{let v=f.image;if(v&&v.height>0){let x=new ca(v.height);return x.fromEquirectangularTexture(i,f),e.set(f,x),f.addEventListener("dispose",c),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,v=u===Jo||u===Zo,x=u===cs||u===Cs;if(v||x){let m=t.get(f),p=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new Qc(i)),m=v?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let g=f.image;return v&&g&&g.height>0||x&&g&&l(g)?(n===null&&(n=new Qc(i)),m=v?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,u){return u===Jo?f.mapping=cs:u===Zo&&(f.mapping=Cs),f}function l(f){let u=0,v=6;for(let x=0;x<v;x++)f[x]!==void 0&&u++;return u===v}function c(f){let u=f.target;u.removeEventListener("dispose",c);let v=e.get(u);v!==void 0&&(e.delete(u),v.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let v=t.get(u);v!==void 0&&(t.delete(u),v.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function wb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ni("WebGLRenderer: "+n+" extension not supported."),s}}}function Tb(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(v=>delete s[v]);function a(v){l(v.target)}function l(v){v.index!==null&&e.remove(v.index);for(let m in v.attributes)e.remove(v.attributes[m]);v.removeEventListener("dispose",a),delete s[v.id],o.unregister(v);let x=r.get(v);x&&(e.remove(x),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function c(v,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function h(v){let x=v.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function d(v){let x=v.index,m=v.attributes.position,p=0;if(m===void 0)return;let g=x!==null?x.count:m.count-1,_=m.count>=65535?Qs:Zs,S=new _(Math.ceil(g/3)*6,1),w=S.array;if(x!==null){let y=x.array;p=x.version;for(let M=0,P=0;M<g;M+=3){let C=y[M+0],L=y[M+1],k=y[M+2];w[P++]=C,w[P++]=L,w[P++]=L,w[P++]=k,w[P++]=k,w[P++]=C}}else{p=m.version;for(let y=0,M=0;y<g;y+=3){let P=y+0,C=y+1,L=y+2;w[M++]=P,w[M++]=C,w[M++]=C,w[M++]=L,w[M++]=L,w[M++]=P}}S.version=p;let b=r.get(v);b&&e.remove(b),r.set(v,S)}function f(v){let x=r.get(v);if(x){let m=v.index;m!==null&&x.version<m.version&&d(v)}else d(v);return r.get(v)}function u(){for(let v in s){let x=s[v].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function Ab(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,u){u!==0&&(i.drawElementsInstanced(n,f,r,d*o,u),t.update(f,n,u))}function h(d,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,u);let x=0;for(let m=0;m<u;m++)x+=f[m];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Eb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Xe("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Rb(i,e,t){let n=new WeakMap,s=new Te;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==d){let P=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let u=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],g=a.morphAttributes.color||[],_=0;u===!0&&(_=1),v===!0&&(_=2),x===!0&&(_=3);let S=a.attributes.position.count*_,w=1;S>e.maxTextureSize&&(w=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let b=new Float32Array(S*w*4*d),y=new Fo(b,S,w,d);y.type=un,y.needsUpdate=!0;let M=_*4;for(let C=0;C<d;C++){let L=m[C],k=p[C],N=g[C],B=S*w*4*C;for(let G=0;G<L.count;G++){let D=G*M;u===!0&&(s.fromBufferAttribute(L,G),b[B+D+0]=s.x,b[B+D+1]=s.y,b[B+D+2]=s.z,b[B+D+3]=0),v===!0&&(s.fromBufferAttribute(k,G),b[B+D+4]=s.x,b[B+D+5]=s.y,b[B+D+6]=s.z,b[B+D+7]=0),x===!0&&(s.fromBufferAttribute(N,G),b[B+D+8]=s.x,b[B+D+9]=s.y,b[B+D+10]=s.z,b[B+D+11]=N.itemSize===4?s.w:1)}}f={count:d,texture:y,size:new Ae(S,w)},n.set(a,f),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let v=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Cb(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,f=e.get(c,d);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Pb={[ed]:"LINEAR_TONE_MAPPING",[td]:"REINHARD_TONE_MAPPING",[nd]:"CINEON_TONE_MAPPING",[id]:"ACES_FILMIC_TONE_MAPPING",[rd]:"AGX_TONE_MAPPING",[od]:"NEUTRAL_TONE_MAPPING",[sd]:"CUSTOM_TONE_MAPPING"};function Ib(i,e,t,n,s,r){let o=new Kt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new st;h.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ht([0,2,0,0,2,0],2));let d=new $l({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Je(h,d),u=new Rs(-1,1,1,-1,0,1),v=null,x=null,m=!1,p,g=null,_=[],S=!1,w=performance.now();this.setSize=function(b,y){o.setSize(b,y),a!==null&&a.setSize(b,y),l!==null&&l.setSize(b,y);for(let M=0;M<_.length;M++){let P=_[M];P.setSize&&P.setSize(b,y)}},this.setEffects=function(b){_=b,S=_.length>0&&_[0].isRenderPass===!0;let y=o.width,M=o.height;_.length>0&&a===null&&(a=new Kt(y,M,{type:dn,depthBuffer:!1,stencilBuffer:!1}),l=new Kt(y,M,{type:dn,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&_.some(C=>C.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new qn(y,M),r===!0&&(c.format=Vi,c.type=ir)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let C=0;C<_.length;C++){let L=_[C];L.setSize&&L.setSize(y,M),P&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(b,y){if(m||b.toneMapping===ai&&_.length===0)return!1;if(g=y,y!==null){let M=y.width,P=y.height;(o.width!==M||o.height!==P)&&this.setSize(M,P)}return S===!1&&b.setRenderTarget(o),p=b.toneMapping,b.toneMapping=ai,!0},this.hasRenderPass=function(){return S},this.end=function(b){b.toneMapping=p,m=!0;let y=performance.now(),M=(y-w)/1e3;w=y;let P=o,C=a;for(let L=0;L<_.length;L++){let k=_[L];k.enabled!==!1&&(k.render(b,C,P,M),k.needsSwap!==!1&&(P=C,C=C===a?l:a))}if(v!==b.outputColorSpace||x!==b.toneMapping){v=b.outputColorSpace,x=b.toneMapping,d.defines={},at.getTransfer(v)===_t&&(d.defines.SRGB_TRANSFER="");let L=Pb[x];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,b.setRenderTarget(g),b.render(f,u),g=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var V0=new hn,G0=new qn(1,1),H0=new Vo(1),W0=new Fo,q0=new Xr,X0=new zo,b0=[],_0=[],S0=new Float32Array(16),M0=new Float32Array(9),w0=new Float32Array(4);function no(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=b0[s];if(r===void 0&&(r=new Float32Array(s),b0[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function tn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function nn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function eh(i,e){let t=_0[e];t===void 0&&(t=new Int32Array(e),_0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Lb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Db(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2fv(this.addr,e),nn(t,e)}}function Nb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;i.uniform3fv(this.addr,e),nn(t,e)}}function kb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4fv(this.addr,e),nn(t,e)}}function Fb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;w0.set(n),i.uniformMatrix2fv(this.addr,!1,w0),nn(t,n)}}function Ub(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;M0.set(n),i.uniformMatrix3fv(this.addr,!1,M0),nn(t,n)}}function Ob(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;S0.set(n),i.uniformMatrix4fv(this.addr,!1,S0),nn(t,n)}}function Bb(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function zb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2iv(this.addr,e),nn(t,e)}}function Vb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3iv(this.addr,e),nn(t,e)}}function Gb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4iv(this.addr,e),nn(t,e)}}function Hb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Wb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2uiv(this.addr,e),nn(t,e)}}function qb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3uiv(this.addr,e),nn(t,e)}}function Xb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4uiv(this.addr,e),nn(t,e)}}function th(i){return i.version===0&&(i.compareFunction=gd,i.needsUpdate=!0),i}function $b(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=th(G0):r=V0,t.setTexture2D(e||r,s)}function Yb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||q0,s)}function Kb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=th(H0):r=X0,t.setTextureCube(e||r,s)}function Jb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||W0,s)}function Zb(i){switch(i){case 5126:return Lb;case 35664:return Db;case 35665:return Nb;case 35666:return kb;case 35674:return Fb;case 35675:return Ub;case 35676:return Ob;case 5124:case 35670:return Bb;case 35667:case 35671:return zb;case 35668:case 35672:return Vb;case 35669:case 35673:return Gb;case 5125:return Hb;case 36294:return Wb;case 36295:return qb;case 36296:return Xb;case 35678:case 36198:case 36298:case 36306:case 35682:return $b;case 35679:case 36299:case 36307:return Yb;case 35680:case 36300:case 36308:case 36293:return Kb;case 36289:case 36303:case 36311:case 36292:return Jb}}function Qb(i,e){i.uniform1fv(this.addr,e)}function jb(i,e){let t=no(e,this.size,2);i.uniform2fv(this.addr,t)}function e_(i,e){let t=no(e,this.size,3);i.uniform3fv(this.addr,t)}function t_(i,e){let t=no(e,this.size,4);i.uniform4fv(this.addr,t)}function n_(i,e){let t=no(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function i_(i,e){let t=no(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function s_(i,e){let t=no(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function r_(i,e){i.uniform1iv(this.addr,e)}function o_(i,e){i.uniform2iv(this.addr,e)}function a_(i,e){i.uniform3iv(this.addr,e)}function l_(i,e){i.uniform4iv(this.addr,e)}function c_(i,e){i.uniform1uiv(this.addr,e)}function h_(i,e){i.uniform2uiv(this.addr,e)}function u_(i,e){i.uniform3uiv(this.addr,e)}function d_(i,e){i.uniform4uiv(this.addr,e)}function f_(i,e,t){let n=this.cache,s=e.length,r=eh(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=th(G0):o=V0;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function p_(i,e,t){let n=this.cache,s=e.length,r=eh(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||q0,r[o])}function m_(i,e,t){let n=this.cache,s=e.length,r=eh(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=th(H0):o=X0;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function g_(i,e,t){let n=this.cache,s=e.length,r=eh(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||W0,r[o])}function v_(i){switch(i){case 5126:return Qb;case 35664:return jb;case 35665:return e_;case 35666:return t_;case 35674:return n_;case 35675:return i_;case 35676:return s_;case 5124:case 35670:return r_;case 35667:case 35671:return o_;case 35668:case 35672:return a_;case 35669:case 35673:return l_;case 5125:return c_;case 36294:return h_;case 36295:return u_;case 36296:return d_;case 35678:case 36198:case 36298:case 36306:case 35682:return f_;case 35679:case 36299:case 36307:return p_;case 35680:case 36300:case 36308:case 36293:return m_;case 36289:case 36303:case 36311:case 36292:return g_}}var Ad=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Zb(t.type)}},Ed=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=v_(t.type)}},Rd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Md=/(\w+)(\])?(\[|\.)?/g;function T0(i,e){i.seq.push(e),i.map[e.id]=e}function y_(i,e,t){let n=i.name,s=n.length;for(Md.lastIndex=0;;){let r=Md.exec(n),o=Md.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){T0(t,c===void 0?new Ad(a,i,e):new Ed(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Rd(a),T0(t,d)),t=d}}}var eo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);y_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function A0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var x_=37297,b_=0;function __(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var E0=new Oe;function S_(i){at._getMatrix(E0,at.workingColorSpace,i);let e=`mat3( ${E0.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(i)){case Do:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function R0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+__(i.getShaderSource(e),a)}else return r}function M_(i,e){let t=S_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var w_={[ed]:"Linear",[td]:"Reinhard",[nd]:"Cineon",[id]:"ACESFilmic",[rd]:"AgX",[od]:"Neutral",[sd]:"Custom"};function T_(i,e){let t=w_[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Kc=new T;function A_(){at.getLuminanceCoefficients(Kc);let i=Kc.x.toFixed(4),e=Kc.y.toFixed(4),t=Kc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function E_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(la).join(`
`)}function R_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function C_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function la(i){return i!==""}function C0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function P0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var P_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cd(i){return i.replace(P_,I_)}function I_(i,e){let t=et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Cd(t)}var L_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function I0(i){return i.replace(L_,D_)}function D_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function L0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var N_={[Yo]:"SHADOWMAP_TYPE_PCF",[Qr]:"SHADOWMAP_TYPE_VSM"};function k_(i){return N_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var F_={[Cs]:"ENVMAP_MODE_REFRACTION"};function U_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":F_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var O_={[ju]:"ENVMAP_BLENDING_MULTIPLY",[Jp]:"ENVMAP_BLENDING_MIX",[Zp]:"ENVMAP_BLENDING_ADD"};function B_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":O_[i.combine]||"ENVMAP_BLENDING_NONE"}function z_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=k_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=U_(t),d=B_(t),f=E_(t),u=R_(r),v=s.createProgram(),x,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(la).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(la).join(`
`),m.length>0&&(m+=`
`)):(x=[L0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(la).join(`
`),m=[L0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ai?"#define TONE_MAPPING":"",t.toneMapping!==ai?et.tonemapping_pars_fragment:"",t.toneMapping!==ai?T_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,M_("linearToOutputTexel",t.outputColorSpace),A_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(la).join(`
`)),o=Cd(o),o=C0(o,t),o=P0(o,t),a=Cd(a),a=C0(a,t),a=P0(a,t),o=I0(o),a=I0(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===ut?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ut?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let g=p+x+o,_=p+m+a,S=A0(s,s.VERTEX_SHADER,g),w=A0(s,s.FRAGMENT_SHADER,_);s.attachShader(v,S),s.attachShader(v,w),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function b(C){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(v)||"",k=s.getShaderInfoLog(S)||"",N=s.getShaderInfoLog(w)||"",B=L.trim(),G=k.trim(),D=N.trim(),U=!0,H=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,S,w);else{let V=R0(s,S,"vertex"),j=R0(s,w,"fragment");Xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+V+`
`+j)}else B!==""?Ge("WebGLProgram: Program Info Log:",B):(G===""||D==="")&&(H=!1);H&&(C.diagnostics={runnable:U,programLog:B,vertexShader:{log:G,prefix:x},fragmentShader:{log:D,prefix:m}})}s.deleteShader(S),s.deleteShader(w),y=new eo(s,v),M=C_(s,v)}let y;this.getUniforms=function(){return y===void 0&&b(this),y};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(v,x_)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=b_++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=w,this}var V_=0,Pd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Id(e),t.set(e,n)),n}},Id=class{constructor(e){this.id=V_++,this.code=e,this.usedTimes=0}};function G_(i){return i===Is||i===na||i===ia}function H_(i,e,t,n,s,r){let o=new Uo,a=new Pd,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(y){return l.add(y),y===0?"uv":`uv${y}`}function v(y,M,P,C,L,k){let N=C.fog,B=L.geometry,G=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?C.environment:null,D=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,U=e.get(y.envMap||G,D),H=f[y.type],V=n.precision;y.precision!==null&&(V=n.getMaxPrecision(y.precision),V!==y.precision&&Ge("WebGLProgram.getParameters:",y.precision,"not supported, using",V,"instead."));let j=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ce=j!==void 0?j.length:0,J=0;B.morphAttributes.position!==void 0&&(J=1),B.morphAttributes.normal!==void 0&&(J=2),B.morphAttributes.color!==void 0&&(J=3);let le,$,ue,xe;if(H){let _e=Hi[H];le=_e.vertexShader,$=_e.fragmentShader}else{le=y.vertexShader,$=y.fragmentShader;let _e=a.getVertexShaderStage(y),Qe=a.getFragmentShaderStage(y);a.update(y,_e,Qe),ue=_e.id,xe=Qe.id}let we=i.getRenderTarget(),se=i.state.buffers.depth.getReversed(),Ne=L.isInstancedMesh===!0,pt=L.isBatchedMesh===!0,Ue=!!y.map,nt=!!y.matcap,Tt=!!U,tt=Tt&&U.isPMREMTexture===!0,Qt=!!y.aoMap,Ct=!!y.lightMap,Pn=!!y.bumpMap&&y.wireframe===!1,yt=!!y.normalMap,On=!!y.displacementMap,qt=!!y.emissiveMap,xt=!!y.metalnessMap,Et=!!y.roughnessMap,mt=y.anisotropy>0,z=y.clearcoat>0,an=y.diffuseRoughness>0,bt=y.dispersion>0,Ft=y.retroreflectivity>0,pe=y.iridescence>0,jt=y.sheen>0,We=y.transmission>0,Ye=mt&&!!y.anisotropyMap,I=z&&!!y.clearcoatMap,E=z&&!!y.clearcoatNormalMap,W=z&&!!y.clearcoatRoughnessMap,re=an&&!!y.diffuseRoughnessMap,ie=pe&&!!y.iridescenceMap,de=pe&&!!y.iridescenceThicknessMap,me=jt&&!!y.sheenColorMap,ee=jt&&!!y.sheenRoughnessMap,te=!!y.specularMap,fe=!!y.specularColorMap,Re=!!y.specularIntensityMap,F=We&&!!y.transmissionMap,Z=We&&!!y.thicknessMap,oe=!!y.gradientMap,he=!!y.alphaMap,ye=y.alphaTest>0,be=!!y.alphaHash,qe=!!y.extensions,ae=ai;y.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(ae=i.toneMapping);let Ze=tt?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,ke={shaderID:H,shaderType:y.type,shaderName:y.name,vertexShader:le,fragmentShader:$,defines:y.defines,customVertexShaderID:ue,customFragmentShaderID:xe,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:V,batching:pt,batchingColor:pt&&L._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&L.instanceColor!==null,instancingMorph:Ne&&L.morphTexture!==null,outputColorSpace:we===null?i.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Ue,matcap:nt,envMap:Tt,envMapMode:Tt&&U.mapping,envMapPMREM:tt,envMapMaxLod:tt?Ze.length-1:null,envMapSize:tt?Ze[0].width:null,aoMap:Qt,lightMap:Ct,bumpMap:Pn,normalMap:yt,displacementMap:On,emissiveMap:qt,normalMapObjectSpace:yt&&y.normalMapType===e0,normalMapTangentSpace:yt&&y.normalMapType===md,packedNormalMap:yt&&y.normalMapType===md&&G_(y.normalMap.format),metalnessMap:xt,roughnessMap:Et,anisotropy:mt,anisotropyMap:Ye,clearcoat:z,clearcoatMap:I,clearcoatNormalMap:E,clearcoatRoughnessMap:W,diffuseRoughness:an,diffuseRoughnessMap:re,dispersion:bt,retroreflection:Ft,iridescence:pe,iridescenceMap:ie,iridescenceThicknessMap:de,sheen:jt,sheenColorMap:me,sheenRoughnessMap:ee,specularMap:te,specularColorMap:fe,specularIntensityMap:Re,transmission:We,transmissionMap:F,thicknessMap:Z,gradientMap:oe,opaque:y.transparent===!1&&y.blending===zi&&y.alphaToCoverage===!1,alphaMap:he,alphaTest:ye,alphaHash:be,combine:y.combine,mapUv:Ue&&u(y.map.channel),aoMapUv:Qt&&u(y.aoMap.channel),lightMapUv:Ct&&u(y.lightMap.channel),bumpMapUv:Pn&&u(y.bumpMap.channel),normalMapUv:yt&&u(y.normalMap.channel),displacementMapUv:On&&u(y.displacementMap.channel),emissiveMapUv:qt&&u(y.emissiveMap.channel),metalnessMapUv:xt&&u(y.metalnessMap.channel),roughnessMapUv:Et&&u(y.roughnessMap.channel),anisotropyMapUv:Ye&&u(y.anisotropyMap.channel),clearcoatMapUv:I&&u(y.clearcoatMap.channel),clearcoatNormalMapUv:E&&u(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&u(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&u(y.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&u(y.iridescenceMap.channel),iridescenceThicknessMapUv:de&&u(y.iridescenceThicknessMap.channel),sheenColorMapUv:me&&u(y.sheenColorMap.channel),sheenRoughnessMapUv:ee&&u(y.sheenRoughnessMap.channel),specularMapUv:te&&u(y.specularMap.channel),specularColorMapUv:fe&&u(y.specularColorMap.channel),specularIntensityMapUv:Re&&u(y.specularIntensityMap.channel),transmissionMapUv:F&&u(y.transmissionMap.channel),thicknessMapUv:Z&&u(y.thicknessMap.channel),alphaMapUv:he&&u(y.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(yt||mt),vertexNormals:!!B.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!B.attributes.uv&&(Ue||he),fog:!!N,useFog:y.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||B.attributes.normal===void 0&&yt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:se,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:J,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(_e=>_e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ae,decodeVideoTexture:Ue&&y.map.isVideoTexture===!0&&at.getTransfer(y.map.colorSpace)===_t,decodeVideoTextureEmissive:qt&&y.emissiveMap.isVideoTexture===!0&&at.getTransfer(y.emissiveMap.colorSpace)===_t,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Gt,flipSided:y.side===Jt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:qe&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&y.extensions.multiDraw===!0||pt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ke.vertexUv1s=l.has(1),ke.vertexUv2s=l.has(2),ke.vertexUv3s=l.has(3),l.clear(),ke}function x(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let P in y.defines)M.push(P),M.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(m(M,y),p(M,y)),M.push(y.customProgramCacheKey),M.join()}function m(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapPMREM),y.push(M.envMapMaxLod),y.push(M.envMapSize),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.diffuseRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.numSunLights),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numSunLightShadows),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbeGrids),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function p(y,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function g(y){let M=f[y.type],P;if(M){let C=Hi[M];P=f0.clone(C.uniforms)}else P=y.uniforms;return P}function _(y,M){let P=h.get(M);return P!==void 0?++P.usedTimes:(P=new z_(i,M,y,s),c.push(P),h.set(M,P)),P}function S(y){if(--y.usedTimes===0){let M=c.indexOf(y);c[M]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function w(y){a.remove(y)}function b(){a.dispose()}return{getParameters:v,getProgramCacheKey:x,getUniforms:g,acquireProgram:_,releaseProgram:S,releaseShaderCache:w,programs:c,dispose:b}}function W_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function q_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function D0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function N0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function a(f,u,v,x,m,p){let g=i[e];return g===void 0?(g={id:f.id,object:f,geometry:u,material:v,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:p},i[e]=g):(g.id=f.id,g.object=f,g.geometry=u,g.material=v,g.materialVariant=o(f),g.groupOrder=x,g.renderOrder=f.renderOrder,g.z=m,g.group=p),e++,g}function l(f,u,v,x,m,p,g){g.reversedDepth===!0&&(m=-m);let _=a(f,u,v,x,m,p);v.transmission>0?n.push(_):v.transparent===!0?s.push(_):t.push(_)}function c(f,u,v,x,m,p){let g=a(f,u,v,x,m,p);v.transmission>0?n.unshift(g):v.transparent===!0?s.unshift(g):t.unshift(g)}function h(f,u){t.length>1&&t.sort(f||q_),n.length>1&&n.sort(u||D0),s.length>1&&s.sort(u||D0)}function d(){for(let f=e,u=i.length;f<u;f++){let v=i[f];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function X_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new N0,i.set(n,[o])):s>=r.length?(o=new N0,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function $_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new T,color:new Fe};break;case"SpotLight":t={position:new T,direction:new T,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new T,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new T,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new T,halfWidth:new T,halfHeight:new T};break}return i[e.id]=t,t}}}function Y_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var K_=0;function J_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Z_(i){let e=new $_,t=Y_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new T,r=new Ce,o=new Ce;function a(c){let h=0,d=0,f=0,u=0,v=0,x=0,m=0,p=0,g=0,_=0,S=0,w=0,b=0,y=0,M=0,P=0;c.sort(J_);for(let L=0,k=c.length;L<k;L++){let N=c[L],B=N.color,G=N.intensity,D=N.distance,U=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Is?U=N.shadow.map.texture:U=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=B.r*G,d+=B.g*G,f+=B.b*G;else if(N.isSunLight){let H=e.get(N);if(H.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let V=N.shadow,j=t.get(N);j.shadowIntensity=V.intensity,j.shadowBias=V.bias,j.shadowNormalBias=V.normalBias,j.shadowRadius=V.radius,j.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[v]=j,n.sunShadowMap[v]=U;let ce=V.getViewportCount();for(let J=0;J<ce;J++)n.sunShadowMatrix[x+J]=V.getMatrix(J),n.sunShadowCascade[x+J]=V._cascadeData[J];x+=ce,v++}n.sun[u]=H,u++}else if(N.isDirectionalLight){let H=e.get(N);if(H.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let V=N.shadow,j=t.get(N);j.shadowIntensity=V.intensity,j.shadowBias=V.bias,j.shadowNormalBias=V.normalBias,j.shadowRadius=V.radius,j.shadowMapSize=V.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=U,n.directionalShadowMatrix[m]=N.shadow.matrix,w++}n.directional[m]=H,m++}else if(N.isSpotLight){let H=e.get(N);H.position.setFromMatrixPosition(N.matrixWorld),H.color.copy(B).multiplyScalar(G),H.distance=D,H.coneCos=Math.cos(N.angle),H.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),H.decay=N.decay,n.spot[g]=H;let V=N.shadow;if(N.map&&(n.spotLightMap[M]=N.map,M++,V.updateMatrices(N),N.castShadow&&P++),n.spotLightMatrix[g]=V.matrix,N.castShadow){let j=t.get(N);j.shadowIntensity=V.intensity,j.shadowBias=V.bias,j.shadowNormalBias=V.normalBias,j.shadowRadius=V.radius,j.shadowMapSize=V.mapSize,n.spotShadow[g]=j,n.spotShadowMap[g]=U,y++}g++}else if(N.isRectAreaLight){let H=e.get(N);H.color.copy(B).multiplyScalar(G),H.halfWidth.set(N.width*.5,0,0),H.halfHeight.set(0,N.height*.5,0),n.rectArea[_]=H,_++}else if(N.isPointLight){let H=e.get(N);if(H.color.copy(N.color).multiplyScalar(N.intensity),H.distance=N.distance,H.decay=N.decay,N.castShadow){let V=N.shadow,j=t.get(N);j.shadowIntensity=V.intensity,j.shadowBias=V.bias,j.shadowNormalBias=V.normalBias,j.shadowRadius=V.radius,j.shadowMapSize=V.mapSize,j.shadowCameraNear=V.camera.near,j.shadowCameraFar=V.camera.far,n.pointShadow[p]=j,n.pointShadowMap[p]=U,n.pointShadowMatrix[p]=N.shadow.matrix,b++}n.point[p]=H,p++}else if(N.isHemisphereLight){let H=e.get(N);H.skyColor.copy(N.color).multiplyScalar(G),H.groundColor.copy(N.groundColor).multiplyScalar(G),n.hemi[S]=H,S++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let C=n.hash;(C.sunLength!==u||C.directionalLength!==m||C.pointLength!==p||C.spotLength!==g||C.rectAreaLength!==_||C.hemiLength!==S||C.numSunShadows!==v||C.numDirectionalShadows!==w||C.numPointShadows!==b||C.numSpotShadows!==y||C.numSpotMaps!==M)&&(n.sun.length=u,n.directional.length=m,n.spot.length=g,n.rectArea.length=_,n.point.length=p,n.hemi.length=S,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+M-P,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=P,C.sunLength=u,C.directionalLength=m,C.pointLength=p,C.spotLength=g,C.rectAreaLength=_,C.hemiLength=S,C.numSunShadows=v,C.numDirectionalShadows=w,C.numPointShadows=b,C.numSpotShadows=y,C.numSpotMaps=M,n.version=K_++)}function l(c,h){let d=0,f=0,u=0,v=0,x=0,m=0,p=h.matrixWorldInverse;for(let g=0,_=c.length;g<_;g++){let S=c[g];if(S.isSunLight){let w=n.sun[d];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(p),d++}else if(S.isDirectionalLight){let w=n.directional[f];w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),f++}else if(S.isSpotLight){let w=n.spot[v];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),v++}else if(S.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),o.identity(),r.copy(S.matrixWorld),r.premultiply(p),o.extractRotation(r),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),x++}else if(S.isPointLight){let w=n.point[u];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),u++}else if(S.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:n}}function k0(i){let e=new Z_(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):t.push(d)}function a(d){n.push(d)}function l(){e.setup(t),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Q_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new k0(i),e.set(s,[a])):r>=o.length?(a=new k0(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var j_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e2=`uniform sampler2D shadow_pass;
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
}`,t2=[new T(1,0,0),new T(-1,0,0),new T(0,1,0),new T(0,-1,0),new T(0,0,1),new T(0,0,-1)],n2=[new T(0,-1,0),new T(0,-1,0),new T(0,0,1),new T(0,0,-1),new T(0,-1,0),new T(0,-1,0)],F0=new Ce,aa=new T,wd=new T;function i2(i,e,t){let n=new js,s=new Ae,r=new Ae,o=new Te,a=new Yl,l=new Kl,c={},h=t.maxTextureSize,d={[Bi]:Jt,[Jt]:Bi,[Gt]:Gt},f=new je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:j_,fragmentShader:e2}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let v=new st;v.setAttribute("position",new Ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Je(v,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yo;let p=this.type;this.render=function(b,y,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Dp&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Yo);let P=i.getRenderTarget(),C=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),k=i.state;k.setBlending(ls),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let N=p!==this.type;N&&y.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(G=>G.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,G=b.length;B<G;B++){let D=b[B],U=D.shadow;if(U===void 0){Ge("WebGLShadowMap:",D,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let H=U.getFrameExtents();s.multiply(H),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,U.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=V,U.map===null||N===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Qr){if(D.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Kt(s.x,s.y,{format:Is,type:dn,minFilter:St,magFilter:St,generateMipmaps:!1}),U.map.texture.name=D.name+".shadowMap",U.map.depthTexture=new qn(s.x,s.y,un),U.map.depthTexture.name=D.name+".shadowMapDepth",U.map.depthTexture.format=ki,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Dt,U.map.depthTexture.magFilter=Dt}else D.isPointLight?(U.map=new ca(s.x),U.map.depthTexture=new Vo(s.x,$n)):(U.map=new Kt(s.x,s.y),U.map.depthTexture=new qn(s.x,s.y,$n)),U.map.depthTexture.name=D.name+".shadowMap",U.map.depthTexture.format=ki,this.type===Yo?(U.map.depthTexture.compareFunction=V?ra:sa,U.map.depthTexture.minFilter=St,U.map.depthTexture.magFilter=St):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Dt,U.map.depthTexture.magFilter=Dt);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let j=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();D.isPointLight!==!0&&U.updateMatrices(D,M);let ce=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:M.layers;for(let J=0;J<j;J++){let le=U.getCamera(J);if(D.isPointLight){let $=U.camera,ue=U.matrix,xe=D.distance||$.far;xe!==$.far&&($.far=xe,$.updateProjectionMatrix()),aa.setFromMatrixPosition(D.matrixWorld),$.position.copy(aa),wd.copy($.position),wd.add(t2[J]),$.up.copy(n2[J]),$.lookAt(wd),$.updateMatrixWorld(),ue.makeTranslation(-aa.x,-aa.y,-aa.z),F0.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),U._frustum.setFromProjectionMatrix(F0,$.coordinateSystem,$.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,J),i.clear();else{J===0&&(i.setRenderTarget(U.map),i.clear());let $=U.getViewport(J);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),k.viewport(o)}n=U.getFrustum(J),S(y,M,le,D,ce,this.type)}U.isPointLightShadow!==!0&&this.type===Qr&&g(U,M),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(P,C,L)};function g(b,y){let M=e.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null?b.mapPass=new Kt(s.x,s.y,{format:Is,type:dn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(y,null,M,f,x,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(y,null,M,u,x,null)}function _(b,y,M,P){let C=null,L=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)C=L;else if(C=M.isPointLight===!0?l:a,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let k=C.uuid,N=y.uuid,B=c[k];B===void 0&&(B={},c[k]=B);let G=B[N];G===void 0&&(G=C.clone(),B[N]=G,y.addEventListener("dispose",w)),C=G}if(C.visible=y.visible,C.wireframe=y.wireframe,P===Qr?C.side=y.shadowSide!==null?y.shadowSide:y.side:C.side=y.shadowSide!==null?y.shadowSide:d[y.side],C.alphaMap=y.alphaMap,C.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,C.map=y.map,C.clipShadows=y.clipShadows,C.clippingPlanes=y.clippingPlanes,C.clipIntersection=y.clipIntersection,C.displacementMap=y.displacementMap,C.displacementScale=y.displacementScale,C.displacementBias=y.displacementBias,C.wireframeLinewidth=y.wireframeLinewidth,C.linewidth=y.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let k=i.properties.get(C);k.light=M}return C}function S(b,y,M,P,C,L){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===Qr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);let B=e.update(b),G=b.material;if(Array.isArray(G)){let D=B.groups;for(let U=0,H=D.length;U<H;U++){let V=D[U],j=G[V.materialIndex];if(j&&j.visible){let ce=_(b,j,P,L);b.onBeforeShadow(i,b,y,M,B,ce,V),i.renderBufferDirect(M,null,B,ce,b,V),b.onAfterShadow(i,b,y,M,B,ce,V)}}}else if(G.visible){let D=_(b,G,P,L);b.onBeforeShadow(i,b,y,M,B,D,null),i.renderBufferDirect(M,null,B,D,b,null),b.onAfterShadow(i,b,y,M,B,D,null)}}let N=b.children;for(let B=0,G=N.length;B<G;B++)S(N[B],y,M,P,C,L)}function w(b){b.target.removeEventListener("dispose",w);for(let M in c){let P=c[M],C=b.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function s2(i,e){function t(){let F=!1,Z=new Te,oe=null,he=new Te(0,0,0,0);return{setMask:function(ye){oe!==ye&&!F&&(i.colorMask(ye,ye,ye,ye),oe=ye)},setLocked:function(ye){F=ye},setClear:function(ye,be,qe,ae,Ze){Ze===!0&&(ye*=ae,be*=ae,qe*=ae),Z.set(ye,be,qe,ae),he.equals(Z)===!1&&(i.clearColor(ye,be,qe,ae),he.copy(Z))},reset:function(){F=!1,oe=null,he.set(-1,0,0,0)}}}function n(){let F=!1,Z=!1,oe=null,he=null,ye=null;return{setReversed:function(be){if(Z!==be){let qe=e.get("EXT_clip_control");be?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),Z=be;let ae=ye;ye=null,this.setClear(ae)}},getReversed:function(){return Z},setTest:function(be){be?se(i.DEPTH_TEST):Ne(i.DEPTH_TEST)},setMask:function(be){oe!==be&&!F&&(i.depthMask(be),oe=be)},setFunc:function(be){if(Z&&(be=u0[be]),he!==be){switch(be){case Cl:i.depthFunc(i.NEVER);break;case Pl:i.depthFunc(i.ALWAYS);break;case Il:i.depthFunc(i.LESS);break;case Hr:i.depthFunc(i.LEQUAL);break;case Ll:i.depthFunc(i.EQUAL);break;case Dl:i.depthFunc(i.GEQUAL);break;case Nl:i.depthFunc(i.GREATER);break;case kl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=be}},setLocked:function(be){F=be},setClear:function(be){ye!==be&&(ye=be,Z&&(be=1-be),i.clearDepth(be))},reset:function(){F=!1,oe=null,he=null,ye=null,Z=!1}}}function s(){let F=!1,Z=null,oe=null,he=null,ye=null,be=null,qe=null,ae=null,Ze=null;return{setTest:function(ke){F||(ke?se(i.STENCIL_TEST):Ne(i.STENCIL_TEST))},setMask:function(ke){Z!==ke&&!F&&(i.stencilMask(ke),Z=ke)},setFunc:function(ke,_e,Qe){(oe!==ke||he!==_e||ye!==Qe)&&(i.stencilFunc(ke,_e,Qe),oe=ke,he=_e,ye=Qe)},setOp:function(ke,_e,Qe){(be!==ke||qe!==_e||ae!==Qe)&&(i.stencilOp(ke,_e,Qe),be=ke,qe=_e,ae=Qe)},setLocked:function(ke){F=ke},setClear:function(ke){Ze!==ke&&(i.clearStencil(ke),Ze=ke)},reset:function(){F=!1,Z=null,oe=null,he=null,ye=null,be=null,qe=null,ae=null,Ze=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},d={},f={},u=new WeakMap,v=[],x=null,m=!1,p=null,g=null,_=null,S=null,w=null,b=null,y=null,M=new Fe(0,0,0),P=0,C=!1,L=null,k=null,N=null,B=null,G=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,H=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(V)[1]),U=H>=1):V.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),U=H>=2);let j=null,ce={},J=i.getParameter(i.SCISSOR_BOX),le=i.getParameter(i.VIEWPORT),$=new Te().fromArray(J),ue=new Te().fromArray(le);function xe(F,Z,oe,he){let ye=new Uint8Array(4),be=i.createTexture();i.bindTexture(F,be),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qe=0;qe<oe;qe++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(Z+qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return be}let we={};we[i.TEXTURE_2D]=xe(i.TEXTURE_2D,i.TEXTURE_2D,1),we[i.TEXTURE_CUBE_MAP]=xe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[i.TEXTURE_2D_ARRAY]=xe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),we[i.TEXTURE_3D]=xe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),se(i.DEPTH_TEST),o.setFunc(Hr),yt(!1),On(Ku),se(i.CULL_FACE),Ct(ls);function se(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function Ne(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function pt(F,Z){return F===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===Z&&f[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),f[i.DRAW_FRAMEBUFFER]=Z,f[i.READ_FRAMEBUFFER]=Z,!0):f[F]===Z?!1:(i.bindFramebuffer(F,Z),f[F]=Z,!0)}function Ue(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),f[F]||null}function nt(F,Z){let oe=v,he=!1;if(F){oe=u.get(Z),oe===void 0&&(oe=[],u.set(Z,oe));let ye=F.textures;if(oe.length!==ye.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let be=0,qe=ye.length;be<qe;be++)oe[be]=i.COLOR_ATTACHMENT0+be;oe.length=ye.length,he=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,he=!0);he&&i.drawBuffers(oe)}function Tt(F){return x!==F?(i.useProgram(F),x=F,!0):!1}let tt={[nr]:i.FUNC_ADD,[Np]:i.FUNC_SUBTRACT,[kp]:i.FUNC_REVERSE_SUBTRACT};tt[Fp]=i.MIN,tt[Up]=i.MAX;let Qt={[Op]:i.ZERO,[lc]:i.ONE,[Bp]:i.SRC_COLOR,[Qu]:i.SRC_ALPHA,[qp]:i.SRC_ALPHA_SATURATE,[Hp]:i.DST_COLOR,[Vp]:i.DST_ALPHA,[zp]:i.ONE_MINUS_SRC_COLOR,[Ko]:i.ONE_MINUS_SRC_ALPHA,[Wp]:i.ONE_MINUS_DST_COLOR,[Gp]:i.ONE_MINUS_DST_ALPHA,[Xp]:i.CONSTANT_COLOR,[$p]:i.ONE_MINUS_CONSTANT_COLOR,[Yp]:i.CONSTANT_ALPHA,[Kp]:i.ONE_MINUS_CONSTANT_ALPHA};function Ct(F,Z,oe,he,ye,be,qe,ae,Ze,ke){if(F===ls){m===!0&&(Ne(i.BLEND),m=!1);return}if(m===!1&&(se(i.BLEND),m=!0),F!==ac){if(F!==p||ke!==C){if((g!==nr||w!==nr)&&(i.blendEquation(i.FUNC_ADD),g=nr,w=nr),ke)switch(F){case zi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cn:i.blendFunc(i.ONE,i.ONE);break;case Ju:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xe("WebGLState: Invalid blending: ",F);break}else switch(F){case zi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ju:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zu:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",F);break}_=null,S=null,b=null,y=null,M.set(0,0,0),P=0,p=F,C=ke}return}ye=ye||Z,be=be||oe,qe=qe||he,(Z!==g||ye!==w)&&(i.blendEquationSeparate(tt[Z],tt[ye]),g=Z,w=ye),(oe!==_||he!==S||be!==b||qe!==y)&&(i.blendFuncSeparate(Qt[oe],Qt[he],Qt[be],Qt[qe]),_=oe,S=he,b=be,y=qe),(ae.equals(M)===!1||Ze!==P)&&(i.blendColor(ae.r,ae.g,ae.b,Ze),M.copy(ae),P=Ze),p=F,C=!1}function Pn(F,Z){F.side===Gt?Ne(i.CULL_FACE):se(i.CULL_FACE);let oe=F.side===Jt;Z&&(oe=!oe),yt(oe),F.blending===zi&&F.transparent===!1?Ct(ls):Ct(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let he=F.stencilWrite;a.setTest(he),he&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),xt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):Ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function yt(F){L!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),L=F)}function On(F){F!==Ip?(se(i.CULL_FACE),F!==k&&(F===Ku?i.cullFace(i.BACK):F===Lp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ne(i.CULL_FACE),k=F}function qt(F){F!==N&&(U&&i.lineWidth(F),N=F)}function xt(F,Z,oe){F?(se(i.POLYGON_OFFSET_FILL),(B!==Z||G!==oe)&&(B=Z,G=oe,o.getReversed()&&(Z=-Z,oe=-oe),i.polygonOffset(Z,oe))):Ne(i.POLYGON_OFFSET_FILL)}function Et(F){F?se(i.SCISSOR_TEST):Ne(i.SCISSOR_TEST)}function mt(F){F===void 0&&(F=i.TEXTURE0+D-1),j!==F&&(i.activeTexture(F),j=F)}function z(F,Z,oe){oe===void 0&&(j===null?oe=i.TEXTURE0+D-1:oe=j);let he=ce[oe];he===void 0&&(he={type:void 0,texture:void 0},ce[oe]=he),(he.type!==F||he.texture!==Z)&&(j!==oe&&(i.activeTexture(oe),j=oe),i.bindTexture(F,Z||we[F]),he.type=F,he.texture=Z)}function an(){let F=ce[j];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function bt(){try{i.compressedTexImage2D(...arguments)}catch(F){Xe("WebGLState:",F)}}function Ft(){try{i.compressedTexImage3D(...arguments)}catch(F){Xe("WebGLState:",F)}}function pe(){try{i.texSubImage2D(...arguments)}catch(F){Xe("WebGLState:",F)}}function jt(){try{i.texSubImage3D(...arguments)}catch(F){Xe("WebGLState:",F)}}function We(){try{i.compressedTexSubImage2D(...arguments)}catch(F){Xe("WebGLState:",F)}}function Ye(){try{i.compressedTexSubImage3D(...arguments)}catch(F){Xe("WebGLState:",F)}}function I(){try{i.texStorage2D(...arguments)}catch(F){Xe("WebGLState:",F)}}function E(){try{i.texStorage3D(...arguments)}catch(F){Xe("WebGLState:",F)}}function W(){try{i.texImage2D(...arguments)}catch(F){Xe("WebGLState:",F)}}function re(){try{i.texImage3D(...arguments)}catch(F){Xe("WebGLState:",F)}}function ie(F){return d[F]!==void 0?d[F]:i.getParameter(F)}function de(F,Z){d[F]!==Z&&(i.pixelStorei(F,Z),d[F]=Z)}function me(F){$.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),$.copy(F))}function ee(F){ue.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),ue.copy(F))}function te(F,Z){let oe=c.get(Z);oe===void 0&&(oe=new WeakMap,c.set(Z,oe));let he=oe.get(F);he===void 0&&(he=i.getUniformBlockIndex(Z,F.name),i.uniformBlockBinding(Z,he,he),oe.set(F,he))}function fe(F,Z,oe){let ye=c.get(Z).get(F);l[ye]!==oe&&(i.bindBufferBase(i.UNIFORM_BUFFER,ye,oe),l[ye]=oe)}function Re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},j=null,ce={},f={},l={},u=new WeakMap,v=[],x=null,m=!1,p=null,g=null,_=null,S=null,w=null,b=null,y=null,M=new Fe(0,0,0),P=0,C=!1,L=null,k=null,N=null,B=null,G=null,$.set(0,0,i.canvas.width,i.canvas.height),ue.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:se,disable:Ne,bindFramebuffer:pt,getBoundFramebuffer:Ue,drawBuffers:nt,useProgram:Tt,setBlending:Ct,setMaterial:Pn,setFlipSided:yt,setCullFace:On,setLineWidth:qt,setPolygonOffset:xt,setScissorTest:Et,activeTexture:mt,bindTexture:z,unbindTexture:an,compressedTexImage2D:bt,compressedTexImage3D:Ft,texImage2D:W,texImage3D:re,pixelStorei:de,getParameter:ie,updateUBOMapping:te,uniformBlockBinding:fe,texStorage2D:I,texStorage3D:E,texSubImage2D:pe,texSubImage3D:jt,compressedTexSubImage2D:We,compressedTexSubImage3D:Ye,scissor:me,viewport:ee,reset:Re}}function r2(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ae,h=new WeakMap,d=new Set,f,u=new WeakMap,v=new Set,x=new FinalizationRegistry(I=>v.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,E){return m?new OffscreenCanvas(I,E):ko("canvas")}function g(I,E,W){let re=1,ie=Ye(I);if((ie.width>W||ie.height>W)&&(re=W/Math.max(ie.width,ie.height)),re<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let de=Math.floor(re*ie.width),me=Math.floor(re*ie.height);f===void 0&&(f=p(de,me));let ee=E?p(de,me):f;return ee.width=de,ee.height=me,ee.getContext("2d").drawImage(I,0,0,de,me),Ge("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+de+"x"+me+")."),ee}else return"data"in I&&Ge("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),I;return I}function _(I){return I.type===un&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function S(I){i.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(I,E,W,re,ie,de=!1){if(I!==null){if(i[I]!==void 0)return i[I];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let me;re&&(me=e.get("EXT_texture_norm16"),me||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=E;if(E===i.RED&&(W===i.FLOAT&&(ee=i.R32F),W===i.HALF_FLOAT&&(ee=i.R16F),W===i.UNSIGNED_BYTE&&(ee=i.R8),W===i.UNSIGNED_SHORT&&me&&(ee=me.R16_EXT),W===i.SHORT&&me&&(ee=me.R16_SNORM_EXT)),E===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(ee=i.R8UI),W===i.UNSIGNED_SHORT&&(ee=i.R16UI),W===i.UNSIGNED_INT&&(ee=i.R32UI),W===i.BYTE&&(ee=i.R8I),W===i.SHORT&&(ee=i.R16I),W===i.INT&&(ee=i.R32I)),E===i.RG&&(W===i.FLOAT&&(ee=i.RG32F),W===i.HALF_FLOAT&&(ee=i.RG16F),W===i.UNSIGNED_BYTE&&(ee=i.RG8),W===i.UNSIGNED_SHORT&&me&&(ee=me.RG16_EXT),W===i.SHORT&&me&&(ee=me.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(ee=i.RG8UI),W===i.UNSIGNED_SHORT&&(ee=i.RG16UI),W===i.UNSIGNED_INT&&(ee=i.RG32UI),W===i.BYTE&&(ee=i.RG8I),W===i.SHORT&&(ee=i.RG16I),W===i.INT&&(ee=i.RG32I)),E===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),W===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),W===i.UNSIGNED_INT&&(ee=i.RGB32UI),W===i.BYTE&&(ee=i.RGB8I),W===i.SHORT&&(ee=i.RGB16I),W===i.INT&&(ee=i.RGB32I)),E===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),W===i.UNSIGNED_INT&&(ee=i.RGBA32UI),W===i.BYTE&&(ee=i.RGBA8I),W===i.SHORT&&(ee=i.RGBA16I),W===i.INT&&(ee=i.RGBA32I)),E===i.RGB&&(W===i.UNSIGNED_SHORT&&me&&(ee=me.RGB16_EXT),W===i.SHORT&&me&&(ee=me.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),E===i.RGBA){let te=de?Do:at.getTransfer(ie);W===i.FLOAT&&(ee=i.RGBA32F),W===i.HALF_FLOAT&&(ee=i.RGBA16F),W===i.UNSIGNED_BYTE&&(ee=te===_t?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&me&&(ee=me.RGBA16_EXT),W===i.SHORT&&me&&(ee=me.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function y(I,E){let W;return I?E===null||E===$n||E===ir?W=i.DEPTH24_STENCIL8:E===un?W=i.DEPTH32F_STENCIL8:E===jr&&(W=i.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===$n||E===ir?W=i.DEPTH_COMPONENT24:E===un?W=i.DEPTH_COMPONENT32F:E===jr&&(W=i.DEPTH_COMPONENT16),W}function M(I,E){return _(I)===!0||I.isFramebufferTexture&&I.minFilter!==Dt&&I.minFilter!==St?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function P(I){let E=new WeakRef(I);n.get(I).__ref=E,v.add(E),x.register(I,E,E)}function C(I){let E=n.get(I).__ref;E!==void 0&&(v.delete(E),x.unregister(E))}function L(I){N(I.target)}function k(I){B(I.target)}function N(I){I.removeEventListener("dispose",L),C(I),D(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&d.delete(I)}function B(I){I.removeEventListener("dispose",k),C(I),H(I)}function G(){for(let I of v){let E=I.deref();E!==void 0&&(E.isRenderTarget===!0?B(E):N(E))}v.clear(),d.clear()}function D(I){let E=n.get(I);if(E.__webglInit===void 0)return;let W=I.source,re=u.get(W);if(re){let ie=re[E.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&U(I),Object.keys(re).length===0&&u.delete(W)}n.remove(I)}function U(I){let E=n.get(I);i.deleteTexture(E.__webglTexture);let W=I.source,re=u.get(W);delete re[E.__cacheKey],o.memory.textures--}function H(I){let E=n.get(I);E.__depthDisposeCallback&&E.__depthDisposeCallback();let W=I.depthTexture;if(W&&W.renderTarget===I&&N(W),I.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(E.__webglFramebuffer[ie]))for(let de=0;de<E.__webglFramebuffer[ie].length;de++)i.deleteFramebuffer(E.__webglFramebuffer[ie][de]);else i.deleteFramebuffer(E.__webglFramebuffer[ie]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ie])}else{if(Array.isArray(E.__webglFramebuffer))for(let ie=0;ie<E.__webglFramebuffer.length;ie++)i.deleteFramebuffer(E.__webglFramebuffer[ie]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ie=0;ie<E.__webglColorRenderbuffer.length;ie++)E.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ie]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let re=I.textures;for(let ie=0,de=re.length;ie<de;ie++){let me=n.get(re[ie]);me.__webglTexture&&(i.deleteTexture(me.__webglTexture),o.memory.textures--),n.remove(re[ie])}n.remove(I)}let V=0;function j(){V=0}function ce(){return V}function J(I){V=I}function le(){let I=V;return I>=s.maxTextures&&Ge("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,I}function $(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.mipmapsAutoUpdate),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function ue(I,E){let W=n.get(I);if(I.isVideoTexture&&jt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&W.__version!==I.version){let re=I.image;if(re===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{Ct(W,I,E);return}}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+E)}function xe(I,E){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){Ct(W,I,E);return}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+E)}function we(I,E){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){Ct(W,I,E);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+E)}function se(I,E){let W=n.get(I);if(I.version>0&&W.__version!==I.version){Pn(W,I,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+E)}let Ne={[ns]:i.REPEAT,[Dn]:i.CLAMP_TO_EDGE,[Fl]:i.MIRRORED_REPEAT},pt={[Dt]:i.NEAREST,[cc]:i.NEAREST_MIPMAP_NEAREST,[ld]:i.NEAREST_MIPMAP_LINEAR,[St]:i.LINEAR,[Qp]:i.LINEAR_MIPMAP_NEAREST,[li]:i.LINEAR_MIPMAP_LINEAR},Ue={[n0]:i.NEVER,[gd]:i.ALWAYS,[i0]:i.LESS,[sa]:i.LEQUAL,[s0]:i.EQUAL,[ra]:i.GEQUAL,[r0]:i.GREATER,[o0]:i.NOTEQUAL};function nt(I,E){let W=E.magFilter,re=E.minFilter;if(E.type===un&&E.format!==ki&&E.format!==Vi&&e.has("OES_texture_float_linear")===!1&&((W!==Dt||re!==Dt&&re!==cc)&&Ni("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Dt,re=re!==Dt&&re!==St&&E.mipmaps.length>0?cc:Dt),i.texParameteri(I,i.TEXTURE_WRAP_S,Ne[E.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Ne[E.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Ne[E.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,pt[W]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,pt[re]),E.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Ue[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Dt||E.minFilter!==ld&&E.minFilter!==li||E.type===un&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let ie=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Tt(I,E){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",L),P(E));let re=E.source,ie=u.get(re);ie===void 0&&(ie={},u.set(re,ie));let de=$(E);if(de!==I.__cacheKey){ie[de]===void 0&&(ie[de]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ie[de].usedTimes++;let me=ie[I.__cacheKey];me!==void 0&&(ie[I.__cacheKey].usedTimes--,me.usedTimes===0&&U(E)),I.__cacheKey=de,I.__webglTexture=ie[de].texture}return W}function tt(I,E,W){return Math.floor(Math.floor(I/W)/E)}function Qt(I,E,W,re){let de=I.updateRanges;if(de.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,W,re,E.data);else{de.sort((Re,F)=>Re.start-F.start);let me=0;for(let Re=1;Re<de.length;Re++){let F=de[me],Z=de[Re],oe=F.start+F.count,he=tt(Z.start,E.width,4),ye=tt(F.start,E.width,4);Z.start<=oe+1&&he===ye&&tt(Z.start+Z.count-1,E.width,4)===he?F.count=Math.max(F.count,Z.start+Z.count-F.start):(++me,de[me]=Z)}de.length=me+1;let ee=t.getParameter(i.UNPACK_ROW_LENGTH),te=t.getParameter(i.UNPACK_SKIP_PIXELS),fe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Re=0,F=de.length;Re<F;Re++){let Z=de[Re],oe=Math.floor(Z.start/4),he=Math.ceil(Z.count/4),ye=oe%E.width,be=Math.floor(oe/E.width),qe=he,ae=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(i.UNPACK_SKIP_ROWS,be),t.texSubImage2D(i.TEXTURE_2D,0,ye,be,qe,ae,W,re,E.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ee),t.pixelStorei(i.UNPACK_SKIP_PIXELS,te),t.pixelStorei(i.UNPACK_SKIP_ROWS,fe)}}function Ct(I,E,W){let re=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(re=i.TEXTURE_3D);let ie=Tt(I,E),de=E.source;t.bindTexture(re,I.__webglTexture,i.TEXTURE0+W);let me=n.get(de);if(de.version!==me.__version||ie===!0){if(t.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ae=at.getPrimaries(at.workingColorSpace),Ze=E.colorSpace===Yn?null:at.getPrimaries(E.colorSpace),ke=E.colorSpace===Yn||ae===Ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let te=g(E.image,!1,s.maxTextureSize);te=We(E,te);let fe=r.convert(E.format,E.colorSpace),Re=r.convert(E.type),F=b(E.internalFormat,fe,Re,E.normalized,E.colorSpace,E.isVideoTexture);nt(re,E);let Z,oe=E.mipmaps,he=E.isVideoTexture!==!0,ye=me.__version===void 0||ie===!0,be=de.dataReady,qe=M(E,te);if(E.isDepthTexture)F=y(E.format===Vi,E.type),ye&&(he?t.texStorage2D(i.TEXTURE_2D,1,F,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,F,te.width,te.height,0,fe,Re,null));else if(E.isDataTexture)if(oe.length>0){he&&ye&&t.texStorage2D(i.TEXTURE_2D,qe,F,oe[0].width,oe[0].height);for(let ae=0,Ze=oe.length;ae<Ze;ae++)Z=oe[ae],he?be&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Z.width,Z.height,fe,Re,Z.data):t.texImage2D(i.TEXTURE_2D,ae,F,Z.width,Z.height,0,fe,Re,Z.data);E.generateMipmaps=!1}else he?(ye&&t.texStorage2D(i.TEXTURE_2D,qe,F,te.width,te.height),be&&Qt(E,te,fe,Re)):t.texImage2D(i.TEXTURE_2D,0,F,te.width,te.height,0,fe,Re,te.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){he&&ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,F,oe[0].width,oe[0].height,te.depth);for(let ae=0,Ze=oe.length;ae<Ze;ae++)if(Z=oe[ae],E.format!==Wt)if(fe!==null)if(he){if(be)if(E.layerUpdates.size>0){let ke=Sd(Z.width,Z.height,E.format,E.type);for(let _e of E.layerUpdates){let Qe=Z.data.subarray(_e*ke/Z.data.BYTES_PER_ELEMENT,(_e+1)*ke/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,_e,Z.width,Z.height,1,fe,Qe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Z.width,Z.height,te.depth,fe,Z.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,F,Z.width,Z.height,te.depth,0,Z.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Z.width,Z.height,te.depth,fe,Re,Z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,F,Z.width,Z.height,te.depth,0,fe,Re,Z.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{he&&ye&&t.texStorage2D(i.TEXTURE_2D,qe,F,oe[0].width,oe[0].height);for(let ae=0,Ze=oe.length;ae<Ze;ae++)Z=oe[ae],E.format!==Wt?fe!==null?he?be&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,Z.width,Z.height,fe,Z.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,F,Z.width,Z.height,0,Z.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?be&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Z.width,Z.height,fe,Re,Z.data):t.texImage2D(i.TEXTURE_2D,ae,F,Z.width,Z.height,0,fe,Re,Z.data)}else if(E.isDataArrayTexture)if(he){if(ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,F,te.width,te.height,te.depth),be)if(E.layerUpdates.size>0){let ae=Sd(te.width,te.height,E.format,E.type);for(let Ze of E.layerUpdates){let ke=te.data.subarray(Ze*ae/te.data.BYTES_PER_ELEMENT,(Ze+1)*ae/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ze,te.width,te.height,1,fe,Re,ke)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,fe,Re,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,F,te.width,te.height,te.depth,0,fe,Re,te.data);else if(E.isData3DTexture)he?(ye&&t.texStorage3D(i.TEXTURE_3D,qe,F,te.width,te.height,te.depth),be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,fe,Re,te.data)):t.texImage3D(i.TEXTURE_3D,0,F,te.width,te.height,te.depth,0,fe,Re,te.data);else if(E.isFramebufferTexture){if(ye)if(he)t.texStorage2D(i.TEXTURE_2D,qe,F,te.width,te.height);else{let ae=te.width,Ze=te.height;for(let ke=0;ke<qe;ke++)t.texImage2D(i.TEXTURE_2D,ke,F,ae,Ze,0,fe,Re,null),ae>>=1,Ze>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ae=i.canvas;if(ae.getAttribute("content")!=="drawable"&&ae.setAttribute("content","drawable"),te.hasAttribute("drawable")||te.setAttribute("drawable",""),te.parentNode!==ae){ae.appendChild(te),d.add(E),ae.onpaint=Qe=>{let Xt=Qe.changedElements;for(let mi of d)Xt.includes(mi.image)&&(mi.needsUpdate=!0)},ae.requestPaint();return}let Ze;try{Ze=ae.getElementImageDefaultSize(te)}catch(Qe){if(Qe.name!=="InvalidStateError")throw Qe;ae.requestPaint();return}let ke=Math.ceil(Ze.width),_e=Math.ceil(Ze.height);if(ke===0||_e===0)return;(ye||I.__width!==ke||I.__height!==_e)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ke,_e,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=ke,I.__height=_e),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,te,{width:ke,height:_e}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(oe.length>0){if(he&&ye){let ae=Ye(oe[0]);t.texStorage2D(i.TEXTURE_2D,qe,F,ae.width,ae.height)}for(let ae=0,Ze=oe.length;ae<Ze;ae++)Z=oe[ae],he?be&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,fe,Re,Z):t.texImage2D(i.TEXTURE_2D,ae,F,fe,Re,Z);E.generateMipmaps=!1}else if(he){if(ye){let ae=Ye(te);t.texStorage2D(i.TEXTURE_2D,qe,F,ae.width,ae.height)}be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,Re,te)}else t.texImage2D(i.TEXTURE_2D,0,F,fe,Re,te);_(E)&&E.mipmapsAutoUpdate===!0&&S(re),me.__version=de.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function Pn(I,E,W){if(E.image.length!==6)return;let re=Tt(I,E),ie=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+W);let de=n.get(ie);if(ie.version!==de.__version||re===!0){t.activeTexture(i.TEXTURE0+W);let me=at.getPrimaries(at.workingColorSpace),ee=E.colorSpace===Yn?null:at.getPrimaries(E.colorSpace),te=E.colorSpace===Yn||me===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let fe=E.isCompressedTexture||E.image[0].isCompressedTexture,Re=E.image[0]&&E.image[0].isDataTexture,F=[];for(let _e=0;_e<6;_e++)!fe&&!Re?F[_e]=g(E.image[_e],!0,s.maxCubemapSize):F[_e]=Re?E.image[_e].image:E.image[_e],F[_e]=We(E,F[_e]);let Z=F[0],oe=r.convert(E.format,E.colorSpace),he=r.convert(E.type),ye=b(E.internalFormat,oe,he,E.normalized,E.colorSpace),be=E.isVideoTexture!==!0,qe=de.__version===void 0||re===!0,ae=ie.dataReady,Ze=M(E,Z);nt(i.TEXTURE_CUBE_MAP,E);let ke;if(E.isDepthTexture){if(ye=y(E.format===Vi,E.type),qe)if(be)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ye,Z.width,Z.height);else for(let _e=0;_e<6;_e++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ye,Z.width,Z.height,0,oe,he,null)}else if(fe){be&&qe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,ye,Z.width,Z.height);for(let _e=0;_e<6;_e++){ke=F[_e].mipmaps;for(let Qe=0;Qe<ke.length;Qe++){let Xt=ke[Qe];E.format!==Wt?oe!==null?be?ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Qe,0,0,Xt.width,Xt.height,oe,Xt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Qe,ye,Xt.width,Xt.height,0,Xt.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):be?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Qe,0,0,Xt.width,Xt.height,oe,he,Xt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Qe,ye,Xt.width,Xt.height,0,oe,he,Xt.data)}}}else{if(ke=E.mipmaps,be&&qe){ke.length>0&&Ze++;let _e=Ye(F[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,ye,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(Re){be?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,F[_e].width,F[_e].height,oe,he,F[_e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ye,F[_e].width,F[_e].height,0,oe,he,F[_e].data);for(let Qe=0;Qe<ke.length;Qe++){let mi=ke[Qe].image[_e].image;be?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Qe+1,0,0,mi.width,mi.height,oe,he,mi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Qe+1,ye,mi.width,mi.height,0,oe,he,mi.data)}}else{be?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,oe,he,F[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ye,oe,he,F[_e]);for(let Qe=0;Qe<ke.length;Qe++){let Xt=ke[Qe];be?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Qe+1,0,0,oe,he,Xt.image[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Qe+1,ye,oe,he,Xt.image[_e])}}}_(E)&&E.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),de.__version=ie.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function yt(I,E,W,re,ie,de){let me=r.convert(W.format,W.colorSpace),ee=r.convert(W.type),te=b(W.internalFormat,me,ee,W.normalized,W.colorSpace),fe=n.get(E),Re=n.get(W);if(Re.__renderTarget=E,!fe.__hasExternalTextures){let F=Math.max(1,E.width>>de),Z=Math.max(1,E.height>>de);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,de,te,F,Z,E.depth,0,me,ee,null):t.texImage2D(ie,de,te,F,Z,0,me,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),pe(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,ie,Re.__webglTexture,0,Ft(E)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,ie,Re.__webglTexture,de),t.bindFramebuffer(i.FRAMEBUFFER,null)}function On(I,E,W){if(i.bindRenderbuffer(i.RENDERBUFFER,I),E.depthBuffer){let re=E.depthTexture,ie=re&&re.isDepthTexture?re.type:null,de=y(E.stencilBuffer,ie),me=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pe(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft(E),de,E.width,E.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft(E),de,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,de,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,I)}else{let re=E.textures;for(let ie=0;ie<re.length;ie++){let de=re[ie],me=r.convert(de.format,de.colorSpace),ee=r.convert(de.type),te=b(de.internalFormat,me,ee,de.normalized,de.colorSpace);pe(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft(E),te,E.width,E.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft(E),te,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,te,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qt(I,E,W){let re=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=n.get(E.depthTexture);ie.__renderTarget=E;let de=re?E.depthTexture.image[0]:E.depthTexture.image;(!ie.__webglTexture||de.width!==E.width||de.height!==E.height)&&(de.width=E.width,de.height=E.height,E.depthTexture.needsUpdate=!0),re?se(E.depthTexture,0):ue(E.depthTexture,0);let me=ie.__webglTexture,ee=Ft(E),te=re?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,fe=E.depthTexture.format===Vi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===ki)pe(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,te,me,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,fe,te,me,0);else if(E.depthTexture.format===Vi)pe(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,te,me,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,fe,te,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xt(I){let E=n.get(I),W=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let re=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),re){let ie=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,re.removeEventListener("dispose",ie)};re.addEventListener("dispose",ie),E.__depthDisposeCallback=ie}E.__boundDepthTexture=re}if(I.depthTexture&&!E.__autoAllocateDepthBuffer)if(W)for(let re=0;re<6;re++)qt(E.__webglFramebuffer[re],I,re);else I.texture.mipmaps.length>0?qt(E.__webglFramebuffer[0],I,0):qt(E.__webglFramebuffer,I,0);else if(W){E.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[re]),E.__webglDepthbuffer[re]===void 0)E.__webglDepthbuffer[re]=i.createRenderbuffer(),On(E.__webglDepthbuffer[re],I,!1);else{let ie=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=E.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,de)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),On(E.__webglDepthbuffer,I,!1);else{let ie=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,de)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Et(I,E,W){let re=n.get(I);E!==void 0&&yt(re.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&xt(I)}function mt(I){let E=I.texture,W=n.get(I),re=n.get(E);I.addEventListener("dispose",k),P(I);let ie=I.textures,de=I.isWebGLCubeRenderTarget===!0,me=ie.length>1;if(me||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=E.version,o.memory.textures++),de){W.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(E.mipmaps.length>0){W.__webglFramebuffer[ee]=[];for(let te=0;te<E.mipmaps.length;te++)W.__webglFramebuffer[ee][te]=i.createFramebuffer()}else W.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(E.mipmaps.length>0){W.__webglFramebuffer=[];for(let ee=0;ee<E.mipmaps.length;ee++)W.__webglFramebuffer[ee]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(me)for(let ee=0,te=ie.length;ee<te;ee++){let fe=n.get(ie[ee]);fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&pe(I)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ee=0;ee<ie.length;ee++){let te=ie[ee];W.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[ee]);let fe=r.convert(te.format,te.colorSpace),Re=r.convert(te.type),F=b(te.internalFormat,fe,Re,te.normalized,te.colorSpace,I.isXRRenderTarget===!0),Z=Ft(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,F,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,W.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),On(W.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(de){t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),nt(i.TEXTURE_CUBE_MAP,E);for(let ee=0;ee<6;ee++)if(E.mipmaps.length>0)for(let te=0;te<E.mipmaps.length;te++)yt(W.__webglFramebuffer[ee][te],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,te);else yt(W.__webglFramebuffer[ee],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);_(E)?S(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(me){for(let ee=0,te=ie.length;ee<te;ee++){let fe=ie[ee],Re=n.get(fe),F=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(F=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(F,Re.__webglTexture),nt(F,fe),yt(W.__webglFramebuffer,I,fe,i.COLOR_ATTACHMENT0+ee,F,0),_(fe)&&S(F)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ee=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,re.__webglTexture),nt(ee,E),E.mipmaps.length>0)for(let te=0;te<E.mipmaps.length;te++)yt(W.__webglFramebuffer[te],I,E,i.COLOR_ATTACHMENT0,ee,te);else yt(W.__webglFramebuffer,I,E,i.COLOR_ATTACHMENT0,ee,0);_(E)?S(ee):E.mipmaps.length>0&&i.texParameteri(ee,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&xt(I)}function z(I){let E=I.textures;for(let W=0,re=E.length;W<re;W++){let ie=E[W];if(_(ie)&&ie.mipmapsAutoUpdate===!0){let de=w(I),me=n.get(ie).__webglTexture;t.bindTexture(de,me),S(de),t.unbindTexture()}}}let an=[];function bt(I){if(I.samples>0){if(pe(I)===!1){let E=I.textures,W=I.width,re=I.height,ie=i.COLOR_BUFFER_BIT,de=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=n.get(I),ee=E.length>1;if(ee)for(let fe=0;fe<E.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let fe=0;fe<E.length;fe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,me.__webglColorRenderbuffer[fe]);let Re=n.get(E[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Re,0)}i.blitFramebuffer(0,0,W,re,0,0,W,re,ie,i.NEAREST),l===!0&&(an.length=0,an.push(i.COLOR_ATTACHMENT0+fe),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&an.push(de),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,an))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let fe=0;fe<E.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,me.__webglColorRenderbuffer[fe]);let Re=n.get(E[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,Re,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let E=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Ft(I){return Math.min(s.maxSamples,I.samples)}function pe(I){let E=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function jt(I){let E=o.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function We(I,E){let W=I.colorSpace,re=I.format,ie=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==Lo&&W!==Yn&&(at.getTransfer(W)===_t?(re!==Wt||ie!==Nn)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",W)),E}function Ye(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=le,this.resetTextureUnits=j,this.getTextureUnits=ce,this.setTextureUnits=J,this.setTexture2D=ue,this.setTexture2DArray=xe,this.setTexture3D=we,this.setTextureCube=se,this.rebindTextures=Et,this.setupRenderTarget=mt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=pe,this.dispose=G}function o2(i,e){function t(n,s=Yn){let r,o=at.getTransfer(s);if(n===Nn)return i.UNSIGNED_BYTE;if(n===uc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===dc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ud)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===cd)return i.BYTE;if(n===hd)return i.SHORT;if(n===jr)return i.UNSIGNED_SHORT;if(n===hc)return i.INT;if(n===$n)return i.UNSIGNED_INT;if(n===un)return i.FLOAT;if(n===dn)return i.HALF_FLOAT;if(n===fd)return i.ALPHA;if(n===pd)return i.RGB;if(n===Wt)return i.RGBA;if(n===ki)return i.DEPTH_COMPONENT;if(n===Vi)return i.DEPTH_STENCIL;if(n===Ps)return i.RED;if(n===fc)return i.RED_INTEGER;if(n===Is)return i.RG;if(n===pc)return i.RG_INTEGER;if(n===mc)return i.RGBA_INTEGER;if(n===Qo||n===jo||n===ea||n===ta)if(o===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===jo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gc||n===vc||n===yc||n===xc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bc||n===_c||n===Sc||n===Mc||n===wc||n===na||n===Tc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bc||n===_c)return o===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Mc)return r.COMPRESSED_R11_EAC;if(n===wc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===na)return r.COMPRESSED_RG11_EAC;if(n===Tc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ac||n===Ec||n===Rc||n===Cc||n===Pc||n===Ic||n===Lc||n===Dc||n===Nc||n===kc||n===Fc||n===Uc||n===Oc||n===Bc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ac)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ec)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ic)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Lc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Uc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zc||n===Vc||n===Gc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===zc)return o===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hc||n===Wc||n===ia||n===qc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Hc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ia)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ir?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var a2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l2=`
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

}`,Ld=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Go(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new je({vertexShader:a2,fragmentShader:l2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Je(new as(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dd=class extends Fi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,v=null,x=typeof XRWebGLBinding<"u",m=new Ld,p={},g=t.getContextAttributes(),_=null,S=null,w=[],b=[],y=new Ae,M=null,P=null,C=new Ln;C.viewport=new Te;let L=new Ln;L.viewport=new Te;let k=[C,L],N=new oc,B=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ue=w[$];return ue===void 0&&(ue=new $r,w[$]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function($){let ue=w[$];return ue===void 0&&(ue=new $r,w[$]=ue),ue.getGripSpace()},this.getHand=function($){let ue=w[$];return ue===void 0&&(ue=new $r,w[$]=ue),ue.getHandSpace()};function D($){let ue=b.indexOf($.inputSource);if(ue===-1)return;let xe=w[ue];xe!==void 0&&(xe.update($.inputSource,$.frame,c||o),xe.dispatchEvent({type:$.type,data:$.inputSource}))}function U(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",H);for(let $=0;$<w.length;$++){let ue=b[$];ue!==null&&(b[$]=null,w[$].disconnect(ue))}B=null,G=null,m.reset();for(let $ in p)delete p[$];if(e.setRenderTarget(_),u=null,f=null,d=null,s=null,S=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(y.width,y.height,!1),P!==null){let $=P.camera;$.fov=P.fov,$.zoom=P.zoom,$.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",U),s.addEventListener("inputsourceschange",H),g.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,we=null,se=null;g.depth&&(se=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=g.stencil?Vi:ki,we=g.stencil?ir:$n);let Ne={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Ne),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Kt(f.textureWidth,f.textureHeight,{format:Wt,type:Nn,depthTexture:new qn(f.textureWidth,f.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let xe={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,xe),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),S=new Kt(u.framebufferWidth,u.framebufferHeight,{format:Wt,type:Nn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),le.setContext(s),le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H($){for(let ue=0;ue<$.removed.length;ue++){let xe=$.removed[ue],we=b.indexOf(xe);we>=0&&(b[we]=null,w[we].disconnect(xe))}for(let ue=0;ue<$.added.length;ue++){let xe=$.added[ue],we=b.indexOf(xe);if(we===-1){for(let Ne=0;Ne<w.length;Ne++)if(Ne>=b.length){b.push(xe),we=Ne;break}else if(b[Ne]===null){b[Ne]=xe,we=Ne;break}if(we===-1)break}let se=w[we];se&&se.connect(xe)}}function V($,ue){ue===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ue.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ue=$.near,xe=$.far;m.texture!==null&&(m.depthNear>0&&(ue=m.depthNear),m.depthFar>0&&(xe=m.depthFar)),N.near=L.near=C.near=ue,N.far=L.far=C.far=xe,(B!==N.near||G!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),B=N.near,G=N.far),N.layers.mask=$.layers.mask|6,C.layers.mask=N.layers.mask&-5,L.layers.mask=N.layers.mask&-3;let we=$.parent,se=N.cameras;V(N,we);for(let Ne=0;Ne<se.length;Ne++)V(se[Ne],we);N.projectionMatrix.copy(C.projectionMatrix),N.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&$.isPerspectiveCamera&&(P={camera:$,fov:$.fov,zoom:$.zoom}),j($,N,we)};function j($,ue,xe){xe===null?$.matrix.copy(ue.matrixWorld):($.matrix.copy(xe.matrixWorld),$.matrix.invert(),$.matrix.multiply(ue.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ue.projectionMatrix),$.projectionMatrixInverse.copy(ue.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ol*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function($){return p[$]};let ce=null;function J($,ue){if(h=ue.getViewerPose(c||o),v=ue,h!==null){let xe=h.views;u!==null&&(e.setRenderTargetFramebuffer(S,u.framebuffer),e.setRenderTarget(S));let we=!1;xe.length!==N.cameras.length&&(N.cameras.length=0,we=!0);for(let Ue=0;Ue<xe.length;Ue++){let nt=xe[Ue],Tt=null;if(u!==null)Tt=u.getViewport(nt);else{let Qt=d.getViewSubImage(f,nt);Tt=Qt.viewport,Ue===0&&(e.setRenderTargetTextures(S,Qt.colorTexture,Qt.depthStencilTexture),e.setRenderTarget(S))}let tt=k[Ue];tt===void 0&&(tt=new Ln,tt.layers.enable(Ue),tt.viewport=new Te,k[Ue]=tt),tt.matrix.fromArray(nt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(nt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(Tt.x,Tt.y,Tt.width,Tt.height),Ue===0&&(N.matrix.copy(tt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),we===!0&&N.cameras.push(tt)}let se=s.enabledFeatures;if(se&&se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let Ue=d.getDepthInformation(xe[0]);Ue&&Ue.isValid&&Ue.texture&&m.init(Ue,s.renderState)}if(se&&se.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let Ue=0;Ue<xe.length;Ue++){let nt=xe[Ue].camera;if(nt){let Tt=p[nt];Tt||(Tt=new Go,p[nt]=Tt);let tt=d.getCameraImage(nt);Tt.sourceTexture=tt}}}}for(let xe=0;xe<w.length;xe++){let we=b[xe],se=w[xe];we!==null&&se!==void 0&&se.update(we,ue,c||o)}ce&&ce($,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),v=null}let le=new U0;le.setAnimationLoop(J),this.setAnimationLoop=function($){ce=$},this.dispose=function(){}}},c2=new Ce,$0=new Oe;$0.set(-1,0,0,0,1,0,0,0,1);function h2(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,xd(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,g,_,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&u(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),v(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,g,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Jt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Jt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let g=e.get(p),_=g.envMap,S=g.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(c2.makeRotationFromEuler(S)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply($0),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,g,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*g,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,g){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Jt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=g.texture,m.transmissionSamplerSize.value.set(g.width,g.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let g=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(g.matrixWorld),m.nearDistance.value=g.shadow.camera.near,m.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function u2(i,e,t,n){let s={},r={};function o(g,_){let S=_.program;n.uniformBlockBinding(g,S,s[g.id])}function a(g,_){let S=s[g.id];S===void 0&&(v(g),S=l(g),s[g.id]=S,g.addEventListener("dispose",m));let w=_.program;n.updateUBOMapping(g,w);let b=e.render.frame;r[g.id]!==b&&(c(g),r[g.id]=b)}function l(g){let _=i.createBuffer(),S=g.__size,w=g.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,S,w),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function c(g){let _=s[g.id],S=g.uniforms,w=g.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let b=0,y=S.length;b<y;b++){let M=S[b];if(Array.isArray(M))for(let P=0,C=M.length;P<C;P++)h(M[P],b,P,w);else h(M,b,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(g,_,S,w){if(f(g,_,S,w)===!0){let b=g.__offset,y=g.value;if(Array.isArray(y)){let M=0;for(let P=0;P<y.length;P++){let C=y[P],L=x(C,!0);d(C,g.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,g.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,g.__data)}}function d(g,_,S){typeof g=="number"||typeof g=="boolean"?_[S]=g:g.isMatrix3?(_[S]=g.elements[0],_[S+1]=g.elements[1],_[S+2]=g.elements[2],_[S+3]=0,_[S+4]=g.elements[3],_[S+5]=g.elements[4],_[S+6]=g.elements[5],_[S+7]=0,_[S+8]=g.elements[6],_[S+9]=g.elements[7],_[S+10]=g.elements[8],_[S+11]=0):ArrayBuffer.isView(g)?_.set(g.subarray(0,_.length-S),S):g.toArray(_,S)}function f(g,_,S,w){let b=g.value,y=_+"_"+S;if(Array.isArray(b)){w[y]===void 0&&(w[y]=[]);let M=w[y],P=!1;for(let C=0;C<b.length;C++)u(b[C],M,C)===!0&&(P=!0);return P}return u(b,w,y)}function u(g,_,S){if(_[S]===void 0)return typeof g=="number"||typeof g=="boolean"?_[S]=g:ArrayBuffer.isView(g)?_[S]=g.slice():_[S]=g.clone(),!0;{let w=_[S];if(typeof g=="number"||typeof g=="boolean"){if(w!==g)return _[S]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(w.equals(g)===!1)return w.copy(g),!0}}return!1}function v(g){let _=g.uniforms,S=0,w=16;for(let y=0,M=_.length;y<M;y++){let P=Array.isArray(_[y])?_[y]:[_[y]];for(let C=0,L=P.length;C<L;C++){let k=P[C],N=Array.isArray(k.value)?k.value:[k.value],B=Array.isArray(_[y])||Array.isArray(k.value),G=S;for(let U=0,H=N.length;U<H;U++){let V=N[U],j=x(V,B),ce=S%w,J=ce%j.boundary,le=ce+J;S+=J,le!==0&&w-le<j.storage&&(S+=w-le),U===0&&(G=S),S+=j.storage}let D=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new D((S-G)/Float32Array.BYTES_PER_ELEMENT),k.__offset=G}}let b=S%w;return b>0&&(S+=w-b),g.__size=S,g.__cache={},this}function x(g,_){let S={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(S.boundary=4,S.storage=4):g.isVector2?(S.boundary=8,S.storage=8):g.isVector3||g.isColor?(S.boundary=16,S.storage=12):g.isVector4?(S.boundary=16,S.storage=16):g.isMatrix3?(S.boundary=16,S.storage=48):g.isMatrix4?(S.boundary=16,S.storage=64):g.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(S.boundary=16,S.storage=g.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",g),_===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(g){let _=g.target;_.removeEventListener("dispose",m),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let g in s)i.deleteBuffer(s[g]);s={},r={}}return{bind:o,update:a,dispose:p}}var d2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gi=null;function f2(){return Gi===null&&(Gi=new rs(d2,16,16,Is,dn),Gi.name="DFG_LUT",Gi.minFilter=St,Gi.magFilter=St,Gi.wrapS=Dn,Gi.wrapT=Dn,Gi.generateMipmaps=!1,Gi.needsUpdate=!0),Gi}var jc=class{constructor(e={}){let{canvas:t=l0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=Nn}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=o;let x=u,m=new Set([mc,pc,fc]),p=new Set([Nn,$n,jr,ir,uc,dc]),g=new Uint32Array(4),_=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,y=[],M=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,k=null,N=null,B=null,G=null;this._outputColorSpace=Yt;let D=0,U=0,H=null,V=-1,j=null,ce=new Te,J=new Te,le=null,$=new Fe(0),ue=0,xe=t.width,we=t.height,se=1,Ne=null,pt=null,Ue=new Te(0,0,xe,we),nt=new Te(0,0,xe,we),Tt=!1,tt=new js,Qt=new Vl,Ct=!1,Pn=!1,yt=new Ce,On=new T,qt=new Te,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Et=!1;function mt(){return H===null?se:1}let z=n;function an(R,O){return t.getContext(R,O)}let bt,Ft,pe,jt,We,Ye,I,E,W,re,ie,de,me,ee,te,fe,Re,F,Z,oe,he,ye,be;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ze,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",_e,!1),z===null){let O="webgl2";if(z=an(O,R),z===null)throw an(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qe()}catch(R){throw t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Xe("WebGLRenderer: "+R.message),R}function qe(){bt=new wb(z),bt.init(),he=new o2(z,bt),Ft=new fb(z,bt,e,he),pe=new s2(z,bt),Ft.reversedDepthBuffer&&f&&pe.buffers.depth.setReversed(!0),N=z.createFramebuffer(),B=z.createFramebuffer(),G=z.createFramebuffer(),jt=new Eb(z),We=new W_,Ye=new r2(z,bt,pe,We,Ft,he,jt),I=new Mb(C),E=new Av(z),ye=new ub(z,E),W=new Tb(z,E,jt,ye),re=new Cb(z,W,E,ye,jt),F=new Rb(z,Ft,Ye),te=new pb(We),ie=new H_(C,I,bt,Ft,ye,te),de=new h2(C,We),me=new X_,ee=new Q_(bt),Re=new hb(C,I,pe,re,v,l),fe=new i2(C,re,Ft),be=new u2(z,jt,Ft,pe),Z=new db(z,bt,jt),oe=new Ab(z,bt,jt),jt.programs=ie.programs,C.capabilities=Ft,C.extensions=bt,C.properties=We,C.renderLists=me,C.shadowMap=fe,C.state=pe,C.info=jt}x!==Nn&&(P=new Ib(x,t.width,t.height,a,s,r));let ae=new Dd(C,z);this.xr=ae,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let R=bt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=bt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(R){R===void 0||R===se||(se=R,this.setSize(xe,we,!1))},this.getSize=function(R){return R.set(xe,we)},this.setSize=function(R,O,Y=!0){if(ae.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=R,we=O,t.width=Math.floor(R*se),t.height=Math.floor(O*se),Y===!0&&(t.style.width=R+"px",t.style.height=O+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,R,O)},this.getDrawingBufferSize=function(R){return R.set(xe*se,we*se).floor()},this.setDrawingBufferSize=function(R,O,Y){xe=R,we=O,se=Y,t.width=Math.floor(R*Y),t.height=Math.floor(O*Y),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,R,O)},this.setEffects=function(R){if(x===Nn){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let O=0;O<R.length;O++)if(R[O].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(ce)},this.getViewport=function(R){return R.copy(Ue)},this.setViewport=function(R,O,Y,q){R.isVector4?Ue.set(R.x,R.y,R.z,R.w):Ue.set(R,O,Y,q),pe.viewport(ce.copy(Ue).multiplyScalar(mt()).round())},this.getScissor=function(R){return R.copy(nt)},this.setScissor=function(R,O,Y,q){R.isVector4?nt.set(R.x,R.y,R.z,R.w):nt.set(R,O,Y,q),pe.scissor(J.copy(nt).multiplyScalar(mt()).round())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(R){pe.setScissorTest(Tt=R)},this.setOpaqueSort=function(R){Ne=R},this.setTransparentSort=function(R){pt=R},this.getClearColor=function(R){return R.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(R=!0,O=!0,Y=!0){let q=0;if(R){let X=!1;if(H!==null){let ge=H.texture.format;X=m.has(ge)}if(X){let ge=H.texture.type,Ie=p.has(ge),ve=Re.getClearColor(),Me=Re.getClearAlpha(),Ve=ve.r,$e=ve.g,ot=ve.b;Ie?(g[0]=Ve,g[1]=$e,g[2]=ot,g[3]=Me,z.clearBufferuiv(z.COLOR,0,g)):(_[0]=Ve,_[1]=$e,_[2]=ot,_[3]=Me,z.clearBufferiv(z.COLOR,0,_))}else q|=z.COLOR_BUFFER_BIT}O&&(q|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(q|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&z.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),k=R},this.dispose=function(){t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),P!==null&&P.dispose(),Re.dispose(),me.dispose(),ee.dispose(),Ye.dispose(),We.dispose(),I.dispose(),re.dispose(),W.dispose(),ye.dispose(),be.dispose(),ie.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Hf),ae.removeEventListener("sessionend",Wf),Gs.stop()};function Ze(R){R.preventDefault(),vd("WebGLRenderer: Context Lost."),L=!0}function ke(){vd("WebGLRenderer: Context Restored."),L=!1;let R=jt.autoReset,O=fe.enabled,Y=fe.autoUpdate,q=fe.needsUpdate,X=fe.type;qe(),jt.autoReset=R,fe.enabled=O,fe.autoUpdate=Y,fe.needsUpdate=q,fe.type=X}function _e(R){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Qe(R){let O=R.target;O.removeEventListener("dispose",Qe),Xt(O)}function Xt(R){mi(R),We.remove(R)}function mi(R){let O=We.get(R).programs;O!==void 0&&(O.forEach(function(Y){ie.releaseProgram(Y)}),(R.isShaderMaterial||R.isNodeMaterial)&&ie.releaseShaderCache(R))}this.renderBufferDirect=function(R,O,Y,q,X,ge){O===null&&(O=xt);let Ie=X.isMesh&&X.matrixWorld.determinantAffine()<0,ve=P1(R,O,Y,q,X);pe.setMaterial(q,Ie);let Me=Y.index,Ve=1;if(q.wireframe===!0){if(Me=W.getWireframeAttribute(Y),Me===void 0)return;Ve=2}let $e=Y.drawRange,ot=Y.attributes.position,De=$e.start*Ve,it=($e.start+$e.count)*Ve;ge!==null&&(De=Math.max(De,ge.start*Ve),it=Math.min(it,(ge.start+ge.count)*Ve)),Me!==null?(De=Math.max(De,0),it=Math.min(it,Me.count)):ot!=null&&(De=Math.max(De,0),it=Math.min(it,ot.count));let Vt=it-De;if(Vt<0||Vt===1/0)return;ye.setup(X,q,ve,Y,Me);let Lt,Pt=Z;if(Me!==null&&(Lt=E.get(Me),Pt=oe,Pt.setIndex(Lt)),X.isMesh)q.wireframe===!0?(pe.setLineWidth(q.wireframeLinewidth*mt()),Pt.setMode(z.LINES)):Pt.setMode(z.TRIANGLES);else if(X.isLine){let Sn=q.linewidth;Sn===void 0&&(Sn=1),pe.setLineWidth(Sn*mt()),X.isLineSegments?Pt.setMode(z.LINES):X.isLineLoop?Pt.setMode(z.LINE_LOOP):Pt.setMode(z.LINE_STRIP)}else X.isPoints?Pt.setMode(z.POINTS):X.isSprite&&Pt.setMode(z.TRIANGLES);if(X.isBatchedMesh)if(bt.get("WEBGL_multi_draw"))Pt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Sn=X._multiDrawStarts,Le=X._multiDrawCounts,In=X._multiDrawCount,gt=Me?E.get(Me).bytesPerElement:1,Hs=We.get(q).currentProgram.getUniforms();for(let Mn=0;Mn<In;Mn++)Hs.setValue(z,"_gl_DrawID",Mn),Pt.render(Sn[Mn]/gt,Le[Mn])}else if(X.isInstancedMesh)Pt.renderInstances(De,Vt,X.count);else if(Y.isInstancedBufferGeometry){let Sn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Le=Math.min(Y.instanceCount,Sn);Pt.renderInstances(De,Vt,Le)}else Pt.render(De,Vt)};function Gf(R,O,Y,q){k!==null&&R.isNodeMaterial&&k.setObject(q,R),Ct===!0&&te.setState(R,Y,!1),R.transparent===!0&&R.side===Gt&&R.forceSinglePass===!1?(R.side=Jt,R.needsUpdate=!0,Mo(R,O,q),R.side=Bi,R.needsUpdate=!0,Mo(R,O,q),R.side=Gt):Mo(R,O,q)}this.compile=function(R,O,Y=null){Y===null&&(Y=R),k!==null&&k.renderStart(R,O,Y),b=ee.get(Y),b.init(O),M.push(b),Y.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),R!==Y&&R.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),b.setupLights(),k!==null&&k.updateLights(b.state.lightsArray),Pn=this.localClippingEnabled,Ct=te.init(this.clippingPlanes,Pn),Ct===!0&&te.setGlobalState(this.clippingPlanes,O),k!==null&&fe.render(b.state.shadowsArray,Y,O);let q=new Set;return R.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ge=X.material;if(ge)if(Array.isArray(ge))for(let Ie=0;Ie<ge.length;Ie++){let ve=ge[Ie];Gf(ve,Y,O,X),q.add(ve)}else Gf(ge,Y,O,X),q.add(ge)}),b=M.pop(),k!==null&&k.renderEnd(),q},this.compileAsync=function(R,O,Y=null){let q=this.compile(R,O,Y);return new Promise(X=>{function ge(){if(q.forEach(function(Ie){let Me=We.get(Ie).currentProgram;(Me===void 0||Me.isReady())&&q.delete(Ie)}),q.size===0){X(R);return}setTimeout(ge,10)}bt.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let gu=null;function R1(R){gu&&gu(R)}function Hf(){Gs.stop()}function Wf(){Gs.start()}let Gs=new U0;Gs.setAnimationLoop(R1),typeof self<"u"&&Gs.setContext(self),this.setAnimationLoop=function(R){gu=R,ae.setAnimationLoop(R),R===null?Gs.stop():Gs.start()},ae.addEventListener("sessionstart",Hf),ae.addEventListener("sessionend",Wf),this.render=function(R,O){if(O!==void 0&&O.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;k!==null&&k.renderStart(R,O);let Y=ae.enabled===!0&&ae.isPresenting===!0,q=P!==null&&(H===null||Y)&&P.begin(C,H);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(O),O=ae.getCamera()),R.isScene===!0&&R.onBeforeRender(C,R,O,H),b=ee.get(R,M.length),b.init(O),b.state.textureUnits=Ye.getTextureUnits(),M.push(b),yt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Qt.setFromArrayCamera(O):tt.setFromProjectionMatrix(yt,ii,O.reversedDepth),Pn=this.localClippingEnabled,Ct=te.init(this.clippingPlanes,Pn),w=me.get(R,y.length),w.init(),y.push(w),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Ie=C.xr.getDepthSensingMesh();Ie!==null&&vu(Ie,O,-1/0,C.sortObjects)}vu(R,O,0,C.sortObjects),w.finish(),k!==null&&k.updateLights(b.state.lightsArray),C.sortObjects===!0&&w.sort(Ne,pt),Et=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Et&&Re.addToRenderList(w,R),this.info.autoReset===!0&&this.info.reset(),Ct===!0&&te.beginShadows();let X=b.state.shadowsArray;if(fe.render(X,R,O),Ct===!0&&te.endShadows(),(q&&P.hasRenderPass())===!1){let Ie=w.opaque,ve=w.transmissive;if(b.setupLights(),O.isArrayCamera){let Me=O.cameras;if(ve.length>0)for(let Ve=0,$e=Me.length;Ve<$e;Ve++){let ot=Me[Ve];Xf(Ie,ve,R,ot)}Et&&Re.render(R);for(let Ve=0,$e=Me.length;Ve<$e;Ve++){let ot=Me[Ve];qf(w,R,ot,ot.viewport)}}else ve.length>0&&Xf(Ie,ve,R,O),Et&&Re.render(R),qf(w,R,O)}H!==null&&U===0&&(Ye.updateMultisampleRenderTarget(H),Ye.updateRenderTargetMipmap(H)),q&&P.end(C),R.isScene===!0&&R.onAfterRender(C,R,O),ye.resetDefaultState(),V=-1,j=null,M.pop(),M.length>0?(b=M[M.length-1],Ye.setTextureUnits(b.state.textureUnits),Ct===!0&&te.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,y.pop(),y.length>0?w=y[y.length-1]:w=null,k!==null&&k.renderEnd()};function vu(R,O,Y,q){if(R.visible===!1)return;if(R.layers.test(O.layers)){if(R.isGroup)Y=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(O);else if(R.isLight)b.pushLight(R),R.castShadow&&b.pushShadow(R);else if(R.isSprite){let Ie=O.isArrayCamera?Qt:tt;if(!R.frustumCulled||R.intersectsFrustum(Ie)){q&&qt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(yt);let ve=re.update(R),Me=R.material;Me.visible&&w.push(R,ve,Me,Y,qt.z,null,O)}}else if(R.isMesh||R.isLine||R.isPoints){let Ie=O.isArrayCamera?Qt:tt;if(!R.frustumCulled||R.intersectsFrustum(Ie)){let ve=re.update(R),Me=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),qt.copy(R.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),qt.copy(ve.boundingSphere.center)),qt.applyMatrix4(R.matrixWorld).applyMatrix4(yt)),Array.isArray(Me)){let Ve=ve.groups;for(let $e=0,ot=Ve.length;$e<ot;$e++){let De=Ve[$e],it=Me[De.materialIndex];it&&it.visible&&w.push(R,ve,it,Y,qt.z,De,O)}}else Me.visible&&w.push(R,ve,Me,Y,qt.z,null,O)}}}let ge=R.children;for(let Ie=0,ve=ge.length;Ie<ve;Ie++)vu(ge[Ie],O,Y,q)}function qf(R,O,Y,q){let{opaque:X,transmissive:ge,transparent:Ie}=R;b.setupLightsView(Y),Ct===!0&&te.setGlobalState(C.clippingPlanes,Y),q&&pe.viewport(ce.copy(q)),X.length>0&&Ka(X,O,Y),ge.length>0&&Ka(ge,O,Y),Ie.length>0&&Ka(Ie,O,Y),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Xf(R,O,Y,q){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[q.id]===void 0){let De=bt.has("EXT_color_buffer_half_float")||bt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[q.id]=new Kt(1,1,{generateMipmaps:!0,type:De?dn:Nn,minFilter:li,samples:Math.max(4,Ft.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}let ge=b.state.transmissionRenderTarget[q.id],Ie=q.viewport||ce;ge.setSize(Ie.z*C.transmissionResolutionScale,Ie.w*C.transmissionResolutionScale);let ve=C.getRenderTarget(),Me=C.getActiveCubeFace(),Ve=C.getActiveMipmapLevel();C.setRenderTarget(ge),C.getClearColor($),ue=C.getClearAlpha(),ue<1&&C.setClearColor(16777215,.5),C.clear(),Et&&Re.render(Y);let $e=C.toneMapping;C.toneMapping=ai;let ot=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),b.setupLightsView(q),Ct===!0&&te.setGlobalState(C.clippingPlanes,q),Ka(R,Y,q),Ye.updateMultisampleRenderTarget(ge),Ye.updateRenderTargetMipmap(ge),bt.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let it=0,Vt=O.length;it<Vt;it++){let Lt=O[it],{object:Pt,geometry:Sn,material:Le,group:In}=Lt;if(Le.side===Gt&&Pt.layers.test(q.layers)){let gt=Le.side;Le.side=Jt,Le.needsUpdate=!0,$f(Pt,Y,q,Sn,Le,In),Le.side=gt,Le.needsUpdate=!0,De=!0}}De===!0&&(Ye.updateMultisampleRenderTarget(ge),Ye.updateRenderTargetMipmap(ge))}C.setRenderTarget(ve,Me,Ve),C.setClearColor($,ue),ot!==void 0&&(q.viewport=ot),C.toneMapping=$e}function Ka(R,O,Y){let q=O.isScene===!0?O.overrideMaterial:null;for(let X=0,ge=R.length;X<ge;X++){let Ie=R[X],{object:ve,geometry:Me,group:Ve}=Ie,$e=Ie.material;$e.allowOverride===!0&&q!==null&&($e=q),ve.layers.test(Y.layers)&&$f(ve,O,Y,Me,$e,Ve)}}function $f(R,O,Y,q,X,ge){k!==null&&X.isNodeMaterial&&k.setObject(R,X),R.onBeforeRender(C,O,Y,q,X,ge),R.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),X.onBeforeRender(C,O,Y,q,R,ge),X.transparent===!0&&X.side===Gt&&X.forceSinglePass===!1?(X.side=Jt,X.needsUpdate=!0,C.renderBufferDirect(Y,O,q,X,R,ge),X.side=Bi,X.needsUpdate=!0,C.renderBufferDirect(Y,O,q,X,R,ge),X.side=Gt):C.renderBufferDirect(Y,O,q,X,R,ge),R.onAfterRender(C,O,Y,q,X,ge)}function Yf(R){let O=0;for(let Y of R)Y.texture!==null&&O++;return O}function Mo(R,O,Y){O.isScene!==!0&&(O=xt);let q=We.get(R),X=b.state.lights,ge=b.state.shadowsArray,Ie=X.state.version,ve=ie.getParameters(R,X.state,ge,O,Y,b.state.lightProbeGridArray),Me=ie.getProgramCacheKey(ve),Ve=q.programs;q.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?O.environment:null,q.fog=O.fog;let $e=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;q.envMap=I.get(R.envMap||q.environment,$e),q.envMapRotation=q.environment!==null&&R.envMap===null?O.environmentRotation:R.envMapRotation,Ve===void 0&&(R.addEventListener("dispose",Qe),Ve=new Map,q.programs=Ve,q.programVariants=new Map);let ot=Ve.get(Me);if(ot!==void 0){if(q.currentProgram===ot&&q.lightsStateVersion===Ie)return Jf(R,ve),ot}else ve.uniforms=ie.getUniforms(R),k!==null&&R.isNodeMaterial&&k.build(R,Y,ve),R.onBeforeCompile(ve,C),ot=ie.acquireProgram(ve,Me),Ve.set(Me,ot),q.uniforms=ve.uniforms;let De=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(De.clippingPlanes=te.uniform),Jf(R,ve),q.needsLights=L1(R),q.lightsStateVersion=Ie,q.needsLights&&(De.ambientLightColor.value=X.state.ambient,De.sunLights.value=X.state.sun,De.sunLightShadows.value=X.state.sunShadow,De.directionalLights.value=X.state.directional,De.directionalLightShadows.value=X.state.directionalShadow,De.spotLights.value=X.state.spot,De.spotLightShadows.value=X.state.spotShadow,De.rectAreaLights.value=X.state.rectArea,De.ltc_1.value=X.state.rectAreaLTC1,De.ltc_2.value=X.state.rectAreaLTC2,De.pointLights.value=X.state.point,De.pointLightShadows.value=X.state.pointShadow,De.hemisphereLights.value=X.state.hemi,De.sunShadowMatrix.value=X.state.sunShadowMatrix,De.sunShadowCascade.value=X.state.sunShadowCascade,De.directionalShadowMatrix.value=X.state.directionalShadowMatrix,De.spotLightMatrix.value=X.state.spotLightMatrix,De.spotLightMap.value=X.state.spotLightMap,De.pointShadowMatrix.value=X.state.pointShadowMatrix),q.numLightProbeGrids=Yf(b.state.lightProbeGridArray),q.currentProgram=ot,q.uniformsList=null,ot}function C1(R,O,Y,q,X){let ge=We.get(R),Ie=ge.currentProgram.id+","+q+","+X,ve=ge.programVariants.get(Ie);return ve===void 0?(ve=Mo(R,O,Y),ge.programVariants.set(Ie,ve)):(ge.currentProgram=ve,ge.uniformsList=null,ge.outputColorSpace=q,ge.toneMapping=X),ve}function Kf(R){if(R.uniformsList===null){let O=R.currentProgram.getUniforms();R.uniformsList=eo.seqWithValue(O.seq,R.uniforms)}return R.uniformsList}function Jf(R,O){let Y=We.get(R);Y.outputColorSpace=O.outputColorSpace,Y.batching=O.batching,Y.batchingColor=O.batchingColor,Y.instancing=O.instancing,Y.instancingColor=O.instancingColor,Y.instancingMorph=O.instancingMorph,Y.skinning=O.skinning,Y.morphTargets=O.morphTargets,Y.morphNormals=O.morphNormals,Y.morphColors=O.morphColors,Y.morphTargetsCount=O.morphTargetsCount,Y.numClippingPlanes=O.numClippingPlanes,Y.numIntersection=O.numClipIntersection,Y.vertexAlphas=O.vertexAlphas,Y.vertexTangents=O.vertexTangents,Y.toneMapping=O.toneMapping}function P1(R,O,Y,q,X){O.isScene!==!0&&(O=xt),Ye.resetTextureUnits();let ge=O.fog,Ie=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?O.environment:null,ve=H===null?C.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:at.workingColorSpace,Me=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ve=I.get(q.envMap||Ie,Me),$e=q.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ot=!!Y.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),De=!!Y.morphAttributes.position,it=!!Y.morphAttributes.normal,Vt=!!Y.morphAttributes.color,Lt=ai;q.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Lt=C.toneMapping);let Pt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Sn=Pt!==void 0?Pt.length:0,Le=We.get(q),In=b.state.lights;if(Ct===!0&&(Pn===!0||R!==j)){let Nt=R===j&&q.id===V;te.setState(q,R,Nt)}let gt=!1,Hs=!1;q.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==In.state.version||X.isBatchedMesh&&Le.batching===!1||!X.isBatchedMesh&&Le.batching===!0||X.isBatchedMesh&&Le.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Le.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Le.instancing===!1||!X.isInstancedMesh&&Le.instancing===!0||X.isSkinnedMesh&&Le.skinning===!1||!X.isSkinnedMesh&&Le.skinning===!0||X.isInstancedMesh&&Le.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Le.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Le.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Le.instancingMorph===!1&&X.morphTexture!==null||Le.envMap!==Ve||q.fog===!0&&Le.fog!==ge||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==te.numPlanes||Le.numIntersection!==te.numIntersection)||Le.vertexAlphas!==$e||Le.vertexTangents!==ot||Le.morphTargets!==De||Le.morphNormals!==it||Le.morphColors!==Vt||Le.morphTargetsCount!==Sn||Le.numLightProbeGrids!==Yf(b.state.lightProbeGridArray)?gt=!0:(Le.outputColorSpace!==ve||Le.toneMapping!==Lt)&&(Hs=!0):(gt=!0,Le.__version=q.version);let Mn=Le.currentProgram;(gt===!0||Hs===!0)&&(Mn=Hs===!0?C1(q,O,X,ve,Lt):Mo(q,O,X),k&&q.isNodeMaterial&&k.onUpdateProgram(q,Mn,Le));let Ja=!1,ys=!1,Ws=!1,ct=Mn.getUniforms(),ln=Le.uniforms;if(pe.useProgram(Mn.program)&&(Ja=!0,ys=!0,Ws=!0),q.id!==V&&(V=q.id,ys=!0),Ja||j!==R){pe.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),ct.setValue(z,"projectionMatrix",R.projectionMatrix),ct.setValue(z,"viewMatrix",R.matrixWorldInverse);let en=ct.map.cameraPosition;en!==void 0&&en.setValue(z,On.setFromMatrixPosition(R.matrixWorld)),Ft.logarithmicDepthBuffer&&ct.setValue(z,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ct.setValue(z,"isOrthographic",R.isOrthographicCamera===!0),j!==R&&(j=R,ys=!0,Ws=!0)}if(Le.needsLights&&(In.state.sunShadowMap.length>0&&ct.setValue(z,"sunShadowMap",In.state.sunShadowMap,Ye),In.state.directionalShadowMap.length>0&&ct.setValue(z,"directionalShadowMap",In.state.directionalShadowMap,Ye),In.state.spotShadowMap.length>0&&ct.setValue(z,"spotShadowMap",In.state.spotShadowMap,Ye),In.state.pointShadowMap.length>0&&ct.setValue(z,"pointShadowMap",In.state.pointShadowMap,Ye)),X.isSkinnedMesh){ct.setOptional(z,X,"bindMatrix"),ct.setOptional(z,X,"bindMatrixInverse");let Nt=X.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),ct.setValue(z,"boneTexture",Nt.boneTexture,Ye))}X.isBatchedMesh&&(ct.setOptional(z,X,"batchingTexture"),ct.setValue(z,"batchingTexture",X._matricesTexture,Ye),ct.setOptional(z,X,"batchingIdTexture"),ct.setValue(z,"batchingIdTexture",X._indirectTexture,Ye),ct.setOptional(z,X,"batchingColorTexture"),X._colorsTexture!==null&&ct.setValue(z,"batchingColorTexture",X._colorsTexture,Ye));let gi=Y.morphAttributes;if((gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)&&F.update(X,Y,Mn),(ys||Le.receiveShadow!==X.receiveShadow)&&(Le.receiveShadow=X.receiveShadow,ct.setValue(z,"receiveShadow",X.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&O.environment!==null&&(ln.envMapIntensity.value=O.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=f2()),ys){if(ct.setValue(z,"toneMappingExposure",C.toneMappingExposure),Le.needsLights&&I1(ln,Ws),ge&&q.fog===!0&&de.refreshFogUniforms(ln,ge),de.refreshMaterialUniforms(ln,q,se,we,b.state.transmissionRenderTarget[R.id]),Le.needsLights&&Le.numLightProbeGrids>0){let Nt=S,en=0;for(let Ii of b.state.lightProbeGridArray)Ii.texture!==null&&(Nt.textures[en]=Ii.texture,Nt.min[en]=Ii.boundingBox.min,Nt.max[en]=Ii.boundingBox.max,Nt.resolution[en]=Ii.resolution,Nt.intensity[en]=Ii.intensity,en++);for(let Ii in Nt)Nt[Ii].length=en;ln.probesSH.value=Nt.textures,ln.probesMin.value=Nt.min,ln.probesMax.value=Nt.max,ln.probesResolution.value=Nt.resolution,ln.probesIntensity.value=Nt.intensity}eo.upload(z,Kf(Le),ln,Ye)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(eo.upload(z,Kf(Le),ln,Ye),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ct.setValue(z,"center",X.center),ct.setValue(z,"modelViewMatrix",X.modelViewMatrix),ct.setValue(z,"normalMatrix",X.normalMatrix),ct.setValue(z,"modelMatrix",X.matrixWorld),q.uniformsGroups!==void 0){let Nt=q.uniformsGroups;for(let en=0,Ii=Nt.length;en<Ii;en++){let Qf=Nt[en];be.update(Qf,Mn),be.bind(Qf,Mn)}}return Mn}function I1(R,O){R.ambientLightColor.needsUpdate=O,R.sunLights.needsUpdate=O,R.sunLightShadows.needsUpdate=O,R.directionalLights.needsUpdate=O,R.directionalLightShadows.needsUpdate=O,R.pointLights.needsUpdate=O,R.pointLightShadows.needsUpdate=O,R.spotLights.needsUpdate=O,R.spotLightShadows.needsUpdate=O,R.rectAreaLights.needsUpdate=O,R.hemisphereLights.needsUpdate=O}function L1(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(R,O,Y){let q=We.get(R);q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),We.get(R.texture).__webglTexture=O,We.get(R.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Y,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,O){let Y=We.get(R);Y.__webglFramebuffer=O,Y.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(R,O=0,Y=0){H=R,D=O,U=Y;let q=null,X=!1,ge=!1;if(R){let ve=We.get(R);if(ve.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(z.FRAMEBUFFER,ve.__webglFramebuffer),ce.copy(R.viewport),J.copy(R.scissor),le=R.scissorTest,pe.viewport(ce),pe.scissor(J),pe.setScissorTest(le),V=-1;return}else if(ve.__webglFramebuffer===void 0)Ye.setupRenderTarget(R);else if(ve.__hasExternalTextures)Ye.rebindTextures(R,We.get(R.texture).__webglTexture,We.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let $e=R.depthTexture;if(ve.__boundDepthTexture!==$e){if($e!==null&&We.has($e)&&(R.width!==$e.image.width||R.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(R)}}let Me=R.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(ge=!0);let Ve=We.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ve[O])?q=Ve[O][Y]:q=Ve[O],X=!0):R.samples>0&&Ye.useMultisampledRTT(R)===!1?q=We.get(R).__webglMultisampledFramebuffer:Array.isArray(Ve)?q=Ve[Y]:q=Ve,ce.copy(R.viewport),J.copy(R.scissor),le=R.scissorTest}else ce.copy(Ue).multiplyScalar(se).round(),J.copy(nt).multiplyScalar(se).round(),le=Tt;if(Y!==0&&(q=N),pe.bindFramebuffer(z.FRAMEBUFFER,q)&&pe.drawBuffers(R,q),pe.viewport(ce),pe.scissor(J),pe.setScissorTest(le),X){let ve=We.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+O,ve.__webglTexture,Y)}else if(ge){let ve=O;for(let Me=0;Me<R.textures.length;Me++){let Ve=We.get(R.textures[Me]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Me,Ve.__webglTexture,Y,ve)}}else if(R!==null&&Y!==0){let ve=We.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ve.__webglTexture,Y)}V=-1};function Zf(R){let O=We.get(R);return(O.__readFormat!==R.format||O.__readType!==R.type)&&(O.__readFormat=R.format,O.__readType=R.type,O.__formatReadable=Ft.textureFormatReadable(R.format),O.__typeReadable=Ft.textureTypeReadable(R.type)),O}this.readRenderTargetPixels=function(R,O,Y,q,X,ge,Ie,ve=0){if(!(R&&R.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=We.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ie!==void 0&&(Me=Me[Ie]),Array.isArray(Me)&&(Me=Me[0]),Me){let Ve=pe.getBoundFramebuffer(z.READ_FRAMEBUFFER);pe.bindFramebuffer(z.READ_FRAMEBUFFER,Me);try{let $e=R.textures[ve],ot=$e.format,De=$e.type;R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ve);let it=Zf($e);if(it.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(it.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=R.width-q&&Y>=0&&Y<=R.height-X&&z.readPixels(O,Y,q,X,he.convert(ot),he.convert(De),ge)}finally{pe.bindFramebuffer(z.READ_FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(R,O,Y,q,X,ge,Ie,ve=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=We.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ie!==void 0&&(Me=Me[Ie]),Array.isArray(Me)&&(Me=Me[0]),Me)if(O>=0&&O<=R.width-q&&Y>=0&&Y<=R.height-X){let Ve=pe.getBoundFramebuffer(z.READ_FRAMEBUFFER);pe.bindFramebuffer(z.READ_FRAMEBUFFER,Me);let $e=R.textures[ve],ot=$e.format,De=$e.type;R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ve);let it=Zf($e);if(it.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(it.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Vt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Vt),z.bufferData(z.PIXEL_PACK_BUFFER,ge.byteLength,z.STREAM_READ),z.readPixels(O,Y,q,X,he.convert(ot),he.convert(De),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),pe.bindFramebuffer(z.READ_FRAMEBUFFER,Ve);let Lt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await h0(z,Lt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Vt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ge),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Vt),z.deleteSync(Lt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,O=null,Y=0){let q=Math.pow(2,-Y),X=Math.floor(R.image.width*q),ge=Math.floor(R.image.height*q),Ie=O!==null?O.x:0,ve=O!==null?O.y:0;Ye.setTexture2D(R,0),pe.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,Y,0,0,Ie,ve,X,ge),pe.unbindTexture()},this.copyTextureToTexture=function(R,O,Y=null,q=null,X=0,ge=0){let Ie,ve,Me,Ve,$e,ot,De,it,Vt,Lt=R.isCompressedTexture?R.mipmaps[ge]:R.image;if(Y!==null)Ie=Y.max.x-Y.min.x,ve=Y.max.y-Y.min.y,Me=Y.isBox3?Y.max.z-Y.min.z:1,Ve=Y.min.x,$e=Y.min.y,ot=Y.isBox3?Y.min.z:0;else{let ct=Math.pow(2,-X);Ie=Math.floor(R.width*ct),ve=Math.floor(R.height*ct),R.isDataArrayTexture?Me=Lt.depth:R.isData3DTexture?Me=Math.floor(Lt.depth*ct):Me=1,Ve=0,$e=0,ot=0}q!==null?(De=q.x,it=q.y,Vt=q.z):(De=0,it=0,Vt=0);let Pt=he.convert(O.format),Sn=he.convert(O.type),Le;O.isData3DTexture?(Ye.setTexture3D(O,0),Le=z.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ye.setTexture2DArray(O,0),Le=z.TEXTURE_2D_ARRAY):(Ye.setTexture2D(O,0),Le=z.TEXTURE_2D),pe.activeTexture(z.TEXTURE0),pe.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,O.flipY),pe.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),pe.pixelStorei(z.UNPACK_ALIGNMENT,O.unpackAlignment);let In=pe.getParameter(z.UNPACK_ROW_LENGTH),gt=pe.getParameter(z.UNPACK_IMAGE_HEIGHT),Hs=pe.getParameter(z.UNPACK_SKIP_PIXELS),Mn=pe.getParameter(z.UNPACK_SKIP_ROWS),Ja=pe.getParameter(z.UNPACK_SKIP_IMAGES);pe.pixelStorei(z.UNPACK_ROW_LENGTH,Lt.width),pe.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Lt.height),pe.pixelStorei(z.UNPACK_SKIP_PIXELS,Ve),pe.pixelStorei(z.UNPACK_SKIP_ROWS,$e),pe.pixelStorei(z.UNPACK_SKIP_IMAGES,ot);let ys=R.isDataArrayTexture||R.isData3DTexture,Ws=O.isDataArrayTexture||O.isData3DTexture;if(R.isDepthTexture){let ct=We.get(R),ln=We.get(O),gi=We.get(ct.__renderTarget),Nt=We.get(ln.__renderTarget);pe.bindFramebuffer(z.READ_FRAMEBUFFER,gi.__webglFramebuffer),pe.bindFramebuffer(z.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let en=0;en<Me;en++)ys&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,We.get(R).__webglTexture,X,ot+en),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,We.get(O).__webglTexture,ge,Vt+en)),z.blitFramebuffer(Ve,$e,Ve+Ie,$e+ve,De,it,De+Ie,it+ve,z.DEPTH_BUFFER_BIT,z.NEAREST);pe.bindFramebuffer(z.READ_FRAMEBUFFER,null),pe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(X!==0||R.isRenderTargetTexture||We.has(R)){let ct=We.get(R),ln=We.get(O);pe.bindFramebuffer(z.READ_FRAMEBUFFER,B),pe.bindFramebuffer(z.DRAW_FRAMEBUFFER,G);for(let gi=0;gi<Me;gi++)ys?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ct.__webglTexture,X,ot+gi):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ct.__webglTexture,X),Ws?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ln.__webglTexture,ge,Vt+gi):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ln.__webglTexture,ge),X!==0?z.blitFramebuffer(Ve,$e,Ve+Ie,$e+ve,De,it,De+Ie,it+ve,z.COLOR_BUFFER_BIT,z.NEAREST):Ws?z.copyTexSubImage3D(Le,ge,De,it,Vt+gi,Ve,$e,Ie,ve):z.copyTexSubImage2D(Le,ge,De,it,Ve,$e,Ie,ve);pe.bindFramebuffer(z.READ_FRAMEBUFFER,null),pe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ws?R.isDataTexture||R.isData3DTexture?z.texSubImage3D(Le,ge,De,it,Vt,Ie,ve,Me,Pt,Sn,Lt.data):O.isCompressedArrayTexture?z.compressedTexSubImage3D(Le,ge,De,it,Vt,Lt.width,Lt.height,Me,Pt,Lt.data):z.texSubImage3D(Le,ge,De,it,Vt,Ie,ve,Me,Pt,Sn,Lt):R.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ge,De,it,Ie,ve,Pt,Sn,Lt.data):R.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ge,De,it,Lt.width,Lt.height,Pt,Lt.data):z.texSubImage2D(z.TEXTURE_2D,ge,De,it,Ie,ve,Pt,Sn,Lt);pe.pixelStorei(z.UNPACK_ROW_LENGTH,In),pe.pixelStorei(z.UNPACK_IMAGE_HEIGHT,gt),pe.pixelStorei(z.UNPACK_SKIP_PIXELS,Hs),pe.pixelStorei(z.UNPACK_SKIP_ROWS,Mn),pe.pixelStorei(z.UNPACK_SKIP_IMAGES,Ja),ge===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&z.generateMipmap(Le),pe.unbindTexture()},this.initRenderTarget=function(R){We.get(R).__webglFramebuffer===void 0&&Ye.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Ye.setTextureCube(R,0):R.isData3DTexture?Ye.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Ye.setTexture2DArray(R,0):Ye.setTexture2D(R,0),pe.unbindTexture()},this.resetState=function(){D=0,U=0,H=null,pe.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};var Pe=Math.PI/180,Nd=2451545,ha=9.80665,K=(i,e,t)=>i<e?e:i>t?t:i,ua=(i,e,t)=>i+(e-i)*t,En=(i,e,t)=>{let n=K((t-i)/(e-i),0,1);return n*n*(3-2*n)},fn=(i,e)=>1-Math.exp(-i*e);var Y0=[["Sagittarius A*","The galaxy","hole",-1457.70863,-2606.08667,26502.3074,322e-7,0,0,[],"The black hole in the centre of the galaxy, as heavy as 4.3 million Suns. The glowing gas around it is bent into a ring by its gravity. Stars crowd around it."],["S2","The galaxy","star",-1457.69249,-2606.06052,26502.3109,0,25e3,7,[],"It circles the central black hole every 16 years, at up to 7,700 km/s."],["Pistol Star","The galaxy","star",-1312.76279,-2366.21882,24853.1218,0,11800,306,[],"One of the brightest stars known, close to the centre of the galaxy. Dust hides it from our eyes, so it was found in infrared light."],["Orion Nebula","Nebulae","cloud",143.996349,-645.010766,-1170.28294,24,0,0,[3,1,.55,.25,1.15,.16,.75,20,90],"The nearest place where many big stars are being born. You can see it without a telescope, as the middle star of Orion's sword."],["Horsehead Nebula","Nebulae","horse",113.856054,-598.671135,-1232.58049,9,0,0,[5,1,.06,.12,1,0,1,0,14],"A cold cloud of dust in the shape of a horse's head, in front of glowing hydrogen."],["Eagle Nebula, Pillars of Creation","Nebulae","pillars",453.535353,945.397479,5602.72517,20,0,0,[7,.8,.75,.15,1,.1,.8,0,60],"Columns of gas and dust, five light-years tall, where new stars are forming."],["Carina Nebula","Nebulae","cloud",-4041.42519,-7289.29612,1668.24594,230,0,0,[11,1,.5,.2,1.1,.2,1,-30,160],"One of the largest nebulae in the galaxy, four times wider than the Orion Nebula and home to Eta Carinae."],["Lagoon Nebula","Nebulae","cloud",58.9257429,-67.9746329,4099.01296,110,0,0,[13,1,.3,.22,1.5,.08,1,10,90],"A star nursery cut in two by a dark lane of dust."],["Trifid Nebula","Nebulae","cloud",44.4705123,33.3579311,4099.62311,34,0,0,[19,1,.12,.7,1,.02,1.3,0,40],"Three dark lanes divide a red nebula, with a blue one beside it that only reflects starlight."],["Omega Nebula","Nebulae","cloud",470.326211,686.950962,5436.62502,40,0,0,[23,1,.35,.15,1.7,.05,.9,25,50],"One of the brightest and heaviest star nurseries of the galaxy, also called the Swan Nebula."],["Rosette Nebula","Nebulae","cloud",-719.14461,-1629.8288,-4885.33408,130,0,0,[29,1,.45,.08,1,.42,.7,0,70],"The wind of the young stars in the middle has blown a hole in it."],["North America Nebula","Nebulae","cloud",1306.54025,2195.81642,480.981101,90,0,0,[31,1,.22,.1,1.2,.1,1.3,40,80],"A cloud of glowing hydrogen beside Deneb. Dark dust in front of it gives it its shape."],["Heart Nebula","Nebulae","cloud",2811.96964,5159.3027,-4660.94652,240,0,0,[37,1,.3,.06,1.05,.5,.7,15,80],"A bubble of hydrogen, lit by the hot young stars at its heart."],["California Nebula","Nebulae","cloud",392.259185,265.258199,-880.77853,42,0,0,[41,1,.08,.05,2.8,0,.5,-25,10],"A long cloud that glows in the light of the hot star Menkib."],["Bubble Nebula","Nebulae","shell",3370.36117,5940.0314,-1940.79689,8,0,0,[43,.8,.65,.25,1,.7,.3,0,2],"A bubble seven light-years wide, blown by the wind of one very hot star."],["Pleiades","Star clusters","cloud",222.19343,31.6392926,-383.09925,13,0,0,[47,0,.03,.5,1.1,0,.15,60,90],"The Seven Sisters. They shine on a cloud of dust that they are flying through."],["Crab Nebula","Star remains","web",668.280271,-146.841646,-6463.8873,11,0,0,[53,.8,.4,1.6,1.35,0,.1,-45,1],"What is left of a star whose explosion was seen in the year 1054. A pulsar turns 30 times a second in the middle."],["Veil Nebula","Star remains","web",1401.28772,1726.08401,903.895302,130,0,0,[59,1,.95,.05,1.1,1,0,0,0],"Threads of gas from a star that exploded 10,000 to 20,000 years ago. It covers six times the width of the full Moon."],["Cassiopeia A","Star remains","web",5623.3565,8994.24997,-2912.27218,10,0,0,[61,1,.55,.5,1,.6,0,0,1],"The shell of a star whose light would have reached the Earth around 1680. It is still racing outwards."],["Ring Nebula","Star remains","shell",499.203197,2118.98513,1365.86903,2.6,0,0,[67,1,.75,.35,1.3,.66,0,60,1],"The outer layers of a star like the Sun, blown off when it died. The Sun will do the same in some five billion years."],["Helix Nebula","Star remains","shell",565.196452,-120.232119,308.418884,5.7,0,0,[71,1,.6,.3,1.12,.62,.1,20,1],"One of the nearest dying stars, often called the Eye of God."],["Dumbbell Nebula","Star remains","shell",625.363735,914.518047,788.781935,2.9,0,0,[73,.8,.9,.25,1.45,.3,0,35,1],"The first nebula of its kind to be found, in 1764."],["Cat's Eye Nebula","Star remains","shell",-8.24266949,3299.98704,-4.1906805,.42,0,0,[79,.75,1,.45,1.35,.5,0,-20,1],"A dying star that has thrown off shell after shell of gas."],["Butterfly Nebula","Star remains","wings",-543.654751,-825.06074,3253.2621,3,0,0,[83,1,.5,.3,1,0,.2,-8,1],"Two wings of gas from one of the hottest stars known, at more than 200,000 degrees."],["Eta Carinae","Star remains","wings",-3585.12615,-6423.85474,1459.7811,.65,0,0,[89,.9,.3,.6,1,1,.4,40,1],"Two giant stars inside two clouds that they threw out in the 1840s. One of them may explode soon, on the scale of stars."],["Omega Centauri","Star clusters","ball",-10732.0297,-9857.96448,8928.16753,150,0,0,[5200,.16],"The biggest ball of stars in the galaxy: ten million of them, 12 billion years old. It may be the heart of a small galaxy that ours swallowed."],["47 Tucanae","Star clusters","ball",4436.52036,-12844.4196,5058.47517,120,0,0,[4600,.1],"A bright ball of about a million old stars, beside the Small Magellanic Cloud in the sky."],["Hercules Cluster","Star clusters","ball",-6252.57969,19642.2507,10645.5264,145,0,0,[4200,.13],"Several hundred thousand old stars. In 1974 people sent it a radio message, which will arrive in some 23,000 years."],["Double Cluster","Star clusters","group",3328.9658,4848.1774,-4654.37027,110,0,0,[900,.25],"Two young star clusters side by side, only about 14 million years old."],["Westerlund 1","Star clusters","group",-2811.33566,-5097.77992,11511.6911,9,0,0,[700,.2],"The heaviest young star cluster in the galaxy, full of giant stars, behind thick dust."],["Hyades","Star clusters","sky",58.1537566,-15.3986189,-140.677017,20,0,0,[],"The nearest star cluster to the Sun. It draws the face of Taurus, the bull."],["Betelgeuse","Famous stars","star",11.4478491,-151.298669,-526.575407,0,3600,760,[],"A red giant at the shoulder of Orion. In the place of the Sun it would reach past the orbit of Mars. It will explode one day."],["Rigel","Famous stars","star",167.743042,-444.511741,-716.848369,0,12100,79,[],"The blue giant at the foot of Orion, 120,000 times brighter than the Sun."],["Antares","Famous stars","star",-189.647575,-43.8210506,514.405981,0,3660,680,[],"The red heart of the Scorpion, a giant near the end of its life."],["Polaris","Famous stars","star",4.52640379,408.676253,-181.031024,0,6015,46,[],"The North Star. The axis of the Earth points almost straight at it."],["Deneb","Famous stars","star",1191.52201,2262.51103,547.30624,0,8525,203,[],"One of the farthest stars that you can see with your own eyes."],["Canopus","Famous stars","star",-19.5989355,-300.559599,-73.3471838,0,7400,73,[],"The second brightest star of the night sky."],["Arcturus","Famous stars","star",-28.7649299,18.7569467,12.947809,0,4290,25.4,[],"An orange giant, and the brightest star of the northern sky."],["Aldebaran","Famous stars","star",22.353916,-6.19320371,-60.7202328,0,3900,45,[],"The eye of the bull, an orange giant."],["Mira","Famous stars","star",245.902728,-82.3729645,-150.819571,0,3e3,370,[],"A red giant that swells and shrinks. In 332 days it goes from easy to see to invisible, and back."],["Algol","Famous stars","star",46.3186613,34.3376771,-69.1050327,0,12550,2.7,[],"The Demon Star. It dims every 2.9 days, when a second star passes in front of it."],["VY Canis Majoris","Famous stars","star",-1218.42022,-2803.31478,-2291.13038,0,3490,1420,[],"One of the largest stars known. In the place of the Sun it would swallow Jupiter."],["UY Scuti","Famous stars","star",692.303617,1106.42689,5753.82788,0,3550,909,[],"A red giant hundreds of times wider than the Sun. It was once thought to be the largest star of all."],["Stephenson 2 DFK 1","Famous stars","star",3185.89806,5528.93303,17790.1926,0,3200,2150,[],"Perhaps the largest star known, but its size is very uncertain."],["Cygnus X-1","Famous stars","star",2905.16365,5843.02441,3042.87527,0,31e3,22,[],"A blue giant with a black hole beside it that pulls gas from it: the first black hole that was widely accepted. The hole itself is too small to see."],["TRAPPIST-1","Famous stars","star",39.4425025,.449815642,10.0287918,0,2566,.119,[],"A tiny red star with seven planets the size of the Earth."],["Tabby's Star","Famous stars","star",549.240804,1300.21135,410.712767,0,6750,1.58,[],"It dims in a strange way, probably because of clouds of dust around it."],["Large Magellanic Cloud","Beyond the galaxy","sky",8928.33646,-162463.687,9738.33026,26e3,0,0,[],"A small galaxy that circles ours. It is easy to see from the southern half of the Earth."],["Tarantula Nebula","Beyond the galaxy","cloud",5314.87956,-159744.888,7302.24142,900,0,0,[97,1,.7,.3,1.1,.12,.7,0,200],"The most active star nursery near us, in the Large Magellanic Cloud. In the place of the Orion Nebula it would cast shadows on the Earth."],["R136a1","Beyond the galaxy","star",5394.56542,-162740.085,7454.08916,0,46e3,43,[],"The heaviest star known, about 200 times the mass of the Sun, in the middle of the Tarantula Nebula."],["Small Magellanic Cloud","Beyond the galaxy","sky",57489.0723,-180675.567,63650.1864,19e3,0,0,[],"The smaller companion of our galaxy."],["Andromeda Galaxy","Beyond the galaxy","disc",184647042e-2,137434422e-2,-975563.921,152e3,0,0,[9e3,.12],"The nearest big galaxy, with about a trillion stars. Its light left when the first humans were living on the Earth."]];var p2={pressure:101.325,density:1.225,scaleHeight:8200,temperature:288,top:12e4,rayleigh:[56e-7,14e-6,305e-7],rayleighH:8e3,mie:[42e-7,42e-7,42e-7],mieAbsorb:[45e-8,45e-8,45e-8],mieH:1200,mieG:[.8,.8,.8],ozone:[65e-8,1881e-9,85e-9],albedo:.3},m2={pressure:.61,density:.02,scaleHeight:11100,temperature:210,top:11e4,rayleigh:[12e-8,28e-8,65e-8],rayleighH:11100,mie:[23e-6,176e-7,116e-7],mieAbsorb:[5e-7,28e-7,74e-7],mieH:11e3,mieG:[.62,.68,.79],albedo:.22},g2={pressure:9200,density:65,scaleHeight:15900,temperature:737,top:16e4,rayleigh:[4e-6,6e-6,5e-6],rayleighH:15900,mie:[3e-5,22e-6,9e-6],mieAbsorb:[2e-7,2e-6,9e-6],mieH:14e3,mieG:[.7,.7,.7],albedo:.5},v2={pressure:147,density:5.4,scaleHeight:21e3,temperature:94,top:4e5,rayleigh:[12e-7,22e-7,34e-7],rayleighH:21e3,mie:[16e-6,105e-7,42e-7],mieAbsorb:[3e-7,24e-7,6e-6],mieH:45e3,mieG:[.55,.55,.55],albedo:.2},y2={pressure:.001,density:1e-5,scaleHeight:5e4,temperature:44,top:22e4,rayleigh:[12e-8,26e-8,55e-8],rayleighH:45e3,mie:[2e-7,2e-7,22e-8],mieAbsorb:[0,0,0],mieH:4e4,mieG:[.6,.6,.6],albedo:.5},nh=(i,e,t)=>({pressure:100,density:i,scaleHeight:e,temperature:130,top:e*13,rayleigh:[35e-8*t[0],8e-7*t[1],17e-7*t[2]],rayleighH:e,mie:[7e-7,7e-7,7e-7],mieAbsorb:[0,0,0],mieH:e*.6,mieG:[.6,.6,.6],albedo:.5}),ne=[{id:"sun",name:"Sun",parent:null,kind:"star",gm:132712440018e9,radius:6957e5,spin:[286.13,63.87,84.176,14.1844],color:16773597,albedo:1,blurb:"Our star. Its surface is about 5,500 \xB0C and it holds 99.8% of the mass of the Solar System."},{id:"mercury",name:"Mercury",parent:"sun",kind:"rock",gm:22032e9,radius:2439400,spin:[281.0103,61.4155,329.5988,6.1385108],map:"mercury",height:"mercury",color:9406592,albedo:.14,rough:.55,craters:1,blurb:"The smallest planet and the closest to the Sun. Days reach 430 \xB0C and nights fall to -180 \xB0C."},{id:"venus",name:"Venus",parent:"sun",kind:"rock",gm:324859e9,radius:6051e3,spin:[272.76,67.16,160.2,-1.4813688],air:g2,deck:{height:62e3,map:"venus_clouds",color:15785134},map:"venus",tint:[.5,1.85,2.6],height:"venus",color:15258530,albedo:.69,rough:.35,craters:.05,blurb:"Hidden under thick acid clouds. The air at the ground presses 92 times harder than on Earth."},{id:"earth",name:"Earth",parent:"sun",kind:"rock",gm:3986004418e5,radius:6371e3,spin:[0,90,190.147,360.9856235],air:p2,map:"earth",height:"earth",color:8363460,albedo:.37,rough:.45,craters:0,blurb:"Home. The only world known to carry oceans, breathable air and life."},{id:"moon",name:"Moon",parent:"earth",kind:"rock",gm:49048695e5,radius:1737400,spin:[269.9949,66.5392,38.3213,13.17635815],orbit:3844e5,map:"moon",height:"moon",color:10657688,albedo:.12,rough:.5,craters:1,patches:["p_taurus","p_apollo17","p_tranquility","p_hadley","p_tycho","p_copernicus"],blurb:"Earth\u2019s only natural moon. Twelve people have walked here, all between 1969 and 1972."},{id:"mars",name:"Mars",parent:"sun",kind:"rock",gm:4282837e7,radius:3396190,spin:[317.68143,52.8865,176.63,350.89198226],air:m2,map:"mars",height:"mars",color:12614222,albedo:.17,rough:.45,craters:.45,patches:["p_olympus","p_valles","p_gale_wide","p_gale","p_jezero_wide","p_jezero"],blurb:"A cold desert with the tallest volcano and one of the longest canyons in the Solar System."},{id:"phobos",name:"Phobos",parent:"mars",kind:"rock",gm:708700,radius:11100,spin:[317.68,52.9,35.06,1128.844585],orbit:9376e3,map:"phobos",height:"phobos",color:7168602,albedo:.07,rough:.5,craters:1,blurb:"A 22 km lump that circles Mars three times a day and is slowly spiralling in."},{id:"deimos",name:"Deimos",parent:"mars",kind:"rock",gm:96200,radius:6200,spin:[316.65,53.52,79.41,285.161897],orbit:23463e3,color:8089702,albedo:.07,rough:.7,craters:.5,blurb:"The smaller moon of Mars. You could jump off it and never come back down."},{id:"vesta",name:"Vesta",parent:"sun",kind:"rock",gm:17288e6,radius:262700,spin:[309.031,42.235,285.39,1617.3329428],map:"vesta",height:"vesta",color:10327178,albedo:.42,rough:.5,craters:1,blurb:"The brightest asteroid. A giant impact tore a hole at its south pole deeper than Everest is high."},{id:"ceres",name:"Ceres",parent:"sun",kind:"rock",gm:626325e5,radius:47e4,spin:[291.418,66.764,170.65,952.1532],map:"ceres",height:"ceres",color:7302764,albedo:.09,rough:.5,craters:1,blurb:"The largest object in the asteroid belt, with bright salt deposits in Occator crater."},{id:"jupiter",name:"Jupiter",parent:"sun",kind:"gas",gm:126686534e9,radius:71492e3,squash:.93513,spin:[268.056595,64.495303,284.95,870.536],air:nh(.16,27e3,[1,1,1]),map:"jupiter",color:13219226,albedo:.52,blurb:"The largest planet. The Great Red Spot is a storm wider than Earth."},{id:"io",name:"Io",parent:"jupiter",kind:"rock",gm:5959916e6,radius:1821600,spin:[268.05,64.5,200.39,203.4889538],orbit:4218e5,map:"io",color:14206058,albedo:.63,rough:.35,craters:0,blurb:"The most volcanic world known, squeezed and heated by Jupiter\u2019s gravity."},{id:"europa",name:"Europa",parent:"jupiter",kind:"rock",gm:3202739e6,radius:1560800,spin:[268.08,64.51,36.022,101.3747235],orbit:6711e5,map:"europa",color:13878443,albedo:.67,rough:.22,craters:.04,blurb:"A cracked shell of ice over a salt-water ocean that may be 100 km deep."},{id:"ganymede",name:"Ganymede",parent:"jupiter",kind:"rock",gm:9887834e6,radius:2631200,spin:[268.2,64.57,44.064,50.3176081],orbit:10704e5,map:"ganymede",color:9406070,albedo:.43,rough:.35,craters:.6,blurb:"The largest moon in the Solar System, bigger than Mercury."},{id:"callisto",name:"Callisto",parent:"jupiter",kind:"rock",gm:7179289e6,radius:2410300,spin:[268.72,64.83,259.51,21.5710715],orbit:18827e5,map:"callisto",color:6971221,albedo:.17,rough:.4,craters:1,blurb:"The most heavily cratered object known. Its surface is four billion years old."},{id:"saturn",name:"Saturn",parent:"sun",kind:"gas",gm:37931187e9,radius:60268e3,squash:.90204,spin:[40.589,83.537,38.9,810.7939024],air:nh(.19,59500,[1,.9,.7]),map:"saturn",color:14469536,albedo:.47,blurb:"The ringed planet. The main rings span 280,000 km but are often only about 10 m thick."},{id:"enceladus",name:"Enceladus",parent:"saturn",kind:"rock",gm:72027e5,radius:252100,spin:[40.66,83.52,6.32,262.7318996],orbit:238042e3,map:"enceladus",color:15660022,albedo:1,rough:.35,craters:.35,blurb:"A bright ice moon that sprays its hidden ocean into space from its south pole."},{id:"tethys",name:"Tethys",parent:"saturn",kind:"rock",gm:41207e6,radius:531100,spin:[40.66,83.52,8.95,190.6979085],orbit:29467e4,map:"tethys",color:14079700,albedo:.8,rough:.45,craters:1,blurb:"Nearly pure water ice, with a canyon that runs three quarters of the way around it."},{id:"dione",name:"Dione",parent:"saturn",kind:"rock",gm:73113e6,radius:561400,spin:[40.66,83.52,357.6,131.5349316],orbit:37742e4,map:"dione",color:12895428,albedo:.7,rough:.45,craters:1,blurb:"An icy moon with bright cliffs hundreds of metres high."},{id:"rhea",name:"Rhea",parent:"saturn",kind:"rock",gm:15394e7,radius:763800,spin:[40.38,83.55,235.16,79.6900478],orbit:52707e4,map:"rhea",color:12171187,albedo:.7,rough:.45,craters:1,blurb:"Saturn\u2019s second largest moon, an old and battered ball of ice."},{id:"titan",name:"Titan",parent:"saturn",kind:"rock",gm:8978138e6,radius:2574700,spin:[39.4827,83.4279,186.5855,22.5769768],orbit:122187e4,air:v2,deck:{height:13e4,color:14260805},map:"titan",color:14262862,albedo:.22,rough:.3,craters:.03,blurb:"The only moon with thick air. Its lakes and rain are liquid methane."},{id:"iapetus",name:"Iapetus",parent:"saturn",kind:"rock",gm:1205e8,radius:734500,spin:[318.16,75.03,355.2,4.5379572],orbit:356084e4,map:"iapetus",color:9141356,albedo:.3,rough:.5,craters:1,blurb:"One half is as dark as coal and the other as bright as snow."},{id:"uranus",name:"Uranus",parent:"sun",kind:"gas",gm:5793939e9,radius:25559e3,squash:.97707,spin:[257.311,-15.175,203.81,-501.1600928],air:nh(.42,27700,[.5,.95,1]),color:11918303,albedo:.51,blurb:"An ice giant that rolls around the Sun on its side."},{id:"miranda",name:"Miranda",parent:"uranus",kind:"rock",gm:44e8,radius:235800,spin:[257.43,-15.08,30.7,-254.6906892],orbit:1299e5,color:11118500,albedo:.32,rough:.95,craters:.8,blurb:"A patchwork moon. It has a cliff about 20 km high. No full map exists, so its ground here is generated."},{id:"titania",name:"Titania",parent:"uranus",kind:"rock",gm:228e9,radius:788900,spin:[257.43,-15.1,77.74,-41.3514316],orbit:4363e5,color:10261388,albedo:.35,rough:.5,craters:1,blurb:"The largest moon of Uranus. No full map exists, so its ground here is generated."},{id:"neptune",name:"Neptune",parent:"sun",kind:"gas",gm:6836529e9,radius:24764e3,squash:.98292,spin:[299.36,43.46,249.978,541.1397757],air:nh(.45,19700,[.42,.85,1.1]),color:10274781,albedo:.44,blurb:"The most distant planet, with winds above 2,000 km/h. Its true colour is close to that of Uranus."},{id:"triton",name:"Triton",parent:"neptune",kind:"rock",gm:14276e8,radius:1353400,spin:[299.36,41.17,296.53,-61.2572637],orbit:354759e3,map:"triton",color:13156270,albedo:.76,rough:.25,craters:.08,blurb:"It orbits backwards, so it was probably captured. Nitrogen geysers erupt from its ice."},{id:"pluto",name:"Pluto",parent:"sun",kind:"rock",gm:871e9,radius:1188300,spin:[132.993,-6.163,302.695,56.3625225],air:y2,map:"pluto",height:"pluto",color:13216651,albedo:.52,rough:.4,craters:.35,blurb:"A dwarf planet with a heart-shaped glacier of frozen nitrogen and mountains of water ice."},{id:"charon",name:"Charon",parent:"pluto",kind:"rock",gm:1058e8,radius:606e3,spin:[132.993,-6.163,122.695,56.3625225],orbit:19596e3,map:"charon",height:"charon",color:9276040,albedo:.3,rough:.45,craters:.6,blurb:"Half as wide as Pluto. The two always show each other the same face."}],dt=Object.fromEntries(ne.map((i,e)=>[i.id,e]));var K0=[["Proxima Centauri",-1.5477184,-2.9902948,2.5875601,2990,.00157,.154,.122,15.52,"M5.5V","The nearest star to the Sun. A small red star that flares often, with at least one planet the size of the Earth."],["Alpha Centauri B",-1.6237793,-2.9399588,2.7547368,5260,.5,.863,.909,5.72,"K1V","It circles its bigger sister once in 80 years."],["Alpha Centauri A",-1.6240913,-2.9400954,2.7548814,5790,1.52,1.22,1.079,4.39,"G2V","Almost a twin of the Sun, and the third brightest star of our night sky."],["Barnard's Star",-.0568308,2.8114833,5.2581849,3200,.0034,.187,.144,13.22,"M4.0V","It crosses our sky faster than any other star: the width of the Moon in 180 years."],["Wolf 359",-7.499693,.0316714,-2.3388752,2810,8386e-7,.1222,.09,16.53,"M6.0V","One of the faintest stars known nearby. A thousand of them give less light than the Sun."],["Lalande 21185",-6.5165811,3.8209193,-3.4493195,3560,.02703,.4322,.39,10.44,"M2.0V",""],["Sirius A",-1.6326123,-5.5521955,-6.5085598,9940,25.4,1.711,2.063,1.41,"A1V","The brightest star of our night sky: 25 times the light of the Sun."],["Sirius B",-1.6328833,-5.552305,-6.508672,25200,.056,.0084,1.018,11.31,"DA2","A white dwarf: the mass of the Sun, packed into a ball smaller than the Earth."],["UV Ceti B",7.5763695,-3.8695578,-2.1301926,2810,.001582,.1678,.1,15.84,"M6.0V","Its flares can make it many times brighter within seconds."],["UV Ceti A",7.5764121,-3.8694981,-2.1302263,2935,.001511,.1503,.102,15.39,"M5.5V",""],["Ross 154",1.9149557,-.1503489,9.5143365,3320,.003993,.191,.17,13.06,"M3.5V",""],["Ross 248",7.3683906,6.8207529,-2.3219823,2935,.002626,.1982,.136,14.79,"M5.5V",""],["Epsilon Eridani",6.1847159,-4.871729,-6.909347,5080,.34,.735,.82,6.2,"K2V","A young star, less than a billion years old, inside wide belts of dust."],["Lacaille 9352",8.4507711,-4.9537857,4.3647218,3755,.03854,.4638,.486,9.76,"M0.5V",""],["Ross 128",-10.9905708,-.0923011,-.6014063,3210,.003472,.1905,.168,13.49,"M4.0V",""],["EZ Aquarii B",10.0458045,-1.2063467,4.5865055,3060,7807e-7,.09942,.11,15.61,"M5.0V",""],["EZ Aquarii A",10.0458189,-1.206343,4.5865172,3060,7388e-7,.09671,.11,15.67,"M5.0V",""],["61 Cygni A",6.4752774,8.9740267,2.7543716,4440,.1511,.6569,.7,7.49,"K5.0V","The first star whose distance was ever measured, by Friedrich Bessel in 1838."],["61 Cygni B",6.4765783,8.972951,2.7548173,4050,.09711,.633,.63,8.31,"K7.0V",""],["Procyon A",-4.7927965,-3.1634044,-9.9208036,6530,6.93,2.048,1.499,2.65,"F5IV","A star close to the end of its calm life. It has begun to swell."],["Procyon B",-4.7927331,-3.1632088,-9.9209218,7740,49e-5,.0123,.602,12.97,"DQ6.5","A white dwarf: the bare core that is left of a star like the Sun."],["Struve 2398 A",1.0780895,11.366702,1.2939449,3430,.01778,.3776,.334,11.17,"M3.0V",""],["Struve 2398 B",1.0782796,11.3666111,1.2945849,3320,.01106,.3179,.248,11.96,"M3.5V",""],["Groombridge 34 A",8.3279742,7.1420977,-3.8260647,3610,.02776,.426,.38,10.32,"M1.5V",""],["Groombridge 34 B",8.3290036,7.1438839,-3.8271384,3320,.003203,.1711,.15,13.3,"M3.5V",""],["DX Cancri",-6.3413907,1.5351793,-9.6873825,2745,6792e-7,.1152,.09,17.01,"M6.5V",""],["Epsilon Indi",5.6765256,-7.8491836,6.8551487,4440,.2641,.8686,.754,6.89,"K5V",""],["Tau Ceti",10.2932282,-4.9994304,-3.3084933,5340,.49,.793,.783,5.68,"G8.5V","A calm star like the Sun, a little smaller and much older."],["GJ 1061",5.023181,-10.4582491,-3.0010895,2935,.0017,.1594,.113,15.26,"M5.5V",""],["YZ Ceti",11.0172057,-4.6862381,-1.8994956,3135,.002335,.1638,.13,14.17,"M4.5V",""],["Luyten's Star",-4.5771515,-3.5081558,-10.9191565,3320,.01092,.3159,.26,11.97,"M3.5V",""],["Teegarden's Star",8.7096725,.0700499,-8.9616799,2745,5582e-7,.1045,.08,17.22,"M6.5V",""],["Kapteyn's Star",1.8982405,-11.8546202,-4.52704,3610,.01681,.3315,.281,10.87,"M1.5V","A very old visitor from the halo of the galaxy. It circles the Milky Way the wrong way round."],["Lacaille 8760",7.6440869,-4.840121,9.2612716,3850,.09322,.6862,.6,8.68,"M0.0V",""],["SCR 1845-6357",1.1208752,-8.532427,9.8287435,2475,1929e-7,.07553,.07,19.38,"M8.5V",""],["Kruger 60 B",6.4304704,11.223201,-1.8904598,3210,.003783,.1989,.176,13.4,"M4.0V",""],["Kruger 60 A",6.4306132,11.22324,-1.8904339,3430,.01014,.2851,.271,11.78,"M3.0V",""],["DENIS J1048-3956",-9.6244064,-9.0095032,.5100767,2475,1967e-7,.07628,.08,19.36,"M8.5V",""],["Ross 614 A",-1.7068918,-5.8673748,-11.8840314,3135,.006323,.2696,.223,13.09,"M4.5V",""],["Ross 614 B",-1.7068753,-5.8673356,-11.8840783,2935,7395e-7,.1052,.111,16.17,"M5.5V",""],["Wolf 1061",-5.2292565,2.2147864,12.8511516,3430,.009047,.2693,.294,11.9,"M3.0V",""],["Van Maanen's Star",13.6884848,.0261185,-3.2619405,6130,16e-5,.011,.67,14.21,"DZ7","The nearest white dwarf that lives alone. It is no bigger than the Earth."],["Gliese 1",11.2638369,-7.9969964,3.1774437,3610,.0268,.4185,.46,10.36,"M1.5V",""],["TZ Arietis",12.291927,.1914239,-7.8351752,3135,.002683,.1756,.14,14.02,"M4.5V",""],["Wolf 424 A",-14.262712,2.9294161,1.003789,2935,.00232,.1863,.143,14.93,"M5.5V",""],["Wolf 424 B",-14.2627349,2.9294214,1.0037286,2680,7855e-7,.13,.131,14.92,"M7V",""],["Gliese 687",-.5622862,14.8208412,-.4870926,3430,.02312,.4306,.401,10.88,"M3.0V",""],["Gliese 674",-1.3830223,-5.9483094,13.5352726,3430,.01908,.3911,.35,11.09,"M3.0V",""],["LHS 292",-13.8709378,-4.4692544,-2.9593233,2745,5174e-7,.1006,.08,17.31,"M6.5V",""],["Gliese 876",14.1469966,-1.7584426,5.3826672,3320,.0125,.338,.37,11.82,"M3.5V",""],["LHS 288",-7.1796752,-13.649508,3.2367683,2935,.001394,.1444,.11,15.48,"M5.5V",""],["GJ 1002",15.662598,-2.0857563,.4028408,2935,.001595,.1545,.11,15.33,"M5.5V",""],["Groombridge 1618",-9.1881086,9.2002934,-9.1262657,4050,.1125,.6813,.67,8.15,"K7.0V",""],["Gliese 412 A",-11.2719321,9.0205639,-6.8901221,3660,.02566,.3984,.48,10.32,"M1.0V",""],["WX Ursae Majoris",-11.2732242,9.0201321,-6.8885734,2935,8418e-7,.1122,.1,16.03,"M5.5V",""],["AD Leonis",-13.7918824,2.480096,-8.1163724,3430,.02398,.4385,.4,10.84,"M3.0V",""],["Gliese 832",8.5302884,-8.6985212,10.6783008,3610,.03164,.4547,.45,10.18,"M1.5V",""],["Gliese 682",-1.1676141,-5.844433,15.2065656,3210,.009021,.3071,.27,12.45,"M4V",""],["Keid B",7.1364464,-7.7763677,-12.4645949,16500,.013,.014,.573,11.02,"DA4","The first white dwarf ever seen, by William Herschel in 1783."],["Keid C",7.136796,-7.7758281,-12.4647314,3210,.006907,.2687,.204,12.74,"M4V",""],["Keid A",7.1423456,-7.7739353,-12.4627332,5228,.4249,.7947,.84,5.93,"K0.5V","Also called 40 Eridani: three stars of three very different kinds."],["EV Lacertae",11.1894526,12.035397,-1.1862716,3320,.01396,.3571,.35,11.7,"M3.5V","In 2008 it threw out a flare thousands of times stronger than any seen on the Sun."],["70 Ophiuchi A",.3973738,7.3061723,15.0199586,5270,.5333,.876,.9,5.66,"K0V",""],["70 Ophiuchi B",.3972919,7.3062936,15.0202915,4440,.1552,.6658,.7,7.46,"K5V",""],["Altair",7.6827731,8.1882526,12.4024359,7700,10.6,1.8,1.79,2.22,"A7V","It turns once in nine hours, so fast that it bulges at the middle."],["EI Cancri A",-11.0941584,.7310659,-12.5946494,2935,.001367,.143,.12,15.5,"M5.5V",""],["EI Cancri B",-11.0942208,.7308535,-12.5946443,2810,9812e-7,.1322,.1,16.36,"M6V",""],["Gliese 3379",-.0043186,-6.0132054,-15.886124,3320,.005437,.2229,.231,12.73,"M3.5V",""],["Gliese 445",-3.3556505,15.3456739,-6.8498042,3320,.008933,.2857,.14,12.19,"M3.5V","The Voyager 1 probe will pass this star in about 40,000 years."],["2MASS J1540-5101",-6.2393523,-8.8240375,13.6035206,2680,.001216,.1618,.09,16.63,"M7V",""],["Gliese 526",-15.3400767,7.2128738,5.18442,3660,.04192,.5092,.28,9.78,"M1V",""],["Stein 2051 A",3.5040403,10.7314063,-14.0103061,3210,.01008,.3246,.252,12.33,"M4V",""],["Stein 2051 B",3.5032405,10.7315699,-14.0103808,10080,.001453,.0125,.675,13.72,"DC5","In 2017 the Hubble telescope weighed this white dwarf by watching it bend the light of a star behind it."],["Gliese 251",-3.6079954,3.2817664,-17.5494738,3430,.01592,.3573,.36,11.29,"M3V",""],["LP 816-60",11.987468,.1788966,13.8663563,3320,.005315,.2204,.224,12.75,"M3.5V",""],["LSR J1835+3259",2.4094851,15.3856538,10.0848744,2475,173e-6,.07153,.075,19.5,"M8.5V",""],["Gliese 205",2.3062942,-8.4226198,-16.4273169,3660,.04714,.54,.556,9.17,"M1V",""],["Gliese 229",-.8045099,-13.3498888,-13.1992379,3610,.0398,.51,.579,9.34,"M1.5V",""],["Sigma Draconis",2.5625261,18.5635676,-1.4970298,5270,.442,.7975,.85,5.87,"K0V",""],["Ross 47",1.4344572,-3.5656907,-18.4931355,3210,.006816,.2669,.35,12.76,"M4V",""],["Gliese 570 A",-12.7771567,-1.4602364,14.2548959,4600,.258,.7998,.802,6.79,"K4V",""],["Gliese 570 B",-12.7779632,-1.4601057,14.2571226,3610,.0619,.636,.55,9.45,"M1.5V",""],["Gliese 693",-.6087668,-10.7145691,15.9300657,3430,.008956,.268,.26,11.91,"M3V",""],["Gliese 754",4.6595236,-7.5868288,17.0925209,3210,.003864,.201,.173,13.37,"M4V",""],["Gliese 908",19.236232,1.1014398,.5104504,3660,.0307,.4358,.37,10.12,"M1V",""],["Gliese 752 A",6.3283925,8.8109821,15.9532762,3495,.03681,.5233,.46,10.24,"M2.5V",""],["VB 10",6.3316097,8.8051288,15.9552313,2570,3162e-7,.08969,.075,18.59,"M8V","One of the smallest stars there can be. With less mass it would not shine at all."],["Gliese 588",-8.7181735,-7.0699579,15.6997996,3495,.03036,.4752,.43,10.45,"M2.5V",""],["Eta Cassiopeiae A",10.0614316,14.1398969,-8.5166857,5930,1.196,1.036,.972,4.6,"G0V",""],["Eta Cassiopeiae B",10.0625004,14.1401494,-8.5169188,4050,.0714,.5427,.57,8.65,"K7V",""],["36 Ophiuchi B",-3.3603004,-1.2028469,19.08703,5185,.337,.7194,.85,6.21,"K1V",""],["36 Ophiuchi A",-3.3614191,-1.2021865,19.0875287,5142,.3472,.7423,.85,6.2,"K1.5V",""],["36 Ophiuchi C",-3.2979826,-1.1781103,19.1000919,4440,.1576,.6709,.71,7.45,"K5V",""],["YZ Canis Minoris",-8.5974387,-5.8495943,-16.5349443,3210,.01034,.3288,.308,12.3,"M4V",""],["GJ 1005 B",18.7631316,-5.4956974,1.0003199,3060,.001215,.124,.112,15.13,"M5V",""],["GJ 1005 A",18.7631415,-5.4957123,1.0002979,3320,.005529,.2247,.179,12.71,"M3.5V",""],["HR 7703 A",8.5825382,-5.3029792,16.8146166,4975,.3069,.7458,.65,6.41,"K2.5V",""],["HR 7703 B",8.5831385,-5.3029557,16.814935,3210,.007835,.2862,.24,12.6,"M4V",""],["82 Eridani",9.2561153,-16.7307025,-4.7618529,5490,.652,.8926,.7,5.35,"G8V",""],["Gliese 268",-4.6458669,5.4240093,-18.4043179,3135,.01018,.3421,.226,12.57,"M4.5V",""],["Delta Pavonis",4.2786659,-13.9924593,13.4772234,5490,1.278,1.25,1.051,4.62,"G8IV","The nearest star like the Sun that is starting to grow old and swell."],["Gliese 784",7.8188627,-8.3774612,16.5209809,3850,.06789,.5856,.5564,9.02,"M0V",""],["G 240-72",-.3433977,20.1978216,-1.5326637,5600,1384e-7,.0125,.6,15.25,"DX9",""],["Gliese 555",-15.5663906,.8814984,13.147404,3210,.01,.3234,.3072,12.34,"M4.0V",""],["EQ Pegasi A",19.0589328,7.3260781,-.6136678,3320,.01904,.417,.3962,11.37,"M3.5V",""],["EQ Pegasi B",19.0592068,7.3261336,-.6141637,3135,.004673,.2317,.2201,13.42,"M4.5V",""],["Gliese 581",-13.1267339,3.6589525,15.3811171,3430,.01221,.3129,.2973,11.57,"M3.0V",""],["Gliese 338 A",-9.3921899,11.7795395,-14.1337017,3850,.09712,.7005,.6654,8.63,"M0V",""],["Gliese 338 B",-9.3935234,11.7801671,-14.1346256,4050,.06844,.5314,.5397,8.69,"K7V",""],["LHS 2090",-13.6358627,1.6714493,-15.5360011,2745,6349e-7,.1114,.1058,17.08,"M6.5V",""],["Furuhjelm 46 A",-3.0169153,19.3250185,7.1354245,3430,.0226,.4257,.4044,10.9,"M3V",""],["Furuhjelm 46 B",-3.016929,19.3250852,7.1354541,3320,.01977,.425,.4038,11.32,"M3.5V",""],["LP 944-20",9.8220043,-16.7068896,-7.9870241,2380,1888e-7,.08082,.07677,19.65,"M9V",""],["LP 658-2",.4426492,-9.7346503,-18.6136818,4582,6204e-8,.0125,.6,15.4,"DZ11",""],["GL Virginis",-20.6159631,4.4137442,-.0474537,3060,.001742,.1485,.1411,14.74,"M5V",""],["Gliese 625",-4.9454696,20.2374412,3.5359919,3560,.01455,.3171,.3013,11.11,"M2.0V",""],["Gliese 644 B",-5.8319306,5.1986644,19.7037289,3210,.01042,.33,.5864,10.94,"M4V",""],["Gliese 644 A",-5.8319124,5.1986559,19.7037415,3430,.0279,.473,.4494,10.68,"M3V",""],["Gliese 643",-5.836577,5.1981165,19.709502,3320,.005697,.2281,.2167,12.68,"M3.5V",""],["GJ 1128",-6.3120721,-19.868252,3.9196293,3210,.00282,.1717,.1631,13.71,"M4.0V",""],["VB 8",-5.8245204,5.19599,19.7244375,2680,4382e-7,.0971,.09224,17.74,"M7.0V",""],["HD 219134",11.328515,17.3803559,-4.9829654,4850,.3019,.7782,.7592,6.5,"K3V","At least five planets are known here, two of them rocky."],["GJ 3737",-16.7921393,-11.2377405,8.0021531,3135,.003867,.2108,.2003,13.62,"M4.5V",""],["Gliese 408",-19.5940288,5.7496676,-8.2080341,3430,.02324,.4317,.4102,10.87,"M3.0V",""],["Xi Bootis B",-15.2490451,12.2344023,10.1117608,4600,.09964,.497,.5884,7.82,"K4V",""],["Xi Bootis A",-15.2492044,12.2345482,10.1122358,5490,.5425,.8142,.8688,5.55,"G8V",""],["Gliese 299",-11.8812091,-4.1907608,-18.1316474,3135,.003674,.2055,.1952,13.68,"M4.5V",""],["GJ 3522",-15.3707723,-3.1858597,-15.5279122,3320,.01316,.3467,.3294,11.77,"M3.5V",""],["Gliese 829",16.6964672,11.2631691,9.1295866,3430,.01813,.3813,.3622,11.14,"M3V",""],["Scholz's Star",-7.4986613,-11.2940481,-17.5420482,2380,3025e-7,.1023,.09718,19.14,"M9.5V","About 70,000 years ago it passed less than one light-year from the Sun."],["LTT 1445 B",15.0470086,-11.9482844,-11.4878245,3320,.008936,.2857,.2714,12.19,"M3.5V",""],["LTT 1445 A",15.0471719,-11.9487702,-11.4879871,3430,.007964,.2527,.2401,12.04,"M3.0V",""],["Gliese 880",20.6522783,8.187735,2.8431398,3560,.03334,.48,.646,9.46,"M2.0V",""],["Gliese 402",-21.5435315,-.1950398,-7.2215105,3060,.00455,.24,.4018,12.46,"M5.0V",""],["Gliese 393",-21.1625259,-3.2239719,-8.2832405,3495,.03139,.4833,.4591,10.41,"M2.5V",""],["Gliese 809",7.3594042,21.7291804,-.9184175,3560,.03334,.48,.6746,9.36,"M2.0V",""],["LSPM J2146+3813",15.0752015,17.002072,3.4662442,3060,.005153,.2554,.2426,13.56,"M5V",""],["LHS 3003",-14.5486501,-4.3413213,17.2808483,2680,3773e-7,.0901,.0856,17.9,"M7.0V",""],["GJ 1068",6.3267174,-21.9781402,-3.7842541,3135,.00203,.1527,.1451,14.32,"M4.5V",""],["GJ 1286",23.2499853,.11045,2.7078331,2935,.001485,.1491,.1416,15.41,"M5.5V",""],["Gliese 105 C",18.172235,-3.2659145,-14.6345847,2810,3115e-7,.07447,.07075,17.61,"M6V",""],["Gliese 105 A",18.1721262,-3.2657925,-14.6347981,4850,.2934,.7672,.7543,6.53,"K3V",""],["Gliese 105 B",18.1812619,-3.2639426,-14.6513259,3135,.007069,.285,.357,12.37,"M4.5V",""],["GJ 4274",20.510329,-2.8782802,11.304403,3135,.002721,.1768,.168,14,"M4.5V",""],["Gliese 667 A",-3.4476945,-4.8532216,22.8607791,4850,.09329,.4326,.5795,7.77,"K3V","From its planets you would see three suns in the sky."],["Gliese 667 B",-3.447539,-4.8533241,22.8608499,4440,.04873,.3731,.4991,8.72,"K5V",""],["Gliese 667 C",-3.4511065,-4.8535975,22.8619808,3610,.007583,.2226,.2115,11.73,"M1.5V",""],["HD 4628",23.6109807,.0348928,-5.5301782,4975,.313,.7531,.7656,6.39,"K2.5V",""],["Beta Hydri",5.3333352,-22.0089788,8.8861306,5870,3.49,1.81,1.343,3.43,"G2IV","What the Sun will look like in about two billion years."],["GJ 3991",-3.9150681,22.6617921,9.23916,3320,.001317,.1097,.1042,14.27,"M3.5V",""],["TW Piscis Austrini",20.3164719,-9.6055512,10.4719743,4440,.2217,.7958,.7072,7.08,"K5V",""],["107 Piscium",20.98054,3.8810557,-12.6507855,5185,.4745,.8536,.8424,5.83,"K1V",""],["G 141-36",5.1496617,12.6269616,20.7675229,2810,7936e-7,.1189,.1129,16.59,"M6V",""],["Gliese 514",-22.6086428,7.8364315,6.8091443,3660,.04929,.5522,.5246,9.61,"M1.0V",""],["GJ 4053",.8311341,24.911207,.1286317,3135,.002621,.1735,.1649,14.04,"M4.5V",""],["Mu Cassiopeiae",13.7531935,17.1156862,-12.0230629,5660,.4469,.6952,.8309,5.71,"G5V",""],["Vega",3.1329934,22.0583496,11.4396498,9600,40,2.5,2.15,.6,"A0V","It was the pole star 14,000 years ago, and will be again."],["Fomalhaut",21.0387879,-9.0598156,10.3249706,8590,16.6,1.84,1.92,1.73,"A3V","A young star inside a huge ring of dust."],["Gliese 673",-3.7427496,10.7392225,22.4401589,4050,.1229,.7122,.6175,8.06,"K7V",""],["Tabit",7.8724275,-6.981317,-24.1209028,6427,2.833,1.358,1.271,3.63,"F6V","Also called Pi3 Orionis: the brightest star of Orion's shield."],["G 99-47",.4111401,-8.2130123,-25.1644604,5663,1448e-7,.0125,.6,14.56,"DA8.9",""],["Gliese 293",-4.7718474,-26.1594956,1.6756108,5727,1515e-7,.0125,.6,13.17,"DC8.8",""],["p Eridani B",13.4842474,-22.8766474,3.080405,5100,.2987,.7001,.7574,6.38,"K2V",""],["p Eridani A",13.4852448,-22.8764858,3.0804623,5100,.3367,.7433,.7785,6.25,"K2V",""],["Gliese 884",23.9643572,-6.8946933,9.9552012,4050,.09796,.6357,.5861,8.3,"K7V",""],["Chi Draconis",.739931,26.9989784,-2.9523829,6303,2.083,1.21,1.184,3.97,"F7V",""],["WD 2359-434",19.8208263,-17.1320727,7.22232,8690,8026e-7,.0125,.6,13.3,"DA5.8",""],["Mu Herculis",-1.4217106,21.1670768,17.0179437,5560,2.54,1.71,1.243,3.81,"G5IV",""],["Wolf 489",-24.8034105,6.0235322,9.4998772,5040,9083e-8,.0125,.6,15.09,"DZ10",""],["Gliese 185",6.3138517,-18.8679886,-18.6587028,4050,.06866,.5322,.5401,8.69,"K7V",""],["Chara",-20.5177277,17.962929,-4.4714639,5930,1.191,1.034,1.041,4.6,"G0V","Also called Beta Canum Venaticorum. Few stars are more like the Sun."],["Gliese 318",-15.1066701,-20.9258094,-10.2845459,9164,9926e-7,.0125,.6,12.25,"DA5.5",""],["61 Virginis",-24.8950993,-4.4973281,11.6125349,5547,.8236,.9827,.9563,5.08,"G7V",""],["GJ 1276",26.5063742,.1121229,8.5244129,4582,6204e-8,.0125,.6,16.04,"DZ11",""],["Zeta Tucanae",11.8740812,-23.7341547,9.1536563,5992,1.235,1.031,1.05,4.56,"F9.5V",""],["Chi1 Orionis",.6495036,-1.5559963,-28.2056476,5930,1.085,.9868,1.019,4.7,"G0V",""],["Alula Australis B",-23.880785,11.9160685,-9.969349,5770,.7287,.8542,.9298,5.16,"G2V",""],["Alula Australis A",-23.8809976,11.9161603,-9.969111,6118,1.068,.92,1.015,4.7,"F8.5V","The first pair of stars shown to circle each other by the law of gravity."],["Gliese 250",-6.4297883,-13.3731053,-24.3761229,4850,.2138,.6549,.7013,6.87,"K3V",""],["41 Arae",-3.4979499,-11.4186314,26.067607,5490,.4208,.7171,.8195,5.83,"G8V",""],["HD 192310",14.2490224,-3.5246814,24.7077337,5100,.4228,.8328,.8204,6,"K2V",""],["HR 1614",7.3292202,-13.6907052,-24.3081656,4850,.3043,.7813,.7606,6.49,"K3V",""],["Gamma Leporis A",1.8156155,-20.797101,-20.1297623,6427,2.315,1.227,1.213,3.85,"F6V",""],["Gamma Leporis B",1.8097828,-20.8002261,-20.1418232,5100,.287,.6863,.7505,6.43,"K2V",""],["Delta Eridani",16.4159757,-14.2249945,-20.1725559,5e3,3,2.3,1.304,3.73,"K0IV",""],["LHS 1126",26.9938981,-12.3143326,-.0388652,5600,1384e-7,.0125,.6,14.71,"DQ9",""],["Gliese 283",-12.0673273,-18.4434291,-20.0987299,8400,7009e-7,.0125,.6,13.25,"DA6",""],["Groombridge 1830",-23.6520131,16.5027654,-7.944704,5490,.2055,.5011,.695,6.61,"G8V","A very old star that rushes past us on its way through the halo of the galaxy."],["Beta Comae Berenices",-25.2232869,16.1232109,1.9255834,5930,1.417,1.128,1.083,4.41,"G0V",""]];var Mt=9460730472580800,rr=31,He=[{name:"Sun",at:new T,T:5772,L:1,R:1,M:1,V:4.83,kind:"G2V",note:"Our star, with the planets and moons of the Solar System around it."},...K0.map(([i,e,t,n,s,r,o,a,l,c,h])=>({name:i,at:new T(e,t,n),T:s,L:r,R:o,M:a,V:l,kind:c,note:h}))];function ci(i,e=new Fe){let t=Math.log(K(i,2300,3e4)/5772);return e.setRGB(Math.exp(.0988+t*(-.6258+t*(.1789-t*.0015))),Math.exp(-.0282+t*(.1025+t*(-.2182+t*.0872))),Math.exp(-.0687+t*(.9735+t*(-.9178+t*(.6535-t*.1954)))))}function or(i){let e=ci(He[i].T),t=Math.max(e.r,e.g,e.b),n=s=>Math.round(255*Math.pow(s/t,1/2.2));return i?n(e.r)<<16|n(e.g)<<8|n(e.b):16773597}var J0=i=>i.note||{D:"A white dwarf: the small hot core that is left when a star like the Sun has burned out.",M:"A red dwarf: smaller, cooler and much fainter than the Sun. Most stars are like this one.",K:"An orange star, a little smaller and cooler than the Sun.",G:"A yellow star much like the Sun."}[i.kind[0]]||"A white star, hotter and brighter than the Sun.",io={...ne[0]},da=0;function Z0(i){let e=He[i];da=i,Object.assign(ne[0],{name:e.name,gm:io.gm*e.M,radius:io.radius*e.R,color:i?or(i):io.color})}var hi=()=>da?He[da].name:"the Sun",hs=io.radius,Q0=i=>io.radius*He[i].R,j0=io.gm;var Rt=Y0.map(([i,e,t,n,s,r,o,a,l,c,h])=>({id:i,name:i,group:e,note:h,shape:t,look:c,at:new T(n,s,r),radius:o?o/2*Mt:l*hs,T:a,L:l*l*(a/5772)**4,real:!0}));function Bd(i){let e=He[i];return{id:`near ${i}`,name:e.name,group:"Nearest stars",note:e.note,at:e.at,radius:e.R*hs,shape:"star",look:[],T:e.T,L:e.L,real:!0,star:i}}function em(i,e=0,t=0,n=0){let s=(Math.imul(i,73856093)^Math.imul(e,19349663)^Math.imul(t,83492791)^Math.imul(n,39916801))>>>0;return()=>{s=s+1831565813>>>0;let r=Math.imul(s^s>>>15,s|1);return r^=r+Math.imul(r^r>>>7,r|61),((r^r>>>14)>>>0)/4294967296}}var us=i=>{let e=0;for(let t=0;t<6;t++)e+=i();return(e-3)*1.414},nm=i=>i<5e3?-6*Math.pow(5e3/i-1,1.2):i>8e3?-5*Math.log10(i/8e3):0,ih=[[-6,4e4],[-3,25e3],[0,10500],[1.5,8800],[3,7e3],[4.8,5800],[6.5,5e3],[8.5,4e3],[11,3400],[14,3e3],[17,2700]];function x2(i,e,t,n,s){let r=i-5*Math.log10(e/32.6156)-1.086*t;if(!s&&r>1.5){let a=1;for(;a<ih.length-1&&ih[a][0]<r;)a++;let[l,c]=[ih[a-1],ih[a]];n=l[1]*Math.pow(c[1]/l[1],K((r-l[0])/(c[0]-l[0]),0,1))*(.94+.12*(n%1))}let o=Math.pow(10,(4.74-r-nm(n))/2.5);return{T:n,L:o,radius:K(Math.sqrt(o)*(5772/n)**2,.09,1500)*hs}}var lh=6,ah=15,b2=40,sh=6,im=11.3,Ud=1.55,sm=Math.PI/2;function rh(i,e,t,n){let s=[0,0,0],r=i>>1;return s[r]=i&1?-1:1,s[(r+1)%3]=Math.tan((e-.5)*Math.PI/2),s[(r+2)%3]=Math.tan((t-.5)*Math.PI/2),n.set(s[0],s[1],s[2]).normalize()}function tm(i,e,t,n){let s=[i,e,t],r=[Math.abs(i),Math.abs(e),Math.abs(t)],o=r[0]>=r[1]&&r[0]>=r[2]?0:r[1]>=r[2]?1:2,a=l=>K(Math.floor((Math.atan(l/r[o])/(Math.PI/4)+1)/2*n),0,n-1);return((o*2+(s[o]<0?1:0))*n+a(s[(o+2)%3]))*n+a(s[(o+1)%3])}var so=(i,e)=>({key:i,n:e,at:new Float64Array(e*3),mag:new Float32Array(e),tau:new Float32Array(e),T:new Float32Array(e),rgb:new Float32Array(e*3),lum:new Float32Array(e),heat:new Float32Array(e)}),Od=.4*.62,rm=.85;function ro(i){for(let e=0;e<i.n;e++)ci(i.T[e],oh),i.rgb[e*3]=oh.r*Math.exp(.12*i.tau[e]),i.rgb[e*3+1]=oh.g,i.rgb[e*3+2]=oh.b*Math.exp(-.18*i.tau[e]),i.lum[e]=Math.pow(10,-Od*i.mag[e]),i.heat[e]=Math.pow(10,-Od*(i.mag[e]-1.086*rm*i.tau[e]));return i}var wt=new T,kd=new T,oh=new Fe,ch=class{dir=null;data=null;order=new Uint32Array(0);first=new Uint32Array(0);mean=1;real=null;near;titles=[];cells=new Map;swarms=new Map;extra=null;names=new Map;bunches=[];ready=!1;constructor(){let e=this.near=so("near",He.length);He.forEach((t,n)=>{t.at.toArray(e.at,n*3),e.mag[n]=t.V,e.T[n]=t.T}),ro(e)}setGalaxy(e,t){this.dir=e,this.data=t}setCatalogue(e,t,n,s){let r=this.real=so("real",t.length);r.at.set(e),r.mag.set(t),r.T.set(n),this.titles=s}match(){let e=this.real,t=new Float64Array(e.n*3);for(let s=0;s<e.n;s++)wt.fromArray(e.at,s*3).normalize().toArray(t,s*3);let n=s=>{let r=kd.copy(s).normalize(),o=-1,a=1-2e-7;for(let l=0;l<e.n;l++){let c=t[l*3]*r.x+t[l*3+1]*r.y+t[l*3+2]*r.z;c>a&&(a=c,o=l)}return o};for(let s of this.titles){let r=n(s.at);r>=0&&this.names.set(r,s.name)}for(let s of Rt)if(s.shape==="star"){let r=n(s.at);r>=0&&(e.mag[r]=99)}ro(e)}place(e,t){let n=Math.max(-1,this.dir[e*2]/32767),s=Math.max(-1,this.dir[e*2+1]/32767),r=1-Math.abs(n)-Math.abs(s);return r<0?t.set((1-Math.abs(s))*(n<0?-1:1),(1-Math.abs(n))*(s<0?-1:1),r):t.set(n,s,r),t.normalize()}reach(e){return 32*Math.pow(2,17*this.data[e*4]/255)}heat(e){return 2500*Math.pow(10,this.data[e*4+1]/255)}dust(e){return this.data[e*4+2]/255*6}magOf(e){return 10.6-2.5*(this.data[e*4+3]/255*12-6)*.30103}prepare(){if(this.ready||!this.dir||!this.real)return;let e=1<<sh,t=6*e*e,n=this.dir.length/2,s=new Uint16Array(n),r=new Uint32Array(t+1);for(let l=0;l<n;l++)this.place(l,wt),r[(s[l]=tm(wt.x,wt.y,wt.z,e))+1]++;for(let l=0;l<t;l++)r[l+1]+=r[l];let o=r.slice(),a=new Uint32Array(n);for(let l=0;l<n;l++)a[o[s[l]]++]=l;this.first=r,this.order=a,this.mean=n/t,this.ready=!0,this.match(),this.edges()}edges(){if(Rt.some(c=>c.id==="edge near"))return;let e=Rt[0].at.clone(),t=e.length(),n=e.clone().normalize(),s=-1,r=-1,o=0,a=0;for(let c=0;c<this.dir.length/2;c++){let h=this.reach(c);if(h<15e3||h>9e4)continue;let d=this.place(c,wt).dot(n);if(Math.abs(d)<.8)continue;let f=kd.copy(wt).multiplyScalar(h).sub(e).length();f>52e3||(d<0&&f>o?(o=f,s=c):d>0&&h>t&&f>a&&(a=f,r=c))}let l=(c,h,d,f)=>{c>=0&&Rt.push({...this.sightOf({from:this.file([c]),i:0}),id:h,name:d,note:f,group:"The galaxy"})};l(s,"edge near","Star at the near edge","One of the last stars of the galaxy on our side. Behind it there is almost nothing until the next galaxy."),l(r,"edge far","Star at the far edge","One of the last stars on the other side of the galaxy, behind the centre.")}file(e){let t=so("file",e.length);return e.forEach((n,s)=>{this.place(n,wt).multiplyScalar(this.reach(n)).toArray(t.at,s*3),t.mag[s]=this.magOf(n),t.tau[s]=this.dust(n),t.T[s]=this.heat(n)}),t.key=`file ${e[0]}`,ro(t)}random(){this.prepare();let e=0;for(let t=0;t<40&&(e=Math.floor(Math.random()*(this.dir.length/2)),!(this.reach(e)<95e3));t++);return this.sightOf({from:this.file([e]),i:0})}cell(e,t,n,s,r,o){let a=((((r?1:0)*16+t)*8+e)*32768+n)*32768+s,l=this.cells.get(a);if(l||o)return l??null;let c=1<<t,h=em(e*64+t,n,s,r?7:1),d=1<<sh,f=[],u=0;for(let m=0;m<6;m++){rh(e,K((n+h())/c+(h()-.5)/d,0,1),K((s+h())/c+(h()-.5)/d,0,1),wt);let p=f[m]=tm(wt.x,wt.y,wt.z,d);u+=this.first[p+1]-this.first[p]}if(r){rh(e,(n+.5)/c,(s+.5)/c,wt);let m=wt.angleTo(Rt[0].at),p=Math.asin(K(wt.dot(_2),-1,1));u=7*Math.exp(-Math.abs(p)/.035-m/.35)+4*Math.exp(-m/.11)}else u/=6*this.mean;let v=Math.min(380,Math.floor(b2*u+h())),x=so(r?"behind the dust":"made",v);for(let m=0;m<v;m++){let p=f[Math.floor(h()*6)],g=this.first[p],_=this.first[p+1]-g,S=this.order[_?g+Math.floor(h()*_):Math.floor(h()*this.order.length)],w=r?26e3+us(h)*3500:Math.max(200,this.reach(S)*Math.exp(us(h)*.12));rh(e,(n+h())/c,(s+h())/c,wt).multiplyScalar(w).toArray(x.at,m*3),x.tau[m]=r?9:this.dust(S),x.T[m]=r?4300*Math.exp(us(h)*.15):this.heat(S)*(.97+.06*h()),x.mag[m]=im+Ud*(t-lh+h())+(r?.6+1.086*9*rm:0)}return this.cells.size>2500&&this.cells.clear(),this.cells.set(a,ro(x)),x}swarm(e){let t=this.swarms.get(e);if(t)return t;let n=e.radius/Mt,s=em(e.name.length*977+Math.round(n*100),Math.round(Math.abs(e.at.x)*10)),r=e.shape==="ball",o=e.shape==="disc",a=e.shape==="group",l=e.shape==="hole",c=l?7e3:r||o||a?e.look[0]:e.look[8]??0;if(!c)return null;t=so(`in ${e.name}`,c);let h=pa(2.7*e.radius/Mt/e.at.length()),d=c===1,f=e.look[1]??.4,u=e.at.clone().normalize(),v=ma.clone().addScaledVector(u,-u.dot(ma)).normalize(),x=u.clone().cross(v),m=x.clone().multiplyScalar(Math.cos(oo)).addScaledVector(v,Math.sin(oo)),p=x.clone().multiplyScalar(-Math.sin(oo)).addScaledVector(v,Math.cos(oo));for(let g=0;g<c;g++){do wt.set(s()*2-1,s()*2-1,s()*2-1);while(wt.lengthSq()>1||wt.lengthSq()<1e-4);wt.normalize();let _=s(),S,w=fa(h)-2.4+6.5*Math.pow(s(),.75),b=4600*Math.exp(us(s)*.2);if(l)S=.004*Math.pow(6e4,_),w=fa(pa(5*S/26670))-1.4+3*s(),b=s()<.3&&S<3?22e3:4300*Math.exp(us(s)*.2),wt.multiplyScalar(S);else if(r)S=f*n*Math.sqrt(1/(Math.pow(_*.985,-2/3)-1)),wt.multiplyScalar(Math.min(S,n)),s()<.03?b=9500:w<fa(h)-1&&(b=4e3);else if(o){S=n*Math.min(1,-f*1.55*Math.log((s()+1e-6)*(s()+1e-6)))*(g%4?1:.22);let y=2*Math.PI*s(),M=us(s)*.012*n,P=Math.sin(y)*S;wt.copy(m).multiplyScalar(Math.cos(y)*S).addScaledVector(p,P*Math.cos(1.344)-M*Math.sin(1.344)).addScaledVector(u,P*Math.sin(1.344)+M*Math.cos(1.344)),S>.35*n&&s()<.5&&(b=9e3)}else a?(S=n*Math.min(1,Math.abs(us(s))*f),wt.multiplyScalar(S),e.name==="Double Cluster"&&wt.addScaledVector(x,g%2?n*.5:-n*.5),b=s()<.06?3700:12e3*Math.exp(us(s)*.35)):(wt.multiplyScalar(d?0:n*.75*Math.pow(_,g<c*.4?2.2:.7)),b=d?9e4:s()<.6?16e3*Math.exp(us(s)*.3):5e3,w=fa(h)+(d?-.5:-2+4.5*Math.pow(s(),.6)));e.name==="Pleiades"&&(w+=3),wt.add(e.at).toArray(t.at,g*3),t.mag[g]=w,t.T[g]=K(b,2400,9e4)}return this.swarms.set(e,ro(t)),t}collect(e,t,n,s){this.prepare();let r=this.bunches;if(r.length=0,!this.ready)return;let o=pa(2*t),a=n.length()/2e3,l=performance.now()+7,c=(d,f=1)=>{d.n&&r.push({from:d,show:f})};c(this.near),c(this.real),c(this.stars());let h=(d,f)=>{let u=(v,x,m,p)=>{let g=1<<x;if(!(rh(v,(m+.5)/g,(p+.5)/g,kd).angleTo(e)>t*1.02+.76*sm/g+a))if(x===d)f(v,m,p);else for(let _=0;_<4;_++)u(v,x+1,m*2+(_&1),p*2+(_>>1))};for(let v=0;v<6;v++)u(v,0,0,0)};h(sh,(d,f,u)=>{let v=1<<sh,x=(d*v+u)*v+f;this.first[x+1]>this.first[x]&&c(this.fileCell(x))});for(let d=lh;d<=Math.min(ah,Math.floor(o)+1);d++)for(let f of s?[!1,!0]:[!1])h(d,(u,v,x)=>{let m=this.cell(u,d,v,x,f,performance.now()>l);m&&c(m,K(o+1-d,0,1))});for(let d of Rt)if(d.shape!=="star"&&d.shape!=="sky"){wt.copy(d.at).sub(n);let f=wt.length(),u=(d.shape==="hole"?240:d.radius/Mt*1.3)/f;if(u>t*.02&&wt.angleTo(e)<t+u){let v=this.swarm(d);v&&c(v)}}}kept=new Map;fileCell(e){let t=this.kept.get(e);return t||(this.kept.size>900&&this.kept.clear(),this.kept.set(e,t=this.file(this.order.subarray(this.first[e],this.first[e+1])))),t}stars(){if(this.extra)return this.extra;let e=Rt.filter(n=>n.shape==="star"&&!n.id.startsWith("edge")),t=this.extra=so("famous",e.length);return e.forEach((n,s)=>{n.at.toArray(t.at,s*3),t.T[s]=n.T,t.mag[s]=4.74-2.5*Math.log10(n.L)-nm(n.T)+5*Math.log10(n.at.length()/32.6156)}),ro(t)}sightOf(e){let{from:t,i:n}=e,s=new T().fromArray(t.at,n*3),r=s.length();if(t===this.near)return Bd(n);if(t===this.extra)return Rt.filter(u=>u.shape==="star"&&!u.id.startsWith("edge"))[n];let o=t===this.real,a=t.key.startsWith("in "),l=x2(t.mag[n],r,t.tau[n],t.T[n],o||a||t.key.startsWith("file")),c=l.radius>60*hs?"supergiant":l.radius>8*hs?"giant":l.radius<.02*hs?"white dwarf":l.T<3900?"red dwarf":"star",h=l.T>9500?"blue-white":l.T>7200?"white":l.T>5300?"yellow":l.T>3900?"orange":"red",d=/^[aeiou]/.test(h)?"An":"A",f=c==="red dwarf"?"A red dwarf":`${d} ${h} ${c}`;return{id:`star ${Fd(s)} ${t.mag[n].toFixed(2)}`,shape:"star",look:[],at:s,radius:l.radius,T:l.T,L:l.L,real:o,group:"Stars",name:o?this.names.get(n)??`Star ${Fd(s)}`:a?`Star ${n+1} ${t.key.replace("Sagittarius A*","the centre")}`:`Star ${Fd(s)}`,note:o?`${f} from the star catalogue.`:`${f}. Its place is made up, after the real shape of the galaxy.`}}};function Fd(i){let e=.40909280422,t=i.x,n=-Math.sin(e)*i.y-Math.cos(e)*i.z,s=Math.cos(e)*i.y-Math.sin(e)*i.z,r=Math.hypot(t,n,s),o=(Math.atan2(n,t)*12/Math.PI+24)%24,a=Math.asin(s/r)*180/Math.PI,l=(d,f=2)=>String(Math.floor(d)).padStart(f,"0"),c=o*3600%60,h=Math.abs(a)*3600%60;return`${l(o)}${l(o*60%60)}${l(c)}${a<0?"\u2212":"+"}${l(Math.abs(a))}${l(Math.abs(a)*60%60)}${l(h)}`}var ma=new T(0,.9174820620691818,-.3977771559319137),oo=127.8*(Math.PI/180),_2=(()=>{let i=.40909280422,e=192.85948*(Math.PI/180),t=27.12825*(Math.PI/180),n=Math.cos(t)*Math.cos(e),s=Math.cos(t)*Math.sin(e),r=Math.sin(t);return new T(n,-Math.sin(i)*s+Math.cos(i)*r,-(Math.cos(i)*s+Math.sin(i)*r))})(),pa=i=>Math.log2(sm*3/i),fa=i=>im+(i<ah+.5?Ud*(i-lh):Ud*(ah+.5-lh)+.45*(i-ah-.5)),om=i=>.24*Math.pow(10,Od*fa(i));var vt,cm,S2,Ls,zd,fh,hm,uh,um,Gd,Vd,M2,va=Symbol.for("pv"),ph={},mh=[],w2=/^m(i|n|o|s|text|space)$/,dm=Array.isArray,Hd=mh.slice,lr=Object.assign;function ar(i){i&&i.parentNode&&i.remove()}function Wd(i,e,t){var n,s,r,o={},a=arguments.length;for(r in e)r=="key"?n=e[r]:r=="ref"&&typeof i!="function"?s=e[r]:o[r]=e[r];return a>2&&(o.children=a>3?Hd.call(arguments,2):t),ga(i,o,n,s,null)}function ga(i,e,t,n,s){var r={type:i,props:e,key:t,ref:n,__k:null,__:null,__b:0,__e:null,__c:null,constructor:va,__v:s||++cm,__i:-1,__u:0};return!s&&vt.vnode&&vt.vnode(r),r}function It(i){return i.children}function ao(i,e){this.props=i,this.context=e,this.__g=0}function cr(i,e){if(e!=null){for(var t;e<i.__k.length;e++)if((t=i.__k[e])&&t.__e)return t.__e;if(typeof i.type!="function"||i.props.__P)return null}return i.__&&cr(i.__,i.__i+1)}function am(i){(8&i.__g||(i.__g|=8,Ls.push(i),fh++))&&zd==vt.debounceRendering||((zd=vt.debounceRendering)||queueMicrotask)(fm)}function fm(){try{for(var i,e,t,n,s,r,o,a=1;Ls.length;)if(vt.__k&&vt.__k(),Ls.length>a&&Ls.sort(hm),i=Ls.shift(),a=Ls.length,i&&8&i.__g&&(s=i.__P)&&(n=(e=i.__v).__e,r=[],o=[],(t=lr({constructor:va},e)).__v=e.__v+1,vt.vnode&&vt.vnode(t),qd(s,t,e,i.__n,s.namespaceURI,32&e.__u?[n]:null,r,n||cr(e),32&e.__u,o),t.__v=e.__v,t.__.__k[t.__i]=t,vm(r,t,o),e.__=e.__e=null,t.__e!=n))for(;(t=t.__)&&t.__c&&!t.props.__P;)t.__e=null,t.__k.some(function(l){return l&&(t.__e=l.__e)})}finally{(fh=Ls.length)&&(zd||queueMicrotask)(fm)}}function pm(i,e,t,n,s,r,o,a,l,c,h){var d,f,u,v,x,m,p,g=n.__k||mh;for(dm(e)||(e=[e]),l=T2(t,e,g,l,m=e.length),d=0;d<m;d++)(u=t.__k[d])!=null&&(f=~u.__i&&g[u.__i]||ph,u.__i=d,p=qd(i,u,f,s,r,o,a,l,c,h),v=u.__e,(f.ref!=u.ref||8&f.__u)&&(f.ref&&Xd(f.ref,null,u,f),u.ref&&h.push(u.ref,u.__c||v,u)),x=x||v,!(4&u.__u)||u.__v&&l&&l==f.__e&&typeof u.type=="function"?typeof u.type=="function"&&p!==void 0?l=p:v&&(l=v.nextSibling):l=mm(u,l,i,!f.__v),f.__&&(f.__=f.__e=null),u.__u&=-21);return t.__e=x,l}function T2(i,e,t,n,s){var r,o,a,l,c,h,d,f,u,v=t.length,x=v,m=0,p=0,g=i.__k=Array(s);for(r=0;r<s;r++)(o=e[r])!=null&&typeof o!="boolean"&&typeof o!="function"?(typeof o!="object"||o.constructor===String?o=g[r]=ga(null,o):dm(o)?o=g[r]=ga(It,{children:o}):o.constructor===va&&o.__b?o=g[r]=ga(o.type,o.props,o.key,o.ref,o.__v):g[r]=o,l=r+m,o.__=i,o.__b=i.__b+1,a=null,~(c=o.__i=A2(o,t,l,x))&&(x--,(a=t[c])&&(a.__u|=2)),a&&a.__v?(o.__u|=16,c==l-1?m--:c==l+1?m++:c!=l&&(c>l?m--:m++,p=1)):(~c||(s>v?m--:s<v&&m++),typeof o.type!="function"&&(o.__u|=4))):g[r]=null;if(p){for(h=[],d=[],r=0;r<s;r++)if((o=g[r])&&16&o.__u){for(m=0,f=h.length;m<f;)h[u=m+f>>1]<o.__i?m=u+1:f=u;h[m]=o.__i,d[r]=m+1}for(m=h.length;r--;)d[r]&&(d[r]==m?m--:g[r].__u|=4)}if(x)for(r=0;r<v;r++)!(a=t[r])||2&a.__u||(a.__e==n&&(n=cr(a)),$d(a,a));return n}function mm(i,e,t,n){var s,r,o,a,l;if(typeof i.type=="function"){if(i.props.__P)return e;if(s=i.__k)for(r=0;r<s.length;r++)(o=s[r])&&(o.__=i,e=mm(o,e,t,!1));return e}for(e&&!e.parentNode&&(e=cr(i))&&!e.parentNode&&(e=null),a=i.__e,l=e;l&&l.nodeType==8;)l=l.nextSibling;for(a!=l&&(!n&&t.moveBefore&&a.parentNode?t.moveBefore(a,e):t.insertBefore(a,e||null)),e=a;(e=e&&e.nextSibling)&&e.nodeType==8&&!e.data.startsWith("$s"););return e}function A2(i,e,t,n){var s,r=i.key,o=i.type,a=e[t],l=a&&!(2&a.__u);if(a===null&&r==null||l&&r==a.key&&o==a.type)return t;if(n>(l?1:0)){for(s=t-1;s>=0;s--)if((a=e[s])&&!(2&a.__u)&&r==a.key&&o==a.type)return s;for(s=t+1;s<e.length;s++)if((a=e[s])&&!(2&a.__u)&&r==a.key&&o==a.type)return s}return-1}function lm(i,e,t){t==null&&(t=""),e[0]=="-"?i.setProperty(e,t):i[e]=t}function hh(i,e,t,n,s){var r,o;if(e=="style")if(typeof t=="string")i.style.cssText=t;else{if(typeof n=="string"&&(i.style.cssText=n=""),n)for(e in n)t&&e in t||lm(i.style,e);if(t)for(e in t)n&&t[e]===n[e]||lm(i.style,e,t[e])}else if(e[0]=="o"&&e[1]=="n")typeof t!="function"&&(t=null),(i.__e||(i.__e={}))[e]=t,t&&typeof n=="function"||(o=Vd[e]||(Vd[e]=E2(e)),(i.__a||(i.__a={}))[e]=Gd,r=e!=(e=e.replace(um,"$1")),(e=e.slice(2))[0]<"a"&&(e=e.toLowerCase()),t?i.addEventListener(e,o,r):i.removeEventListener(e,o,r));else{if(s=="http://www.w3.org/2000/svg")e=e.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(e!="width"&&e!="height"&&e!="href"&&e!="list"&&e!="form"&&e!="tabIndex"&&e!="download"&&e!="rowSpan"&&e!="colSpan"&&e!="role"&&e!="popover"&&e in i)try{return void(i[e]=t??"")}catch{}if(typeof t=="function")return;t==null||t===!1&&e[4]!="-"?i.removeAttribute(e):i.setAttribute(e,e=="popover"&&t==1?"":t)}}function E2(i){return function(e){var t=this.__e;if(t){if(t=t[i],e[uh]==null)e[uh]=Gd++;else if(e[uh]<this.__a[i])return;return t(vt.event?vt.event(e):e)}}}function qd(i,e,t,n,s,r,o,a,l,c){var h,d,f,u,v,x,m,p,g,_,S,w,b,y,M,P,C,L,k=e.type;if(e.constructor!==va)return null;128&t.__u&&(l=32&t.__u,h=t.__c.__z)&&(e.__u|=l,d=r=[],h.nodeType==8?a=dh(h,r):r.push(h),a=r[0]||a),(h=vt.__b)&&h(e);e:if(typeof k=="function"){f=o.length;try{if(p=e.props,g=(h=k.prototype)&&h.render,_=(h=k.contextType)&&n[h.__c],S=h?_?_.props.value:h.__:n,(u=t.__c)?(e.__c=u,2&u.__g&&(u.__g|=1)):(g?e.__c=u=new k(p,S):(e.__c=u=new ao(p,S),u.constructor=k,u.render=C2),_&&_.sub(u),u.state||(u.state={}),u.__n=n,u.__g|=8,u.__h=[],u.__k=[]),g&&(u.__s||(u.__s=u.state),k.getDerivedStateFromProps&&(u.__s==u.state&&(u.__s=lr({},u.__s)),lr(u.__s,k.getDerivedStateFromProps(p,u.__s)))),v=u.props,x=u.state,u.__v=e,t.__c){if(p!==v&&g&&!k.getDerivedStateFromProps&&u.componentWillReceiveProps&&u.componentWillReceiveProps(p,S),e.__v==t.__v&&!(8&u.__g)||!(4&u.__g)&&u.shouldComponentUpdate&&u.shouldComponentUpdate(p,u.__s,S)===!1){e.__v!=t.__v&&(u.props=p,u.state=u.__s,u.__g&=-9),e.__e=t.__e,e.__k=t.__k,e.__k.some(function(N){N&&(N.__=e)}),mh.push.apply(u.__h,u.__k),u.__k=[],u.__h.length&&o.push(u),a=cr(t);break e}u.componentWillUpdate&&u.componentWillUpdate(p,u.__s,S),g&&u.componentDidUpdate&&u.__h.push(function(){u.componentDidUpdate(v,x,m)})}else g&&!k.getDerivedStateFromProps&&u.componentWillMount&&u.componentWillMount(),g&&u.componentDidMount&&u.__h.push(u.componentDidMount);u.context=S,u.props=p,u.__P=i,u.__g&=-5,w=vt.__r,b=g?1:25;do u.__g&=-9,w&&w(e),h=u.render(u.props,u.state=u.__s,u.context);while(8&u.__g&&--b);g&&(mh.push.apply(u.__h,u.__k),u.__k=[]),u.state=u.__s,u.getChildContext&&(n=lr({},n,u.getChildContext())),g&&t.__c&&u.getSnapshotBeforeUpdate&&(m=u.getSnapshotBeforeUpdate(v,x)),y=h&&h.type===It&&h.key==null?h.props.children:h,p.__P&&(h=a,s=(i=p.__P).namespaceURI,l=r=null,t.props&&t.props.__P!=i&&(t.__k.some(function(N){N&&$d(N,N)}),t.__k=null),a=t.__k&&cr(t,0)),a=pm(i,y,e,t,n,s,r,o,a,l,c),p.__P&&(e.__e=null,a=h),e.__u&=-161,d&&d.some(ar),u.__h.length&&o.push(u),1&u.__g&&(u.__g&=-4)}catch(N){if(o.length=f,e.__v=null,l||r)if(N&&N.then){if(e.__u|=128|l,r){for(~(C=r.indexOf(a||void 0))||(C=r.length);(L=r[C-1])&&L.nodeType==8;)C--;for(;C<r.length;C++)if(L=r[C])if(r[C]=null,M){if(L==P)break}else{if(L.nodeType!=8)break;L.data.startsWith("$s")&&(P=dh(M=L))}}if(!M){for(;a&&a.nodeType==8&&a.nextSibling;)a=a.nextSibling;M=a}(h=dh(M=e.__c.__z||(e.__c.__z=M)))?(e.__e=M,a=h):e.__e=a,a=a&&a.nextSibling}else r&&r.some(ar);else e.__e=t.__e;e.__k||(e.__k=t.__k||[]),e.__k.some(function(B){B&&(B.__=e)}),N&&N.then||gm(e),(h=t.__c)&&h.__v!=e&&((e.__c=h).__v=e),vt.__e(N,e,t)}}else a=e.__e=R2(t.__e,e,t,n,s,r,o,l,c,i);return(h=vt.diffed)&&h(e),a}function dh(i,e){if(i&&i.nodeType==8&&i.data.startsWith("$s"))for(var t=1;i=i.nextSibling;){if(i.nodeType==8){if(i.data.startsWith("$s"))t++;else if(i.data.startsWith("/$s")&&!--t)return i}e&&e.push(i)}}function gm(i){i&&(i.__c&&(i.__c.__g|=4),i.__k&&i.__k.some(gm))}function vm(i,e,t){for(var n=0;n<t.length;)Xd(t[n++],t[n++],t[n++]);vt.__c&&vt.__c(e,i),i.some(function(s){try{i=s.__h,s.__h=[],i.some(function(r){r.call(s)})}catch(r){vt.__e(r,s.__v)}})}function R2(i,e,t,n,s,r,o,a,l,c){var h,d,f,u,v,x,m,p,g=t.props||ph,_=e.props,S=e.type;if(S=="svg"?s="http://www.w3.org/2000/svg":S=="math"?s="http://www.w3.org/1998/Math/MathML":s||(s="http://www.w3.org/1999/xhtml"),r){for(h=0;h<r.length;h++)if((v=r[h])&&(S?v.localName==S:v.nodeType==3)){i=v,r[h]=null;break}}if(!i){if(p=c.ownerDocument||document,!S)return p.createTextNode(_);i=p.createElementNS(s,S,_.is?_:c),a&&(vt.__m&&vt.__m(e,r),a=!1),r=null}if(S){if(c=S=="template"&&i.content||i,r=S=="textarea"&&_.defaultValue!=null?null:r&&Hd.call(c.childNodes),!a&&r)for(g={},h=0;h<i.attributes.length;h++)g[(v=i.attributes[h]).name]=v.value;for(h in g)v=g[h],h=="dangerouslySetInnerHTML"?f=v:h=="children"||h in _||h=="value"&&"defaultValue"in _||h=="checked"&&"defaultChecked"in _||hh(i,h,null,v,s);for(h in _)v=_[h],h=="children"?u=v:h=="dangerouslySetInnerHTML"?d=v:h=="value"?x=v:h=="checked"?m=v:a&&typeof v!="function"||g[h]===v||hh(i,h,v,g[h],s);d?(a||f&&(d.__html==f.__html||d.__html==i.innerHTML)||(i.innerHTML=d.__html),e.__k=[]):(f&&(i.textContent=""),(S=="foreignObject"||s=="http://www.w3.org/1998/Math/MathML"&&w2.test(S))&&(s="http://www.w3.org/1999/xhtml"),pm(c,u,e,t,n,s,r,o,r?r[0]:t.__k&&cr(t,0),a,l),r&&r.some(ar)),a&&S!="textarea"||(h="value",S=="progress"&&x==null?i.removeAttribute(h):x==null||x===i[h]&&(S!="progress"||x)||hh(i,h,x,g[h],s),h="checked",m!=null&&m!=i[h]&&hh(i,h,m,g[h],s))}else g===_||a&&i.data==_||(i.data=_);return i}function Xd(i,e,t,n){try{typeof i=="function"?e?e.__x=i(e)||1:n&&(n=n.__c||n.__e)&&(e=n.__x)&&(n.__x=null,typeof e=="function"?e():i(null)):i.current=e}catch(s){vt.__e(s,t)}}function $d(i,e,t){var n,s,r,o;if(vt.unmount&&vt.unmount(i),!(n=i.ref)||n.current&&n.current!=i.__e||Xd(n,null,e,i),n=i.__c){if(n.componentWillUnmount)try{n.componentWillUnmount()}catch(a){vt.__e(a,e)}n.__P=n.__n=null}if(n=i.__k)for(o=0;o<n.length;o++)n[o]&&$d(n[o],e,typeof i.type!="function"||t&&!i.props.__P);t||((n=i.__c)&&(n=n.__z)&&(s=dh(n,r=[]))&&(n==i.__e&&r.some(ar),ar(s),ar(n)),ar(i.__e)),i.__e=i.__c=i.__=null}function C2(i,e,t){return this.constructor(i,t)}function Yd(i,e){var t,n,s,r;vt.__&&vt.__(i,e),e.nodeType==9&&(e=e.documentElement),n=(t=i&&32&i.__u)?null:e.__k,e.__k=ga(It,{children:[i]}),s=[],r=[],qd(e,e.__k,n||ph,ph,e.namespaceURI,n?null:e.firstChild?Hd.call(e.childNodes):null,s,n?n.__e:e.firstChild,t,r),vm(s,e.__k,r),e.__k.props.children=null}vt={__e:function(i,e,t,n){for(var s,r,o;e=e.__;)if((s=e.__c)&&(e=s.__v)&&!(1&s.__g)){s.__g|=4;try{if((o=(r=s.constructor)&&r.getDerivedStateFromError)&&s.setState(r.getDerivedStateFromError(i)),s.componentDidCatch&&(s.componentDidCatch(i,n||{}),o=1),o&&8&s.__g)return void(s.__g|=2)}catch(a){i=a}}throw fh=0,i}},cm=0,S2=function(i){return i!=null&&i.constructor===va},ao.prototype.setState=function(i,e){var t=this.__s;t&&t!=this.state||(t=this.__s=lr({},this.state)),typeof i=="function"&&(i=i(lr({},t),this.props)),i&&(lr(t,i),this.__v&&(e&&this.__k.push(e),am(this)))},ao.prototype.forceUpdate=function(i){this.__v&&(this.__g|=4,i&&this.__h.push(i),am(this))},ao.prototype.render=It,Ls=[],fh=0,hm=function(i,e){return i.__v.__b-e.__v.__b},uh=Symbol(),um=/(PointerCapture)$|Capture$/i,Gd=0,Vd={},M2=0;var P2=i=>i.getTime()/864e5+24405875e-1,ds=i=>(P2(i)-Nd)*86400,ya=i=>new Date((i/86400+Nd-24405875e-1)*864e5);function ym(i){let e=ya(i);return Number.isNaN(e.getTime())?"beyond the calendar":e.toISOString().slice(0,16).replace("T"," ")+" UTC"}var Am=23.4392911*Pe,xm=Math.cos(Am),bm=Math.sin(Am);function hr(i,e,t,n=new T){return n.set(i,-bm*e+xm*t,-(xm*e+bm*t))}var Kd={mercury:[[.38709927,.20563593,7.00497902,252.2503235,77.45779628,48.33076593],[37e-8,1906e-8,-.00594749,149472.67411175,.16047689,-.12534081]],venus:[[.72333566,.00677672,3.39467605,181.9790995,131.60246718,76.67984255],[39e-7,-4107e-8,-7889e-7,58517.81538729,.00268329,-.27769418]],earth:[[1.00000261,.01671123,-1531e-8,100.46457166,102.93768193,0],[562e-8,-4392e-8,-.01294668,35999.37244981,.32327364,0]],mars:[[1.52371034,.0933941,1.84969142,-4.55343205,-23.94362959,49.55953891],[1847e-8,7882e-8,-.00813131,19140.30268499,.44441088,-.29257343]],jupiter:[[5.202887,.04838624,1.30439695,34.39644051,14.72847983,100.47390909],[-11607e-8,-13253e-8,-.00183714,3034.74612775,.21252668,.20469106]],saturn:[[9.53667594,.05386179,2.48599187,49.95424423,92.59887831,113.66242448],[-.0012506,-50991e-8,.00193609,1222.49362201,-.41897216,-.28867794]],uranus:[[19.18916464,.04725744,.77263783,313.23810451,170.9542763,74.01692503],[-.00196176,-4397e-8,-.00242939,428.48202785,.40805281,.04240589]],neptune:[[30.06992276,.00859048,1.77004347,-55.12002969,44.96476227,131.78422574],[26291e-8,5105e-8,35372e-8,218.45945325,-.32241464,-.00508664]],pluto:[[39.48211675,.2488273,17.14001206,238.92903833,224.06891629,110.30393684],[-31596e-8,517e-7,4818e-8,145.20780515,-.04062942,-.01183482]],ceres:[[2.76566,.07851,10.58682,0,153.905,80.2676],[0,0,0,.21428*36525,0,0]],vesta:[[2.36166,.0884,7.14218,0,254.8252,103.8096],[0,0,0,.27154*36525,0,0]]};Kd.ceres[0][3]=291.3755+153.905-.21428*8055.5,Kd.vesta[0][3]=7.0315+254.8252-.27154*8055.5;function I2(i,e){i=i-2*Math.PI*Math.round(i/(2*Math.PI));let t=e<.8?i+e*Math.sin(i):Math.PI*Math.sign(i||1);for(let n=0;n<12;n++){let s=(t-e*Math.sin(t)-i)/(1-e*Math.cos(t));if(t-=s,Math.abs(s)<1e-13)break}return t}function L2(i,e,t){let[n,s]=Kd[i],r=e/86400/36525,o=(n[0]+s[0]*r)*149597870700,a=n[1]+s[1]*r,l=(n[2]+s[2]*r)*Pe,c=n[3]+s[3]*r,h=n[4]+s[4]*r,d=n[5]+s[5]*r,f=I2((c-h)%360*Pe,a),u=o*(Math.cos(f)-a),v=o*Math.sqrt(1-a*a)*Math.sin(f),x=(h-d)*Pe,m=d*Pe,p=Math.cos(x),g=Math.sin(x),_=Math.cos(m),S=Math.sin(m),w=Math.cos(l),b=Math.sin(l),y=(p*_-g*S*w)*u+(-g*_-p*S*w)*v,M=(p*S+g*_*w)*u+(-g*S+p*_*w)*v,P=g*b*u+p*b*v;return t.set(y,P,-M)}var D2=[[0,0,1,0,6288774,-20905355],[2,0,-1,0,1274027,-3699111],[2,0,0,0,658314,-2955968],[0,0,2,0,213618,-569925],[0,1,0,0,-185116,48888],[0,0,0,2,-114332,-3149],[2,0,-2,0,58793,246158],[2,-1,-1,0,57066,-152138],[2,0,1,0,53322,-170733],[2,-1,0,0,45758,-204586],[0,1,-1,0,-40923,-129620],[1,0,0,0,-34720,108743],[0,1,1,0,-30383,104755],[2,0,0,-2,15327,10321],[0,0,1,2,-12528,0],[0,0,1,-2,10980,79661],[4,0,-1,0,10675,-34782],[0,0,3,0,10034,-23210],[4,0,-2,0,8548,-21636],[2,1,-1,0,-7888,24208],[2,1,0,0,-6766,30824],[1,0,-1,0,-5163,-8379],[1,1,0,0,4987,-16675],[2,-1,1,0,4036,-12831],[2,0,2,0,3994,-10445],[4,0,0,0,3861,-11650],[2,0,-3,0,3665,14403],[0,1,-2,0,-2689,-7003],[2,0,-1,2,-2602,0],[2,-1,-2,0,2390,10056],[1,0,1,0,-2348,6322],[2,-2,0,0,2236,-9884],[0,1,2,0,-2120,5751],[0,2,0,0,-2069,0],[2,-2,-1,0,2048,-4950],[2,0,1,-2,-1773,4130],[2,0,0,2,-1595,0],[4,-1,-1,0,1215,-3958],[0,0,2,2,-1110,0]],N2=[[0,0,0,1,5128122],[0,0,1,1,280602],[0,0,1,-1,277693],[2,0,0,-1,173237],[2,0,-1,1,55413],[2,0,-1,-1,46271],[2,0,0,1,32573],[0,0,2,1,17198],[2,0,1,-1,9266],[0,0,2,-1,8822],[2,-1,0,-1,8216],[2,0,-2,-1,4324],[2,0,1,1,4200],[2,1,0,-1,-3359],[2,-1,-1,1,2463],[2,-1,0,1,2211],[2,-1,-1,-1,2065],[0,1,-1,-1,-1870],[4,0,-1,-1,1828],[0,1,0,1,-1794],[0,0,0,3,-1749],[0,1,-1,1,-1565],[1,0,0,1,-1491],[0,1,1,1,-1475],[0,1,1,-1,-1410],[0,1,0,-1,-1344],[1,0,0,-1,-1335],[0,0,3,1,1107],[4,0,0,-1,1021]],k2=69.2;function _m(i,e){let t=(i+k2)/86400/36525,n=1-.002516*t,s=218.3164477+481267.88123421*t,r=(297.8501921+445267.1114034*t)*Pe,o=(357.5291092+35999.0502909*t)*Pe,a=(134.9633964+477198.8675055*t)*Pe,l=(93.272095+483202.0175233*t)*Pe,c=0,h=385000560,d=0;for(let[m,p,g,_,S,w]of D2){let b=m*r+p*o+g*a+_*l,y=p?n**Math.abs(p):1;c+=y*S*Math.sin(b),h+=y*w*Math.cos(b)}for(let[m,p,g,_,S]of N2)d+=(p?n:1)*S*Math.sin(m*r+p*o+g*a+_*l);let f=(119.75+131.849*t)*Pe,u=s*Pe;c+=3958*Math.sin(f)+1962*Math.sin(u-l)+318*Math.sin((53.09+479264.29*t)*Pe),d+=-2235*Math.sin(u)+382*Math.sin((313.45+481266.484*t)*Pe)+175*(Math.sin(f-l)+Math.sin(f+l))+127*Math.sin(u-a)-115*Math.sin(u+a);let v=(s+c*1e-6-1.396971*t)%360*Pe,x=(d*1e-6-.0130564*t*Math.sin((174.876-s-c*1e-6)*Pe))*Pe;return e.set(h*Math.cos(x)*Math.cos(v),h*Math.sin(x),-h*Math.cos(x)*Math.sin(v))}var xa=new T,Jd=new T,Zd=new T,F2=new Ce;function Em(i,e,t,n,s){let r=e/86400,[o,a,l,c]=i.spin,h=l+c*r%360;if(i.id==="moon"){let m=(125.045-.0529921*r)*Pe,p=(250.089-.1059842*r)*Pe,g=(260.008+13.0120009*r)*Pe,_=(176.625+13.3407154*r)*Pe;o+=-3.8787*Math.sin(m)-.1204*Math.sin(p)+.07*Math.sin(g),a+=1.5419*Math.cos(m)+.0239*Math.cos(p)-.0278*Math.cos(g),h+=3.561*Math.sin(m)+.1208*Math.sin(p)-.0642*Math.sin(g)+.0158*Math.sin(_)}let d=o*Pe,f=a*Pe,u=h*Pe;hr(Math.cos(f)*Math.cos(d),Math.cos(f)*Math.sin(d),Math.sin(f),n),hr(-Math.sin(d),Math.cos(d),0,t),s.crossVectors(n,t);let v=Math.cos(u),x=Math.sin(u);t.multiplyScalar(v).addScaledVector(s,x).normalize(),s.crossVectors(t,n).normalize()}function Sm(i,e,t){return Em(ne[i],e,xa,Jd,Zd),t.setFromRotationMatrix(F2.makeBasis(xa,Jd,Zd))}function Qd(i,e,t){let n=ne[i];return n.parent?n.id==="moon"?_m(e,t):n.orbit?(Em(n,e,xa,Jd,Zd),t.copy(xa).multiplyScalar(-n.orbit)):(L2(n.id,e,t),n.id==="earth"&&t.addScaledVector(_m(e,xa),-1/82.30057),t):t.set(0,0,0)}var gh=ne.map(i=>i.parent?dt[i.parent]:-1),Rm=new T;function Mm(i,e,t=new T){Qd(i,e,t);for(let n=gh[i];n>0;n=gh[n])t.add(Qd(n,e,Rm));return t}var wm=new T,Tm=new T;function U2(i,e,t=new T){return Mm(i,e+8,wm),Mm(i,e-8,Tm),t.subVectors(wm,Tm).divideScalar(16)}var Ds=class{pos=ne.map(()=>new T);vel=ne.map(()=>new T);rot=ne.map(()=>new Be);omega=ne.map(()=>new T);parent=gh;t=NaN;home=0;star(e,t){return t.copy(He[e].at).sub(He[this.home].at).multiplyScalar(Mt)}move(e){this.home=e,this.t=NaN}turn(e,t){Sm(e,t,this.rot[e]),this.t=NaN}update(e){if(e!==this.t){this.t=e;for(let t=0;t<ne.length;t++){let n=gh[t];Qd(t,e,this.pos[t]),n>0?this.pos[t].add(this.pos[n]):n===0&&this.home&&this.pos[t].add(this.star(0,Rm)),U2(t,e,this.vel[t]),Sm(t,e,this.rot[t]),this.omega[t].set(0,1,0).applyQuaternion(this.rot[t]).multiplyScalar(ne[t].spin[3]*Pe/86400)}}}};function Si(i,e,t=new T){let n=i*Pe,s=e*Pe;return t.set(Math.cos(n)*Math.cos(s),Math.sin(n),-Math.cos(n)*Math.sin(s))}function Ns(i){return[Math.asin(Math.max(-1,Math.min(1,i.y/i.length())))/Pe,Math.atan2(-i.z,i.x)/Pe]}var Ht=i=>i.kind!=="rock",yh=[[0,157e5,24e10],[.1,131e5,135e9],[.2,94e5,4e10],[.3,68e5,11e9],[.4,51e5,27e8],[.5,39e5,7e8],[.6,31e5,2e8],[.7,23e5,6e7],[.8,137e4,17e6],[.9,6e5,2e6],[.95,27e4,3e5],[.99,55e3,4e3],[.999,14e3,3],[1,5772,.1]],O2={jupiter:[165,2e4,4e7],saturn:[134,11700,15e6],uranus:[76,5e3,8e6],neptune:[72,5400,8e6]},B2={sun:[[.998,"Surface"],[.713,"Convection zone"],[.25,"Radiative zone"],[0,"Core"]],jupiter:[[.995,"Clouds"],[.85,"Liquid hydrogen"],[.2,"Metallic hydrogen"],[0,"Core"]],saturn:[[.995,"Clouds"],[.55,"Liquid hydrogen"],[.2,"Metallic hydrogen"],[0,"Core"]],uranus:[[.995,"Clouds"],[.8,"Hydrogen and helium"],[.22,"Hot ice mantle"],[0,"Rock core"]],neptune:[[.995,"Clouds"],[.8,"Hydrogen and helium"],[.22,"Hot ice mantle"],[0,"Rock core"]]};function Cm(i,e){e=K(e,0,1);let t=B2[i.id]?.find(a=>e>=a[0])?.[1]??"";if(i.kind==="star"){let a=1;for(;a<yh.length-1&&yh[a][0]<e;)a++;let[l,c,h]=yh[a-1],[d,f,u]=yh[a],v=(e-l)/(d-l);return{layer:t,kelvin:ua(c,f,v)*He[da].T/He[0].T,bar:Math.exp(ua(Math.log(h),Math.log(u),v))}}let[n,s,r]=O2[i.id]??[150,8e3,1e7],o=e>1e-6?Math.sin(Math.PI*e)/(Math.PI*e):1;return{layer:t,kelvin:n+(s-n)*Math.pow(1-e,.55),bar:1+r*o*o}}function Pm(i,e){if(i.kind==="rock")return 1;if(i.kind==="star"){let s=10.54*e;return e<.01?10.54*10.54*10.54/6:(2-Math.exp(-s)*(s*s+2*s+2))/(2-Math.exp(-10.54)*(10.54*10.54+2*10.54+2))/(e*e*e)}let t=Math.PI*e;return e<.01?Math.PI*Math.PI/3:(Math.sin(t)-t*Math.cos(t))/(Math.PI*e*e*e)}var Mi=ne.map(i=>{if(!i.parent)return 1/0;let e=ne[dt[i.parent]],t=i.orbit??{mercury:.387,venus:.723,earth:1,mars:1.524,vesta:2.36,ceres:2.77,jupiter:5.2,saturn:9.54,uranus:19.2,neptune:30.1,pluto:39.5}[i.id]*149597870700;return Math.max(t*Math.pow(i.gm/e.gm,.4),i.radius*3)}),Im=ne.map((i,e)=>ne.map((t,n)=>t.parent&&dt[t.parent]===e?n:-1).filter(t=>t>=0)),z2=ne.map((i,e)=>{let t=new Set([0,e,...Im[e]]);if(i.parent){let n=dt[i.parent];if(t.add(n),n!==0)for(let s of Im[n])t.add(s)}return[...t]});function Lm(i,e){let t=0;for(let n=1;n<ne.length;n++)i.distanceTo(e.pos[n])<Mi[n]&&Mi[n]<Mi[t]&&(t=n);return t}var jd=new T,xh=new T;function ur(i,e,t,n){let s=e.length(),r=ne[i].radius;n.copy(e).multiplyScalar(s<r?-ne[i].gm*Pm(ne[i],s/r)/(r*r*r):-ne[i].gm/(s*s*s));for(let o of z2[i]){if(o===i)continue;xh.subVectors(t.pos[o],t.pos[i]),jd.subVectors(xh,e);let a=Math.max(jd.length(),ne[o].radius*.5),l=xh.length(),c=ne[o].gm;n.addScaledVector(jd,c/(a*a*a)).addScaledVector(xh,-c/(l*l*l))}return n}var ks=i=>i!=="main"&&i!=="hover",ms={main:[1,2.5,5,10,15,20,30,45,60,90],hover:[5,15,40,80,150,250,400,700,1200,2e3],cruise:Array.from({length:20},(i,e)=>1e4*Math.pow(10*299792458/1e4,e/19)),fast:Array.from({length:10},(i,e)=>(e+1)*10*299792458),super:Array.from({length:10},(i,e)=>(e+1)*100*299792458),star:Array.from({length:10},(i,e)=>1e4*299792458*Math.pow(1e3,e/9))},bh=1.5,fr="the edge of your range",mn={name:"Petrel",mass:62e3,length:27,feet:[new T(0,-3.05,-8.2),new T(-4.1,-3.05,4.6),new T(4.1,-3.05,4.6)],hull:[new T(0,-.8,-13),new T(0,-1.5,-4),new T(0,-1.2,11),new T(-9,-.4,7),new T(9,-.4,7),new T(0,2.6,6)],twist:new T(.9,.6,1.8),spin:new T(.75,.5,1.5),hoverPush:28,sidePush:9,wing:165},ba=(i,e,t)=>Math.sqrt(t*t+2*e*Math.max(0,i))-t,V2=ne.map(i=>i.kind==="rock"&&i.air?Math.min(i.air.top,Math.max(25e3,i.air.scaleHeight*Math.log(Math.max(i.air.density,1e-9)))):0);function _a(i){let e=ne[i],t=Math.abs(e.spin[3])*Math.PI/180/86400,n=Math.cbrt(e.gm/(t*t)),s=n>e.radius*1.05&&n<Mi[i]*.6;return{natural:s,radius:s?n:Math.min(e.radius*1.6+(e.air?.top??0)*.3,e.radius+2e7)}}var wi=new T,lo=new T,fs=new T,ef=new T,tf=new Be,Ti=new Be,nf=new T,sf=new T,rf=new T,Dm=new T,Ai=new T,ps=new T,of=new T,_h=new T,dr=new T,Sh=new T,Mh=class{ref=0;pos=new T;vel=new T;quat=new Be;omega=new T;t=0;mode="main";level={main:4,hover:3,cruise:8,fast:3,super:3,star:5};hold="steady";throttle=0;gearDown=!0;gear=1;landed=!1;parkPos=new T;parkQuat=new Be;still=0;hullHealth=100;skin=280;heat=0;gForce=1;dynamic=0;crashed=null;cruiseSpeed=0;limitedBy=null;fx={main:0,lift:0,rcs:new T,boost:!1,contact:0,slip:0};around={inside:1,depth:null,body:ne[0],alt:1e12,agl:1e12,up:new T(0,1,0),surfaceVel:new T,vSurf:0,climb:0,density:0,pressure:0,mach:0,soundSpeed:340,g:0};targetDir=null;mate=null;keep=null;glide=null;guided=!1;carried=new Be;ride=new T;invincible=!1;events=[];sky=new Ds;ground;g={h:0,normal:new T(0,1,0),size:0};groundKnown=!1;constructor(e){this.ground=e}get body(){return ne[this.ref]}get limit(){return ms[this.mode][this.level[this.mode]-1]*(this.guided?this.mode==="super"?20:this.mode==="star"?5:1:1)}get light(){return ks(this.mode)}get forward(){return new T(0,0,-1).applyQuaternion(this.quat)}get upAxis(){return new T(0,1,0).applyQuaternion(this.quat)}setLevel(e){this.level[this.mode]=K(Math.round(e),1,ms[this.mode].length)}teleport(e,t,n,s,r){e&&this.goHome(0),this.atEdge=!1,this.ref=e,this.pos.copy(t),this.vel.copy(n),this.quat.copy(s),this.omega.set(0,0,0),this.t=r,this.throttle=0,this.landed=!1,this.crashed=null,this.hullHealth=100,this.skin=280,this.heat=0,this.cruiseSpeed=0,this.still=0,this.mode="main",this.hold="steady",this.keep=null,this.glide=null,this.guided=!1,this.carried.identity(),this.events.length=0,this.sky.t=NaN,this.sky.update(r),this.measure(),this.gear=this.gearDown?1:0}airVelocity(e){return e.crossVectors(this.sky.omega[this.ref],this.pos)}toBody(e,t){return t.copy(e).applyQuaternion(Ti.copy(this.sky.rot[this.ref]).invert())}measure(){let e=this.around,t=this.body,n=this.pos.length();e.body=t,e.up.copy(this.pos).divideScalar(n||1);let s=t.radius;if(t.squash){let o=this.toBody(e.up,wi).y;s=t.radius/Math.sqrt(1-o*o+o*o/(t.squash*t.squash))}e.alt=n-s,this.groundKnown=t.kind==="rock"&&e.alt<Math.max(6e4,t.radius*.6)&&this.ground(this.ref,this.toBody(this.pos,wi),this.g),e.agl=this.groundKnown?e.alt-this.g.h:Ht(t)?1e9:e.alt,e.inside=Ht(t)&&e.alt<0?n/s:1,e.depth=e.inside<1?Cm(t,e.inside):null,e.surfaceVel.copy(this.vel).sub(this.airVelocity(wi)),e.vSurf=e.surfaceVel.length(),e.climb=e.surfaceVel.dot(e.up);let r=t.air;if(r&&e.alt<r.top){let o=Math.exp(-Math.max(-r.scaleHeight,e.alt)/r.scaleHeight);e.density=r.density*o,e.pressure=r.pressure*o,e.soundSpeed=Math.sqrt(1.35*(e.pressure*1e3)/Math.max(e.density,1e-12)),e.mach=e.vSurf/e.soundSpeed}else e.density=e.pressure=e.mach=0;e.g=ur(this.ref,this.pos,this.sky,wi).length()}canCruise(){let e=this.around,t=this.body;if(this.landed)return"Take off first.";if(Ht(t))return null;let n=this.cruiseFloor(t);return e.alt<n?`Climb above ${Math.round(n/1e3)} km to use the light drive.`:null}orbitFloor(e){return e.air?e.air.top*(e.kind==="gas"?.6:1):e.radius<5e5?1500:12e3}cruiseFloor(e){return this.guided&&V2[ne.indexOf(e)]||this.orbitFloor(e)}hottest(e){let t=this.around.density;return t>0?Math.cbrt(e/(174e-6*Math.sqrt(t/.9))):1/0}setMode(e){if(e===this.mode)return null;if(ks(e)){let n=this.canCruise();if(n)return n;if(this.keep=null,this.events.push({type:"mode",value:0}),this.light)return this.throttle=K(this.throttle*this.limit/ms[e][this.level[e]-1],this.throttle>.5?1:0,1),this.mode=e,null;this.cruiseSpeed=Math.max(100,this.vel.length())}if(e==="hover"&&this.around.alt>Math.max(12e4,this.body.radius*.35))return`Too high to hover. Come closer to ${this.body.name}.`;let t=this.mode;return this.keep=null,this.glide=null,this.ride.set(0,0,0),this.mode=e,this.throttle=0,ks(t)&&this.leaveCruise(),this.events.push({type:"mode",value:0}),null}leaveCruise(){let e=this.body,t=this.pos.length(),n=this.forward,s=wi.copy(this.pos).divideScalar(t);if(this.cruiseSpeed=0,Ht(e)&&t<e.radius*1.001){this.airVelocity(this.vel);return}if(t>Mi[this.ref]*.5&&this.ref!==0){this.vel.set(0,0,0);return}let r=n.addScaledVector(s,-n.dot(s));r.lengthSq()<.01&&r.crossVectors(this.sky.omega[this.ref],this.pos),r.lengthSq()<1e-20&&r.set(1,0,0).cross(s),this.vel.copy(r.normalize()).multiplyScalar(Math.sqrt(e.gm/t))}step(e,t){this.events.length=0,this.carried.identity();let n=this.around.inside;if(this.gear+=K((this.gearDown?1:0)-this.gear,-Math.abs(e)/2.2,Math.abs(e)/2.2),this.fx.boost=t.boost,!this.crashed){if(this.keep&&(this.throttle>.02||t.lift||t.side||t.boost||this.mode!=="main")&&(this.keep=null,this.events.push({type:"adrift",value:0})),this.landed)this.parked(e,t);else if(this.keep)this.swing(e,t),this.circle(e);else if(this.light)this.cruise(e,t);else if(this.swing(e,t),this.quiet(t)&&e>.05)this.coast(e);else{let s=this.around.agl<60||this.gear<1&&this.around.agl<40?.004166666666666667:.01,r=Math.max(1,Math.ceil(e/s)),o=this.t;for(let a=0;a<r&&!this.crashed&&!this.landed;a++)this.push(e/r,t,(a+1)/r===1||a%8===7,o+e*(a+1)/r)}this.sky.update(this.t),!this.keep&&!this.landed&&(this.changeRef(),this.changeStar()),this.measure(),n<1!=this.around.inside<1&&this.events.push({type:"enter",value:this.around.inside<1?1:0}),this.warm(Math.abs(e))}}setTime(e){let t=this.sky.rot[this.ref].clone();if(this.t=e,this.sky.update(e),this.landed)this.parked(0,{pitch:0,yaw:0,roll:0,lift:0,side:0,throttle:0,boost:!1,brake:!1});else if(this.keep?.fixed)this.circle(0);else if(this.around.alt<Math.max(3e5,this.body.radius*.2)&&this.ref){let n=this.sky.rot[this.ref].clone().multiply(t.invert());this.pos.applyQuaternion(n),this.vel.applyQuaternion(n),this.quat.premultiply(n)}this.changeRef(),this.measure()}startKeep(e,t){(this.light||this.mode==="hover")&&this.setMode("main");let n=this.pos.length(),s=this.body,r=_a(this.ref);this.throttle=0,this.landed=!1,this.hold="steady",this.omega.set(0,0,0);let o=t?t.clone():new T().crossVectors(this.pos,this.vel);o.lengthSq()<1e-6&&o.set(0,1,0).applyQuaternion(this.sky.rot[this.ref]),this.keep={fixed:e,radius:n,natural:!e||r.natural&&Math.abs(n/r.radius-1)<.002,place:this.toBody(this.pos,new T),axis:o.normalize(),rate:Math.sqrt(s.gm/n)/n},this.circle(0)}circle(e){let t=this.keep;if(t.fixed){let n=tf.copy(this.sky.rot[this.ref]).invert();this.t+=e,this.sky.update(this.t),this.carried.copy(this.sky.rot[this.ref]).multiply(n),this.pos.copy(t.place).applyQuaternion(this.sky.rot[this.ref]),this.airVelocity(this.vel)}else this.t+=e,this.carried.setFromAxisAngle(t.axis,t.rate*e%(Math.PI*2)),this.pos.applyQuaternion(this.carried).addScaledVector(t.axis,-this.pos.dot(t.axis)).setLength(t.radius),this.vel.crossVectors(t.axis,this.pos).multiplyScalar(t.rate);this.quat.premultiply(this.carried).normalize(),this.fx.main*=.9,this.fx.lift*=.9,this.gForce+=(0-this.gForce)*.1,this.dynamic=0}quiet(e){return this.throttle===0&&!e.lift&&!e.side&&!e.boost&&this.mode==="main"&&this.around.density<1e-10&&this.around.agl>4e3}goHome(e){e!==this.sky.home&&(this.sky.move(e),this.skyB.move(e),this.mid.move(e),Z0(e))}get sunAway(){return ef.copy(this.pos).add(this.sky.pos[this.ref]).length()/Math.sqrt(He[this.sky.home].L)}place(e){return e.copy(this.pos).add(this.sky.pos[this.ref]).divideScalar(Mt).add(He[this.sky.home].at)}changeStar(){if(this.ref||this.pos.length()<5*149597870700)return;let e=this.place(wi),t=this.sky.home,n=t,s=this.pos.length()/Mt*.8;He.forEach((r,o)=>{let a=r.at.distanceTo(e);a<s&&(s=a,n=o)}),n!==t&&(this.pos.sub(this.sky.star(n,lo)),this.goHome(n),this.sky.update(this.t),this.events.push({type:"star",value:n}))}changeRef(){let e=wi.copy(this.pos).add(this.sky.pos[this.ref]),t=Lm(e,this.sky);t!==this.ref&&(Mi[t]>Mi[this.ref]&&this.pos.length()<Mi[this.ref]*1.02||(this.pos.copy(e).sub(this.sky.pos[t]),this.vel.add(this.sky.vel[this.ref]).sub(this.sky.vel[t]),this.light&&this.vel.copy(this.forward).multiplyScalar(this.cruiseSpeed),this.ref=t))}swing(e,t){let n=Math.abs(t.pitch)+Math.abs(t.yaw)+Math.abs(t.roll)>.02,s=Math.min(Math.abs(e),n?.4:4),r=Math.max(1,Math.ceil(s*30-.01));for(let o=0;o<r;o++)this.turn(s/r,t)}turn(e,t){let n=Math.abs(t.pitch)+Math.abs(t.yaw)+Math.abs(t.roll)>.02,s=wi.set(t.pitch*mn.spin.x,-t.yaw*mn.spin.y,-t.roll*mn.spin.z),r=!0;if(n){if(this.mode==="hover"&&!t.roll){let a=fs.copy(this.around.up).applyQuaternion(Ti.copy(this.quat).invert()),l=t.yaw*.3*K(this.around.vSurf/60,0,1);s.z=K((Math.atan2(-a.x,a.y)-l)*2.2,-1,1)}}else{let a=this.holdDirection(lo);a?this.aim(a,s):this.mode==="hover"&&this.fx.contact&&this.throttle<.02&&t.lift<=0?r=!1:this.mode==="hover"?this.level3(s):this.hold==="free"?r=!1:this.around.density>1e-9&&s.add(fs.crossVectors(this.pos,this.vel).divideScalar(this.pos.lengthSq()).applyQuaternion(Ti.copy(this.quat).invert()))}let o=this.fx.rcs;o.set(0,0,0);for(let a of["x","y","z"]){let l=mn.twist[a]*(this.guided?3:1)*e,c=n||r?K(s[a]-this.omega[a],-l,l):0;this.omega[a]+=c,o[a]=l>0?c/l:0}this.spin(e)}spin(e){let t=this.omega.length();t>1e-7&&this.quat.multiply(tf.setFromAxisAngle(fs.copy(this.omega).divideScalar(t),t*e)).normalize()}aim(e,t,n){let s=fs.copy(e).applyQuaternion(Ti.copy(this.quat).invert()),r=Math.acos(K(-s.z,-1,1)),o=Math.hypot(s.x,s.y),[a,l,c]=this.guided?[3,2,5]:[1,1,2.6],h=(u,v,x)=>Math.sign(u)*Math.min(x*l,Math.sqrt(2*v*a*.55*Math.abs(u)),Math.abs(u)*c),d=o>1e-6?s.y/o*r:r>1?r:0,f=o>1e-6?-s.x/o*r:0;if(t.set(h(d,mn.twist.x,mn.spin.x),h(f,mn.twist.y,mn.spin.y),0),n&&r<.5){let u=fs.copy(n).applyQuaternion(Ti);t.z=h(Math.atan2(-u.x,u.y),mn.twist.z,mn.spin.z*.6)}}level3(e){let t=fs.copy(this.around.up).applyQuaternion(Ti.copy(this.quat).invert()),n=Math.atan2(-t.x,t.y),s=Math.atan2(-t.z,Math.hypot(t.x,t.y));e.z=K(n*2,-.9,.9),e.x=this.throttle<.02||this.around.agl<25?K(-s*1.6,-.5,.5):0}holdDirection(e){let t=this.around.alt>4e4||!this.body.air,n=t&&this.mode==="main"?this.vel:this.around.surfaceVel;switch(this.hold){case"prograde":case"retrograde":return n.lengthSq()<.25?null:e.copy(n).normalize().multiplyScalar(this.hold==="prograde"?1:-1);case"normal":case"antinormal":return e.crossVectors(this.pos,this.vel).normalize().multiplyScalar(this.hold==="normal"?1:-1);case"out":return e.copy(this.around.up);case"in":return e.copy(this.around.up).negate();case"level":return e.copy(n.lengthSq()>100?n:this.forward),e.addScaledVector(this.around.up,-e.dot(this.around.up)),e.lengthSq()>1e-6?e.normalize():null;case"target":return this.targetDir?e.copy(this.targetDir):null;default:return null}}brake=new T;guide(e,t){let l=this.around.up,c=this.glide,h=this.brake.set(0,0,0);if(c.up)return t.copy(l).multiplyScalar(Math.min(6e3,this.hottest(15e4)));let d=Math.max(0,this.around.agl-co),f=dr.set(0,0,0),u=0,v=0;c.spot&&(f.copy(c.spot).applyQuaternion(this.sky.rot[this.ref]),f.addScaledVector(l,-f.dot(l)),u=f.length()*this.pos.length(),f.normalize());let x=d<1.5&&u<12?0:K(.35*(u-4),0,4500),m=x>0&&x<4500?.35:0;if(u>.2&&(v=ba(u,60,50)*K(d-.4,0,1),x>3&&(v*=K(d/(x*.4),0,1)),u>300)){let y=Sh.set(0,0,-1).applyQuaternion(this.quat);v*=K((y.addScaledVector(l,-y.dot(l)).normalize().dot(f)-.4)*2,.1,1)}let p=d-x,g=ba(p,90,55),_=(p>0?-.7-g:ba(-p,60,50))-m*v;t.copy(f).multiplyScalar(v).addScaledVector(l,_),h.copy(l).multiplyScalar(K(-e.dot(l)-m*v,0,g)*90/(55+g)).addScaledVector(f,-K(e.dot(f),0,v)*60/(50+v));let S=t.length(),w=S>1?K(-_/S,0,1):0,b=this.hottest(15e4+3e5*w*w);return S>b?t.multiplyScalar(b/S):t}acc=new T;push(e,t,n,s){this.t=s,n?this.sky.update(s):this.around.agl<100&&this.sky.turn(this.ref,s);let r=this.around,o=r.up.copy(this.pos).normalize(),a=this.acc;ur(this.ref,this.pos,this.sky,a);let l=ef.copy(a),c=this.airVelocity(wi),h=lo.copy(this.vel).sub(c),d=fs.set(0,0,0),f=t.boost?bh:1;if(this.mode==="main"){let u=t.boost?bh:this.throttle;if(this.fx.main=fn(6,e)*(Math.min(1,u)*(.35+.65*Math.sqrt(this.limit/90))-this.fx.main)+this.fx.main,d.set(t.side*(this.mate?2:mn.sidePush),t.lift*(this.mate?2:14),-u*this.limit).applyQuaternion(this.quat),this.fx.lift=Math.abs(t.lift)*.5,t.brake){let v=this.mate?Ai.copy(this.vel).sub(this.mate.vel):Ai.copy(h);(this.mate||r.agl<2e4)&&d.addScaledVector(v,-K(mn.sidePush/Math.max(v.length(),.001),0,1.5))}}else{let u=Ai.set(0,0,-1).applyQuaternion(this.quat),v=Ht(this.body)?4e4:r.agl,x=this.limit*f,m=Math.max(6,25+v*1.1),p=ps.copy(u).multiplyScalar((t.boost?1:this.throttle)*Math.min(x,m));p.addScaledVector(of.set(1,0,0).applyQuaternion(this.quat),t.side*Math.min(20,3+v*.2));let g=2.5+Math.max(0,v)*.22,_=t.lift*(t.lift>0?K(g,2.5,260)*K(this.limit/150,1,4):Math.min(g,Math.sqrt(60*Math.max(v,1))+2.5,Math.max(260*K(this.limit/250,1,6),this.limit<1500?0:Math.sqrt(60*Math.max(r.agl-5e4,0)))));r.density>0&&(_=Math.max(_,-Math.cbrt(9e4/(174e-6*Math.sqrt(r.density/.9)))));let S=p.dot(o)+_,w=-(.9+Math.max(0,v-co)*.42);S<w&&(_+=w-S),p.addScaledVector(o,_);let b=this.glide;b&&this.guide(h,p);let y=this.throttle<.02&&t.lift<=0&&!t.side&&v<co+.35&&(!b||p.dot(o)<0),M=p.sub(h).multiplyScalar(y?0:b?3:1.7),P=b?115:mn.hoverPush*(1+Math.min(2,this.limit/500))*f;if(b&&!y&&M.add(this.brake),b&&M.length()>P){let L=b.up||h.dot(o)<-30?P:P*.65,k=M.dot(o),N=K(k,-L,L);M.addScaledVector(o,-k).clampLength(0,Math.sqrt(P*P-N*N)).addScaledVector(o,N)}M.length()>P&&M.setLength(P),y&&M.addScaledVector(o,-.6-r.g*.35),d.copy(M).sub(l),d.length()>3*P+r.g&&d.setLength(3*P+r.g);let C=Math.max(0,d.dot(u));this.fx.main+=fn(5,e)*(K(C/40+this.throttle*.25,0,1)-this.fx.main),this.fx.lift+=fn(8,e)*(K(d.dot(o)/Math.max(r.g,1)*.45+.15,.1,1)-this.fx.lift)}if(r.density=this.body.air&&this.pos.length()-this.body.radius<this.body.air.top?this.body.air.density*Math.exp(-Math.max(-this.body.air.scaleHeight,r.alt)/this.body.air.scaleHeight):0,r.density>1e-9){let u=h.length();Ai.copy(h).applyQuaternion(Ti.copy(this.quat).invert());let v=.5*r.density*u/mn.mass,x=K((u/r.soundSpeed-.8)/.4,0,1);ps.set(-Ai.x*v*90,-Ai.y*v*mn.wing*(4.2-2.4*x),-Ai.z*v*(3.4+6*x+this.gear*6));let m=u/e/2;if(ps.length()>m&&ps.setLength(m),this.mode!=="hover"){d.add(ps.applyQuaternion(this.quat));let p=K(v*5,0,1.2)*e;u>20&&(this.omega.x+=K(Ai.y/u,-1,1)*p*-.35,this.omega.y+=K(Ai.x/u,-1,1)*p*-.6)}else d.addScaledVector(ps.applyQuaternion(this.quat),Math.min(.06,6/Math.max(ps.length(),1e-6)));this.dynamic=.5*r.density*u*u}else this.dynamic=0;this.groundKnown&&this.pos.length()-this.body.radius-this.g.h<45&&this.touch(e,d,h,t),a.add(d),this.gForce+=fn(9,e)*(d.length()/ha-this.gForce),this.vel.addScaledVector(a,e),this.pos.addScaledVector(this.vel,e)}touch(e,t,n,s){let r=this.sky.rot[this.ref],o=of.set(0,0,0),a=0,l=0,c=_h.copy(this.omega).applyQuaternion(this.quat),h=(u,v,x)=>{let m=Ai.copy(u);m.y+=x,m.applyQuaternion(this.quat);let p=ps.copy(this.pos).add(m),g=p.length();if(!this.ground(this.ref,this.toBody(p,dr),this.g))return;let _=this.body.radius+this.g.h-g;if(_<=0)return;let S=dr.copy(this.g.normal).applyQuaternion(r),w=Sh.copy(c).cross(m).add(n),b=-w.dot(S);b>l&&(l=b),v?a++:b>1.5&&this.damage((b-1.5)*2.2,"scrape"),_>1.2&&this.pos.addScaledVector(S,_-1.2);let y=v?55:90,M=v?11:13,P=Math.max(0,Math.min(_,.8)*y+b*M),C=S.multiplyScalar(P),L=w.addScaledVector(this.g.normal.clone().applyQuaternion(r),b),k=L.length();k>1e-4&&C.addScaledVector(L,-Math.min(P*.85,k/e*.3)/k),t.add(C),o.add(m.cross(C))},d=(1-this.gear)*1.5;if(this.gear>.6)for(let u of mn.feet)h(u,!0,d);for(let u of mn.hull)h(u,!1,0);l>9&&this.damage((l-9)*4.5,"touchdown"),l>38&&!this.invincible&&this.crash(`The ship hit the ground at ${Math.round(l)} m/s.`),a||l>0?(this.fx.contact===0&&l>.25&&this.events.push({type:"touchdown",value:l}),this.fx.contact=1,o.applyQuaternion(Ti.copy(this.quat).invert()),this.omega.x+=o.x*e*.022,this.omega.y+=o.y*e*.012,this.omega.z+=o.z*e*.03,this.omega.multiplyScalar(1-2.2*e)):this.fx.contact=0;let f=a>=2&&this.throttle<.02&&s.lift<=0&&!s.side&&!s.boost&&n.length()<.45&&this.omega.length()<.08;this.still=f?this.still+e:0,this.still>.35&&this.park(),this.ground(this.ref,this.toBody(this.pos,dr),this.g)}park(){this.landed=!0,this.still=0,this.sky.update(this.t),Ti.copy(this.sky.rot[this.ref]).invert(),this.parkPos.copy(this.pos).applyQuaternion(Ti),this.parkQuat.copy(Ti).multiply(this.quat),this.omega.set(0,0,0)}parked(e,t){let n=this.sky.rot[this.ref],s=this.carried.copy(n).invert().clone();if(this.t+=e,this.sky.update(this.t),this.carried.copy(n).multiply(s),this.ground(this.ref,this.parkPos,this.g)){let r=this.body.radius+this.g.h+co,o=this.parkPos.length();this.parkPos.multiplyScalar(1+(r-o)*(Math.abs(r-o)<60?.2:1)/o);let a=this.g.normal,l=wi.set(0,1,0).applyQuaternion(this.parkQuat);l.angleTo(a)<.7&&this.parkQuat.premultiply(tf.setFromUnitVectors(l,lo.copy(l).lerp(a,.1).normalize())).normalize()}this.pos.copy(this.parkPos).applyQuaternion(n),this.quat.copy(n).multiply(this.parkQuat),this.airVelocity(this.vel),this.fx.main+=(0-this.fx.main)*.1,this.fx.lift+=(0-this.fx.lift)*.1,this.fx.rcs.set(0,0,0),this.gForce+=.1*(this.around.g/ha-this.gForce),this.fx.contact=1,(t.lift>0||this.throttle>.02||t.boost)&&(this.landed=!1,this.mode!=="hover"&&t.lift>0&&(this.mode="hover"),this.pos.addScaledVector(this.around.up,.02),this.events.push({type:"liftoff",value:0}))}skyB=new Ds;mid=new Ds;coast(e){this.fx.main*=.9,this.fx.lift*=.9,this.gForce+=(0-this.gForce)*.1,this.dynamic=0;let t=this.t;this.sky.update(t);let n=e>2;n&&this.skyB.update(t+e);let s=0,r=this.body.kind==="star"?0:this.body.radius+(this.body.air?this.body.air.top:9e3);for(;s<e-1e-9;){let o=this.pos.length(),a=Math.min(e-s,Math.max(.05,.012*Math.sqrt(o*o*o/this.body.gm))),l=c=>{if(!n)return this.sky;let h=(s+a*c)/e;for(let d=0;d<ne.length;d++)this.mid.pos[d].lerpVectors(this.sky.pos[d],this.skyB.pos[d],h);return this.mid};if(ur(this.ref,this.pos,l(0),nf),ur(this.ref,Ai.copy(this.pos).addScaledVector(this.vel,a/2),l(.5),sf),_h.copy(this.vel).addScaledVector(nf,a/2),ur(this.ref,ps.copy(this.pos).addScaledVector(_h,a/2),l(.5),rf),dr.copy(this.vel).addScaledVector(sf,a/2),ur(this.ref,of.copy(this.pos).addScaledVector(dr,a),l(1),Dm),Sh.copy(this.vel).addScaledVector(rf,a),this.pos.addScaledVector(this.vel,a/6).addScaledVector(_h,a/3).addScaledVector(dr,a/3).addScaledVector(Sh,a/6),this.vel.addScaledVector(nf,a/6).addScaledVector(sf,a/3).addScaledVector(rf,a/3).addScaledVector(Dm,a/6),s+=a,this.t=t+s,this.pos.length()<r)break}}get react(){return this.guided?.35:this.mode==="star"?1.4:2.6}atEdge=!1;cruise(e,t){let n=Math.max(1,Math.ceil(e*30-.01)),s=e/n;for(let r=0;r<n;r++){this.turn(s,t);let o=wi.set(0,0,-1).applyQuaternion(this.quat),a=t.boost?bh:this.throttle,l=1/0;this.limitedBy=null;let c=lo.copy(this.pos).add(this.sky.pos[this.ref]);for(let g=0;g<ne.length;g++){let _=ne[g],S=fs.copy(c).sub(this.sky.pos[g]),w=S.length(),b=w-_.radius,y=S.dot(o)/Math.max(w,1),M=this.react*(y>0?1-.72*y:1),P=Ht(_)?Math.max(b/M,Math.min(_.radius*.06,Math.max(_.radius*.002,w/M))):Math.max(1500,b/M);P<l&&(l=P,this.limitedBy=_.name)}let h=this.place(ef),d=h.length(),f=this.atEdge;if(this.atEdge=!1,d>rr-6){let g=h.dot(o)/d,_=(rr-d)*Mt;if(g>.02){let S=Math.max(0,_/this.react/g);S<l&&(l=S,this.limitedBy=fr),this.atEdge=_<.05*Mt,this.atEdge&&!f&&this.events.push({type:"edge",value:0})}}let u=this.limit*a,v=Math.max(1,Math.min(u,l*(t.boost?bh:1)));u<=l&&(this.limitedBy=null);let x=(v>this.cruiseSpeed?1.5:3.2)*(this.guided?2.6:1);this.cruiseSpeed=Math.max(1,this.cruiseSpeed)*Math.pow(v/Math.max(1,this.cruiseSpeed),fn(x,s)),v<=1.01&&this.cruiseSpeed<30&&(this.cruiseSpeed=0),this.vel.copy(o).multiplyScalar(this.cruiseSpeed),this.pos.addScaledVector(this.vel,s).addScaledVector(this.ride,s),this.t+=s;let m=this.body.radius+this.cruiseFloor(this.body)*.8,p=this.pos.length();if(!Ht(this.body)&&p<m){this.pos.setLength(m),this.sky.update(this.t),this.measure(),this.mode="main",this.throttle=0,this.leaveCruise(),this.events.push({type:"mode",value:1});break}}this.fx.main+=(K(.4+.5*this.throttle,0,1)-this.fx.main)*.1,this.fx.lift*=.9,this.gForce+=(0-this.gForce)*.1,this.dynamic=0}warm(e){let t=this.around,n=this.light?0:t.vSurf;if(this.heat=t.density>0?174e-6*Math.sqrt(t.density/.9)*n*n*n:0,t.depth){this.skin+=(t.depth.kelvin-this.skin)*fn(.5,Math.min(e,5)),!this.invincible&&(this.body.kind==="star"||t.depth.bar>50)&&this.crash(this.body.kind==="star"?`The ship evaporated in ${hi()}.`:`${this.body.name}'s air crushed the ship. There is no ground here to land on.`);return}this.skin=Math.min(this.skin,3e3);let s=Math.max(this.sunAway,1e6),r=3828e23/(4*Math.PI*s*s)*.09,o=Math.pow((this.heat+r+90)/(.85*567e-10),.25);this.skin+=(o-this.skin)*fn(o>this.skin?.5:.12,Math.min(e,5));let a=t.surfaceVel.lengthSq()>1?lo.copy(t.surfaceVel).normalize().dot(fs.set(0,-1,0).applyQuaternion(this.quat)):0,l=1450+850*K(a*1.7+.15,0,1);this.skin>l&&!this.invincible&&(this.hullHealth-=(this.skin-l)/100*1.2*Math.min(e,1),this.events.push({type:"heat",value:this.skin}),this.hullHealth<=0&&this.crash("The hull burned through. Keep the dark belly towards the flow, and slow down higher up."))}damage(e,t){this.invincible||(this.hullHealth-=e,t==="scrape"&&this.events.push({type:t,value:e}),this.hullHealth<=0&&this.crash("The hull broke apart on the ground."))}crash(e){this.crashed||this.invincible||(this.crashed=e,this.hullHealth=0,this.events.push({type:"crash",value:1}))}},co=3.03;var Nm={off:"",climb:"Climbing",turn:"Turning",travel:"Travelling",descend:"Coming down",land:"Landing"},wh=i=>(i.kind==="body"||i.kind==="orbit")&&i.star||0,Wi=(i,e,t)=>e.kind!=="sky"&&e.body===t&&(t!==0||wh(e)===i.sky.home),Ri=i=>i.kind==="sky"?i.sight.radius:i.body?ne[i.body].radius:Q0(wh(i)),Ei=new T,G2=new T,sn=new T,af=new T,H2=new T,ho=class i{phase="off";goal=null;here=!1;message=null;ship;constructor(e){this.ship=e}get on(){return this.phase!=="off"}stop(e=null){let t=this.ship;this.phase="off",this.here=!1,this.message=e,t.ride.set(0,0,0),t.glide=null,t.guided=!1,t.light&&!Ht(t.body)&&t.around.alt<t.cruiseFloor(t.body)&&(t.setMode("main"),t.airVelocity(t.vel),t.setMode("hover"))}static locate(e,t,n){return n.copy(e.sky.pos[t.body]).sub(e.sky.pos[e.ref]).sub(e.pos),t.kind==="sky"?n.add(sn.copy(t.sight.at).sub(He[e.sky.home].at).multiplyScalar(Mt)).length():(!t.body&&wh(t)!==e.sky.home&&n.add(e.sky.star(wh(t),sn)),t.kind==="orbit"?n.add(i.gate(e,t,sn)).length():t.kind==="station"&&e.mate?n.copy(e.mate.pos).sub(e.pos).length():(t.kind==="site"&&n.add(Si(t.site.lat,t.site.lon,sn).applyQuaternion(e.sky.rot[t.body]).multiplyScalar(ne[t.body].radius+(t.body===e.ref?e.around.alt-e.around.agl:0))),n.length()))}static gate(e,t,n){return t.axis?(n.copy(e.pos).add(e.sky.pos[e.ref]).sub(e.sky.pos[t.body]),n.addScaledVector(t.axis,-n.dot(t.axis)),n.lengthSq()<1&&n.set(1,0,0).cross(t.axis),n.setLength(t.radius)):Si(t.lat,t.lon,n).applyQuaternion(e.sky.rot[t.body]).multiplyScalar(t.radius)}drive="super";goTo(e){let t=this.ship;if(t.crashed)return null;if(e.kind==="sky"){if(e.sight.star===void 0)return`${e.name} is too far away. The ship can go ${rr} light-years from the Sun.`;e=Bn(e.sight.star)}this.phase="off",t.guided=!1,t.glide=null,t.ride.set(0,0,0),this.goal=e,this.here=!1;let n=i.locate(t,e,Ei);this.drive=n>.02*Mt?"star":"super";let s=ne[e.body];return e.kind==="orbit"&&!Ht(s)&&e.radius<s.radius+t.orbitFloor(s)?"That orbit is too low.":e.kind==="body"&&Wi(t,e,t.ref)&&!t.landed&&t.around.alt<s.radius*1.2&&!t.light?t.mode!=="hover"&&t.around.alt>=t.orbitFloor(s)?`You are already at ${e.name}.`:(t.guided=!0,this.phase="climb",null):(t.guided=!0,this.phase="turn",e.kind==="site"&&e.body===t.ref&&t.around.alt<t.cruiseFloor(s)*1.4&&n<6e4?this.phase="descend":t.canCruise()?this.phase="climb":t.mode==="hover"&&Ht(t.body)&&t.setMode(this.drive),null)}landHere(){let e=this.ship;if(e.landed)return"You are already on the ground.";if(e.body.kind!=="rock")return`${e.body.name} has no ground to land on.`;if(e.guided=!0,e.light||e.around.alt>e.cruiseFloor(e.body)*1.4){let[n,s]=Ns(e.toBody(e.pos,new T));return this.goTo(gn({id:"here",name:e.body.name,body:e.body.id,lat:n,lon:s,note:""}))}let t=e.setMode("hover");return t?(this.stop(),t):(this.here=!0,this.goal=null,this.phase="land",null)}point(e,t,n){let s=this.ship,r=G2;return s.aim(e,r,n),t.pitch=r.x/.75,t.yaw=-r.y/.5,t.roll=-r.z/1.5,Math.abs(t.pitch)+Math.abs(t.yaw)+Math.abs(t.roll)<.021&&(t.yaw=.021),af.set(0,0,-1).applyQuaternion(s.quat).angleTo(e)}course(e,t){let n=this.ship,s=i.locate(n,e,t);if(e.kind==="site"){let r=ne[e.body];s=t.copy(n.sky.pos[e.body]).sub(n.sky.pos[n.ref]).sub(n.pos).add(Si(e.site.lat,e.site.lon,sn).applyQuaternion(n.sky.rot[e.body]).multiplyScalar(r.radius+n.cruiseFloor(r))).length()}t.divideScalar(s);for(let r=0;r<ne.length;r++){let o=ne[r],a=Wi(n,e,r);sn.copy(n.sky.pos[r]).sub(n.sky.pos[n.ref]).sub(n.pos);let l=sn.length(),c=o.radius*(r===0?a?1.3:2.5:1.12)+(a?0:3e4);if(a&&e.kind==="body"||l>s*1.001+(a?o.radius:0))continue;if(sn.divideScalar(l),a){let f=af.copy(t).multiplyScalar(s).addScaledVector(sn,-l).angleTo(H2.copy(sn).negate());if(c=Math.max(o.radius+n.cruiseFloor(o)*.97,o.radius*(1+.6*Math.min(f,1))),t.dot(sn)*l>s||f<.02)continue}let h=l>c?Math.asin(c/l):Math.PI/2+.12;if(t.angleTo(sn)<h){let f=af.copy(t).addScaledVector(sn,-t.dot(sn));f.lengthSq()<1e-10&&f.set(0,1,0).cross(sn),t.copy(sn).multiplyScalar(Math.cos(h)).addScaledVector(f.normalize(),Math.sin(h))}}return s}update(e){let t=this.ship;if(!this.on)return;if(t.crashed)return this.stop();let n=this.goal;switch(this.phase){case"climb":{if(!t.canCruise()||!t.landed&&t.mode==="main"&&t.around.alt>t.cruiseFloor(t.body)){this.phase="turn";break}if(t.landed){e.lift=1;break}if(t.mode!=="hover"){let s=t.setMode("hover");if(s)return this.stop(s)}t.throttle=0,t.gearDown=t.around.agl<60,t.glide={up:!0,spot:null},n&&t.around.agl>300&&(this.course(n,Ei),this.point(Ei,e));break}case"turn":{if(!n)return this.stop();t.mode==="hover"&&!Ht(t.body)&&t.setMode("main"),t.throttle=0,this.course(n,Ei),this.point(Ei,e)<.4&&(this.phase=t.setMode(this.drive)?"climb":"travel");break}case"travel":{if(!n)return this.stop();if(!t.light){this.phase="climb";break}let s=this.course(n,Ei),r=Ri(n),o=ne[n.body],a=this.point(Ei,e),l=1/0;t.level[t.mode]=ms[t.mode].length;let c=h=>h/(.55-.2*K(Math.log10(Math.max(1,h/r))/2,0,1));if(n.kind==="body"&&o.id==="saturn"&&s<r*400){let h=sn.set(0,1,0).applyQuaternion(t.sky.rot[n.body]),d=h.dot(t.sky.pos[n.body])<0?1:-1,f=new T().copy(t.pos).add(t.sky.pos[t.ref]).sub(t.sky.pos[n.body]);f.addScaledVector(h,-f.dot(h)).normalize().addScaledVector(h,d*.42).normalize().multiplyScalar(r*3.1);let u=f.add(t.sky.pos[n.body]).sub(t.sky.pos[t.ref]).sub(t.pos),v=u.length();if(a=this.point(u.divideScalar(v),e),l=Math.max(2e3,c(v)),v<r*.02)return this.arrive(),t.hold="in",this.stop("Arrived at Saturn. You are in orbit above the rings.")}else if(n.kind==="body"){let h=r+Math.max(t.orbitFloor(o)*1.6,r*(o.kind==="star"?.8:.32)),d=s-h;if(l=Math.max(400,c(d)),d<Math.max(1500,r*.01)||t.around.alt+r<h&&Wi(t,n,t.ref))return this.arrive(),this.stop(`Arrived at ${n.name}. You are in orbit.`)}else if(n.kind==="orbit"){if(!n.axis&&t.ref===n.body&&s<n.radius&&t.ride.crossVectors(t.sky.omega[n.body],i.gate(t,n,sn)),l=Math.max(300,c(s)),s<Math.max(400,n.radius*2e-5)&&t.ref===n.body)return t.setMode("main"),t.pos.copy(i.gate(t,n,sn)),t.startKeep(!n.axis,n.axis),n.axis||(t.hold="in"),this.stop(n.axis?`In orbit around ${o.name}.`:`Holding still above one place on ${o.name}.`)}else if(n.kind==="station"){let h=t.mate;if(!h)l=c(Math.max(1e6,s-75e5));else{t.ride.copy(h.vel);let d=s-420;if(l=Math.max(12,d/.55),d<15)return t.setMode("main"),t.vel.copy(h.vel),this.stop("You are beside the station and moving with it. Dock by hand.")}}else if(n.kind==="site"){let h=t.cruiseFloor(o);if(l=Math.max(300,c(s)),t.ref===n.body&&(s<Math.max(1500,h*.1)||t.around.alt<h*1.1&&s<h*.15)){t.setMode("main"),t.airVelocity(t.vel).addScaledVector(t.around.up,-Math.min(ba(t.around.agl,90,55),t.hottest(45e4)));let d=t.setMode("hover");if(d)return this.stop(d);this.phase="descend";break}}t.throttle=K(l*Math.max(.02,a<.35?(1-a/.35)**2:0)/t.limit,0,1);break}case"descend":case"land":this.landing(e,n);break;default:this.stop()}}keepOrbit=!0;arrive(){this.ship.setMode("main"),this.keepOrbit&&this.ship.startKeep(!1)}flatTo(e){i.locate(this.ship,e,Ei);let t=this.ship.around.up;return Ei.addScaledVector(t,-Ei.dot(t)).length()}landing(e,t){let n=this.ship,s=n.around.up,r=n.around.agl,o=!this.here&&t?.kind==="site"?t:null;if(n.landed){if(o&&this.flatTo(o)>60){e.lift=1;return}return this.stop(o?`Touchdown at ${o.name}.`:"Touchdown.")}if(n.mode!=="hover"){let a=n.setMode("hover");if(a)return this.stop(a)}n.throttle=0,n.glide={up:!1,spot:o&&Si(o.site.lat,o.site.lon,new T)},(r<60||r<-n.around.climb*4)&&(n.gearDown=!0),o&&this.flatTo(o)>60&&this.point(Ei.normalize(),e,s)}},Bn=i=>({kind:"body",body:0,star:i,name:He[i].name}),rn=i=>i==="sun"?Bn(0):{kind:"body",body:dt[i],name:ne[dt[i]].name},gn=i=>({kind:"site",body:dt[i.body],name:i.name,site:i});function lf(i,e,t){let n=_a(i);return{kind:"orbit",body:i,name:`${ne[i].name}, fixed orbit`,radius:n.radius,lat:n.natural?0:e,lon:t}}function km(i,e,t,n){let s=new T(0,1,0).applyQuaternion(i.sky.rot[e]),r=new T().copy(i.pos).add(i.sky.pos[i.ref]).sub(i.sky.pos[e]),o=s;return n==="poles"&&(o=r.clone().cross(s)),n==="here"&&(o=r.clone().cross(i.ref===e&&i.vel.lengthSq()>1?i.vel:i.forward),o.dot(s)<0&&i.around.vSurf<100&&o.negate()),o.lengthSq()<1e-6*r.lengthSq()&&(o=s),{kind:"orbit",body:e,star:e?void 0:i.sky.home,name:`${ne[e].name}, orbit`,radius:ne[e].radius+t,lat:0,lon:0,axis:o.normalize()}}var Kn=[{id:"apollo17",name:"Taurus-Littrow",body:"moon",lat:20.1905,lon:30.7723,note:"Apollo 17, 1972. The last people on the Moon worked in this valley.",base:!0},{id:"apollo11",name:"Tranquility Base",body:"moon",lat:.6741,lon:23.473,note:"Apollo 11, 1969. The first footprints on another world."},{id:"hadley",name:"Hadley Rille",body:"moon",lat:26.1322,lon:3.6339,note:"Apollo 15, 1971. A lava channel 300 m deep below 4 km mountains."},{id:"tycho",name:"Tycho crater",body:"moon",lat:-43.05,lon:-11,note:"An 85 km crater with a 1.6 km mountain in the middle."},{id:"copernicus",name:"Copernicus crater",body:"moon",lat:9.3,lon:-20.2,note:"Terraced walls almost 4 km high."},{id:"ksc",name:"Cape Canaveral",body:"earth",lat:28.6084,lon:-80.6043,note:"Launch Complex 39A, where Apollo 11 left for the Moon.",base:!0},{id:"algiers",name:"Algiers",body:"earth",lat:36.72,lon:3.09,note:"The white city on the Mediterranean coast."},{id:"lagos",name:"Lagos",body:"earth",lat:6.5,lon:3.35,note:"The largest city in Africa, on the Gulf of Guinea."},{id:"eclipse",name:"Eclipse path, Spain",body:"earth",lat:42.6,lon:-4.4,note:"In the middle of the Moon's shadow on 12 August 2026."},{id:"everest",name:"Mount Everest",body:"earth",lat:27.96,lon:86.83,note:"The highest mountain on Earth, 8,849 m."},{id:"canyon",name:"Grand Canyon",body:"earth",lat:36.1,lon:-112.09,note:"Carved 1.8 km deep by the Colorado River."},{id:"richat",name:"Eye of the Sahara",body:"earth",lat:21.124,lon:-11.4,note:"Rings of rock 40 km wide that astronauts use as a landmark."},{id:"jezero",name:"Jezero crater",body:"mars",lat:18.4447,lon:77.4508,note:"The Perseverance rover landed here in 2021, beside an ancient river delta.",base:!0},{id:"gale",name:"Gale crater",body:"mars",lat:-4.5895,lon:137.4417,note:"The Curiosity rover landed here in 2012, at the foot of Mount Sharp."},{id:"olympus",name:"Olympus Mons",body:"mars",lat:18.35,lon:-133.1,note:"The summit crater of the tallest volcano known, 21 km up."},{id:"valles",name:"Valles Marineris",body:"mars",lat:-9.8,lon:-71.5,note:"A canyon up to 7 km deep and as long as the United States is wide."},{id:"occator",name:"Occator crater",body:"ceres",lat:19.6,lon:-120.7,note:"Bright salt left behind by brine from below."},{id:"pluto",name:"Sputnik Planitia",body:"pluto",lat:24,lon:176,note:"A glacier of frozen nitrogen: the heart of Pluto."}],ui=i=>Kn.find(e=>e.id===i);var Om=new Float64Array(1),Fm=new Int32Array(Om.buffer);function Bm(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t=i.getIndex(),n=Object.values(i.attributes),s=0;for(let b of n)s+=b.itemSize;let r=n.length>0?n[0].count:0,o=t?t.count:r,a=e*.5,l=Math.pow(10,Math.log10(1/e)),c=a*l,h=new Float64Array(r*s),d=0;for(let b of n){let y=b.itemSize;for(let M=0;M<r;M++)for(let P=0;P<y;P++){let C=Math.trunc(b.getComponent(M,P)*l+c)+0;h[M*s+d+P]=C===C?C:.5}d+=y}let f=1;for(;f<r*2;)f<<=1;let u=f-1,v=new Uint32Array(f).fill(4294967295),x=new Uint32Array(r).fill(4294967295),m=new Uint32Array(r),p=new Uint32Array(o),g=0;for(let b=0;b<o;b++){let y=t?t.getX(b):b,M=x[y];if(M===4294967295){let P=y*s,C=-2128831035;for(let k=0;k<s;k++)Om[0]=h[P+k],C^=Fm[0]^Fm[1],C=Math.imul(C,2654435761),C^=C>>>16;C=Math.imul(C,2246822507),C^=C>>>13,C=Math.imul(C,3266489909),C^=C>>>16;let L=C&u;for(;;){let k=v[L];if(k===4294967295){m[g]=y,M=g++,v[L]=y;break}let N=k*s,B=!0;for(let G=0;G<s;G++)if(h[N+G]!==h[P+G]){B=!1;break}if(B){M=x[k];break}L=L+1&u}x[y]=M}p[b]=M}let _=m.subarray(0,g),S=new Map,w=i.clone();for(let b in i.attributes)w.setAttribute(b,Um(i.attributes[b],_,S));for(let b in i.morphAttributes)w.morphAttributes[b]=i.morphAttributes[b].map(y=>Um(y,_,S));return w.setIndex(g>65535?new Qs(p.buffer,1):new Zs(p,1)),w}function Um(i,e,t=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,o=n?t.get(s):void 0;if(o===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let h=0;h<r;h++)l[c*r+h]=s.array[e[c]*r+h];o=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),o.setUsage(s.usage),n&&t.set(s,o)}let a=n?new i.constructor(o,i.itemSize,i.offset,i.normalized):o;return a.name=i.name,n||(a.gpuType=i.gpuType),a}function Fs(i,e,t,n){let s=Math.imul(i,668265261)^Math.imul(e,374761393)^Math.imul(t,2654435761)^Math.imul(n,2246822507);return s=Math.imul(s^s>>>15,739982445),s=Math.imul(s^s>>>12,695872825),(s^s>>>15)>>>0}var W2=[1,-1,1,-1,1,-1,1,-1,0,0,0,0,1,-1,0,0],q2=[1,1,-1,-1,0,0,0,0,1,-1,1,-1,1,1,-1,-1],X2=[0,0,0,0,1,1,-1,-1,1,1,-1,-1,0,0,1,-1],Us=(i,e,t,n)=>(i&=15,W2[i]*e+q2[i]*t+X2[i]*n);function cf(i,e,t,n){let s=Math.floor(i),r=Math.floor(e),o=Math.floor(t);i-=s,e-=r,t-=o;let a=i*i*i*(i*(i*6-15)+10),l=e*e*e*(e*(e*6-15)+10),c=t*t*t*(t*(t*6-15)+10),h=Us(Fs(s,r,o,n),i,e,t),d=Us(Fs(s+1,r,o,n),i-1,e,t),f=Us(Fs(s,r+1,o,n),i,e-1,t),u=Us(Fs(s+1,r+1,o,n),i-1,e-1,t),v=Us(Fs(s,r,o+1,n),i,e,t-1),x=Us(Fs(s+1,r,o+1,n),i-1,e,t-1),m=Us(Fs(s,r+1,o+1,n),i,e-1,t-1),p=Us(Fs(s+1,r+1,o+1,n),i-1,e-1,t-1),g=h+(d-h)*a,_=f+(u-f)*a,S=v+(x-v)*a,w=m+(p-m)*a,b=g+(_-g)*l;return b+(S+(w-S)*l-b)*c}function Sa(i){let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var uo=[[[1,0,0],[0,0,-1],[0,1,0]],[[-1,0,0],[0,0,1],[0,1,0]],[[0,1,0],[1,0,0],[0,0,-1]],[[0,-1,0],[1,0,0],[0,0,1]],[[0,0,1],[1,0,0],[0,1,0]],[[0,0,-1],[-1,0,0],[0,1,0]]],zt=32,Ci=65;function Th(i,e,t,n){let[s,r,o]=uo[i],a=Math.tan(e*Math.PI/4),l=Math.tan(t*Math.PI/4),c=1/Math.sqrt(1+a*a+l*l);return n[0]=(s[0]+a*r[0]+l*o[0])*c,n[1]=(s[1]+a*r[1]+l*o[1])*c,n[2]=(s[2]+a*r[2]+l*o[2])*c,n}function zm(i,e,t,n){let s=Math.abs(i),r=Math.abs(e),o=Math.abs(t),a=s>=r&&s>=o?i>0?0:1:r>=o?e>0?2:3:t>0?4:5,[l,c,h]=uo[a],d=i*l[0]+e*l[1]+t*l[2];return n[0]=Math.atan((i*c[0]+e*c[1]+t*c[2])/d)*4/Math.PI,n[1]=Math.atan((i*h[0]+e*h[1]+t*h[2])/d)*4/Math.PI,a}var fo=(i,e)=>i*Math.PI/2/2**e;var Jn=`
#include <common>
#include <logdepthbuf_pars_vertex>
`,Zn=`
#include <logdepthbuf_vertex>
`,zn=`
#include <common>
#include <logdepthbuf_pars_fragment>
`,Qn=`
#include <logdepthbuf_fragment>
`,Ma=`
uniform float uNear, uFar, uLogDepth;
float viewDepth(float d){
  if (uLogDepth > 0.) return d >= 1. ? 1e20 : exp2(d * 2. / uLogDepth) - 1.;
  return d <= 0. ? 1e20 : uNear * uFar / (uNear + d * (uFar - uNear));
}
`,Vm=`
uniform float uNear, uFar, uLogDepth; uniform vec3 uFwd;
void writeDepth(vec3 p){
  float z = max(dot(p, uFwd), uNear);
  gl_FragDepth = uLogDepth > 0. ? log2(z + 1.) * uLogDepth * .5 : uNear * (uFar - z) / (z * (uFar - uNear));
}
`,Zt=`
float hash12(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float hash13(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
vec3 hash33(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
float vnoise(vec3 p){
  vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(mix(hash13(i), hash13(i + vec3(1,0,0)), f.x), mix(hash13(i + vec3(0,1,0)), hash13(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(hash13(i + vec3(0,0,1)), hash13(i + vec3(1,0,1)), f.x), mix(hash13(i + vec3(0,1,1)), hash13(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float fbm(vec3 p){ float a = .5, s = 0.; for (int i = 0; i < 5; i++) { s += a * vnoise(p); p = p * 2.03 + 17.1; a *= .5; } return s; }
`,qi=`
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
`,Ah=`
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
`,Eh=`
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
`,Gm=`
out vec2 vUv;
void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }
`,pr="uniform vec3 uTint; uniform vec4 uHot; vec3 star(vec3 c){ return mix(c * uTint, dot(c, vec3(.3, .5, .2)) * uHot.rgb, uHot.a); }";var Vn="assets/",Rh=8192,Hm=i=>{Rh=i};async function mr(i,e,t=!1){let n=await fetch(e);if(!n.ok)throw new Error(`Could not load ${e}`);let s=await n.blob(),r=await createImageBitmap(s,{colorSpaceConversion:"none",premultiplyAlpha:"none"});if(r.width>Rh){let o=await createImageBitmap(r,{resizeWidth:Rh,resizeHeight:Math.round(r.height*Rh/r.width),resizeQuality:"high"});r.close(),r=o}i.image=r,i.format=t?Ps:Wt,i.needsUpdate=!0}function gr(i){let e=new hn(Object.assign(document.createElement("canvas"),{width:1,height:1}));return e.flipY=!1,e.wrapS=ns,e.wrapT=Dn,e.minFilter=li,e.magFilter=St,e.anisotropy=8,e.colorSpace=i?Yt:Yn,e.premultiplyAlpha=!1,e}function vr(i,e,t,n,s=!1){let r=new rs(i,e,t,Wt,Nn);return r.wrapS=r.wrapT=n?ns:Dn,r.minFilter=li,r.magFilter=St,r.generateMipmaps=!0,r.anisotropy=8,s&&(r.colorSpace=Yt),r.needsUpdate=!0,r}var Xi=(i,e,t,n=255,s=!1)=>vr(new Uint8Array([i,e,t,n]),1,1,!0,s);function $2(i,e,t){let n=new Float32Array(e*e).map(()=>t()),s=new Float32Array(i*i);for(let r=0;r<i;r++)for(let o=0;o<i;o++){let a=o/i*e,l=r/i*e,c=Math.floor(a),h=Math.floor(l),d=a-c,f=l-h;d=d*d*(3-2*d),f=f*f*(3-2*f);let u=(c+1)%e,v=(h+1)%e;s[r*i+o]=(n[h*e+c]*(1-d)+n[h*e+u]*d)*(1-f)+(n[v*e+c]*(1-d)+n[v*e+u]*d)*f}return s}function Wm(i=512){let e=Sa(77),t=new Float32Array(i*i),n=new Float32Array(i*i).fill(.5);for(let o=4,a=.3;o<=i/2;o*=2,a*=.62){let l=$2(i,o,e);for(let c=0;c<t.length;c++)t[c]+=(l[c]-.5)*a,n[c]+=(l[c]-.5)*a*.55}let s=(o,a,l,c,h)=>{for(let d=0;d<o;d++){let f=e()*i,u=e()*i,v=a+(l-a)*e()**4,x=h*(e()-.35),m=.75+e()*.5;for(let p=Math.floor(-v*1.6);p<=v*1.6;p++)for(let g=Math.floor(-v*1.6);g<=v*1.6;g++){let _=Math.hypot(g*m,p/m)/v;if(_>1.5)continue;let S=(Math.floor(u+p)+i)%i*i+(Math.floor(f+g)+i)%i;t[S]+=c(_,v),_<1&&(n[S]+=x*(1-_*_))}}};s(260,5,26,(o,a)=>(o<1?-(1-o*o)*.1:(1.5-o)*.05)*Math.min(1,a/14),.02),s(2600,1.2,7,(o,a)=>o<1?Math.sqrt(1-o*o)*.035*a:0,.3);let r=new Uint8Array(i*i*4);for(let o=0;o<i;o++)for(let a=0;a<i;a++){let l=o*i+a,c=t[o*i+(a+1)%i]-t[o*i+(a+i-1)%i],h=t[(o+1)%i*i+a]-t[(o+i-1)%i*i+a],d=7,f=1/Math.hypot(c*d,h*d,1);r[l*4]=127.5-127.5*c*d*f,r[l*4+1]=127.5-127.5*h*d*f,r[l*4+2]=Math.max(0,Math.min(255,n[l]*255)),r[l*4+3]=Math.max(0,Math.min(255,127.5+t[l]*200))}return vr(r,i,i,!0)}var vn=class{pos=[];nor=[];uv=[];tint=[];surf=[];idx=[];c=new Fe;v=new T;n3=new Oe;add(e,t,n=new Ce){let s=e.getAttribute("position"),r=e.getAttribute("normal"),o=e.getAttribute("uv"),a=this.pos.length/3;this.n3.getNormalMatrix(n),this.c.set(t.color);let l=n.determinant()<0;for(let d=0;d<s.count;d++)this.v.fromBufferAttribute(s,d).applyMatrix4(n),this.pos.push(this.v.x,this.v.y,this.v.z),this.v.fromBufferAttribute(r,d).applyMatrix3(this.n3).normalize(),this.nor.push(this.v.x,this.v.y,this.v.z),this.uv.push(o?o.getX(d):0,o?o.getY(d):0),this.tint.push(this.c.r,this.c.g,this.c.b),this.surf.push(t.rough??.6,t.metal??0,t.glow??0,t.lamp??0);let c=e.index,h=c?c.count:s.count;for(let d=0;d<h;d+=3){let f=a+(c?c.getX(d):d),u=a+(c?c.getX(d+1):d+1),v=a+(c?c.getX(d+2):d+2);l?this.idx.push(f,v,u):this.idx.push(f,u,v)}return this}build(){let e=new st,t=(n,s)=>new Ke(new Float32Array(n),s);return e.setAttribute("position",t(this.pos,3)),e.setAttribute("normal",t(this.nor,3)),e.setAttribute("uv",t(this.uv,2)),e.setAttribute("tint",t(this.tint,3)),e.setAttribute("surf",t(this.surf,4)),e.setIndex(this.idx),e}},Y2=`
${Jn}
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
  ${Zn}
}`,K2=`
precision highp float;
${zn}
in vec3 vW, vN, vTint, vP; in vec4 vSurf; in vec2 vUv;
out vec4 frag;
uniform sampler2D tPaint, tSurf;
uniform vec3 uSunDir, uSunLight, uSunRaw, uUp, uGround, uInside, uAround; // uAround: glow of the fluid when flying inside a world
uniform vec4 uCap;      // world below: cosine of its edge, light bounce, inside air, near-shadow on
uniform vec4 uGlow;
uniform vec3 uLampPos, uLampDir; uniform float uLampOn;
${qi}
${Eh}
float shipShadow(vec3 w, vec3 N, float sl){
  if (uCap.w < .5) return 1.;
  if (uShadowInfo.x > .5) return sunShadow(w, N, sl);
  vec3 p = (uShadowM[0] * vec4(w + N * uShadowSize.x * uShadowInfo.z * (1.2 + 2.2 * sl), 1.)).xyz, e = abs(p - .5);
  return max(e.x, e.y) > .485 ? 1. : shadowTap(tShadow0, p, 2e-5);
}
void main(){
  ${Qn}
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
}`;function qm(i,e){return{...i,...e,uSunDir:{value:new T(1,0,0)},uSunLight:{value:new Fe},uSunRaw:{value:new Fe},uUp:{value:new T(0,1,0)},uGround:{value:new Fe},uAround:{value:new Fe(0,0,0)},uCap:{value:new Te(1,0,0,0)},uLampPos:{value:new T},uLampDir:{value:new T(0,0,-1)},uLampOn:{value:0}}}function di(i,e={}){return new je({glslVersion:ut,vertexShader:Y2,fragmentShader:K2,side:e.both?Gt:Bi,defines:e.paint?{PAINT:"1"}:{},uniforms:{...i,tPaint:{value:e.paint?.map??Xi(255,255,255)},tSurf:{value:e.paint?.surf??Xi(128,128,0)},uGlow:{value:e.glow??new Te(1,0,0,0)},uInside:{value:e.inside??new Fe(0,0,0)}}})}var J2=new Ms({colorWrite:!1,side:Gt}),Fn=class{mesh;shadow;constructor(e,t){this.mesh=new Je(e,t),this.shadow=new Je(e,J2);for(let n of[this.mesh,this.shadow])n.frustumCulled=!1,n.matrixAutoUpdate=!1,n.matrixWorldAutoUpdate=!1,n.userData.keep=!0}place(e){this.mesh.matrixWorld.copy(e),this.shadow.matrixWorld.copy(e)}show(e,t=e){this.mesh.visible=e,this.shadow.visible=t}};function wa(i,e){let t=new Wo(1,e);t.deleteAttribute("uv"),t.deleteAttribute("normal"),t=Bm(t,.001);let n=t.getAttribute("position"),s=new T,r=Sa(i),o=Array.from({length:9},()=>({n:new T(r()-.5,r()-.5,r()-.5).normalize(),d:.55+r()*.35}));for(let a=0;a<n.count;a++){s.fromBufferAttribute(n,a);for(let l of o){let c=s.dot(l.n)-l.d;c>0&&s.addScaledVector(l.n,-c*.85)}s.multiplyScalar(1+.16*cf(s.x*2.1,s.y*2.1,s.z*2.1,i)+.06*cf(s.x*6,s.y*6,s.z*6,i)),n.setXYZ(a,s.x,s.y*.72,s.z)}return t.computeVertexNormals(),new vn().add(t,{color:16777215,rough:.95}).build()}var Ch=new T,Z2=new T,Xm=new Be,Q2=new Be,j2=new T,hf=new Ce,$m=new T(0,1,0),eS=new T(1,1,1),tS=new Ms({colorWrite:!1}),Ph=class{kinds=[wa(3,3),wa(11,3),wa(29,3),wa(47,2),wa(71,2)];patches=new Map;mats=new Map;frame=0;body=null;shared;scene;shade;constructor(e,t,n){this.shared=e,this.scene=t,this.shade=n}material(e){let t=this.mats.get(e.id);if(!t){t=di(this.shared);let n=[e.color>>16&255,e.color>>8&255,e.color&255].map(o=>Math.pow(o/255,2.2)),s=n[0]*.3+n[1]*.5+n[2]*.2,r=e.albedo*.95/Math.max(s,.02);t.fragmentShader=t.fragmentShader.replace("vec3 base = vTint;",`vec3 base = vec3(${n.map(o=>(o*r).toFixed(4)).join(", ")}) * (.75 + .5 * fract(vP.x * 13.1 + vP.y * 7.7) * .4);`),this.mats.set(e.id,t)}return t}make(e,t,n){let s=Sa(n.face*73856093^n.x*19349663^n.y*83492791^n.level),r=2**n.level,o=this.kinds.map(()=>[]),a=e.id==="mars"?.012:.007+.006*(e.craters??.5),l=Math.min(260,Math.round(a*n.size*n.size*(.4+1.2*s()))),c={h:0,normal:new T,size:0};for(let d=0;d<l;d++){let[f,u,v]=Th(n.face,(n.x+s())/r*2-1,(n.y+s())/r*2-1,[]),x=.09/Math.pow(s()+.004,.62)*(s()>.985?2.2:1),m=s()*6.28,p=Math.floor(s()*this.kinds.length);t.groundAt(Ch.set(f,u,v).multiplyScalar(e.radius),c)<0||(Z2.set(f,u,v),Ch.multiplyScalar(1+(c.h+x*.28)/e.radius).sub(n.center),Xm.setFromUnitVectors($m,c.normal).multiply(Q2.setFromAxisAngle($m,m)),o[p].push(new Ce().compose(Ch,Xm,j2.set(x*(.8+s()*.6),x*(.7+s()*.5),x))))}let h={meshes:[],shadows:[],center:n.center.clone(),seen:0};return o.forEach((d,f)=>{if(!d.length)return;let u=new Float32Array(d.length*16);d.forEach((x,m)=>x.toArray(u,m*16));let v=new ri(u,16);for(let[x,m]of[[this.material(e),h.meshes],[tS,h.shadows]]){let p=new Bo(this.kinds[f],x,d.length);p.instanceMatrix=v,p.frustumCulled=!1,p.matrixAutoUpdate=!1,p.matrixWorldAutoUpdate=!1,p.userData.keep=!0,m.push(p)}}),this.scene.children.push(...h.meshes),this.shade.children.push(...h.shadows),h}drop(e){let t=this.patches.get(e);for(let[n,s]of[[this.scene,t.meshes],[this.shade,t.shadows]]){n.children=n.children.filter(r=>!s.includes(r));for(let r of s)r.dispose()}this.patches.delete(e)}update(e,t,n,s,r){if(this.frame++,this.body!==e){for(let a of[...this.patches.keys()])this.drop(a);this.body=e}if(t&&t.ready&&r<900&&e.kind==="rock"&&e.id!=="earth"&&e.id!=="venus"&&e.id!=="titan"&&this.frame%6===0){let a=Math.max(3,Math.round(Math.log2(e.radius*Math.PI*.5/95))),l=0;for(let c of t.near(a,420)){let h=this.patches.get(c.key);if(h)h.seen=this.frame;else if(l++<2){let d=this.make(e,t,c);d.seen=this.frame,this.patches.set(c.key,d)}}}for(let[a,l]of this.patches){if(this.frame-l.seen>40){this.drop(a);continue}hf.compose(Ch.copy(l.center).applyQuaternion(s).add(n),s,eS);for(let c of l.meshes)c.matrixWorld.copy(hf);for(let c of l.shadows)c.matrixWorld.copy(hf)}}};var po={ceres:{w:2048,h:1024,q:4,min:-27933.3,max:17012.1},charon:{w:2048,h:1024,q:6,min:-14074.7,max:6870.2},earth:{w:4096,h:2048,q:5,min:-10348.2,max:6451.2},mars:{w:4096,h:2048,q:5,min:-8163.9,max:21155.3},mercury:{w:4096,h:2048,q:6,min:-5372.9,max:4469.6},moon:{w:4096,h:2048,q:4,min:-9069.3,max:10650.8},p_apollo17:{w:1024,h:1024,q:.1,min:-2924.1,max:-1349,body:"moon",rect:[30.566747,20.008622,30.953253,20.371378],size:11e3},p_copernicus:{w:1024,h:1024,q:1,min:-3692.8,max:826,body:"moon",rect:[-22.588618,7.146659,-17.571382,12.093341],size:15e4},p_gale:{w:1024,h:1024,q:.25,min:-4616.9,max:-474.9,body:"mars",rect:[137.146105,-4.903059,137.653895,-4.396941],size:3e4},p_gale_wide:{w:512,h:512,q:2,min:-4600.3,max:1333.1,body:"mars",rect:[135.567161,-7.224473,139.632839,-3.175527],size:24e4},p_hadley:{w:1024,h:1024,q:1,min:-3067.2,max:2908.7,body:"moon",rect:[1.42608,24.151327,5.83392,28.108673],size:12e4},p_jezero:{w:1024,h:1024,q:.5,min:-2715.8,max:-1494.6,body:"mars",rect:[77.092149,18.099459,77.767851,18.740541],size:38e3},p_jezero_wide:{w:512,h:512,q:2,min:-4155.7,max:686.1,body:"mars",rect:[75.366452,16.375527,79.633548,20.424473],size:24e4},p_olympus:{w:1024,h:1024,q:2,min:-2796.8,max:21199.9,body:"mars",rect:[-140.922232,11.901758,-126.677768,25.398242],size:8e5},p_taurus:{w:1024,h:1024,q:1,min:-3788.3,max:478.4,body:"moon",rect:[28.651784,18.211327,32.868216,22.168673],size:12e4},p_tranquility:{w:768,h:768,q:.5,min:-2506.4,max:-1076.3,body:"moon",rect:[21.988892,-.810005,24.957108,2.158005],size:9e4},p_tycho:{w:1024,h:1024,q:1,min:-3539.3,max:1828.7,body:"moon",rect:[-14.759067,-45.783341,-7.960933,-40.836659],size:15e4},p_valles:{w:1280,h:1280,q:2,min:-5499,max:6913.3,body:"mars",rect:[-78.697337,-17.091772,-63.302663,-1.908228],size:9e5},phobos:{w:512,h:256,q:1,min:-2940,max:2917},pluto:{w:2048,h:1024,q:6,min:-4040,max:6084.9},venus:{w:2048,h:1024,q:8,min:-2885.4,max:11366.9},vesta:{w:2048,h:1024,q:8,min:-50739,max:30267.5}};var nS=`
${Jn}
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
  ${Zn}
}`,iS=`
precision highp float;
${zn}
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
${qi}
${Ah}
#ifdef TILE
${Eh}
#endif
${Zt}

vec4 globe(sampler2D t, vec2 ll){
  vec2 a = dFdx(ll), b = dFdy(ll);
  a.x -= round(a.x); b.x -= round(b.x);
  return textureGrad(t, ll, a, b);
}

void main(){
  ${Qn}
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
}`;function uf(i,e){return{tMap:{value:i.map},tSlopes:{value:i.slopes},tSoil:{value:i.soil},uRot:{value:new Oe},uSun:{value:new T(1,0,0)},uSunE:{value:new T},uShine:{value:new T(0,1,0)},uShineE:{value:new T},uRadius:{value:1},uOwnAir:{value:0},uTime:{value:0},uSlopeRange:{value:new Ae(0,1)},uTint:{value:new T(1,1,1)},uVeil:{value:0},uBlock:{value:[0,0,0,0].map(()=>new Te)},uSunAng:{value:.00465},...e}}function Ta(i,e,t){return new je({glslVersion:ut,vertexShader:nS,fragmentShader:iS,uniforms:{...i,...e},defines:t})}var Ym=i=>new je({glslVersion:ut,vertexShader:"in vec3 morph; uniform float uSplit; void main(){ vec4 w = modelMatrix * vec4(position, 1.); w = modelMatrix * vec4(position + morph * smoothstep(.62, .95, length(w.xyz) / uSplit), 1.); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:"precision highp float; out vec4 frag; void main(){ frag = vec4(1.); }",uniforms:{uSplit:i},side:2,colorWrite:!1});var yn=zt+1,Km=zt*4,sS=(()=>{let i=new Float32Array((yn*yn+Km)*2);for(let e=0,t=0;e<yn;e++)for(let n=0;n<yn;n++)i[t++]=n/zt,i[t++]=e/zt;for(let e=0,t=yn*yn*2;e<4;e++)for(let n=0;n<zt;n++){let[s,r]=e===0?[n,0]:e===1?[zt,n]:e===2?[zt-n,zt]:[0,zt-n];i[t++]=s/zt,i[t++]=r/zt}return new Ke(i,2)})(),rS=(()=>{let i=[];for(let e=0;e<zt;e++)for(let t=0;t<zt;t++){let n=e*yn+t;i.push(n,n+1,n+yn+1,n,n+yn+1,n+yn)}for(let e=0;e<4;e++)for(let t=0;t<zt;t++){let n=l=>{let c=l%zt,h=l===zt?(e+1)%4:e;return h===0?c:h===1?c*yn+zt:h===2?zt*yn+zt-c:(zt-c)*yn},s=n(t),r=n(t+1),o=yn*yn+e*zt+t,a=yn*yn+(e*zt+t+1)%Km;i.push(s,o,r,r,o,a)}return new Ke(new Uint16Array(i),1)})(),oS=vr(new Uint8Array([128,128,128,255]),1,1,!1,!0),df=new Be,mo=new T,Ih=class{group=new Bt;shadowGroup=new Bt;maxLevel;body;index;pool;shared;defines;roots;frame=0;count=0;split=new Map;soilLevel;detail=2.6;gaze=null;gazeDir=new T;paintOn=!1;offline=!1;eye=new T;drawn=0;constructor(e,t,n,s,r){this.body=e,this.index=t,this.pool=n,this.shared=s,this.defines={TILE:"1",...r},this.maxLevel=Math.max(2,Math.ceil(Math.log2(fo(e.radius,0)/24))),this.soilLevel=Math.log2(fo(e.radius,0)/3.2),this.roots=uo.map((o,a)=>this.node(a,0,0,0,null));for(let o of[this.group,this.shadowGroup])o.matrixAutoUpdate=!1,o.matrixWorldAutoUpdate=!1}node(e,t,n,s,r){let o=[0,0,0],a=2**t;return Th(e,-1+2*(n+.5)/a,-1+2*(s+.5)/a,o),{face:e,level:t,x:n,y:s,size:fo(this.body.radius,t),kids:null,parent:r,job:0,data:null,mesh:null,shadow:null,center:new T(...o).multiplyScalar(this.body.radius),used:0,paint:"none",paintJob:0,photo:null,retryAt:0}}get ready(){return this.roots.every(e=>e.data)}update(e,t,n){this.frame++,df.copy(t).invert(),this.eye.copy(e).negate().applyQuaternion(df),this.group.children.length=0,this.shadowGroup.children.length=0,this.drawn=0;let s=this.eye.length(),o=this.body.radius+Math.min(...this.roots.map(a=>a.data?.min??0));this.horizon=Math.sqrt(Math.max(0,s*s-o*o)),this.low=o,this.gaze&&this.gazeDir.copy(this.gaze.dir).applyQuaternion(df);for(let[a,l]of this.split)l.value=this.splitAt(a);for(let a of this.roots)this.visit(a,e,t,n);this.frame%60===0&&this.prune()}horizon=0;low=0;distance(e){let t=this.eye.distanceTo(e.center);return Math.max(t-e.size*.62,e.data?Math.max(0,this.eye.length()-this.body.radius-e.data.max):0,.5)}request(e,t,n){if(e.data||n<e.retryAt)return;let s=t/e.size+e.level*.02;if(e.job){this.pool.setPriority(e.job,s);return}e.job=this.pool.request("tile",this.index,e.face,e.level,e.x,e.y,s,r=>{if(e.job=0,!r||r.type!=="tile"){e.retryAt=n+2;return}this.receive(e,r)})}receive(e,t){e.data=t,e.center.fromArray(t.center),t.partial&&(this.offline=!0);let n=new st;n.setAttribute("position",new Ke(t.positions,3)),n.setAttribute("morph",new Ke(t.morph,3)),n.setAttribute("uv",sS),n.setIndex(rS);let s=new rs(t.shade,Ci,Ci,Wt,dn);s.minFilter=s.magFilter=St,s.wrapS=s.wrapT=Dn,s.needsUpdate=!0;let r=this.splitUniform(e.level),o=[0,3,6,9].map(v=>{let x=Math.round(this.soilLevel)-v-e.level;if(x>=0)return new T(2**x,0,0);let m=2**-x;return new T(1/m,e.x%m/m,e.y%m/m)}),[,a,l]=uo[e.face],c=e.center.clone().normalize(),h=new T(...a).addScaledVector(c,-c.dot(mo.set(a[0],a[1],a[2]))).normalize(),d=new T(...l).addScaledVector(c,-c.dot(mo.set(l[0],l[1],l[2]))).normalize(),f=fo(this.body.radius,Math.round(this.soilLevel)),u=Ta(this.shared,{uTile:{value:e.center},uSplit:r,tShade:{value:s},tPaint:{value:oS},uPaint:{value:0},uPaintAt:{value:new T(0,0,1)},uOwnShade:{value:e.level>=4||!this.body.height?1:0},uSoil:{value:o},uSoilSize:{value:[f,f*8,f*64,f*512]},uTu:{value:h},uTv:{value:d}},this.defines);e.mesh=new Je(n,u),e.shadow=new Je(n,Ym(r));for(let v of[e.mesh,e.shadow])v.matrixAutoUpdate=!1,v.matrixWorldAutoUpdate=!1,v.frustumCulled=!1;this.count++}splitUniform(e){let t=this.split.get(e);return t||this.split.set(e,t={value:1}),t.value=this.splitAt(e),t}splitAt(e){return e===0?1e30:this.detail*fo(this.body.radius,e-1)*1.05}want(e){if(!this.gaze)return this.detail;let t=mo.copy(e.center).sub(this.eye).length();return t<e.size||Math.acos(Math.max(-1,Math.min(1,mo.dot(this.gazeDir)/t)))<this.gaze.spread+e.size*.75/t?this.detail:this.gaze.base}visit(e,t,n,s){e.used=this.frame;let r=this.distance(e);if(!e.data){this.request(e,r,s);return}let o=this.body.radius+e.data.max,a=Math.sqrt(Math.max(0,o*o-this.low*this.low));if(!(e.level>0&&r>this.horizon+a+e.size*.2)){if(e.level<this.maxLevel&&r<e.size*this.want(e)){e.kids??=[0,1,2,3].map(c=>this.node(e.face,e.level+1,e.x*2+(c&1),e.y*2+(c>>1),e));let l=!0;for(let c of e.kids)c.data||(this.request(c,this.distance(c),s),c.used=this.frame,l=!1);if(l){for(let c of e.kids)this.visit(c,t,n,s);return}}this.draw(e,t,n,s,r)}}draw(e,t,n,s,r){let o=e.mesh,a=mo.copy(e.center).applyQuaternion(n).add(t);o.matrixWorld.makeRotationFromQuaternion(n).setPosition(a),this.group.children.push(o),this.drawn++,r<14e3&&(e.shadow.matrixWorld.copy(o.matrixWorld),this.shadowGroup.children.push(e.shadow)),this.paintOn&&e.level>=5&&this.painting(e,s,r)}askPaint(e,t,n){if(e.paintJob){this.pool.setPriority(e.paintJob,n);return}e.paint!=="none"||t<=e.retryAt||!e.mesh||(e.paint="asked",e.paintJob=this.pool.request("paint",this.index,e.face,e.level,e.x,e.y,n,s=>{e.paintJob=0;let r=s;if(e.mesh){if(!r?.data){e.paint=r?.offline||!r?"none":"missing",e.retryAt=t+15;return}e.photo=vr(r.data,r.size,r.size,!1,!0),e.paint="ready"}}))}painting(e,t,n){let s=e.mesh.material.uniforms,r=e,o=0;for(;r&&r.paint!=="ready";)r=r.parent,o++;if(r!==e){let l=e;for(let c=0;c<3&&l.parent&&l.level>5;c++)l=l.parent;(!r||o>3)&&(l.used=this.frame,this.askPaint(l,t,n/e.size)),this.askPaint(e,t,n/e.size+(r?1.5:3))}if(!r)return;let a=2**o;s.tPaint.value=r.photo,s.uPaintAt.value.set(e.x%a/a,e.y%a/a,1/a),s.uPaint.value<1&&(s.uPaint.value=Math.min(1,s.uPaint.value+.06))}free(e){if(e.job&&this.pool.cancel(e.job),e.paintJob&&this.pool.cancel(e.paintJob),e.job=e.paintJob=0,!e.mesh)return;e.mesh.material.uniforms.tShade.value.dispose(),e.photo?.dispose(),e.photo=null,e.mesh.geometry.dispose(),e.mesh=e.shadow=null,e.data=null,e.paint="none",this.count--}prune(){let e=this.count>900?60:420,t=n=>{n.kids&&(n.kids.forEach(t),n.kids.every(s=>!s.kids&&this.frame-s.used>e)&&(n.kids.forEach(s=>this.free(s)),n.kids=null))};this.roots.forEach(t)}dispose(){let e=t=>{t.kids?.forEach(e),this.free(t)};this.roots.forEach(e),this.group.children.length=this.shadowGroup.children.length=0}st=[0,0];groundAt(e,t){let n=zm(e.x,e.y,e.z,this.st),s=(this.st[0]+1)/2,r=(this.st[1]+1)/2,o=this.roots[n];if(!o.data)return-1;for(;o.kids;){let h=2**(o.level+1),d=Math.min(h-1,Math.floor(s*h)),f=Math.min(h-1,Math.floor(r*h)),u=o.kids[(d&1)+(f&1)*2];if(!u.data)break;o=u}let a=2**o.level,l=o.data.heights,c=(h,d)=>{let f=Math.max(0,Math.min(Ci-1.0001,(s*a-o.x)*(Ci-1)+h)),u=Math.max(0,Math.min(Ci-1.0001,(r*a-o.y)*(Ci-1)+d)),v=Math.floor(f),x=Math.floor(u),m=f-v,p=u-x,g=x*Ci+v;return(l[g]*(1-m)+l[g+1]*m)*(1-p)+(l[g+Ci]*(1-m)+l[g+Ci+1]*m)*p};if(t.h=c(0,0),t.size=o.size,t.normal){let h=o.size/(Ci-1),d=Math.max(1,3/h),[,f,u]=uo[n],v=mo.copy(e).normalize(),x=(c(d,0)-c(-d,0))/(2*d*h),m=(c(0,d)-c(0,-d))/(2*d*h),p=t.normal.copy(v),g=new T(...f).addScaledVector(v,-v.dot(new T(...f))).normalize(),_=new T(...u).addScaledVector(v,-v.dot(new T(...u))).normalize();p.addScaledVector(g,-x).addScaledVector(_,-m).normalize()}return o.level}*near(e,t){let n=[...this.roots];for(;n.length;){let s=n.pop();if(!(!s.data||this.eye.distanceTo(s.center)-s.size*.75>t)){if(s.level===e){yield{key:`${s.face}/${s.level}/${s.x}/${s.y}`,center:s.center,size:s.size,face:s.face,level:s.level,x:s.x,y:s.y};continue}s.kids&&n.push(...s.kids)}}}};var Jm=new st;Jm.setAttribute("position",new Ke(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));var aS=new Rs,jn=class{material;mesh;constructor(e,t,n={}){this.material=new je({glslVersion:ut,vertexShader:Gm,fragmentShader:`precision highp float;
in vec2 vUv;
out vec4 frag;
`+e,uniforms:t,defines:n,depthTest:!1,depthWrite:!1,blending:ls}),this.mesh=new Je(Jm,this.material),this.mesh.frustumCulled=!1}get u(){return this.material.uniforms}render(e,t){e.setRenderTarget(t),e.render(this.mesh,aS)}};var ff=(i,e,t=dn)=>new Kt(i,e,{type:t,format:Wt,minFilter:St,magFilter:St,depthBuffer:!1,generateMipmaps:!1}),Lh=class{transmit=ff(256,64);multi=ff(32,32);sky=ff(64,1);body=null;uniforms={uAir:{value:new Te(0,6371,6471,1)},uAirCenter:{value:new T},uRay:{value:new T},uMie:{value:new T},uMieAbs:{value:new T},uMieG:{value:new T},uOzone:{value:new T},uAirH:{value:new Ae(8,1.2)},uSunSize:{value:.00465},tTransmit:{value:this.transmit.texture},tMulti:{value:this.multi.texture},tSkyLight:{value:this.sky.texture}};passT=new jn(qi+`
    void main(){
      vec2 uv = (vUv * vec2(256., 64.) - .5) / vec2(255., 63.);
      float b = uAir.y, t = uAir.z, H = sqrt((t - b) * (t + b)), rho = H * uv.y, r = sqrt(rho * rho + b * b);
      float lo = t - r, hi = rho + H, d = lo + uv.x * (hi - lo);
      float mu = d <= 0. ? 1. : clamp((H * H - rho * rho - d * d) / (2. * r * d), -1., 1.);
      vec3 od = vec3(0.), a, m; const int N = 48;
      for (int i = 0; i < N; i++) { float s = d * (float(i) + .5) / float(N); od += airExtinct(max(0., sqrt(r * r + s * s + 2. * r * mu * s) - b), a, m); }
      frag = vec4(exp(-od * d / float(N)), 1.);
    }`,this.uniforms);passM=new jn(qi+`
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
    }`,{...this.uniforms,uAlbedo:{value:.3}});passS=new jn(qi+`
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
    }`,this.uniforms);use(e,t){let n=this.uniforms;if(n.uAir.value.x=t?1:0,!t||t===this.body)return;this.body=t;let s=t.air,r=t.radius/1e3,o=1e3;n.uAir.value.set(1,r,r+s.top/1e3,1),n.uRay.value.fromArray(s.rayleigh).multiplyScalar(o),n.uMie.value.fromArray(s.mie).multiplyScalar(o),n.uMieAbs.value.fromArray(s.mieAbsorb).multiplyScalar(o),n.uMieG.value.fromArray(s.mieG),n.uOzone.value.fromArray(s.ozone??[0,0,0]).multiplyScalar(o),n.uAirH.value.set(s.rayleighH/1e3,s.mieH/1e3),this.passM.u.uAlbedo.value=s.albedo,this.passT.render(e,this.transmit),this.passM.render(e,this.multi),this.passS.render(e,this.sky),e.setRenderTarget(null)}sunlight(e,t,n,s,r){let o=e.air,a=e.radius,l=a+o.top,c=a+Math.max(0,t),h=-Math.sqrt(Math.max(0,(c-a)*(c+a)))/c,d=Math.min(1,Math.max(0,(n-h+s)/(2*s)));if(d===0)return r.setRGB(0,0,0);if(c>l){let x=c*n,m=x*x-(c-l)*(c+l);if(n>0||m<0)return r.setRGB(1,1,1);n=(c*n+(-x-Math.sqrt(m)))/l,c=l-1}let f=-c*n+Math.sqrt(Math.max(0,c*c*(n*n-1)+l*l)),u=24,v=[0,0,0];for(let x=0;x<u;x++){let m=f*(x+.5)/u,p=Math.max(0,Math.sqrt(c*c+m*m+2*c*n*m)-a),g=Math.exp(-p/o.rayleighH),_=Math.exp(-p/o.mieH),S=o.ozone?Math.max(0,1-Math.abs(p-25e3)/15e3):0;for(let w=0;w<3;w++)v[w]+=o.rayleigh[w]*g+(o.mie[w]+o.mieAbsorb[w])*_+(o.ozone?o.ozone[w]*S:0)}return r.setRGB(d*Math.exp(-v[0]*f/u),d*Math.exp(-v[1]*f/u),d*Math.exp(-v[2]*f/u))}};var pf=7,Nh=class{mesh;u={uShell:{value:Array.from({length:pf},()=>new Te)},uUp:{value:new T},uCold:{value:new T},uWarm:{value:new T},uHot:{value:new T},uLook:{value:new Te},uSky:{value:new Te},uT:{value:0},uFlash:{value:new Te}};light=new T;last=new T;constructor(){this.mesh=new Je(new Ut(1,32,16),new je({glslVersion:ut,uniforms:this.u,side:Jt,depthTest:!1,depthWrite:!1,defines:{SHELLS:pf},vertexShader:"out vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * viewMatrix * vec4(position * 100., 1.); }",fragmentShader:`precision highp float; in vec3 vD; out vec4 frag; ${Zt}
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
          frag = vec4(c, 1.); }`})),this.mesh.frustumCulled=!1,this.mesh.matrixAutoUpdate=this.mesh.matrixWorldAutoUpdate=!1,this.mesh.renderOrder=-100}update(e,t,n,s,r,o,a,l){let c=this.u,h=Math.min(1e12,t.distanceTo(this.last)/Math.max(l,.001));this.last.copy(t);let d=140;c.uShell.value.forEach((g,_)=>{let S=1-En(.8,3.5,h*.05/d),w=b=>{let y=b/d;return y-512*Math.floor(y/512)};g.set(w(t.x),w(t.y),w(t.z),(_===pf-1?1:S)*(.6+_*.12)),Dh.set(g.x-256,g.y-256,g.z-256).applyQuaternion(s),g.x=Dh.x,g.y=Dh.y,g.z=Dh.z,d*=_===0?9:13}),c.uUp.value.copy(t).normalize().applyQuaternion(s),c.uT.value=a%5e3;let f=c.uLook.value,u=c.uCold.value,v=c.uWarm.value,x=c.uHot.value,m=c.uSky.value,p=g=>{let _=0;for(;_<g.length-2&&g[_+1][0]>n;)_++;let S=g[_],w=g[_+1],b=1-En(w[0],S[0],n),y=(M,P)=>M.fromArray(S[P]).lerp(lS.fromArray(w[P]),b);y(u,1),y(v,2),y(x,3),f.fromArray(S[4]).lerp(cS.fromArray(w[4]),b)};if(m.set(0,0,0,0),c.uFlash.value.w=0,e.kind==="star")p([[1,[.42,.07,.008],[1.15,.36,.05],[2.1,1.15,.4],[2.6,.45,.16,.12]],[.74,[.85,.24,.03],[1.5,.66,.16],[2.3,1.5,.7],[2.2,.35,.12,.15]],[.6,[1.25,.6,.18],[1.8,1.15,.5],[2.3,1.8,1.1],[1.5,-.2,.1,.25]],[.28,[1.5,1.05,.55],[1.95,1.6,1.1],[2.3,2.1,1.8],[1.4,0,.08,.35]],[.1,[.3,.46,1.05],[.75,1.05,1.7],[1.7,1.95,2.3],[2.1,0,.05,.8]],[0,[.22,.36,1.15],[.6,.95,1.8],[1.8,2.05,2.5],[2.4,0,0,1.1]]]);else{let g={jupiter:[[.3,.09,.02],[1,.42,.12],[1.5,1,.55]],saturn:[[.28,.13,.03],[.95,.56,.2],[1.45,1.15,.7]],uranus:[[.02,.16,.2],[.14,.62,.66],[.75,1.3,1.25]],neptune:[[.015,.06,.24],[.1,.32,.85],[.6,1,1.5]]},[_,S,w]=g[e.id]??g.jupiter,b=(N,B)=>N.map(G=>G*B);p([[1,b(_,.02),b(_,.05),b(_,.09),[2.2,.35,.05,0]],[.985,b(_,.1),b(_,.25),b(S,.22),[2.6,.4,.22,0]],[.9,b(_,.6),b(S,.45),b(S,1),[2.6,.3,.22,.08]],[.7,_,S,w,[2.3,.1,.16,.25]],[.25,S,w,b(w,1.35),[1.9,0,.1,.5]],[0,b(w,.8),b(w,1.1),b(w,1.6),[2.2,0,0,.9]]]);let y=(1-n)*e.radius,M=Math.exp(-y/26e4),P=hS(e.color);m.set(P.x*r.x,P.y*r.y,P.z*r.z,M);let C=Math.floor(o/3.7),L=N=>{let B=Math.sin((C+N)*91.7)*43758.5453;return B-Math.floor(B)},k=o/3.7-C;L(0)>.45&&n>.93&&c.uFlash.value.set(L(1)-.5,L(2)-.8,L(3)-.5,0).normalize().setW(1.6*En(0,.06,k)*Math.exp(-k*9)*En(.93,.97,n)*(1-M))}this.light.copy(v).lerp(x,.25),this.light.x+=m.x*m.w*.5,this.light.y+=m.y*m.w*.5,this.light.z+=m.z*m.w*.5}},Dh=new T,lS=new T,cS=new Te,hS=i=>new T(((i>>16)/255)**2.2,((i>>8&255)/255)**2.2,((i&255)/255)**2.2);var uS=new Ut(1,192,96),go=745e5,kh=14022e4,Fh=class{mesh;u;body;constructor(e,t,n){this.body=e,this.u={tMap:{value:t},tRing:{value:n},uRot:{value:new Oe},uSun:{value:new T},uSunE:{value:new T},uTime:{value:0},uBlock:{value:[0,0,0,0].map(()=>new Te)},uSunAng:{value:.001},uCenter:{value:new T},uClose:{value:0}};let s={};t&&(s.MAP="1"),n&&(s.RING="1"),e.id==="neptune"&&(s.NEPTUNE="1"),this.mesh=new Je(uS,new je({glslVersion:ut,uniforms:this.u,defines:s,vertexShader:`${Jn} out vec3 vP, vW; void main(){ vP = position; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; ${Zn} }`,fragmentShader:`precision highp float; ${zn}
        in vec3 vP, vW; out vec4 frag; uniform sampler2D tMap, tRing; uniform mat3 uRot; uniform vec3 uSun, uSunE, uCenter; uniform float uTime, uClose; ${Zt} ${Ah}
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
        void main(){ ${Qn}
          vec3 p = normalize(vP); vec3 N = normalize(uRot * normalize(vP / vec3(1., ${((e.squash??1)**2).toFixed(5)}, 1.))), V = normalize(-vW);
          float nl = dot(N, uSun), nv = max(dot(N, V), 0.);
          float lit = max(nl, 0.) * smoothstep(-.02, .1, nl) + .0;
          float s = sunSeen(vW * .001, uSun);
          #ifdef RING
            // the rings throw thin curved shadows on the clouds
            vec3 pole = uRot * vec3(0., 1., 0.), rel = vW - uCenter; float dn = dot(uSun, pole), t = -dot(rel, pole) / dn;
            if (t > 0.) { float r = length(rel + uSun * t); if (r > ${go.toFixed(1)} && r < ${kh.toFixed(1)}) s *= 1. - .92 * texture(tRing, vec2((r - ${go.toFixed(1)}) / ${(kh-go).toFixed(1)}, .5)).a; }
          #endif
          vec3 c = tops(p) / PI_ * uSunE * lit * s * pow(max(nv, .02), .3) * .92;
          #ifdef RING
            c += tops(p) / PI_ * uSunE * .012 * (1. - smoothstep(-.1, .3, nl)); // ringshine on the night side
          #endif
          frag = vec4(c, 1.); }`})),this.mesh.frustumCulled=!1,this.mesh.matrixAutoUpdate=!1,this.mesh.matrixWorldAutoUpdate=!1}update(e,t,n){let s=this.body.radius;this.mesh.matrixWorld.compose(e,t,new T(s,s*(this.body.squash??1),s)),this.u.uRot.value.setFromMatrix4(Zm.makeRotationFromQuaternion(t)),this.u.uCenter.value.copy(e),this.u.uTime.value=n%1e8,this.u.uClose.value=Math.max(0,Math.min(1,1.6-(e.length()-s)/(s*.6)))}},Zm=new Ce,Uh=class{mesh;u;constructor(e,t){this.u={tRing:{value:e},uSun:{value:new T},uSunE:{value:new T},uCenter:{value:new T},uPole:{value:new T}},this.mesh=new Je(new qo(go,kh,256,8),new je({glslVersion:ut,uniforms:this.u,side:Gt,transparent:!0,depthWrite:!1,blending:zi,vertexShader:`${Jn} out vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; ${Zn} }`,fragmentShader:`precision highp float; ${zn} in vec3 vW; out vec4 frag; uniform sampler2D tRing; uniform vec3 uSun, uSunE, uCenter, uPole; ${Zt}
        void main(){ ${Qn}
          vec3 rel = vW - uCenter; float r = length(rel), x = (r - ${go.toFixed(1)}) / ${(kh-go).toFixed(1)}; if (x < 0. || x > 1.) discard;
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
          frag = vec4(col / max(alpha, .02), alpha); }`})),this.mesh.frustumCulled=!1,this.mesh.matrixAutoUpdate=!1,this.mesh.matrixWorldAutoUpdate=!1,this.mesh.renderOrder=10}update(e,t){this.mesh.matrixWorld.makeRotationFromQuaternion(t).multiply(Zm.makeRotationX(-Math.PI/2)).setPosition(e),this.u.uCenter.value.copy(e),this.u.uPole.value.set(0,1,0).applyQuaternion(t)}};var Aa=(i,e,t={})=>new Kt(i,e,{type:dn,format:Wt,minFilter:St,magFilter:St,depthBuffer:!1,generateMipmaps:!1,...t}),dS=`
uniform sampler2D tColor, tDepth, tClouds, tPuff;
uniform vec3 uRight, uUp, uFwd, uSun, uSunE;
uniform vec4 uPole;     // planet's north, and how much it is squashed
uniform mat3 uToBody;
uniform float uSeed, uCloudH, uCloudTurn, uOvercast, uTimeS;
uniform vec4 uFog;       // colour and strength of the cloud the camera is inside
${Ma}
${qi}
${Zt}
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
}`,fS=`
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
}`,Oh=class{scene;lit;mips=[];ups=[];meter=Aa(64,64,{generateMipmaps:!0,minFilter:li});expose=[0,1].map(()=>new Kt(1,1,{type:un,format:Wt,minFilter:Dt,magFilter:Dt,depthBuffer:!1}));flip=0;air;down;up;lum;adapt;final;w=0;h=0;samples=-1;view;constructor(e,t,n){this.view={uRight:{value:new T},uUp:{value:new T},uFwd:{value:new T},uNear:{value:.1},uFar:{value:1e13},uLogDepth:{value:0},tDepth:{value:null}},this.air=new jn(dS,{...e,...this.view,tColor:{value:null},tClouds:{value:t},uSun:{value:new T},uSunE:{value:new T},uPole:{value:new Te(0,1,0,0)},uToBody:{value:new Oe},uSeed:{value:0},uCloudH:{value:5.5},uCloudTurn:{value:0},uOvercast:{value:1},uTimeS:{value:0},uFog:{value:new Te}},{STEPS:n}),this.down=new jn(`uniform sampler2D tSrc; uniform vec2 uPx; uniform float uFirst;
      vec3 s(vec2 o){ vec3 c = texture(tSrc, vUv + o * uPx).rgb; return uFirst > .5 ? min(c, vec3(180.)) : c; }
      void main(){ vec3 a = s(vec2(0.)), b = s(vec2(-1,-1)) + s(vec2(1,-1)) + s(vec2(-1,1)) + s(vec2(1,1)), c = s(vec2(-2,0)) + s(vec2(2,0)) + s(vec2(0,-2)) + s(vec2(0,2)), d = s(vec2(-2,-2)) + s(vec2(2,-2)) + s(vec2(-2,2)) + s(vec2(2,2)); frag = vec4(a * .125 + b * .125 + c * .0625 + d * .03125, 1.); }`,{tSrc:{value:null},uPx:{value:new Ae},uFirst:{value:0}}),this.up=new jn(`uniform sampler2D tSrc, tBase; uniform vec2 uPx; uniform float uK;
      vec3 s(vec2 o){ return texture(tSrc, vUv + o * uPx).rgb; }
      void main(){ vec3 c = s(vec2(0.)) * 4. + (s(vec2(-1,0)) + s(vec2(1,0)) + s(vec2(0,-1)) + s(vec2(0,1))) * 2. + s(vec2(-1,-1)) + s(vec2(1,-1)) + s(vec2(-1,1)) + s(vec2(1,1)); frag = vec4(mix(texture(tBase, vUv).rgb, c / 16., uK), 1.); }`,{tSrc:{value:null},tBase:{value:null},uPx:{value:new Ae},uK:{value:.62}}),this.lum=new jn("uniform sampler2D tSrc; void main(){ vec2 q = vUv - .5; vec3 c = min(texture(tSrc, vUv).rgb, vec3(3.)); float l = dot(c, vec3(.2126, .7152, .0722)), w = exp(-dot(q, q) * 3.5); frag = vec4(l * l * w, w, 0., 1.); }",{tSrc:{value:null}}),this.adapt=new jn(`uniform sampler2D tSrc, tOld, tDepth; uniform vec4 uSunAt; uniform vec3 uK; uniform vec2 uLim; uniform float uSunFar; ${Ma}
      void main(){ vec2 m = textureLod(tSrc, vec2(.5), 6.).rg; float l = sqrt(m.x / max(m.y, 1e-4)); float want = clamp(uK.x / (l + 1e-4), uLim.x, uLim.y); vec2 old = texture(tOld, vec2(.5)).rg;
        float rate = want < old.r ? uK.z * 2.2 : uK.z; float e = old.r <= 0. || uK.y > .5 ? want : exp(mix(log(old.r), log(want), 1. - exp(-rate)));
        float s = 0.; if (uSunAt.w > 0.) for (int i = 0; i < 24; i++) { float a = float(i) * 2.399963, r = sqrt((float(i) + .5) / 24.) * .92; vec2 p = uSunAt.xy + vec2(cos(a), sin(a)) * r * uSunAt.zw; if (p.x < 0. || p.x > 1. || p.y < 0. || p.y > 1.) { p = clamp(p, .001, .999); } s += viewDepth(texture(tDepth, p).r) > uSunFar ? 1. : 0.; }
        s /= 24.; frag = vec4(e, uK.y > .5 ? s : mix(old.g, s, .5), l, 1.); }`,{tSrc:{value:null},tOld:{value:null},...this.view,uSunAt:{value:new Te},uK:{value:new T(.2,1,.05)},uLim:{value:new Ae(.4,5)},uSunFar:{value:1}}),this.final=new jn(fS,{tColor:{value:null},tBloom:{value:null},tExpose:{value:null},uFlare:{value:new Te},uFlareC:{value:new T(1,1,1)},uFx:{value:new T(1,.06,0)},uHeat:{value:new Te(1,.35,.1,0)},uDim:{value:1},uBlur:{value:0}})}resize(e,t,n,s){if(t===this.w&&n===this.h&&s===this.samples)return;this.w=t,this.h=n,this.samples=s,this.scene?.dispose(),this.scene?.depthTexture?.dispose(),this.lit?.dispose();for(let o of[...this.mips,...this.ups])o.dispose();let r=new qn(t,n,un);this.scene=Aa(t,n,{depthBuffer:!0,depthTexture:r,samples:s}),this.lit=Aa(t,n),this.mips=[],this.ups=[];for(let o=0,a=t>>1,l=n>>1;o<7&&Math.min(a,l)>=6;o++,a>>=1,l>>=1)this.mips.push(Aa(a,l)),this.ups.push(Aa(a,l));this.view.tDepth.value=r}finish(e,t,n,s){this.air.u.tColor.value=this.scene.texture,this.air.u.uSeed.value=Math.random(),this.air.render(e,this.lit),s();let r=this.lit.texture;this.mips.forEach((l,c)=>{this.down.u.tSrc.value=r,this.down.u.uFirst.value=c===0?1:0,this.down.u.uPx.value.set(1/(l.width*2),1/(l.height*2)),this.down.render(e,l),r=l.texture});for(let l=this.mips.length-2;l>=0;l--)this.up.u.tSrc.value=r,this.up.u.tBase.value=this.mips[l].texture,this.up.u.uPx.value.set(1/this.mips[l+1].width,1/this.mips[l+1].height),this.up.render(e,this.ups[l]),r=this.ups[l].texture;this.lum.u.tSrc.value=this.mips[Math.min(1,this.mips.length-1)].texture,this.lum.render(e,this.meter);let o=this.expose[this.flip],a=this.expose[this.flip^=1];this.adapt.u.tSrc.value=this.meter.texture,this.adapt.u.tOld.value=o.texture,this.adapt.u.uK.value.set(.18,n?1:0,t*1.6),this.adapt.render(e,a),this.final.u.tColor.value=this.lit.texture,this.final.u.tBloom.value=r,this.final.u.tExpose.value=a.texture,this.final.render(e,null)}get exposure(){return this.adapt.u}};var Bh=class{scene=new is;sizes=[70,900,16e3];cams=this.sizes.map(()=>new Rs);targets;size;frame=0;uniforms;enabled=!0;constructor(e,t){this.size=t,this.scene.matrixWorldAutoUpdate=!1;let n=e.capabilities.reversedDepthBuffer;this.targets=this.sizes.map(()=>{let s=new qn(t,t,$n);return s.compareFunction=n?ra:sa,s.minFilter=s.magFilter=St,new Kt(t,t,{depthTexture:s,generateMipmaps:!1})});for(let s of this.targets)e.setRenderTarget(s),e.clear(!0,!0,!1);e.setRenderTarget(null),this.uniforms={tShadow0:{value:this.targets[0].depthTexture},tShadow1:{value:this.targets[1].depthTexture},tShadow2:{value:this.targets[2].depthTexture},uShadowM:{value:this.sizes.map(()=>new Ce)},uShadowInfo:{value:new Te(0,n?1:0,1/t,0)},uShadowSize:{value:new T(...this.sizes)}}}q=new Be;m=new Ce;a=new T;x=new T;y=new T;render(e,t,n,s,r,o,a=!1){let l=this.uniforms;if(l.uShadowInfo.value.x=t&&this.enabled&&!a?1:0,!t||!this.enabled)return;this.frame++;let c=Math.abs(n.y)>.9?this.x.set(1,0,0):this.x.set(0,1,0);this.m.lookAt(n,this.a.set(0,0,0),c),this.q.setFromRotationMatrix(this.m),this.x.set(1,0,0).applyQuaternion(this.q),this.y.set(0,1,0).applyQuaternion(this.q),this.a.copy(s).applyQuaternion(r);let h=l.uShadowInfo.value.y>.5;for(let d=0;d<(a?1:3);d++){if(d===2&&this.frame%4!==1&&this.frame>8){this.shift(d);continue}let f=this.sizes[d],u=f/2,v=this.cams[d],x=f/this.size,m=d===0?o:null,p=m?m.dot(this.x):0,g=m?m.dot(this.y):0,_=this.a.dot(this.x)+p,S=this.a.dot(this.y)+g,w=p-(_-Math.round(_/x)*x),b=g-(S-Math.round(S/x)*x),y=Math.max(f*1.5,9e3);v.left=-u,v.right=u,v.top=u,v.bottom=-u,v.near=0,v.far=y*2,v.position.copy(this.x).multiplyScalar(w).addScaledVector(this.y,b).addScaledVector(n,y),v.quaternion.copy(this.q),v.updateMatrixWorld(!0),v.updateProjectionMatrix(),e.setRenderTarget(this.targets[d]),e.clear(!0,!0,!1),e.render(this.scene,v);let M=l.uShadowM.value[d];M.set(.5,0,0,.5,0,.5,0,.5,0,0,h?1:.5,h?0:.5,0,0,0,1).multiply(v.projectionMatrix).multiply(v.matrixWorldInverse),this.last[d].copy(this.a),this.base[d].copy(M)}e.setRenderTarget(null)}last=this.sizes.map(()=>new T);base=this.sizes.map(()=>new Ce);shift(e){let t=this.a.clone().sub(this.last[e]);this.uniforms.uShadowM.value[e].copy(this.base[e]).multiply(this.m.makeTranslation(t.x,t.y,t.z))}};var pS=`
uniform vec4 uBox; uniform vec2 uA, uB, uC; out vec2 vQ; // vQ: place on the nebula, 1 is its edge
void main(){ vec2 k = position.xy * .5 + .5; vQ = uA + uB * k.x + uC * k.y; gl_Position = vec4(mix(uBox.xy, uBox.zw, k), .5, 1.); }`,mS=`precision highp float; precision highp sampler3D;
in vec2 vQ; out vec4 frag;
uniform sampler3D tNoise; uniform int uShape, uSteps; uniform float uSeed, uOct, uGain, uStretch, uHollow, uDust; uniform vec2 uTurn; uniform vec3 uMix; // red, teal, blue
const vec3 RED = vec3(1., .1, .085), TEAL = vec3(.1, .74, .66), BLUE = vec3(.2, .4, 1.);
float n(vec3 p){ vec3 i = floor(p), f = p - i; f = f * f * (3. - 2. * f); return texture(tNoise, (i + f + .5) / 64.).r; }
float cloudy(vec3 p, float oct){ float a = .5, s = 0.; for (int i = 0; i < 12; i++) { float w = min(oct - float(i), 1.); if (w <= 0.) break; s += a * w * (n(p) - .5); p = p.yzx * 2.03 + 7.1; a *= .54; } return s; }
float capsule(vec2 p, vec2 a, vec2 b, float ra, float rb){ vec2 d = b - a; float t = clamp(dot(p - a, d) / dot(d, d), 0., 1.); return length(p - a - d * t) - mix(ra, rb, t); }
float bump(float x, float w){ x /= w; return exp(-x * x); }

// light in rgb, dust in a
vec4 cloud(vec3 q){
  float R = length(q); if (R > 1.3) return vec4(0.);
  vec3 s = vec3(uSeed, uSeed * 1.7, uSeed * .6), w = vec3(n(q * 1.6 + s), n(q * 1.6 + s + 9.2), n(q * 1.6 + s + 23.7)) - .5, g = q * 1.7 + s + w * 1.5;
  float low = cloudy(g, 3.), env = 1. - smoothstep(.3, 1., R + low * 1.5);
  if (uHollow > 0.) env *= smoothstep(uHollow * .5, uHollow * 1.1, length(q * vec3(1., 1., .3)) + low * .6);
  if (env < .004) return vec4(0.);
  float fine = cloudy(g * 3.7 + w * 3., uOct - 2.), rid = 1. - abs(cloudy(g * 2.1 + 31., min(uOct, 7.))) * 5.;
  float d = env * max(0., .3 + low * 1.5 + fine * 1.7); d *= .55 + 1.3 * max(rid, 0.) * max(rid, 0.);
  float lane = smoothstep(.06, .2, cloudy(q * 1.5 + s.zxy + w * 1.6, uOct) + .05 - q.z * .1) * uDust;
  float ion = exp(-R * R * 5.), side = smoothstep(-.15, .6, dot(q, vec3(.55, .75, .2)) + low * .8);
  vec3 c = RED * uMix.x * d * (1.1 - .55 * ion * uMix.y) + TEAL * uMix.y * d * (ion * 2.1 + .12) + BLUE * uMix.z * (d * .5 + env * .16) * (.35 + side * 1.4);
  return vec4(c * (1. - .75 * min(lane, 1.)), d * .5 + lane * env * 7.);
}
vec4 shell(vec3 q){
  float R = length(q); if (R > 1.3) return vec4(0.);
  vec3 s = vec3(uSeed); float low = cloudy(q * 1.8 + s, 3.), fine = cloudy(q * 6. + s * 2. + low * 3., uOct - 1.), rr = R * (1. + low * .3 + .1 * (q.y * q.y - q.z * q.z)), h = uHollow;
  float ray = cloudy(vec3(normalize(q + 1e-4) * 9. + s), 4.), belt = smoothstep(.15, .95, length(q.xy) / max(R, .01)), wall = bump(rr - h, h > .68 ? .055 : .1) * (.75 + fine * 2.6) * (.12 + 1.5 * belt), inner = (bump(rr - h * .55, .14) * (h < .55 ? 1.6 : .4) * belt + .16 * (1. - smoothstep(h * .7, h, rr))) * (.8 + fine * 2.), out1 = (1. - smoothstep(h, 1.02, rr)) * smoothstep(h * .9, h * 1.05, rr) * (.22 + ray * .9);
  float r1 = smoothstep(h - .12, h + .1, rr + fine * .15);
  vec3 c = RED * uMix.x * (max(wall, 0.) * r1 * 1.5 + max(out1, 0.)) + TEAL * uMix.y * (max(wall, 0.) * (1. - r1) * 1.7 + max(inner, 0.)) + BLUE * uMix.z * (max(inner, 0.) * .8 + bump(rr, .25) * .3);
  return vec4(c * 1.3, max(wall, 0.) * .4);
}
vec4 web(vec3 q){ // what is left of an exploded star: thin threads
  float R = length(q); if (R > 1.25) return vec4(0.);
  vec3 s = vec3(uSeed), w = vec3(n(q * 2.1 + s), n(q * 2.1 + s + 5.), n(q * 2.1 + s + 11.)) - .5; float low = cloudy(q * 1.4 + s + 3., 3.);
  float a = cloudy(q * 2.3 + w * 2.4 + s, uOct), b = cloudy(q * 3.4 - w * 2. + s * 3., uOct), k = uHollow > .8 ? 46. : 70.;
  float env = uHollow > 0. ? smoothstep(uHollow * .72, uHollow * .9, R + low * .2) * (1. - smoothstep(uHollow > .8 ? .93 : .7, 1., R + low * .5)) : 1. - smoothstep(.45, 1., R + low * 1.6);
  if (uHollow > .8) env *= smoothstep(-.05, .16, low + .25 * abs(q.x) - .06) * 1.6; // only pieces of the ring are left
  else if (uHollow > 0.) env *= .25 + 2.2 * smoothstep(-.02, .22, low);
  float t1 = exp(-abs(a) * k), t2 = exp(-abs(b) * k), core = exp(-R * R * 6.) * (.6 + a * 1.6);
  vec3 c = env * (RED * uMix.x * t1 * 3.4 + TEAL * uMix.y * t2 * 3. + TEAL * uMix.y * t1 * .3) * (uHollow > .8 ? 1. : 1.5) + (uHollow > 0. ? BLUE * uMix.z * env * (t2 * .8 + .1) : mix(BLUE, vec3(.8, .85, 1.), .3) * uMix.z * core * .7);
  return vec4(c, 0.);
}
vec4 wings(vec3 q){
  float R = length(q); if (R > 1.3) return vec4(0.);
  vec3 s = vec3(uSeed); float low = cloudy(q * 2.2 + s, 3.), fine = cloudy(q * 5. + s + low * 2., uOct - 1.), x = abs(q.x), rho = length(q.yz);
  if (uHollow > .5) { // two bubbles of dust that hide the star between them
    float d = length(vec3((x - .45) / .5, q.yz / .4)) + low * .22 + fine * .5, wall = bump(d - .9, .13), skirt = bump(q.x * .9 + low * .3, .05) * smoothstep(.95, .3, rho) * (.4 + fine * 2.);
    vec3 c = vec3(1., .62, .36) * uMix.x * wall * (1.1 + fine * 4.) + vec3(.8, .6, 1.) * uMix.z * max(skirt, 0.) + vec3(1., .8, .6) * bump(R, .1) * 2.;
    return vec4(max(c, 0.) * 1.6, wall * 3.);
  }
  float w = .07 + .62 * pow(x, .85) * (1. + low * .8), wall = bump(rho / w - .82, .3) * (.7 + fine * 3.) + .16 * smoothstep(1.05, .5, rho / w), end = (1. - smoothstep(.5, 1., R + low * .9 + fine * .4)) / (.35 + x * 1.6);
  float streak = .7 + 1.6 * cloudy(vec3(q.x * 1.6, q.yz / w * 3.) + s, 5.), waist = bump(q.x, .05) * smoothstep(.3, .1, rho);
  vec3 c = max(wall, 0.) * end * max(streak, 0.) * (mix(RED, vec3(1., .6, .4), .35) * uMix.x + TEAL * uMix.y * bump(x, .35) * 1.5 + BLUE * uMix.z * bump(x, .16) * 2.);
  return vec4(c * 1.5, waist * 14. * uDust * 4.);
}
vec4 curtain(vec3 q, float teal){ // glowing gas behind the dark clouds
  float R = length(q.xy) + cloudy(q * 1.6 + uSeed, 3.) * .8, e = (1. - smoothstep(.35, 1.02, R)) * smoothstep(.1, .3, q.z) * (1. - smoothstep(.6, .9, q.z)); if (e <= 0.) return vec4(0.);
  float f = .55 + cloudy(vec3(q.x * 5., q.y * (teal > .5 ? 4. : 1.3), q.z * 2.) + uSeed, uOct) * 1.8;
  return vec4(e * max(f, 0.) * (RED * uMix.x * mix(1.7, .9, teal) + TEAL * uMix.y * (.4 + teal * 1.8 * exp(-R * R * 2.)) + BLUE * uMix.z * .5), 0.);
}
vec4 dark(float d, float z, float fine, vec3 body, vec3 glow){ // a dark cloud with an edge that glows in the light of the stars above
  d += fine; float in1 = smoothstep(.015, -.03, d) * bump(z, .16), rim = bump(d - .008, .02) * bump(z, .12);
  return vec4(body * in1 * 9. * (.6 + fine * 7.) + glow * rim * 3.5, in1 * 42.);
}
vec4 horse(vec3 q){
  vec3 p = q * 1.15; float fine = cloudy(vec3(p.xy * 5., p.z * 2.) + uSeed, uOct) * .12, low = cloudy(vec3(p.xy * 2., 1.) + uSeed, 3.);
  float d = capsule(p.xy, vec2(.03, -.6), vec2(.03, .04), .2, .13); // neck, head, muzzle, ears, and the bank of dust they rise from
  d = min(d, capsule(p.xy, vec2(.03, .1), vec2(-.2, .02), .125, .075)); d = min(d, capsule(p.xy, vec2(-.2, .02), vec2(-.27, -.06), .075, .06)); d = min(d, capsule(p.xy, vec2(.07, .16), vec2(.1, .29), .05, .012)); d = min(d, p.y + .42 + low * .5 + .12 * sin(p.x * 3.));
  vec4 a = curtain(q, 0.) * smoothstep(-.62, -.4, q.y), b = dark(d, q.z + .1, fine, vec3(.03, .014, .009), RED * uMix.x * .5); return a + b * (1. - smoothstep(.7, 1.2, length(q.xy) + low * .8));
}
vec4 pillars(vec3 q){
  vec2 p = q.xy * 2.; float fine = cloudy(vec3(p * 5., q.z * 3.) + uSeed, uOct) * .17, low = cloudy(vec3(p * 1.5, 2.) + uSeed, 3.) * .3; p.x += low * .35;
  float d = capsule(p, vec2(-.34, -1.1), vec2(-.2, .62), .2, .085); d = min(d, capsule(p, vec2(-.2, .62), vec2(-.12, .7), .1, .05));
  d = min(d, capsule(p, vec2(.03, -1.1), vec2(.1, .16), .15, .07)); d = min(d, capsule(p, vec2(.36, -1.1), vec2(.32, -.12), .13, .05)); d = min(d, p.y + .86 + low);
  return curtain(q, 1.) + dark(d * .7, q.z + .05, fine, vec3(.12, .055, .022), vec3(1., .66, .34) * .6) * (1. - smoothstep(.7, 1.15, length(q.xy) + low));
}
vec4 ball(vec2 q){ float r = length(q), k = 1. / (1. + r * r / (uHollow * uHollow)); return vec4(vec3(1., .82, .6) * pow(k, 1.25) * (1. - smoothstep(.6, 1., r)) * .2, 0.); }
vec4 spiral(vec2 q){ // the whole of another galaxy, seen at a slant
  vec2 p = vec2(q.x, q.y / .225); float r = length(p), a = atan(p.y, p.x), low = cloudy(vec3(p * 3., 4.), min(uOct, 6.)), arm = .5 + .5 * cos(2. * a + 9.5 * log(r + .05) + low * 3.5), bulge = exp(-length(vec2(q.x, q.y * 1.7)) / .045);
  float disc = exp(-r / .27) * (1. - smoothstep(.8, 1.05, r)), lane = smoothstep(.45, .95, .5 + .5 * cos(2. * a + 9.5 * log(r + .05) + 1.3 + low * 4.)) * smoothstep(.1, .22, r) * smoothstep(.75, .45, r) * (p.y < 0. ? .8 : .35);
  vec3 c = mix(vec3(1., .78, .55), vec3(.55, .7, 1.), smoothstep(.08, .55, r)) * disc * (.35 + .9 * arm * (1. + low * 2.)) * .5 + vec3(1., .8, .56) * bulge * .9 + vec3(1., .3, .35) * disc * smoothstep(.2, .34, low) * arm * smoothstep(.2, .4, r) * .8;
  return vec4(c * (1. - .75 * lane) * .7, 0.);
}
void main(){
  vec2 q = vec2(vQ.x * uTurn.x + vQ.y * uTurn.y, vQ.y * uTurn.x - vQ.x * uTurn.y);
  if (uShape >= 6) { frag = vec4((uShape == 6 ? ball(q) : spiral(q)).rgb * uGain, 0.); return; }
  q.x /= uStretch; float r = dot(q, q); if (r > 1.69) discard;
  float z1 = sqrt(1.69 - r), h = 2. * z1 / float(uSteps); vec3 S = vec3(0.); float T = 1.;
  for (int i = 0; i < uSteps; i++) {
    vec3 p = vec3(q, -z1 + (float(i) + .5) * h);
    vec4 c = uShape == 0 ? cloud(p) : uShape == 1 ? shell(p) : uShape == 2 ? web(p) : uShape == 3 ? wings(p) : uShape == 4 ? horse(p) : pillars(p);
    float t = exp(-c.a * h); S += T * c.rgb * h * (.5 + .5 * t); T *= t; if (T < .01) break;
  }
  frag = vec4(S * uGain, 1. - T);
}`,gS=`precision highp float; precision highp sampler3D;
in vec2 vQ; out vec4 frag; uniform sampler3D tNoise; uniform float uGain, uTime;
float n(vec3 p){ vec3 i = floor(p), f = p - i; f = f * f * (3. - 2. * f); return texture(tNoise, (i + f + .5) / 64.).r; }
void main(){
  vec2 b = vQ * 12.; float R = length(b); if (R > 14.) discard; // in radii of the black hole
  vec3 p = vec3(b, -26.), v = vec3(0., 0., 1.), N = normalize(vec3(.12, .96, -.25)), X = normalize(cross(N, vec3(0., 0., 1.))), Y = cross(N, X), S = vec3(0.); vec3 hh = cross(p, v); float h2 = dot(hh, hh), T = 1., s0 = dot(p, N);
  for (int i = 0; i < 150; i++) {
    float r = length(p); if (r < 1.) { T = 0.; break; } if (p.z > 26. && v.z > 0. || r > 40.) break;
    float dt = clamp(r * .11, .04, 2.2); v -= 1.5 * h2 * p / (r * r * r * r * r) * dt; vec3 q = p + v * dt; float s1 = dot(q, N);
    if (s0 * s1 < 0.) {
      vec3 m = mix(p, q, s0 / (s0 - s1)); float d = length(m);
      if (d > 2.4 && d < 11.) {
        float a = atan(dot(m, Y), dot(m, X)), w = uTime * 3.2 / pow(d, 1.5); vec2 e = vec2(cos(a - w), sin(a - w));
        float gas = n(vec3(e * 3.2, d * 2.6)) * .6 + n(vec3(e * 7., d * 6.5)) * .4, fall = smoothstep(2.4, 3.3, d) * pow(3.2 / d, 2.3) * (1. - smoothstep(6., 9.5, d));
        vec3 flow = normalize(cross(N, m)) * sqrt(.5 / max(d - 1., 1.)); float g = 1. / (1. + dot(flow, normalize(v))), near = pow(clamp(g, .3, 2.2), 3.) * sqrt(1. - 1. / d); // the side that comes towards us is brighter
        float I = fall * (.25 + 1.5 * gas * gas) * near * 3.2, k = min(1., fall * 1.6);
        S += T * I * mix(vec3(1., .36, .09), vec3(1., .86, .68), clamp(I * .32 * g, 0., 1.)); T *= 1. - .7 * k;
      }
    }
    s0 = s1; p = q;
  }
  float edge = smoothstep(14., 11.5, R); frag = vec4(S * uGain * edge, (1. - T) * edge);
}`,vS={cloud:0,shell:1,web:2,wings:3,horse:4,pillars:5,ball:6,disc:7},zh=new T,gs=new T,Qm=new T,mf=new T,Vh=class{group=new Bt;list=[];constructor(){let e=new Uint8Array(262144),t=7;for(let r=0;r<e.length;r++)t=Math.imul(t,1664525)+1013904223>>>0,e[r]=t>>>24;let n=new Xr(e,64,64,64);n.format=Ps,n.minFilter=n.magFilter=St,n.wrapS=n.wrapT=n.wrapR=ns,n.unpackAlignment=1,n.needsUpdate=!0;let s=new st;s.setAttribute("position",new Ke(new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),3)),s.setIndex([0,1,2,2,1,3]);for(let r of Rt){let o=r.shape==="hole",a=vS[r.shape];if(a===void 0&&!o)continue;let l=a>=6,[c,h=1,d=0,f=0,u=1,v=0,x=0,m=0]=l?[0,1,0,0,1,r.look[1],0,a===7?oo/Pe:0]:r.look,p={uBox:{value:new Te},uA:{value:new Ae},uB:{value:new Ae},uC:{value:new Ae},tNoise:{value:n},uGain:{value:1},uTime:{value:0},uShape:{value:a},uSteps:{value:12},uSeed:{value:(c??0)*1.37},uOct:{value:4},uStretch:{value:u},uHollow:{value:v},uDust:{value:x},uTurn:{value:new Ae(Math.cos(m*Pe),Math.sin(m*Pe))},uMix:{value:new T(h,d,f)}},g=new Je(s,new je({glslVersion:ut,uniforms:p,vertexShader:pS,fragmentShader:o?gS:mS,depthTest:!1,depthWrite:!1,blending:ac,blendSrc:lc,blendDst:Ko}));g.frustumCulled=!1,g.matrixAutoUpdate=!1,g.renderOrder=-96,g.visible=!1,this.group.add(g),this.list.push({s:r,mesh:g,u:p})}this.group.matrixAutoUpdate=!1}update(e,t,n,s,r,o){let a=r.length();for(let{s:l,mesh:c,u:h}of this.list){gs.copy(l.at).sub(e.ship);let d=gs.length(),f=l.radius/Mt/d*1.3*Math.max(1,l.look[4]??1),u=gs.divideScalar(d).dot(e.look);if(c.visible=!1,u<.15)continue;let v=gs.dot(e.right)/u/e.tanX,x=gs.dot(e.up)/u/e.tanY,m=f/u/e.tanX,p=f/u/e.tanY,g=p*t/2;if(g<(l.shape==="hole"?3:1.5))continue;let _=Math.max(-1,v-m),S=Math.min(1,v+m),w=Math.max(-1,x-p),b=Math.min(1,x+p);if(_>=S||w>=b)continue;mf.copy(ma).addScaledVector(gs,-ma.dot(gs)).normalize(),Qm.crossVectors(gs,mf);let y=d*Mt/l.radius,M=(C,L,k)=>{zh.copy(e.look).addScaledVector(e.right,C*e.tanX).addScaledVector(e.up,L*e.tanY);let N=y/zh.dot(gs);return k.set(zh.dot(Qm)*N,zh.dot(mf)*N)};c.visible=!0,h.uBox.value.set(_,w,S,b),M(_,w,h.uA.value),M(S,w,h.uB.value).sub(h.uA.value),M(_,b,h.uC.value).sub(h.uA.value);let P=h.uC.value.length()/((b-w)*t/2);h.uSteps.value=Math.round(K(n*Math.sqrt(g/260),9,n)),h.uOct.value=K(Math.log2(.3/P),2,11),h.uGain.value=(l.shape==="hole"?1:.62*(.4+.6*s))*(1-En(.1,.6,a))*En(1.5,4,g),h.uTime.value=o%1e3}}};var yS=`
#ifdef GALAXY
in vec2 aDir; in vec4 aData; // direction folded onto a square; distance, temperature, dust in front of it, light
#define SMALL 2.6
#else
in vec4 light;
#define SMALL 1.7
#endif
uniform float uPixel, uGain, uClear; uniform vec3 uShip; // light-years from the Sun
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
  c = exp(vec3(.0988, -.0282, -.0687) + x * (vec3(-.6258, .1025, .9735) + x * (vec3(.1789, -.2182, -.9178) + x * (vec3(-.0015, .0872, .6535) - x * vec3(0., 0., .1954))))) * exp(aData.z * 6. * vec3(.12, 0., -.18) * (1. - uClear));
  uint h = uint(gl_VertexID) * 747796405u + 2891336453u; h = ((h >> ((h >> 28) + 4u)) ^ h) * 277803737u; // like real stars: many faint ones, a few bright ones
  f = exp2(aData.w * 12. - 6. + aData.z * 7.5 * uClear) * pow(far / now, 1.72) * .254 / (float(h >> 8) / 16777216. + .02);
#elif defined(PLACE)
  vec3 to = position - uShip; float now = max(length(to), 1.); n = to / now; c = light.rgb; f = light.w * pow(now, -1.72);
#else
  n = position; c = light.rgb; f = light.w;
#endif
  float dop; n = aberrate(normalize(n), dop); vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * n, 1.); p.z = p.w * .5; gl_Position = p;
  f *= uGain * min(dop * sqrt(dop), 4.); float s = clamp(SMALL + 1.5 * log2(1. + f * 2.2), SMALL, 9.), px = s * uPixel * 1.5; gl_PointSize = max(px, 2.); f *= min(1., px * px / 4.); // a dot smaller than two pixels becomes fainter instead
  float sh = clamp((dop - 1.) * .3, -.45, .45); vC = c * vec3(1. - sh, 1., 1. + sh) * f / (s * s) * 7.;
}`,xS=`
in vec3 aAt, aTint; // place on the picture and light; colour
uniform float uPixel; out vec3 vC; out float vR, vS;
void main(){
  float f = aAt.z, s = clamp(1.8 + 1.2 * log2(1. + f * 1.6), 1.8, 8.5), px = max(s * uPixel * 1.5, 2.); vS = smoothstep(5., 70., f); vR = mix(1., 8., vS);
  gl_PointSize = px * vR; gl_Position = vec4(aAt.xy, .5, 1.); vC = aTint * f / (s * s) * 7.;
}`,bS=`precision highp float; in vec3 vC; in float vR, vS; out vec4 frag;
void main(){
  vec2 q = (gl_PointCoord * 2. - 1.) * vR; float r = dot(q, q), c = r < 1. ? exp(-r * 4.5) * (1. - r) : 0.;
  if (vS > 0.) { vec2 a = abs(q), e = max(1. - a / vR, 0.); c += vS * ((exp(-a.x * 7.) * e.y * e.y * e.y + exp(-a.y * 7.) * e.x * e.x * e.x) * .16 + exp(-sqrt(r) * 1.7) * .09 * e.x * e.y); } // the cross of light that a telescope adds to bright stars
  if (c <= 0.) discard; frag = vec4(vC * c, 1.);
}`,_S=1280852295,Ca=4,Ea=6*Ca*Ca,jm=.036,Gh=i=>1.35*Math.pow(10,-.4*i*.86);function SS(i,e){let t=4600*(1/(.92*i+1.7)+1/(.92*i+.62))/100,n=t<=66?255:329.7*Math.pow(t-60,-.1332),s=t<=66?99.47*Math.log(t)-161.12:288.12*Math.pow(t-60,-.0755),r=t>=66?255:t<=19?0:138.52*Math.log(t-10)-305.04,o=a=>Math.pow(Math.max(0,Math.min(255,a))/255,2.2);return e.setRGB(o(n),o(s),o(r))}var Ra=new T,Os=new Fe,Hh=class{group=new Bt;shared={uBeta:{value:new T},uPixel:{value:1},uGain:{value:1},uShip:{value:new T},uClear:{value:0}};galaxyGain={value:jm};placeGain={value:1};dots=new st;dotPos=new Float32Array((ne.length+He.length)*3);dotLum=new Float32Array((ne.length+He.length)*4);lines=null;galaxy=null;place=null;deep=new ch;field=new st;fieldAt=new Float32Array(0);fieldTint=new Float32Array(0);from=[];fromOf=new Uint16Array(0);indexOf=new Uint32Array(0);seen=0;points;start=new Uint32Array(Ea+1);middle=[];wide=[];names=[];constellations=[];share;constructor(e){this.share=e,this.group.matrixAutoUpdate=!1,this.dots.setAttribute("position",new Ke(this.dotPos,3)),this.dots.setAttribute("light",new Ke(this.dotLum,4)),this.add(new ws(this.dots,this.material()),-98),this.points=this.add(new ws(this.field,new je({glslVersion:ut,depthTest:!1,depthWrite:!1,blending:cn,uniforms:this.shared,vertexShader:xS,fragmentShader:bS})),-98),this.points.visible=!1;for(let t=0;t<Ea;t++){let n=t>>4,s=t>>2&3,r=t&3,o=(l,c)=>{let h=[0,0,0];return h[n>>1]=n&1?-1:1,h[((n>>1)+1)%3]=Math.tan((l/Ca-.5)*Math.PI/2),h[((n>>1)+2)%3]=Math.tan((c/Ca-.5)*Math.PI/2),new T(h[0],h[1],h[2]).normalize()},a=o(r+.5,s+.5);this.middle.push(a),this.wide.push(Math.max(...[0,1,2,3].map(l=>a.angleTo(o(r+(l&1),s+(l>>1))))))}this.loadGalaxy(),this.loadStars()}add(e,t){return e.frustumCulled=!1,e.matrixAutoUpdate=!1,e.renderOrder=t,this.group.add(e),e}material(e){return new je({glslVersion:ut,depthTest:!1,depthWrite:!1,blending:cn,defines:e?{[e]:1}:{},uniforms:e?{...this.shared,uGain:e==="GALAXY"?this.galaxyGain:this.placeGain}:this.shared,vertexShader:yS,fragmentShader:"precision highp float; in vec3 vC; out vec4 frag; void main(){ vec2 q = gl_PointCoord * 2. - 1.; float r = dot(q, q); if (r > 1.) discard; frag = vec4(vC * exp(-r * 4.5) * (1. - r), 1.); }"})}async loadGalaxy(){let e=await(await fetch(`${Vn}sky/galaxy.bin`)).arrayBuffer(),t=new Uint32Array(e,0,2+Ea+1);if(t[0]!==_S||t[1]!==Ca)return;this.start=t.slice(2);let n=this.start[Ea],s=new Int16Array(e,t.byteLength),r=new Uint8Array(e,t.byteLength),o=new Int16Array(n*2),a=new Uint8Array(n*4);for(let c=0;c<n;c++){o[c*2]=s[c*4],o[c*2+1]=s[c*4+1];for(let h=0;h<4;h++)a[c*4+h]=r[c*8+4+h]}this.deep.setGalaxy(o,a);let l=new st;l.setAttribute("aDir",new Ke(o,2,!0)),l.setAttribute("aData",new Ke(a,4,!0)),l.boundingSphere=new si,this.galaxy=this.add(new ws(l,[this.material("GALAXY")]),-100)}async loadStars(){let e=new DataView(await(await fetch(`${Vn}sky/stars.bin`)).arrayBuffer()),t=Math.floor(e.byteLength/10),n=new Float32Array(t*3),s=new Float32Array(t*4),r=new Float32Array(t),o=new Float32Array(t);for(let u=0;u<t;u++){let v=u*10,x=g=>e.getInt16(v+g*2,!0);Ra.set(x(0),x(1),x(2)).setLength(16*Math.pow(2,e.getUint16(v+6,!0)/6e3)).toArray(n,u*3);let m=e.getUint8(v+9)/80-.5;SS(m,Os),r[u]=e.getUint8(v+8)/20-2,o[u]=4600*(1/(.92*m+1.7)+1/(.92*m+.62));let p=1/(.3*Os.r+.5*Os.g+.2*Os.b);s[u*4]=Os.r*p,s[u*4+1]=Os.g*p,s[u*4+2]=Os.b*p,s[u*4+3]=Gh(e.getUint8(v+8)/20-2)*Math.pow(Ra.length(),1.72)}let a=new st;a.setAttribute("position",new Ke(n,3)),a.setAttribute("light",new Ke(s,4)),this.place=this.add(new ws(a,this.material("PLACE")),-99);let l=await(await fetch(`${Vn}sky/sky.json`)).json(),c=He.filter((u,v)=>v&&u.V+5*Math.log10(u.at.length()/32.6156)<4.6&&!u.name.endsWith(" B")).map(u=>({name:u.name.replace(/ A$/,""),at:u.at}));this.names=[...l.names.map(([u,v,x,m])=>({name:m,at:new T(u,v,x)})),...c],this.deep.setCatalogue(n,r,o,this.names.slice(0,l.names.length));let h=(u,v)=>hr(Math.cos(v*Pe)*Math.cos(u*Pe),Math.cos(v*Pe)*Math.sin(u*Pe),Math.sin(v*Pe));this.constellations=l.cons.map(([u,v,x])=>({name:u,dir:h(v,x)}));let d=[];for(let u of l.lines)for(let v of u)for(let x=0;x+3<v.length;x+=2)d.push(...h(v[x],v[x+1]).toArray(),...h(v[x+2],v[x+3]).toArray());let f=new st;f.setAttribute("position",new Ke(new Float32Array(d.map(u=>u*1e6)),3)),this.lines=this.add(new er(f,new Kr({color:1384491,blending:cn,depthTest:!1,depthWrite:!1,toneMapped:!1})),-97),this.lines.visible=this.wantLines}wantLines=!1;showLines(e){this.wantLines=e}get linesShown(){return this.wantLines}update(e,t,n,s,r,o,a,l){let c=this.shared,h=c.uShip.value.copy(t).divideScalar(Mt).add(He[e.home].at);c.uBeta.value.copy(a),c.uPixel.value=o/1e3;let d=1-(l?.show??0);if(c.uClear.value=l?.clear??0,this.placeGain.value=d,this.place&&(this.place.visible=d>0),this.galaxy&&(this.galaxy.visible=d>0),this.lines&&(this.lines.visible=this.wantLines&&d>.5),this.points.visible=d<1,this.seen=0,l&&d<1&&this.project(l,e.home),He.forEach((p,g)=>{let _=e.star(g,Ra).sub(t).length(),S=ne[0].radius/_*o/(2*r),w=p.V+5*Math.log10(Math.max(_/Mt,1e-9)/32.6156);this.setDot(ne.length+g,Ra.divideScalar(_),ci(p.T,Os),Math.min(Gh(w),400)*(g===e.home?1-K((S-.4)/.5,0,1):d))}),this.dots.attributes.position.needsUpdate=this.dots.attributes.light.needsUpdate=!0,!this.galaxy?.visible)return;let f=this.galaxy.geometry,u=a.length()>.05,v=this.share*(u&&this.share<.8?.6:1),x=Math.atan(Math.hypot(s,r))+h.length()/64+.03,m=Ra.set(0,0,-1).applyQuaternion(n);this.galaxyGain.value=jm/v*d*(1-.8*a.length()),f.groups.length=0;for(let p=0;p<Ea;p++){if(!u&&m.angleTo(this.middle[p])>x+this.wide[p])continue;let g=this.start[p],_=Math.floor((this.start[p+1]-g)*v),S=f.groups.at(-1);S&&S.start+S.count===g?S.count+=_:f.addGroup(g,_,0)}}project(e,t){let n=this.deep,s=Math.atan(e.tanY),r=pa(2*s),o=om(r),{right:a,up:l,look:c,ship:h,tanX:d,tanY:f}=e,u=1/d,v=1/f,x=e.clear>.5;n.collect(c,s,h,x);let m=0;for(let{from:g}of n.bunches)m+=g.n;if(this.fieldTint.length<m*3){let g=Math.ceil(m*1.4);this.fieldAt=new Float32Array(g*3),this.fieldTint=new Float32Array(g*3),this.fromOf=new Uint16Array(g),this.indexOf=new Uint32Array(g),this.field.dispose(),this.field=this.points.geometry=new st,this.field.setAttribute("aAt",new Ke(this.fieldAt,3)),this.field.setAttribute("aTint",new Ke(this.fieldTint,3))}let p=0;this.from=n.bunches.map(g=>g.from),n.bunches.forEach(({from:g,show:_},S)=>{let{at:w,rgb:b,lum:y}=g,M=x?g.heat:y,P=g===n.near,C=o*_*e.show;for(let L=0;L<g.n;L++){let k=w[L*3]-h.x,N=w[L*3+1]-h.y,B=w[L*3+2]-h.z,G=k*c.x+N*c.y+B*c.z;if(G<=0)continue;let D=(k*a.x+N*a.y+B*a.z)/G*u,U=(k*l.x+N*l.y+B*l.z)/G*v;if(D<-1.02||D>1.02||U<-1.02||U>1.02)continue;let H=M[L]*C;if(P){if(L===t)continue;H*=Math.pow((k*k+N*N+B*B)/1063.78,-.62)}H<.012||(H>90&&(H=90),this.fieldAt[p*3]=D,this.fieldAt[p*3+1]=U,this.fieldAt[p*3+2]=H,this.fieldTint[p*3]=b[L*3],this.fieldTint[p*3+1]=b[L*3+1],this.fieldTint[p*3+2]=b[L*3+2],this.fromOf[p]=S,this.indexOf[p++]=L)}}),this.seen=p,this.field.setDrawRange(0,p);for(let g of["aAt","aTint"]){let _=this.field.attributes[g];_.clearUpdateRanges(),_.addUpdateRange(0,p*3),_.needsUpdate=!0}}pick(e,t,n,s){let r=-1,o=1;for(let a=0;a<this.seen;a++){let l=Math.hypot((this.fieldAt[a*3]-e)*n,this.fieldAt[a*3+1]-t)/s,c=l-.07*Math.log2(1+this.fieldAt[a*3+2]*8);l<1&&c<o&&(o=c,r=a)}return r<0?null:{from:this.from[this.fromOf[r]],i:this.indexOf[r]}}setDot(e,t,n,s){t.toArray(this.dotPos,e*3),this.dotLum[e*4]=n.r,this.dotLum[e*4+1]=n.g,this.dotLum[e*4+2]=n.b,this.dotLum[e*4+3]=s}};var Pa=40,Ia=9e3,MS=210,eg=`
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
`,Wh=class{group=new Bt;threads=[];flash;spots;localEvent;localSpot;per;thin={value:.001};local={value:1};at=new T(9,9,9);constructor(e,t){let n=this.spots=new Float32Array(Ia*3);for(let g=0;g<Ia;g++){let _=1-2*(g+.5)/Ia,S=Math.sqrt(1-_*_),w=g*2.399963;n.set([Math.cos(w)*S,_,Math.sin(w)*S],g*3)}let s=new je({glslVersion:ut,uniforms:{...e,uThin:this.thin,uLocal:this.local},side:Gt,transparent:!0,depthWrite:!1,blending:cn,vertexShader:`${Jn} ${eg}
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
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); ${Zn}
        }`,fragmentShader:`precision highp float; ${zn} in vec2 vQ; in float vA, vHeat, vSeed, vBody; out vec4 frag; uniform float uStorm; ${Zt} ${pr}
        void main(){ ${Qn}
          float n = vnoise(vec3(vQ.x * 17. - uStorm * 1.5, vSeed, vQ.y * 1.3)) * .65 + vnoise(vec3(vQ.x * 53. - uStorm * 3.1, vSeed + 9., vQ.y * 2.6)) * .35;
          if (vBody > .5) n = n * .45 + fbm(vec3(vQ.x * 9. - uStorm * .9, vSeed, vQ.y * 2.2)) * .75;
          float soft = max(exp(-vQ.y * vQ.y * 3.4) - .034, 0.), heat = clamp(vHeat * (.35 + n) + soft * .22 - .12, 0., 1.);
          vec3 c = mix(vec3(1., .13, .015), vec3(1., .62, .2), smoothstep(.15, .75, heat)); c = mix(c, vec3(1., .93, .75), smoothstep(.72, 1., heat));
          frag = vec4(star(c * soft * vA * (.25 + 1.5 * n * n + heat * .9) * 1.15), 1.); }`}),r=Math.round(170*t),o=Math.round(70*t),a=16,l=26,c=[],h=[],d=[];for(let g=0;g<r;g++)for(let _=0;_<a;_++)c.push(g+1),h.push(_+1),d.push(0);for(let g=0;g<o;g++)for(let _=0;_<l;_++)c.push(r+g+1),h.push(_+1),d.push(1);this.threads.push(this.own(new Je(this.ribbons(c,h,d),s))),this.per=10;let f=Math.round(MS*Math.min(1,t)),u=[],v=[],x=[];for(let g=0;g<f;g++)for(let _=0;_<this.per;_++)u.push(0),v.push(_+1),x.push(g%4===0?1:0);let m=this.ribbons(u,v,x);this.localEvent=m.getAttribute("aEvent"),this.localSpot=m.getAttribute("aSpot"),this.localEvent.setUsage(Xc),this.localSpot.setUsage(Xc),this.threads.push(this.own(new Je(m,s)));let p=new Jr;p.setAttribute("position",new Ke(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),p.setIndex([0,1,2,0,2,3]),p.setAttribute("aEvent",new ri(new Float32Array(Array.from({length:o},(g,_)=>r+_+1)),1)),p.setAttribute("aSpot",new ri(new Float32Array(o*4),4)),p.instanceCount=o,this.flash=this.own(new Je(p,new je({glslVersion:ut,uniforms:{...e,uLocal:this.local},transparent:!0,depthWrite:!1,blending:cn,side:Gt,vertexShader:`${Jn} ${eg} uniform vec3 uRight, uUp; out vec2 vQ; out float vK, vT;
        void main(){ storm(); vec3 p = place(Dir * (1. + S * .12)); vQ = position.xy; vT = T; vK = smoothstep(0., .012, T) * exp(-T * 13.) * smoothstep(-.05, .22, dot(Dir * uToBody, normalize(-p)));
          float size = S * uR * (.55 + 2.2 * T); p += (uRight * position.x + uUp * position.y) * size - normalize(p) * min(size, .5 * length(p)); /* in front of the surface it sits on */ gl_Position = vK < .004 ? vec4(0., 0., -9., 1.) : projectionMatrix * viewMatrix * vec4(p, 1.); ${Zn} }`,fragmentShader:`precision highp float; ${zn} in vec2 vQ; in float vK, vT; out vec4 frag; ${Zt} ${pr}
        void main(){ ${Qn} float r = length(vQ); if (r > 1.) discard; float n = vnoise(vec3(vQ / max(r, .01) * 4., vT * 20.)); float g = pow(1. - r, 2.2) * (.7 + .6 * n) + exp(-r * r * 60.) * 2.;
          frag = vec4(star(mix(vec3(1., .45, .12), vec3(1., .95, .85), clamp(g, 0., 1.)) * g * vK * 5.5), 1.); }`}))),this.flash.renderOrder=7}ribbons(e,t,n){let s=new Jr,r=new Float32Array((Pa+1)*6),o=[];for(let l=0;l<=Pa;l++)r.set([l/Pa,-1,0,l/Pa,1,0],l*6),l<Pa&&o.push(l*2,l*2+1,l*2+2,l*2+1,l*2+3,l*2+2);s.setAttribute("position",new Ke(r,3)),s.setIndex(o);let a=(l,c,h)=>s.setAttribute(l,new ri(c,h));return a("aEvent",new Float32Array(e),1),a("aThread",new Float32Array(t),1),a("aKind",new Float32Array(n),1),a("aSpot",new Float32Array(e.length*4),4),s.instanceCount=e.length,s}own(e){return e.frustumCulled=!1,e.matrixAutoUpdate=!1,e.matrixWorldAutoUpdate=!1,e.renderOrder=6,this.group.add(e),e}update(e,t,n,s,r){let o=e.length()/t-1,a=s&&o<.5;if(this.threads[0].visible=this.flash.visible=s,this.threads[1].visible=a,this.thin.value=r*.75,!a)return;this.local.value=Math.min(1,Math.max(.001,(.5-o)/.3));let l=wS.copy(e).negate().applyQuaternion(TS.copy(n).invert()).normalize();if(l.distanceTo(this.at)<.012)return;this.at.copy(l);let c=this.spots,h=this.localEvent.count/this.per,d=[],f=Math.cos(Math.min(1.2,2.2*Math.sqrt(h*1.25/Ia)));for(let v=0;v<Ia;v++){let x=c[v*3]*l.x+c[v*3+1]*l.y+c[v*3+2]*l.z;x>f&&d.push({i:v,d:x})}d.sort((v,x)=>x.d-v.d);let u=[[],[]];for(let v of d)u[v.i%4===0?1:0].push(v.i);for(let v=0;v<h;v++){let x=u[v%4===0?1:0].shift()??-1;for(let m=0;m<this.per;m++){let p=v*this.per+m;this.localEvent.setX(p,1e3+x),x<0?this.localSpot.setXYZW(p,0,0,-1,1e-7):this.localSpot.setXYZW(p,c[x*3],c[x*3+1],c[x*3+2],.01+.034*(x*.618034%1)**2)}}this.localEvent.needsUpdate=this.localSpot.needsUpdate=!0}},wS=new T,TS=new Be;var ng=260,tg=`
uniform vec3 uC; uniform float uR; uniform mat3 uToBody;
// nearest approach of the line of sight to the centre, in solar radii, measured from the centre
vec3 closest(vec3 d){ return -(uC - d * dot(d, uC)) / uR; }
`,qh=class{group=new Bt;storms;u;disc;corona;halo;constructor(e,t){this.u={...e,uTime:{value:0},uStorm:{value:0},uNearness:{value:0},uClose:{value:0},uFine:{value:0},uRight:{value:new T},uUp:{value:new T},uC:{value:new T},uR:{value:1},uToBody:{value:new Oe},uPole:{value:new T(0,1,0)},uTint:{value:new Fe(1,1,1)},uHot:{value:new Te}};let n=new Ut(1,128,64),s=`${Jn} out vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; ${Zn} }`;this.disc=new Je(n,new je({glslVersion:ut,uniforms:this.u,side:Jt,vertexShader:s,fragmentShader:`precision highp float; ${zn} in vec3 vW; out vec4 frag; uniform float uTime, uStorm, uNearness, uFine; ${Zt} ${pr} ${tg} ${Vm}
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
          frag = vec4(star(mix(c * ${ng.toFixed(1)} * mix(1., .006, uNearness), fire * 1.05, uNearness * uNearness)), 1.); }`}));let r=`
      vec3 glow(vec3 d, float r, float lat, float t){
        float rays = fbm(vec3(d * 3.2 + t)) * .75 + fbm(vec3(d * 11. + t * 2. + r * .12)) * .45;
        float stream = pow(1. - abs(lat), 3.) * .8 + .45; // long streamers near the equator, short plumes at the poles
        float f = pow(1. / r, 3.4) * (.35 + rays * 1.15) * stream + pow(1. / r, 9.) * .9;
        vec3 c = vec3(1., .97, .94) * f * smoothstep(7., 3., r) * .55;
        float pr = smoothstep(.62, .8, fbm(vec3(d * 6.5 + 4. + t))); // prominences
        return c + vec3(1., .22, .16) * pr * smoothstep(.09, 0., r - 1. - .045 * pr) * 1.6 * (1. - uNearness);
      }`;this.corona=new Je(new as(2,2),new je({glslVersion:ut,uniforms:this.u,blending:cn,transparent:!0,depthWrite:!1,vertexShader:`${Jn} uniform vec3 uRight, uUp; out vec2 vQ; void main(){ vQ = position.xy * 7.; vec4 w = modelMatrix * vec4(0., 0., 0., 1.); w.xyz += (uRight * position.x + uUp * position.y) * 7. * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * viewMatrix * w; ${Zn} if (gl_Position.w > 0.) gl_Position /= gl_Position.w; /* so far away, dividing later loses precision */ }`,fragmentShader:`precision highp float; ${zn} in vec2 vQ; out vec4 frag; uniform float uTime, uClose, uNearness; uniform vec3 uRight, uUp, uPole; ${Zt} ${pr} ${r}
        void main(){ ${Qn}
          float r = length(vQ); if (r < .97 || r > 7. || uClose >= 1.) discard; vec3 d = (uRight * vQ.x + uUp * vQ.y) / r;
          frag = vec4(star(glow(d, r, dot(d, uPole), uTime * .00006) * (1. - uClose)), 1.); }`})),this.halo=new Je(n,new je({glslVersion:ut,uniforms:this.u,side:Jt,blending:cn,transparent:!0,depthWrite:!1,vertexShader:s,fragmentShader:`precision highp float; ${zn} in vec3 vW; out vec4 frag; uniform float uTime, uClose, uNearness; uniform vec3 uPole; ${Zt} ${pr} ${r} ${tg}
        void main(){ ${Qn}
          vec3 d = normalize(vW), q = closest(d), me = -uC / uR; float r = length(q);
          if (dot(d, uC) < 0.) { r = length(me); q = me; }
          if (r < .9996 || r > 7.) discard;
          // low over the surface the glow hugs the horizon and the sky above turns black
          float high = length(me) - 1., low = 1. - smoothstep(.05, 1.4, high), lift = dot(d, uC) < 0. ? 1. + 2. * dot(d, normalize(me)) : (r - 1.) / max(high, 1e-4);
          vec3 e = q / r; frag = vec4(star(glow(e, max(r, 1.), dot(e, uPole), uTime * .00006) * uClose * mix(vec3(1.), vec3(.7, .36, .2), uNearness) * mix(1., .62 * exp(-2.6 * lift) + .02, low)), 1.); }`})),this.corona.renderOrder=5,this.halo.renderOrder=4,this.storms=new Wh(this.u,t);for(let o of[this.disc,this.corona,this.halo])o.frustumCulled=!1,o.matrixAutoUpdate=!1,o.matrixWorldAutoUpdate=!1,this.group.add(o);this.group.add(this.storms.group),this.group.matrixAutoUpdate=!1}update(e,t,n,s,r,o,a,l,c,h,d){let f=this.u,u=e.length(),v=t/u,x=p=>Math.max(0,Math.min(1,p)),m=ci(d,RS);f.uTint.value.copy(h),f.uHot.value.set(1.5*m.r**1.7,1.5*m.g**1.7,1.5*m.b**1.7,.92*En(5900,8200,d)),f.uTime.value=s%1e6,f.uStorm.value=r%2e4,f.uNearness.value=c?1:x((v-.02)/.12),f.uClose.value=c?1:x((v-.075)/.05),f.uFine.value=x(1.3-(u/t-1)/.12),f.uRight.value.copy(o),f.uUp.value.copy(a),f.uC.value.copy(e),f.uR.value=t,f.uToBody.value.setFromMatrix4(AS.makeRotationFromQuaternion(ES.copy(n).invert())),f.uPole.value.set(0,1,0).applyQuaternion(n),this.disc.matrixWorld.makeScale(t*1.002,t*1.002,t*1.002).setPosition(e),this.corona.matrixWorld.makeScale(t,t,t).setPosition(e),this.halo.matrixWorld.makeScale(t*7.2,t*7.2,t*7.2).setPosition(e),this.halo.visible=f.uClose.value>0,this.corona.visible=f.uClose.value<1,this.storms.update(e,t,n,c||v>.03,l)}},AS=new Ce,ES=new Be,RS=new Fe;var ag={low:{scale:.7,samples:2,detail:1.7,shadow:1024,steps:8,maps:4096,storms:.5,stars:.28},medium:{scale:.85,samples:2,detail:2.2,shadow:1536,steps:11,maps:4096,storms:.75,stars:.5},high:{scale:1,samples:4,detail:2.8,shadow:2048,steps:14,maps:8192,storms:1,stars:.75},ultra:{scale:1.25,samples:4,detail:3.6,shadow:4096,steps:20,maps:8192,storms:1.3,stars:1}},CS=new Set(["p_taurus","p_apollo17","p_tranquility","p_hadley","p_tycho","p_copernicus","p_jezero"]),gf=3.3,ig=new Ut(1,128,64),PS=new T,sg=new Ce,At=new T,vs=new T,yr=new Be,lt=new Fe,rg=new Fe;function og(i,e){if(e>=1+i)return 0;if(e<=Math.abs(i-1))return Math.min(1,i*i);let t=Math.acos(K((e*e+1-i*i)/(2*e),-1,1)),n=Math.acos(K((e*e+i*i-1)/(2*e*i),-1,1));return K((t+i*i*n-.5*Math.sqrt(Math.max(0,(1+i-e)*(e+1-i)*(e-1+i)*(e+1+i))))/Math.PI,0,1)}var Xh=class{renderer;scene=new is;camera=new Ln(60,1,.08,4e13);air=new Lh;stars;nebulae=new Vh;sun;deep=new Nh;insideOf=-1;storm=100;shadows;post;visuals;solid;rings;pool;soil=Wm();clouds=gr(!1);night=gr(!1);patchTex=new Map;quality;autoScale=1;onlineEarth=!0;blind=!1;time=0;gaze=null;home=null;sunHere=new Fe(1,1,1);sunTint=new Fe(1,1,1);sunFar=1;sunDir=new T(1,0,0);energyHere=gf;depth=1;beta=new T;airBody=null;constructor(e,t,n){let s=document.createElement("canvas").getContext("webgl2");if(!s)throw new Error("webgl2");let r=!!s.getExtension("EXT_clip_control");s.getExtension("WEBGL_lose_context")?.loseContext(),this.quality=n,this.pool=t;let o=this.renderer=new jc({canvas:e,antialias:!1,powerPreference:"high-performance",reversedDepthBuffer:r,logarithmicDepthBuffer:!r,stencil:!1,alpha:!1});o.toneMapping=ai,o.autoClear=!1,o.info.autoReset=!1,o.setClearColor(0,1),Hm(Math.min(n.maps,o.capabilities.maxTextureSize)),this.shadows=new Bh(o,n.shadow),this.post=new Oh(this.air.uniforms,this.clouds,n.steps),this.stars=new Hh(n.stars),this.sun=new qh(this.post.view,n.storms),this.solid=qm(this.air.uniforms,this.shadows.uniforms),mr(this.clouds,`${Vn}maps/earth_clouds.webp`,!0).catch(()=>{}),mr(this.night,`${Vn}maps/earth_night.webp`,!0).catch(()=>{});let a=gr(!0);a.wrapS=1001,mr(a,`${Vn}maps/saturn_ring.png`).catch(()=>{}),this.rings=new Uh(a,ne[dt.saturn].radius),this.visuals=ne.map(l=>this.makeVisual(l,a)),t.onSlopes=l=>{let c=this.visuals[l.body],h=vr(l.data,l.w,l.h,!0);h.wrapT=1001,c.slopes?.dispose(),c.slopes=h,c.shared.tSlopes.value=h,c.shared.uSlopeRange.value.set(l.min,l.max)},this.scene.matrixWorldAutoUpdate=!1,this.camera.matrixWorldAutoUpdate=!0}groundFor(e,t,n){let s={...this.air.uniforms,...this.shadows.uniforms,uLampPos:this.solid.uLampPos,uLampDir:this.solid.uLampDir,uLampOn:this.solid.uLampOn};return e.id==="earth"&&Object.assign(s,{tNight:{value:this.night},tClouds:{value:this.clouds},uCloudTurn:{value:0}}),e.patches&&Object.assign(s,{tPatch0:{value:Xi(128,128,128)},tPatch1:{value:Xi(128,128,128)},uPatch0:{value:new Te(0,0,1,1)},uPatch1:{value:new Te(0,0,1,1)},uPatchOn:{value:{x:0,y:0,isVector2:!0}}}),uf({map:t,slopes:n,soil:this.soil},s)}definesFor(e){let t={};return e.id==="earth"&&(t.EARTH="1"),e.patches&&(t.PATCH="1"),t}makeVisual(e,t){let n={def:e,rel:new T,px:0,dist:1e30,shared:null,map:null,slopes:null,asked:!1,loaded:!1,globe:null,giant:null,deck:null,surface:null,sun:new T(1,0,0),energy:1};if(e.kind==="star")return n;if(n.map=e.map?gr(!0):Xi(255,255,255,255,!0),e.kind==="gas")return n.giant=new Fh(e,e.map?n.map:null,e.id==="saturn"?t:null),n;if(n.slopes=Xi(128,128,128),n.shared=this.groundFor(e,n.map,n.slopes),n.shared.uRadius.value=e.radius,lt.set(e.color),n.shared.uTint.value.set(lt.r,lt.g,lt.b),n.globe=this.still(new Je(ig,Ta(n.shared,{},this.definesFor(e)))),e.deck){n.shared.uVeil.value=.94;let s=e.deck.map?gr(!0):Xi(255,255,255,255,!0),r=uf({map:s,slopes:Xi(128,128,128),soil:this.soil},{...this.air.uniforms});r.uRadius.value=e.radius+e.deck.height,lt.set(e.deck.color),r.uTint.value.set(lt.r,lt.g,lt.b),n.deck={mesh:this.still(new Je(ig,Ta(r,{},{}))),shared:r,map:s,loaded:!e.deck.map}}return n}still(e){return e.matrixAutoUpdate=!1,e.matrixWorldAutoUpdate=!1,e.frustumCulled=!1,e}prepare(e){let t=this.visuals[e];t.asked||!t.def.map||(t.asked=!0,mr(t.map,`${Vn}maps/${t.def.map}.webp`).then(()=>{t.loaded=!0;let n=t.def.tint??[1,1,1];t.shared?.uTint.value.set(n[0],n[1],n[2])},()=>{t.asked=!1}),t.deck&&!t.deck.loaded&&mr(t.deck.map,`${Vn}maps/${t.def.deck.map}.webp`).then(()=>{t.deck.loaded=!0,t.deck.shared.uTint.value.set(1,1,1)},()=>{}))}openSurface(e){let t=this.visuals[e],n=t.def;if(t.surface)return t.surface;this.prepare(e);let s=n.height?po[n.height]:null;this.pool.addWorld({body:e,id:n.id,radius:n.radius,rough:n.rough??.4,craters:n.craters??0,assets:new URL(Vn,location.href).href,height:n.height,patches:n.patches??[],live:n.id==="earth"&&this.onlineEarth,slopeStep:s&&s.w>2048&&this.quality.maps<8192?2:1,mapRes:n.map?2*Math.PI*n.radius/2048:n.radius*.12});for(let r of n.patches??[]){if(this.patchTex.has(r)||!po[r])continue;let o=gr(!1);o.wrapS=1001,this.patchTex.set(r,o),CS.has(r)&&mr(o,`${Vn}maps/${r}.webp`,!0).then(()=>{o.userData.ok=!0},()=>{})}return t.surface=new Ih(n,e,this.pool,t.shared,this.definesFor(n)),t.surface}closeSurface(e){let t=this.visuals[e];t.surface&&(t.surface.dispose(),this.pool.dropWorld(e),t.surface=null)}surface(e){return this.visuals[e].surface}resize(e,t,n=!1){let s=Math.min(window.devicePixelRatio||1,2),r=this.renderer;r.setPixelRatio(1);let o=Math.max(this.quality.scale,n?1:0)*this.autoScale*(s>1?Math.sqrt(s):1),a=Math.max(64,Math.round(e*o)),l=Math.max(64,Math.round(t*o));(r.domElement.width!==a||r.domElement.height!==l)&&r.setSize(a,l,!1),this.camera.aspect=e/t,this.post.resize(r,a,l,this.quality.samples)}place(e,t){let n=this.camera,s=this.renderer.domElement.height;n.fov!==t.fov&&(n.fov=t.fov),n.position.set(0,0,0),n.quaternion.copy(t.quat),n.updateProjectionMatrix(),n.updateMatrixWorld(!0);let r=s/(2*Math.tan(t.fov*Math.PI/360));this.time=e.t;let o=e.pos[t.ref],a=He[e.home],l=this.sunFar=Math.max(.05,vs.copy(o).add(t.pos).length()/149597870700/Math.sqrt(a.L)),c=ci(He[0].T,rg);if(e.home){let{r:d,g:f,b:u}=c,v=ci(a.T,this.sunTint);v.setRGB(v.r/d,v.g/f,v.b/u)}else this.sunTint.setRGB(1,1,1);let h=Math.pow(K(l,.05,45),1.65);for(let d=0;d<ne.length;d++){let f=this.visuals[d];if(f.rel.subVectors(e.pos[d],o).sub(t.pos),f.dist=f.rel.length(),f.px=f.dist<=f.def.radius?1e6:Math.asin(f.def.radius/f.dist)*r,d>0){let u=e.pos[d].length();f.sun.copy(e.pos[d]).multiplyScalar(-1/u),f.energy=gf/(u/149597870700)**2*h}}this.insideOf=-1;for(let d=0;d<ne.length;d++){let f=this.visuals[d],u=f.def;!Ht(u)||f.dist>u.radius||(this.depth=f.dist/this.rim(d,e),this.depth<1&&(this.insideOf=d))}this.sunDir.copy(this.visuals[0].rel).normalize(),this.energyHere=gf/l**2*h}blockers(e,t){let n=this.visuals[e],s=0;for(let r=1;r<ne.length&&s<4;r++){if(r===e)continue;let o=this.visuals[r];At.subVectors(o.rel,n.rel);let a=At.dot(n.sun);if(a<=0||a>5e10)continue;At.addScaledVector(n.sun,-a).length()<n.def.radius+o.def.radius+a*.0095&&t[s++].set(o.rel.x/1e3,o.rel.y/1e3,o.rel.z/1e3,o.def.radius/1e3)}for(;s<4;)t[s++].w=0}sunSeen(e){let t=At.subVectors(this.visuals[0].rel,e),n=t.length(),s=ne[0].radius/n;t.divideScalar(n);let r=1;for(let o=1;o<ne.length;o++){let a=this.visuals[o];vs.subVectors(a.rel,e);let l=vs.length(),c=a.def.radius*(a.def.squash??1),h=vs.dot(t);if(h<=0||l<=c||h>n)continue;let d=Math.asin(c/l),f=Math.acos(K(h/l,-1,1));f>d+s||(r*=1-og(d/s,f/s))}return r}render(e,t,n,s,r,o){let a=this.renderer,l=this.scene,c=this.camera;a.info.reset();let h=l.children.filter(D=>D.userData.keep);l.children.length=0,l.children.push(this.stars.group,this.nebulae.group,...h);let d=this.visuals.map((D,U)=>({i:U,k:D.dist/D.def.radius})).filter(D=>this.visuals[D.i].def.kind==="rock"&&(D.k<30||D.i===this.gaze?.body&&D.k<400&&this.visuals[D.i].px>250)).sort((D,U)=>D.k-U.k).slice(0,2).map(D=>D.i);this.visuals.forEach((D,U)=>{D.surface&&!d.includes(U)&&U!==this.home?.body&&D.dist/D.def.radius>45&&this.closeSurface(U)});let f=this.insideOf;if(this.home&&ne[this.home.body].kind==="rock"&&this.home.rel.length()<ne[this.home.body].radius*3){let D=this.openSurface(this.home.body);D.detail=this.quality.detail,D.gaze=null,D.update(this.home.rel,e.rot[this.home.body],n)}let u=!!this.gaze?.only,v=-1,x=.006;f<0&&!u&&this.visuals.forEach((D,U)=>{D.def.air&&D.def.radius/D.dist>x&&(x=D.def.radius/D.dist,v=U)});let m=this.airBody=v>=0?ne[v]:null;this.air.use(a,m);let p=this.post.air.u,g=f<0?this.sunSeen(r):0;if(this.sunHere.copy(this.sunTint).multiplyScalar(g),this.air.uniforms.uSunSize.value=K(ne[0].radius/this.visuals[0].dist,1e-4,.2),p.uFog.value.w=0,m){let D=this.visuals[v],U=this.air.uniforms;U.uAirCenter.value.copy(D.rel).multiplyScalar(.001);let H=D.dist<m.radius+m.air.top;U.uAir.value.w=H?Math.max(this.moonShade(v,r),.004):1,yr.copy(e.rot[v]);let V=At.set(0,1,0).applyQuaternion(yr),j=m.squash??1;p.uPole.value.set(V.x,V.y,V.z,1/j-1),p.uToBody.value.setFromMatrix4(sg.makeRotationFromQuaternion(yr)).transpose(),p.uSun.value.copy(D.sun),p.uSunE.value.setScalar(D.energy),p.uOvercast.value=m.id==="earth"?1:0,p.uTimeS.value=n%5e3;let ce=vs.copy(r).sub(D.rel),J=ce.length()-m.radius;if(J<m.air.top*1.5){let le=ce.normalize().dot(D.sun);this.air.sunlight(m,J,le,U.uSunSize.value,lt),this.sunHere.multiply(lt)}if(m.kind==="gas"){let le=this.dayAt(D,vs.copy(D.rel).negate(),m),$=1-K((D.dist-this.rim(v,e))/(m.air.scaleHeight*.8),0,1);p.uFog.value.set(le.x,le.y,le.z,$*$)}if(m.deck){let le=Math.exp(-(((D.dist-m.radius-m.deck.height)/5e3)**2)),$=K(At.copy(D.rel).normalize().dot(D.sun)*-1+.1,.01,1);lt.set(m.deck.color).multiplyScalar(D.energy*.25*$),p.uFog.value.set(lt.r,lt.g,lt.b,le)}}if(this.visuals.forEach((D,U)=>{if(U===0)return;if(u){this.stars.setDot(U,At.set(0,0,1),lt,0);return}let H=D.def;D.px>2&&this.prepare(U);let V=D.px>.6,j=e.pos[U].length()/149597870700,ce=-At.copy(D.rel).normalize().dot(D.sun),J=K((1+ce)/2,5e-4,1)**1.4,le=-26.74+5*Math.log10(j)-2.5*Math.log10(Math.max(1e-30,H.albedo*(H.radius/D.dist)**2*J));lt.set(H.color);let $=.3*lt.r+.5*lt.g+.2*lt.b;if(this.stars.setDot(U,At,lt.multiplyScalar(1/$),Gh(le)*(1-K((D.px-.6)/.9,0,1))),!V)return;let ue=d.includes(U)&&D.px>14;if(D.giant){D.giant.update(D.rel,e.rot[U],this.time),D.giant.u.uSun.value.copy(D.sun),D.giant.u.uSunE.value.setScalar(D.energy),D.giant.u.uSunAng.value=ne[0].radius/e.pos[U].length(),this.blockers(U,D.giant.u.uBlock.value),l.children.push(D.giant.mesh),H.id==="saturn"&&(this.rings.update(D.rel,e.rot[U]),this.rings.u.uSun.value.copy(D.sun),this.rings.u.uSunE.value.setScalar(D.energy),l.children.push(this.rings.mesh));return}let xe=D.shared;this.light(U,xe,e);let we=D.dist-H.radius,se=H.deck&&we>H.deck.height;if(D.deck&&se){let Ue=D.deck.shared,nt=H.radius+H.deck.height;for(let Tt of["uSun","uSunE","uRot"])Ue[Tt].value.copy(xe[Tt].value);if(Ue.uBlock.value=xe.uBlock.value,D.deck.mesh.matrixWorld.compose(D.rel,e.rot[U],At.set(nt,nt,nt)),l.children.push(D.deck.mesh),we>H.deck.height*3)return}ue&&this.openSurface(U);let Ne=this.home?.body===U?null:D.surface,pt=this.gaze?.body===U?this.gaze:null;Ne&&(Ne.detail=this.quality.detail*K(60/c.fov,1,pt?1e5:3),Ne.gaze=pt?{dir:pt.dir,spread:pt.spread,base:this.quality.detail}:null,Ne.paintOn=H.id==="earth"&&this.onlineEarth,Ne.update(D.rel,e.rot[U],n),H.patches&&this.choosePatches(D,Ne)),Ne?.ready?se||l.children.push(Ne.group):se||(D.globe.matrixWorld.compose(D.rel,e.rot[U],At.set(H.radius,H.radius,H.radius)),l.children.push(D.globe))}),this.blind)return;if(f>=0){let D=this.visuals[f],U=At.copy(D.rel).negate().applyQuaternion(yr.copy(e.rot[f]).invert()).clone(),H=this.dayAt(D,At.copy(D.rel).negate(),D.def),V=lt.set(D.def.color);this.deep.update(D.def,U,this.depth,e.rot[f],H.set(H.x/Math.max(V.r,.01),H.y/Math.max(V.g,.01),H.z/Math.max(V.b,.01)),n,this.storm,t),l.children.length=0,l.children.push(this.deep.mesh,...h)}let _=this.visuals[0],S=this.gaze?.body===0&&this.gaze.filter,w=this.gaze?.star;if(this.sun.update(_.rel,_.def.radius,e.rot[0],this.time,this.storm,At.set(1,0,0).applyQuaternion(c.quaternion),vs.set(0,1,0).applyQuaternion(c.quaternion),2*Math.tan(c.fov*Math.PI/360)/a.domElement.height,S,this.sunTint,He[e.home].T),w){let D=ci(He[0].T,rg),U=ci(w.T,lt),H=(V,j)=>Math.pow(V/j,1.7)*w.share;U.setRGB(H(U.r,D.r),H(U.g,D.g),H(U.b,D.b)),this.sun.update(w.rel,w.radius,yr.setFromAxisAngle(vs.set(.6,.8,0),w.turn),this.time,this.storm,At.set(1,0,0).applyQuaternion(c.quaternion),new T(0,1,0).applyQuaternion(c.quaternion),2*Math.tan(c.fov*Math.PI/360)/a.domElement.height,!0,U,w.T)}(w||f<0&&!u)&&l.children.push(this.sun.group);let b=this.visuals[d[0]??-1],y=b?.surface,M=this.shadows.scene.children.filter(D=>D.userData.keep);this.shadows.scene.children.length=0,this.shadows.scene.children.push(...M),!!y&&y.ready&&b.dist-b.def.radius<72e3?(this.shadows.scene.children.push(y.shadowGroup),this.shadows.render(a,At.copy(b.rel).normalize().dot(b.sun)<.12,b.sun,y.eye,e.rot[d[0]],r)):this.shadows.render(a,g>0,this.sunDir,At.set(0,0,0),yr.identity(),r,!0),this.lightSolids(r,m);let C=Math.tan(c.fov*Math.PI/360),L=C*c.aspect,k=this.post.view;this.stars.update(e,At.copy(this.visuals[0].rel).negate().clone(),c.quaternion,L,C,a.domElement.height,this.beta,this.gaze?.deep??null),k.uRight.value.set(1,0,0).applyQuaternion(c.quaternion).multiplyScalar(L),k.uUp.value.set(0,1,0).applyQuaternion(c.quaternion).multiplyScalar(C),k.uFwd.value.set(0,0,-1).applyQuaternion(c.quaternion),k.uNear.value=c.near,k.uFar.value=c.far,k.uLogDepth.value=a.capabilities.logarithmicDepthBuffer?2/(Math.log(c.far+1)/Math.LN2):0;let N=this.gaze?.deep??{right:new T(1,0,0).applyQuaternion(c.quaternion),up:new T(0,1,0).applyQuaternion(c.quaternion),look:k.uFwd.value,tanX:L,tanY:C,ship:At.copy(this.visuals[0].rel).multiplyScalar(-1/Mt).add(He[e.home].at).clone()};this.nebulae.group.visible=f<0,f<0&&this.nebulae.update(N,a.domElement.height,this.gaze?this.quality.steps*3:this.quality.steps,this.gaze?1:0,this.beta,n),a.setRenderTarget(this.post.scene),a.clear(!0,!0,!1),a.render(l,c);let B=this.post.final.u,G=this.post.exposure;if(G.uLim.value.y=S?.7:u?5-4.3*(w?.dark??0):f<0?5/(1+10*ne[0].radius/_.dist):5,At.copy(this.sunDir).applyQuaternion(yr.copy(c.quaternion).invert()),At.z<0&&f<0&&!S&&!u){let D=.5-At.x/At.z/L/2,U=.5-At.y/At.z/C/2,H=Math.tan(Math.min(1.4,ne[0].radius/_.dist))/2,V=this.sunHere,j=Math.max(V.r,V.g,V.b),ce=K(1.6-2*Math.max(Math.abs(D-.5),Math.abs(U-.5)),0,1),J=m?K(1-(this.visuals[v].dist-m.radius)/(m.air.scaleHeight*3.2),0,1)*K(m.air.density*4,0,1):0,le=_.def.radius/_.dist;B.uFlare.value.set(D,U,ce*(j>0?1:0)*K(Math.pow(.00465/le,-.35),.25,1.4)*K(1.2-le*9,0,1)*(.35+.65*(1-J))*(1-En(1.6,4,Math.log10(this.sunFar))),Math.max(.02,1-J*1.15)*K(.03/le,.05,1)),B.uFlareC.value.set(V.r,V.g*.96,V.b*.9),G.uSunAt.value.set(D,U,H/L,H/C),G.uSunFar.value=Math.min(_.dist*.5,1e19)}else B.uFlare.value.z=0,G.uSunAt.value.w=0;B.uFx.value.set(c.aspect,.055,n%10),this.post.finish(a,t,s,o)}rim(e,t){let n=this.visuals[e],s=new T().copy(n.rel).applyQuaternion(new Be().copy(t.rot[e]).invert()).divideScalar(-n.dist).y,r=n.def.squash??1;return n.def.radius/Math.sqrt(1-s*s+s*s/(r*r))}dayAt(e,t,n){let s=K(t.normalize().dot(e.sun)*.9+.08,.004,1)*e.energy*.28;return lt.set(n.color),PS.set(lt.r,lt.g,lt.b).multiplyScalar(s)}lightSolids(e,t){let n=this.solid,s=1,r=0;this.visuals.forEach((c,h)=>{if(h===0)return;let d=c.def.radius/vs.subVectors(c.rel,e).length();d>r&&(r=d,s=h)}),r=Math.min(1,r);let o=this.visuals[s],a=o.def;n.uSunDir.value.copy(this.sunDir),n.uSunLight.value.copy(this.sunHere).multiplyScalar(this.energyHere),n.uSunRaw.value.copy(this.sunTint).multiplyScalar(this.energyHere),n.uUp.value.subVectors(e,o.rel).normalize(),lt.set(a.color),n.uGround.value.copy(lt).multiplyScalar(a.albedo*1.1/Math.max(.05,.3*lt.r+.5*lt.g+.2*lt.b)),n.uAround.value.setRGB(.8,.9,1.1).multiplyScalar(.035*En(1.8,3.2,Math.log10(this.sunFar)));let l=K((ne[0].radius/this.visuals[0].dist-.1)/.6,0,1);if(l>0&&n.uAround.value.setRGB(.5,.24,.09).multiply(this.sunTint).multiplyScalar(l),n.uLampOn.value>0&&n.uAround.value.addScalar(.16*n.uLampOn.value),this.insideOf>=0){let c=this.deep.light;n.uAround.value.setRGB(c.x,c.y,c.z).multiplyScalar(1.5),n.uUp.value.subVectors(e,this.visuals[this.insideOf].rel).normalize(),n.uSunDir.value.copy(n.uUp.value).negate(),n.uSunLight.value.setRGB(c.x,c.y,c.z).multiplyScalar(1.4),n.uSunRaw.value.setScalar(0),n.uCap.value.set(1,0,0,0);return}n.uCap.value.set(Math.sqrt(Math.max(0,1-r*r)),r*r,t===a&&o.dist<a.radius+(a.air?.top??0)?1:0,this.shadows.enabled?1:0)}moonShade(e,t){let n=1,s=this.visuals[0].rel,r=s.length();for(let o=1;o<ne.length;o++){if(o===e||ne[o].parent!==ne[e].id&&ne[e].parent!==ne[o].id)continue;let a=this.visuals[o],l=At.subVectors(a.rel,t).length(),c=a.def.radius/l,h=ne[0].radius/r,d=At.angleTo(s);At.dot(s)<=0||d>c+h||(n*=1-og(c/h,d/h))}return n}light(e,t,n){let s=this.visuals[e];t.uRot.value.setFromMatrix4(sg.makeRotationFromQuaternion(n.rot[e])),t.uSun.value.copy(s.sun),t.uSunE.value.setScalar(s.energy),t.uTime.value=this.time%3600,t.uSunAng.value=ne[0].radius/n.pos[e].length(),this.blockers(e,t.uBlock.value);let r=s.def.parent?dt[s.def.parent]:0;if(t.uShineE.value.set(0,0,0),r>0){let o=this.visuals[r],a=At.subVectors(o.rel,s.rel),l=a.length();a.divideScalar(l);let c=K((1-a.dot(o.sun))/2,0,1)**1.5,h=s.energy*o.def.albedo*(o.def.radius/l)**2*c*.67;t.uShine.value.copy(a),lt.set(o.def.color),t.uShineE.value.set(lt.r,lt.g,lt.b).multiplyScalar(h*2)}t.uOwnAir.value=this.airBody===s.def?1:0}choosePatches(e,t){let n=Math.asin(K(t.eye.y/t.eye.length(),-1,1))*57.29578,s=Math.atan2(-t.eye.z,t.eye.x)*57.29578,r=e.shared,o=r.uPatchOn.value,a=(e.def.patches??[]).filter(l=>this.patchTex.get(l)?.userData.ok).map(l=>{let c=po[l].rect,h=(c[0]+c[2])/2,d=(c[1]+c[3])/2,f=Math.max(Math.abs(s-h)/(c[2]-c[0]),Math.abs(n-d)/(c[3]-c[1]));return{p:l,k:f,size:po[l].size}}).filter(l=>l.k<8).sort((l,c)=>l.k*l.size-c.k*c.size).slice(0,2).sort((l,c)=>c.size-l.size);o.x=o.y=0,a.forEach((l,c)=>{(c?r.tPatch1:r.tPatch0).value=this.patchTex.get(l.p),(c?r.uPatch1:r.uPatch0).value.fromArray(po[l.p].rect),c?o.y=1:o.x=1})}};var xr=[[-13.5,.05,-.42,-.52],[-13.3,.32,-.22,-.68],[-12.5,.82,.1,-.93],[-11.2,1.3,.52,-1.14],[-10.4,1.52,.8,-1.24],[-9.4,1.74,1.4,-1.33],[-8.4,1.9,1.9,-1.4],[-7.4,2.02,2.08,-1.45],[-5,2.2,2.08,-1.5],[-1,2.34,2,-1.5],[4,2.36,1.92,-1.5],[8,2.22,1.78,-1.4],[11,1.92,1.5,-1.12],[12.4,1.66,1.24,-.86]],yf=-13.5,IS=12.4,vf=IS-yf;function LS(i){let e=0;for(;e<xr.length-2&&xr[e+1][0]<i;)e++;let t=s=>xr[Math.max(0,Math.min(xr.length-1,s))],n=Math.max(0,Math.min(1,(i-xr[e][0])/(xr[e+1][0]-xr[e][0])));return[1,2,3].map(s=>{let r=t(e+1)[0]-t(e)[0],o=(t(e+1)[s]-t(e-1)[s])/(t(e+1)[0]-t(e-1)[0])*r,a=(t(e+2)[s]-t(e)[s])/(t(e+2)[0]-t(e)[0])*r,l=n*n,c=l*n;return(2*c-3*l+1)*t(e)[s]+(c-2*l+n)*o+(3*l-2*c)*t(e+1)[s]+(c-l)*a})}function DS(i,e,t=new T){let n=yf+e*vf,[s,r,o]=LS(n),a=(i-.25)*Math.PI*2,l=Math.cos(a),c=Math.sin(a),h=-.45+Math.max(0,r-1)*.12,d=c>=0,f=d?.86:.62,u=Math.sign(l)*Math.pow(Math.abs(l),d?.8:.72)*s;return t.set(u,h+Math.sign(c)*Math.pow(Math.abs(c),f)*(d?r-h:h-o),n)}function ug(i,e,t,n=!1){let s=new Float32Array((i+1)*(e+1)*3),r=new Float32Array((i+1)*(e+1)*2),o=[],a=new T;for(let c=0,h=0;c<=e;c++)for(let d=0;d<=i;d++,h++)t(d/i,c/e,a),a.toArray(s,h*3),r[h*2]=d/i,r[h*2+1]=c/e;for(let c=0;c<e;c++)for(let h=0;h<i;h++){let d=c*(i+1)+h;o.push(d,d+1,d+i+2,d,d+i+2,d+i+1)}let l=new st;if(l.setAttribute("position",new Ke(s,3)),l.setAttribute("uv",new Ke(r,2)),l.setIndex(o),l.computeVertexNormals(),n){let c=l.getAttribute("normal"),h=new T,d=new T;for(let f=0;f<=e;f++){let u=f*(i+1),v=u+i;h.fromBufferAttribute(c,u).add(d.fromBufferAttribute(c,v)).normalize(),c.setXYZ(u,h.x,h.y,h.z),c.setXYZ(v,h.x,h.y,h.z)}}return l}var NS=()=>ug(96,150,(i,e,t)=>DS(i,e*e*.25+e*.75,t),!0);function dg(){let i=NS(),e=i.getAttribute("uv");for(let t=0;t<e.count;t++){let n=e.getY(t);e.setY(t,n*n*.25+n*.75)}return new vn().add(i,{color:16777215}).build()}var kS=i=>2.6*(.2969*Math.sqrt(i)-.126*i-.3516*i*i+.2843*i**3-.1015*i**4),FS=[[1.5,-.62,-6.6,10.6,.62],[2.6,-.62,-2.6,10.6,.74],[4.1,-.6,.6,10.4,.66],[6.4,-.52,3.6,10.1,.4],[8.9,-.42,6.1,9.9,.2]],US=[[8.9,-.42,6.1,9.9,.2],[9.25,-.1,6.35,10,.2],[9.75,1.4,7.7,10.5,.15],[10.15,2.75,8.95,10.9,.08]];function lg(i,e){return ug(48,28,(t,n,s)=>{let r=n*(i.length-1),o=Math.min(i.length-2,Math.floor(r)),a=r-o,l=i[o].map((u,v)=>u+(i[o+1][v]-u)*a),c=t<.5,h=(1-Math.cos((c?1-t*2:t*2-1)*Math.PI))/2,d=kS(h)*l[4]*(c?-1:1)*.5,f=e?Math.min(1,n*2.2):0;s.set(l[0]-d*f,l[1]+d*(1-f),l[2]+(l[3]-l[2])*h)},!0)}var Q=(i=0,e=0,t=0,n=0,s=0,r=0,o=1,a=o,l=o)=>new Ce().compose(new T(i,e,t),new Be().setFromEuler(new Ui(n,s,r)),new T(o,a,l)),OS=new Ce().makeScale(-1,1,1),cg={color:14276818,rough:.42},La={color:1513499,rough:.62},br={color:9277590,rough:.32,metal:1},BS={color:14239759,rough:.4},$h={color:5591116,rough:.38,metal:1},hg=(i,e,t)=>new os([0,.08,.2,.4,.65,.85,1].map(n=>new Ae(i+(e-i)*Math.pow(n,.62),n*t)),40),fg=[{p:new T(0,.2,14.05),r:.98},{p:new T(-4.1,-.52,12.75),r:.62},{p:new T(4.1,-.52,12.75),r:.62}],xf=[new T(-1.05,-1.42,-8),new T(1.05,-1.42,-8),new T(-1.2,-1.42,7.6),new T(1.2,-1.42,7.6)];function pg(){let i=new vn,e=(r,o,a=new Ce)=>{i.add(r,o,a),i.add(r,o,OS.clone().multiply(a))},t=(r,o)=>{let a=zS(r,(l,c)=>o||l>.5?1:0,l=>Math.abs(l-.5)<.1);e(a[0],La),e(a[1],cg),e(a[2],{color:2829360,rough:.5})};t(lg(FS,!1),!1),t(lg(US,!0),!0),e(new Ee(5.4,.035,.05),{color:3487290,rough:.8},Q(5.8,-.4,9.15,0,.09,.03)),e(new Ee(.05,.03,1.2),{color:3487290,rough:.8},Q(6.4,-.41,9.6));let n=new os([[0,0],[.3,.12],[.58,.45],[.78,1.1],[.88,2.2],[.9,6],[.84,9],[.7,11]].map(r=>new Ae(r[0],r[1])),40);e(n,cg,Q(4.1,-.52,.9,Math.PI/2,0,0,1.05,1,.92)),e(new ze(.905,.905,.42,40,1,!0),BS,Q(4.1,-.52,4.2,Math.PI/2,0,0,1.06,1,.93)),e(new ze(.71,.86,1.1,40,1,!0),$h,Q(4.1,-.52,11.35,-Math.PI/2,0,0,1.05,1,.92)),e(new ze(.93,.93,7.2,24,1,!0,-Math.PI/2+.15,Math.PI-.3),La,Q(4.1,-.52,5.6,Math.PI/2,0,0,1.06,1,.95));let s=r=>({color:10470655,rough:1,glow:26*(r>.8?1:.9),lamp:1});i.add(hg(.42,.98,1.65),$h,Q(0,.2,12.4,Math.PI/2)),i.add(new ze(.4,.4,.02,32),s(1),Q(0,.2,12.5,Math.PI/2)),e(hg(.3,.62,1),$h,Q(4.1,-.52,11.75,Math.PI/2)),e(new ze(.29,.29,.02,32),s(.5),Q(4.1,-.52,11.82,Math.PI/2));for(let r of[.35,.65,.95])i.add(new oi(.42+.56*Math.pow(r,.62),.025,6,40),br,Q(0,.2,12.4+1.65*r));i.add(new ze(1,1,.1,40),La,Q(0,.2,12.38,Math.PI/2,0,0,1.62,1,1.02)),i.add(new oi(.5,.08,8,32),br,Q(0,.2,12.45)),i.add(new ze(.78,.9,.34,40),{color:12172221,rough:.4,metal:.6},Q(0,2.1,-4.4)),i.add(new oi(.62,.06,8,40),br,Q(0,2.28,-4.4,Math.PI/2)),i.add(new ze(.55,.55,.03,40),La,Q(0,2.27,-4.4));for(let r of xf)i.add(new ze(.36,.42,.16,28),$h,Q(r.x,r.y-.06,r.z)),i.add(new ze(.3,.3,.02,28),{color:10930431,rough:1,glow:14,lamp:2},Q(r.x,r.y-.145,r.z));for(let[r,o,a,l]of[[1.42,-.2,-10.6,0],[2.1,.7,9.6,0]])for(let c of[-.24,.24])e(new ze(.09,.06,.12,14),br,Q(r,o,a+c,0,l,-Math.PI/2+.25));return i.add(new Ee(.04,.42,.5),La,Q(0,2.2,1.2,-.35)),i.add(new ze(.012,.022,.9,8),br,Q(.42,-.5,-13.3,Math.PI/2)),i.add(new Ee(.05,.1,.34),{color:1113936,glow:9},Q(9.32,-.1,7.1)),i.add(new Ee(.05,.1,.34),{color:16717832,glow:9},Q(-9.32,-.1,7.1)),e(new Ee(.04,.12,.2),{color:16777215,glow:30,lamp:3},Q(10.18,2.62,10.4)),i.add(new Ee(.16,.05,.16),{color:16719888,glow:24,lamp:3},Q(0,2.02,4)),i.build()}function zS(i,e,t){let n=i.index,s=i.getAttribute("uv"),r=[[],[],[]];for(let o=0;o<n.count;o+=3){let a=n.getX(o),l=n.getX(o+1),c=n.getX(o+2),h=(s.getX(a)+s.getX(l)+s.getX(c))/3,d=(s.getY(a)+s.getY(l)+s.getY(c))/3;r[t(h)?2:e(h,d)].push(a,l,c)}return r.map(o=>{let a=i.clone();return a.setIndex(o),a})}function mg(i){let e=new vn,t=i?2:1.62,n=i?.45:.33,s={color:1710619,rough:.92},r=-t;e.add(new ze(.12,.12,t*.62,16),{color:15132386,rough:.35},Q(0,-t*.31,0)),e.add(new ze(.075,.075,t*.5,16),{color:14211806,rough:.12,metal:1},Q(0,-t*.75,0)),e.add(new ze(.045,.045,t*.85,10),{color:13619146,rough:.4},Q(0,-t*.36,t*.24,.62)),e.add(new Ee(.05,t*.3,.16),br,Q(0,-t*.66,-.13,.12)),e.add(new ze(.06,.06,i?.72:.5,12),br,Q(0,r,0,0,0,Math.PI/2));for(let o of[-1,1]){let a=o*(i?.27:.18),l=i?.26:.18;e.add(new os([[n*.55,-l/2],[n*.92,-l/2],[n,-l/3],[n,l/3],[n*.92,l/2],[n*.55,l/2]].map(c=>new Ae(c[0],c[1])),36),s,Q(a,r,0,0,0,Math.PI/2)),e.add(new ze(n*.56,n*.56,l*.8,24),{color:12106688,rough:.35,metal:1},Q(a,r,0,0,0,Math.PI/2))}if(!i)for(let o of[-1,1])e.add(new ze(.1,.07,.1,18),{color:16773848,glow:12},Q(o*.17,-.55,-.12,Math.PI/2-.15));return e.build()}var bf=[{hinge:new T(0,-1.1,-8.2),main:!1,fold:1.62},{hinge:new T(-4.1,-.6,4.6),main:!0,fold:-1.6},{hinge:new T(4.1,-.6,4.6),main:!0,fold:-1.6}];function gg(){let t=()=>{let p=document.createElement("canvas");return p.width=2048,p.height=4096,p},n=t(),s=t(),r=n.getContext("2d"),o=s.getContext("2d"),a=p=>p*2048,l=p=>(p-yf)/vf*4096,c=7,h=()=>(c=c*16807%2147483647)/2147483647;r.fillStyle="#e4e2db",r.fillRect(0,0,2048,4096),o.fillStyle="rgb(160,110,0)",o.fillRect(0,0,2048,4096);let d=[];for(let p=0;p<4096;)d.push(p),p+=120+h()*190;d.push(4096);for(let p=0;p<d.length-1;p++)for(let g=a(.2);g<a(.8);){let _=90+h()*190,S=214+h()*18;if(r.fillStyle=`rgb(${S},${S-1},${S-6})`,r.fillRect(g,d[p],_,d[p+1]-d[p]),o.fillStyle=`rgb(160,${96+h()*40},0)`,o.fillRect(g,d[p],_,d[p+1]-d[p]),r.strokeStyle="rgba(70,72,78,.55)",r.lineWidth=2,r.strokeRect(g,d[p],_,d[p+1]-d[p]),o.strokeStyle="rgb(60,190,0)",o.lineWidth=4,o.strokeRect(g,d[p],_,d[p+1]-d[p]),h()>.55){r.fillStyle="rgba(60,62,66,.5)";for(let w=10;w<_-8;w+=16)r.fillRect(g+w,d[p]+7,3,3),r.fillRect(g+w,d[p+1]-10,3,3)}g+=_}let f=p=>.245+.03*Math.exp(-p/330)+.012*Math.sin(p/4096*5),u=34;for(let p=0;p<4096;p+=u)for(let g=-u;g<2048+u;g+=u){let _=(g+(p/u&1)*u/2)/2048;if(Math.min(Math.abs(_),Math.abs(1-_))>f(p)&&p>70)continue;let w=20+h()*14+(h()>.96?12:0);r.fillStyle=`rgb(${w},${w},${w+2})`,r.fillRect(_*2048,p,u,u),o.fillStyle=`rgb(150,${150+h()*40},0)`,o.fillRect(_*2048,p,u,u),r.strokeStyle="rgba(105,105,108,.45)",r.lineWidth=1.2,r.strokeRect(_*2048,p,u,u),o.strokeStyle="rgb(70,220,0)",o.lineWidth=2.5,o.strokeRect(_*2048,p,u,u)}for(let p=0;p<260;p++){let g=h()*2048,_=h()*4096*.8,S=120+h()*700,w=r.createLinearGradient(0,_,0,_+S);w.addColorStop(0,`rgba(50,40,30,${h()*.07})`),w.addColorStop(1,"rgba(50,40,30,0)"),r.fillStyle=w,r.fillRect(g,_,4+h()*26,S)}for(let p of[0,1]){let g=_=>a(p?1-_:_);r.fillStyle="#d64a12",r.beginPath(),r.moveTo(g(.318),l(-9.6)),r.lineTo(g(.33),l(-9.6)),r.lineTo(g(.345),l(6)),r.lineTo(g(.41),l(12.4)),r.lineTo(g(.36),l(12.4)),r.lineTo(g(.322),l(6)),r.closePath(),r.fill()}let v=(p,g,_,S,w,b="#22252a")=>{r.save(),r.translate(a(w?1-g:g),l(_)),r.rotate(w?Math.PI/2:-Math.PI/2),r.scale(1,-1),r.scale(4096/vf/158,2048/13.2/158),r.font=`700 ${S}px "B612", "Segoe UI", sans-serif`,r.textAlign="center",r.textBaseline="middle",r.fillStyle=b,r.fillText(p,0,0),r.restore()};for(let p of[!1,!0])v("PETREL",.375,-3.2,118,p),v("SV-01",.38,8.4,62,p),v("RESCUE",.3,-6.9,20,p,"#b83c0c");for(let p of[0,1]){let g=w=>a(p?1-w:w),_=Math.min(g(.288),g(.372)),S=Math.abs(g(.372)-g(.288));r.strokeStyle="#3c3f45",r.lineWidth=5,r.beginPath(),r.roundRect(_,l(-7.35),S,l(-6.35)-l(-7.35),26),r.stroke(),o.strokeStyle="rgb(20,200,0)",o.lineWidth=7,o.beginPath(),o.roundRect(_,l(-7.35),S,l(-6.35)-l(-7.35),26),o.stroke()}let x=(p,g,_)=>{for(let S of[0,1])for(let[w,b]of[[r,g],[o,_?"rgb(150,120,0)":"rgb(130,8,0)"]])w.beginPath(),p.forEach(([y,M],P)=>w[P?"lineTo":"moveTo"](a(S?1-y:y),l(M))),w.closePath(),w.fillStyle=b,w.fill(),_&&(w.strokeStyle=b,w.lineWidth=_,w.lineJoin="round",w.stroke())};x([[.5,-10.55],[.42,-10.42],[.33,-9.75],[.325,-8.05],[.4,-8],[.5,-8.35]],"#141518",22),x([[.494,-10.42],[.43,-10.3],[.405,-9],[.494,-8.75]],"#07090c",0),x([[.42,-10.25],[.352,-9.72],[.348,-9],[.393,-8.95]],"#07090c",0),x([[.386,-8.75],[.347,-8.78],[.345,-8.2],[.39,-8.17]],"#07090c",0);let m=(p,g)=>{let _=new tr(p);return _.flipY=!1,_.anisotropy=8,_.colorSpace=g?Yt:Yn,_.wrapS=1e3,_};return{map:m(n,!0),surf:m(s,!1)}}var Jh={x:0,y:1.02,z:-8.05},Da={color:3356477,rough:.72},vo={color:1776928,rough:.85},_r={color:10132632,rough:.7},Yh={color:10396328,rough:.35,metal:1};function Na(i,e,t,n,s,r){let o=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],a=Math.hypot(o[0],o[1],o[2]),l=Math.atan2(o[0],o[2]),c=-Math.asin(o[1]/a),h=Q((e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2).multiply(new Ce().makeRotationY(l)).multiply(new Ce().makeRotationX(c));i.add(new Ee(n,s,a),r,h)}function VS(){let i=new vn,e=[[-1.02,.62,-6.9],[-1.02,.6,-8.35],[-.86,.55,-9.15],[-.42,.52,-9.62],[.42,.52,-9.62],[.86,.55,-9.15],[1.02,.6,-8.35],[1.02,.62,-6.9]],t=[[-.78,1.62,-6.9],[-.74,1.62,-7.95],[-.62,1.58,-8.45],[-.34,1.52,-8.78],[.34,1.52,-8.78],[.62,1.58,-8.45],[.74,1.62,-7.95],[.78,1.62,-6.9]];for(let n=0;n<7;n++)Na(i,e[n],e[n+1],.11,.08,_r),Na(i,t[n],t[n+1],.1,.09,_r);for(let n of[1,2,3,4,5,6])Na(i,e[n],t[n],n===3||n===4?.05:.075,.05,_r);for(let n of[1,2,3,4,5,6])Na(i,e[n],t[n],n===3||n===4?.028:.045,.075,vo);i.add(new Ee(1.56,.05,1.95),_r,Q(0,1.67,-7.85,.02)),i.add(new Ee(2.3,2.6,.06),_r,Q(0,.4,-6.88)),i.add(new Ee(2.3,.05,3),vo,Q(0,-.45,-8.2));for(let n of[-1,1]){i.add(new Ee(.06,1.1,1.6),_r,Q(n*1.07,.06,-7.6)),i.add(new Ee(.06,1.1,1.15),_r,Q(n*.98,0,-8.75,0,n*.28)),i.add(new Ee(.4,.5,1.5),Da,Q(n*.82,0,-7.85)),i.add(new Ee(.36,.02,1.42),vo,Q(n*.82,.26,-7.85));for(let s=0;s<18;s++){let r=n*(.72+s%3*.1),o=-8.4+Math.floor(s/3)*.17;s*7%5<2?i.add(new ze(.018,.022,.035,14),Yh,Q(r,.285,o)):i.add(new Ee(.055,.02,.04),{color:[16756816,8246176,14673642][s%3],rough:.5,glow:.35},Q(r,.275,o))}}i.add(new Ee(1.86,.03,.62),vo,Q(0,.605,-9.24,-.16)),i.add(new Ee(1.86,.05,.05),vo,Q(0,.655,-8.94)),i.add(new Ee(1.8,.5,.05),Da,Q(0,.425,-9.03,-.3)),i.add(new Ee(1.74,.08,.3),Da,Q(0,.15,-8.82,.1));for(let n=0;n<22;n++){let s=-.8+n*.076;i.add(new Ee(.03,.012,.05),{color:n%5===0?16751164:13620956,rough:.5,glow:n%5===0?.6:.18},Q(s,.198,-8.78,.1))}i.add(new Ee(.34,.5,.9),Da,Q(0,-.18,-8.55)),i.add(new Ee(.62,.05,.7),Da,Q(0,1.63,-8.2,.1));for(let n=0;n<35;n++){let s=-.24+n%7*.08,r=-8.45+Math.floor(n/7)*.12;i.add(new Ee(.035,.02,.035),{color:[14673642,8246176,16756816][n*5%3],rough:.5,glow:n*11%4?.12:.7},Q(s,1.6,r,.1))}for(let n of[-1,1])Na(i,[n*.52,1.5,-8.5],[n*.6,1.52,-7.5],.025,.025,Yh);return i.build()}function GS(){let i=new vn;return i.add(new ze(.05,.065,.05,20),vo,Q(0,.02,0)),i.add(new ze(.012,.014,.12,12),Yh,Q(0,.08,0)),i.add(new ze(.02,.024,.13,16),{color:1316118,rough:.6},Q(0,.19,0)),i.add(new Ut(.027,18,12),{color:1316118,rough:.5},Q(0,.262,-.006,0,0,0,1,.9,1.25)),i.add(new ze(.007,.007,.012,10),{color:13777438,rough:.4},Q(.008,.288,0)),i.build()}function HS(){let i=new vn;return i.add(new Ee(.022,.16,.03),Yh,Q(0,.08,0)),i.add(new ze(.024,.024,.11,18),{color:1316118,rough:.55},Q(0,.17,0,0,0,Math.PI/2)),i.add(new ze(.0245,.0245,.02,18),{color:14239759,rough:.45},Q(0,.17,0,0,0,Math.PI/2)),i.build()}var vg={w:1536,h:384},Kh=class{parts;canvas=document.createElement("canvas");ink;tex;inside=new Fe(.02,.022,.026);m=new Ce;base={stick:Q(.74,.27,-8.32),lever:Q(-.72,.27,-8.3)};glow=new Te(1,0,0,0);constructor(e){this.canvas.width=vg.w,this.canvas.height=vg.h,this.ink=this.canvas.getContext("2d"),this.tex=new tr(this.canvas),this.tex.colorSpace=Yt,this.tex.anisotropy=8;let t=di(e,{inside:this.inside,glow:this.glow,both:!0}),n=new vn,s=new Ee(1.7,.36,.004),r=s.getAttribute("uv");for(let a=0;a<r.count;a++)(a<16||a>19)&&r.setXY(a,0,0);n.add(s,{color:16777215,rough:.12,glow:1},Q(0,.445,-8.997,-.3));let o=di(e,{inside:this.inside,glow:this.glow});o.uniforms.tScreen={value:this.tex},o.fragmentShader=o.fragmentShader.replace("uniform vec4 uGlow;","uniform vec4 uGlow; uniform sampler2D tScreen;").replace("vec3 base = vTint;","vec3 base = vec3(.012);").replace("col += vTint * vSurf.z * gl;","vec3 px = texture(tScreen, vUv).rgb; col += px * uGlow.x * .9;"),this.parts=[new Fn(VS(),t),new Fn(GS(),t),new Fn(HS(),t),new Fn(n.build(),o)]}touch(){this.tex.needsUpdate=!0}update(e,t,n){this.glow.x=.05+n,this.inside.setRGB(.13,.137,.15).multiplyScalar(.05+n),this.parts[0].place(e),this.parts[3].place(e),this.parts[1].place(this.m.copy(e).multiply(this.base.stick).multiply(Q(0,0,0,t.pitch*.28,-t.yaw*.3,-t.roll*.3))),this.parts[2].place(this.m.copy(e).multiply(this.base.lever).multiply(Q(0,0,0,.5-t.throttle*1)))}show(e){for(let t of this.parts)t.show(e,e)}};var ka=`
precision highp float;
uniform sampler2D tDepth; uniform vec2 uRes; uniform float uTime;
${Ma}
${Zt}
// 1 in front of what is already drawn, fading softly where the two meet
float clear_(float z, float soft){ float d = viewDepth(texture(tDepth, gl_FragCoord.xy / uRes).r); return clamp((d - z) / soft, 0., 1.); }
`,Zh=class{scene=new is;view;flames=[];plasma;dust;streaks;fire;m=new Ce;q=new Be;v=new T;s=new T;constructor(e,t,n){this.view={...e,uRes:{value:new Ae(1,1)},uTime:{value:0}},this.scene.matrixWorldAutoUpdate=!1;let s=new ze(1,1,1,40,40,!0);s.translate(0,.5,0).rotateX(Math.PI/2);let r=()=>new je({glslVersion:ut,transparent:!0,depthTest:!1,depthWrite:!1,blending:cn,side:Gt,uniforms:{...this.view,uP:{value:new Te},uC:{value:new T}},vertexShader:"uniform vec4 uP; out vec3 vN, vW; out float s; void main(){ s = position.z; float wide = mix(1. + .5 * s - 1.4 * s * s, 1. + 3.6 * pow(s, .72), uP.y); vec3 p = vec3(position.xy * max(wide, .02), position.z); vec4 w = modelMatrix * vec4(p, 1.); vW = w.xyz; vN = mat3(modelMatrix) * vec3(position.xy, 0.); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`${ka}
      uniform vec4 uP; /* power, vacuum 0-1, seed, length in radii */ uniform vec3 uC; in vec3 vN, vW; in float s; out vec4 frag;
      void main(){ float f = abs(dot(normalize(vN), normalize(vW))); float z = -(viewMatrix * vec4(vW, 1.)).z;
        float n = vnoise(vec3(vN.xy * .7, s * 9. - uTime * 26. + uP.z)) * .5 + .75;
        float core = pow(f, mix(3.2, 2.6, uP.y)) * n;
        float fall = pow(1. - s, mix(1.4, 3.4, uP.y)) * smoothstep(0., mix(.015, .05, uP.y), s);
        float rings = mix(1. + 1.5 * pow(.5 + .5 * cos(s * uP.w * 2.4), 6.) * (1. - s), 1., uP.y);
        vec3 c = mix(uC, vec3(1., .95, .9), clamp(core * fall * 1.4 * (1. - uP.y * .7), 0., 1.));
        frag = vec4(c * core * fall * rings * uP.x * mix(7., .8, uP.y) * clear_(z, .6), 1.); }`});for(let m of fg)this.flames.push({mesh:this.own(new Je(s,r())),at:m.p,r:m.r*.9,main:!0});for(let m of xf)this.flames.push({mesh:this.own(new Je(s,r())),at:m.clone().setY(m.y-.2),r:.29,main:!1});let o=new st,a=[t,n].map(m=>m.getAttribute("position")),l=[t,n].map(m=>m.getAttribute("normal")),c=a[0].count,h=new Float32Array((c+a[1].count)*3),d=new Float32Array(h.length);h.set(a[0].array),h.set(a[1].array,c*3),d.set(l[0].array),d.set(l[1].array,c*3),o.setAttribute("position",new Ke(h,3)),o.setAttribute("normal",new Ke(d,3)),o.setIndex([...Array.from(t.index.array),...Array.from(n.index.array,m=>m+c)]),this.plasma=this.own(new Je(o,new je({glslVersion:ut,transparent:!0,depthTest:!1,depthWrite:!1,blending:cn,side:Gt,uniforms:{...this.view,uFlow:{value:new T},uHot:{value:0}},vertexShader:`${Zt} uniform vec3 uFlow; uniform float uHot, uTime; out vec3 vN, vW; out float vT, vF; void main(){ float lee = clamp(.35 - dot(normal, uFlow) * -1., 0., 1.); float n = hash13(floor(position * 3.) + floor(uTime * 24.)); vT = lee * (.35 + n); vF = max(-dot(normal, uFlow), 0.); vec3 p = position + normal * .12 - uFlow * -1. * vT * 15. * uHot; vec4 w = modelMatrix * vec4(p, 1.); vW = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`${ka} uniform float uHot; in vec3 vN, vW; in float vT, vF; out vec4 frag; void main(){ float z = -(viewMatrix * vec4(vW, 1.)).z; float rim = 1. - abs(dot(normalize(vN), normalize(vW))); vec3 c = mix(vec3(1., .32, .07), vec3(1., .5, .75), clamp(vT, 0., 1.)); float a = vF * vF * (.35 + rim) + rim * exp(-vT * 2.2) * .16 * step(.01, vT); frag = vec4(c * a * uHot * 1.6 * clear_(z - .4, .5), 1.); }`}))),this.dust=this.own(new Je(new as(2,2).rotateX(-Math.PI/2),new je({glslVersion:ut,transparent:!0,depthTest:!1,depthWrite:!1,blending:zi,side:Gt,uniforms:{...this.view,uDust:{value:new Te}},vertexShader:"out vec2 q; out vec3 vW; void main(){ q = position.xz; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`${ka} uniform vec4 uDust; in vec2 q; in vec3 vW; out vec4 frag; void main(){ float r = length(q), z = -(viewMatrix * vec4(vW, 1.)).z; vec2 d = q / max(r, .001); float n = fbm(vec3(d * 5., r * 7. - uTime * 3.2)) * .8 + fbm(vec3(d * 13., r * 16. - uTime * 6.)) * .4; float a = smoothstep(1., .25, r) * smoothstep(.02, .18, r) * smoothstep(.3, .85, n); frag = vec4(uDust.rgb, a * uDust.a * clear_(z, 2.5)); }`}))),this.fire=this.own(new Je(new Ut(1,48,32),new je({glslVersion:ut,transparent:!0,depthTest:!1,depthWrite:!1,blending:cn,uniforms:{...this.view,uAge:{value:0}},vertexShader:`${Zt} uniform float uAge; out vec3 vN, vW, vP; void main(){ vP = position; vec3 p = position * (.75 + .5 * fbm(position * 3. + uAge * 2.)); vec4 w = modelMatrix * vec4(p, 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`${ka} uniform float uAge; in vec3 vN, vW, vP; out vec4 frag; void main(){ float f = abs(dot(vN, normalize(vW))), n = fbm(vP * 4. + uAge * 3.); vec3 c = mix(vec3(1., .16, .03), vec3(1., .8, .45), smoothstep(.35, .8, n + (1. - uAge) * .4)); frag = vec4(c * smoothstep(uAge * .75, 1., n + .35) * f * pow(1. - uAge, 1.4) * 14. * clear_(-(viewMatrix * vec4(vW, 1.)).z, 6.), 1.); }`})));let f=420,u=new Float32Array(f*6),v=new Float32Array(f*2);for(let m=0;m<f;m++){let p=[Math.random(),Math.random(),Math.random()];u.set([...p,...p],m*6),v[m*2+1]=1}let x=new st;x.setAttribute("position",new Ke(u,3)),x.setAttribute("end",new Ke(v,1)),this.streaks=new er(x,new je({glslVersion:ut,transparent:!0,depthTest:!1,depthWrite:!1,blending:cn,uniforms:{...this.view,uShift:{value:new T},uTrail:{value:new T},uBox:{value:60},uInk:{value:new Te}},vertexShader:"in float end; uniform vec3 uShift, uTrail; uniform float uBox; out float a; out vec3 vW; void main(){ vec3 p = (fract(position + uShift) - .5) * uBox; float d = length(p); a = smoothstep(.5, .25, d / uBox) * smoothstep(3., 12., d) * (1. - end * .9); p += uTrail * end; vW = p; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }",fragmentShader:`${ka} uniform vec4 uInk; in float a; in vec3 vW; out vec4 frag; void main(){ frag = vec4(uInk.rgb * uInk.a * a * clear_(-(viewMatrix * vec4(vW, 1.)).z, 1.), 1.); }`})),this.own(this.streaks)}own(e){return e.frustumCulled=!1,e.matrixAutoUpdate=!1,e.matrixWorldAutoUpdate=!1,this.scene.add(e),e}shift=new T;update(e,t){this.view.uTime.value=t.time%1e3;let n=Math.max(0,Math.min(1,1-t.pressure/45));for(let l of this.flames){let c=l.main?t.main:t.lift,h=c>.02&&t.own;if(l.mesh.visible=h,!h)continue;let d=l.mesh.material,f=(l.main?7+9*c:3.2+2.5*c)*(1+n*.6)*(t.boost&&l.main?1.35:1)*l.r*(1+.04*Math.sin(t.time*61));this.q.setFromAxisAngle(this.s.set(1,0,0),l.main?0:Math.PI/2),l.mesh.matrixWorld.copy(e).multiply(this.m.compose(l.at,this.q,this.s.set(l.r,l.r,f))),d.uniforms.uP.value.set((.25+c)*(l.main?1:.55),n,l.at.x*3+l.at.z,f/l.r),t.cruise?d.uniforms.uC.value.set(...t.drive==="star"?[.45,1,.75]:t.drive==="super"?[1,.35,.8]:t.drive==="fast"?[.6,.4,1]:[.25,.75,1]):d.uniforms.uC.value.set(.3,.5,1)}let s=this.plasma.material;if(this.plasma.visible=t.heat>.01&&t.own,this.plasma.matrixWorld.copy(e),s.uniforms.uFlow.value.copy(t.flow).negate(),s.uniforms.uHot.value=Math.min(1.6,t.heat),this.dust.visible=!!t.ground&&t.lift>.05&&t.ground.height<32,t.ground&&this.dust.visible){let l=t.ground,c=(1-l.height/32)*Math.min(1,t.lift*1.6),h=10+24*c;this.dust.matrixWorld.compose(this.v.copy(l.below).addScaledVector(l.up,.5),this.q.setFromUnitVectors(this.s.set(0,1,0),l.up),this.s.set(h,h,h)),this.dust.material.uniforms.uDust.value.set(l.color.x,l.color.y,l.color.z,c*.85)}if(this.fire.visible=t.blast>0,t.blast>0){let l=1-t.blast,c=8+75*Math.sqrt(l);this.fire.matrixWorld.compose(t.at,this.q.identity(),this.s.set(c,c,c)),this.fire.material.uniforms.uAge.value=l}let r=this.streaks.material,o=Math.min(t.speed,4e3),a=Math.min(1,t.speed/60);this.streaks.visible=t.speed>4,this.v.copy(t.vel).normalize(),this.shift.addScaledVector(this.v,-Math.min(o,700)*t.dt/60);for(let l of["x","y","z"])this.shift[l]-=Math.floor(this.shift[l]);r.uniforms.uShift.value.copy(this.shift),r.uniforms.uTrail.value.copy(this.v).multiplyScalar(.12+Math.min(o,900)*.012),r.uniforms.uInk.value.set(.75,.85,1,a*.1*t.bright)}render(e,t,n){this.view.uRes.value.set(t.width,t.height),e.setRenderTarget(t),e.render(this.scene,n)}};var Qh=class{hull;rest;legs;cockpit;glow;matrix=new Ce;lights=new Te(1,0,0,0);inside=!1;one=new T(1,1,1);m=new Ce;constructor(e,t,n,s){let r=dg(),o=pg();this.hull=new Fn(r,di(e,{paint:gg(),glow:this.lights})),this.rest=new Fn(o,di(e,{glow:this.lights,both:!0}));let a=di(e,{glow:this.lights});this.legs=bf.map(l=>new Fn(mg(l.main),a)),this.cockpit=new Kh(e),this.glow=new Zh(t,r,o);for(let l of[this.hull,this.rest,...this.legs,...this.cockpit.parts])n.children.push(l.mesh),s.children.push(l.shadow)}update(e,t,n,s,r){this.matrix.compose(e,t,this.one);let o=s%1.3<.07||s%1.3>.16&&s%1.3<.21?1:0;this.lights.set(1,r.main,Math.max(r.lift,0),o),this.hull.place(this.matrix),this.rest.place(this.matrix),this.hull.show(!this.inside),this.rest.show(!this.inside);let a=n*n*(3-2*n);this.legs.forEach((l,c)=>{l.show(!this.inside&&n>.02);let h=bf[c];l.place(this.m.copy(this.matrix).multiply(Q(h.hinge.x,h.hinge.y+(1-a)*.3,h.hinge.z,(1-a)*h.fold)))}),this.cockpit.show(this.inside)}hide(e){for(let t of[this.hull,this.rest,...this.legs])t.show(!1,!e&&t.shadow.visible);e&&this.cockpit.show(!1)}};var jh=class{workers=[];queue=new Map;running=new Map;nextId=1;onSlopes=()=>{};onError=()=>{};constructor(e,t=Math.max(2,Math.min(5,(navigator.hardwareConcurrency||4)-1))){for(let n=0;n<t;n++){let s=new Worker(e),r={w:s,busy:0};s.onmessage=o=>this.receive(o.data,r),s.onerror=o=>this.onError(o.message),this.workers.push(r)}}addWorld(e){this.workers.forEach((t,n)=>t.w.postMessage({...e,type:"world",slopes:n===0}))}dropWorld(e){for(let t of this.workers)t.w.postMessage({type:"drop",body:e})}request(e,t,n,s,r,o,a,l){let c=this.nextId++;return this.queue.set(c,{msg:{type:e,id:c,body:t,face:n,level:s,x:r,y:o},priority:a,done:l}),c}setPriority(e,t){let n=this.queue.get(e);n&&(n.priority=t)}cancel(e){return this.queue.delete(e)}get waiting(){return this.queue.size+this.running.size}pump(){if(!this.queue.size)return;let e=0;for(let n of this.workers)e+=Math.max(0,3-n.busy);if(!e)return;let t=[...this.queue.values()].sort((n,s)=>n.priority-s.priority).slice(0,e);for(let n of t){let s=this.workers.reduce((r,o)=>o.busy<r.busy?o:r);s.busy++,this.queue.delete(n.msg.id),this.running.set(n.msg.id,{job:n,worker:this.workers.indexOf(s)}),s.w.postMessage(n.msg)}}receive(e,t){if(e.type==="slopes")return this.onSlopes(e);e.type==="error"&&this.onError(e.message);let n=e.id!==void 0?this.running.get(e.id):void 0;n&&(this.running.delete(e.id),t.busy--,n.job.done(e.type==="error"?null:e))}};var yg=9460730472580800,ei=(i,e=0)=>i.toLocaleString("en",{minimumFractionDigits:e,maximumFractionDigits:e});function Ot(i){let e=Math.abs(i);return Number.isFinite(i)?e<1e3?`${ei(i,e<10?1:0)} m`:e<1e5?`${ei(i/1e3,1)} km`:e<1e9?`${ei(i/1e3)} km`:e<.1*149597870700?`${ei(i/1e9,2)} million km`:e<1e3*149597870700?`${ei(i/149597870700,2)} AU`:e<.1*yg?`${ei(i/149597870700)} AU`:`${ei(i/yg,2)} light-years`:"open"}function Sr(i){let e=Math.abs(i);return e<1e3?`${ei(i,e<20?1:0)} m/s`:e<.01*299792458?`${ei(i/1e3,e<1e5?2:0)} km/s`:e>=1e6*299792458?`${ei(i/299792458/1e6,2)} million c`:`${ei(i/299792458,e<299792458?3:e<1e4*299792458?2:0)} c`}function Mr(i){return Number.isFinite(i)?(i=Math.max(0,Math.round(i)),i<60?`${i} s`:i<3600?`${Math.floor(i/60)} min ${String(i%60).padStart(2,"0")} s`:i<172800?`${Math.floor(i/3600)} h ${String(Math.floor(i%3600/60)).padStart(2,"0")} min`:i<800*86400?`${ei(i/86400,1)} days`:`${ei(i/31557600,1)} years`):"never"}var eu=(i,e)=>`${Math.abs(i).toFixed(2)}\xB0${i<0?"S":"N"} ${Math.abs(e).toFixed(2)}\xB0${e<0?"W":"E"}`;var _f=new T,xg=new T;function yo(i,e,t,n){let s=i.length(),r=e.lengthSq(),o=i.dot(e);_f.crossVectors(i,e),xg.copy(i).multiplyScalar(r-t/s).addScaledVector(e,-o).divideScalar(t);let a=xg.length(),l=r/2-t/s,c=-t/(2*l),h=_f.length(),d=h>0?Math.acos(Math.max(-1,Math.min(1,_f.dot(n)/h))):0,f=h*h/(t*(1+a));if(l>=0||a>=1)return{a:c,e:a,inc:d,rp:f,ra:1/0,period:1/0,toPeri:o<0?WS(s,o,c,a,t):1/0,toApo:1/0,escaping:!0};let u=Math.sqrt(t/(c*c*c)),v=2*Math.PI/u,x=(1-s/c)/Math.max(a,1e-12),m=o/(Math.max(a,1e-12)*Math.sqrt(t*c)),p=Math.atan2(m,x)-a*m;p<0&&(p+=2*Math.PI);let g=(2*Math.PI-p)/u;return{a:c,e:a,inc:d,rp:f,ra:c*(1+a),period:v,toPeri:g,toApo:(g+v/2)%v,escaping:!1}}function WS(i,e,t,n,s){let r=Math.acosh(Math.max(1,(1-i/t)/n))*Math.sign(e);return Math.abs((n*Math.sinh(r)-r)*Math.sqrt(-(t*t*t)/s))}var ft={hud:"#9dffc4",dim:"rgba(157,255,196,.5)",text:"#eceae4",amber:"#ffb454",red:"#ff5a4a",accent:"#ff7a3c"},Bs=new T,xn=new T,bg=new Be;function _g(i,e,t,n){let s=i.overlay,r=Math.min(devicePixelRatio||1,2);(s.width!==Math.round(e*r)||s.height!==Math.round(t*r))&&(s.width=Math.round(e*r),s.height=Math.round(t*r));let o=s.getContext("2d");if(o.setTransform(r,0,0,r,0,0),o.clearRect(0,0,e,t),!n||!i.hudOn||i.loading<1||i.ship.crashed)return;let a=i.ship,l=t/2/Math.tan(i.cam.fov*Pe/2);bg.copy(i.cam.quat).invert();let c=g=>{Bs.copy(g).applyQuaternion(bg);let _=Math.max(1e-6,Math.abs(Bs.z));return[e/2+Bs.x/_*l,t/2-Bs.y/_*l,Bs.z<0]},h=(g,_=0)=>g[2]&&g[0]>-_&&g[0]<e+_&&g[1]>-_&&g[1]<t+_;o.lineWidth=1.5,o.lineCap="round",o.textBaseline="middle",o.shadowColor="rgba(0,0,0,.65)",o.shadowBlur=3;let d=[[0,0,300,80],[e-540,0,540,60],[0,t-120,320,120],[e-320,t-120,320,120],[e/2-270,t-130,540,130]],f=(g,_,S,w)=>d.some(b=>g<b[0]+b[2]&&g+S>b[0]&&_<b[1]+b[3]&&_+w>b[1])?!1:(d.push([g,_,S,w]),!0);if(i.view==="scope"){let g=i.scope,_=t/2,S=g.sight,w=g.gaze.deep.ship,b=y=>{let M=g.project(y);return M&&Math.hypot(M[0],M[1])<.9?[e/2+M[0]*_,t/2-M[1]*_]:null};if(o.font="700 13px B612, sans-serif",o.textAlign="center",S){let y=b(g.toTarget),M=Math.max(13,S.radius/g.far/g.half*_*(S.shape==="star"?1.25:1));if(y&&M<t*.3){o.strokeStyle=o.fillStyle=ft.accent,o.beginPath();for(let P=0;P<4;P++){let C=.35+P*Math.PI/2;o.moveTo(y[0]+Math.cos(C)*M,y[1]+Math.sin(C)*M),o.arc(y[0],y[1],M,C,C+.87)}o.stroke(),o.fillText(S.name,y[0],y[1]+M+14),f(y[0]-70,y[1]+M+4,140,20),f(y[0]-14,y[1]-14,28,28)}}o.font="13px B612, sans-serif",o.fillStyle="rgba(236,234,228,.75)";for(let y of Rt){if(y===S||y.id===S?.id)continue;let M=xn.copy(y.at).sub(w).length(),P=b(xn.divideScalar(M));if(!P)continue;let C=y.radius/M/Mt/g.half*_,L=o.measureText(y.name).width;if(C>t*.4)continue;let k=P[1]+K(C,3,t*.2)+14;k<t*.94&&f(P[0]-L/2-4,k-9,L+8,18)&&o.fillText(y.name,P[0],k)}if(g.gaze.only){o.shadowBlur=0;return}o.font="13px B612, sans-serif",o.textAlign="center",o.fillStyle="rgba(236,234,228,.82)",i.world.visuals.forEach(y=>{let M=c(xn.copy(y.rel).normalize());h(M,-20)&&Math.hypot(M[0]-e/2,M[1]-t/2)<t*.43&&y.px<t*.09&&f(M[0]-30,M[1]+Math.max(6,y.px)+6,60,16)&&o.fillText(y.def.name,M[0],M[1]+Math.max(6,y.px)+15)}),o.shadowBlur=0;return}let u=a.keep&&i.target?.kind==="orbit"?null:i.target;if(u){let g=i.bearing(u,xn),_=c(xn),S=u.kind==="body"?Math.asin(Math.min(1,Ri(u)/Math.max(g,1)))*l:0;if(o.strokeStyle=o.fillStyle=ft.accent,o.font="700 13px B612, sans-serif",h(_)&&S<t*.6){let w=K(S*1.15+6,13,t*.45),b=Math.min(9,w*.5);o.beginPath();for(let[L,k]of[[-1,-1],[1,-1],[1,1],[-1,1]])o.moveTo(_[0]+L*w,_[1]+k*(w-b)),o.lineTo(_[0]+L*w,_[1]+k*w),o.lineTo(_[0]+L*(w-b),_[1]+k*w);o.stroke();let y=`${u.name}  ${Ot(Math.max(0,g-(u.kind==="body"?Ri(u):0)))}`,M=o.measureText(y).width,P=K(_[0]-M/2,8,e-M-8),C=_[1]+w+15>t-90?_[1]-w-14:_[1]+w+15;f(P-4,C-10,M+8,20),f(_[0]-w,_[1]-w,w*2,w*2),o.textAlign="left",o.fillText(y,P,C)}else if(!h(_)){let w=Bs.x,b=-Bs.y,y=Math.hypot(w,b)||1;w/=y,b/=y;let M=e/2+w*Math.min(e*.36,t*.6),P=t*.47+b*t*.25;o.save(),o.translate(M,P),o.rotate(Math.atan2(b,w)),o.beginPath(),o.moveTo(12,0),o.lineTo(-5,-8),o.lineTo(-1,0),o.lineTo(-5,8),o.closePath(),o.fill(),o.restore(),o.textAlign="center",o.fillText(u.name,K(M,60,e-60),P+(b>.5?-20:20))}}let v=a.mode==="main"&&(a.around.alt>4e4||!a.body.air)&&a.around.agl>15e3,x=a.mate?xn.copy(a.vel).sub(a.mate.vel):v?xn.copy(a.vel):xn.copy(a.around.surfaceVel),m=x.length();if(!a.light&&!a.landed&&m>(a.mate?.15:1.5)){x.divideScalar(m),o.strokeStyle=ft.hud;let g=c(x);if(h(g)&&(o.beginPath(),o.arc(g[0],g[1],7,0,7),o.moveTo(g[0]-7,g[1]),o.lineTo(g[0]-16,g[1]),o.moveTo(g[0]+7,g[1]),o.lineTo(g[0]+16,g[1]),o.moveTo(g[0],g[1]-7),o.lineTo(g[0],g[1]-13),o.stroke()),g=c(x.negate()),h(g)){o.beginPath(),o.arc(g[0],g[1],7,0,7);for(let _ of[.8,2.36,3.93,5.5])o.moveTo(g[0],g[1]),o.lineTo(g[0]+Math.cos(_)*7,g[1]+Math.sin(_)*7);o.stroke()}}if(!a.landed){let g=c(xn.copy(a.forward));h(g)&&(o.strokeStyle=ft.hud,o.beginPath(),o.moveTo(g[0]-15,g[1]),o.lineTo(g[0]-7,g[1]),o.lineTo(g[0],g[1]+6),o.lineTo(g[0]+7,g[1]),o.lineTo(g[0]+15,g[1]),o.stroke())}if(i.view!=="chase"&&a.around.alt<3e5&&a.body.kind!=="star"){let g=a.around.up,_=xn.copy(a.forward),S=_.clone().addScaledVector(g,-_.dot(g));if(S.lengthSq()>.01){S.normalize();let w=S.clone().cross(g);o.font='11px "B612 Mono", monospace',o.fillStyle=o.strokeStyle=ft.dim,o.textAlign="left",o.lineWidth=1.2;for(let b=-80;b<=80;b+=10){let y=S.clone().multiplyScalar(Math.cos(b*Pe)).addScaledVector(g,Math.sin(b*Pe)),M=b===0?.2:.075,P=b===0?.05:.035,C=[-M,-P,P,M].map(L=>c(Bs.copy(y).addScaledVector(w,L).normalize().clone()));C.every(L=>h(L,200))&&(o.setLineDash(b<0?[5,4]:[]),o.beginPath(),o.moveTo(C[0][0],C[0][1]),o.lineTo(C[1][0],C[1][1]),o.moveTo(C[2][0],C[2][1]),o.lineTo(C[3][0],C[3][1]),o.stroke(),b&&o.fillText(String(b),C[3][0]+6,C[3][1]))}o.setLineDash([])}}let p=a.place(new T);if(i.settings.labels&&!a.around.depth&&(a.mode==="star"||i.deep)){o.font="12px B612, sans-serif",o.textAlign="left",o.lineWidth=1;let g=i.world.visuals[0],_=He.map((S,w)=>({star:S,k:w,far:S.at.distanceTo(p)})).filter(S=>!(u?.kind==="body"&&!u.body&&(u.star??0)===S.k)).sort((S,w)=>(S.k?S.far:0)-(w.k?w.far:0)).slice(0,24);for(let{star:S,far:w}of _){if(w<.002)continue;let b=c(xn.copy(S.at).sub(p).divideScalar(w));if(!h(b)||g.dist<1e14&&g.rel.angleTo(xn)<Math.asin(Math.min(1,g.def.radius/g.dist))+.02)continue;let y=`${S.name}  ${w.toFixed(1)} ly`;f(b[0]+6,b[1]-9,o.measureText(y).width+10,18)&&(o.strokeStyle="rgba(236,234,228,.4)",o.fillStyle="rgba(236,234,228,.78)",o.beginPath(),o.arc(b[0],b[1],5,0,7),o.stroke(),o.fillText(y,b[0]+10,b[1]))}}if(i.settings.labels&&!a.around.depth&&!a.sky.home){o.font="12px B612, sans-serif",o.textAlign="left",o.lineWidth=1;let g=a.body,_=i.world.visuals.map((S,w)=>({b:S,i:w})).filter(({b:S,i:w})=>w!==a.ref&&S.px<60&&(!S.def.parent||S.def.parent==="sun"||S.def.parent===g.id||S.def.parent===g.parent&&g.parent!=="sun"||S.px>1.5)&&!(u?.kind==="body"&&u.body===w)).sort((S,w)=>w.b.px-S.b.px);for(let{b:S,i:w}of _){let b=c(xn.copy(S.rel).normalize());if(!h(b)||w===0)continue;let y=i.world.visuals[a.ref],M=y.rel.length(),P=y.rel.dot(xn)/M;if(S.dist>M&&P>0&&Math.sqrt(1-Math.min(1,P*P))*M<y.def.radius)continue;let C=o.measureText(S.def.name).width,L=Math.max(5,S.px+4);f(b[0]+L,b[1]-9,C+10,18)&&(o.strokeStyle="rgba(236,234,228,.45)",o.fillStyle="rgba(236,234,228,.78)",o.beginPath(),o.arc(b[0],b[1],L,-.7,.7),o.stroke(),o.fillText(S.def.name,b[0]+L+6,b[1]))}}if(i.settings.constellations&&!a.around.depth&&a.around.density<.05){o.font="11px B612, sans-serif",o.fillStyle="rgba(255,176,150,.7)",o.textAlign="left";for(let g of Rt)if(g.shape!=="star"){let _=c(xn.copy(g.at).sub(p).normalize());h(_)&&f(_[0]+6,_[1]-7,o.measureText(g.name).width+6,14)&&o.fillText(g.name,_[0]+9,_[1])}o.font="11px B612, sans-serif",o.fillStyle="rgba(170,196,255,.6)",o.textAlign="center";for(let g of i.world.stars.constellations){let _=c(g.dir);h(_)&&o.fillText(g.name,_[0],_[1])}o.fillStyle="rgba(236,234,228,.55)",o.textAlign="left";for(let g of i.world.stars.names){let _=xn.copy(g.at).sub(p).length();if(_<.01)continue;let S=c(xn.divideScalar(_));h(S)&&f(S[0]+6,S[1]-7,60,14)&&o.fillText(g.name,S[0]+7,S[1])}}o.shadowBlur=0}var Sf=0,Fa=new T,Sg=new T,Mg=new T;function wg(i){if(i.now-Sf<.08&&i.now>=Sf)return;Sf=i.now;let e=i.model.cockpit.ink,t=i.ship,n=t.around,s=384;e.setTransform(1,0,0,1,0,0),e.fillStyle="#020605",e.fillRect(0,0,1536,s);let r=(g,_,S,w,b=ft.hud,y="left",M=!1)=>{e.font=`${M?700:400} ${w}px "B612 Mono", monospace`,e.fillStyle=b,e.textAlign=y,e.textBaseline="alphabetic",e.fillText(g,_,S)};for(let g=0;g<3;g++)e.strokeStyle="#17382a",e.lineWidth=3,e.strokeRect(g*512+10,10,492,s-20);let o=(g,_,S,w=ft.hud)=>{r(_,34,62+g*56,24,"#5d8f76"),r(S,478,62+g*56,34,w,"right",!0)};o(0,"SPEED",Sr(t.light?t.cruiseSpeed:t.mate?i.closing():n.alt>1e5&&t.mode==="main"?t.vel.length():n.vSurf)),o(1,"HEIGHT",Ot(Math.max(0,t.groundKnown?n.agl-3:n.alt))),o(2,"CLIMB",Sr(t.light?0:n.climb),n.climb<-30&&n.agl<3e3?ft.red:ft.hud),o(3,"FORCE",`${t.gForce.toFixed(1)} g`,t.gForce>5?ft.amber:ft.hud),o(4,"SKIN",`${Math.round(t.skin-273)} \xB0C`,t.skin>1700?ft.red:t.skin>1100?ft.amber:ft.hud),o(5,"HULL",`${Math.round(t.hullHealth)} %`,t.hullHealth<40?ft.red:ft.hud);let a=768,l=176,c=142;Fa.copy(n.up),Sg.copy(t.forward),Mg.set(1,0,0).applyQuaternion(t.quat);let h=Math.asin(K(Sg.dot(Fa),-1,1)),d=Math.atan2(-Mg.dot(Fa),t.upAxis.dot(Fa));e.save(),e.beginPath(),e.arc(a,l,c,0,7),e.clip(),e.translate(a,l),e.rotate(-d);let f=c/(45*Pe),u=h*f;e.fillStyle="#1c5f9c",e.fillRect(-c,-c*4+u,c*2,c*4),e.fillStyle="#6a4322",e.fillRect(-c,u,c*2,c*4),e.strokeStyle=e.fillStyle="#f2f0ea",e.lineWidth=3,e.beginPath(),e.moveTo(-c,u),e.lineTo(c,u),e.stroke(),e.lineWidth=2,e.font='16px "B612 Mono", monospace',e.textAlign="left";for(let g=-80;g<=80;g+=10)if(g){let _=u-g*Pe*f,S=g%20?18:36;e.beginPath(),e.moveTo(-S,_),e.lineTo(S,_),e.stroke(),g%20||e.fillText(String(Math.abs(g)),S+8,_+6)}e.restore(),e.strokeStyle=ft.accent,e.lineWidth=5,e.beginPath(),e.moveTo(a-70,l),e.lineTo(a-26,l),e.lineTo(a,l+20),e.lineTo(a+26,l),e.lineTo(a+70,l),e.stroke(),e.strokeStyle="#2b4a3c",e.lineWidth=4,e.beginPath(),e.arc(a,l,c,0,7),e.stroke(),r(wr[t.mode].toUpperCase(),540,352,22,ft.hud,"left",!0),r(i.pilot.on?"AUTOPILOT":Ua[t.hold].toUpperCase(),1e3,352,20,i.pilot.on?ft.amber:"#5d8f76","right"),e.strokeStyle="#2b4a3c",e.lineWidth=2,e.strokeRect(544,40,26,262);let v=K(t.fx.boost?1:t.throttle,0,1);e.fillStyle=t.fx.boost?ft.amber:ft.hud,e.fillRect(547,40+259*(1-v)+3,20,256*v),r(`L${t.level[t.mode]}`,557,326,20,ft.hud,"center",!0);let x=1194,m=186,p=t.body;if(r(p.name.toUpperCase(),1048,50,24,ft.hud,"left",!0),p.kind!=="star"&&!t.light&&!n.depth){let g=yo(t.pos,t.vel,p.gm,Fa),_=g.escaping||g.ra>p.radius*400?t.pos.length()*1.6:g.ra,S=118/Math.max(_,p.radius*1.02);e.fillStyle="#143326",e.strokeStyle="#2f7a58",e.lineWidth=2,e.beginPath(),e.arc(x,m,p.radius*S,0,7),e.fill(),e.stroke();let w=g.e,b=g.rp*(1+w),y=t.pos.dot(t.vel),M=t.pos.length(),P=K((b/M-1)/Math.max(w,1e-6),-1,1),C=(y<0?-1:1)*Math.acos(P);if(t.landed)r("ON THE GROUND",1048,350,22,"#5d8f76");else{e.strokeStyle=ft.hud,e.lineWidth=2.5,e.beginPath();let L=!1;for(let N=0;N<=180;N++){let B=-Math.PI+N/180*Math.PI*2,G=1+w*Math.cos(B),D=b/G;if(G<=.02||D*S>176){L=!1;continue}let U=x+Math.cos(B)*D*S,H=m-Math.sin(B)*D*S;L?e.lineTo(U,H):e.moveTo(U,H),L=!0}e.stroke(),e.fillStyle=ft.accent,e.beginPath(),e.arc(x+Math.cos(C)*M*S,m-Math.sin(C)*M*S,7,0,7),e.fill();let k=(N,B,G,D=ft.hud)=>{r(B,1510,86+N*66,18,"#5d8f76","right"),r(G,1510,112+N*66,22,D,"right",!0)};k(0,"HIGHEST",g.escaping?"escaping":Ot(g.ra-p.radius)),k(1,"LOWEST",g.rp<p.radius?"ground":Ot(g.rp-p.radius),g.rp<p.radius?ft.amber:ft.hud),k(2,"ONE TURN",Mr(g.period))}}else n.depth?(r(n.depth.layer.toUpperCase(),1048,100,22,ft.amber,"left",!0),r(`${Math.round(n.depth.kelvin-273).toLocaleString("en")} \xB0C`,1048,140,24),r(`${Ot(n.inside*p.radius)} to centre`,1048,176,20,"#5d8f76")):t.light&&(r(wr[t.mode].toUpperCase(),1048,100,22,ft.amber,"left",!0),r(t.limitedBy?t.limitedBy===fr?fr:`slowed by ${t.limitedBy}`:"free space",1048,136,20,"#5d8f76"));i.target&&(r(i.target.name.toUpperCase(),1048,326,20,ft.accent,"left",!0),r(Ot(i.reach(i.target)),1048,356,24,ft.accent,"left",!0)),i.model.cockpit.touch()}var bn={color:14079697,rough:.5},fi={color:8685452,rough:.55},Oa={color:2434859,rough:.7},ti={color:10791086,rough:.35,metal:1},tu={color:12945973,rough:.3,metal:1},Tg={color:14239759,rough:.5},wf={color:858687,rough:.14,metal:.25},Mf={color:16767392,rough:.2,glow:3.2},Ag=(i,e)=>new os([[0,-e/2-i*.28],[i*.45,-e/2-i*.22],[i*.8,-e/2-i*.06],[i,-e/2+i*.14],[i,e/2-i*.14],[i*.8,e/2+i*.06],[i*.45,e/2+i*.22],[0,e/2+i*.28]].map(t=>new Ae(t[0],t[1])),36);function qS(i,e,t,n){let s=Math.round((t-e)/(n*1.4)),r=(t-e)/s;for(let o of[-n/2,n/2])for(let a of[-n/2,n/2])i.add(new Ee(t-e,.14,.14),ti,Q((e+t)/2,o,a));for(let o=0;o<=s;o++)for(let a of[-1,1])i.add(new Ee(.1,n,.1),ti,Q(e+o*r,0,a*n/2)),i.add(new Ee(.1,.1,n),ti,Q(e+o*r,a*n/2,0)),o<s&&i.add(new Ee(Math.hypot(r,n),.08,.08),ti,Q(e+(o+.5)*r,0,a*n/2,0,0,Math.atan2(n,r)*(o%2?1:-1)))}function XS(i,e,t,n,s,r){let o=Math.round(s/2.6);i.add(new Ee(.16,s,.16),ti,Q(e,t+s/2,n));for(let a of[-1,1])for(let l=0;l<o;l++)i.add(new Ee(r,s/o-.12,.05),wf,Q(e+a*(r/2+.22),t+(l+.5)*(s/o),n)),i.add(new Ee(r,.07,.07),tu,Q(e+a*(r/2+.22),t+l*(s/o),n))}var nu={x:0,y:-13.5,z:-16};function Eg(){let i=new vn;qS(i,-52,52,4.2);for(let t of[-46,-31,31,46]){XS(i,t,3,0,33,5.4),i.add(new Ee(1,1,1),tu,Q(t,2.6,0));for(let n of[1]){i.add(new Ee(.16,33,.16),ti,Q(t,-3-33/2,0));for(let o of[-1,1])for(let a=0;a<12;a++)i.add(new Ee(5.4,33/12-.12,.05),wf,Q(t+o*2.92*n,-3-(a+.5)*(33/12),0))}}for(let t of[-15,15])for(let n=0;n<5;n++)i.add(new Ee(3.1,.06,13),{color:15658730,rough:.35},Q(t+(n-2)*3.3,2.6,9.6,.04*(n%2?1:-1)));let e=(t,n,s,r,o,a,l=Math.PI/2,c=0)=>{i.add(Ag(r,o),a,Q(t,n,s,l,0,c)),i.add(new oi(r*1.01,.07,6,40),fi,Q(t,n,s,l-Math.PI/2,c?Math.PI/2:0,0))};e(0,-5.4,-6,2.3,12,bn),e(0,-5.4,8.5,2.3,13,bn),e(0,-5.4,-19,2,11,tu),e(0,-5.4,22,2.1,11,bn),e(9.6,-5.4,.5,2.1,12,bn,0,Math.PI/2),e(-9.6,-5.4,.5,2.1,12,bn,0,Math.PI/2),e(0,1.4,-11,2.2,6,bn,0),i.add(new Ut(2.4,30,18),bn,Q(0,-5.4,.5)),i.add(new ze(.7,.7,5,20),ti,Q(0,-2,.5));for(let[t,n,s]of[[2.32,-5,-8],[2.32,-5,-5],[2.32,-5,7],[2.32,-5,10],[-2.32,-5,-8],[-2.32,-5,-5],[-2.32,-5,7],[-2.32,-5,10]])i.add(new Ee(.1,.5,.8),Mf,Q(t,n,s));i.add(new ze(1.5,1.1,1,8),fi,Q(0,-8.1,8.5)),i.add(new ze(1,.75,.5,8),Mf,Q(0,-8.75,8.5)),i.add(new ze(.95,1.05,2.4,30),fi,Q(0,-8.4,-20.4)),i.add(new oi(.95,.12,10,40),ti,Q(0,-9.65,-20.4,Math.PI/2));for(let t=0;t<8;t++){let n=t/8*Math.PI*2;i.add(new Ee(.14,.1,.14),{color:4259728,rough:.5,glow:14},Q(Math.cos(n)*1.35,-9.5,-20.4+Math.sin(n)*1.35))}i.add(new oi(26,1.3,14,90,Math.PI*1.35),bn,Q(0,0,31,0,0,.5)),i.add(new ze(1,1,8,20),fi,Q(0,0,28,Math.PI/2));for(let t=0;t<4;t++)i.add(new ze(.4,.4,25,12),ti,Q(Math.cos(.5+t*1.35)*12.6,Math.sin(.5+t*1.35)*12.6,31,0,0,.5+t*1.35-Math.PI/2));i.add(new Ut(1.7,26,10,0,6.3,0,.85),bn,Q(4,4.6,-3,2.6)),i.add(new ze(.1,.1,3,8),ti,Q(4,3.4,-3));for(let[t,n]of[[-53,16719888],[53,2162528]])i.add(new Ut(.3,12,8),{color:n,glow:22,lamp:3},Q(t,0,0));return i.build()}function Rg(){let i=new vn,e=14;i.add(new ze(23,24.5,e,64),{color:7829626,rough:.9},Q(0,.25-e/2,0)),i.add(new ze(20.5,20.5,.04,64),{color:4934992,rough:.92},Q(0,.26,0)),i.add(new oi(17,.35,4,72),{color:15263455,rough:.8},Q(0,.24,0,Math.PI/2,0,0,1,1,.3));for(let[o,a,l,c]of[[-3.2,0,1.1,11],[3.2,0,1.1,11],[0,0,6,1.1]])i.add(new Ee(l,.05,c),{color:15263455,rough:.8},Q(o,.27,a));for(let o=0;o<20;o++){let a=o/20*Math.PI*2;i.add(new ze(.16,.2,.3,10),Oa,Q(Math.cos(a)*21.8,.4,Math.sin(a)*21.8)),i.add(new Ut(.15,10,8),{color:o%5?16757333:6356890,glow:16},Q(Math.cos(a)*21.8,.6,Math.sin(a)*21.8))}let t=(o,a,l)=>{i.add(new ze(l,l*1.02,e,44,1,!0),fi,Q(o,1.4-e/2,a)),i.add(new Ut(l,44,16,0,Math.PI*2,0,Math.PI/2),bn,Q(o,1.4,a,0,0,0,1,.72,1));for(let c=0;c<10;c++){let h=c/10*Math.PI*2+.2;i.add(new Ee(.16,.8,1.2),Mf,Q(o+Math.cos(h)*l,.85,a+Math.sin(h)*l,0,-h)),i.add(new Ee(.12,.12,l*.95),Tg,Q(o,1.42+l*.7,a,0,h))}};t(47,-12,9),t(66,6,7),t(46,14,6);let n=(o,a,l,c)=>i.add(new ze(1.5,1.5,Math.hypot(l-o,c-a),22),bn,Q((o+l)/2,1.2,(a+c)/2,Math.PI/2,0,-Math.atan2(l-o,c-a)));n(47,-12,66,6),n(47,-12,46,14),n(22,-4,39,-10),i.add(new ze(.18,.5,26,10),ti,Q(58,12,-20));for(let o=0;o<5;o++)i.add(new Ee(3-o*.45,.1,.1),ti,Q(58,6+o*4,-20));i.add(new Ut(.3,10,8),{color:16719888,glow:26,lamp:3},Q(58,25.2,-20)),i.add(new Ut(4.4,32,12,0,6.3,0,.95),bn,Q(76,8.4,-16,2.3,.5)),i.add(new ze(.5,1.2,18,14),fi,Q(76,-2,-16));for(let o=0;o<4;o++)i.add(Ag(2,7),o%2?bn:tu,Q(30+o*5.2,2.4,32)),i.add(new Ee(4.4,12,4.4),fi,Q(30+o*5.2,-6.6,32));for(let o=0;o<4;o++)for(let a=0;a<6;a++){let l=-44-o*9,c=-22+a*8.6;i.add(new Ee(4.2,.08,7.4),wf,Q(l,2.6,c,0,0,.5)),i.add(new ze(.12,.12,12,8),ti,Q(l,-3.5,c))}let s=Q(26,.75,-17,0,.6),r=(o,a,l,c=0,h=0,d=0)=>s.clone().multiply(Q(o,a,l,c,h,d));i.add(new Ee(2.3,1.5,4.2),bn,r(0,1.35,0)),i.add(new Ee(2.1,.8,.1),Oa,r(0,1.65,-2.12)),i.add(new Ee(2.5,.2,5),Oa,r(0,.5,0)),i.add(new Ee(2.32,.2,4.22),Tg,r(0,1.05,0));for(let o of[-1.35,1.35])for(let a of[-1.7,0,1.7])i.add(new ze(.62,.62,.42,22),Oa,r(o,.1,a,0,0,Math.PI/2));return i.add(new ze(.2,.2,.1,14),{color:16773328,glow:12},r(-.7,1.05,-2.15,Math.PI/2)),i.add(new ze(.2,.2,.1,14),{color:16773328,glow:12},r(.7,1.05,-2.15,Math.PI/2)),i.build()}function Cg(){let i=new vn,e=88;for(let t of[-5,5])for(let n of[-5,5])i.add(new Ee(.8,e+10,.8),{color:10238498,rough:.7},Q(t,e/2-5,n));for(let t=4;t<e;t+=7){for(let n of[-5,5])i.add(new Ee(10,.45,.45),fi,Q(0,t,n)),i.add(new Ee(.45,.45,10),fi,Q(n,t,0)),i.add(new Ee(12.2,.25,.25),fi,Q(0,t+3.5,n,0,0,.61));i.add(new Ee(9.6,.12,9.6),Oa,Q(0,t,0))}return i.add(new ze(.15,.7,24,12),bn,Q(0,e+12,0)),i.add(new Ut(.5,10,8),{color:16719888,glow:26,lamp:3},Q(0,e+24,0)),i.add(new Ee(17,1.3,1.6),fi,Q(-12,58,0)),i.add(new Ho(4.4,5,24),fi,Q(40,70,40)),i.add(new ze(4.4,4.4,16,30),bn,Q(40,60,40)),i.add(new ze(1.4,2.6,60,20),bn,Q(40,24,40)),i.build()}var Rn=dt.earth,$S=42e4,Ba=ne[Rn].radius+$S,Tf=Math.sqrt(ne[Rn].gm/Ba**3),Af=51.6*Pe,iu=140*Pe,Pg=hr(Math.cos(iu),Math.sin(iu),0),Ig=hr(-Math.sin(iu)*Math.cos(Af),Math.cos(iu)*Math.cos(Af),Math.sin(Af));function bo(i,e,t){let n=Tf*i%(Math.PI*2),s=Math.cos(n),r=Math.sin(n);e.copy(Pg).multiplyScalar(s*Ba).addScaledVector(Ig,r*Ba),t.copy(Pg).multiplyScalar(-r*Ba*Tf).addScaledVector(Ig,s*Ba*Tf)}var Lg=22.5,Ef=new Ce,Tr=new T,Rf=new T,Cf=new Be,Dg=new T(1,1,1),xo={h:0,size:0},su=class{pos=new T;vel=new T;quat=new Be;hub=null;bases;glow=new Te(1,0,0,0);shared;scene;shade;constructor(e,t,n){this.shared=e,this.scene=t,this.shade=n,this.bases=Kn.filter(s=>s.base).map(s=>{let r=Si(s.lat,s.lon),o=new T(0,1,0).addScaledVector(r,-r.y).normalize(),a=o.clone().cross(r);return{site:s,body:dt[s.body],dir:r,turn:new Be().setFromRotationMatrix(new Ce().makeBasis(a,r,o.negate())),h:0,size:1e9,parts:[]}})}add(e){return this.scene.children.push(e.mesh),this.shade.children.push(e.shadow),e}pad(e,t,n){for(let s of this.bases)s.body!==e||s.size>1e8||(Tr.copy(t).normalize(),Tr.dot(s.dir)<.99999*Math.cos(Lg/ne[e].radius))||Tr.sub(s.dir).length()*ne[e].radius<Lg&&(n.h=s.h,n.normal.copy(s.dir))}update(e,t,n,s,r){this.glow.w=r%1.6<.12?1:0,bo(t,this.pos,this.vel);let o=Tr.copy(this.pos).normalize(),a=Rf.copy(this.vel).normalize();this.quat.setFromRotationMatrix(Ef.makeBasis(o.clone().cross(a).negate(),o,a.clone().negate()));let l=Tr.copy(s(Rn)).add(this.pos),c=l.length();c<8e4&&!this.hub&&(this.hub=this.add(new Fn(Eg(),di(this.shared,{glow:this.glow})))),this.hub&&(this.hub.show(c<9e4,c<200),this.hub.place(Ef.compose(l,this.quat,Dg)));for(let h of this.bases){let d=n(h.body),f=ne[h.body].radius,u=Tr.copy(h.dir).multiplyScalar(f).applyQuaternion(e.rot[h.body]).add(s(h.body)).length(),v=!!d&&u<3e4;if(v&&d.groundAt(Rf.copy(h.dir).multiplyScalar(f),xo)>=0&&xo.size<600&&xo.size<h.size*.99){h.size=xo.size;let m=-1e9,p=new T(1,0,0).applyQuaternion(h.turn),g=new T(0,0,1).applyQuaternion(h.turn);for(let _=0;_<33;_++){let S=_*2.4,w=24*Math.sqrt(_/32);d.groundAt(Rf.copy(h.dir).multiplyScalar(f).addScaledVector(p,Math.cos(S)*w).addScaledVector(g,Math.sin(S)*w),xo)>=0&&(m=Math.max(m,xo.h))}h.h=m+.32}let x=v&&h.size<1e8;if(x&&!h.parts.length){let m=di(this.shared,{glow:this.glow,both:!0});h.parts.push(this.add(new Fn(Rg(),m))),h.site.id==="ksc"&&h.parts.push(this.add(new Fn(Cg(),m)))}h.parts.length&&(Cf.copy(e.rot[h.body]).multiply(h.turn),h.parts.forEach((m,p)=>{m.show(x,x&&u<9e3);let g=p?new T(-30,0,-62):new T;m.place(Ef.compose(Tr.copy(h.dir).multiplyScalar(f+h.h-.27).applyQuaternion(e.rot[h.body]).add(s(h.body)).add(g.applyQuaternion(Cf)),Cf,Dg))}))}}};var ru=class{ctx=null;out;musicOut;noise;loops={};next=0;chord=0;volume=.7;music=!0;start(){if(this.ctx){this.ctx.resume();return}try{this.ctx=new AudioContext}catch{return}let e=this.ctx,t=e.createDynamicsCompressor();this.out=e.createGain(),this.out.connect(t),t.connect(e.destination),this.musicOut=e.createGain(),this.musicOut.gain.value=0,this.musicOut.connect(this.out),this.noise=e.createBuffer(1,e.sampleRate*3,e.sampleRate);let n=this.noise.getChannelData(0);for(let r=0,o=0;r<n.length;r++){let a=Math.random()*2-1;o=.985*o+.12*a,n[r]=o+a*.12}let s=(r,o,a,l,c)=>{let h=e.createGain(),d=e.createBiquadFilter(),f=e.createBufferSource();h.gain.value=0,d.type=o,d.frequency.value=a,d.Q.value=l,f.buffer=this.noise,f.loop=!0,f.connect(d),d.connect(h),h.connect(this.out),f.start(0,Math.random()*2);let u;if(c){u=e.createOscillator(),u.type=c[0],u.frequency.value=c[1];let v=e.createGain();v.gain.value=.16,u.connect(v),v.connect(d),u.start()}this.loops[r]={gain:h,filter:d,osc:u}};s("main","lowpass",260,.6,["sawtooth",42]),s("lift","bandpass",620,.7,["sawtooth",96]),s("rcs","highpass",2600,.5),s("wind","bandpass",480,.5),s("drive","lowpass",420,6,["triangle",58]),s("cabin","lowpass",180,.4)}suspend(e){this.ctx&&(e?this.ctx.suspend():this.ctx.resume())}update(e){let t=this.ctx;if(!t)return;let n=t.currentTime,s=(o,a,l,c)=>{let h=this.loops[o];h.gain.gain.setTargetAtTime(e.quiet?0:a,n,.06),l&&h.filter.frequency.setTargetAtTime(l,n,.08),c&&h.osc?.frequency.setTargetAtTime(c,n,.1)};this.out.gain.setTargetAtTime(this.volume,n,.05);let r=e.inside?.75:.45+.55*e.air;s("main",e.main*.85*r,90+e.main*(140+520*e.air),34+e.main*20),s("lift",e.lift*.3*r,380+e.lift*420,82+e.lift*40),s("rcs",e.rcs*.05*r),s("wind",e.wind*.55,300+e.wind*900),s("drive",e.drive*.4,260+e.pitch*900,44+e.pitch*90),s("cabin",.07*(e.inside?1:.35)),this.musicOut.gain.setTargetAtTime(this.music?.12:0,n,1.5),this.music&&n>this.next&&this.pad(n)}pad(e){let t=this.ctx,n=[[110,164.8,246.9,329.6],[98,146.8,220,370],[82.4,164.8,207.7,311.1],[123.5,185,246.9,293.7],[73.4,146.8,220,329.6]],s=n[this.chord++%n.length];this.next=e+9,s.forEach((r,o)=>{let a=t.createOscillator(),l=t.createOscillator(),c=t.createGain(),h=t.createBiquadFilter();a.type="triangle",l.type="sine",a.frequency.value=r,l.frequency.value=r*1.004,h.type="lowpass",h.frequency.value=700,c.gain.setValueAtTime(0,e),c.gain.linearRampToValueAtTime(.16/(1+o*.35),e+3.5+o*.4),c.gain.linearRampToValueAtTime(0,e+12.5),a.connect(h),l.connect(h),h.connect(c),c.connect(this.musicOut),a.start(e),l.start(e),a.stop(e+13),l.stop(e+13)})}tone(e,t=.09,n=.12,s="sine",r=1){let o=this.ctx;if(!o)return;let a=o.createOscillator(),l=o.createGain(),c=o.currentTime;a.type=s,a.frequency.setValueAtTime(e,c),a.frequency.exponentialRampToValueAtTime(e*r,c+t),l.gain.setValueAtTime(n,c),l.gain.exponentialRampToValueAtTime(8e-4,c+t),a.connect(l),l.connect(this.out),a.start(c),a.stop(c+t+.02)}click(){this.tone(1150,.04,.06)}good(){this.tone(660,.16,.1),setTimeout(()=>this.tone(990,.3,.1),120)}bad(){this.tone(220,.22,.14,"square")}alarm(){this.tone(880,.12,.1,"square"),setTimeout(()=>this.tone(660,.12,.1,"square"),140)}thump(e){this.burst(.25+K(e,0,1)*.5,160,K(.15+e*.7,0,1)),this.tone(70,.3,.3*K(e+.3,0,1),"sine",.5)}boom(){this.burst(2.6,420,1),this.tone(60,1.6,.6,"sine",.35)}burst(e,t,n){let s=this.ctx;if(!s)return;let r=s.createBufferSource(),o=s.createGain(),a=s.createBiquadFilter(),l=s.currentTime;r.buffer=this.noise,a.type="lowpass",a.frequency.setValueAtTime(t*3,l),a.frequency.exponentialRampToValueAtTime(t*.5,l+e),o.gain.setValueAtTime(n,l),o.gain.exponentialRampToValueAtTime(.001,l+e),r.connect(a),a.connect(o),o.connect(this.out),r.start(l),r.stop(l+e)}};var _o={faster:"KeyW",slower:"KeyS",yawLeft:"KeyA",yawRight:"KeyD",rollLeft:"KeyQ",rollRight:"KeyE",noseUp:"ArrowDown",noseDown:"ArrowUp",turnLeft:"ArrowLeft",turnRight:"ArrowRight",up:"Space",down:"KeyC",slideLeft:"KeyZ",slideRight:"KeyR",boost:"ShiftLeft",cut:"KeyX",hover:"KeyH",cruise:"KeyJ",gear:"KeyG",land:"KeyL",autopilot:"KeyP",hold:"KeyF",view:"KeyV",map:"KeyM",next:"KeyT",engine1:"Digit1",engine2:"Digit2",engine3:"Digit3",engine4:"Digit4",engine5:"Digit5",engine6:"Digit6",scope:"KeyB",infrared:"KeyI",orbit:"KeyO",pauseTime:"KeyK",warpUp:"Period",warpDown:"Comma",help:"F1"},Ng=new Map([["Space","Space"],["ShiftLeft","Shift"],["ArrowUp","\u2191"],["ArrowDown","\u2193"],["ArrowLeft","\u2190"],["ArrowRight","\u2192"],["Period","."],["Comma",","],["F1","F1"],...[1,2,3,4,5,6].map(i=>[`Digit${i}`,String(i)])]);async function kg(){let i=navigator.keyboard;try{(await i?.getLayoutMap())?.forEach((t,n)=>{/^(Key|Period|Comma)/.test(n)&&Ng.set(n,t.toUpperCase())})}catch{}}var za=i=>Ng.get(_o[i])??_o[i].replace("Key",""),ou=class{down=new Set;touch={pitch:0,yaw:0,up:0,faster:0,boost:!1};look={x:0,y:0,zoom:0,dragging:!1,at:{x:0,y:0},tap:null};travelled=0;onAction=()=>{};enabled=!1;pads=[];pressed=new Set;constructor(e){let t=n=>n.target instanceof HTMLInputElement||n.target instanceof HTMLSelectElement||n.target instanceof HTMLTextAreaElement;addEventListener("keydown",n=>{if(t(n))return;if(n.code==="Escape"){this.onAction("menu");return}if(!this.enabled||n.ctrlKey||n.metaKey||n.altKey)return;let s=n.code==="ShiftRight"?"ShiftLeft":n.code;if(n.key==="+"||s==="NumpadAdd"||s==="Equal"&&n.key!=="-"){this.onAction("levelUp"),n.preventDefault();return}if(n.key==="-"||s==="NumpadSubtract"||s==="Minus"){this.onAction("levelDown"),n.preventDefault();return}let r=Object.keys(_o).find(o=>_o[o]===s);r&&(n.preventDefault(),(!n.repeat||r==="warpUp"||r==="warpDown")&&(this.down.add(s),this.onAction(r)))}),addEventListener("keyup",n=>this.down.delete(n.code==="ShiftRight"?"ShiftLeft":n.code)),addEventListener("blur",()=>this.clear()),e.addEventListener("contextmenu",n=>n.preventDefault()),e.addEventListener("pointerdown",n=>{this.look.dragging=!0,this.travelled=0,e.setPointerCapture(n.pointerId)}),e.addEventListener("pointerup",n=>{this.look.dragging&&this.travelled<6&&(this.look.tap={x:n.clientX,y:n.clientY}),this.look.dragging=!1}),e.addEventListener("pointercancel",()=>{this.look.dragging=!1}),e.addEventListener("pointermove",n=>{this.look.at.x=n.clientX,this.look.at.y=n.clientY,this.look.dragging&&(this.look.x+=n.movementX,this.look.y+=n.movementY,this.travelled+=Math.abs(n.movementX)+Math.abs(n.movementY))}),e.addEventListener("wheel",n=>{n.preventDefault(),this.look.zoom+=Math.sign(n.deltaY)},{passive:!1})}clear(){this.down.clear()}held(e){return this.enabled&&this.down.has(_o[e])}axis(e,t){return(this.held(t)?1:0)-(this.held(e)?1:0)}pad(){this.pads=navigator.getGamepads?navigator.getGamepads().filter(s=>!!s&&s.mapping==="standard"):[];let e=this.pads[0];if(!e||!this.enabled)return null;let t=s=>Math.abs(s)<.12?0:(s-Math.sign(s)*.12)/.88,n=[[0,"autopilot"],[1,"cut"],[2,"hover"],[3,"cruise"],[8,"map"],[9,"menu"],[10,"gear"],[11,"view"],[12,"levelUp"],[13,"levelDown"],[14,"land"],[15,"next"]];for(let[s,r]of n){let o=e.buttons[s]?.pressed;o&&!this.pressed.has(s)?(this.pressed.add(s),this.onAction(r)):o||this.pressed.delete(s)}return{x:t(e.axes[0]),y:t(e.axes[1]),rx:t(e.axes[2]),ry:t(e.axes[3]),lt:e.buttons[6].value,rt:e.buttons[7].value,lb:e.buttons[4].pressed,rb:e.buttons[5].pressed,b:s=>e.buttons[s].pressed}}};var Fg="petrel-settings",Ug="petrel-missions",YS={quality:"auto",volume:.7,music:!0,invertPitch:!1,tough:!1,onlineEarth:!0,labels:!0,constellations:!1,fov:62,autoOrbit:"moving"},Og=(i,e)=>{try{let t=localStorage.getItem(i);return t?{...e,...JSON.parse(t)}:e}catch{return e}},Bg=(i,e)=>{try{localStorage.setItem(i,JSON.stringify(e))}catch{}},zg=()=>Og(Fg,YS),Vg=i=>Bg(Fg,i),au=()=>Og(Ug,{}),Gg=i=>Bg(Ug,{...au(),[i]:!0});var lu=Math.tan(30*Pe),KS=120,Hg=1e7,Pf=3e8,Wg=5e12,JS=4.2,ZS={star:3,hole:4,ball:60,group:60,disc:60,sky:200},cu=new T,QS=new T,jS=new Ce,qg=new T(1,0,0),Xg=new T(0,1,0),eM=new T,hu=class{target=null;power=1;want=1;tracking=!0;autoFocus=!0;autoPower=!0;infrared=!1;warm=0;focus=.5;sharp=.5;look=new T(0,0,-1);right=new T(1,0,0);up=new T(0,1,0);toTarget=new T(0,0,-1);far=1;pan={x:0,y:0};centring=!1;slide=0;aim=new Be;anchor={x:0,y:0};fitting=1;body=0;widen=1;gaze=null;get blur(){let e=Math.abs(this.focus-this.sharp);return e<.006?0:Math.min(.09,e*.22)}get focused(){return this.blur===0}get field(){return 2*Math.atan(lu/this.power)}get half(){return lu/this.power}get sight(){return this.target?.kind==="sky"?this.target.sight:null}get most(){let e=this.sight;return e?K(this.fitting*(ZS[e.shape]??60),1e4,Wg):Pf}point(e){let t=this.target;this.target=e,this.pan.x=this.pan.y=0,this.centring=!1,this.autoPower=!0,this.tracking=!0,this.anchor.x=this.anchor.y=0,this.slide=0,e.kind==="sky"?(t&&t.name!==e.name&&(this.power=Math.min(this.power,1.6)),this.infrared=tM(e.sight)):(this.infrared=!1,this.power=Math.min(this.power,Pf),this.focus=this.focus>.5?.12:.88)}follow(e,t){let{infrared:n,power:s,want:r}=this,o=this.look.dot(t);this.point(e),this.infrared=n,this.power=s,this.want=r,this.pan.x=-t.dot(this.right)/o,this.pan.y=-t.dot(this.up)/o,this.centring=!0,this.autoPower=!1}wide(){this.want=1,this.autoPower=!1}close(){this.autoPower=!0,this.tracking=!0,this.centring=!0}zoomBy(e,t=null){this.want=K(this.want*e,1,this.most),this.autoPower=!1,this.anchor.x=t?.x??0,this.anchor.y=t?.y??0,t&&Math.hypot(t.x,t.y)>1.02&&(this.anchor.x=this.anchor.y=0)}project(e){let t=this.look.dot(e);return t<=0?null:[this.right.dot(e)/t/this.half,this.up.dot(e)/t/this.half]}fit(e){let t=this.target,n=ne[t.body];if(t.kind==="sky"){let r=t.sight,o={star:2.6,hole:.8,ball:.62,group:.8,disc:.95,sky:1.1}[r.shape]??1.16;return K(lu*this.far/(r.radius*o),1,Wg)}let s=t.kind==="body"?n.radius*(n.id==="saturn"?2.5:1.35):t.kind==="station"?110:t.kind==="site"?t.body===e.ref?6e3:n.radius*.12:n.radius;return K(lu*this.far/s,1,Pf)}frame(e,t){return t.setFromRotationMatrix(jS.lookAt(eM,e,Math.abs(e.y)>.985?qg:Xg))}shift(e,t){if(this.tracking){this.pan.x+=e,this.pan.y+=t;return}this.frame(this.look,this.aim),this.look.set(e,t,-1).normalize().applyQuaternion(this.aim)}update(e,t,n,s,r,o){let a=this.target,l=this.sight;this.far=Math.max(1,r(a,this.toTarget)),this.fitting=this.fit(e),n.zoom&&this.zoomBy(Math.pow(.72,n.zoom),n.at),this.autoPower&&(this.want=this.fitting,this.anchor.x=this.anchor.y=0);let c=this.half,h=(Math.log(this.want)-Math.log(this.power))*fn(l?3.2:5,t),d=JS*t*(l?1:4);this.power*=Math.exp(K(h,-d,d));let f=2*this.half/s,u=n.x||n.y;if(u&&(this.shift(-n.x*f,n.y*f),this.centring=!1),(this.anchor.x||this.anchor.y)&&this.shift(this.anchor.x*(c-this.half),this.anchor.y*(c-this.half)),this.centring){let N=1-fn(4,t);this.pan.x*=N,this.pan.y*=N,Math.hypot(this.pan.x,this.pan.y)<this.half*1e-4&&(this.centring=!1)}this.tracking&&(this.frame(this.toTarget,this.aim),this.look.set(this.pan.x,this.pan.y,-1).normalize().applyQuaternion(this.aim),Math.hypot(this.pan.x,this.pan.y)>.9&&u&&(this.tracking=!1)),this.frame(this.look,this.aim),this.right.copy(qg).applyQuaternion(this.aim),this.up.copy(Xg).applyQuaternion(this.aim),this.sharp=l?.5:.5+.2*Math.sin(Math.log10(this.far)*1.3)+.14*Math.sin(Math.log10(this.power)*2.1),this.autoFocus?(this.slide+=((this.sharp-this.focus)*46-this.slide*8.5)*Math.min(t,.05),this.focus=K(this.focus+this.slide*Math.min(t,.05),0,1)):this.slide=0;let v=ne[a.body],x=cu.copy(e.sky.pos[a.body]).sub(e.sky.pos[e.ref]).sub(e.pos),m=x.length(),p=v.radius;l?(x.copy(this.toTarget),m=this.far,p=l.radius):x.divideScalar(m||1);let g=!l&&a.body===0&&m<p*400&&this.blocked(e)!==e.body.name?m:Math.min(m,p*KS),_=m/g,S=this.look.dot(x),w=this.half*_,b=QS.copy(this.look).addScaledVector(x,-S).clone(),y=b.length(),M=S>0?y/S:9,P=l?.shape==="star"?p/m/this.half*s/2:0;if(this.body=a.body,l?P>.4:a.kind!=="station"&&a.body!==e.ref&&w<.7&&M*_<.7){this.widen=_,o.ref=a.body,l?o.pos.copy(l.at).sub(He[e.sky.home].at).multiplyScalar(Mt).sub(e.sky.pos[0]).addScaledVector(x,-g):o.pos.copy(x).multiplyScalar(-g);let N=new T().copy(x);y>1e-15&&N.addScaledVector(b.divideScalar(y),Math.min(M*_,3)).normalize(),this.frame(N,o.quat),this.seen.copy(N)}else this.widen=1,o.ref=e.ref,o.pos.copy(e.pos).addScaledVector(e.around.up,5),o.quat.copy(this.aim),this.seen.copy(this.look);o.fov=K(2*Math.atan(this.half*this.widen)/Pe,1e-7,80),this.warm+=((this.infrared?1:0)-this.warm)*fn(6,t),Math.abs(this.warm-(this.infrared?1:0))<.01&&(this.warm=this.infrared?1:0);let C=this.field/Pe,L=this.widen>=3&&!l?1:1-K((C-4)/5,0,1),k=innerWidth/innerHeight;this.gaze={body:l?-1:this.body,dir:this.seen,spread:Math.atan(Math.tan(o.fov*Pe/2)*Math.hypot(1,k)),filter:!l&&this.widen>1,deep:{right:this.right,up:this.up,look:this.look,tanX:this.half*k,tanY:this.half,ship:e.place(new T),show:L,clear:this.warm},only:!!l&&L===1,star:l&&P>.4?{rel:x.clone().multiplyScalar(g/p*Hg),radius:Hg,T:l.T,turn:l.id.length*1.7+l.radius*1e-7,share:En(.4,1.6,P),dark:En(1,12,P)}:null}}seen=new T;blocked(e){let t=this.target;for(let n=0;n<ne.length;n++){if(n===t.body&&t.kind==="body")continue;cu.copy(e.sky.pos[n]).sub(e.sky.pos[e.ref]).sub(e.pos);let s=cu.dot(this.toTarget);if(!(s<=0||s>this.far+(n===t.body?-ne[n].radius*.02:0))&&cu.addScaledVector(this.toTarget,-s).length()<ne[n].radius*.998)return ne[n].name}return null}},tM=i=>["Sagittarius A*","S2","Pistol Star","Westerlund 1","Stephenson 2 DFK 1"].includes(i.id);var Vs=i=>({kind:"sky",body:0,name:i.name,sight:i}),Cn=[1,2,3,4,5,6,7,8,9,10,15,20,25,30,35,40,45,50,60,70,80,90,100,150,200,300,500,1e3,2e3,5e3,1e4,1e5,1e6],Va=Cn.indexOf(100),nM=()=>({pitch:0,yaw:0,roll:0,lift:0,side:0,throttle:0,boost:!1,brake:!1}),If=["hover","main","cruise","fast","super","star"],$g=ds(new Date("1900-01-01T00:00:00Z")),Yg=ds(new Date("2100-01-01T00:00:00Z")),wr={main:"Main engines",hover:"Hover",cruise:"Light drive",fast:"Faster light drive",super:"Super light drive",star:"Star drive"},Jg={main:"Main",hover:"Hover",cruise:"Light",fast:"Faster",super:"Super",star:"Star"},Ua={steady:"Steady",prograde:"Along your path",retrograde:"Against your path",normal:"Orbit north",antinormal:"Orbit south",out:"Away from the world",in:"At the world",target:"At the target",level:"Level with the horizon",free:"Free spin"},Kg=["steady","level","prograde","retrograde","target","out"],Gn=new T,zs=new T,iM=new Ce,Ar=new Be,sM=new Be,Er=(i,e,t=new Be)=>t.setFromRotationMatrix(iM.lookAt(new T,i,e));function rM(i){let e=document.createElement("canvas").getContext("webgl2"),t=e?.getExtension("WEBGL_debug_renderer_info"),n=e&&t?String(e.getParameter(t.UNMASKED_RENDERER_WEBGL)):"";return e?.getExtension("WEBGL_lose_context")?.loseContext(),i<=4||/SwiftShader|llvmpipe|Mali|Adreno|PowerVR|Intel(?!.*Arc)|Radeon\(TM\) Graphics|Vega \d+ Graphics/i.test(n)?"medium":"high"}var uu=class{settings=zg();screen="title";world;ship;pilot;model;built;sound=new ru;input;pool;rocks;sky=new Ds;view="chase";warp=0;frozen=!1;scope=new hu;panel=null;lastLight="cruise";target=null;mission=null;step=0;elapsed=0;flags={dark:0};sunSeen=1;messages=[];loading=0;dim=0;now=0;fps=60;failed=null;cam={ref:0,pos:new T,quat:new Be,fov:60};overlay;hudOn=!0;lastStart=null;slow=0;snap=3;blast=0;lostAt=0;matePos=new T;mateVel=new T;changed=new Set;constructor(e,t){this.overlay=t;let n=navigator.hardwareConcurrency||4,s=this.settings,r=ag[s.quality==="auto"?rM(n):s.quality];this.pool=new jh("ground.js",K(n-2,2,6)),this.world=new Xh(e,this.pool,r),this.world.onlineEarth=s.onlineEarth,this.world.stars.showLines(s.constellations),this.model=new Qh(this.world.solid,this.world.post.view,this.world.scene,this.world.shadows.scene),this.built=new su(this.world.solid,this.world.scene,this.world.shadows.scene),this.rocks=new Ph(this.world.solid,this.world.scene,this.world.shadows.scene),this.ship=new Mh((o,a,l)=>{let c=this.world.surface(o);return!c||!c.ready||c.groundAt(a,l)<0?!1:(this.built.pad(o,a,l),!0)}),this.pilot=new ho(this.ship),this.input=new ou(t),this.input.onAction=o=>this.act(o),kg(),this.applySettings(),this.backdrop()}subscribe(e){return this.changed.add(e),()=>{this.changed.delete(e)}}refresh(){for(let e of this.changed)e()}go(e){this.screen=e,this.input.enabled=e==="flight",this.input.clear(),e==="title"&&!this.mission&&this.lastStart&&(this.lastStart=null),this.refresh()}say(e,t="info"){this.messages.at(-1)?.text===e&&this.now-this.messages.at(-1).at<3||(this.messages=[...this.messages.slice(-2),{text:e,kind:t,at:this.now}],this.refresh())}applySettings(){let e=this.settings;Vg(e),this.sound.volume=e.volume,this.sound.music=e.music,this.ship.invincible=!e.tough,this.world.stars.showLines(e.constellations),this.refresh()}whenSun(e,t,n,s){let r=Math.min(Math.abs(360/ne[e].spin[3])*86400||26e5,3e7),o=c=>(this.sky.update(c),Math.asin(K(Gn.copy(t).applyQuaternion(this.sky.rot[e]).dot(zs.copy(this.sky.pos[e]).normalize().negate()),-1,1))/Pe),a=s,l=1e9;for(let c=0;c<=200;c++){let h=s+c/200*r*1.06,d=o(h),f=o(h+r/2e3)>d,u=Math.abs(d-n)+(f?0:4);u<l&&(l=u,a=h)}return a}begin(e,t){this.lastStart=e,this.mission=t,this.step=0,this.elapsed=0,this.flags.dark=0,this.messages=[],this.warp=0,this.frozen=!1,this.panel=null,this.blast=0,this.lostAt=0,this.pilot.stop(),this.target=t?.steps[0].target??null;let n=this.ship;n.goHome(e.kind==="spot"&&e.star||0);let s=e.time?ds(new Date(e.time)):e.kind==="spot"&&e.at!==void 0?e.at:ds(new Date);if(n.mate=null,n.gearDown=e.kind==="site"||e.kind==="spot"&&e.how==="ground",e.kind==="station"){let r=new T,o=new T;for(let l=0;l<90&&(bo(s,r,o),this.sky.update(s),!(Gn.copy(r).normalize().dot(zs.copy(this.sky.pos[Rn]).normalize().negate())>.45&&o.dot(zs)>0));l++)s+=62;bo(s,r,o);let a=o.clone().normalize();n.teleport(Rn,r.clone().addScaledVector(a,-e.away).addScaledVector(Gn.copy(r).normalize(),-26),o,Er(a,Gn),s),n.level.main=1}else if(e.kind==="spot")this.arriveAt(e,s);else{let r=e.kind==="orbit"?null:ui(e.site),o=dt[e.kind==="orbit"?e.body:r.body],a=ne[o],l=e.kind==="orbit"?Si(e.lat??0,e.lon??0):Si(r.lat,r.lon),h=((p,g)=>{let _=new T(0,1,0).addScaledVector(p,-p.y).normalize(),S=_.clone().cross(p);return _.multiplyScalar(Math.cos(g*Pe)).addScaledVector(S,Math.sin(g*Pe))})(l,e.heading??90);if(e.kind==="air"&&e.away){let p=e.away/a.radius,g=l.clone().multiplyScalar(Math.cos(p)).addScaledVector(h,-Math.sin(p)).normalize();h=h.multiplyScalar(Math.cos(p)).addScaledVector(l,Math.sin(p)).normalize(),l=g}e.sun!==void 0&&!e.time&&o&&(s=this.whenSun(o,l,e.sun,s)),this.sky.update(s);let d=this.sky.rot[o],f=l.clone().applyQuaternion(d),u=h.clone().applyQuaternion(d),v=e.kind==="site"?5e3:e.alt,x=f.clone().multiplyScalar(a.radius+v),m=new T().crossVectors(this.sky.omega[o],x);e.kind==="orbit"&&m.copy(u).multiplyScalar(a.gm?Math.sqrt(a.gm/x.length()):0),e.kind==="air"&&m.addScaledVector(u,e.speed).addScaledVector(f,e.climb??0),n.teleport(o,x,m,Er(u,f),s),n.level.main=5,n.level.hover=3,n.level.cruise=8,(e.kind==="site"||e.kind==="air"&&e.mode==="hover")&&(n.mode="hover")}this.view="chase",this.zoom=1,this.head.yaw=this.head.pitch=0,this.orbitCam.yaw=n.gearDown?.55:.25,this.orbitCam.pitch=.16,this.orbitCam.dist=46,this.orbitCam.frame.copy(n.quat),this.orbitCam.idle=0,this.loading=0,this.loadStart=this.now,this.placing=e.kind==="site"||e.kind==="spot"&&e.how==="ground"?0:e.kind==="spot"&&e.how==="air"?3e3:null,this.snap=6,this.dim=0,this.go("flight"),this.input.enabled=!1}restart(){this.lastStart&&this.begin(this.lastStart,this.mission)}loadStart=0;placing=null;arriveAt(e,t){let n=this.ship,s=dt[e.body],r=ne[s],o=Ht(r);this.sky.update(t);let a=Si(e.lat,e.lon),l=new T(0,1,0).addScaledVector(a,-a.y);l.lengthSq()<1e-8&&l.set(1,0,0);let c=this.sky.rot[s],h=a.clone().applyQuaternion(c),d=l.normalize().cross(a).applyQuaternion(c),f=r.radius/Math.sqrt(1-a.y**2+a.y**2/(r.squash??1)**2),u=e.how==="inside"?Math.max(f*(1-(e.depth??1)),r.radius*2e-4):e.how==="orbit"?r.radius+Math.max(n.orbitFloor(r)*1.5,r.radius*(r.kind==="star"?.8:o?.5:.12)):f+(o?r.kind==="star"?.05*r.radius:r.air.scaleHeight*1.5:5e3),v=h.clone().multiplyScalar(u),x=new T().crossVectors(this.sky.omega[s],v);e.how==="orbit"&&x.copy(d).multiplyScalar(Math.sqrt(r.gm/u)),n.teleport(s,v,x,Er(d,h),t),e.how==="orbit"?(n.startKeep(!1),o&&(n.quat.copy(Er(h.clone().negate(),d)),n.hold="in")):n.mode="hover",n.level.main=5,n.level.hover=3}quickGo(e,t,n,s,r,o=0){let{mission:a,step:l,elapsed:c,target:h}=this,d={...this.ship.level};this.begin({kind:"spot",body:ne[e].id,star:o,lat:t,lon:n,how:s,depth:r,at:this.ship.t},a),this.step=l,this.elapsed=c,this.target=h,Object.assign(this.ship.level,d),this.sound.good(),this.refresh()}prepare(){let e=this.ship,t=e.around.alt<6e4&&e.body.kind==="rock",n=this.now-this.loadStart,s=this.world.surface(e.ref),r={h:0,normal:new T,size:1e9},o=!t;if(t&&s?.ready){let l=e.toBody(e.pos,new T);if(s.groundAt(l,r)>=0){if(this.built.pad(e.ref,l,r),this.placing!==null){let c=e.around.up;e.pos.copy(c).multiplyScalar(e.body.radius+r.h+co+this.placing),e.airVelocity(e.vel)}o=r.size<(e.around.alt<9e3||this.placing===0?90:3e3)||n>25}}let a=o&&n>.9&&(!e.ref||this.world.visuals[e.ref].loaded!==!1)?1:.94*(1-Math.exp(-n/4));this.loading=Math.max(this.loading,Math.min(a,.94)),(o&&n>.9||n>40)&&(this.placing===0&&e.park(),this.placing=null,this.loading=1,this.snap=3,this.input.enabled=this.screen==="flight",this.world.onlineEarth&&e.body.id==="earth"&&s?.offline&&this.say("Satellite photos are not reachable, so Earth uses the built-in map.","warn"),this.refresh())}backdrop(){this.ship.goHome(0);let e=this.ship,t=ds(new Date("2026-10-22T09:00:00Z")),n=dt.earth;this.sky.update(t);let s=this.sky.pos[n].clone().normalize().negate(),r=new T(0,1,0).cross(s).normalize(),o=s.clone().multiplyScalar(.42).addScaledVector(r,.86).addScaledVector(new T(0,1,0),.2).normalize(),a=o.clone().multiplyScalar(ne[n].radius+42e4),l=r.clone().addScaledVector(o,-r.dot(o)).normalize().negate();e.gearDown=!1,e.teleport(n,a,l.clone().multiplyScalar(Math.sqrt(ne[n].gm/a.length())),Er(l,o),t),this.orbitCam.yaw=2.5,this.orbitCam.pitch=.2,this.orbitCam.dist=40,this.orbitCam.frame.copy(e.quat),this.loading=1,this.view="chase",this.target=null,this.mission=null,this.snap=5,this.dim=0}toTitle(){this.pilot.stop(),this.warp=0,this.frozen=!1,this.panel=null,this.world.gaze=this.world.home=null,this.backdrop(),this.lastStart=null,this.go("title")}act(e){let t=this.ship;if(this.sound.start(),e==="menu"){this.screen==="flight"?this.loading>=1&&this.go("pause"):this.screen==="pause"||this.screen==="map"?this.go("flight"):this.screen!=="title"&&this.screen!=="lost"&&this.screen!=="won"&&this.go(this.lastStart?"pause":"title");return}if(this.screen!=="flight"||this.loading<1||t.crashed)return;let n=s=>(s?(this.say(s,"warn"),this.sound.bad()):this.sound.click(),!s);switch(e){case"levelUp":case"levelDown":{if(this.view==="scope"){this.scope.zoomBy(e==="levelUp"?1.5:1/1.5);break}this.pilotOff(),t.setLevel(t.level[t.mode]+(e==="levelUp"?1:-1)),this.sound.click();break}case"cut":t.throttle=0,this.pilotOff(),t.mode==="main"&&this.input.held("cut")&&this.sound.click();break;case"hover":this.engine(t.mode==="hover"?"main":"hover");break;case"cruise":this.engine(t.light?t.around.inside<1?"hover":"main":this.lastLight);break;case"engine1":case"engine2":case"engine3":case"engine4":case"engine5":case"engine6":this.engine(If[+e[6]-1]);break;case"scope":this.useScope(this.view!=="scope");break;case"infrared":this.view==="scope"&&(this.scope.infrared=!this.scope.infrared,this.sound.click());break;case"orbit":this.panel=this.panel==="orbit"?null:"orbit",this.sound.click();break;case"pauseTime":this.frozen=!this.frozen,this.sound.click();break;case"gear":t.gearDown=!t.gearDown,this.sound.click(),this.say(t.gearDown?"Wheels coming down.":"Wheels folding away.");break;case"land":n(this.pilot.landHere())&&this.say("Landing here.");break;case"autopilot":if(this.pilot.on){this.pilotOff();break}if(!this.target){this.say(`Choose a target first: press ${za("map")}.`,"warn"),this.sound.bad();break}this.flyTo(this.target);break;case"hold":{let s=this.target?Kg:Kg.filter(r=>r!=="target");t.hold=s[(s.indexOf(t.hold)+1)%s.length],this.say(`Nose: ${Ua[t.hold].toLowerCase()}.`),this.sound.click();break}case"view":{let s=["chase","cockpit","nose"];this.useScope(!1),this.view=s[(s.indexOf(this.view)+1)%3],this.head.yaw=this.head.pitch=0,this.zoom=1,this.snap=1,this.sound.click();break}case"map":this.go("map"),this.sound.click();break;case"next":if(this.view==="scope"&&this.scope.sight){this.nextSight();break}else{let s=this.nearby(),r=s.findIndex(a=>a.name===this.target?.name),o=s[(r+1)%s.length];this.setTarget(o),this.view==="scope"&&this.scope.point(o);break}case"warpUp":this.setWarp(this.warp+1);break;case"warpDown":this.setWarp(this.warp-1);break;case"help":this.go("controls");break;default:}this.refresh()}engine(e){let t=this.ship,n=t.mode,s=t.around.inside<1;if(this.pilotOff(),e===n&&!t.keep)return;let r=t.setMode(e);if(r){this.say(r,"warn"),this.sound.bad(),this.refresh();return}this.sound.click(),ks(e)&&(this.lastLight=e);let o=e==="cruise"?"10":e==="fast"?"100":e==="super"?"1000":"10 million",a=`Raise the level and hold ${za("faster")}.`;this.say(ks(e)?`${wr[e]}: up to ${o} times the speed of light. ${a}`:e==="hover"?"Hover: the computer holds you up.":ks(n)&&this.deep?"Light drive off. You are in open space between the stars.":ks(n)&&!s?`Light drive off. You are in orbit around ${t.ref?t.body.name:hi()}.`:"Main engines: you fly by momentum now."),this.refresh()}useScope(e,t){if(e===(this.view==="scope")&&!t)return;if(this.snap=2,this.sound.click(),!e){this.view="chase",this.world.gaze=this.world.home=null,this.refresh();return}this.view="scope";let n=t??this.scope.target??this.target;if(n&&!n.body&&n.kind!=="sky"&&!Wi(this.ship,n,0)&&(n=Vs(Bd(n.kind==="body"||n.kind==="orbit"?n.star??0:0))),n?.kind==="sky"&&n.sight.star===this.ship.sky.home&&(n=Bn(n.sight.star)),n)this.scope.point(n);else{let s=this.ship,r=ne.map((o,a)=>({b:o,k:o.radius/this.reach(rn(o.id)),i:a})).filter(o=>o.i&&o.i!==s.ref).sort((o,a)=>a.k-o.k);for(let{b:o}of r){let a=rn(o.id);if(this.scope.point(a),this.scope.far=this.bearing(a,this.scope.toTarget),!this.scope.blocked(s))break}}this.refresh()}nextSight(){let e=Rt.findIndex(n=>n.id===this.scope.sight?.id),t=Vs(Rt[(e+1)%Rt.length]);this.useScope(!0,t),this.say(`${t.name}.`)}randomStar(){this.useScope(!0,Vs(this.world.stars.deep.random()))}pickSky(e,t){let n=this.scope,s=innerHeight/2,r=(e-innerWidth/2)/s,o=(s-t)/s,a=new T;if(Math.hypot(r,o)>.95)return;let l=null,c=.07;for(let f of ne.map(u=>rn(u.id))){let u=this.bearing(f,a),v=n.project(a);if(!v||!f.body&&this.ship.sky.home)continue;let x=Math.hypot(v[0]-r,v[1]-o)-Ri(f)/u/n.half;x<c&&n.gaze&&!n.gaze.only&&(c=x,l=f)}let h=this.world.stars,d=l&&c<.02?null:h.pick(r/(innerWidth/innerHeight),o,innerWidth/innerHeight,.07);if(d&&(l=Vs(h.deep.sightOf(d))),!d&&!l)for(let f of Rt){let u=Vs(f),v=this.bearing(u,a),x=n.project(a);if(!x)continue;let m=Math.hypot(x[0]-r,x[1]-o)-f.radius/v/n.half;m<c&&(c=m,l=u)}l&&(this.sound.click(),this.bearing(l,a),n.follow(l,a),this.refresh())}enterOrbit(e,t){this.flyTo(t.fixed?lf(e,t.lat,t.lon):km(this.ship,e,t.height,t.tilt))}below(){return Ns(this.ship.toBody(this.ship.pos,new T))}setTime(e){Number.isFinite(e)&&(this.pilotOff(),this.ship.setTime(K(e,$g,Yg)),this.warp=0,this.snap=3,this.orbitCam.frame.copy(this.ship.quat),this.sound.click(),this.refresh())}get rate(){return this.frozen?0:this.warp<0?-Cn[-this.warp-1]:Cn[this.warp]}pilotOff(){this.pilot.on&&(this.pilot.stop(),this.ship.throttle=0,this.say("Autopilot off. You have control."))}setTarget(e){this.target=e,e&&(this.say(`Target: ${e.name}.`),this.sound.click()),this.refresh()}flyTo(e){let t=this.settings.autoOrbit;this.pilot.keepOrbit=t!=="off",this.target=e,(this.warp<0||this.warp>Va)&&(this.warp=0),this.frozen=!1;let[n,s]=this.ship.ref===e.body?this.below():[0,0];this.target.kind==="sky"&&this.target.sight.star!==void 0&&(this.target=e=Bn(this.target.sight.star));let r=this.pilot.goTo(t==="fixed"&&e.kind==="body"&&e.body?lf(e.body,n,s):e);r?(this.say(r,"warn"),this.sound.bad()):(this.say(`Autopilot: flying to ${e.name}.`),this.sound.good()),this.refresh()}nearby(){let e=n=>n.map(s=>({t:s,d:this.reach(s)})).sort((s,r)=>s.d-r.d).slice(0,12).map(s=>s.t);if(this.deep)return e(He.map((n,s)=>Bn(s)).filter(n=>!Wi(this.ship,n,0)||this.ship.pos.length()>1e3*149597870700));let t=ne.map(n=>rn(n.id));return this.ship.ref===Rn&&t.push({kind:"station",body:Rn,name:"Meridian Station"}),e(t.filter(n=>n.body!==this.ship.ref||n.kind==="station"))}get deep(){return!this.ship.ref&&(this.ship.sky.home!==0||this.ship.pos.length()>1e3*149597870700)}reach(e){return e.kind==="station"?this.toStation(Gn).length():ho.locate(this.ship,e,Gn)}bearing(e,t){e.kind==="station"?this.toStation(t):ho.locate(this.ship,e,t);let n=t.length();return t.divideScalar(n||1),n}toStation(e){return bo(this.ship.t,e,new T),e.add(this.ship.sky.pos[Rn]).sub(this.ship.sky.pos[this.ship.ref]).sub(this.ship.pos)}closing(){return this.ship.mate?Gn.copy(this.ship.vel).sub(this.ship.mate.vel).length():1e9}dockGap(){return this.ship.mate?Gn.set(nu.x,nu.y,nu.z).applyQuaternion(this.built.quat).add(this.ship.mate.pos).sub(this.ship.pos).length():1e9}topWarp(e){let t=this.ship;if(this.pilot.on)return Va;if(t.landed||t.keep)return Cn.length-1;if(t.light||t.mode==="hover")return Va;let n=t.quiet(e),s=n?Cn.length-1:Va,r=t.pos.length(),o=n?Math.sqrt(r**3/t.body.gm):1e12,a=t.around.climb<0?t.around.agl/-t.around.climb:1e12,l=0;for(;l<s&&Cn[l+1]<Math.min(o*3,a/2);)l++;return l}setWarp(e){let t=this.ship,n=this.topWarp(this.commands()),s=t.landed||t.keep&&!this.pilot.on,r=K(e,-Cn.length,Cn.length-1);if(this.frozen=!1,r<0&&!s){this.say("Time runs backwards only while you are landed or in an auto orbit.","warn"),this.warp=Math.max(this.warp,0),this.refresh();return}r>n&&r>this.warp?(this.say(n===0?"Too close to the ground to run time faster.":`Time can run up to ${Cn[n]} times faster here.`,"warn"),this.warp=Math.min(this.warp,n)):(this.warp=r,this.sound.click()),this.refresh()}commands(){let e=this.input,t=this.settings.invertPitch?-1:1,n=e.pad(),s=e.touch,r=this.view==="scope"?0:1;return{pitch:K((r*e.axis("noseDown","noseUp")+s.pitch+(n?n.y:0))*t,-1,1),yaw:K(e.axis("yawLeft","yawRight")+r*e.axis("turnLeft","turnRight")+s.yaw+(n?n.x:0),-1,1),roll:K(e.axis("rollLeft","rollRight")+(n?(n.rb?1:0)-(n.lb?1:0):0),-1,1),lift:K(e.axis("down","up")+s.up+(n?-n.ry:0),-1,1),side:K(e.axis("slideLeft","slideRight")+(n?n.rx:0),-1,1),throttle:K(e.axis("slower","faster")+s.faster+(n?n.rt-n.lt:0),-1,1),boost:e.held("boost")||s.boost,brake:e.held("cut")}}frame(e){let t=e/1e3,n=t-this.now,s=K(n,.001,.1);this.now=t,n<.5&&this.pace(n);let r=this.ship,o=this.screen==="flight"&&this.loading>=1,a=this.screen==="title"||!this.lastStart,l=this.commands(),c=this.rate;if((o||a)&&(this.world.storm+=s*(a?1:K(c,-60,60))),o&&this.frozen)this.elapsed+=s;else if(o){let h=Math.abs(l.pitch)+Math.abs(l.yaw)+Math.abs(l.roll)+Math.abs(l.lift)+Math.abs(l.side)+Math.abs(l.throttle)>.15||l.boost;this.pilot.on&&h&&this.pilotOff(),!this.pilot.on&&l.throttle&&(r.throttle=K(r.throttle+l.throttle*s*.75,0,1));let d=this.topWarp(l);this.warp>d&&(this.warp=d===Va?0:d,this.warp||this.say("Time is back to normal.")),this.warp<0&&(!r.landed&&!r.keep||this.pilot.on)&&(this.warp=0),(r.t+s*c*2>Yg||r.t+s*c*2<$g)&&(this.warp=0,this.say("The planets are only worked out for the years 1900 to 2100.","warn")),l=this.fly(s,l),this.follow(s)}else a&&(r.step(s*6,l),this.orbitCam.yaw+=s*.012);this.camera(s,o),this.draw(s,o,l),this.loading<1&&this.prepare(),this.dim=Math.min(1,this.dim+(this.loading>=1?s*1.4:0)),this.pool.pump()}pace(e){this.fps=ua(this.fps,1/Math.max(e,.001),.05),this.slow=e>1/38?this.slow+1:e<1/55?this.slow-.4:this.slow*.98,this.slow>45&&(this.world.autoScale=Math.max(.4,this.world.autoScale*.86),this.slow=0),this.slow<-260&&(this.world.autoScale=Math.min(1,this.world.autoScale*1.1),this.slow=0)}fly(e,t){let n=this.ship,s=this.pilot,r=!s.on&&(n.landed||!!n.keep||n.quiet(t)),o=this.warp,a=performance.now(),l=this.rate;s.on&&(s.phase==="descend"||s.phase==="land")&&!n.landed&&n.around.agl<2500&&(l=Math.min(l,10));let c=e*l,h=r||l<=0?1:Math.max(1,Math.ceil(c*30-.5));for(let d=0;d<h&&this.warp===o&&(s.on&&(t=nM(),s.update(t),s.on||(this.warp=0,s.message&&(this.say(s.message,"good"),this.sound.good()),this.refresh())),this.target?(n.targetDir??=new T,this.bearing(this.target,n.targetDir)):n.targetDir=null,n.step(c/h,t),this.orbitCam.frame.premultiply(n.carried),this.findMate(),this.hear(n),this.elapsed+=Math.abs(c/h),!(d%16===15&&performance.now()-a>12));d++);return t}findMate(){let e=this.ship;if(e.ref!==Rn){e.mate=null;return}bo(e.t,this.matePos,this.mateVel);let t=this.matePos.distanceTo(e.pos),n=t<6e3||this.pilot.on&&this.pilot.goal?.kind==="station";e.mate=n?{pos:this.matePos,vel:this.mateVel}:null}warned=0;hear(e){for(let n of e.events)n.type==="touchdown"&&(this.sound.thump(n.value/6),n.value>9&&!e.invincible&&this.say(`Hard landing: ${n.value.toFixed(1)} m/s.`,"warn")),n.type==="scrape"&&this.sound.thump(.6),n.type==="mode"&&n.value===1&&!this.pilot.on&&this.say(`Light drive off: too close to ${e.body.name}. You are in orbit.`,"warn"),n.type==="enter"&&this.say(n.value?e.ref?`Entering ${e.body.name}. There is no ground: you can fly on to the core.`:`Entering ${hi()}. Your ship cannot burn: you can fly on to the core.`:`You are back outside ${e.ref?e.body.name:hi()}.`,"good"),n.type==="star"&&this.say(`The nearest star is now ${hi()}.`),n.type==="edge"&&(this.pilotOff(),this.say(`This is as far as the ship can go: ${rr} light-years from the Sun.`,"warn")),n.type==="adrift"&&this.say("Auto orbit off. You have control."),n.type==="heat"&&this.now-this.warned>1.2&&(this.warned=this.now,this.sound.alarm(),this.say("The hull is burning. Turn the belly towards the flow.","warn")),n.type==="crash"&&(this.blast=1,this.sound.boom(),this.lostAt=this.now+2.6,this.pilot.stop(),this.warp=0);let t=e.around;!this.pilot.on&&!e.landed&&!e.light&&t.climb<-12&&t.agl/-t.climb<7&&t.agl<4e3&&this.now-this.warned>.9&&(this.warned=this.now,this.sound.alarm(),this.say("Ground ahead: pull up.","warn")),this.pilot.on||(e.mode==="hover"&&!e.landed?t.agl<45&&t.climb<0&&t.vSurf<60&&!e.gearDown?e.gearDown=!0:t.agl>90&&t.vSurf>60&&e.gearDown&&(e.gearDown=!1):e.mode!=="hover"&&e.gearDown&&t.agl>600&&(e.gearDown=!1)),this.lostAt&&this.now>this.lostAt&&(this.lostAt=0,this.go("lost"))}follow(e){let t=this.mission;if(this.flags.dark=this.sunSeen<1e-4?this.flags.dark+e*Math.max(0,this.rate):this.flags.dark,!(!t||this.ship.crashed||this.step>=t.steps.length)&&t.steps[this.step].done(this)){if(this.step++,this.sound.good(),this.step<t.steps.length){let n=t.steps[this.step].target;n&&(this.target=n),this.refresh();return}Gg(t.id),this.warp=0,this.go("won")}}stay(){this.mission=null,this.go("flight")}orbitCam={yaw:.3,pitch:.16,dist:46,frame:new Be,idle:0,shake:0};head={yaw:0,pitch:0};zoom=1;camera(e,t){let n=this.ship,s=this.input.look,r=this.orbitCam,o=this.cam,a=n.around,l=s.x,c=s.y;if(s.x=s.y=0,this.view!=="scope"&&(s.tap=null),o.ref=n.ref,this.view==="scope"){let d=this.scope,f=this.input,u=innerHeight/2,v=e*u*.9;s.tap&&(this.pickSky(s.tap.x,s.tap.y),s.tap=null),d.update(n,e,{x:l-f.axis("turnLeft","turnRight")*v,y:c+f.axis("noseUp","noseDown")*v,zoom:s.zoom,at:{x:(s.at.x-innerWidth/2)/u,y:(u-s.at.y)/u}},innerHeight,(x,m)=>this.bearing(x,m),o),this.world.gaze=d.gaze&&{...d.gaze,filter:d.gaze.filter||d.gaze.body===0&&this.sunSeen>.001},this.world.home=o.ref!==n.ref||d.gaze?.star?{body:n.ref,rel:Gn.copy(n.pos).negate().clone()}:null,s.zoom=0;return}if(this.view==="chase"){s.zoom&&(r.dist=K(r.dist*Math.pow(1.14,s.zoom),19,320)),l||c?(r.yaw-=l*.0052,r.pitch=K(r.pitch+c*.0045,-1.45,1.5),r.idle=0):r.idle+=e,t&&r.idle>5&&!n.landed&&(n.throttle>.02||a.vSurf>15)&&!s.dragging&&(r.yaw=Math.atan2(Math.sin(r.yaw),Math.cos(r.yaw)),r.yaw*=1-fn(.7,e),r.pitch+=(.16-r.pitch)*fn(.7,e));let d=Gn.set(0,0,-1).applyQuaternion(n.quat),f=zs.copy(d).addScaledVector(a.up,-d.dot(a.up)),u=Ht(n.body)?Math.max(0,a.alt):a.agl,v=f.lengthSq()>.02&&!n.light?K(n.landed||n.mode==="hover"?1.2-u/9e4:.75-u/4e4,0,1):0;if(Ar.copy(n.quat),v>0){let w=n.mode==="hover"||n.landed?0:.8;Ar.slerp(Er(f.normalize().lerp(d,w).normalize(),a.up,sM),v)}r.frame.slerp(Ar,this.snap>0?1:fn(n.light?5:3.6,e*(t?K(this.rate,1,4):1)));let x=Math.cos(r.pitch),m=zs.set(Math.sin(r.yaw)*x,Math.sin(r.pitch),Math.cos(r.yaw)*x).multiplyScalar(r.dist).applyQuaternion(r.frame),p=Gn.set(0,1,0).applyQuaternion(r.frame),g=new T().copy(n.pos).addScaledVector(p,r.dist*.07);o.pos.copy(g).add(m);let _=this.world.surface(n.ref),S={h:0,size:0};if(_&&a.agl<3e3&&_.groundAt(n.toBody(o.pos,new T),S)>=0){let w=o.pos.length(),b=n.body.radius+S.h+1.6;w<b&&o.pos.multiplyScalar(b/w)}Er(g.sub(o.pos).normalize(),p,o.quat),o.fov=this.settings.fov*(n.light?1+.16*K(Math.log10(Math.max(1,n.cruiseSpeed/1e6))/3.5,0,1.4):1)}else{this.head.yaw=K(this.head.yaw-l*.0035/this.zoom,-2,2),this.head.pitch=K(this.head.pitch-c*.0035/this.zoom,-.9,1.1),s.zoom&&(this.zoom=K(this.zoom*Math.pow(.86,s.zoom),1,12));let d=this.view==="cockpit"?Gn.set(Jh.x,Jh.y,Jh.z):Gn.set(0,.4,-14.2);o.pos.copy(n.pos).add(d.applyQuaternion(n.quat)),o.quat.copy(n.quat).multiply(Ar.setFromAxisAngle(zs.set(0,1,0),this.head.yaw)).multiply(Ar.setFromAxisAngle(zs.set(1,0,0),this.head.pitch-(this.view==="cockpit"?.17:0))),o.fov=(this.settings.fov+4)/this.zoom}s.zoom=0;let h=n.crashed||!t?0:K(n.dynamic/6e4,0,1)*.5+(n.fx.boost?.25:0)+n.fx.main*.1*(n.mode==="main"?1:.3);if(r.shake+=(h-r.shake)*fn(5,e),r.shake>.005){let d=this.now*40,f=r.shake*(this.view==="chase"?.0016:.003);o.quat.multiply(Ar.set(Math.sin(d*1.7)*f,Math.sin(d*2.3+1)*f,Math.sin(d*1.3+2)*f,1).normalize())}}draw(e,t,n){let s=this.world,r=this.ship,o=innerWidth,a=innerHeight,l=r.around,c=new T().copy(r.pos).add(r.sky.pos[r.ref]).sub(r.sky.pos[this.cam.ref]).sub(this.cam.pos),h=this.view==="scope";s.resize(o,a,h);let d=r.light&&!h?Math.tanh(r.cruiseSpeed/299792458*.8)*(r.mode==="star"?.6:.93):0;s.beta.copy(r.forward).multiplyScalar(d),s.place(r.sky,this.cam);let f=!!r.crashed,u=this.view!=="chase";this.model.inside=this.view==="cockpit"&&!f,this.model.update(c,r.quat,r.gear,this.now,{main:r.fx.main,lift:r.fx.lift,lamps:!0}),(f||this.view==="nose"||h)&&this.model.hide(f||h),s.post.final.u.uBlur.value=h?this.scope.blur:0;let v=K(s.energyHere*(.2*(l.density>.02?1:.35))*Math.max(.02,s.sunHere.g),.004,.6);this.model.inside&&(wg(this),this.model.cockpit.update(this.model.matrix,{pitch:n.pitch,yaw:n.yaw,roll:n.roll,throttle:r.throttle},v));let x=r.gear>.5&&!f&&s.sunHere.g<.35?1.4*(1-s.sunHere.g/.35):0;s.solid.uLampOn.value=x,x&&(s.solid.uLampPos.value.set(0,-1.6,-9).applyQuaternion(r.quat).add(c),s.solid.uLampDir.value.set(0,-.5,-.86).normalize().applyQuaternion(r.quat)),this.built.update(r.sky,r.t,M=>s.surface(M),M=>s.visuals[M].rel,this.now);let m=s.visuals[r.ref];this.rocks.update(r.body,s.surface(r.ref),m.rel,r.sky.rot[r.ref],l.agl),s.post.final.u.uDim.value=this.dim*this.dim*(3-2*this.dim);let p=K((r.skin-900)/1300,0,1.3)*(r.heat>2e4?1:0);s.post.final.u.uHeat.value.w=this.view==="cockpit"?p*.8:0,this.sunSeen=1;let g=Gn.copy(l.surfaceVel).normalize().applyQuaternion(Ar.copy(r.quat).invert()),_=r.groundKnown&&l.agl<40&&r.body.kind==="rock"&&!r.landed,S=r.light?r.vel:r.mate?zs.copy(r.vel).sub(r.mate.vel):l.surfaceVel,w=s.solid.uGround.value,b=s.solid.uSunLight.value;s.blind=this.loading<1,s.render(r.sky,e,this.now,this.snap>0,c,()=>{this.model.glow.update(this.model.matrix,{time:this.now,dt:t?e:0,main:r.fx.main,lift:r.fx.lift,boost:r.fx.boost,cruise:r.light,pressure:l.pressure,heat:p,flow:g,vel:S,speed:t&&!this.frozen&&!h&&(r.light||r.mate||l.agl<12e3||l.density>1e-4)?S.length():0,drive:r.mode,own:!u&&!f,bright:(.25+.75*K(s.sunHere.g,0,1))*(r.light?.6:.4),blast:this.blast,at:c,ground:_?{up:l.up,below:new T().copy(c).addScaledVector(l.up,-l.agl),height:l.agl,color:new T(w.r*b.r,w.g*b.g,w.b*b.b).multiplyScalar(.32),vacuum:l.density<.001}:null}),this.model.glow.render(s.renderer,s.post.lit,s.camera)}),this.sunSeen=s.sunSeen(c),this.blast>0&&(this.blast=Math.max(0,this.blast-e/2.2)),this.snap>0&&this.snap--;let y=K(l.pressure/40,0,1);this.sound.update({main:t?r.fx.main:0,lift:t?r.fx.lift:0,rcs:t?K(Math.abs(r.fx.rcs.x)+Math.abs(r.fx.rcs.y)+Math.abs(r.fx.rcs.z),0,1):0,wind:t?K(Math.sqrt(r.dynamic/3e4),0,1):0,drive:t&&r.light?.5+.5*r.throttle:0,pitch:r.light?K(Math.log10(Math.max(1,r.cruiseSpeed/1e4))/5.5,0,1):0,inside:u,air:y,quiet:f||t&&this.frozen}),_g(this,o,a,t||this.screen==="pause"||this.screen==="map")}get pilotText(){return this.pilot.on?Nm[this.pilot.phase]:""}get date(){return ya(this.ship.t)}siteTargets(e){return e}};var Zg=(i,e,t)=>i.ship.body.id===ui(e).body&&i.reach(gn(ui(e)))<t,Qg=i=>yo(i.ship.pos,i.ship.vel,i.ship.body.gm,new T(0,1,0).applyQuaternion(i.ship.sky.rot[i.ship.ref])),jg=(i,e)=>i.ship.body.id===e,Ga={kind:"station",body:dt.earth,name:"Meridian Station"},$i=[{id:"first",title:"First flight",place:"Taurus-Littrow, Moon",minutes:4,brief:"Learn to fly in the valley where Apollo 17 landed. Take off from the base, cross the valley floor, and set the ship down again.",start:{kind:"site",site:"apollo17",heading:262,sun:22},steps:[{text:"Rise to 40 metres",hint:"Hold the key. The flight computer balances gravity for you.",keys:["up"],done:i=>i.ship.around.agl>40},{text:"Fly forward: reach 40 m/s",hint:"W adds speed up to the limit of your level. Plus and minus change the level.",keys:["faster"],done:i=>!i.ship.landed&&i.ship.around.vSurf>40},{text:"Get 2 km away from the base",hint:"Turn with these keys. Hold Shift to go half as fast again.",keys:["yawLeft","yawRight"],done:i=>i.reach(gn(ui("apollo17")))>2e3},{text:"Stop, then come down on your wheels",hint:"X stops the ship. Hold C to descend: it slows by itself near the ground.",keys:["cut","down"],done:i=>i.ship.landed&&i.reach(gn(ui("apollo17")))>1e3},{text:"Fly back and land on the pad",hint:"Fly by hand, or press P and let the autopilot do it.",keys:["autopilot"],target:gn(ui("apollo17")),done:i=>i.ship.landed&&Zg(i,"apollo17",40)}],end:"You can take off, fly and land. Everything else is a longer version of this."},{id:"orbit",title:"Eight minutes to space",place:"Cape Canaveral, Earth",minutes:6,brief:"Leave from the pad where Apollo 11 left. Climb out of the air, then fly sideways fast enough that you keep falling around the Earth.",start:{kind:"site",site:"ksc",heading:90,sun:18},steps:[{text:"Lift off and climb to 300 m",keys:["up"],done:i=>i.ship.around.agl>300},{text:"Switch to the main engines",hint:"H changes between hovering and main engines. Raise the nose first with the down arrow.",keys:["noseUp","hover"],done:i=>i.ship.mode==="main"&&!i.ship.landed},{text:"Raise the nose to 45\xB0 and climb above 100 km",hint:"Give full throttle with W. More levels with plus give more push.",keys:["faster"],done:i=>i.ship.around.alt>1e5},{text:"Level the nose and burn until the low end of your path is above 120 km",hint:"F once keeps the nose level with the horizon, so that the push goes sideways. Your path is shown below your height.",keys:["hold","faster"],done:i=>{let e=Qg(i);return!e.escaping&&e.rp-i.ship.body.radius>12e4}},{text:"Cut the engines and let the Earth turn below you",keys:["cut"],done:i=>i.ship.throttle===0&&i.ship.mode==="main"}],end:"You are in orbit. With the engines off you will stay here for years."},{id:"dock",title:"Meet the station",place:"Low Earth orbit",minutes:5,brief:"Meridian Station flies 420 km up at 7.7 km/s. You start behind it. Close the gap slowly and stop beside the docking arm.",start:{kind:"station",away:900},steps:[{text:"Move towards the station: get within 300 m",hint:"Use level 1 and short pushes. In space nothing slows you down.",keys:["faster","\u2212"],target:Ga,done:i=>i.reach(Ga)<300},{text:"Stop next to it: within 120 m and slower than 1 m/s",hint:"X cuts the engines and matches the speed of the station.",keys:["cut"],target:Ga,done:i=>i.reach(Ga)<120&&i.closing()<1},{text:"Drift to the green ring: within 40 m, slower than 0.5 m/s",hint:"Small thrusters move you up, down and sideways.",keys:["up","down","slideLeft","slideRight"],target:Ga,done:i=>i.dockGap()<40&&i.closing()<.5}],end:"Contact. The station crew is waiting on the other side of the hatch."},{id:"entry",title:"Coming home",place:"Above the Atlantic, Earth",minutes:6,brief:"You are falling into the air at 6.6 km/s, which is 24,000 km/h. Keep the black belly forward so that the heat shield takes the fire, then land near Algiers.",start:{kind:"air",site:"algiers",alt:88e3,away:41e5,speed:6600,heading:35,climb:-150,mode:"main",sun:30},steps:[{text:"Raise the nose to about 40\xB0 and hold it there",hint:"Watch the skin temperature. If it climbs too far, show more belly.",keys:["noseUp"],done:i=>i.ship.around.alt<75e3||i.ship.skin>1100},{text:"Slow down below 1 km/s without burning up",hint:"This takes about ten minutes. Run time faster with this key, or hold it.",keys:["warpUp"],done:i=>i.ship.around.vSurf<1e3&&i.ship.around.alt<7e4},{text:"Switch to hovering and land anywhere on dry ground",hint:"Press L to let the autopilot land, or fly to Algiers first.",keys:["hover","land"],target:gn(ui("algiers")),done:i=>i.ship.landed}],end:"Home. The hull is still warm."},{id:"mars",title:"The river that dried",place:"Jezero crater, Mars",minutes:5,brief:"Perseverance drove here to look for old life. Drop from orbit through thin air and land on the pad inside the crater.",start:{kind:"orbit",body:"mars",alt:18e4,lat:14,lon:60,heading:75,sun:24},steps:[{text:"Turn around and brake: bring your low point under 40 km",hint:"Press F until the nose points against your path. Then use the engines.",keys:["hold","faster"],target:gn(ui("jezero")),done:i=>Qg(i).rp-i.ship.body.radius<4e4||i.ship.around.alt<6e4},{text:"Come below 25 km and switch to hovering",keys:["hover"],target:gn(ui("jezero")),done:i=>jg(i,"mars")&&i.ship.mode==="hover"&&i.ship.around.alt<25e3},{text:"Land within 2 km of the base",keys:["down","autopilot"],target:gn(ui("jezero")),done:i=>i.ship.landed&&Zg(i,"jezero",2e3)}],end:"You are parked on the floor of a lake that dried up three and a half billion years ago."},{id:"rings",title:"Above the rings",place:"Saturn",minutes:5,brief:"Light from the Sun needs more than an hour to reach Saturn. Your super light drive needs a minute and a half. Cross the space between the planets and look down on the rings.",start:{kind:"orbit",body:"earth",alt:9e5,lat:-20,lon:10,heading:60,sun:40},steps:[{text:"Choose Saturn as your target",hint:"Open the map and pick Saturn, or press T until it is chosen.",keys:["map","next"],done:i=>i.target?.body===dt.saturn},{text:"Turn towards it and start the light drive",hint:"P does everything for you. By hand: F until the nose holds the target, then J.",keys:["autopilot","cruise"],target:rn("saturn"),done:i=>i.ship.light},{text:"Go faster than light",hint:"Raise the level with plus and hold W. The drive slows down by itself near worlds.",target:rn("saturn"),done:i=>i.ship.cruiseSpeed>299792458},{text:"Arrive at Saturn",hint:"Ten times the speed of light still takes eight minutes. The super light drive is a hundred times faster.",keys:["engine5"],target:rn("saturn"),done:i=>jg(i,"saturn")&&i.ship.mode==="main"&&i.ship.around.alt<4*ne[dt.saturn].radius}],end:"Billions of pieces of ice, from dust to houses, in a sheet about ten metres thick."},{id:"eclipse",title:"Two minutes of night",place:"Northern Spain, 12 August 2026",minutes:4,brief:"The shadow of the Moon crosses Spain just before sunset. Climb to clear air, turn to the Sun, and wait for the light to go out.",start:{kind:"air",site:"eclipse",alt:9500,away:0,speed:0,heading:284,mode:"hover",time:"2026-08-12T18:27:15Z"},steps:[{text:"Find the Sun, low in the west",hint:"Sit in the nose with this key, twice. Scroll to look closer and drag to look around.",keys:["view"],done:i=>i.elapsed>20},{text:"Wait for the last bead of sunlight to disappear",hint:"Less than a minute now. The shadow comes from behind the Sun at 3 km/s.",done:i=>i.sunSeen<1e-4},{text:"Look: the corona, and planets in the daytime sky",done:i=>i.flags.dark>25}],end:"The next total eclipse over Spain is less than a year away, on 2 August 2027."}];var a1,pi,e1,Lf=Object.is,du=0,l1=[],fu=[],_n=vt,t1=_n.__r,n1=_n.diffed,i1=_n.__c,s1=_n.unmount;function Nf(i){var e=a1++;_n.__h&&_n.__h(pi,e,du||i),du=0;var t=pi.__H||(pi.__H={__:[],__h:[]});return t.__[e]||(t.__[e]={})}function on(i){return du=1,oM(u1,i)}function oM(i,e,t){var n,s=Nf(2);return s.t=i,s.__c||(s.__=[t?t(e):u1(void 0,e),function(r){var o=(s.__N||s.__)[0],a=s.t(o,r);Lf(o,a)||(s.__N=[a,s.__[1]],s.__c.setState({}))}],s.__c=pi,pi.__f||(pi.__f=!0,pi.shouldComponentUpdate=(n=pi.shouldComponentUpdate,function(r,o,a){var l=this.__H;if(!l)return!0;var c=!1,h=this.props!=r;if(l.__.some(function(f){f.__N&&(c=!0,Lf(f.__[0],f.__N[0])||(h=!0))}),n){var d=n.call(this,r,o,a);return c?d||h:d}return!c||h}))),s.__}function Yi(i,e){var t=Nf(3);!_n.__s&&h1(t.__H,e)&&(t.__P=!0,t.__=i,t.u=e,pi.__H.__h.push(t))}function Un(i){return du=5,kf(function(){return{current:i}},[])}function kf(i,e){var t=Nf(7);return h1(t.__H,e)&&(t.__=i(),t.__H=e),t.__}function c1(i){for(var e,t=[],n=function(){try{Ha(e)}catch(s){i?_n.__e(s,{__:(e=e.__P)&&e.__v}):(e.__c=function(){throw s},t.push(e))}};e=fu.shift();)n();fu=t}function aM(){var i;do for(c1(1);i=l1.shift();){var e=i.__H;if(i.__P&&e)try{e.__h.some(Ha),e.__h.some(Df),e.__h=[]}catch(t){e.__h=[],_n.__e(t,i.__v)}}while(fu.length)}_n.__k=c1,_n.__r=function(i){t1&&t1(i);var e=i.__c,t=e.__H;t&&(pi==e?e.__h=[]:(t.__h.some(Ha),t.__h.some(Df)),t.__h=[],t.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0})),pi=e,a1=0},_n.diffed=function(i){n1&&n1(i);var e=i.__c;e&&e.__H&&(e.__H.__h.length&&o1(l1.push(e)),e.__H.__.some(function(t){t.u&&(t.__H=t.u)})),pi=null},_n.__c=function(i,e){e.some(function(t){try{t.__h.some(Ha),t.__h=t.__h.filter(function(n){return!n.__||Df(n)})}catch(n){t.__h=[function(){throw n}]}}),i1&&i1(i,e)},_n.unmount=function(i){s1&&s1(i);var e,t,n=i.__c;n&&n.__H&&(n.__H.__.some(function(s){try{if(s.__P&&s.__c){if(t===void 0){for(t=i.__;t&&(!t.__c||!t.__c.__P);)t=t.__;t=t&&t.__c}s.__P=t,o1(fu.push(s))}else Ha(s)}catch(r){e=r}}),n.__H=void 0,e&&_n.__e(e,n.__v))};var r1=typeof requestAnimationFrame=="function";function lM(i){var e=function(){clearTimeout(t),r1&&cancelAnimationFrame(n),setTimeout(i)},t=setTimeout(e,35),n=r1&&requestAnimationFrame(e)}function o1(i){i!=1&&e1==_n.requestAnimationFrame||((e1=_n.requestAnimationFrame)||lM)(aM)}function Ha(i){var e=i.__c;typeof e=="function"&&(i.__c=void 0,e())}function Df(i){i.__c=i.__()}function h1(i,e){return!i||i.length!=e.length||e.some(function(t,n){return!Lf(t,i[n])})}function u1(i,e){return typeof e=="function"?e(i):e}function d1(i,e){class t extends ao{shouldComponentUpdate(s){return!e(this.props,s)}render(){return Wd(i,this.props)}}return n=>Wd(t,n)}var cM=Symbol.for("pv"),hM=0;function A(i,e,t,n,s,r){e||(e={});var o,a,l=e;if("ref"in l&&typeof i!="function")for(a in l={},e)a=="ref"?o=e[a]:l[a]=e[a];var c={type:i,props:l,key:t,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:cM,__v:--hM,__i:-1,__u:0};return(s||r)&&(c.__source=s,c.__self=r),vt.vnode&&vt.vnode(c),c}var Ki=i=>i.currentTarget.blur(),uM=i=>{let e=i.warp<0?-Cn[-i.warp-1]:Cn[i.warp];return`${e<0?"\u2212":""}${Math.abs(e).toLocaleString("en")}\xD7`};function f1({g:i,act:e,title:t,label:n,children:s}){let r=Un(0),o=Un(!1),a=()=>{clearTimeout(r.current)};return Yi(()=>a,[]),A("button",{onPointerDown:()=>{o.current=!1,a();let c=()=>{let h=i.warp;o.current=!0,i.act(e),i.warp!==h&&(r.current=window.setTimeout(c,110))};r.current=window.setTimeout(c,450)},onPointerUp:a,onPointerLeave:a,onPointerCancel:a,onClick:()=>{o.current||i.act(e),o.current=!1},title:t,"aria-label":n,children:s})}function Ff({g:i}){return A("div",{class:`clock${i.frozen||i.warp?" changed":""}`,children:[A("div",{children:[A(f1,{g:i,act:"warpDown",title:"Slower, then backwards. Hold to run through the speeds",label:"Slower time",children:"\u2212"}),A("button",{class:"hold",onClick:()=>i.act("pauseTime"),"aria-label":i.frozen?"Start time":"Stop time",title:i.frozen?"Start time":"Stop time",children:i.frozen?A("svg",{viewBox:"0 0 12 12",children:A("path",{d:"M2 1 11 6 2 11Z"})}):A("svg",{viewBox:"0 0 12 12",children:A("path",{d:"M2 1h3v10H2zM7 1h3v10H7z"})})}),A("button",{class:"rate",onClick:()=>{i.panel=i.panel==="time"?null:"time",i.refresh()},title:"All speeds",children:A("b",{children:i.frozen?"Stopped":uM(i)})}),A(f1,{g:i,act:"warpUp",title:"Faster. Hold to run through the speeds",label:"Faster time",children:"+"})]}),A("button",{class:"date",onClick:()=>{i.panel=i.panel==="time"?null:"time",i.refresh()},title:"Choose a date",children:ym(i.ship.t)})]})}var dM=[["1 hour",3600],["1 day",86400],["30 days",86400*30],["1 year",86400*365.25]];function Uf({g:i}){let e=i.ship,t=e.landed||!!e.keep,n=ya(e.t).toISOString().slice(0,16),s=t?[...Cn,-1,-10,-100,-1e3,-1e4,-1e5]:Cn;return A("aside",{class:"panel time",children:[A("header",{children:[A("h2",{children:"Time"}),A(m1,{g:i})]}),A("h3",{children:"Speed of time"}),A("div",{class:"chips",children:s.map(r=>{let o=r<0?-Cn.indexOf(-r)-1:Cn.indexOf(r);return A("button",{class:`small${!i.frozen&&i.warp===o?" on":""}`,onClick:()=>i.setWarp(o),children:[r<0?"\u2212":"",Math.abs(r).toLocaleString("en"),"\xD7"]})})}),A("p",{class:"hint",children:t?"Everything runs faster together, like a timelapse. Here time can run at any speed, backwards too.":"Everything runs faster together, the ship and the autopilot too, like a timelapse. Up to 100\xD7 in flight. Land or start an auto orbit for more, and backwards."}),A("h3",{children:"Date"}),A("label",{class:"line",children:["Date and time, UTC",A("input",{type:"datetime-local",min:"1900-01-01T00:00",max:"2099-12-31T23:59",value:n,onChange:r=>{let o=new Date(r.currentTarget.value+"Z");Number.isNaN(o.getTime())||i.setTime(ds(o)),Ki(r)}})]}),A("div",{class:"jumps",children:dM.map(([r,o])=>A("span",{children:[A("button",{class:"small",onClick:()=>i.setTime(e.t-o),"aria-label":`Back ${r}`,children:"\u2212"}),r,A("button",{class:"small",onClick:()=>i.setTime(e.t+o),"aria-label":`Forward ${r}`,children:"+"})]}))}),A("button",{onClick:()=>i.setTime(ds(new Date)),children:"Back to now"})]})}var m1=({g:i})=>A("button",{class:"small",onClick:()=>{i.panel=null,i.refresh()},children:"Close"});function g1({g:i}){let e=i.ship,t=i.target?.kind==="body"&&!i.target.body&&!Wi(i.ship,i.target,0)?null:i.target,[n,s]=on(!1),r=n&&t?t.body:e.ref,o=ne[r],a=i.settings,l=(o.kind==="star"?o.radius*.06:o.kind==="gas"?o.air.top:e.orbitFloor(o))*1.15,c=Math.min(r?Mi[r]*.5:3e11,o.radius*60),h=Math.log(c/l),[d,f]=on(a.autoOrbit==="fixed"),[u,v]=on(()=>K(Math.log(Math.max(e.around.alt,l)/l)/h,0,1)),[x,m]=on("here"),p=l*Math.exp(h*u),g=o.radius+p,_=_a(r),[S,w]=r===e.ref?i.below():[0,0],b=()=>{i.enterOrbit(r,d?{fixed:!0,lat:S,lon:w}:{fixed:!1,height:p,tilt:x}),i.panel=null,i.refresh()};return A("aside",{class:"panel orbit",children:[A("header",{children:[A("h2",{children:"Auto orbit"}),A(m1,{g:i})]}),t&&t.body!==e.ref&&A("div",{class:"chips",children:[A("button",{class:`small${n?"":" on"}`,onClick:()=>s(!1),children:e.body.name}),A("button",{class:`small${n?" on":""}`,onClick:()=>s(!0),children:ne[t.body].name})]}),A("fieldset",{class:"kind",children:[A("label",{children:[A("input",{type:"radio",name:"kind",checked:!d,onChange:y=>{f(!1),Ki(y)}}),A("span",{children:["Moving",A("small",{children:["Circles ",o.name,", like the space station"]})]})]}),A("label",{children:[A("input",{type:"radio",name:"kind",checked:d,onChange:y=>{f(!0),Ki(y)}}),A("span",{children:["Fixed",A("small",{children:"Stays above one place, like a geostationary satellite"})]})]})]}),d?A("dl",{children:[A("dt",{children:"Height"}),A("dd",{children:Ot(_.radius-o.radius)}),A("dt",{children:"One turn"}),A("dd",{children:Mr(86400*360/Math.abs(o.spin[3]))})]}):A(It,{children:[A("label",{class:"line",children:["Height: ",Ot(p),A("input",{type:"range",min:"0",max:"1",step:"0.002",value:u,onInput:y=>v(+y.currentTarget.value),onChange:Ki})]}),A("dl",{children:[A("dt",{children:"One turn"}),A("dd",{children:Mr(2*Math.PI*Math.sqrt(g**3/o.gm))}),A("dt",{children:"Speed"}),A("dd",{children:[(Math.sqrt(o.gm/g)/1e3).toFixed(2)," km/s"]})]}),A("label",{class:"line",children:["Direction",A("select",{value:x,onChange:y=>{m(y.currentTarget.value),Ki(y)},children:[A("option",{value:"here",children:"The way I am heading"}),A("option",{value:"equator",children:"Around the equator"}),A("option",{value:"poles",children:"Over both poles"})]})]})]}),d&&A("p",{class:"hint",children:_.natural?`Over the equator, at the only height where one turn takes exactly as long as ${o.name} needs to spin once.`:`${o.name} turns too slowly for a natural fixed orbit, so the ship's engines hold it in place.`}),A("button",{class:"main",onClick:b,children:e.keep&&r===e.ref?"Change orbit":"Enter orbit"}),A("label",{class:"line",children:["When the autopilot arrives at a world",A("select",{value:a.autoOrbit,onChange:y=>{a.autoOrbit=y.currentTarget.value,i.applySettings(),Ki(y)},children:[A("option",{value:"moving",children:"Start a moving orbit"}),A("option",{value:"fixed",children:"Start a fixed orbit"}),A("option",{value:"off",children:"Do nothing"})]})]})]})}var fM=i=>i<10?i.toFixed(1):i<1e6?Math.round(i).toLocaleString("en"):i<1e9?`${(i/1e6).toFixed(i<1e7?1:0)} million`:i<1e12?`${(i/1e9).toFixed(i<1e10?1:0)} billion`:`${(i/1e12).toFixed(1)} trillion`,pu=31557600,pM=i=>{let e=i/299792458;return e<1.5?e<.9?"less than a second":"1 second":e<90?`${Math.round(e)} seconds`:e<5400?`${Math.round(e/60)} minutes`:e<2*86400?`${(e/3600).toFixed(1)} hours`:e<.8*pu?`${Math.round(e/86400)} days`:e<100*pu?`${(e/pu).toFixed(1)} years`:`${Math.round(e/pu).toLocaleString("en")} years`},mM=i=>{let e=i*3600;return i>1?`${i.toFixed(1)}\xB0`:i*60>1?`${(i*60).toFixed(1)}\u2032`:e>.1?`${e.toFixed(1)}\u2033`:e>1e-4?`${(e*1e3).toFixed(e>.001?1:2)} thousandths of 1\u2033`:`${(e*1e6).toFixed(e>1e-6?1:3)} millionths of 1\u2033`},p1=i=>(i>=1e3?Math.round(i/10**Math.floor(Math.log10(i)-1))*10**Math.floor(Math.log10(i)-1):+i.toPrecision(2)).toLocaleString("en",{maximumSignificantDigits:3}),gM=d1(({now:i,deep:e,count:t})=>{let n=Kn.filter(o=>o.id!=="eclipse"),s=[...new Set(Rt.map(o=>o.group))],r=i.startsWith("sky:")&&Rt.some((o,a)=>i===`sky:${a}`);return A(It,{children:[!r&&i.startsWith("sky:")&&A("option",{value:i,children:i.slice(4)}),A("optgroup",{label:"Worlds",children:ne.filter(o=>o.id!=="sun"||!e).map(o=>A("option",{value:`body:${o.id}`,children:[o.parent&&o.parent!=="sun"?"  ":"",o.name]}))}),s.map(o=>A("optgroup",{label:o,children:Rt.map((a,l)=>a.group===o&&A("option",{value:`sky:${l}`,children:a.name}))})),A("optgroup",{label:"Nearest stars",children:He.map((o,a)=>a===0&&!e?null:A("option",{value:`star:${a}`,children:o.name}))}),A("optgroup",{label:"Places in the Solar System",children:[A("option",{value:"station:0",children:"Meridian Station"}),n.map(o=>A("option",{value:`site:${o.id}`,children:[o.name,", ",ne.find(a=>a.id===o.body).name]})),i.startsWith("site:")&&!n.some(o=>i===`site:${o.id}`)&&A("option",{value:i,children:"Chosen place"})]})]})},(i,e)=>i.now===e.now&&i.deep===e.deep&&i.count===e.count);function v1({g:i}){let e=i.scope,t=e.target,n=ne[t.body],s=e.sight,r=e.far-(t.kind==="body"?n.radius:0),o=e.blocked(i.ship),a=e.field*57.29578,l=s?.shape==="star",c=x=>{let[m,p]=x.split(":"),g=m==="body"?rn(p):m==="sky"?Vs(Rt[+p]):m==="star"?Bn(+p):m==="site"?gn(Kn.find(_=>_.id===p)):{kind:"station",body:Rn,name:"Meridian Station"};i.useScope(!0,g)},h=s?Rt.findIndex(x=>x.id===s.id):-1,d=s?s.star!==void 0?`star:${s.star}`:h>=0?`sky:${h}`:`sky:${s.name}`:t.kind==="body"?t.body||!i.ship.sky.home?`body:${n.id}`:`star:${i.ship.sky.home}`:t.kind==="site"?`site:${t.site.id}`:"station:0",f=(x,m)=>A("label",{class:"tick",children:[A("input",{type:"checkbox",checked:e[x],onChange:p=>{e[x]=p.currentTarget.checked,x==="tracking"&&e.tracking&&e.close(),Ki(p),i.refresh()}}),m]}),u=(x,m,p,g=!1)=>A("button",{class:`small${g?" on":""}`,title:p,onClick:()=>{m(),i.refresh()},children:x}),v=x=>{i.world.stars.deep.prepare();let m=Rt.find(p=>p.id===x);m&&i.useScope(!0,Vs(m))};return A(It,{children:[A("div",{class:"eyepiece"}),A("aside",{class:"panel scope",children:[A("header",{children:[A("h2",{children:"Telescope"}),A("button",{class:"small",onClick:()=>i.useScope(!1),children:["Close ",A(Pi,{a:"scope"})]})]}),A("label",{class:"line",children:["Look at",A("select",{value:d,onChange:x=>{c(x.currentTarget.value),Ki(x)},children:A(gM,{now:d,deep:!!i.ship.sky.home,count:Rt.length})})]}),A("div",{class:"chips four",children:[u("Any star",()=>i.randomStar(),"One of the stars of the galaxy, chosen at random"),u("Centre",()=>v("Sagittarius A*"),"The centre of the galaxy, with its black hole",s?.id==="Sagittarius A*"),u("Near edge",()=>v("edge near"),"One of the last stars of the galaxy on our side",s?.id==="edge near"),u("Far edge",()=>v("edge far"),"One of the last stars on the other side of the galaxy",s?.id==="edge far")]}),A("label",{class:"line",children:["Magnified ",fM(e.power)," times",A("input",{type:"range",min:"0",max:"1",step:"0.001",value:Math.log(e.want)/Math.log(e.most),onInput:x=>{e.want=Math.exp(+x.currentTarget.value*Math.log(e.most)),e.autoPower=!1},onChange:Ki})]}),A("div",{class:"chips",children:[u("See it close",()=>e.close(),"The zoom that fits it",e.autoPower),u("Whole sky",()=>e.wide(),"Back to the wide view")]}),A("div",{class:"ticks two",children:[f("tracking","Auto tracking"),f("autoPower","Auto zoom"),f("autoFocus","Auto focus"),f("infrared","Infrared")]}),!e.autoFocus&&A("label",{class:"line",children:["Focus: ",e.focused?"sharp":"blurred",A("input",{type:"range",min:"0",max:"1",step:"0.002",value:e.focus,onInput:x=>{e.focus=+x.currentTarget.value},onChange:Ki})]}),A("h3",{class:"found",children:t.name}),s&&A("p",{class:"hint",children:[s.note,e.infrared&&!o?" Seen in infrared, through the dust.":""]}),A("dl",{children:[A("dt",{children:"Distance"}),A("dd",{children:Ot(Math.max(0,r))}),A("dt",{children:"Its light left"}),A("dd",{children:[pM(r)," ago"]}),s&&A(It,{children:[A("dt",{children:"Size across"}),A("dd",{children:Ot(s.radius*2)})]}),l&&A(It,{children:[A("dt",{children:"Size, Sun = 1"}),A("dd",{children:p1(s.radius/hs)}),A("dt",{children:"Surface"}),A("dd",{children:[(Math.round((s.T-273)/50)*50).toLocaleString("en")," \xB0C"]}),A("dt",{children:"Light, Sun = 1"}),A("dd",{children:p1(s.L)})]}),A("dt",{children:"Width of view"}),A("dd",{children:mM(a)})]}),o&&A("p",{class:"hint warn",children:[o," is in the way from here.",e.widen>1||e.gaze?.only?" This is the view from beside it.":""]}),(!s||s.star!==void 0)&&A("button",{onClick:()=>{i.useScope(!1),i.flyTo(t)},children:"Fly there"})]}),A("p",{class:"scopehelp",children:["Scroll to zoom to the mouse, drag or use the arrows to look around, click a star to follow it. ",A(Pi,{a:"next"})," next, ",A(Pi,{a:"infrared"})," infrared"]})]})}function qa(i,e=0){let[,t]=on(0);Yi(()=>{let n=()=>t(o=>o+1),s=i.subscribe(n),r=e?setInterval(n,1e3/e):0;return()=>{s(),clearInterval(r)}},[i,e])}var Pi=({a:i})=>A("kbd",{children:i.length===1||i==="Esc"?i:za(i)}),vM=i=>i<1e6?`${Math.round(i-273).toLocaleString("en")} \xB0C`:`${(i/1e6).toFixed(1)} million \xB0C`,yM=i=>i<1e3?`${i<10?i.toFixed(1):Math.round(i)} bar`:i<1e6?`${Math.round(i).toLocaleString("en")} bar`:i<1e9?`${(i/1e6).toFixed(1)} million bar`:`${(i/1e9).toFixed(0)} billion bar`,xM=(i,e)=>i==="main"?`${e} m/s\xB2`:Sr(e),y1=new T;function x1({g:i}){qa(i,10);let e=i.ship,t=e.around,n=i.mission,s=i.target;if(i.loading<1)return A("div",{class:"loading",children:[A("p",{children:i.mission?i.mission.title:"Preparing your flight"}),A("div",{class:"bar",children:A("i",{style:{width:`${i.loading*100}%`}})}),A("small",{children:i.mission?i.mission.place:"Building the ground from survey data"})]});if(e.crashed||!i.hudOn)return null;let r=e.mode==="main"&&t.alt>(e.body.air?e.body.air.top:3e4),o=e.light,a=o?e.cruiseSpeed:e.mate?i.closing():r?e.vel.length():t.vSurf,l=o?a>299792458?"faster than light":wr[e.mode].toLowerCase():e.mate?"relative to the station":r?`around ${e.body.name}`:Ht(e.body)?t.depth?"through the gas":e.body.kind==="star"?"over the surface":"over the clouds":"over the ground",c=t.depth,h=i.view==="scope",d=r&&!c&&e.body.kind!=="star"?yo(e.pos,e.vel,e.body.gm,y1.set(0,1,0).applyQuaternion(e.sky.rot[e.ref])):null,f=e.groundKnown&&t.agl<2e4?Math.max(0,t.agl-3.03):t.alt,u=i.messages.filter(M=>i.now-M.at<5.5),[v,x]=Ns(e.toBody(e.pos,y1)),m=ms[e.mode].length,p=e.level[e.mode],g=K(e.throttle,0,1),_=n?.steps[i.step],S=s?i.reach(s)-(s.kind==="body"?Ri(s):0):0,w=s&&a>1?S/a:1/0;if(h)return A("div",{class:"hud scoped",children:[A(v1,{g:i}),A(Ff,{g:i}),i.panel==="time"&&A(Uf,{g:i}),A("div",{class:"says","aria-live":"polite",children:u.map(M=>A("p",{class:M.kind,children:M.text},M.at+M.text))})]});let b=i.view==="cockpit",y=Math.asin(K(e.forward.dot(t.up),-1,1))/Pe;return A("div",{class:`hud${b?" inside":""}`,children:[A("section",{class:`where${c?" deep":""}`,children:n&&_?A(It,{children:[A("h2",{children:n.title}),A("p",{class:"goal",children:_.text}),_.hint&&A("p",{class:"hint",children:_.hint}),_.keys&&A("p",{class:"keys",children:_.keys.map(M=>A(Pi,{a:M}))}),A("div",{class:"steps",children:n.steps.map((M,P)=>A("i",{class:P<i.step?"done":P===i.step?"now":""}))})]}):A(It,{children:[A("h2",{children:e.body.name}),A("p",{class:"hint",children:c?"":e.body.kind!=="star"&&(e.keep?.fixed||t.alt<e.body.radius*3)?eu(v,x):"Open space"}),c&&A(It,{children:[A("p",{class:"goal",children:c.layer}),A("p",{class:"hint",children:[vM(c.kelvin)," outside, ",yM(c.bar)]}),A("p",{class:"hint",children:[Ot(t.inside*e.body.radius)," to the centre"]})]})]})}),s&&!(e.keep&&s.kind==="orbit")&&A("section",{class:"target",children:[A("h2",{children:s.name}),A("p",{children:[Ot(Math.max(0,S)),Number.isFinite(w)&&w<3e7&&!e.landed?A("span",{children:[" \xB7 ",Mr(w)]}):null]}),A("button",{class:"small",onClick:()=>i.act("autopilot"),children:[i.pilot.on?"Take control":"Fly there"," ",A(Pi,{a:"autopilot"})]})]}),A("div",{class:"says","aria-live":"polite",children:u.map(M=>A("p",{class:M.kind,children:M.text},M.at+M.text))}),!b&&A("section",{class:"speed",children:[A("b",{children:Sr(a)}),A("small",{children:l}),A("div",{class:"gauge",title:"Throttle",children:A("i",{class:e.fx.boost?"boost":"",style:{width:`${(e.fx.boost?1:g)*100}%`}})}),A("small",{children:[e.fx.boost?"Boost 150%":`Throttle ${Math.round(g*100)}%`,!o&&!e.landed&&t.alt<4e5&&e.body.kind!=="star"?`, nose ${Math.abs(Math.round(y))}\xB0 ${y<-.5?"down":"up"}`:""]})]}),!b&&A("section",{class:"height",children:[A("b",{children:Ot(c?-f:f)}),A("small",{children:e.landed?"on the ground":e.groundKnown&&t.agl<2e4?"above the ground":c?e.body.kind==="gas"?"below the clouds":"below the surface":e.body.kind==="star"&&t.alt>e.body.radius?`from ${hi()}`:"above "+(e.body.kind==="star"?hi():e.body.name)}),!o&&!e.landed&&A("small",{class:t.climb<-25&&t.agl<2500?"bad":"",children:[t.climb>=0?"Climbing":"Falling"," ",Sr(Math.abs(t.climb))]}),d&&A("small",{children:d.escaping?"Leaving for good":`Path: ${d.rp<e.body.radius?"meets the ground":Ot(d.rp-e.body.radius)} to ${Ot(d.ra-e.body.radius)}`}),!c&&(e.skin>700||e.heat>5e4)&&A("small",{class:e.skin>1700?"bad":"warn",children:["Hull ",Math.round(e.skin-273)," \xB0C"]}),e.gForce>3&&A("small",{class:e.gForce>7?"bad":"warn",children:[e.gForce.toFixed(1)," g"]}),e.hullHealth<99.5&&A("small",{class:e.hullHealth<40?"bad":"warn",children:["Hull ",Math.round(e.hullHealth),"%"]})]}),A("section",{class:"modes",children:[A("div",{class:"level",children:[A("button",{onClick:()=>i.act("levelDown"),"aria-label":"Lower level",children:"\u2212"}),A("span",{children:["Level ",A("b",{children:p})," of ",m,A("small",{children:["up to ",xM(e.mode,ms[e.mode][p-1])]})]}),A("button",{onClick:()=>i.act("levelUp"),"aria-label":"Higher level",children:"+"})]}),A("div",{class:"pick",children:If.map((M,P)=>A("button",{class:e.mode===M?"on":"",title:wr[M],onClick:()=>i.engine(M),children:[Jg[M],A(Pi,{a:String(P+1)})]}))}),A("p",{children:[e.keep?`Auto orbit, ${e.keep.fixed?"fixed above one place":"moving"}`:"",i.pilot.on?`Autopilot: ${i.pilotText.toLowerCase()}`:e.hold!=="steady"&&e.mode==="main"?`Nose ${Ua[e.hold].toLowerCase()}`:"",o&&e.limitedBy?e.limitedBy===fr?`at ${fr}`:`slowed down near ${e.limitedBy}`:"",e.gearDown?"wheels down":""].filter(Boolean).join(" \xB7 ")})]}),A(Ff,{g:i}),i.panel==="time"&&A(Uf,{g:i}),i.panel==="orbit"&&A(g1,{g:i}),A("nav",{class:"corner",children:[A(Wa,{onClick:()=>i.act("map"),k:"map",children:"Map"}),A(Wa,{onClick:()=>i.act("scope"),k:"scope",children:"Telescope"}),A(Wa,{onClick:()=>i.act("orbit"),k:"orbit",children:"Orbit"}),A(Wa,{onClick:()=>i.act("view"),k:"view",children:"View"}),A(Wa,{onClick:()=>i.act("menu"),k:"Esc",children:"Menu"})]}),A(bM,{g:i})]})}var Wa=({onClick:i,k:e,children:t})=>A("button",{class:"small",onClick:i,children:[t," ",A(Pi,{a:e})]});function bM({g:i}){if(!matchMedia("(pointer: coarse)").matches)return null;let e=i.input.touch,t=(s,r)=>({onPointerDown:o=>{o.currentTarget.setPointerCapture(o.pointerId),i.sound.start(),s()},onPointerUp:r,onPointerCancel:r}),n=s=>{let r=s.currentTarget.getBoundingClientRect();e.yaw=K((s.clientX-r.left)/r.width*2-1,-1,1),e.pitch=K((s.clientY-r.top)/r.height*2-1,-1,1)};return A("div",{class:"touch",children:[A("div",{class:"stick",onPointerDown:s=>{s.currentTarget.setPointerCapture(s.pointerId),n(s)},onPointerMove:s=>{(s.pressure>0||s.buttons)&&n(s)},onPointerUp:()=>{e.yaw=e.pitch=0},onPointerCancel:()=>{e.yaw=e.pitch=0},children:A("i",{})}),A("div",{class:"pads",children:[A("button",{...t(()=>{e.up=1},()=>{e.up=0}),children:"Up"}),A("button",{...t(()=>{e.faster=1},()=>{e.faster=0}),children:"Faster"}),A("button",{...t(()=>{e.up=-1},()=>{e.up=0}),children:"Down"}),A("button",{...t(()=>{e.faster=-1},()=>{e.faster=0}),children:"Slower"}),A("button",{onClick:()=>i.act("cut"),children:"Stop"}),A("button",{onClick:()=>i.act("land"),children:"Land"})]})]})}var _M=new T(1,0,0),SM=new T(0,1,0),Xa=new T,MM=new Be,b1=new Be,wM=i=>`#${i.toString(16).padStart(6,"0")}`,TM=He.map((i,e)=>({k:e,rank:e?i.V+5*Math.log10(i.at.length())-(i.at.length()<13?5:0):-99})).sort((i,e)=>i.rank-e.rank).map(i=>i.k);function _1({g:i,star:e,onStar:t}){let n=Un(null),s=Un({yaw:.5,pitch:.45,zoom:1,moved:0}),r=Un([]);return Yi(()=>{let o=0,a=()=>{o=requestAnimationFrame(a);let l=n.current;if(!l)return;let c=Math.min(devicePixelRatio||1,2),h=l.clientWidth,d=l.clientHeight,f=s.current;(l.width!==Math.round(h*c)||l.height!==Math.round(d*c))&&(l.width=Math.round(h*c),l.height=Math.round(d*c));let u=l.getContext("2d"),v=Math.min(h,d)/2/31*f.zoom;u.setTransform(c,0,0,c,0,0),u.clearRect(0,0,h,d),b1.setFromAxisAngle(SM,f.yaw).premultiply(MM.setFromAxisAngle(_M,f.pitch));let x=b=>{Xa.copy(b).applyQuaternion(b1);let y=1/(1-Xa.z/140);return{x:h/2+Xa.x*v*y,y:d/2-Xa.y*v*y,z:Xa.z}},m=new T;u.lineWidth=1,u.textAlign="left",u.textBaseline="middle";for(let b of[10,20,30]){u.strokeStyle="rgba(236,234,228,.13)",u.beginPath();for(let M=0;M<=72;M++){let P=M*Math.PI/36,C=x(m.set(Math.cos(P)*b,0,Math.sin(P)*b));M?u.lineTo(C.x,C.y):u.moveTo(C.x,C.y)}u.stroke();let y=x(m.set(b,0,0));u.fillStyle="rgba(236,234,228,.4)",u.font="11px B612, sans-serif",u.fillText(`${b} light-years`,y.x+4,y.y-7)}let p=He.map((b,y)=>({s:b,i:y,p:x(b.at)}));r.current=p.map(b=>b.p);for(let{s:b,i:y,p:M}of[...p].sort((P,C)=>P.p.z-C.p.z)){let P=.55+.45*K((M.z+30)/60,0,1),C=K(3.4+Math.log10(b.L)*.85,1.5,6)*(.8+.4*P)*Math.sqrt(Math.min(f.zoom,3));if(u.globalAlpha=P,u.fillStyle=wM(or(y)),u.beginPath(),u.arc(M.x,M.y,C,0,7),u.fill(),u.globalAlpha=1,y===e){let L=x(m.set(b.at.x,0,b.at.z));u.strokeStyle="rgba(255,122,60,.6)",u.beginPath(),u.moveTo(M.x,M.y),u.lineTo(L.x,L.y),u.stroke(),u.strokeStyle="#ff7a3c",u.lineWidth=2,u.beginPath(),u.arc(M.x,M.y,C+5,0,7),u.stroke(),u.lineWidth=1}}let g=[],_=(b,y,M,P,C)=>{let L=[y+7,M-8,u.measureText(b).width+4,16];!C&&g.some(k=>L[0]<k[0]+k[2]&&L[0]+L[2]>k[0]&&L[1]<k[1]+k[3]&&L[1]+L[3]>k[1])||(g.push(L),u.fillStyle=P,u.fillText(b,y+9,M))},S=x(i.ship.place(m));u.fillStyle="#9dffc4",u.beginPath(),u.moveTo(S.x,S.y-9),u.lineTo(S.x+6,S.y+5),u.lineTo(S.x,S.y+2),u.lineTo(S.x-6,S.y+5),u.fill(),u.font="700 12px B612, sans-serif",_("You",S.x,S.y-14,"#9dffc4",!0),u.font="12px B612, sans-serif",e!==null&&_(He[e].name,p[e].p.x,p[e].p.y,"#ff9a68",!0);let w=0;for(let b of TM){let y=p[b].p;if(w>=24*f.zoom**2)break;b!==e&&y.x>0&&y.x<h&&y.y>0&&y.y<d&&(_(He[b].name,y.x,y.y,"rgba(236,234,228,.72)",!1),w++)}};return a(),()=>cancelAnimationFrame(o)},[e]),A("canvas",{class:"flat",ref:n,onPointerDown:o=>{o.currentTarget.setPointerCapture(o.pointerId),s.current.moved=0},onPointerMove:o=>{if(!o.buttons)return;let a=s.current;a.moved+=Math.abs(o.movementX)+Math.abs(o.movementY),a.yaw+=o.movementX*.008,a.pitch=K(a.pitch+o.movementY*.006,-1.5,1.5)},onWheel:o=>{o.preventDefault(),s.current.zoom=K(s.current.zoom*Math.pow(1.15,-Math.sign(o.deltaY)),1,12)},onClick:o=>{if(s.current.moved>6)return;let a=o.currentTarget.getBoundingClientRect(),l=r.current.map((c,h)=>({i:h,d:Math.hypot(c.x-o.clientX+a.left,c.y-o.clientY+a.top)})).sort((c,h)=>c.d-h.d)[0];l&&l.d<24&&t(l.i)}},"stars")}var So=new Map;function AM(i){let e=So.get(i);if(!e&&(e=fetch(`${Vn}maps/${i}.webp`).then(t=>t.blob()).then(t=>createImageBitmap(t,{resizeWidth:4096,resizeHeight:2048,resizeQuality:"medium"})).catch(()=>null),So.set(i,e),So.size>5)){let t=[...So.keys()][0];So.get(t).then(n=>n?.close()),So.delete(t)}return e}var EM=new T,RM=new Be;function Of(i,e){let t=i.ship.sky;return e?Ns(EM.copy(t.pos[e]).negate().applyQuaternion(RM.copy(t.rot[e]).invert())):[0,i.ship.ref?0:i.below()[1]]}function S1({g:i,body:e,spot:t,onSpot:n}){let s=Un(null),r=Un({lon:0,lat:0,zoom:1}),o=Un(null),a=Un(t);a.current=t;let l=ne[e],c=Kn.filter(u=>u.body===l.id&&u.id!=="eclipse"),h=u=>Math.min(u.clientWidth/360,u.clientHeight/180)*r.current.zoom,d=u=>{let v=r.current,x=h(u),m=Math.max(0,90-u.clientHeight/2/x);v.lat=K(v.lat,-m,m),v.lon=(v.lon+540)%360-180,v.zoom<=1.001&&(v.lon=0)};Yi(()=>{let u=0,v=null,x=!1;r.current={lon:0,lat:0,zoom:1},l.map&&AM(l.map).then(g=>{x||(v=g)});let m=g=>`rgb(${[16,8,0].map(_=>Math.min(255,Math.round((l.color>>_&255)*g))).join(",")})`,p=()=>{u=requestAnimationFrame(p);let g=s.current;if(!g)return;let _=Math.min(devicePixelRatio||1,2),S=g.clientWidth,w=g.clientHeight;(g.width!==Math.round(S*_)||g.height!==Math.round(w*_))&&(g.width=Math.round(S*_),g.height=Math.round(w*_));let b=g.getContext("2d"),y=r.current,M=h(g),P=S/2-(y.lon+180)*M,C=w/2-(90-y.lat)*M,L=360*M,k=180*M;b.setTransform(_,0,0,_,0,0),b.clearRect(0,0,S,w),b.save(),y.zoom<=1.001&&(b.beginPath(),b.rect(P,C,L,k),b.clip());for(let D=-1;D<=1;D++){let U=P+D*L;if(!(U>S||U+L<0))if(v)b.drawImage(v,U,C,L,k);else{let H=b.createLinearGradient(0,C,0,C+k);for(let V=0;V<=12;V++)H.addColorStop(V/12,m(.62+(l.kind==="gas"?.16:.07)*Math.sin(V*2.3)+.12*Math.sin(V/12*Math.PI)));b.fillStyle=H,b.fillRect(U,C,L+1,k)}}if(l.kind!=="star"){let[D,U]=Of(i,e),H=Math.tan((Math.abs(D)<.05?.05:D)*Pe);b.fillStyle="rgba(0,4,16,.5)";for(let V=-1;V<=1;V++){let j=P+V*L;if(!(j>S||j+L<0)){b.beginPath(),b.moveTo(j,D>0?C+k:C);for(let ce=0;ce<=360;ce+=4)b.lineTo(j+ce*M,C+(90-Math.atan(-Math.cos((ce-180-U)*Pe)/H)/Pe)*M);b.lineTo(j+L,D>0?C+k:C),b.fill()}}}let N=(D,U)=>[S/2+(((U-y.lon+540)%360+360)%360-180)*M,C+(90-D)*M];b.strokeStyle="rgba(255,255,255,.13)",b.lineWidth=1,b.beginPath();for(let D=-180;D<180;D+=30){let[U]=N(0,D);b.moveTo(U,C),b.lineTo(U,C+k)}for(let D=-60;D<=60;D+=30){let[,U]=N(D,0);b.moveTo(0,U),b.lineTo(S,U)}b.stroke(),b.font="12px B612, sans-serif",b.textBaseline="middle",b.shadowColor="rgba(0,0,0,.9)",b.shadowBlur=4;let B=[];for(let D of c){let[U,H]=N(D.lat,D.lon),V=b.measureText(D.name).width,j=U+V+14<S;b.fillStyle="#fff",b.beginPath(),b.arc(U,H,3.5,0,7),b.fill(),!B.some(([ce,J,le])=>Math.abs(J-H)<14&&U<ce+le&&ce<U+V+10)&&(B.push([U,H,V+14]),b.textAlign=j?"left":"right",b.fillText(D.name,U+(j?8:-8),H))}if(i.ship.ref===e&&i.ship.pos.length()<l.radius*30){let[D,U]=N(...i.below());b.fillStyle="#9dffc4",b.beginPath(),b.moveTo(D,U-9),b.lineTo(D+6,U+6),b.lineTo(D,U+2),b.lineTo(D-6,U+6),b.fill(),b.font="700 12px B612, sans-serif",b.textAlign="center",b.fillText("You",D,U-17)}let G=a.current;if(G){let[D,U]=N(G.lat,G.lon);b.strokeStyle="#ff7a3c",b.lineWidth=2,b.beginPath(),b.arc(D,U,9,0,7);for(let[H,V]of[[1,0],[-1,0],[0,1],[0,-1]])b.moveTo(D+H*5,U+V*5),b.lineTo(D+H*15,U+V*15);b.stroke()}b.restore()};return p(),()=>{x=!0,cancelAnimationFrame(u)}},[e]);let f=u=>{let v=s.current,x=v.getBoundingClientRect(),m=h(v),p=r.current;return{lat:p.lat+(x.height/2-(u.clientY-x.top))/m,lon:(p.lon+(u.clientX-x.left-x.width/2)/m+540)%360-180}};return A("canvas",{ref:s,class:"flat","aria-label":`Map of ${l.name}`,onPointerDown:u=>{o.current={x:u.clientX,y:u.clientY,moved:!1},u.currentTarget.setPointerCapture(u.pointerId)},onPointerMove:u=>{let v=o.current;if(!v)return;let x=u.clientX-v.x,m=u.clientY-v.y;if(!v.moved&&Math.hypot(x,m)<5)return;v.moved=!0,v.x=u.clientX,v.y=u.clientY;let p=s.current,g=h(p);r.current.lon-=x/g,r.current.lat+=m/g,d(p)},onPointerUp:u=>{let v=o.current;if(o.current=null,!v||v.moved)return;let x=f(u),m=h(s.current);if(Math.abs(x.lat)>90)return;let p=c.map(g=>({x:g,d:Math.hypot(g.lat-x.lat,g.lon-x.lon)*m})).sort((g,_)=>g.d-_.d)[0];p&&p.d<12?n({lat:p.x.lat,lon:p.x.lon},p.x):n({lat:+x.lat.toFixed(4),lon:+x.lon.toFixed(4)})},onWheel:u=>{u.preventDefault();let v=s.current,x=r.current,m=f(u);x.zoom=K(x.zoom*Math.pow(.84,Math.sign(u.deltaY)),1,60);let p=f(u);x.lon+=m.lon-p.lon,x.lat+=m.lat-p.lat,d(v)}})}var Bf=i=>eu(i.lat,i.lon);var zf=i=>`#${i.toString(16).padStart(6,"0")}`,$a=i=>ne.filter(e=>e.parent===i),mu=new T,Vf=i=>i<.01?i.toFixed(5):i<10?i.toFixed(2):String(Math.round(i));function M1({g:i}){qa(i,4);let[e,t]=on("sun"),[n,s]=on(i.target??(i.ship.ref?rn(i.ship.body.id):Bn(i.ship.sky.home))),r=n.kind==="body"&&!n.body?n.star??0:null,o=r!==null&&!Wi(i.ship,n,0),[a,l]=on(i.deep||!!r),[c,h]=on(!1),[d,f]=on(n.kind==="site"?{lat:n.site.lat,lon:n.site.lon}:null),[u,v]=on("ground"),x=Un(null),m=Un([]),p=ne[n.body],g=Kn.filter(J=>J.body===p.id&&J.id!=="eclipse");Yi(()=>{let J=0,le=()=>{J=requestAnimationFrame(le);let $=x.current;if(!$)return;let ue=Math.min(devicePixelRatio||1,2),xe=$.clientWidth,we=$.clientHeight;($.width!==Math.round(xe*ue)||$.height!==Math.round(we*ue))&&($.width=Math.round(xe*ue),$.height=Math.round(we*ue));let se=$.getContext("2d"),Ne=i.ship.sky,pt=dt[e],Ue=$a(e),nt=pt?Ne.pos[pt]:Ne.star(0,new T),Tt=Math.min(xe,we)/2-34;se.setTransform(ue,0,0,ue,0,0),se.clearRect(0,0,xe,we),se.translate(xe/2,we/2);let tt=Math.max(...Ue.map(xt=>mu.subVectors(Ne.pos[dt[xt.id]],nt).length()),(pt?ne[pt].radius:0)*8),Qt=e==="sun"?.4:.6,Ct=xt=>Tt*Math.pow(xt/tt,Qt);m.current=[];let Pn=(xt,Et,mt,z)=>{let an=xt?ne[xt]:{name:"Sun",color:or(0)},bt=n.body===xt&&!r;m.current.push({x:Et+xe/2,y:mt+we/2,r:z,i:xt}),se.fillStyle=zf(an.color),se.beginPath(),se.arc(Et,mt,z,0,7),se.fill(),bt&&(se.strokeStyle="#ff7a3c",se.lineWidth=2,se.beginPath(),se.arc(Et,mt,z+5,0,7),se.stroke()),se.fillStyle=bt?"#ff9a68":"rgba(236,234,228,.85)",se.font="12px B612, sans-serif",se.textAlign="center",se.fillText(an.name,Et,mt+z+17)};se.lineWidth=1;for(let xt of Ue){let Et=dt[xt.id],mt=mu.subVectors(Ne.pos[Et],nt);se.strokeStyle="rgba(236,234,228,.14)",se.beginPath(),se.arc(0,0,Ct(mt.length()),0,7),se.stroke()}Pn(pt,0,0,e==="sun"?9:Math.max(11,Math.min(30,Ct(ne[pt].radius))));for(let xt of Ue){let Et=dt[xt.id],mt=mu.subVectors(Ne.pos[Et],nt),z=mt.length(),an=Math.hypot(mt.x,mt.z)||1,bt=Ct(z);Pn(Et,mt.x/an*bt,mt.z/an*bt,3+Math.min(6,Math.log10(xt.radius/2e5)*2.6+1))}let yt=mu.copy(i.ship.pos).add(Ne.pos[i.ship.ref]).sub(nt),On=yt.length(),qt=Math.hypot(yt.x,yt.z)||1;if(On<tt*1.5){let xt=Ct(On),Et=yt.x/qt*xt,mt=yt.z/qt*xt;se.fillStyle="#9dffc4",se.beginPath(),se.moveTo(Et,mt-9),se.lineTo(Et+6,mt+5),se.lineTo(Et,mt+2),se.lineTo(Et-6,mt+5),se.fill(),se.font="700 12px B612, sans-serif",se.fillText("You",Et,mt-16)}};return le(),()=>cancelAnimationFrame(J)},[e,n,c,a]);let _=Ht(p),S=$a("sun"),w=n.body,b=J=>{(J.body!==n.body||!J.body||J.kind!=="site")&&f(null),J.kind==="site"&&f({lat:J.site.lat,lon:J.site.lon}),s(J)},y=J=>{let le=ne[J];le.parent==="sun"&&$a(le.id).length&&n.body===J&&t(le.id),b(rn(le.id))},M=(J,le)=>{f(J),s(le?gn(le):w?rn(p.id):Bn(i.ship.sky.home))},P=(J,le=!1)=>A("button",{class:`row${w===dt[J]&&!r?" on":""}${le?" sub":""}`,onClick:()=>{b(rn(J)),t(le?ne[dt[J]].parent:"sun")},children:[A("i",{style:{background:zf(J==="sun"?or(0):ne[dt[J]].color)}}),rn(J).name,A("small",{children:Ot(Math.max(0,i.reach(rn(J))-Ri(rn(J))))})]},J),C=()=>{h(!1),l(!0)},L=(J,le)=>{l(!1),h(J),le&&t(le)},k=kf(()=>He.map((J,le)=>({k:le,d:i.reach(Bn(le))})).sort((J,le)=>J.d-le.d),[a]),N=Ri(n),B=r===null?null:He[r],G=(B?j0*B.M:p.gm)/N**2/ha,D=p.parent==="sun"||!p.parent?p.id:p.parent,U=()=>d&&n.kind==="body"&&!_?gn({id:"spot",name:Bf(d),body:p.id,lat:d.lat,lon:d.lon,note:""}):n,H=_?[["air",p.kind==="star"?"Just above the surface":"Just above the clouds"],["orbit","In orbit"],["half","Halfway to the core"],["core","In the core"]]:[["ground","On the ground"],["air","In the air, 3 km up"],["orbit","In orbit"]],V=H.some(J=>J[0]===u)?u:H[0][0],j=()=>{let[J,le]=Of(i,w),$=d??{lat:J*.5+8,lon:(le-50+540)%360-180};V==="half"||V==="core"?i.quickGo(w,$.lat,$.lon,"inside",V==="core"?.97:.5,r??0):i.quickGo(w,$.lat,$.lon,V,void 0,r??0)},ce=(J,le)=>A("input",{type:"number",step:"any",min:-le,max:le,placeholder:J==="lat"?"Latitude":"Longitude","aria-label":J==="lat"?"Latitude, north is positive":"Longitude, east is positive",value:d?.[J]??"",onChange:$=>{let ue=parseFloat($.currentTarget.value);Number.isFinite(ue)&&M({lat:0,lon:0,...d,[J]:Math.max(-le,Math.min(le,ue))})}});return A("div",{class:"sheet map",children:[A("div",{class:"worlds",children:[A("h1",{children:"Map"}),a?k.map(({k:J,d:le})=>A("button",{class:`row${r===J?" on":""}`,onClick:()=>b(Bn(J)),children:[A("i",{style:{background:zf(or(J))}}),He[J].name,A("small",{children:le<.1*Mt?Ot(le):`${(le/Mt).toFixed(1)} ly`})]})):A(It,{children:[P("sun"),S.map(J=>A(It,{children:[P(J.id),D===J.id&&$a(J.id).map(le=>P(le.id,!0))]}))]})]}),A("div",{class:"chart",children:[A("div",{class:"tabs",children:[A("button",{class:`small${a?" on":""}`,onClick:C,children:"Nearest stars"}),A("button",{class:`small${!a&&!c&&e==="sun"?" on":""}`,onClick:()=>L(!1,"sun"),children:"Solar System"}),D!=="sun"&&$a(D).length>0&&A("button",{class:`small${!a&&!c&&e===D?" on":""}`,onClick:()=>L(!1,D),children:[ne[dt[D]].name," and moons"]}),!o&&A("button",{class:`small${c?" on":""}`,onClick:()=>L(!0),children:["Map of ",w?p.name:hi()]})]}),a?A(_1,{g:i,star:r,onStar:J=>b(Bn(J))}):c&&!o?A(S1,{g:i,body:w,spot:d,onSpot:M},p.id):A("canvas",{ref:x,onClick:J=>{let le=J.currentTarget.getBoundingClientRect(),$=J.clientX-le.left,ue=J.clientY-le.top,xe=m.current.map(we=>({q:we,d:Math.hypot(we.x-$,we.y-ue)-we.r})).sort((we,se)=>we.d-se.d)[0];xe&&xe.d<24&&y(xe.q.i)}},"space"),a&&A("p",{class:"hint",children:"These are real stars in their real places, up to 30 light-years from the Sun. Drag to turn, scroll to zoom, click a star to choose it."}),!a&&c&&!o&&A("p",{class:"hint",children:"Click anywhere to choose a place. Scroll to zoom, drag to move. The dark part is in night now."})]}),A("div",{class:"about",children:[A("h2",{children:n.name}),A("p",{children:n.kind==="site"?n.site.note:B&&r?J0(B):p.blurb}),A("dl",{children:[A("dt",{children:"Distance"}),A("dd",{children:Ot(Math.max(0,i.reach(n)-(n.kind==="body"?N:0)))}),B&&r?A(It,{children:[A("dt",{children:"From the Sun"}),A("dd",{children:[B.at.length().toFixed(2)," light-years"]})]}):null,A("dt",{children:"Size across"}),A("dd",{children:Ot(N*2)}),B&&A(It,{children:[A("dt",{children:"Surface"}),A("dd",{children:[(Math.round(B.T/10)*10-273).toLocaleString("en")," \xB0C"]})]}),B&&r?A(It,{children:[A("dt",{children:"Size, Sun = 1"}),A("dd",{children:Vf(B.R)}),A("dt",{children:"Light, Sun = 1"}),A("dd",{children:Vf(B.L)}),A("dt",{children:"Mass, Sun = 1"}),A("dd",{children:Vf(B.M)})]}):null,B&&A(It,{children:[A("dt",{children:"Type"}),A("dd",{children:B.kind})]}),A("dt",{children:"Gravity"}),A("dd",{children:[G<1e3?G.toFixed(2):Math.round(G).toLocaleString("en")," g"]})]}),n.kind!=="station"&&A("section",{class:"quick",children:[A("h3",{children:["Quick go",d?` to ${Bf(d)}`:""]}),A("div",{class:"line",children:[ce("lat",90),ce("lon",180)]}),A("select",{value:V,"aria-label":"Where to arrive",onChange:J=>v(J.currentTarget.value),children:H.map(([J,le])=>A("option",{value:J,children:le}))}),A("button",{class:"main",onClick:j,children:"Go now"})]}),A("div",{class:"go",children:[A("button",{onClick:()=>{i.go("flight"),i.flyTo(U())},children:"Fly there"}),A("button",{onClick:()=>{i.setTarget(U()),i.go("flight")},children:"Set as target"}),A("button",{onClick:()=>{i.go("flight"),i.useScope(!0,U())},children:"Telescope"})]}),(g.length>0||w===Rn)&&A(It,{children:[A("h3",{children:"Places"}),A("div",{class:"places",children:[w===Rn&&A("button",{class:`row${n.kind==="station"?" on":""}`,onClick:()=>b({kind:"station",body:Rn,name:"Meridian Station"}),children:"Meridian Station"}),g.map(J=>A("button",{class:`row${n.name===J.name?" on":""}`,onClick:()=>b(gn(J)),children:J.name}))]})]}),A("button",{class:"close",onClick:()=>i.go("flight"),children:"Back to the ship"})]})]})}function T1({g:i}){switch(qa(i),i.screen){case"title":return A(CM,{g:i});case"missions":return A(PM,{g:i});case"free":return A(LM,{g:i});case"settings":return A(kM,{g:i});case"controls":return A(NM,{g:i});case"credits":return A(FM,{g:i});case"map":return A(M1,{g:i});case"pause":return A(UM,{g:i});case"lost":return A(w1,{g:i,title:"The ship is lost",text:i.ship.crashed??"",children:[A("button",{class:"main",autofocus:!0,onClick:()=>i.restart(),children:"Try again"}),A("button",{onClick:()=>i.toTitle(),children:"Main menu"})]});case"won":{let e=$i.findIndex(n=>n.id===i.mission?.id),t=$i[e+1];return A(w1,{g:i,title:"Mission complete",text:i.mission?.end??"",children:[t&&A("button",{class:"main",autofocus:!0,onClick:()=>i.begin(t.start,t),children:["Next: ",t.title]}),A("button",{onClick:()=>i.stay(),children:"Keep flying here"}),A("button",{onClick:()=>i.toTitle(),children:"Main menu"})]})}default:return A(x1,{g:i})}}function CM({g:i}){let e=au(),t=$i.find(s=>!e[s.id])??$i[0],n=!e.first;return A("div",{class:"title",children:[A("header",{children:[A("h1",{children:"Spaceship Simulator"}),A("p",{children:"The real Solar System, at its real size."})]}),A("nav",{children:[A("button",{class:"main",onClick:()=>{i.sound.start(),i.begin(t.start,t)},children:n?"Start flying":`Next mission: ${t.title}`}),A("button",{onClick:()=>i.go("missions"),children:"Missions"}),A("button",{onClick:()=>i.go("free"),children:"Free flight"}),A("button",{onClick:()=>i.go("controls"),children:"Controls"}),A("button",{onClick:()=>i.go("settings"),children:"Settings"}),A("button",{onClick:()=>i.go("credits"),children:"Credits"})]}),A("small",{class:"version",children:["Version ","2.4.0"]})]})}var Ya=({g:i,title:e,children:t,wide:n})=>A("div",{class:"sheet",children:A("div",{class:`page${n?" wide":""}`,children:[A("button",{class:"close",onClick:()=>i.act("menu"),children:["Back ",A(Pi,{a:"Esc"})]}),A("h1",{children:e}),t]})});function PM({g:i}){let e=au(),[t,n]=on(Math.max(0,$i.findIndex(r=>!e[r.id]))),s=$i[t];return A(Ya,{g:i,title:"Missions",wide:!0,children:A("div",{class:"split",children:[A("ol",{class:"list",children:$i.map((r,o)=>A("li",{children:A("button",{class:`row${o===t?" on":""}`,onClick:()=>n(o),onDblClick:()=>i.begin(r.start,r),children:[A("span",{children:[r.title,A("small",{children:r.place})]}),e[r.id]&&A("em",{children:"Done"})]})}))}),A("div",{class:"detail",children:[A("h2",{children:s.title}),A("p",{children:s.brief}),A("ul",{children:s.steps.map(r=>A("li",{children:r.text}))}),A("p",{class:"hint",children:["About ",s.minutes," minutes"]}),A("button",{class:"main",onClick:()=>i.begin(s.start,s),children:"Start mission"})]})]})})}var IM={morning:20,noon:88,sunset:1.2,night:-30};function LM({g:i}){let[e,t]=on("site:apollo17"),[n,s]=on("morning"),[r,o]=e.split(":"),a=Kn.find(h=>h.id===o),l=ne.find(h=>h.id===(a?.body??o)),c=()=>{let h=n==="now"?{}:{sun:IM[n]};return r==="station"?{kind:"station",away:700}:r==="site"?{kind:"site",site:o,heading:90,...h}:{kind:"orbit",body:o,alt:l.kind==="star"?l.radius*6:l.kind==="gas"?l.radius*.9:l.air?Math.max(l.air.top*1.6,l.radius*.07):Math.max(8e3,l.radius*.06),lat:12,lon:0,heading:80,...l.kind==="star"?{}:h}};return A(Ya,{g:i,title:"Free flight",wide:!0,children:A("div",{class:"split",children:[A("div",{class:"list tall",children:[A("h3",{children:"On the ground"}),Kn.map(h=>A("button",{class:`row${e===`site:${h.id}`?" on":""}`,onClick:()=>t(`site:${h.id}`),children:A("span",{children:[h.name,A("small",{children:ne.find(d=>d.id===h.body).name})]})})),A("h3",{children:"In orbit"}),A("button",{class:`row${r==="station"?" on":""}`,onClick:()=>t("station:earth"),children:A("span",{children:["Meridian Station",A("small",{children:"Earth"})]})}),ne.map(h=>A("button",{class:`row${e===`orbit:${h.id}`?" on":""}`,onClick:()=>t(`orbit:${h.id}`),children:A("span",{children:h.name})}))]}),A("div",{class:"detail",children:[A("h2",{children:r==="station"?"Meridian Station":a?.name??l.name}),A("p",{children:r==="station"?"A station 420 km above the Earth, circling it every 93 minutes.":a?.note??l.blurb}),r!=="station"&&l.kind!=="star"&&A("fieldset",{children:[A("legend",{children:"Light"}),["now","morning","noon","sunset","night"].map(h=>A("label",{children:[A("input",{type:"radio",name:"light",checked:n===h,onChange:()=>s(h)}),h==="now"?"Right now":h[0].toUpperCase()+h.slice(1)]}))]}),A("button",{class:"main",onClick:()=>i.begin(c(),null),children:"Start flight"})]})]})})}var DM=[["Speed",[[["faster","slower"],"More or less throttle, inside your level"],[["+","\u2212"],"Next or previous level: this changes your top speed"],[["boost"],"Hold for 150% of the level. It never runs out"],[["cut"],"Cut the engines and stop"]]],["Steering",[[["yawLeft","yawRight"],"Turn left and right"],[["noseDown","noseUp"],"Nose down and up"],[["rollLeft","rollRight"],"Roll"],[["up","down"],"Rise and descend"],[["slideLeft","slideRight"],"Slide left and right"]]],["Flying",[[["1","2"],"Hover, main engines"],[["3","4","5"],"Light drive, faster light drive, super light drive: up to 10, 100 and 1000 times the speed of light"],[["6"],"Star drive: up to 10 million times. A minute to the nearest stars, and as far as 30 light-years"],[["cruise"],"Light drive on or off"],[["orbit"],"Auto orbit: moving, or fixed above one place"],[["hold"],"Hold the nose along your path, against it, or at the target"],[["land"],"Land here by autopilot"],[["autopilot"],"Fly to the target by autopilot"],[["gear"],"Wheels"]]],["Looking around",[[["view"],"Outside, cockpit, nose"],[["scope"],"Telescope. Scroll or + and \u2212 to zoom, drag or arrows to look around, click a star to follow it"],[["infrared"],"In the telescope: infrared, to see through dust"],[["next"],"In the telescope: the next famous thing"],[["map"],"Maps, targets and quick go"],[["next"],"In flight: the next target"],[["warpDown","warpUp"],"Slower or faster time, and backwards"],[["pauseTime"],"Stop time"],[["Esc"],"Menu"]]]];function NM({g:i}){return A(Ya,{g:i,title:"Controls",wide:!0,children:[A("p",{class:"lead",children:"Drag to look around. Scroll to move the camera, or to look closer from inside. A game controller works too."}),A("div",{class:"columns",children:DM.map(([e,t])=>A("section",{children:[A("h3",{children:e}),A("dl",{class:"controls",children:t.map(([n,s])=>A(It,{children:[A("dt",{children:n.map(r=>A(Pi,{a:r}))}),A("dd",{children:s})]}))})]}))})]})}function kM({g:i}){let e=i.settings,[t,n]=on(!1),s=(o,a,l=!1)=>{e[o]=a,i.applySettings(),l&&n(!0)},r=({k:o,children:a,note:l,again:c})=>A("label",{class:"check",children:[A("input",{type:"checkbox",checked:e[o],onChange:h=>s(o,h.currentTarget.checked,c)}),A("span",{children:[a,l&&A("small",{children:l})]})]});return A(Ya,{g:i,title:"Settings",children:[A("label",{class:"field",children:["Picture quality",A("select",{value:e.quality,onChange:o=>s("quality",o.currentTarget.value,!0),children:[A("option",{value:"auto",children:"Automatic"}),A("option",{value:"low",children:"Low, for old computers"}),A("option",{value:"medium",children:"Medium"}),A("option",{value:"high",children:"High"}),A("option",{value:"ultra",children:"Ultra, for strong graphics cards"})]})]}),A("label",{class:"field",children:["Sound volume",A("input",{type:"range",min:"0",max:"1",step:"0.05",value:e.volume,onInput:o=>s("volume",+o.currentTarget.value)})]}),A("label",{class:"field",children:["Field of view: ",e.fov,"\xB0",A("input",{type:"range",min:"40",max:"85",step:"1",value:e.fov,onInput:o=>s("fov",+o.currentTarget.value)})]}),A(r,{k:"music",children:"Music"}),A(r,{k:"onlineEarth",again:!0,note:"Loads photos of the ground near you from Esri and heights from Amazon, over the internet.",children:"Satellite photos of Earth"}),A(r,{k:"tough",note:"Hard landings, heat, and the inside of the Sun and gas planets can destroy the ship.",children:"Realistic damage"}),A(r,{k:"invertPitch",children:"Swap nose up and nose down"}),A(r,{k:"labels",children:"Names of planets and moons"}),A(r,{k:"constellations",children:"Constellations and star names"}),t&&A("p",{class:"notice",children:["Quality and photo changes start after a restart. ",A("button",{class:"small",onClick:()=>location.reload(),children:"Restart now"})]})]})}function FM({g:i}){return A(Ya,{g:i,title:"Credits",children:[A("p",{class:"lead",children:"The maps are real measurements. The ship, the station, the bases and the light drive are invented."}),A("dl",{class:"credits",children:[["Moon","Colour from the LROC Wide Angle Camera (NASA, GSFC, Arizona State University). Heights from the LOLA laser on the same spacecraft, with LROC stereo terrain at landing sites."],["Mars","Viking colour mosaic and MOLA heights (NASA, JPL, USGS), with CTX and HiRISE terrain at landing sites."],["Earth","Blue Marble and Black Marble (NASA Earth Observatory). Heights from Terrain Tiles on AWS. Photos near the ground: Esri World Imagery, Maxar, Earthstar Geographics and the GIS user community."],["Other worlds","Mercury (MESSENGER), Venus (Magellan), the moons of Jupiter and Saturn (Voyager, Galileo, Cassini), Pluto and Charon (New Horizons), Ceres and Vesta (Dawn), Phobos (Viking): NASA, JPL, ESA and USGS Astrogeology."],["Jupiter, Saturn, Venus clouds, Earth clouds","Solar System Scope, CC BY 4.0."],["Sky","Stars from the d3-celestial catalogue (Olaf Frohn, BSD), with their distances from the Hipparcos satellite (ESA). The stars you can fly to come from the lists of nearest stars on Wikipedia, which collect the measurements of Gaia, Hipparcos and RECONS. The Milky Way is 725,800 separate stars, placed at random after the real shape of the galaxy."],["Deep sky","Places, distances and sizes of the nebulae, clusters and famous stars come from the published values collected on Wikipedia. Their clouds are generated, not photographed. The stars that appear in the telescope beyond the catalogue are made up after the real shape of the galaxy."],["Positions","Orbits from JPL, the Moon after Jean Meeus, spin from the IAU."],["Letters","B612, the typeface made for Airbus cockpits (SIL Open Font License)."]].map(([t,n])=>A(It,{children:[A("dt",{children:t}),A("dd",{children:n})]}))}),A("p",{class:"hint",children:"Written by Claude Opus 5.6."})]})}function UM({g:i}){return A("div",{class:"title pause",children:[A("header",{children:[A("h1",{children:"Paused"}),A("p",{children:i.mission?i.mission.title:i.ship.body.name})]}),A("nav",{children:[A("button",{class:"main",autofocus:!0,onClick:()=>i.go("flight"),children:"Continue"}),A("button",{onClick:()=>i.go("map"),children:"Map"}),A("button",{onClick:()=>i.go("controls"),children:"Controls"}),A("button",{onClick:()=>i.go("settings"),children:"Settings"}),A("button",{onClick:()=>i.restart(),children:"Start again"}),A("button",{onClick:()=>i.toTitle(),children:"Main menu"})]})]})}var w1=({title:i,text:e,children:t})=>A("div",{class:"title pause",children:[A("header",{children:[A("h1",{children:i}),A("p",{children:e})]}),A("nav",{children:t})]});var E1=document.getElementById("ui"),A1=(i,e)=>Yd(A("div",{class:"title pause",children:A("header",{children:[A("h1",{children:i}),A("p",{children:e})]})}),E1);try{let i=new uu(document.getElementById("view"),document.getElementById("marks")),e=!1;Yd(A(T1,{g:i}),E1);let t=n=>{requestAnimationFrame(t),e||i.frame(n)};requestAnimationFrame(t),document.addEventListener("visibilitychange",()=>{e=document.hidden,i.sound.suspend(e),e&&i.screen==="flight"&&i.loading>=1&&!i.pilot.on&&i.go("pause")}),document.getElementById("view").addEventListener("webglcontextlost",()=>A1("The graphics card stopped","Reload the page to continue. If this happens often, choose a lower picture quality in the settings.")),Object.assign(window,{game:i,missions:$i,sights:Rt})}catch(i){console.error(i),A1("This browser cannot show the game","It needs WebGL 2. Update your browser, or turn on hardware acceleration in its settings.")}})();
