// ---------- detailed Sun: photosphere, limb and interior ----------
Object.assign(U,{mode:{value:0},lim:{value:1},depth:{value:2},ar:{value:[]}});
function sunMat(main,extra?: any){return new THREE.ShaderMaterial(Object.assign({uniforms:U,vertexShader:VS,fragmentShader:NOISE+'uniform float mode,lim,depth;uniform vec4 ar[5];void main(){\n#include <logdepthbuf_fragment>\n'+main+'}'},extra))}
function buildSun(){
  // active regions on the face turned towards the Moon: direction and radius
  const a=new V3().crossVectors(lampDir,new V3(0,1,0)).normalize(),b=new V3().crossVectors(a,lampDir);
  U.ar.value=[[-.35,.2,.075],[-.22,.24,.035],[.4,-.25,.055],[.5,-.2,.022],[.05,.45,.03]].map(([x,y,s])=>{const d=lampDir.clone().negate().addScaledVector(a,x).addScaledVector(b,y).normalize();return new THREE.Vector4(d.x,d.y,d.z,s)});
  sun.children[0].material=sunMat(`vec3 q=normalize(p);float mu=clamp(dot(normalize(vn),normalize(vv)),0.,1.);
  vec3 warp=vec3(fbm(q*30.+time*.04),fbm(q*30.+9.),fbm(q*30.+17.-time*.03))-.5;
  vec2 g=vor(q*130.+warp*2.2);float cell=smoothstep(0.,.3,g.y-g.x)*(1.1-.45*g.x);
  float fine=fbm(q*420.+warp*5.+time*.1),big=fbm(q*11.+warp);
  float v=mix(.6,.3+.5*cell+(fine-.45)*.25,detail)+(big-.47)*.5;
  float umb=0.,pen=0.,fil=0.,act=0.,swirl=0.;
  for(int i=0;i<5;i++){vec3 c0=ar[i].xyz,d3=q-c0;float d=length(d3)/ar[i].w;act+=exp(-d*d*.12);
    if(d<5.){vec3 e1=normalize(cross(c0,vec3(0.,1.,0.))),e2=cross(c0,e1);float an=atan(dot(d3,e2),dot(d3,e1));
      vec3 ring=vec3(cos(an),sin(an),0.);d*=1.+(n(q*55.)-.5)*.6+(n(q*140.)-.5)*.25;
      float u=1.-smoothstep(.34,.46,d),pn=(1.-smoothstep(.92,1.08,d))*(1.-u);
      umb=max(umb,u);if(pn>pen){pen=pn;fil=n(ring*26.+vec3(0.,0.,d*3.));}
      swirl+=n(ring*14.+vec3(0.,0.,d*1.3+time*.05))*exp(-d*d*.1);}}
  vec3 c=mix(dark,hot,clamp(v,0.,1.));
  if(mode>.5){vec2 nv=vor(q*32.+warp);float net=smoothstep(.12,0.,nv.y-nv.x);
    float strands=fbm(q*vec3(60.,190.,60.)+warp*9.);
    c=mix(dark,hot,clamp(.25+(strands-.45)*1.2+net*.3+(swirl-.35*act)*.8+(big-.47),0.,1.));
    float lane=smoothstep(.035,0.,abs(fbm(q*5.+warp*.6)-.5))*smoothstep(.45,.6,fbm(q*3.+4.));
    if(mode<1.5)c=mix(c,dark*.35,lane*(.5+fine*.6));
    c+=mix(hot,vec3(1.),.5)*min(act,1.)*smoothstep(.45,.75,fbm(q*75.+warp*4.))*(mode>1.5?1.6:.9);}
  if(mode>.5&&mode<1.5){c=mix(c,dark*.55,smoothstep(.53,.38,fbm(q*16.+warp*5.+time*.02))*.8);c+=hot*smoothstep(.55,.72,fbm(q*34.+warp*6.))*.45+vec3(1.,.55,.15)*pow(1.-mu,2.5)*1.3;}
  float shade=mode>1.5?0.:1.;
  c=mix(c,hot*(.18+.75*fil*fil),pen*shade*.92);c=mix(c,dark*(.08+.12*fine),umb*shade);
  c+=hot*smoothstep(.52,.72,fbm(q*60.+warp*3.))*min(act*1.5,1.)*pow(1.-mu,1.5)*.8*detail*(1.-umb);
  if(mode<.5)c*=1.-vec3(.42,.6,.78)*(1.-pow(mu,.7))*mix(.6,1.,detail);
  else if(mode<1.5)c*=.55+.45*pow(mu,.5);else c*=1.+1.3*pow(1.-mu,3.);
  float fd=distance(q,spot);c+=vec3(1.,.95,.85)*flare*exp(-fd*fd*500./(.3+2.*fbm(q*70.+time*.6)));
  gl_FragColor=vec4(c,1.);`);
  corona.material=sunMat(`vec2 q=p.xy/6.957e8;float r=length(q)/lim;if(r<.985||r>3.9)discard;vec2 a=q/length(q);
  vec3 s=vec3(a*3.,0.);float hgt=max(r-1.,0.);
  float w=fbm(vec3(a*9.,hgt*14.-time*.08));
  float ray=fbm(vec3(a*6.+w,r*.6-time*.05)),thin=fbm(vec3(a*38.+w*2.,r*1.5-time*.1));
  vec3 col=mix(hot,vec3(1.),.4)*pow(r,-5.)*(.1+2.2*ray*ray*ray+.9*thin*thin)*smoothstep(3.9,2.,r)*glow;
  if(mode>.5){float spic=n(vec3(a*420.,time*.6));col+=hot*(1.-smoothstep(.002,.006+.014*spic,hgt))*.9;
    float zone=smoothstep(.52,.68,fbm(s*1.7+2.));
    float t=fbm(vec3(a*28.,hgt*30.)+vec3(w*5.,w*4.,-time*.15));
    float arch=smoothstep(.09,0.,abs(t-.5))+smoothstep(.55,.75,t)*.6;
    col+=mix(dark*2.2,hot,t)*arch*zone*(1.-smoothstep(.03,.06+.2*w,hgt))*1.3;}
  if(mode>.5&&mode<1.5){float flick=fbm(vec3(a*55.,hgt*40.-time*.7));col+=vec3(1.,.62,.2)*exp(-hgt*(22.+40.*(1.-flick)))*1.2+vec3(.55,.07,0.)*exp(-hgt*2.6)*.7*step(1.,r);}
  gl_FragColor=vec4(col,1.);`,{transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});
  sun.remove(proms);
}
// plasma that leaps off the surface, arcs, and rains back down
const leapVS='#include <common>\n#include <logdepthbuf_pars_vertex>\nvarying vec2 st;varying float sd;void main(){st=uv;sd=position.z*1e-7;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);\n#include <logdepthbuf_vertex>\n}';
const leapFS='#include <logdepthbuf_pars_fragment>\nuniform float life,time;varying vec2 st;varying float sd;void main(){\n#include <logdepthbuf_fragment>\nfloat head=smoothstep(0.,.6,life)*1.15,tail=smoothstep(.35,1.,life)*1.15;float a=smoothstep(tail-.12,tail+.05,st.x)*(1.-smoothstep(head-.08,head+.01,st.x));float f=.6+.4*sin(st.x*38.-time*5.+sd*9.)*sin(st.x*15.-time*3.+sd*4.);float tip=exp(-pow((st.x-head)*14.,2.));vec3 c=mix(vec3(1.,.16,0.),vec3(1.,.8,.35),f*f*f+tip);gl_FragColor=vec4(c*a*(f*.8+tip),1.);}';
const leaps=[],rnd=(a,b)=>a+Math.random()*(b-a);
// every leap gets a new place anywhere on the Sun, a new size and a new shape
function spawnLeap(l,first?: any){
  l.g.children.forEach(m=>m.geometry.dispose());l.g.clear();
  const h=SUN_R*(.02+Math.pow(Math.random(),2.5)*.3),w=h*rnd(.25,1.3),skew=rnd(.5,1.9),lean=rnd(-.6,.6)*h,twist=rnd(-.5,.5)*w,open=Math.random()<.3?rnd(.45,.8):1,strands=Math.round(rnd(4,14));
  for(let j=0;j<strands;j++){const k=rnd(.6,1.2),x=rnd(-.2,.2)*w,z=rnd(-.25,.25)*w,f=rnd(4,13),ph=rnd(0,7),rough=rnd(.01,.07)*h,pts=[];
    for(let i=0;i<=20;i++){const s=i/20*open,b=Math.sin(Math.PI*s),q=Math.pow(s,skew);
      pts.push(new V3(-Math.cos(Math.PI*q)*w*k+x*(1-b)+Math.sin(s*f+ph)*rough*b,Math.pow(b,.75)*h*k+Math.sin(s*f*1.7+ph)*rough*b,z*(.3+b)+lean*b*b+twist*Math.sin(s*6.28)+Math.cos(s*f+ph)*rough*b))}
    l.g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),40,SUN_R*rnd(.0007,.0042),5),l.m))}
  const y=rnd(-1,1),a=rnd(0,6.2832),c=Math.sqrt(1-y*y),n=new V3(c*Math.cos(a),y,c*Math.sin(a));
  l.g.position.copy(n).multiplyScalar(SUN_R*.995);l.g.quaternion.setFromUnitVectors(new V3(0,1,0),n).multiply(new THREE.Quaternion().setFromAxisAngle(new V3(0,1,0),rnd(0,6.2832)));
  l.time=rnd(5,18);l.start=first?clock-rnd(0,l.time):clock+rnd(0,4);
}
function leapFrame(show,d){
  if(!leaps.length)for(let i=0;i<44;i++){const l={g:new THREE.Group(),m:new THREE.ShaderMaterial({uniforms:{life:{value:0},time:U.time},vertexShader:leapVS,fragmentShader:leapFS,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending})};sun.add(l.g);spawnLeap(l,true);leaps.push(l)}
  let renewed=false;
  leaps.forEach(l=>{let life=(clock-l.start)/l.time;
    if(life>1&&!renewed){renewed=true;spawnLeap(l);life=(clock-l.start)/l.time}
    l.g.visible=show&&d>1.01&&life>0&&life<1;l.m.uniforms.life.value=life});
}

// inside the Sun: churning gas, then a radiation fog, then the blazing core
const interior=new THREE.Mesh(new THREE.SphereGeometry(4000,48,32),sunMat(`vec3 q=normalize(p);float t=time*.25;
  vec3 w=vec3(fbm(q*3.+t*.3),fbm(q*3.+5.-t*.25),fbm(q*3.+11.+t*.2))-.5;
  vec2 g=vor(q*5.+w*4.+vec3(0.,-t*.4,0.));float cell=smoothstep(0.,.55,g.y-g.x);
  float turb=fbm(q*9.+w*7.-t*.5),wisps=fbm(q*26.+w*16.+t);
  float conv=smoothstep(.6,.75,depth),core=1.-smoothstep(.2,.35,depth);
  float v=clamp((turb-.47)*2.2+(wisps-.47)*1.3+.5,0.,1.);
  vec3 outer=mix(vec3(.28,.02,0.),vec3(1.,.55,.08),v)+vec3(1.,.8,.35)*cell*turb*.8;
  vec3 rad=mix(vec3(.95,.45,.05),vec3(1.,.93,.6),smoothstep(.25,.75,fbm(q*4.+w*3.+t*.4)));
  rad+=vec3(1.,.95,.8)*pow(n(q*90.+t*9.),9.)*1.5;
  vec3 c=mix(rad,outer,conv);
  vec3 hotc=mix(vec3(1.,.9,.65),vec3(1.),v)+vec3(.5,.7,1.)*pow(n(q*45.+t*14.),7.)*2.;
  gl_FragColor=vec4(mix(c,hotc,core),1.);`,{side:THREE.BackSide}));
interior.frustumCulled=false;interior.visible=false;scene.add(interior);
let built=false;
function sunLook(){
  if(!built){built=true;buildSun()}
  const d=sun.position.length()/SUN_R;
  U.depth.value=d;interior.visible=d<1;if(d<1)interior.position.copy(cam.position);
  const close=d<30,f=scope?filter:(close?1:0);U.mode.value=f;
  if(f===1){U.dark.value.set(0x9c1e00);U.hot.value.set(0xffe2a0);U.glow.value=.5;U.detail.value=1}
  leapFrame(f===1||f===2,d);
 U.lim.value=d>1.01?1/Math.sqrt(1-1/(d*d)):1;
  corona.visible=d>1.01;core.style.background='none';core.style.paddingTop='14vh';
}
