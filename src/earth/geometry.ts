// height of the triangle actually on screen at this spot
const holds=(t,mx,my)=>{const n=2**t.z;return Math.floor(mx*n)===t.x&&Math.floor(my*n)===t.y};
function drawnElev(mx,my){
  let t=tiles.find(t=>holds(t,mx,my));
  while(t&&!(t.mesh&&t.mesh.visible))t=t.kids&&t.kids.find(k=>holds(k,mx,my));
  if(!t)return null;
  const n=2**t.z,fx=(mx*n-t.x)*G,fy=(my*n-t.y)*G,i=Math.min(G-1,fx|0),j=Math.min(G-1,fy|0),a=fx-i,b=fy-j,M=G+3,e=t.mesh.geometry.attributes.elev.array,
    h=(x,y)=>Math.max(0,e[(y+1)*M+x+1]);
  return a+b<=1?h(i,j)+a*(h(i+1,j)-h(i,j))+b*(h(i,j+1)-h(i,j)):h(i+1,j+1)+(1-a)*(h(i,j+1)-h(i+1,j+1))+(1-b)*(h(i+1,j)-h(i+1,j+1));
}

// ----- geometry -----
const bodyDir=(lat,lon)=>{const a=lat*DEG,o=lon*DEG,c=Math.cos(a);return new V3(c*Math.cos(o),Math.sin(a),-c*Math.sin(o))};
function toLatLon(v){const r=v.length();return{lat:Math.asin(Math.max(-1,Math.min(1,v.y/r)))/DEG,lon:Math.atan2(-v.z,v.x)/DEG,r}}
function tileMaterial(off){
  return new THREE.ShaderMaterial({vertexShader:TVS,fragmentShader:TFS,uniforms:{sunDir:EU.sunDir,camE,camAlt,shipInv,shipSun,shipOn,sunTint,airK,time:EU.time,topo:EU.topo,clouds:EU.clouds,night:EU.night,cloud:EU.cloud,water:EU.water,
    map:{value:EU.day.value},useBase:{value:1},grain:{value:1},uvT:{value:new THREE.Vector4(0,0,1,0)},off:{value:off}}});
}
const mod4k=v=>((v%4096)+4096)%4096;
// rows: list of latitudes from north to south; uv.y counts downwards
function patchGeometry(C,lats,lon0,lon1,elevAt,skirt){
  const W=lats.length,H=W,M=W+2,pos=new Float32Array(M*M*3),uv=new Float32Array(M*M*2),ll=new Float32Array(M*M*2),el=new Float32Array(M*M),dp=new Float32Array(M*M*3),idx=[];
  const cl=v=>Math.max(0,Math.min(W-1,v-1));
  for(let j=0;j<M;j++)for(let i=0;i<M;i++){
    const ci=cl(i),cj=cl(j),lat=lats[cj],u=ci/(W-1),v=cj/(H-1),lon=lon0+(lon1-lon0)*u,h=elevAt(u,v,lat,lon),k=j*M+i;
    const p=bodyDir(lat,lon).multiplyScalar(RE+Math.max(0,h)).sub(C);
    pos[k*3]=p.x;pos[k*3+1]=p.y;pos[k*3+2]=p.z;dp[k*3]=p.x;dp[k*3+1]=p.y;dp[k*3+2]=p.z;
    uv[k*2]=u;uv[k*2+1]=v;ll[k*2]=(lon+180)/360;ll[k*2+1]=(lat+90)/180;el[k]=h;
    if(i<M-1&&j<M-1)idx.push(k,k+M,k+1,k+1,k+M,k+M+1);
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('uv',new THREE.BufferAttribute(uv,2));g.setAttribute('ll',new THREE.BufferAttribute(ll,2));
  g.setAttribute('elev',new THREE.BufferAttribute(el,1));g.setAttribute('dp',new THREE.BufferAttribute(dp,3));g.setIndex(idx);g.computeVertexNormals();
  // lower the outer ring into a skirt only after the normals are done, so seams stay unshaded
  const nor=g.attributes.normal.array;
  for(let j=0;j<M;j++)for(let i=0;i<M;i++)if(i===0||j===0||i===M-1||j===M-1){const a=(j*M+i)*3,b=(Math.max(1,Math.min(M-2,j))*M+Math.max(1,Math.min(M-2,i)))*3;nor[a]=nor[b];nor[a+1]=nor[b+1];nor[a+2]=nor[b+2];
    const out=new V3(pos[a],pos[a+1],pos[a+2]).add(C).normalize();pos[a]-=out.x*skirt;pos[a+1]-=out.y*skirt;pos[a+2]-=out.z*skirt}
  g.computeBoundingSphere();return g;
}
function tile(z,x,y){
  const n=2**z,lon0=x/n*360-180,lon1=(x+1)/n*360-180,latN=latOf(y/n),latS=latOf((y+1)/n),latC=latOf((y+.5)/n);
  const d=bodyDir(latC,(lon0+lon1)/2),C=d.clone().multiplyScalar(RE);
  let ang=0;for(const [a,o] of [[latN,lon0],[latN,lon1],[latS,lon0],[latS,lon1]])ang=Math.max(ang,d.angleTo(bodyDir(a,o)));
  const size=2*Math.PI*RE/n*Math.cos(Math.min(Math.abs(latN),Math.abs(latS))*DEG);
  return{z,x,y,lon0,lon1,latC,lonC:(lon0+lon1)/2,d,C,ang,size:Math.max(size,(latN-latS)*DEG*RE),mesh:null,kids:null,used:0,demZ:-2,seen:-1,elev:0};
}
function demFor(t,prio){
  const top=Math.max(0,Math.min(13,t.z-2));dem(top,t.x>>(t.z-top),t.y>>(t.z-top),prio);
  for(let z=top;z>=0;z--){const s=t.z-z,e=demCache.get(z+'/'+(t.x>>s)+'/'+(t.y>>s));if(e&&e.data){e.used=frameE;return{z,e,s}}}
  return{z:-1};
}
function buildTile(t,src){
  const lats=[];for(let j=0;j<=G;j++)lats.push(latOf((t.y+j/G)/2**t.z));
  let elevAt=(u,v,lat,lon)=>baseElev(lat,lon);
  if(src.e){const m=2**src.s,ox=t.x-(t.x>>src.s)*m,oy=t.y-(t.y>>src.s)*m;elevAt=(u,v)=>sampleDem(src.e.data,(ox+u)/m,(oy+v)/m)}
  const g=patchGeometry(t.C,lats,t.lon0,t.lon1,elevAt,t.size*.04+30);
  if(t.mesh){t.mesh.geometry.dispose();t.mesh.geometry=g}
  else{t.mesh=new THREE.Mesh(g,tileMaterial(new V3(mod4k(t.C.x),mod4k(t.C.y),mod4k(t.C.z))));t.mesh.position.copy(t.C);t.mesh.visible=false;earth.add(t.mesh)}
  t.demZ=src.z;t.stamp=demStamp;t.elev=Math.max(0,elevAt(.5,.5,t.latC,t.lonC));
}
// show the sharpest picture that has arrived for this tile or one of its parents
function paint(t){
  const u=t.mesh.material.uniforms;
  for(let s=0;s<=t.z;s++){
    const e=imgCache.get((t.z-s)+'/'+(t.x>>s)+'/'+(t.y>>s));
    if(e&&e.tex){e.used=frameE;const m=2**s;u.map.value=e.tex;u.useBase.value=0;u.uvT.value.set((t.x-(t.x>>s)*m)/m,(t.y-(t.y>>s)*m)/m,1/m,0);u.grain.value=Math.min(1,Math.max(0,(s-1)*.4));return}
  }
  u.map.value=EU.day.value;u.useBase.value=1;u.grain.value=t.z>6?1:0;
}

const tiles=[];for(let x=0;x<4;x++)for(let y=0;y<4;y++)tiles.push(tile(ZMIN,x,y));
const caps=[1,-1].map(s=>{const C=new V3(0,s*RE,0),lats=[];for(let j=0;j<=G;j++){const f=j/G;lats.push(s>0?90-(90-MLAT)*f:-MLAT-(90-MLAT)*f)}
  const parts=[];for(let q=0;q<4;q++){const m=new THREE.Mesh(patchGeometry(C,lats,-180+q*90,-90+q*90,()=>0,200),tileMaterial(new V3()));m.position.copy(C);m.material.uniforms.grain.value=0;earth.add(m);parts.push(m)}return parts});
