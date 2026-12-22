// ----- downloads -----
const net={busy:0,ok:0,fail:0,queue:new Map()};
function want(key,prio,start){const q=net.queue.get(key);if(!q||prio<q.prio)net.queue.set(key,{prio,start})}
function pump(){
  const list=[...net.queue.values()].sort((a,b)=>a.prio-b.prio);net.queue.clear();
  for(const q of list){if(net.busy>=12)break;q.start()}
}
function getImage(url,done,bad){
  net.busy++;const im=new Image();im.crossOrigin='anonymous';
  let over=false;const end=ok=>{if(over)return;over=true;clearTimeout(t);net.busy--;ok?(net.ok++,done(im)):(net.fail++,bad())};
  const t=setTimeout(()=>end(false),15000);im.onload=()=>end(true);im.onerror=()=>end(false);im.src=url;
}
const imgCache=new Map(),demCache=new Map();let demStamp=0;
function imagery(z,x,y,prio){
  const key=z+'/'+x+'/'+y;let e=imgCache.get(key);
  if(!e)imgCache.set(key,e={tex:null,state:0,used:frameE,retry:0});
  e.used=frameE;
  if(e.state===0&&performance.now()>e.retry)want('i'+key,prio,()=>{e.state=1;getImage(IMG_URL(z,x,y),im=>{
    const t=new THREE.Texture(im);t.anisotropy=renderer.capabilities.getMaxAnisotropy();t.needsUpdate=true;e.tex=t;e.state=2;
  },()=>{e.state=(e.tries=(e.tries||0)+1)>1?3:0;e.retry=performance.now()+4000})});
  return e;
}
function dem(z,x,y,prio){
  const key=z+'/'+x+'/'+y;let e=demCache.get(key);
  if(!e)demCache.set(key,e={data:null,state:0,used:frameE,retry:0});
  e.used=frameE;
  if(e.state===0&&performance.now()>e.retry)want('d'+key,prio-.5,()=>{e.state=1;getImage(DEM_URL(z,x,y),im=>{
    try{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.drawImage(im,0,0);
      const p=g.getImageData(0,0,256,256).data,out=new Float32Array(65536);
      for(let i=0;i<65536;i++)out[i]=p[i*4]*256+p[i*4+1]+p[i*4+2]/256-32768;
      e.data=out;e.state=2;demStamp++;}catch(err){e.state=3}
  },()=>{e.state=(e.tries=(e.tries||0)+1)>1?3:0;e.retry=performance.now()+4000})});
  return e;
}
function sampleDem(d,fx,fy){
  const x=Math.max(0,Math.min(254.999,fx*256-.5)),y=Math.max(0,Math.min(254.999,fy*256-.5)),i=x|0,j=y|0,a=x-i,b=y-j,k=j*256+i;
  return (d[k]*(1-a)+d[k+1]*a)*(1-b)+(d[k+256]*(1-a)+d[k+257]*a)*b;
}
const mercY=lat=>{const s=Math.sin(Math.max(-MLAT,Math.min(MLAT,lat))*DEG);return .5-Math.log((1+s)/(1-s))/(4*Math.PI)};
const latOf=my=>Math.atan(Math.sinh(Math.PI*(1-2*my)))/DEG;
// best known height of the real surface at a place (sea floor counts as sea level)
function groundElev(lat,lon){
  if(Math.abs(lat)<MLAT){const mx=((lon+180)/360%1+1)%1,my=mercY(lat);
    const drawn=drawnElev(mx,my);if(drawn!==null)return drawn;
    for(let z=13;z>=0;z--){const n=2**z,X=Math.min(n-1,(mx*n)|0),Y_=Math.min(n-1,(my*n)|0),e=demCache.get(z+'/'+X+'/'+Y_);
      if(e&&e.data){e.used=frameE;return Math.max(0,sampleDem(e.data,mx*n-X,my*n-Y_))}}}
  return baseElev(lat,lon);
}
