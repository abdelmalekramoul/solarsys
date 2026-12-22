// ---------- starlight: glare, light travel time, rocks and dust ----------
function glareTexture(){const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');g.translate(256,256);g.globalCompositeOperation='lighter';
  const aura=g.createRadialGradient(0,0,0,0,0,256);[[0,'rgba(255,255,255,1)'],[.05,'rgba(255,250,230,.95)'],[.12,'rgba(255,210,130,.35)'],[.4,'rgba(255,140,60,.07)'],[1,'rgba(0,0,0,0)']].forEach((s: any)=>aura.addColorStop(s[0],s[1]));g.fillStyle=aura;g.fillRect(-256,-256,512,512);
  function spike(a,len,w,alpha){g.save();g.rotate(a);const l=g.createLinearGradient(0,0,len,0);l.addColorStop(0,`rgba(255,245,220,${alpha})`);l.addColorStop(1,'rgba(255,180,90,0)');g.fillStyle=l;g.beginPath();g.moveTo(0,-w);g.lineTo(len,0);g.lineTo(0,w);g.fill();g.restore()}
  for(let i=0;i<4;i++){spike(i*Math.PI/2+.12,254,3.5,.9);spike(i*Math.PI/2+.905,150,2,.5)}
  for(let i=0;i<90;i++)spike(Math.random()*7,40+Math.random()*110,1,.22);
  return new THREE.CanvasTexture(c)}
const glareTex=glareTexture(),glare=new THREE.Sprite(new THREE.SpriteMaterial({map:glareTex,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));scene.add(glare);
const near=[];for(let i=0;i<70;i++){const v=new V3(Math.random()-.5,Math.random()-.5,Math.random()-.5).setLength(2.4e11);near.push(v.x,v.y,v.z)}
const bg=new THREE.BufferGeometry();bg.setAttribute('position',new THREE.Float32BufferAttribute(near,3));
scene.add(new THREE.Points(bg,new THREE.PointsMaterial({map:glareTex,size:14,sizeAttenuation:false,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.55})));
const BOX=4000,rand=()=>(Math.random()-.5)*BOX;
const shapes=Array.from({length:6},()=>{const g=new THREE.IcosahedronGeometry(1,2),p=g.attributes.position,k=[Math.random()*9,Math.random()*9,Math.random()*9],s=[.6+Math.random(),.5+Math.random()*.6,.6+Math.random()*.8];
  for(let i=0;i<p.count;i++){const v=new V3().fromBufferAttribute(p,i),r=1+.35*Math.sin(v.x*2.3+k[0])*Math.sin(v.y*2.9+k[1])+.25*Math.sin(v.z*4.7+k[2]+v.x*3)+.1*Math.sin(v.y*11+v.z*9);p.setXYZ(i,v.x*r*s[0],v.y*r*s[1],v.z*r*s[2])}g.computeVertexNormals();return g});
const rockMat=new THREE.MeshStandardMaterial({color:0x6d675f,roughness:1,flatShading:true});
const rocks=Array.from({length:0},(_,i)=>{const m=new THREE.Mesh(shapes[i%6],rockMat);m.position.set(rand(),rand(),rand());m.scale.setScalar(.8+Math.pow(Math.random(),4)*35);m.turn=(Math.random()-.5)*.5;scene.add(m);return m});
const motes=new Float32Array(6000).map(rand),dg=new THREE.BufferGeometry();dg.setAttribute('position',new THREE.BufferAttribute(motes,3));
const dust=new THREE.Points(dg,new THREE.PointsMaterial({size:1,sizeAttenuation:false,color:0x8a8074,transparent:true,opacity:.6,depthWrite:false}));dust.frustumCulled=false;scene.add(dust);
const LIGHT=299792458,wrap=v=>v-BOX*Math.round(v/BOX);let pending=null,beat=0;
const mins=s=>s<60?s.toFixed(1)+' s':Math.floor(s/60)+' min '+Math.floor(s%60)+' s';
function flareTest(){const t=sun.position.length()/LIGHT;pending=skyTime+t;say(`A flare just erupted on the Sun. Its light reaches you in ${mins(t)}.`)}
function spaceFrame(dt){
  beat+=dt;const d=sun.position.length(),toSun=sun.position.clone().divideScalar(d),power=Math.pow(AU/d,2);
  if(pending!==null&&skyTime>=pending){pending=null;flareT=11;U.spot.value.copy(aroundLimb()).addScaledVector(lampDir,-.45).normalize();say('The light of the flare has arrived.')}
  // sunlight: comes from the Sun and weakens with the square of distance (exposure is limited)
  lamp.position.copy(toSun).multiplyScalar(300);lamp.intensity=1.6*Math.min(3,power);
  // the star's aura and spikes, hidden when the Moon is in front
  const b=pos.dot(toSun),hidden=b<0&&pos.lengthSq()-b*b<R*R,apparent=2*Math.asin(Math.min(1,SUN_R/d))*57.3;
  const fade=Math.max(0,Math.min(1,(12-apparent)/10)),pulse=1+.07*Math.sin(beat*2.1)+.04*Math.sin(beat*5.3)+U.flare.value*.15;
  glare.visible=!scope&&!hidden&&fade>0;glare.position.copy(cam.position).addScaledVector(toSun,1e5);
  glare.scale.setScalar(2e5*Math.tan(cam.fov/114.59)*(eye?.45:.55)*pulse);glare.material.opacity=fade*(.9+.1*Math.sin(beat*3.7));
  // rocks and dust drift past the ship once it is well above the Moon
  dust.visible=false;rockFrame(dt);
  tagEl.textContent+=` · seen as it was ${mins(d/LIGHT)} ago · ${Math.round(1361*power).toLocaleString('en')} W/m² · surface 5,772 K`;
  tagEl.style.whiteSpace='normal';tagEl.style.width='min(320px,70vw)';
}
