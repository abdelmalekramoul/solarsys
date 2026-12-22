// ---------- Earth view: explore the planet as in a globe viewer ----------
const PLACES: any[][]=[['Lagos',6.4541,3.3947,2500],['Abuja, Aso Rock',9.0836,7.5331,2500],['Pyramids of Giza',29.9773,31.1325,1200],['Grand Canyon',36.0997,-112.1125,9000],['Mount Everest',27.9881,86.925,14000],['Paris',48.8584,2.2945,1200],['New York',40.7484,-73.9857,2000],['Dubai',25.1124,55.139,5000],['Rio de Janeiro',-22.9519,-43.2105,4000],['Mount Fuji',35.3606,138.7274,15000]];
const gv={on:false,lat:6.4541,lon:3.3947,range:2e7,tr:null,heading:0,tilt:0,realSun:false,saved:null,pts:new Map()};
const gvUI = ExplorePanel(PLACES);
document.body.appendChild(gvUI);
const HIDE=['tele','map','help','drive','touch','msg'];
function gvEnter(){
  if(gv.on)return;
  setLevel(0);scope=false;
  const rel=pos.clone().sub(earthPos),near=rel.length()<RE+3e6,b=toLatLon(rel.applyQuaternion(earthBall.quaternion.clone().invert()));
  gv.saved={pos:pos.clone(),vel:vel.clone(),quat:quat.clone(),camQ:camQ.clone(),landed,engine,throttle,near,epos:earthPos.clone()};
  if(near){gv.lat=b.lat;gv.lon=b.lon;gv.range=Math.max(2000,b.r-RE);gv.tr=null}else{gv.lat=6.45;gv.lon=3.39;gv.range=2.5e7;gv.tr=1.4e7}
  gv.heading=gv.tilt=0;gv.on=true;for(const k in keys)keys[k]=false;
  for(const id of HIDE)$(id).style.display='none';gvUI.style.display='block';
}
function gvExit(){
  if(!gv.on)return;gv.on=false;const s=gv.saved;
  pos.copy(s.pos);if(s.near)pos.add(earthPos).sub(s.epos);
  vel.copy(s.vel);quat.copy(s.quat);camQ.copy(s.camQ);landed=s.landed;engine=s.engine;throttle=s.throttle;omega.set(0,0,0);
  for(const id of HIDE)$(id).style.display='';gvUI.style.display='none';cam.up.set(0,1,0);
}
function gvFly(i){const p=PLACES[i];gv.lat=p[1];gv.lon=p[2];gv.range=Math.min(gv.range,6e4)<p[3]*4?p[3]*6:6e4;gv.tr=p[3];gv.tilt=55;gv.heading=0}
const clampRange=r=>Math.max(150,Math.min(4e7,r));
function gvZoom(f){gv.tr=null;gv.range=clampRange(gv.range*f)}
function gvMove(dx,dy){
  const k=gv.range*2*Math.tan(cam.fov*DEG/2)/innerHeight/RE/DEG,h=gv.heading*DEG,s=Math.min(k,.25);
  const e=-dx*Math.cos(h)+dy*Math.sin(h),n=dx*Math.sin(h)+dy*Math.cos(h);
  gv.lat=Math.max(-85,Math.min(85,gv.lat+n*s));gv.lon=((gv.lon+e*s/Math.max(.15,Math.cos(gv.lat*DEG))+540)%360)-180;gv.tr=null;
}
function gvTurn(dx,dy){gv.heading=(gv.heading+dx*.3+360)%360;gv.tilt=Math.max(0,Math.min(82,gv.tilt-dy*.3))}
(gvUI.querySelector('#gvPlace') as any).onchange=e=>{if(e.target.value!=='')gvFly(+e.target.value);e.target.value='';e.target.blur()};
for(const b of gvUI.querySelectorAll('button') as any){b.style.minWidth='44px';b.onclick=()=>{b.blur();const a=b.dataset.a;
  if(a==='in')gvZoom(.6);if(a==='out')gvZoom(1/.6);if(a==='tilt')gv.tilt=gv.tilt>=75?0:gv.tilt+25;if(a==='turn')gv.heading=(gv.heading+45)%360;if(a==='north')gv.heading=gv.tilt=0;
  if(a==='sun'){gv.realSun=!gv.realSun;b.textContent=gv.realSun?'Always daylight':'Real sunlight'}if(a==='map')EU.topo.value=1-EU.topo.value;if(a==='exit')gvExit()}}
function gvCamera(dt){
  if(gv.tr){const k=1-Math.exp(-dt*1.4);gv.range*=Math.pow(gv.tr/gv.range,k);if(Math.abs(gv.range/gv.tr-1)<.01)gv.tr=null}
  const mv=dt*500;gvMove((held('a','arrowleft')-held('d','arrowright'))*mv,(held('w','arrowup')-held('s','arrowdown'))*mv);
  gvTurn((held('e')-held('q'))*dt*200,0);
  const q=new THREE.Quaternion().setFromRotationMatrix(earthAxes);
  const up=bodyDir(gv.lat,gv.lon),east=new V3(-Math.sin(gv.lon*DEG),0,-Math.cos(gv.lon*DEG)),north=new V3().crossVectors(up,east);
  const h=gv.heading*DEG,t=gv.tilt*DEG,fwd=north.multiplyScalar(Math.cos(h)).addScaledVector(east,Math.sin(h));
  const target=up.clone().multiplyScalar(RE+groundElev(gv.lat,gv.lon));
  const eyeP=target.clone().addScaledVector(up,Math.cos(t)*gv.range).addScaledVector(fwd,-Math.sin(t)*gv.range);
  const g=toLatLon(eyeP),min=RE+groundElev(g.lat,g.lon)+40;if(g.r<min)eyeP.setLength(min);
  const look=target.clone().sub(eyeP).applyQuaternion(q),camUp=fwd.clone().multiplyScalar(Math.cos(t)).addScaledVector(up,Math.sin(t)).applyQuaternion(q);
  pos.copy(eyeP.applyQuaternion(q)).add(earthPos);vel.set(0,0,0);
  cam.position.set(0,0,0);cam.up.copy(camUp);cam.lookAt(look);
  lamp.position.copy(lampDir).multiplyScalar(300);
  const alt=g.r-RE-groundElev(g.lat,g.lon);
  $('gvInfo').textContent=`${Math.abs(gv.lat).toFixed(4)}° ${gv.lat<0?'S':'N'}, ${Math.abs(gv.lon).toFixed(4)}° ${gv.lon<0?'W':'E'} · eye ${fmt(Math.max(40,alt))} above ground`;
  return up.applyQuaternion(q);
}
