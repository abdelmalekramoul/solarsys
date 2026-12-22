// ---------- light drive: 200 levels, each 1% of light speed ----------
const C=299792458,driveDir=new V3();let level=0,cruise=0;
function showLevel(){$('lvl').value=level;$('lvlText').textContent=level?`Light drive level ${level} of 200: max ${Math.round(level*C/1e5).toLocaleString('en')} km/s (${(level/100).toFixed(2)} × light)`:'Light drive off (level 0). R raises, G lowers, Shift for 10.'}
function setLevel(n){
  n=Math.max(0,Math.min(200,Math.round(n)));
  if(n&&!level){
    if(pos.length()-ground_at(pos)<5000){say('Climb above 5 km before using the light drive.');n=0}
    else{driveDir.copy(orient());start(true);cruise=0;warp=1}
  }else if(!n&&level)coast();
  level=n;showLevel();
}
$('lvl').oninput=e=>setLevel(+e.target.value);$('lvl').onchange=e=>e.target.blur();
function driveStep(dt){
  warp=1;power=1;driveDir.copy(orient());
  cruise+=(level*C/100-cruise)*Math.min(1,dt*1.5);
  let move=cruise*dt,hit='';
  // never pass through the Moon or into the Sun
  for(const [name,center,rad] of [['the Moon',new V3(),R+20000],['Earth',earthPos,RE+4e5]]){
    const rel=pos.clone().sub(center),b=rel.dot(driveDir),c=rel.lengthSq()-rad*rad,q=b*b-c;
    if(b<0&&q>=0){const t=c<=0?0:-b-Math.sqrt(q);if(t<=move){move=t;hit=name}}
  }
  move=Math.min(move,(Math.abs(pos.distanceTo(sunPos())-SUN_R)*.12+3e6)*dt); // slow down around the Sun's surface
  pos.addScaledVector(driveDir,move);vel.copy(driveDir).multiplyScalar(dt?move/dt:0);  if(hit){setLevel(0);start(false);throttle=0;say('Light drive stopped safely in front of '+hit+'.')}
}
function goHome(){
  setLevel(0);pos.copy(spawn).multiplyScalar(R+1e5);head.set(1,0,0).addScaledVector(spawn,-spawn.x).normalize();
  start(false);landed=false;quat.copy(facing(head,spawn));camQ.copy(quat);omega.set(0,0,0);fuel=FUEL;throttle=0;vel.copy(head).multiplyScalar(Math.sqrt(MU/pos.length()));say('Back in a 100 km orbit around the Moon.')
}

function goSun(){
  setLevel(0);const target=lampDir.clone().multiplyScalar(AU),to=target.clone().sub(pos).normalize();
  // start from the sunward side if we are low or the Moon is in the way
  if(pos.length()-ground_at(pos)<6000||(pos.dot(to)<0&&pos.clone().cross(to).length()<R+3e4)){pos.copy(lampDir).multiplyScalar(R+2e4);to.copy(lampDir)}
  setLevel(200);driveDir.copy(to);quat.copy(facing(to,new V3(0,1,0)));camQ.copy(quat);omega.set(0,0,0);yawL=0;pitchL=.22;
  say('Flying to the Sun at 2× light: about 4 minutes. Watch the distance on the Sun marker.')
}
const tagEl=document.createElement('div');tagEl.style.cssText='position:fixed;transform:translate(-50%,14px);color:#ffd27a;text-align:center;text-shadow:0 0 4px #000;pointer-events:none;white-space:nowrap';document.body.appendChild(tagEl);
function sunMarker(){
  cam.updateMatrixWorld();const d=sun.position.length(),v=sun.position.clone().applyMatrix4(cam.matrixWorldInverse),behind=v.z>0;
  v.applyMatrix4(cam.projectionMatrix);let x=behind?-v.x:v.x,y=behind?-v.y:v.y;
  if(behind||Math.abs(x)>.85||Math.abs(y)>.75){const m=Math.max(Math.abs(x)/.85,Math.abs(y)/.75)||1;x/=m;y/=m}
  tagEl.style.left=(x+1)*50+'%';tagEl.style.top=(1-y)*50+'%';
  tagEl.textContent=`▲ Sun ${(d/1e9).toFixed(d<1e10?2:1)} million km, looks ${(Math.asin(Math.min(1,SUN_R/d))*114.6).toFixed(2)}° wide`;
}
