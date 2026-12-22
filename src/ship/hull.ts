// ---------- ship: smooth flying wing, 52.4 m span ----------
const ship=new THREE.Group();scene.add(ship);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
lamp.castShadow=true;lamp.shadow.mapSize.set(2048,2048);lamp.shadow.bias=-.0005;scene.add(lamp.target);
Object.assign(lamp.shadow.camera,{left:-45,right:45,top:45,bottom:-45,near:1,far:700});lamp.shadow.camera.updateProjectionMatrix();
const skin=document.createElement('canvas');skin.width=1024;skin.height=512;
{const c=skin.getContext('2d');c.fillStyle='#454b53';c.fillRect(0,0,1024,512);
for(let i=0;i<260;i++){c.fillStyle=`rgba(${i%2?'0,0,0':'160,170,185'},.07)`;c.fillRect(Math.random()*1000,Math.random()*500,15+Math.random()*60,8+Math.random()*30)}
c.strokeStyle='#252a31';c.lineWidth=2;
for(let k=-600;k<1100;k+=90)for(const m of [.65,-.65]){c.beginPath();c.moveTo(0,k);c.lineTo(512,k+m*512);c.moveTo(1024,k);c.lineTo(512,k+m*512);c.stroke()}}
const hull=new THREE.MeshStandardMaterial({map:new THREE.CanvasTexture(skin),metalness:.35,roughness:.5});
const plain=(color,metalness,roughness)=>new THREE.MeshStandardMaterial({color,metalness,roughness});
const dark=plain(0x07090d,.9,.12),metal=plain(0x777d86,.8,.35),tyre=plain(0x111111,0,.9);
const TE=[[0,10.5],[4,7.9],[8,10.5],[15,5.95],[24,11.8],[26.2,7]];
function trail(x){let i=1;while(x>TE[i][0])i++;const [a,b]=TE[i-1],[c,d]=TE[i];return b+(d-b)*(x-a)/(c-a)}
const half=[0,.7,1.4,2.2,3,4,5,5.8,6.5,7.2,8,9.5,11,13,15,17,19,21,24,25,26.2];
const xs=[...half.slice(1).reverse().map(x=>-x),...half],K=28,W=K+1;
for(const side of [1,-1]){
  const v=[],uv=[],ix=[];
  xs.forEach((x,i)=>{const a=Math.abs(x),le=-10.5+a*.65,te=trail(a);
    for(let j=0;j<W;j++){
      const t=.5-.5*Math.cos(Math.PI*j/K),f=2.6*Math.sqrt(t)*(1-t),z=le+(te-le)*t;
      const th=side>0?.25+.35*(1-a/26.2)+1.6*Math.exp(-((a/3.6)**2))+.6*Math.exp(-(((a-6.5)/1.7)**2)):.15+.2*(1-a/26.2)+.9*Math.exp(-((a/4.5)**2));
      v.push(x,side*f*th,z);uv.push((x+26.2)/52.4,1-(z+10.5)/23);
      if(i<xs.length-1&&j<K){const q=i*W+j;side>0?ix.push(q,q+1,q+W,q+1,q+W+1,q+W):ix.push(q,q+W,q+1,q+1,q+W,q+W+1)}
    }});
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();
  ship.add(new THREE.Mesh(g,hull));
}
function part(geo,mat,x,y,z,parent=ship){const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);parent.add(m);return m}
const box=(a,b,c)=>new THREE.BoxGeometry(a,b,c);
// details are draped over the hull so they follow its curves
function surf(x,z,side){const a=Math.abs(x),le=-10.5+a*.65,t=Math.max(0,Math.min(1,(z-le)/(trail(a)-le)));
  const th=side>0?.25+.35*(1-a/26.2)+1.6*Math.exp(-((a/3.6)**2))+.6*Math.exp(-(((a-6.5)/1.7)**2)):.15+.2*(1-a/26.2)+.9*Math.exp(-((a/4.5)**2));
  return 2.6*Math.sqrt(t)*(1-t)*th}
function patch(c,color,lift: any=.09,side=1,rough=.5,n=10){
  const v=[],ix=[],mix=(a,b,t)=>a+(b-a)*t;
  for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){const u=i/n,w=j/n,x=mix(mix(c[0][0],c[1][0],u),mix(c[3][0],c[2][0],u),w),z=mix(mix(c[0][1],c[1][1],u),mix(c[3][1],c[2][1],u),w);
    v.push(x,side*(surf(x,z,side)+(lift.call?lift(u,w):lift)),z);
    if(i<n&&j<n){const q=j*(n+1)+i;ix.push(q,q+1,q+n+1,q+1,q+n+2,q+n+1)}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();
  const m=plain(color,.6,rough);m.side=THREE.DoubleSide;ship.add(new THREE.Mesh(g,m));
}
function line(x1,z1,x2,z2,side=1,w=.09){patch([[x1,z1],[x2,z2],[x2,z2+w],[x1,z1+w]],0x14171c,.08,side,.7,16)}
for(const s of [-1,1]){
  // framed cockpit windows
  for(const q of [[[.06,-7.7],[1.08,-7.45],[1.25,-6.5],[.06,-6.65]],[[1.14,-7.38],[2.25,-6.55],[2.3,-5.75],[1.33,-6.45]]]){
    const mx=q.reduce((a,p)=>a+p[0]/4,0),mz=q.reduce((a,p)=>a+p[1]/4,0);
    patch(q.map(([x,z])=>[s*x,z]),0x8a9099,.08);
    patch(q.map(([x,z])=>[s*(mx+(x-mx)*.82),mz+(z-mz)*.8]),0x1a2b3f,.12,1,.05);
  }
  // saw-tooth engine intakes with raised cowls
  const lip=[[5.1,-3.6],[5.8,-4.4],[6.5,-3.6],[7.2,-4.4],[7.9,-3.6]];
  for(let i=0;i<4;i++){const [x1,z1]=lip[i],[x2,z2]=lip[i+1],a=[s*x1,z1],b=[s*x2,z2];
    patch([a,b,[s*x2,-.4],[s*x1,-.4]],0x3b4149,(u,w)=>.09+.65*(1-w));
    patch([a,b,b,a],0x020304,(u,w)=>.05+.64*w,1,1);
    patch([a,b,b,a],0xaab0b8,(u,w)=>.68+.08*w,1,.3);}
  for(const x of [5.1,7.9])patch([[s*x,-3.6],[s*x,-.4],[s*x,-.4],[s*x,-3.6]],0x2c3138,(u,w)=>.09+.65*(1-u)*w);
  // heat-shielded exhaust troughs
  patch([[s*5,4],[s*7.9,4],[s*8.4,8.6],[s*4.7,8]],0x57504a,.09,1,.35);
  patch([[s*5.1,4],[s*7.8,4],[s*7.8,4],[s*5.1,4]],0x050505,(u,w)=>.08+.3*w,1,1);
  for(const x of [5.7,6.45,7.2])line(s*x,4.3,s*(x+.1),8,1,.12);
  // radar-absorbing leading edge
  patch([[s*.3,-10.3],[s*26,6.4],[s*26,6.85],[s*.3,-9.75]],0x22262d,.05,1,.75,48);
  // elevons and split drag rudders
  for(const [a,b] of [[4.3,7.8],[8.3,14.8],[15.3,23.7]]){const za=trail(a)-1.3,zb=trail(b)-1.3;line(s*a,za,s*b,zb);line(s*a,za,s*a,za+1.2,1,.1);line(s*b,zb,s*b,zb+1.2,1,.1)}
  // weapon bay and gear doors underneath
  for(const [a,b,c,d] of [[.4,3.2,-2.5,4],[5,7,-.5,3]]){for(const z of [c,d]){line(s*a,z,s*(a+b)/2,z-.5,-1);line(s*(a+b)/2,z-.5,s*b,z,-1)}line(s*a,c,s*a,d,-1);line(s*b,c,s*b,d,-1)}
}
// aerial refuelling receptacle and access panels
patch([[-.55,-2.6],[.55,-2.6],[.35,-.6],[-.35,-.6]],0x23272e);line(-.55,-2.6,.55,-2.6);line(0,-.6,0,6);
for(const [x,c] of [[-26.2,0xff2222],[26.2,0x22ff55],[0,0xffffff]])part(new THREE.SphereGeometry(.16,8,6),new THREE.MeshBasicMaterial({color:c}),x,.1,x?6.8:10.5);
const glowMat=new THREE.MeshBasicMaterial({color:0x66bbff,transparent:true,depthWrite:false});
// rocket nozzles and flames
const fire=(color,opacity)=>new THREE.MeshBasicMaterial({color,opacity,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide});
function flame(r,h,color,opacity,parent){const g=new THREE.ConeGeometry(r,h,18,1,true);g.rotateX(Math.PI/2);g.translate(0,0,h/2);return part(g,fire(color,opacity),0,0,0,parent)}
function plume(x,y,z,k,down?: boolean){const p=new THREE.Group();p.position.set(x,y,z);p.scale.setScalar(k);if(down)p.rotation.x=Math.PI/2;ship.add(p);const f=new THREE.Group();p.add(f);
  flame(.6,7,0xff5a14,.4,f);flame(.42,4.6,0xffb040,.6,f);flame(.26,2.6,0xbfe0ff,.95,f);
  for(let i=1;i<5;i++)part(new THREE.OctahedronGeometry(.24-i*.035),fire(0xfff1cc,.8),0,0,i*.85,f).scale.z=1.6;
  return f}
const bell=new THREE.LatheGeometry([[.3,0],[.36,.35],[.48,1],[.58,1.7],[.64,2.2]].map(a=>new THREE.Vector2(...a)),24);bell.rotateX(Math.PI/2);
const bellMat=plain(0x8a6f5c,.9,.3);bellMat.side=THREE.DoubleSide;
const jets=[],lifts=[];
for(const x of [-7.15,-5.65,5.65,7.15]){
  part(bell,bellMat,x,.55,8.4);
  for(const [z,r] of [[8.45,.38],[9.4,.5],[10.55,.65]])part(new THREE.TorusGeometry(r,.05,6,24),metal,x,.55,z);
  part(new THREE.CircleGeometry(.34,18),glowMat,x,.55,8.5);
  jets.push(plume(x,.55,10.5,1));
}
for(const [x,z] of [[0,-4.5],[-5,3],[5,3]]){part(new THREE.TorusGeometry(.6,.14,8,24),metal,x,-surf(x,z,-1)-.05,z).rotation.x=Math.PI/2;lifts.push(plume(x,-surf(x,z,-1)-.1,z,.6,true))}
const burn=new THREE.PointLight(0xff8a30,0,90,2);burn.position.set(0,1,14);ship.add(burn);
function effects(){
  const len=power*thrust*1.6,up=power*liftOut,flick=()=>.9+Math.random()*.2;
  jets.forEach(f=>{f.visible=len>.02;f.scale.set(flick(),flick(),len*flick())});
  lifts.forEach(f=>{f.visible=up>.02;f.scale.set(flick(),flick(),up*.6*flick())});
  glowMat.opacity=power;burn.intensity=len*2.5*flick();
}
const gear=new THREE.Group();ship.add(gear);
for(const [x,z] of [[0,-7],[-6,1],[6,1]]){
  part(new THREE.CylinderGeometry(.16,.16,2.4,8),metal,x,-1.5,z,gear);
  for(const d of [-.4,.4]){part(new THREE.CylinderGeometry(.55,.55,.4,18),tyre,x+d,-2.45,z,gear).rotation.z=Math.PI/2;part(new THREE.CylinderGeometry(.22,.22,.46,10),metal,x+d,-2.45,z,gear).rotation.z=Math.PI/2}
  part(box(.12,1.9,.12),metal,x,-1.6,z+.55,gear).rotation.x=.55;
  for(const d of [-1,1])part(box(.07,1.1,2),hull,x+d*1.05,-1.3,z,gear).rotation.z=d*.15;
}
ship.traverse(m=>{if(m.isMesh&&!m.material.transparent)m.castShadow=true});
