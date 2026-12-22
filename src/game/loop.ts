function loop(now){
  const dt=Math.min(.05,(now-last)/1000);last=now;
  if(!gv.on)steer(dt);else warp=1;
  const parked=landed&&!throttle&&!auto;
  if(!parked&&(warp>50||(warp>1&&!auto&&(throttle>0||altNow()<2000))))warp=1;
  spinSky(dt*warp);
  const n=warp>50?0:Math.ceil(warp*dt/.05)||1;
  if(!gv.on){for(let i=0;i<n;i++)step(dt*warp/n);orient();collide();}
  budget=8;terrain(pos);
  ship.quaternion.copy(quat);ship.visible=view!==1;cabin.visible=view===1;
  gear.visible=altNow()<60;
  lamp.position.copy(lampDir).multiplyScalar(300);
  const up=localUp();
  camQ.slerp(quat,1-Math.exp(-dt*7));
  const look=camQ.clone().multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(-pitchL,yawL,0,'YXZ')));
  if(view){
    cam.position.set(0,view===1?2.6:4.6,view===1?-8:-1).applyQuaternion(quat);
    cam.quaternion.copy(quat).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler((view===2?-.12:0)-(pitchL-.22),yawL,0,'YXZ')));
    cabin.position.copy(cam.position);cabin.quaternion.copy(quat);
  }
  else{
    cam.position.set(0,0,dist).applyQuaternion(look);
    const w=cam.position.clone().add(pos),min=ground_at(w)+4;
    if(w.length()<min)cam.position.copy(w.setLength(min).sub(pos));
    cam.up.set(0,1,0).applyQuaternion(camQ);cam.lookAt(0,0,0);
  }
  
  if(gv.on){gvCamera(dt);ship.visible=cabin.visible=false}
  driveFx(dt);if(tick%6===0)showDrive();effects();lever.rotation.x=.5-throttle;
  stick.rotation.set((held('arrowup')-held('arrowdown'))*.3,0,(held('e')-held('q'))*.3);
  if(msgT>0&&(msgT-=dt)<=0)$('msg').textContent='';
  if(tick++%6===0){hud();if(view===1)mfd()}
  sunFrame(dt);
  sunMarker();inside();sunLook();spaceFrame(dt);earthFrame(dt);atmosphereFrame();if(gv.on){ship.visible=cabin.visible=false;tagEl.style.display='none'}
  renderer.render(scene,cam);
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
