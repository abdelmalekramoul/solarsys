// ---------- physics: real gravity, mass, thrust and momentum ----------
const GMS=1.32712e20,DRY=72000,FUEL=100000,MAIN=4.8e6,LIFT=7e5,ISP=450;
let fuel=FUEL,throttle=0,thrust=0,liftOut=0,sas=true,hover=false,gNow=1.62;
const omega=new V3(),camQ=new THREE.Quaternion();
const sunPos=()=>lampDir.clone().multiplyScalar(AU);
// Moon-centred frame: the Moon also falls towards the Sun, so subtract its pull
function gravity(p){const r=p.length(),a=p.clone().multiplyScalar(-MU/(r*r*r)),q=sunPos().sub(p),d=q.length();
  return a.addScaledVector(q,GMS/Math.max(d,SUN_R)**3).addScaledVector(lampDir,-GMS/(AU*AU)).add(earthPull(p))}
function earthPull(p){if(!earthPos.lengthSq())return new V3();const q=earthPos.clone().sub(p),d=q.length();return q.multiplyScalar(MUE/Math.max(d,RE)**3).addScaledVector(earthPos,-MUE/earthPos.length()**3)}
const facing=(dir,up)=>new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(new V3(),dir,up));
function orient(){
  const up=localUp(),nose=new V3(0,0,-1).applyQuaternion(quat),right=new V3(1,0,0).applyQuaternion(quat),top=new V3(0,1,0).applyQuaternion(quat);
  const flat=nose.clone().addScaledVector(up,-nose.dot(up));if(flat.length()>.05)head.copy(flat.normalize());
  pitch=Math.asin(Math.max(-1,Math.min(1,nose.dot(up))));bank=Math.atan2(right.dot(up),top.dot(up));
  return nose;
}
function coast(){ // leaving the light drive: settle into orbit around the nearest body
  const nose=orient();let c=new V3(),gm=MU;
  if(sunPos().distanceTo(pos)<2e10){c=sunPos();gm=GMS}else if(earthPos.lengthSq()&&pos.distanceTo(earthPos)<5e7){c=earthPos.clone();gm=MUE}else if(pos.length()>6.6e7){vel.set(0,0,0);return}
  const r=pos.clone().sub(c),d=r.length();r.divideScalar(d);
  const t=nose.clone().addScaledVector(r,-nose.dot(r));if(t.length()<.05)t.crossVectors(r,new V3(0,1,0));
  vel.copy(t.normalize()).multiplyScalar(Math.sqrt(gm/d));
}
// real rotation periods, the eye view and the inside of the Sun
const W_MOON=2*Math.PI/(27.3217*86400);let skyTime=0,eye=false;
function spinSky(sim){skyTime+=sim;const before=sunPos();sunAt();
  if(pos.distanceTo(before)<2e10)pos.add(sunPos().sub(before))}
const core=document.createElement('div');core.style.cssText='position:fixed;inset:0;pointer-events:none;display:none;background:radial-gradient(circle,rgba(255,200,80,.25),rgba(255,90,0,.92));color:#fff;text-align:center;padding-top:30vh;font-size:20px;text-shadow:0 0 6px #000';document.body.insertBefore(core,$('tele'));
function inside(){const r=pos.distanceTo(sunPos())/SUN_R;core.style.display=r<1?'block':'none';if(r<1)core.textContent=`Inside the Sun, ${(r*100).toFixed(0)}% of the way out from the centre: ${r<.25?'core, up to 15.7 million K':r<.71?'radiative zone, millions of K':'convective zone, up to 2 million K'}`}
