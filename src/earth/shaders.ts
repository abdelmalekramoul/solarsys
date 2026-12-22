// ---------- streamed Earth: map tiles and real terrain that sharpen as you get closer ----------
const IMG_URL=(z,x,y)=>`https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${z}/${y}/${x}?blankTile=false`;
const DEM_URL=(z,x,y)=>`https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${z}/${x}/${y}.png`;
const G=32,ZMIN=2,ZMAX=19,MLAT=85.05112878;
const camE={value:new V3()},camAlt={value:1e9};
const shipInv={value:new THREE.Matrix3()},shipSun={value:new V3()},shipOn={value:0};
const sunTint={value:new V3(1,1,1)},airK={value:1};
const ATMO=`
uniform vec3 sunDir,camE;
const float RG=6378137.,RT=6478137.;
float dens(vec3 p){return exp(-max(length(p)-RG,0.)/8500.);}
`;
const TVS=`#include <common>
#include <logdepthbuf_pars_vertex>
attribute vec2 ll;attribute float elev;attribute vec3 dp;
uniform vec4 uvT;uniform vec3 off;
varying vec3 S;
varying vec2 st,tuv;varying vec3 N,Ng,W,P;varying float el;
uniform vec3 camE;
void main(){
  st=ll;el=elev;tuv=vec2(uvT.x+uv.x*uvT.z,1.-(uvT.y+uv.y*uvT.z));
  N=normalize(mat3(modelMatrix)*normal);P=off+dp;
  vec4 w=modelMatrix*vec4(position,1.);S=w.xyz;W=w.xyz-cameraPosition;Ng=normalize(W+camE);
  gl_Position=projectionMatrix*viewMatrix*w;
  #include <logdepthbuf_vertex>
}`;
const TFS=`#include <logdepthbuf_pars_fragment>
uniform sampler2D map,night,cloud,water;uniform float time,topo,useBase,grain,camAlt,clouds;
varying vec2 st,tuv;varying vec3 N,Ng,W,P,S;varying float el;
uniform mat3 shipInv;uniform vec3 shipSun;uniform float shipOn;uniform vec3 sunTint;uniform float airK;
float wing(vec2 q,float soft){float a=abs(q.x);
  float te=a<4.?mix(10.5,7.9,a/4.):a<8.?mix(7.9,10.5,(a-4.)/4.):a<15.?mix(10.5,5.95,(a-8.)/7.):a<24.?mix(5.95,11.8,(a-15.)/9.):mix(11.8,7.,(a-24.)/2.2);
  float le=-10.5+a*.65;return smoothstep(-soft,soft,q.y-le)*smoothstep(-soft,soft,te-q.y)*smoothstep(-soft,soft,26.2-a);}
${ATMO}
float hs(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float ns(vec3 p,float per){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  #define K(a,b,c) hs(mod(i+vec3(a,b,c),per))
  return mix(mix(mix(K(0,0,0),K(1,0,0),f.x),mix(K(0,1,0),K(1,1,0),f.x),f.y),mix(mix(K(0,0,1),K(1,0,1),f.x),mix(K(0,1,1),K(1,1,1),f.x),f.y),f.z);}
void main(){
  #include <logdepthbuf_fragment>
  vec3 V=-normalize(W);float dist=length(W);
  vec3 base=texture2D(map,useBase>.5?st:tuv).rgb;
  float sea=texture2D(water,st).r;
  // generated grain, only where no sharp picture is available
  if(grain>0.){
    float g=(ns(P/512.,8.)-.5)*.22*(1.-smoothstep(3e4,9e4,dist))
      +(ns(P/64.,64.)-.5)*.18*(1.-smoothstep(4e3,12e3,dist))
      +(ns(P/8.,512.)-.5)*.14*(1.-smoothstep(500.,1500.,dist));
    base*=1.+grain*g*(1.-sea*.8);
  }
  // close up: soil and leaf texture so the ground reads as a solid surface
  float nearW=(1.-smoothstep(150.,900.,dist))*(1.-sea);
  if(nearW>0.){
    float a1=ns(P/8.,512.),a2=ns(P/2.,2048.),a3=ns(P*2.,8192.);
    base*=1.+nearW*((a1-.5)*.3+(a2-.5)*.35+(a3-.5)*.3*(1.-smoothstep(40.,160.,dist))+(a2-ns(P/2.+vec3(.3),2048.))*.45);
  }
  if(topo>.5){
    vec3 land=mix(vec3(.12,.42,.18),vec3(.8,.72,.3),smoothstep(0.,1000.,el));
    land=mix(land,vec3(.55,.3,.14),smoothstep(1000.,3500.,el));land=mix(land,vec3(1.),smoothstep(4000.,6500.,el));
    base=el<=0.?mix(vec3(.05,.22,.46),vec3(.01,.06,.2),smoothstep(0.,6000.,-el)):land;
  }
  float flatL=dot(Ng,sunDir),lit=smoothstep(-.08,.2,flatL);
  float relief=clamp(dot(N,sunDir)-flatL,-.6,.4);
  vec3 c=base*(max(flatL,0.)*.35+.75*lit+relief*.8+.02);
  c+=vec3(1.,.9,.7)*pow(max(dot(reflect(-sunDir,Ng),V),0.),80.)*sea*.5*lit*smoothstep(2e3,4e4,camAlt);
  float cl=topo>.5?0.:texture2D(cloud,st+vec2(time*.000002,0.)).a*clouds;
  c=mix(c,vec3(max(flatL,0.)*1.05+.02),cl*.85);
  c*=sunTint;
  c+=texture2D(night,st).rgb*(1.-lit)*(1.-cl*.8)*1.1;
  if(shipOn>.5&&length(S)<3000.){
    vec3 l=shipInv*S;
    if(shipSun.y>.05){float k=-l.y/shipSun.y;if(k>0.)c*=1.-.55*lit*wing((l+shipSun*k).xz,.25+k*.012);}
    c*=1.-.5*wing(l.xz,2.5)*exp(-max(abs(l.y)-3.,0.)/5.);
  }
  // air between the eye and the ground
  float tau=0.;for(int i=0;i<6;i++){float t=(float(i)+.5)/6.;tau+=dens(camE-V*dist*t);}
  tau*=min(dist,4e5)/6./110000.;
  float haze=(1.-exp(-tau))*airK;
  c=mix(c,mix(vec3(.3,.52,.9),vec3(.7,.8,.95),haze)*smoothstep(-.15,.25,flatL),haze);
  gl_FragColor=vec4(c,1.);
}`;
const SKYVS=`#include <common>
#include <logdepthbuf_pars_vertex>
varying vec3 W;void main(){vec4 w=modelMatrix*vec4(position,1.);W=w.xyz-cameraPosition;gl_Position=projectionMatrix*viewMatrix*w;
#include <logdepthbuf_vertex>
}`;
const SKYFS=`#include <logdepthbuf_pars_fragment>
varying vec3 W;${ATMO}
const vec3 BR=vec3(5.8e-6,13.5e-6,33.1e-6),BO=vec3(.65e-6,1.88e-6,.085e-6);
void main(){
  #include <logdepthbuf_fragment>
  vec3 d=normalize(W);float b=dot(camE,d),r=length(camE);
  float disc=b*b-(r-RT)*(r+RT);if(disc<0.)discard;
  float t0=max(0.,-b-sqrt(disc)),t1=-b+sqrt(disc);if(t1<=t0)discard;
  float nu=dot(d,sunDir),g=.76;
  float pr=.0597*(1.+nu*nu),pm=.0796*(1.-g*g)/pow(1.+g*g-2.*g*nu,1.5);
  vec3 sum=vec3(0.),tv=vec3(0.);float prev=0.;
  for(int i=1;i<=24;i++){
    float f=float(i)/24.,cur=(t1-t0)*f*f,ds=cur-prev;
    vec3 p=camE+d*(t0+(cur+prev)*.5);prev=cur;
    float h=max(length(p)-RG,0.),hr=exp(-h/8500.),hm=exp(-h/1200.);
    vec3 ext=(BR*hr+vec3(4.4e-6*hm))*ds;tv+=ext*.5;
    // sunlight that survives the trip down to this point
    float mu=dot(normalize(p),sunDir),dip=-sqrt(max(0.,1.-pow(RG/(RG+h),2.)));
    float z=degrees(acos(clamp(mu,-1.,1.))),am=1./(max(mu,0.)+.15*pow(max(93.885-z,1.),-1.253));
    vec3 ts=(BR*8500.*hr+BO*15000.+vec3(4.4e-6*1200.*hm))*am;
    sum+=exp(-tv-ts)*(BR*hr*pr+vec3(4e-6*hm*pm))*ds*smoothstep(dip-.08,dip+.02,mu);
    tv+=ext*.5;
  }
  vec3 col=1.-exp(-sum*32.);
  float a=clamp(dot(col,vec3(.25,.55,.2))*2.2,0.,1.);
  gl_FragColor=vec4(col,a);
}`;
