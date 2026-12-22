const map=$('map').getContext('2d');
function hud(){
  const o=orbit(),r=pos.length(),up=pos.clone().divideScalar(r),vr=vel.dot(up),alt=r-ground_at(pos)-3;
  const state=level?'Light drive':landed?'Landed':o.ec>=1?'Escaping the Moon':o.pe>10000?'In orbit':vel.length()>500?'Suborbital':'Flying';
  const row=(a,b)=>`<div>${a}<b>${b}</b></div>`;
  $('tele').innerHTML=`<span id="state">${state}</span>`+row('Height above ground',fmt(Math.max(0,alt)))+row('Speed',fmt(vel.length())+'/s')+row('Climb rate',Math.round(vr)+' m/s')+row('Orbit speed here',fmt(Math.sqrt(MU/r))+'/s')+row('Highest point',landed?'–':o.ap===Infinity?'none':fmt(o.ap))+row('Lowest point',landed||o.pe<0?'–':fmt(o.pe))+row('Throttle',Math.round(throttle*100)+'%')+row('Mass',((DRY+fuel)/1000).toFixed(1)+' t')+row('Fuel',Math.round(fuel/FUEL*100)+'%')+row('Gravity',gNow.toFixed(gNow<.1?4:2)+' m/s²')+row('Stability / hover',(sas?'on':'off')+' / '+(hover?'on':'off'))+row('Engines',engine?(power>.75?'on':'starting'):'off')+row('Autopilot',auto?'on':'off')+row('Time warp','×'+warp)+row('Moon diameter','3,474.8 km')+row('Ship wingspan','52.4 m');
  const er=pos.distanceTo(earthPos);
  if(er<RE+2e6&&!level){const u=pos.clone().sub(earthPos).divideScalar(er),ground=groundElev(toLatLon(u.clone().applyQuaternion(earthBall.quaternion.clone().invert())).lat,toLatLon(u.clone().applyQuaternion(earthBall.quaternion.clone().invert())).lon);
    $('tele').innerHTML=`<span id="state">${landed?'Landed':'Above Earth'}</span>`+row('Height above ground',fmt(Math.max(0,er-RE-ground-3)))+row('Speed',fmt(vel.length())+'/s')+row('Climb rate',Math.round(vel.dot(u))+' m/s')+row('Orbit speed here',fmt(Math.sqrt(MUE/er))+'/s')+row('Throttle',Math.round(throttle*100)+'%')+row('Engines',engine?'on':'off')+row('Hover hold',hover?'on':'off (J)')+row('Time warp','×'+warp)}
  // orbit map, drawn in the plane of the current orbit
  map.clearRect(0,0,340,340);
  const moving=vel.length()>50&&o.ec<1,apo=moving?o.ap+R:r,k=150/Math.max(R*1.1,apo);
  map.save();map.translate(170,170);
  map.fillStyle='#777b80';map.beginPath();map.arc(0,0,R*k,0,7);map.fill();
  let nu=-Math.PI/2;
  if(moving){
    const p=o.e.clone().normalize(),h=new V3().crossVectors(pos,vel).normalize(),q=new V3().crossVectors(h,p);
    nu=Math.atan2(pos.dot(q),pos.dot(p));
    const b=o.a*Math.sqrt(1-o.ec*o.ec);
    map.strokeStyle='#ffb454';map.lineWidth=2;map.beginPath();map.ellipse(-o.a*o.ec*k,0,o.a*k,b*k,0,0,7);map.stroke();
  }
  map.fillStyle='#fff';map.beginPath();map.arc(Math.cos(nu)*r*k,-Math.sin(nu)*r*k,6,0,7);map.fill();
  map.restore();
}

reset();
for(let i=0;i<60;i++){budget=24;terrain(pos)}
say('Press H to start the engines.');
let last=performance.now(),tick=0;
