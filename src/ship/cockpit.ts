// ---------- cockpit interior, built around the pilot's eyes ----------
const cabin=new THREE.Group();scene.add(cabin);cabin.visible=false;
function canvas(w: number, h: number): any {const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]}
const [grain,gc]=canvas(256,256);gc.fillStyle='#808080';gc.fillRect(0,0,256,256);
for(let i=0;i<9000;i++){gc.fillStyle=i%2?'#999':'#666';gc.fillRect(Math.random()*256,Math.random()*256,2,2)}
const grainTex=new THREE.CanvasTexture(grain);grainTex.wrapS=grainTex.wrapT=THREE.RepeatWrapping;grainTex.repeat.set(4,4);
const mat=(color,roughness=.75,metalness=.2)=>new THREE.MeshStandardMaterial({color,roughness,metalness,bumpMap:grainTex,bumpScale:.004,roughnessMap:null});
const shellMat=mat(0x2a2f36),trimMat=mat(0x15181d,.9),steel=mat(0x8c939c,.35,.8),grip=mat(0x101114,.6);
function poly(p){return new THREE.Shape(p.map(a=>new THREE.Vector2(...a)))}
function slab(shape,depth,m,x,y,z,bevel=.02,parent=cabin){return part(new THREE.ExtrudeGeometry(shape,{depth,bevelThickness:bevel,bevelSize:bevel,bevelSegments:3}),m,x,y,z,parent)}
function rect(w,h,r){const q=new THREE.Shape(),x=w/2,y=h/2;q.moveTo(-x+r,-y);q.lineTo(x-r,-y);q.quadraticCurveTo(x,-y,x,-y+r);q.lineTo(x,y-r);q.quadraticCurveTo(x,y,x-r,y);q.lineTo(-x+r,y);q.quadraticCurveTo(-x,y,-x,y-r);q.lineTo(-x,-y+r);q.quadraticCurveTo(-x,-y,-x+r,-y);return q}
// window frame with rounded sealing around each pane
const wall=poly([[-2,-1.5],[2,-1.5],[2,1.1],[-2,1.1]]);
const panes=[[[-.62,-.22],[.62,-.22],[.47,.5],[-.47,.5]]];
for(const k of [-1,1])panes.push([[k*.72,-.22],[k*1.65,-.16],[k*1.35,.36],[k*.57,.49]]);
for(const p of panes){wall.holes.push(new THREE.Path(p.map(a=>new THREE.Vector2(...a))));
  const c=p.reduce((a,v)=>[a[0]+v[0]/4,a[1]+v[1]/4],[0,0]);
  p.forEach((a,i)=>{const b=p[(i+1)%4],A=new V3(a[0],a[1],-1.27),B=new V3(b[0],b[1],-1.27);
    part(new THREE.TubeGeometry(new THREE.LineCurve3(A,B),1,.022,10),grip,0,0,0,cabin);
    part(new THREE.SphereGeometry(.022,10,8),grip,A.x,A.y,A.z,cabin);
    for(let j=1;j<6;j++){const q=A.clone().lerp(B,j/6),d=new V3(q.x-c[0],q.y-c[1],0).setLength(.05);part(new THREE.SphereGeometry(.009,8,6),steel,q.x+d.x,q.y+d.y,-1.265,cabin)}})}
slab(wall,.05,shellMat,0,0,-1.36);
// closed hull around the pilot
for(const [w,h,d,x,y,z] of [[.1,2.6,2.6,-2,-.2,0],[.1,2.6,2.6,2,-.2,0],[4,.1,2.6,0,1.1,0],[4,.1,2.6,0,-1.5,0],[4,2.6,.1,0,-.2,1.3]])part(box(w,h,d),shellMat,x,y,z,cabin);
for(const k of [-1,1]){for(let i=0;i<4;i++)part(box(.08,2.2,.07),trimMat,k*1.93,-.2,-1+i*.6,cabin);
  slab(rect(.5,1.5,.1),.08,trimMat,k*1.25,-1.02,-.5,.03).rotation.x=-Math.PI/2}
// glareshield and instrument panel
slab(rect(2.5,.07,.03),.2,trimMat,0,-.255,-1.3,.025);
const [dash,d]=canvas(1536,432),dashTex=new THREE.CanvasTexture(dash);dashTex.anisotropy=8;
slab(rect(2.34,.68,.09),.05,shellMat,0,-.62,-1.23).rotation.x=-.22;
part(new THREE.PlaneGeometry(2.2,.62),new THREE.MeshBasicMaterial({map:dashTex}),0,-.615,-1.135,cabin).rotation.x=-.22;
// switch panels: centre pedestal and overhead
const [sw,w]=canvas(512,512);w.fillStyle='#22272e';w.fillRect(0,0,512,512);
for(let j=0;j<5;j++){w.strokeStyle='#59626d';w.lineWidth=2;w.strokeRect(10,8+j*100,492,92);
  for(let i=0;i<8;i++){const x=42+i*61,y=48+j*100;w.fillStyle='#0b0d10';w.beginPath();w.arc(x,y,17,0,7);w.fill();
    const g=w.createLinearGradient(x-6,y-18,x+6,y+8);g.addColorStop(0,'#eef1f5');g.addColorStop(1,'#59606a');w.fillStyle=g;w.fillRect(x-5,y-((i+j)%3?20:0),10,20);
    w.fillStyle=(i*3+j)%7?'#aab2bd':'#ffb454';w.fillRect(x-16,y+27,32,5)}}
const swMat=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(sw),color:0xbbbbbb});
for(const [W,H,y,z,rx] of [[.62,.55,-.99,-.92,-1.15],[1.1,.4,.72,-1.1,.95]]){const g=new THREE.Group();g.position.set(0,y,z);g.rotation.x=rx;cabin.add(g);
  slab(rect(W+.08,H+.08,.05),.04,trimMat,0,0,-.07,.02,g);part(new THREE.PlaneGeometry(W,H),swMat,0,0,.001,g)}
// sidestick and throttle
function handle(x,isStick){const g=new THREE.Group();g.position.set(x,-.9,-.98);cabin.add(g);
  part(new THREE.SphereGeometry(.09,18,12),grip,x,-.9,-.98,cabin).scale.y=.6;
  part(new THREE.CylinderGeometry(.022,.028,.26,14),steel,0,.14,0,g);
  if(isStick){part(new THREE.CylinderGeometry(.048,.038,.19,18),grip,0,.34,0,g);part(new THREE.SphereGeometry(.05,18,12),grip,0,.435,0,g);part(new THREE.SphereGeometry(.018,10,8),new THREE.MeshBasicMaterial({color:0xd9342b}),0,.47,.025,g)}
  else for(const k of [-.055,.055]){part(new THREE.CylinderGeometry(.048,.048,.09,18),grip,k,.3,0,g).rotation.z=Math.PI/2}
  return g}
const lever=handle(-.93,false),stick=handle(.93,true);
const lampIn=new THREE.PointLight(0xbfd4ff,.7,4,1.5);lampIn.position.set(0,.55,-.4);cabin.add(lampIn);
const warm=new THREE.PointLight(0xffa860,.45,2,2);warm.position.set(0,-.35,-.8);cabin.add(warm);
// live instruments
function text(t,x,y,size=22,color='#cfe'){d.fillStyle=color;d.font=`600 ${size}px sans-serif`;d.textAlign='center';d.fillText(t,x,y)}
function mfdBay(x){d.fillStyle='#0b0d10';d.fillRect(x-200,24,400,384);
  for(let i=0;i<6;i++){d.fillStyle='#4a525c';d.fillRect(x-166+i*59,30,34,15);d.fillRect(x-166+i*59,388,34,15)}
  d.fillStyle='#03131a';d.fillRect(x-180,54,360,324)}
function mfd(){
  const up=pos.clone().normalize(),alt=Math.max(0,pos.length()-ground_at(pos)-3),o=orbit();
  const g=d.createLinearGradient(0,0,0,432);g.addColorStop(0,'#3a414a');g.addColorStop(1,'#1b1f25');d.fillStyle=g;d.fillRect(0,0,1536,432);
  [268,768,1268].forEach(mfdBay);
  // attitude
  d.save();d.beginPath();d.rect(88,54,360,324);d.clip();d.translate(268,216);d.rotate(bank);d.translate(0,pitch*230);
  d.fillStyle='#10253f';d.fillRect(-500,-600,1000,600);d.fillStyle='#4b4742';d.fillRect(-500,0,1000,600);
  d.fillStyle='#fff';d.fillRect(-500,-2,1000,4);
  for(let a=-60;a<=60;a+=10)if(a){const y=-a*Math.PI/180*230;d.fillRect(-45,y,90,2);text(a,-68,y+6,16,'#fff')}
  d.restore();
  d.fillStyle='#ffb454';d.fillRect(188,213,55,6);d.fillRect(293,213,55,6);d.fillRect(264,212,8,8);
  for(const [x,label,v] of [[136,'Speed m/s',vel.length()],[400,'Height m',alt]]){d.fillStyle='rgba(0,0,0,.65)';d.fillRect(x-46,190,92,52);text(Math.round(v),x,225,26);text(label,x,262,16)}
  // orbit display
  const k=115/Math.max(R*1.15,o.ec<1&&vel.length()>50?o.ap+R:pos.length());
  const m=d.createRadialGradient(748,196,5,768,216,R*k);m.addColorStop(0,'#aaa');m.addColorStop(1,'#333');d.fillStyle=m;d.beginPath();d.arc(768,216,R*k,0,7);d.fill();
  d.strokeStyle='#1d5560';d.lineWidth=2;for(const r of [95,140]){d.beginPath();d.arc(768,216,r,0,7);d.stroke()}
  d.fillStyle='#ffb454';d.beginPath();d.arc(768,216-pos.length()*k,8,0,7);d.fill();
  text(landed?'Landed':o.pe>10000&&o.ec<1?'In orbit':'Flying',768,88,26);text('Orbit speed '+Math.round(Math.sqrt(MU/pos.length()))+' m/s',768,362,20);
  // engines
  text('Engines '+(engine?'on':'off'),1268,92,26,engine?'#6f8':'#f76');
  [fuel/FUEL,power,thrust,liftOut].forEach((v,i)=>{const x=1142+i*84;
    d.strokeStyle='#6aa';d.strokeRect(x-20,120,40,200);d.fillStyle=v>.85?'#ffb454':'#38c9b8';d.fillRect(x-17,317-194*v,34,194*v);text(['Fuel','Power','Thrust','Lift'][i],x,350,18)});
  // bezel lamps, screws and glass glare
  for(const x of [518,1018])for(let i=0;i<5;i++){d.fillStyle='#0c0e11';d.fillRect(x-30,48+i*68,60,46);d.fillStyle=[engine?'#3e6':'#533',auto?'#fb4':'#543',landed?'#3e6':'#353',warp>1?'#4cf':'#345','#667'][i];d.fillRect(x-20,56+i*68,40,7);text(['Eng','Auto','Gnd','Warp','Aux'][i],x,86+i*68,17)}
  for(const x of [24,1512])for(const y of [22,410]){d.fillStyle='#8b929b';d.beginPath();d.arc(x,y,9,0,7);d.fill();d.fillStyle='#222';d.fillRect(x-7,y-1,14,3)}
  const sheen=d.createLinearGradient(0,0,500,432);sheen.addColorStop(0,'rgba(255,255,255,.09)');sheen.addColorStop(.5,'rgba(255,255,255,0)');d.fillStyle=sheen;d.fillRect(0,0,1536,432);
  dashTex.needsUpdate=true}
