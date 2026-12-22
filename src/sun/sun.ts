// ---------- the Sun: true radius and distance ----------
const SUN_R=6.957e8,AU=1.495978707e11,sun=new THREE.Group();scene.add(sun);
let scope=false,zoom=1,filter=1,clock=0,flareT=0;
const U: any={time:{value:0},dark:{value:new THREE.Color()},hot:{value:new THREE.Color()},spot:{value:new V3(0,1,0)},flare:{value:0},glow:{value:1},detail:{value:0}};
const VS='#include <common>\n#include <logdepthbuf_pars_vertex>\nvarying vec3 p;varying vec3 vn;varying vec3 vv;void main(){p=position;vn=normalMatrix*normal;vec4 m=modelViewMatrix*vec4(position,1.);vv=-m.xyz;gl_Position=projectionMatrix*m;\n#include <logdepthbuf_vertex>\n}';
const NOISE='#include <logdepthbuf_pars_fragment>\nuniform float time,flare,glow,detail;uniform vec3 dark,hot,spot;varying vec3 p;varying vec3 vn;varying vec3 vv;float h(vec3 q){q=fract(q*.1031);q+=dot(q,q.zyx+31.32);return fract((q.x+q.y)*q.z);}float n(vec3 q){vec3 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}vec2 vor(vec3 q){vec3 i=floor(q),f=fract(q);float a=8.,b=8.;for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){vec3 g=vec3(x,y,z),c=i+g;vec3 r=g+vec3(h(c),h(c+19.1),h(c+47.3))+.15*sin(time*.6+6.28*vec3(h(c+5.),h(c+9.),h(c+13.)))-f;float d=dot(r,r);if(d<a){b=a;a=d;}else if(d<b)b=d;}return vec2(sqrt(a),sqrt(b));}float fbm(vec3 q){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n(q);q*=2.1;a*=.5;}return s;}';
function shader(body,extra?: any){return new THREE.ShaderMaterial(Object.assign({uniforms:U,vertexShader:VS,fragmentShader:NOISE+'void main(){\n#include <logdepthbuf_fragment>\n'+body+'}'},extra))}
sun.add(new THREE.Mesh(new THREE.SphereGeometry(SUN_R,128,96),shader(`vec3 q=p/6.957e8;
  vec3 flow=vec3(fbm(q*9.+time*.05),fbm(q*9.+7.-time*.04),fbm(q*9.+13.));
  vec2 g=vor((q+(flow-.5)*.008)*120.);
  float gran=mix(.55,smoothstep(.0,.4,g.y-g.x)*(1.15-.5*g.x),detail),cells=fbm(q*14.+flow*4.);
  float band=smoothstep(.62,.35,abs(q.y));
  float s=fbm(q*5.5+31.)*band;
  float pen=smoothstep(.56,.62,s),umb=smoothstep(.63,.67,s);
  float mu=max(dot(normalize(vn),normalize(vv)),0.);
  float v=.2+.75*gran+(cells-.47)*.8;
  vec3 c=mix(dark,hot,clamp(v,0.,1.));
  c=mix(c,dark*.45,pen*(.35+.9*n(q*260.+flow*40.)));c=mix(c,dark*.08,umb);
  c+=hot*smoothstep(.5,.6,s)*(1.-pen)*(1.-mu)*.5;
  c+=hot*smoothstep(.55,.75,fbm(q*45.))*smoothstep(.45,.6,cells)*(1.-mu)*.6*detail;
  c*=1.-vec3(.45,.62,.78)*(1.-mu)*mix(.6,1.,detail);
  float d=distance(q,spot);c+=vec3(1.,.95,.8)*flare*exp(-d*d*240./(.4+fbm(q*40.+time)));
  gl_FragColor=vec4(c,1.);`)));
const corona=new THREE.Mesh(new THREE.PlaneGeometry(SUN_R*8,SUN_R*8),shader(`vec2 q=p.xy/6.957e8;float r=length(q);if(r<1.||r>4.)discard;vec2 a=q/r;
  float ray=fbm(vec3(a*5.,r*.7-time*.12)),fine=fbm(vec3(a*22.,r*2.-time*.3));
  float i=pow(r,-4.)*(.25+1.6*ray*ray+.5*fine)*smoothstep(4.,2.,r)*glow;
  gl_FragColor=vec4(mix(hot,vec3(1.),.35)*i,1.);`,{transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));
sun.add(corona);
const loopMat=fire(0xff4418,.55),proms=new THREE.Group();sun.add(proms);
function aroundLimb(){const a=new V3().crossVectors(lampDir,new V3(0,1,0)).normalize();return a.applyAxisAngle(lampDir,Math.random()*7).addScaledVector(lampDir,-Math.random()*.2).normalize()}
function makeProms(){for(let i=0;i<9;i++){const n=aroundLimb(),g=new THREE.Group(),r=SUN_R*(.04+Math.random()*.11);g.position.copy(n).multiplyScalar(SUN_R*.995);g.quaternion.setFromUnitVectors(new V3(0,1,0),n).multiply(new THREE.Quaternion().setFromAxisAngle(new V3(0,1,0),Math.random()*3));
  for(let j=0;j<7;j++){const m=part(new THREE.TorusGeometry(r*(.75+Math.random()*.4),r*(.008+Math.random()*.022),5,48,Math.PI),loopMat,0,0,0,g);m.rotation.x=(Math.random()-.5)*.5;m.position.x=(Math.random()-.5)*r*.3}proms.add(g)}}
function cloud(count,size){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(count*3),3));const m=new THREE.Points(g,new THREE.PointsMaterial({size,sizeAttenuation:false,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));m.frustumCulled=false;sun.add(m);
  m.seeds=Array.from({length:count},()=>({d:new V3(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),t:Math.random(),v:.4+Math.random()}));return m}
const wind=cloud(1800,1.5),blast=cloud(1400,2.5);
function sunFrame(dt){
  if(!proms.children.length)makeProms();
  clock+=dt;flareT-=dt;U.time.value=clock;
  if(flareT<=0){flareT=11;U.spot.value.copy(aroundLimb()).addScaledVector(lampDir,-.45).normalize()}
  const age=11-flareT;U.flare.value=Math.max(0,Math.min(1,age*2)*Math.exp(-age*.55))*2.5;
  const f=scope?filter:0,[lo,hi]=[[0xd9781e,0xfff6d8],[0x5a0800,0xff6a28],[0x2a1600,0xffcf40]][f];
  U.dark.value.set(lo);U.hot.value.set(hi);U.glow.value=scope?[.25,.45,1.3][f]:.1;
  const close=sun.position.length()<2e10;U.detail.value=scope||close?1:0;
  if(!scope&&!close){U.dark.value.set(0xfff4e6);U.hot.value.set(0xffffff)} // to the naked eye the Sun is white
  sun.children[0].rotation.y=skyTime*2*Math.PI/(25.38*86400);
  proms.visible=scope&&f>0;loopMat.color.set(f===2?0xffa820:0xff3a14);loopMat.opacity=.4+.15*Math.sin(clock*1.7);
  proms.children.forEach((g,i)=>g.scale.y=1+.25*Math.sin(clock*.3+i*2));
  wind.visible=blast.visible=scope&&f===2;
  wind.material.color.set(0x8a6a30);blast.material.color.set(0xffb050);blast.material.opacity=Math.max(0,1-age/10);
  const wp=wind.geometry.attributes.position,bp=blast.geometry.attributes.position,v=new V3();
  wind.seeds.forEach((s,i)=>{v.copy(s.d).multiplyScalar(SUN_R*(1.02+((s.t+clock*.03*s.v)%1)*2.5));wp.setXYZ(i,v.x,v.y,v.z)});
  blast.seeds.forEach((s,i)=>{v.copy(U.spot.value).addScaledVector(s.d,.28+s.t*.12).normalize().multiplyScalar(SUN_R*(1+age*.13*s.v));bp.setXYZ(i,v.x,v.y,v.z)});
  wp.needsUpdate=bp.needsUpdate=true;
  sun.position.copy(lampDir).multiplyScalar(AU).sub(pos);
  const fov=scope?Math.min(65,2*Math.asin(Math.min(1,SUN_R/sun.position.length()))*97*zoom/Math.min(1,cam.aspect)):eye?2*Math.atan(innerHeight*.0002646/(innerWidth<800?.35:.6)/2)*57.2958:65+fovKick;
  if(cam.fov!==fov){cam.fov=fov;cam.updateProjectionMatrix()}
  if(scope||eye){ship.visible=cabin.visible=false;const up=pos.clone().normalize();cam.position.copy(up).multiplyScalar(8);cam.up.copy(up);cam.lookAt(sun.position)}
  corona.lookAt(cam.position);
}
