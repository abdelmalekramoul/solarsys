// ---------- level-of-detail cube sphere ----------
const ground=new THREE.MeshLambertMaterial({vertexColors:true});
const FACES=[[[1,0,0],[0,0,-1],[0,1,0]],[[-1,0,0],[0,0,1],[0,1,0]],[[0,1,0],[1,0,0],[0,0,-1]],[[0,-1,0],[1,0,0],[0,0,1]],[[0,0,1],[1,0,0],[0,1,0]],[[0,0,-1],[-1,0,0],[0,1,0]]];
function dir(f,a,b){const [n,u,v]=FACES[f];a=Math.tan(a*Math.PI/4);b=Math.tan(b*Math.PI/4);
  return new V3(n[0]+a*u[0]+b*v[0],n[1]+a*u[1]+b*v[1],n[2]+a*u[2]+b*v[2]).normalize()}
function node(f,a,b,s,l){const d=dir(f,a+s/2,b+s/2);return{f,a,b,s,l,d,c:d.clone().multiplyScalar(R+height(d.x,d.y,d.z,R*s/60)),size:R*s*.8,mesh:null,kids:null,used:0}}
function build(n){
  const W=N+3,pos=new Float32Array(W*W*3),col=new Float32Array(W*W*3),idx=[],res=n.size/N;
  for(let j=0;j<W;j++)for(let i=0;i<W;i++){
    const d=dir(n.f,n.a+n.s*(i-1)/N,n.b+n.s*(j-1)/N),h=height(d.x,d.y,d.z,res),k=(j*W+i)*3,r=R+h;
    pos[k]=d.x*r-n.c.x;pos[k+1]=d.y*r-n.c.y;pos[k+2]=d.z*r-n.c.z;
    const g=shade+(hash(i,j,n.l,99)-.5)*.035;col[k]=g*1.02;col[k+1]=g;col[k+2]=g*.97;
    if(i<W-1&&j<W-1){const q=j*W+i;idx.push(q,q+1,q+W,q+1,q+W+1,q+W)}
  }
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('color',new THREE.BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();
  // turn the outer ring into a skirt that hides seams between detail levels
  const nor=g.attributes.normal.array,cl=v=>Math.max(1,Math.min(W-2,v)),drop=res*1.5;
  for(let j=0;j<W;j++)for(let i=0;i<W;i++){
    if(i&&j&&i<W-1&&j<W-1)continue;
    const k=(j*W+i)*3,e=(cl(j)*W+cl(i))*3;
    for(let c=0;c<3;c++){pos[k+c]=pos[e+c]-n.d.getComponent(c)*drop;nor[k+c]=nor[e+c];col[k+c]=col[e+c]}
  }
  g.computeBoundingSphere();n.mesh=new THREE.Mesh(g,ground);n.mesh.visible=false;n.mesh.receiveShadow=true;scene.add(n.mesh);
}
const roots=FACES.map((_,f)=>node(f,-1,-1,2,0));roots.forEach(build);
let budget=0,frame=0,shown=[];
function visit(n,p,up,horizon){
  n.used=frame;
  const near=p.distanceTo(n.c)-n.size*.75;
  const inView=Math.acos(Math.max(-1,Math.min(1,up.dot(n.d))))-n.size/R<horizon;
  if(n.l<MAXL&&inView&&near<n.size*1.6){
    if(!n.kids){const h=n.s/2;n.kids=[[0,0],[1,0],[0,1],[1,1]].map(([i,j])=>node(n.f,n.a+i*h,n.b+j*h,h,n.l+1))}
    let ready=true;
    for(const k of n.kids){if(!k.mesh){if(budget>0){budget--;build(k)}else ready=false}k.used=frame}
    if(ready){n.kids.slice().sort((a,b)=>p.distanceToSquared(a.c)-p.distanceToSquared(b.c)).forEach(k=>visit(k,p,up,horizon));return}
  }
  n.mesh.position.copy(n.c).sub(p);n.mesh.visible=true;shown.push(n.mesh);
}
function prune(n){
  if(!n.kids)return;
  n.kids.forEach(prune);
  if(n.kids.every(k=>frame-k.used>240&&!k.kids)){n.kids.forEach(k=>{if(k.mesh){scene.remove(k.mesh);k.mesh.geometry.dispose()}});n.kids=null}
}
function terrain(p){
  frame++;shown.forEach(m=>m.visible=false);shown=[];
  const r=p.length(),up=p.clone().divideScalar(r),horizon=Math.acos(Math.min(1,(R-6000)/r))+.12;
  roots.slice().sort((a,b)=>p.distanceToSquared(a.c)-p.distanceToSquared(b.c)).forEach(n=>visit(n,p,up,horizon));
  if(frame%120===0)roots.forEach(prune);
}
