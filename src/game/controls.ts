// instant travel
function jumpSun(){
  setLevel(0);start(false);throttle=0;
  const to=lampDir.clone().normalize();pos.copy(sunPos()).addScaledVector(to,-SUN_R*3);
  const side=new V3().crossVectors(to,new V3(0,1,0)).normalize();vel.copy(side).multiplyScalar(Math.sqrt(GMS/(SUN_R*3)));
  quat.copy(facing(to,new V3(0,1,0)));camQ.copy(quat);omega.set(0,0,0);landed=false;warp=1;yawL=0;pitchL=.22;
  say('You are orbiting the Sun. Press T for the telescope, then F to change filters.');
}
for(const [id,go] of <[string, () => void][]>[['flareBtn',flareTest],['toSun',jumpSun],['toEarth',jumpEarth],['toView',gvEnter],['toRock',jumpRock],['topoBtn',()=>press('m')],['toDive',goSun],['toEye',()=>press('l')],['toOrbit',goHome],['toGround',reset]])$(id).onclick=e=>{e.target.blur();go()};
function reset(){
  pos.copy(spawn).multiplyScalar(ground_at(spawn)+3);vel.set(0,0,0);
  head.set(1,0,0).addScaledVector(spawn,-spawn.x).normalize();
  level=cruise=0;nav=-1;assist=false;limitBy='';$('lvl').value=0;showDrive();engine=auto=hover=false;power=speed=thrust=liftOut=throttle=0;fuel=FUEL;omega.set(0,0,0);quat.copy(facing(head,spawn));camQ.copy(quat);warp=1;landed=true;orient();collide();
  lampDir.copy(spawn).multiplyScalar(.6).addScaledVector(new V3().crossVectors(head,spawn),.7).addScaledVector(head,-.3).normalize();
}
function start(on){engine=on;if(on){speed=Math.max(0,vel.dot(orient()));landed=false}else auto=false}
function press(k){
  if(gv.on){if(k==='escape'||k==='u')gvExit();else if(k==='m')EU.topo.value=1-EU.topo.value;return}
  if(k==='u'){gvEnter();return}
  if(k==='+'||k==='-')setLevel(level+(k==='+'?1:-1)); // the only keys that change the level
  if(k==='y')nextTarget();
  if(k==='p')flyTo();
  if(k==='b')goHome();
  if(k==='n')goSun();
  if(level&&(k==='o'||k==='h'||k==='x'))setLevel(0);
  if(k==='x')throttle=0;
  if(k==='k'){sas=!sas;say('Stability assist '+(sas?'on':'off: the ship keeps spinning until you counter it'))}
  if(k==='j'){hover=!hover;say('Hover hold '+(hover?'on':'off'))}
  if(k==='h'){start(!engine);say(engine?'Engines starting. Hold Space to lift off, then Z to raise the throttle.':'Engines off. You are coasting.')}
  if(k==='o'){auto=!auto;if(auto&&!engine)start(true);say(auto?'Autopilot flying to a 100 km orbit. Press 4 to speed up time.':'Autopilot off')}
  if(k==='v'){view=(view+1)%3;yawL=0;pitchL=.22;say(['Third person','First person: inside the cockpit','First person: outside, on the hull'][view])}
  if(k==='i')$('help').hidden=!$('help').hidden;
  if(k==='t'){scope=!scope;zoom=1;say(scope?'Solar telescope. F changes the filter, scroll zooms, T returns.':'Back to flight')}
  if(k==='f'&&scope){filter=(filter+1)%3;say(['White light: surface and sunspots','Hydrogen-alpha: prominences and flares','Extreme ultraviolet: corona, eruptions and solar wind'][filter])}
  if(k==='backspace')reset();
  if(k==='m'){EU.topo.value=1-EU.topo.value;say(EU.topo.value?'Earth elevation map':'Earth satellite view')}
  if(k==='l'){eye=!eye;scope=false;say(eye?'Eye view: the Sun at its true 0.53°, as large as your eye would see it from a normal screen distance.':'Normal view')}
  if('123456'.includes(k))warp=[1,5,20,50,3600,86400][k-1];
}
// key positions, not letters, so AZERTY and QWERTY both work
const keyName=e=>e.key==='+'||e.key==='='?'+':e.key==='-'||e.key==='_'?'-':/^(Key|Digit|Numpad)./.test(e.code)?e.code.replace(/^(Key|Digit|Numpad)/,'').toLowerCase():e.key.toLowerCase();
addEventListener('keydown',e=>{const k=keyName(e);if(k===' '||k==='backspace'||k.startsWith('arrow'))e.preventDefault();keys[k]=true;if(!e.repeat)press(k)});
addEventListener('keyup',e=>keys[keyName(e)]=false);
addEventListener('blur',()=>{for(const k in keys)keys[k]=false});
for(const [label,k] of [['Engine','h'],['Throttle +','w'],['Throttle −','s'],['Cut','x'],['Roll left','e'],['Roll right','q'],['Hover','j'],['Level +','+'],['Level −','-'],['Boost','shift'],['Turn left','a'],['Nose up','arrowup'],['Nose down','arrowdown'],['Turn right','d'],['Climb',' '],['Descend','c'],['Orbit','o'],['Warp','warp'],['View','v'],['Telescope','t'],['Filter','f'],['Fly to Sun','n']]){
  const b=document.createElement('button');b.textContent=label;$('touch').appendChild(b);
  b.onpointerdown=e=>{b.releasePointerCapture(e.pointerId);if(k==='warp')press(String(([1,5,20,50].indexOf(warp)+1)%4+1));else{keys[k]=true;press(k)}};
  b.onpointerup=b.onpointerleave=b.onpointercancel=()=>keys[k]=false;
}
let drag=null;const cv=$('view');
cv.onpointerdown=e=>{drag=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId)};
cv.onpointerup=cv.onpointercancel=()=>drag=null;
cv.ondblclick=()=>{yawL=0;pitchL=.22};
cv.onpointermove=e=>{if(!drag)return;yawL-=(e.clientX-drag[0])*.005;pitchL=Math.max(-.3,Math.min(1.4,pitchL+(e.clientY-drag[1])*.005));drag=[e.clientX,e.clientY]};
{const flightDown=cv.onpointerdown,flightMove=cv.onpointermove,flightDbl=cv.ondblclick;
  cv.ondblclick=e=>{if(gv.on)gvZoom(.4);else if(flightDbl)flightDbl(e)};
  cv.onpointerdown=e=>{if(!gv.on){if(flightDown)flightDown(e);return}cv.setPointerCapture(e.pointerId);gv.pts.set(e.pointerId,[e.clientX,e.clientY])};
  cv.onpointermove=e=>{if(!gv.on){if(flightMove)flightMove(e);return}const p=gv.pts.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];
    if(gv.pts.size===2){const o=[...gv.pts].find(([id])=>id!==e.pointerId)[1],before=Math.hypot(p[0]-o[0],p[1]-o[1]),after=Math.hypot(e.clientX-o[0],e.clientY-o[1]);if(before>10&&after>10)gvZoom(before/after)}
    else if(e.shiftKey||e.buttons&2)gvTurn(dx,dy);else gvMove(dx,dy);
    p[0]=e.clientX;p[1]=e.clientY};
  for(const t of ['pointerup','pointercancel','lostpointercapture'])cv.addEventListener(t,e=>gv.pts.delete(e.pointerId));
  cv.addEventListener('contextmenu',e=>e.preventDefault());}
cv.addEventListener('wheel',e=>{const z=Math.exp(e.deltaY*.001);if(gv.on){gvZoom(z);return}if(scope)zoom=Math.max(.2,Math.min(6,zoom*z));else dist=Math.max(45,Math.min(2000,dist*z))},{passive:true});
const held=(...a)=>a.some(k=>keys[k])?1:0;
function steer(dt){
  // reaction control: torque changes spin, heavier ship turns more slowly
  const k=172000/(DRY+fuel),cmd=[held('arrowup')-held('arrowdown'),held('a','arrowleft')-held('d','arrowright'),held('e')-held('q')];
  ['x','y','z'].forEach((ax,i)=>{const acc=[.45,.3,.9][i]*k;
    if(cmd[i])omega[ax]=Math.max(-1.2,Math.min(1.2,omega[ax]+cmd[i]*acc*dt));
    else if(sas)omega[ax]-=Math.sign(omega[ax])*Math.min(Math.abs(omega[ax]),acc*1.3*dt)});
  const w=omega.length();if(w>1e-5)quat.multiply(new THREE.Quaternion().setFromAxisAngle(omega.clone().divideScalar(w),w*dt)).normalize();
  throttle=Math.max(0,Math.min(1,throttle+(held('w')-held('s'))*dt*.5));
  power+=Math.max(-dt,Math.min(dt*.8,(engine?1:0)-power));
  if(level)driveStep(dt);
}
function step(dt){
  if(level)return;
  const r=pos.length(),earthly=nearEarth(),up=localUp(),alt=altNow(),g=gravity(pos),mass=DRY+fuel;
  const L=earthly?Math.max(LIFT,mass*g.length()*2):LIFT; // air cushion: enough lift to hover on Earth
  if(earthly&&auto){auto=false;say('The orbit autopilot works only around the Moon.')}
  let nose=orient();const top=new V3(0,1,0).applyQuaternion(quat),on=engine&&power>.75&&fuel>0;
  gNow=g.length();
  const a=g.clone();let used=0;
  thrust+=((on?throttle:0)-thrust)*Math.min(1,dt*3);liftOut=0;
  if(auto&&on){
    const vr=vel.dot(up),vh=vel.clone().addScaledVector(up,-vr),low=alt<3000&&r<R+2e4;
    const want=head.clone().multiplyScalar(low?0:Math.sqrt(MU/r)).addScaledVector(up,low?250:Math.max(-250,Math.min(400,(R+1e5-r)*.02)));
    const net=want.sub(vel).multiplyScalar(.25).clampLength(0,25).addScaledVector(up,-vh.lengthSq()/r);
    const burnAcc=net.clone().sub(g);used=burnAcc.length()*mass;thrust=Math.min(1,used/MAIN);
    a.copy(net);quat.slerp(facing(head,up),1-Math.exp(-dt*.8));omega.set(0,0,0);
    const o=orbit();if(o.pe>95000&&o.ap<106000){auto=false;throttle=thrust=0;warp=1;say('In orbit. Throttle closed: gravity now holds you in orbit.')}
  }else if(on){
    const push=(keys as any).shift?BOOST*MAIN:thrust*MAIN; // boost: 50% more than full thrust
    nose=orient();a.addScaledVector(nose,push/mass);used=push;
    let li=held(' ')-held('c');
    if(hover&&!landed){
      if(earthly){const want=li*Math.max(2,Math.min(120,(alt-3)*.35));li=Math.max(-1,Math.min(1,(gNow+(want-vel.dot(up))*1.5)*mass/L))}
      else if(!li)li=Math.max(-1,Math.min(1,(gNow-vel.dot(up)*.8)*mass/LIFT));
      a.add(vel.clone().addScaledVector(up,-vel.dot(up)).multiplyScalar(-.15).clampLength(0,1.5));
      a.addScaledVector(up,li*L/mass);
    }else a.addScaledVector(top,li*L/mass);
    liftOut=Math.abs(li);used+=liftOut*L;
  }else thrust=0;
  fuel=FUEL; // eternal ship: it never burns up or runs dry
  if(r<6.6e7){a.x+=W_MOON*W_MOON*pos.x-2*W_MOON*vel.z;a.z+=W_MOON*W_MOON*pos.z+2*W_MOON*vel.x} // Moon's rotation
  vel.addScaledVector(a,dt);pos.addScaledVector(vel,dt);
  landed=false;
  if(collide()){
    const n=localUp(),down=vel.dot(n);
    if(down<0){vel.addScaledVector(n,-down);if(down<-8){vel.multiplyScalar(.3);say('Hard landing at '+Math.round(-down)+' m/s. A safe touchdown is under 8 m/s.')}}
    if(thrust<.05&&!liftOut){vel.multiplyScalar(Math.exp(-dt*.6));orient();const flat=earthly?slopeUp():n;quat.slerp(facing(head.clone().addScaledVector(flat,-head.dot(flat)).normalize(),flat),Math.min(1,dt*1.5));omega.multiplyScalar(Math.exp(-dt*3))}
    landed=vel.length()<1;
    if(landed&&!throttle)fuel=Math.min(FUEL,fuel+dt*8000);
  }
  speed=vel.length();
}
function orbit(){
  const r=pos.length(),v2=vel.lengthSq(),a=1/(2/r-v2/MU);
  const e=pos.clone().multiplyScalar(v2-MU/r).addScaledVector(vel,-pos.dot(vel)).divideScalar(MU);
  const ec=e.length();return{a,e,ec,pe:a*(1-ec)-R,ap:ec<1?a*(1+ec)-R:Infinity};
}
const fmt=m=>Math.abs(m)<10000?Math.round(m).toLocaleString('en')+' m':(m/1000).toLocaleString('en',{maximumFractionDigits:1})+' km';
