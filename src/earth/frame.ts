const earthTag = tagEl.cloneNode() as HTMLElement;document.body.appendChild(earthTag);
function earthFrame(dt){
  earthBall.quaternion.setFromRotationMatrix(earthAxes);
  // close to the ground the ship is carried round with the turning Earth
  if(spinReady&&!gv.on&&!level&&pos.distanceTo(earthPos)<RE+1e5){
    const turn=earthBall.quaternion.clone().multiply(prevSpin.clone().invert());
    pos.sub(earthPos).applyQuaternion(turn).add(earthPos);vel.applyQuaternion(turn);quat.premultiply(turn);camQ.premultiply(turn);
  }
  prevSpin.copy(earthBall.quaternion);spinReady=true;
  const rel=pos.clone().sub(earthPos),r=rel.length();
  earth.quaternion.copy(earthBall.quaternion);
  earth.position.copy(rel).negate();
  if(gv.on&&!gv.realSun){const u=bodyDir(gv.lat,gv.lon).applyQuaternion(earthBall.quaternion);
    EU.sunDir.value.copy(u).addScaledVector(new V3(0,1,0).applyAxisAngle(u,1.1),.5).normalize()}
  else EU.sunDir.value.copy(sunPos().sub(earthPos).normalize());
  scene.children.forEach(o=>{if(o.isPoints&&o!==dust)o.rotation.y=-moonLon*DEG});
  if(r<RE+2e7&&!level&&!gv.on){ // real air: density falls off with height and drags the ship
    const up=rel.clone().divideScalar(r),h=r-RE,rho=1.225*Math.exp(-h/8500),sp=vel.length();
    vel.multiplyScalar(1/(1+.5*rho*sp*30/(DRY+fuel)*dt*warp));
    if(h<12000){
      // keep the chase camera above the hills too
      const w=cam.position.clone().add(pos).sub(earthPos),c=toLatLon(w.clone().applyQuaternion(earthBall.quaternion.clone().invert())),min=RE+groundElev(c.lat,c.lon)+8;
      if(c.r<min){cam.position.copy(w.setLength(min).add(earthPos).sub(pos));if(!view){cam.up.set(0,1,0).applyQuaternion(camQ);cam.lookAt(0,0,0)}}}
    earth.position.copy(pos).sub(earthPos).negate();
  }
  updateTiles(pos.clone().sub(earthPos));
  const inv=quat.clone().invert();shipInv.value.setFromMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(inv));
  shipSun.value.copy(EU.sunDir.value).applyQuaternion(inv);shipOn.value=!gv.on&&!level&&r<RE+3000+9000?1:0;
  // daylight from the sky lights the ship, and hides the stars
  const upE=rel.clone().normalize(),airy=Math.max(0,Math.min(1,(7e4-camAlt.value)/6e4))*Math.max(0,Math.min(1,upE.dot(EU.sunDir.value)*4+.4));
  scene.children.forEach(o=>{if(o.isHemisphereLight){o.intensity=.02+.8*airy;o.position.copy(airy>0?upE:Y)}else if(o.isPoints&&o!==dust&&airy>.4)o.visible=false;else if(o.isPoints&&o!==dust)o.visible=true});
  // the Earth hides the Sun's glare when it passes in front
  const to=sun.position.clone().normalize(),b=rel.dot(to);if(b<0&&rel.lengthSq()-b*b<RE*RE)glare.visible=false;
  cam.updateMatrixWorld();const v=earth.position.clone().applyMatrix4(cam.matrixWorldInverse),front=v.z<0;v.applyMatrix4(cam.projectionMatrix);
  earthTag.style.display=!gv.on&&front&&Math.abs(v.x)<1&&Math.abs(v.y)<1?'block':'none';
  earthTag.style.left=(v.x+1)*50+'%';earthTag.style.top=(1-v.y)*50+'%';
  earthTag.textContent=r<RE+5e6?`Earth: ${fmt(Math.max(0,camAlt.value))} high, ${fmt(vel.length())}/s`:`Earth ${Math.round(r/1000).toLocaleString('en')} km`;
}
function jumpEarth(){
  setLevel(0);start(false);throttle=0;sunAt();
  const out=lampDir.clone().addScaledVector(Y,.3).normalize(),side=new V3().crossVectors(Y,out).normalize();
  pos.copy(earthPos).addScaledVector(out,RE+4e5);vel.copy(side).multiplyScalar(Math.sqrt(MUE/(RE+4e5)));
  quat.copy(facing(side,out));camQ.copy(quat);omega.set(0,0,0);landed=false;warp=1;yawL=0;pitchL=.3;view=0;
  say('400 km above Earth at 7.67 km/s, the real low-orbit speed.');
}
