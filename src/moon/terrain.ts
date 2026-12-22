// ---------- terrain ----------
function hash(x,y,z,s){let h=Math.imul(x,374761393)^Math.imul(y,668265263)^Math.imul(z,1274126177)^Math.imul(s,1103515245);h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296}
function noise(x,y,z,s){const X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z);let a=x-X,b=y-Y,c=z-Z;a=a*a*(3-2*a);b=b*b*(3-2*b);c=c*c*(3-2*c);
const l=(p,q,t)=>p+(q-p)*t,k=(i,j,m)=>hash(X+i,Y+j,Z+m,s);
return l(l(l(k(0,0,0),k(1,0,0),a),l(k(0,1,0),k(1,1,0),a),b),l(l(k(0,0,1),k(1,0,1),a),l(k(0,1,1),k(1,1,1),a),b),c)*2-1}
const SCALES=[400e3,150e3,52e3,17e3,5500,1700,520,150,45];
let shade=0;
function height(nx,ny,nz,res){
  const x=nx*R,y=ny*R,z=nz*R;
  const m=noise(nx*2.1,ny*2.1,nz*2.1,7)+.5*noise(nx*5,ny*5,nz*5,8);
  const mare=Math.min(1,Math.max(0,(m-.15)*3));
  let h=-1800*mare, sh=.56-.23*mare;
  for(const [w,a,s] of [[200e3,2200,1],[32e3,550,2],[4500,90,3],[600,12,4],[70,1.2,5]]){
    if(w<res*2)break;const v=noise(x/w,y/w,z/w,s);h+=v*a*(1-.7*mare);sh+=v*.025}
  for(let s=0;s<SCALES.length;s++){
    const c=SCALES[s];if(c*.3<res)break;
    const fx=x/c,fy=y/c,fz=z/c,bx=Math.floor(fx-.5),by=Math.floor(fy-.5),bz=Math.floor(fz-.5);
    for(let i=bx;i<bx+2;i++)for(let j=by;j<by+2;j++)for(let k=bz;k<bz+2;k++){
      const p=hash(i,j,k,20+s);if(p>.7)continue;
      const r=.07+.23*p*p*2;
      const dx=fx-i-hash(i,j,k,40+s),dy=fy-j-hash(i,j,k,60+s),dz=fz-k-hash(i,j,k,80+s);
      const t=Math.sqrt(dx*dx+dy*dy+dz*dz)/r;if(t>=1.6)continue;
      const rm=r*c, depth=Math.min(1,Math.sqrt(7000/rm))*(1-.5*mare);
      const prof=t<1?-.2+.25*t*t:.05*((1.6-t)/.6)**2;
      h+=rm*depth*prof;
      sh+=(t<1?.03*t*t:.05*(1.6-t))*(p<.12?2.5:.7);
    }
  }
  shade=sh;return h;
}
