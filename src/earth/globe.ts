const earth=new THREE.Group();scene.add(earth);
const halo=new THREE.Mesh(new THREE.SphereGeometry(RE+2e5,128,96),new THREE.ShaderMaterial({uniforms:{sunDir:EU.sunDir,camE},vertexShader:SKYVS,fragmentShader:SKYFS,transparent:true,depthWrite:false,side:THREE.BackSide,premultipliedAlpha:true}));
halo.frustumCulled=false;earth.add(halo);

// the small built-in height map, used until (or unless) detailed terrain arrives
let baseH=null;
{const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d');x.drawImage(im,0,0);baseH={w:im.width,h:im.height,d:x.getImageData(0,0,im.width,im.height).data};demStamp++};im.src=EARTH_MAPS.height}
function baseElev(lat,lon){if(!baseH)return 0;const {w,h,d}=baseH,x=Math.max(0,Math.min(w-1.001,(lon+180)/360*w-.5)),y=Math.max(0,Math.min(h-1.001,(90-lat)/180*h-.5)),i=x|0,j=y|0,a=x-i,b=y-j,k=(j*w+i)*4;
  return((d[k]*(1-a)+d[k+4]*a)*(1-b)+(d[k+w*4]*(1-a)+d[k+w*4+4]*a)*b)/255*8848}
