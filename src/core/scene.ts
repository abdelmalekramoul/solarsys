// ---------- scene ----------
const renderer=new THREE.WebGLRenderer({canvas:$('view'),antialias:true,logarithmicDepthBuffer:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
const scene=new THREE.Scene(), cam=new THREE.PerspectiveCamera(65,1,.5,3e11);
function resize(){renderer.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}
addEventListener('resize',resize);resize();
const lamp=new THREE.DirectionalLight(0xfff6e8,1.35);scene.add(lamp,new THREE.HemisphereLight(0x8899bb,0x222222,.02));
const sp=[];for(let i=0;i<2500;i++){const v=new V3(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize().multiplyScalar(2.5e11);sp.push(v.x,v.y,v.z)}
const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.Float32BufferAttribute(sp,3));
scene.add(new THREE.Points(sg,new THREE.PointsMaterial({size:1.3,sizeAttenuation:false,color:0x50545c})));
