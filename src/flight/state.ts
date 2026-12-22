// ---------- flight ----------
const pos=new V3(),vel=new V3(),head=new V3(),quat=new THREE.Quaternion(),keys={},lampDir=new V3();
let engine=false,power=0,speed=0,pitch=0,bank=0,auto=false,warp=1,landed=true,view=0,yawL=0,pitchL=.22,dist=85,msgT=0;
function say(t){$('msg').textContent=t;msgT=6}
const ground_at=p=>{const n=p.clone().normalize();return R+height(n.x,n.y,n.z,0)};
const nearEarth=(p=pos)=>earthPos.lengthSq()>0&&p.distanceTo(earthPos)<RE+2e5;
const localUp=(p=pos)=>nearEarth(p)?p.clone().sub(earthPos).normalize():p.clone().normalize();
function earthFloor(p){const g=toLatLon(p.clone().sub(earthPos).applyQuaternion(earthBall.quaternion.clone().invert()));return RE+groundElev(g.lat,g.lon)}
const altNow=()=>nearEarth()?pos.distanceTo(earthPos)-earthFloor(pos):pos.length()-ground_at(pos);
function slopeUp(){ // the tilt of the hillside under the ship
  const u=localUp(),a=new V3(0,1,0).cross(u).normalize(),b=u.clone().cross(a),at=(v,d)=>earthFloor(pos.clone().addScaledVector(v,d));
  return u.addScaledVector(a,(at(a,-10)-at(a,10))/20).addScaledVector(b,(at(b,-10)-at(b,10))/20).normalize();
}
const spawn=new V3(.3,.5,.81).normalize();
// points on the ship that can never pass through the ground
const HULL=[[0,-3,-7],[-6,-3,1],[6,-3,1],[0,0,-10.5],[0,0,10.5],[-26.2,0,6.8],[26.2,0,6.8],[-24,0,11.8],[24,0,11.8],[0,-1.8,-3],[-8,-.6,10],[8,-.6,10]].map(a=>new V3(...a));
function collide(){
  const earthly=nearEarth();if(earthly&&altNow()>100)return false;
  let d=0;for(const h of HULL){const w=h.clone().applyQuaternion(quat).add(pos);d=Math.max(d,earthly?earthFloor(w)+.02-w.distanceTo(earthPos):ground_at(w)+.05-w.length())}
  if(d>0)pos.addScaledVector(localUp(),d);
  return d>0;
}
