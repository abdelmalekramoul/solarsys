// ---------- smart light drive: one setting 1000 levels up to light speed ----------
// The level (+ / -) is the speed limit, the accelerator picks the speed inside it, and Shift
// boosts 50% past it for as long as you hold it. The flight computer brakes near worlds, so time to arrive
// stays readable at any distance, and can also fly the ship to a chosen target.
const C=299792458,DRIVE_MIN=1e5,DRIVE_MAX=C,DRIVE_FLOOR=1,TAU_IN=2.3,TAU_OUT=.5;
// SAFE is the top speed close to any world (5% of light). ARRIVE is fly-to assist's final approach speed.
const SAFE=.05*C,ARRIVE=.001*C;
// 1000 levels: 1-500 climb evenly to 0.01% of light, 501-1000 climb evenly on to light speed
const driveDir=new V3();let level=0,cruise=0,nav=-1,assist=false,limitBy='',fovKick=0;
const BOOST=1.5,boosting=()=>!!(keys as any).shift;
const LEVELS=1000,MID=.0001*C;let holdTime=0,holdSteps=0;
const speedFor=n=>n<=500?MID*n/500:MID+(C-MID)*(n-500)/500;
// tap + or - for one level; keep holding to sweep, faster the longer you hold
function holdLevels(dt){
  const h=held('+')-held('-');
  if(!h){holdTime=holdSteps=0;return}
  holdTime+=dt;if(holdTime<.35)return;
  holdSteps+=h*dt*Math.min(300,10+80*(holdTime-.35)**2);
  const n=Math.trunc(holdSteps);if(n){holdSteps-=n;setLevel(Math.max(1,level+n))}
}
// stop = radius of the safety sphere, park = where fly-to assist ends
const bodies=()=>[
  {name:'the Moon',label:'Moon',c:new V3(),body:R,stop:R+5e4,park:R+1e5},
  {name:'Earth',label:'Earth',c:earthPos.clone(),body:RE,stop:RE+4e5,park:RE+4e5},
  {name:'the Sun',label:'Sun',c:sunPos(),body:SUN_R,stop:0,park:SUN_R*3}];
const fmtSpeed=v=>Math.round(v*3.6).toLocaleString('en')+' km/h ('+(v/C*100).toFixed(v<.001*C?4:2)+'% light)';
const fmtDist=d=>d>=1e9?(d/1e9).toFixed(1)+' million km':Math.round(d/1000).toLocaleString('en')+' km';
function setLevel(n){
  n=n>0?Math.max(1,Math.min(LEVELS,Math.round(n))):0;
  if(n&&!level){
    if(pos.length()-ground_at(pos)<5000){say('Climb above 5 km before using the light drive.');n=0}
    else{driveDir.copy(orient());start(true);cruise=Math.max(DRIVE_FLOOR,vel.length());warp=1}
  }else if(!n&&level){coast();throttle=0;cruise=0;assist=false;limitBy=''}
  level=n;$('lvl').value=level;showDrive();
}
$('lvl').oninput=e=>setLevel(+e.target.value);$('lvl').onchange=e=>e.target.blur();
function nextTarget(){nav=nav>=2?-1:nav+1;if(nav<0)assist=false;say(nav<0?'Target cleared.':'Target: '+bodies()[nav].label+'. Press P to fly there.');showDrive()}
function flyTo(){
  if(assist){assist=false;say('Fly-to assist off. You have control.');return}
  if(nav<0)nav=pos.length()<1e8?1:0;
  const t=bodies()[nav];
  if(pos.distanceTo(t.c)<t.park*1.02){say('You are already at '+t.name+'.');return}
  if(!level)setLevel(LEVELS);
  if(level){throttle=1;assist=true;say('Flying to '+t.name+'. Steer at any time to take over.')}
}
$('navNext').onclick=e=>{e.target.blur();nextTarget()};$('navGo').onclick=e=>{e.target.blur();flyTo()};
// where assist points the nose: straight at the target, or around a world that is in the way
function courseTo(t){
  const dir=t.c.clone().sub(pos),far=dir.length();dir.normalize();
  for(const b of bodies()){
    if(b.label===t.label)continue;
    const to=b.c.clone().sub(pos),d=to.length(),safe=(b.stop||b.body*1.5)*1.05;to.divideScalar(d);
    const half=d>safe?Math.asin(safe/d):1.75,angle=Math.acos(Math.max(-1,Math.min(1,dir.dot(to))));
    if(d<far&&angle<half){
      const side=dir.clone().addScaledVector(to,-dir.dot(to));
      if(side.lengthSq()<1e-8)side.crossVectors(to,new V3(0,1,0));
      return to.multiplyScalar(Math.cos(half)).addScaledVector(side.normalize(),Math.sin(half));
    }
  }
  return dir;
}
function driveStep(dt){
  warp=1;power=1;
  const t=nav>=0?bodies()[nav]:null;let course=null,onTarget=false;
  if(assist&&['arrowup','arrowdown','arrowleft','arrowright','a','d'].some(k=>keys[k])){assist=false;say('You have control.')}
  if(assist){const up=new V3(0,1,0).applyQuaternion(quat);course=courseTo(t);quat.slerp(facing(course,up),1-Math.exp(-dt*3));omega.set(0,0,0)}
  holdLevels(dt);
  driveDir.copy(orient());
  // close to a world the limit is SAFE; further out it rises with distance
  const boost=boosting(),wanted=speedFor(level)*(boost?BOOST:throttle);
  let limit=Infinity,gap=Infinity;limitBy='';
  if(course&&driveDir.dot(course)<.995)limit=DRIVE_MIN; // turn first, then go
  for(const b of bodies()){
    const rel=pos.clone().sub(b.c),d=rel.length(),target=assist&&t&&b.label===t.label,stop=target?b.park:b.stop;
    let cap;
    if(!stop)cap=Math.max(SAFE,Math.abs(d-SUN_R)*.12); // the Sun can be entered by hand
    else{
      const closing=Math.max(0,-driveDir.dot(rel)/d),brake=Math.max(0,d-stop)/(TAU_OUT+(TAU_IN-TAU_OUT)*closing);
      cap=target?brake+ARRIVE:Math.max(SAFE,brake);
      if(target){const along=rel.dot(driveDir),q=along*along-(d*d-stop*stop);if(along<0&&q>=0)gap=Math.max(0,-along-Math.sqrt(q))}
    }
    if(cap<limit){limit=cap;limitBy=b.label}
  }
  if(boost)limit*=BOOST; // boost also pushes past the safe limit near worlds (you still cannot hit them)
  // speed up and slow down by ratios, so it feels equally smooth at every level
  cruise=Math.max(DRIVE_FLOOR,cruise);
  const aim=Math.max(DRIVE_FLOOR,wanted);
  cruise*=Math.pow(aim/cruise,1-Math.exp(-dt*(aim>cruise?1.3:3)));
  const v=!wanted&&cruise<10?0:Math.min(cruise,limit),arrived=gap<=v*dt+1000,move=arrived?gap:v*dt,from=pos.clone();
  if(limit<cruise)cruise=limit; // spool up again gently after passing a world
  pos.addScaledVector(driveDir,move);
  // never fly through a world: skim around its safety sphere instead, with the drive still on
  for(const b of bodies()){
    if(!b.stop||(assist&&t&&b.label===t.label))continue;
    const p=from.clone().sub(b.c),d=p.length(),r=Math.max(Math.min(d,b.stop),b.body+1e4),along=p.dot(driveDir),q=along*along-(d*d-r*r);
    if(along>=0||q<0)continue;
    const s=Math.max(0,-along-Math.sqrt(q));if(s>move)continue;
    p.addScaledVector(driveDir,s);const n=p.clone().normalize();
    p.addScaledVector(driveDir.clone().addScaledVector(n,-driveDir.dot(n)),move-s).setLength(r);
    pos.copy(b.c).add(p);limitBy=b.label;
  }
  vel.copy(pos).sub(from).divideScalar(dt||1);
  if(arrived){const name=t.name;setLevel(0);start(false);throttle=0;say('Arrived at '+name+'. Light drive off.')}
}
// seconds left: cruise first, then the braking curve
function eta(dist,set){const edge=set*TAU_IN;return Math.max(0,dist-edge)/set+TAU_IN*Math.log1p(Math.min(dist,edge)/(ARRIVE*TAU_IN))}
let driveText='';
function showDrive(){
  const t=nav>=0?bodies()[nav]:null,lines=[];
  if(level){
    lines.push(`Light drive level ${level} of ${LEVELS}: ${fmtSpeed(vel.length())}${boosting()?' · BOOST':''}`);
    lines.push(`limit ${fmtSpeed(speedFor(level))} · throttle ${Math.round(throttle*100)}%${limitBy?` · safe limit near ${limitBy}`:''}`);
  }else lines.push('Light drive off. + raises the level, - lowers it.');
  if(t){const left=Math.max(0,pos.distanceTo(t.c)-t.park);
    lines.push(`${assist?'Flying to':'Target'} ${t.label}: ${fmtDist(left)}${assist?` · ${Math.ceil(eta(left,speedFor(level)))} s`:''}`)}
  const text=lines.join('\n');if(text!==driveText)$('lvlText').textContent=driveText=text;
}
// speed you can feel: star streaks and a wider view
const streakGeo=new THREE.BufferGeometry(),streakPts=new Float32Array(160*6);
const seeds=Array.from({length:160},()=>({a:Math.random()*Math.PI*2,r:8+Math.random()*60,z:Math.random()*400}));
streakGeo.setAttribute('position',new THREE.BufferAttribute(streakPts,3));
const streaks=new THREE.LineSegments(streakGeo,new THREE.LineBasicMaterial({color:0xaecbff,transparent:true,depthWrite:false}));
streaks.frustumCulled=false;scene.add(streaks);
const navTag=document.createElement('div');navTag.style.cssText='position:fixed;transform:translate(-50%,-50%);color:#7fe0ff;text-align:center;text-shadow:0 0 4px #000;pointer-events:none;white-space:nowrap';document.body.appendChild(navTag);
function driveFx(dt){
  const rush=level?Math.max(0,Math.log(Math.max(1,vel.length()/DRIVE_MIN))/Math.log(DRIVE_MAX/DRIVE_MIN)):0;
  fovKick+=(rush*18-fovKick)*Math.min(1,dt*4);
  streaks.visible=rush>.02&&!gv.on&&!scope;
  if(streaks.visible){
    streaks.material.opacity=Math.min(.8,rush);streaks.position.copy(cam.position);streaks.quaternion.copy(quat);
    seeds.forEach((s,i)=>{s.z=(s.z+dt*(60+rush*700))%400;
      const x=Math.cos(s.a)*s.r,y=Math.sin(s.a)*s.r,z=s.z-320;streakPts.set([x,y,z,x,y,z-rush*rush*60],i*6)});
    streakGeo.attributes.position.needsUpdate=true;
  }
  navTag.style.display=nav>=0&&!gv.on?'block':'none';
  if(nav>=0){const t=bodies()[nav];cam.updateMatrixWorld();
    const v=t.c.clone().sub(pos).applyMatrix4(cam.matrixWorldInverse),behind=v.z>0;v.applyMatrix4(cam.projectionMatrix);
    let x=behind?-v.x:v.x,y=behind?-v.y:v.y;
    if(behind||Math.abs(x)>.85||Math.abs(y)>.75){const m=Math.max(Math.abs(x)/.85,Math.abs(y)/.75)||1;x/=m;y/=m}
    navTag.style.left=(x+1)*50+'%';navTag.style.top=(1-y)*50+'%';navTag.textContent='◎ '+t.label}
}
function goHome(){
  setLevel(0);pos.copy(spawn).multiplyScalar(R+1e5);head.set(1,0,0).addScaledVector(spawn,-spawn.x).normalize();
  start(false);landed=false;quat.copy(facing(head,spawn));camQ.copy(quat);omega.set(0,0,0);fuel=FUEL;throttle=0;vel.copy(head).multiplyScalar(Math.sqrt(MU/pos.length()));say('Back in a 100 km orbit around the Moon.')
}
function goSun(){
  setLevel(0);const target=lampDir.clone().multiplyScalar(AU),to=target.clone().sub(pos).normalize();
  // start from the sunward side if we are low or the Moon is in the way
  if(pos.length()-ground_at(pos)<6000||(pos.dot(to)<0&&pos.clone().cross(to).length()<R+3e4)){pos.copy(lampDir).multiplyScalar(R+2e4);to.copy(lampDir)}
  nav=-1;setLevel(LEVELS);throttle=1;driveDir.copy(to);quat.copy(facing(to,new V3(0,1,0)));camQ.copy(quat);omega.set(0,0,0);yawL=0;pitchL=.22;
  say('Diving to the Sun at up to light speed: about 9 minutes. Watch the distance on the Sun marker.')
}
const tagEl=document.createElement('div');tagEl.style.cssText='position:fixed;transform:translate(-50%,14px);color:#ffd27a;text-align:center;text-shadow:0 0 4px #000;pointer-events:none;white-space:nowrap';document.body.appendChild(tagEl);
function sunMarker(){
  cam.updateMatrixWorld();const d=sun.position.length(),v=sun.position.clone().applyMatrix4(cam.matrixWorldInverse),behind=v.z>0;
  v.applyMatrix4(cam.projectionMatrix);let x=behind?-v.x:v.x,y=behind?-v.y:v.y;
  if(behind||Math.abs(x)>.85||Math.abs(y)>.75){const m=Math.max(Math.abs(x)/.85,Math.abs(y)/.75)||1;x/=m;y/=m}
  tagEl.style.left=(x+1)*50+'%';tagEl.style.top=(1-y)*50+'%';
  tagEl.textContent=`▲ Sun ${(d/1e9).toFixed(d<1e10?2:1)} million km, looks ${(Math.asin(Math.min(1,SUN_R/d))*114.6).toFixed(2)}° wide`;
}
