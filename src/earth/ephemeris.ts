// ---------- the real Earth: size, position, spin, tilt and maps ----------
const RE=6378137,MUE=3.986004418e14,DEG=Math.PI/180,T0=Date.now(),J2000=Date.UTC(2000,0,1,12),Y=new V3(0,1,0);
const earthPos=new V3(),earthAxes=new THREE.Matrix4();let moonLon=0;
// low-precision lunar and solar ephemeris, in the Moon's own frame (+z faces the mean Earth)
function sunAt(){
  const t=T0+skyTime*1000,n=(t-J2000)/864e5,L=218.316+13.176396*n,M=(134.963+13.064993*n)*DEG,F=(93.272+13.22935*n)*DEG,g=(357.529+.98560028*n)*DEG;
  moonLon=L;
  const lon=6.289*Math.sin(M)*DEG,lat=-5.128*Math.sin(F)*DEG,dist=(385001-20905*Math.cos(M))*1000;
  const before=earthPos.clone();
  earthPos.set(Math.cos(lat)*Math.sin(lon),Math.sin(lat),Math.cos(lat)*Math.cos(lon)).multiplyScalar(dist);
  if(before.lengthSq()&&pos.distanceTo(before)<5e7)pos.add(earthPos.clone().sub(before));
  const sa=(280.459+.98564736*n+1.915*Math.sin(g)-L-180)*DEG;lampDir.set(Math.sin(sa),0,Math.cos(sa));
  // Earth's spin (sidereal time) and 23.44 degree tilt
  const G=(280.46061837+360.98564736629*n)*DEG,c=Math.cos(G),si=Math.sin(G),ce=Math.cos(23.439*DEG),se=Math.sin(23.439*DEG);
  const img=(x,y,z)=>{const X=x*c-y*si,Yq=x*si+y*c;return new V3(Yq*ce+z*se,-Yq*se+z*ce,X).applyAxisAngle(Y,-(L+180)*DEG)};
  earthAxes.makeBasis(img(1,0,0),img(0,0,1),img(0,-1,0));
}
const loadMap=u=>{const t=new THREE.TextureLoader().load(u);t.anisotropy=8;return t};
const EU: any={sunDir:{value:new V3()},time:U.time,topo:{value:0},clouds:{value:1}};for(const k in EARTH_MAPS)EU[k]={value:loadMap(EARTH_MAPS[k])};
const earthBall=new THREE.Object3D(),prevSpin=new THREE.Quaternion();let spinReady=false;
