// ---------- rare solid rocks: each has a fixed place and its own shape in space ----------
const CELL=25000,field=new Map(),prevPos=new V3();let fieldKey='';
function rockAt(i,j,k){
  if(hash(i,j,k,201)>.12)return null;
  const h=n=>hash(i,j,k,n),c=new V3(i+h(202),j+h(203),k+h(204)).multiplyScalar(CELL);
  if(c.length()<R+30000||(earthPos.lengthSq()&&c.distanceTo(earthPos)<RE+1e6))return null;
  return{c,size:15+Math.pow(h(205),3)*400,h};
}
function makeRock(r){
  const h=r.h,axis=n=>new V3(h(n)-.5,h(n+1)-.5,h(n+2)-.5).normalize().multiplyScalar(2+h(n+3)*3),A=axis(210),B=axis(214),C=axis(218);
  const stretch=new V3(.6+h(222),.5+h(223)*.6,.6+h(224)*.8);
  const rad=v=>r.size*(1+.3*Math.sin(v.dot(A)+h(225)*7)*Math.sin(v.dot(B)+h(226)*7)+.18*Math.sin(v.dot(C)*2+h(227)*7)+.07*Math.sin(v.dot(A)*4+v.dot(B)*3));
  const g=new THREE.IcosahedronGeometry(1,3),p=g.attributes.position,v=new V3();
  for(let n=0;n<p.count;n++){v.fromBufferAttribute(p,n).normalize();v.multiplyScalar(rad(v)).multiply(stretch);p.setXYZ(n,v.x,v.y,v.z)}
  g.computeVertexNormals();
  const shade=.25+h(228)*.25,m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:new THREE.Color(shade*(1+h(229)*.25),shade,shade*.9),roughness:1,flatShading:true}));
  m.rotation.set(h(230)*7,h(231)*7,h(232)*7);m.receiveShadow=true;scene.add(m);
  return{m,c:r.c,size:r.size,rad,stretch,reach:r.size*2.3};
}
function rockFrame(dt){
  const i=Math.floor(pos.x/CELL),j=Math.floor(pos.y/CELL),k=Math.floor(pos.z/CELL),key=i+','+j+','+k,active=!level&&pos.distanceTo(sunPos())>2e10;
  if(key!==fieldKey){fieldKey=key;const keep=new Set();
    for(let x=i-2;x<=i+2;x++)for(let y=j-2;y<=j+2;y++)for(let z=k-2;z<=k+2;z++){const id=x+','+y+','+z;keep.add(id);if(!field.has(id)){const r=rockAt(x,y,z);field.set(id,r?makeRock(r):null)}}
    field.forEach((r,id)=>{if(!keep.has(id)){if(r){scene.remove(r.m);r.m.geometry.dispose();r.m.material.dispose()}field.delete(id)}})}
  const move=pos.clone().sub(prevPos),len=move.length();
  field.forEach(r=>{if(!r)return;r.m.visible=active;
    if(active){
      // fast passes: stop at the rock instead of jumping through it
      if(len>r.size*.5&&len<CELL){const dirn=move.clone().divideScalar(len),t=Math.max(0,Math.min(len,r.c.clone().sub(prevPos).dot(dirn))),near=prevPos.clone().addScaledVector(dirn,t);
        if(near.distanceTo(r.c)<r.size*.6){pos.copy(near).addScaledVector(dirn,-r.reach*.6);vel.set(0,0,0);say('Collision with a rock.')}}
      for(const hp of HULL){const w=hp.clone().applyQuaternion(quat).add(pos);if(w.distanceTo(r.c)>r.reach)continue;
        const inv=r.m.quaternion.clone().invert(),q=w.clone().sub(r.c).applyQuaternion(inv).divide(r.stretch),l=q.length(),edge=r.rad(q.clone().divideScalar(l||1));
        if(l<edge){const out=q.multiplyScalar(edge/(l||1)).multiply(r.stretch).applyQuaternion(r.m.quaternion).add(r.c).sub(w);pos.add(out);
          const n=out.normalize(),into=vel.dot(n);if(into<0)vel.addScaledVector(n,-into*1.2)}}
    }
    r.m.position.copy(r.c).sub(pos)});
  prevPos.copy(pos);
}
function jumpRock(){
  setLevel(0);start(false);throttle=0;
  const s0=spawn.clone().multiplyScalar(2e7),i=Math.floor(s0.x/CELL),j=Math.floor(s0.y/CELL),k=Math.floor(s0.z/CELL);
  let r=null;for(let n=0;n<400&&!r;n++)r=rockAt(i+n,j,k);
  const to=lampDir.clone().add(new V3(0,.4,0)).normalize();pos.copy(r.c).addScaledVector(to,r.size*2+200);prevPos.copy(pos);vel.set(0,0,0);
  quat.copy(facing(to.negate(),new V3(0,1,0)));camQ.copy(quat);omega.set(0,0,0);landed=false;warp=1;yawL=0;pitchL=.22;view=0;
  say('A lone rock. Start the engines with H and approach it gently.');
}
