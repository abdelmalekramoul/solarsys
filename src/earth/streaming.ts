let frameE=0,builds=0,shownE=[];
const frustum=new THREE.Frustum(),sphere=new THREE.Sphere();
function visitTile(t,v){
  t.used=frameE;
  const angle=v.dir.angleTo(t.d);
  if(angle-t.ang>v.horizon)return;
  const near=Math.max(v.alt-t.elev,v.cam.distanceTo(sphere.center.copy(t.d).multiplyScalar(RE+t.elev))-t.size*.6,1);
  sphere.center.copy(t.C).applyMatrix4(earth.matrixWorld);sphere.radius=t.size*.85+9000;
  const inView=frustum.intersectsSphere(sphere),prio=t.z*2+Math.min(1.9,near/t.size)+(inView?0:30);
  const under=v.ship&&holds(t,v.ship[0],v.ship[1]); // always sharpen the ground beneath the ship
  if(t.z<ZMAX&&(inView&&near<t.size*v.detail||under&&t.z<18)){
    // no point splitting further once the server has no sharper picture here
    const own=imgCache.get(t.z+'/'+t.x+'/'+t.y);
    if(!(t.z>=13&&own&&own.state===3)){
      if(!t.kids)t.kids=[[0,0],[1,0],[0,1],[1,1]].map(([i,j])=>tile(t.z+1,t.x*2+i,t.y*2+j));
      let ready=true;
      for(const k of t.kids){k.used=frameE;if(!k.mesh){if(builds>0){builds--;buildTile(k,demFor(k,prio))}else ready=false}}
      if(ready){for(const k of t.kids)visitTile(k,v);return}
    }
  }
  if(t.stamp!==demStamp||t.demZ<Math.min(13,Math.max(0,t.z-2))){const src=demFor(t,prio);if(src.z>t.demZ&&builds>0){builds--;buildTile(t,src)}else if(src.z===t.demZ)t.stamp=demStamp}
  imagery(t.z,t.x,t.y,prio);
  if(t.z>6)imagery(t.z-4,t.x>>4,t.y>>4,prio-12); // a rough preview arrives first
  paint(t);t.mesh.visible=true;shownE.push(t.mesh);
}
function pruneTile(t){
  if(!t.kids)return;t.kids.forEach(pruneTile);
  if(t.kids.every(k=>frameE-k.used>300&&!k.kids)){t.kids.forEach(k=>{if(k.mesh){earth.remove(k.mesh);k.mesh.geometry.dispose();k.mesh.material.dispose()}});t.kids=null}
}
function trim(cache,max){
  if(cache.size<=max)return;
  const old=[...cache].filter(([,e])=>frameE-e.used>120&&e.state!==1).sort((a,b)=>a[1].used-b[1].used);
  for(const [k,e] of old){if(cache.size<=max)break;if(e.tex)e.tex.dispose();cache.delete(k)}
}
const credit=document.createElement('div');credit.style.cssText='position:fixed;left:50%;top:4px;transform:translateX(-50%);font-size:11px;color:#cfd6dd;text-shadow:0 0 3px #000;pointer-events:none;white-space:nowrap;display:none';document.body.appendChild(credit);
function updateTiles(rel){
  frameE++;builds=frameE<3?16:6;shownE.forEach(m=>m.visible=false);shownE=[];
  const cb=rel.clone().applyQuaternion(earthBall.quaternion.clone().invert()),g=toLatLon(cb),ground=groundElev(g.lat,g.lon),alt=Math.max(1,g.r-RE-ground);
  camAlt.value=alt;camE.value.copy(cam.position).add(rel);
  EU.clouds.value=Math.max(0,Math.min(1,(alt-6e4)/7e5));
  earth.updateMatrixWorld();cam.updateMatrixWorld();cam.matrixWorldInverse.copy(cam.matrixWorld).invert();
  frustum.setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
  const v: any={cam:cb,dir:cb.clone().normalize(),alt,horizon:Math.acos(Math.min(1,RE/Math.max(RE,g.r)))+Math.acos(RE/(RE+9000)),
    detail:1.7*Math.max(.8,Math.min(1.5,innerHeight*renderer.getPixelRatio()/900))};
  if(!gv.on&&!level){const sg=toLatLon(pos.clone().sub(earthPos).applyQuaternion(earthBall.quaternion.clone().invert()));
    if(sg.r<RE+12000&&Math.abs(sg.lat)<MLAT)v.ship=[(sg.lon+180)/360,mercY(sg.lat)]}
  const far=g.r>RE*30;
  if(far)v.detail=0;
  tiles.forEach(t=>{if(!t.mesh)buildTile(t,demFor(t,0));visitTile(t,v)});
  if(alt<2e5&&Math.abs(g.lat)<MLAT){const mx=(g.lon+180)/360,my=mercY(g.lat),z=alt<3e4?13:10;dem(z,Math.min(2**z-1,(mx*2**z)|0),Math.min(2**z-1,(my*2**z)|0),-20)}
  if(!far)pump();else net.queue.clear();
  if(frameE%120===0){tiles.forEach(pruneTile);trim(imgCache,500);trim(demCache,160)}
  const near=g.r<RE*3;credit.style.display=near?'block':'none';
  if(near)credit.textContent=net.fail>3&&!net.ok?'Live map tiles unavailable (offline or blocked): showing the built-in low-detail map'
    :`Imagery: Esri, Maxar, Earthstar Geographics · Terrain: AWS Terrain Tiles${net.busy?' · loading…':''}`;
}
