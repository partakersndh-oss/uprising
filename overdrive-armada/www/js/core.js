/* 오버드라이브 아마다 — core: 렌더러, 포스트FX, 절차적 텍스처, 재질, 파티클/이펙트 */
'use strict';
const PI=Math.PI,TAU=PI*2;
const rnd=(a,b)=>a+Math.random()*(b-a),rint=n=>Math.floor(Math.random()*n),pick=a=>a[rint(a.length)];
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t;
const V3=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const _v=V3(),_v2=V3(),_v3=V3();
function rndDir(v){const u=Math.random()*2-1,a=Math.random()*TAU,s=Math.sqrt(1-u*u);return v.set(s*Math.cos(a),s*Math.sin(a),u);}
const $=id=>document.getElementById(id);

/* ---------- 렌더러 & 포스트 ---------- */
const canvas=$('c');
let R=null;
try{R=new THREE.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance',stencil:false});}catch(e){R=null;}
if(!R){$('nogl').hidden=false;throw new Error('WebGL unavailable');}
R.outputEncoding=THREE.LinearEncoding;R.toneMapping=THREE.NoToneMapping;
const scene=new THREE.Scene();
scene.background=new THREE.Color(0x020108);
scene.fog=new THREE.FogExp2(0x0a0620,.0052);
const cam=new THREE.PerspectiveCamera(62,1,.1,2200);
let DPR=Math.min(window.devicePixelRatio||1,1.5),baseFov=62,postOK=true,lowQ=false;
const rt=new THREE.WebGLRenderTarget(16,16,{type:R.capabilities.isWebGL2?THREE.HalfFloatType:THREE.UnsignedByteType,format:THREE.RGBAFormat,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:true});
const composer=new THREE.EffectComposer(R,rt);
composer.addPass(new THREE.RenderPass(scene,cam));
const bloom=new THREE.UnrealBloomPass(new THREE.Vector2(256,256),.95,.6,.88);
composer.addPass(bloom);
const finalPass=new THREE.ShaderPass({
 uniforms:{tDiffuse:{value:null},uTime:{value:0},uCA:{value:.0025},uVig:{value:.6},uBlur:{value:0},uFlash:{value:0},uHurt:{value:0},uExpo:{value:1.05},uSat:{value:1.08},uWave:{value:0}},
 vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`uniform sampler2D tDiffuse;uniform float uTime,uCA,uVig,uBlur,uFlash,uHurt,uExpo,uSat,uWave;varying vec2 vUv;
 vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
 float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
 void main(){vec2 uv0=vUv+vec2(sin(vUv.y*70.+uTime*5.),cos(vUv.x*60.+uTime*4.))*.0016*uWave;vec2 dc=uv0-.5;float r=length(dc);vec3 col=vec3(0.);
  if(uBlur>.001){for(int i=0;i<10;i++){float s=1.-uBlur*float(i)*.012*r*2.;col+=texture2D(tDiffuse,.5+dc*s).rgb;}col/=10.;}else col=texture2D(tDiffuse,uv0).rgb;
  float ca=uCA*(.4+r*2.);col.r=mix(col.r,texture2D(tDiffuse,vUv+dc*ca).r,.85);col.b=mix(col.b,texture2D(tDiffuse,vUv-dc*ca).b,.85);
  col=aces(col*uExpo);col=pow(col,vec3(1./2.2));
  float l=dot(col,vec3(.299,.587,.114));col=mix(vec3(l),col,uSat);
  col*=1.-uVig*smoothstep(.32,.95,r);
  col=mix(col,vec3(1.,.08,.2),uHurt*smoothstep(.25,.85,r));
  col+=(hash(vUv*vec2(1733.,977.)+uTime)-.5)*.03;
  col=mix(col,vec3(1.),clamp(uFlash,0.,1.));
  gl_FragColor=vec4(col,1.);}`});
composer.addPass(finalPass);
const FX=finalPass.uniforms;
let ptScale=300;
function resize(){const w=innerWidth,h=innerHeight;R.setPixelRatio(DPR);R.setSize(w,h,false);composer.setPixelRatio(DPR);composer.setSize(w,h);
 cam.aspect=w/h;baseFov=w<h?80:62;cam.fov=baseFov;cam.updateProjectionMatrix();ptScale=h*DPR/(2*Math.tan(cam.fov*PI/360));}
addEventListener('resize',resize);resize();
function setLowQuality(on){lowQ=on;bloom.enabled=!on;DPR=on?Math.min(1,window.devicePixelRatio||1):Math.min(window.devicePixelRatio||1,1.5);resize();}
function renderFrame(){if(postOK){try{composer.render();return;}catch(e){console.warn('post failed',e);postOK=false;R.toneMapping=THREE.ACESFilmicToneMapping;R.outputEncoding=THREE.sRGBEncoding;}}R.render(scene,cam);}

/* ---------- 조명 ---------- */
const hemi=new THREE.HemisphereLight(0x9ab4ff,0x1c0a34,.55);scene.add(hemi);
const sun=new THREE.DirectionalLight(0xfff2e0,2.1);sun.position.set(8,12,6);scene.add(sun);
const rimL=new THREE.DirectionalLight(0xff3d9a,1.3);rimL.position.set(-8,-2,-12);scene.add(rimL);
const flashL=new THREE.PointLight(0xffaa55,0,80,2);scene.add(flashL);

/* ---------- 캔버스 텍스처 ---------- */
function mkCanvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c;}
function canvasTex(w,h,draw,srgb=true){const c=mkCanvas(w,h);draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);if(srgb)t.encoding=THREE.sRGBEncoding;return t;}
const rgba=(hex,a)=>`rgba(${hex>>16&255},${hex>>8&255},${hex&255},${a})`;
const glowTex=canvasTex(128,128,g=>{const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.15,'rgba(255,255,255,.85)');r.addColorStop(.4,'rgba(255,255,255,.25)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,128,128);},false);
const smokeTex=canvasTex(128,128,g=>{for(let i=0;i<14;i++){const x=64+rnd(-22,22),y=64+rnd(-22,22),r=rnd(18,40);const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(255,255,255,.35)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);}},false);
const flareTex=canvasTex(256,64,g=>{const r=g.createLinearGradient(0,0,256,0);r.addColorStop(0,'rgba(255,255,255,0)');r.addColorStop(.5,'rgba(255,255,255,1)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;const v=g.createLinearGradient(0,0,0,64);g.fillRect(0,28,256,8);const c=g.createRadialGradient(128,32,0,128,32,32);c.addColorStop(0,'rgba(255,255,255,.9)');c.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=c;g.fillRect(64,0,128,64);},false);
const cloudTex=canvasTex(256,256,g=>{for(let i=0;i<90;i++){const a=Math.random()*TAU,d=Math.random()*72,x=128+Math.cos(a)*d,y=128+Math.sin(a)*d,r=12+Math.random()*(106-d);const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(255,255,255,.12)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,256,256);}});
function orbTex(hex){return canvasTex(64,64,g=>{const r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'#fff');r.addColorStop(.22,'#fff');r.addColorStop(.36,rgba(hex,1));r.addColorStop(.68,rgba(hex,.3));r.addColorStop(1,rgba(hex,0));g.fillStyle=r;g.fillRect(0,0,64,64);},false);}

/* 패널 텍스처: 알베도 + 노멀 + 발광(창문/라이트 스트립) */
function genPanels(S,o){
 const ca=mkCanvas(S,S),ch=mkCanvas(S,S),ce=mkCanvas(S,S),A=ca.getContext('2d'),H=ch.getContext('2d'),E=ce.getContext('2d');
 A.fillStyle='#b4b8c2';A.fillRect(0,0,S,S);H.fillStyle='#808080';H.fillRect(0,0,S,S);E.fillStyle='#000';E.fillRect(0,0,S,S);
 const st=[[0,0,S,S,0]],out=[];const q=8;
 while(st.length){const[x,y,w,h,d]=st.pop();
  if(d<7&&(w>o.min*2.2||h>o.min*2.2)&&(d<2||Math.random()<.82)){if(w>=h){const s=Math.max(q,Math.round(w*rnd(.3,.7)/q)*q);st.push([x,y,s,h,d+1],[x+s,y,w-s,h,d+1]);}else{const s=Math.max(q,Math.round(h*rnd(.3,.7)/q)*q);st.push([x,y,w,s,d+1],[x,y+s,w,h-s,d+1]);}}
  else out.push([x,y,w,h]);}
 for(const[x,y,w,h]of out){const v=rint(30)-15,hv=128+rint(50)-15;
  A.fillStyle=`rgb(${180+v},${184+v},${194+v})`;A.fillRect(x+1,y+1,w-2,h-2);H.fillStyle=`rgb(${hv},${hv},${hv})`;H.fillRect(x+2,y+2,w-4,h-4);
  H.strokeStyle='#202020';H.lineWidth=2;H.strokeRect(x+1,y+1,w-2,h-2);A.strokeStyle='rgba(30,32,40,.75)';A.lineWidth=1.5;A.strokeRect(x+1,y+1,w-2,h-2);
  const r=Math.random();
  if(r<.18&&w>24&&h>24){H.fillStyle='#3a3a3a';A.fillStyle='rgba(40,44,52,.55)';for(let k=y+6;k<y+h-6;k+=5){H.fillRect(x+6,k,w-12,2);A.fillRect(x+6,k,w-12,2);}}
  else if(r<.36){H.fillStyle='#d8d8d8';A.fillStyle='rgba(255,255,255,.35)';for(let k=x+5;k<x+w-4;k+=9){H.fillRect(k,y+4,2,2);H.fillRect(k,y+h-6,2,2);A.fillRect(k,y+4,2,2);A.fillRect(k,y+h-6,2,2);}}
  else if(r<.46&&w>20&&h>20){const bw=w*rnd(.3,.6),bh=h*rnd(.3,.6),bx=x+rnd(4,w-bw-4),by=y+rnd(4,h-bh-4);H.fillStyle='#b8b8b8';H.fillRect(bx,by,bw,bh);H.strokeStyle='#303030';H.strokeRect(bx,by,bw,bh);A.fillStyle=`rgba(90,96,110,.4)`;A.fillRect(bx,by,bw,bh);}
  else if(o.hazard&&r<.5&&w>30){A.save();A.beginPath();A.rect(x+2,y+2,w-4,Math.min(10,h-4));A.clip();for(let k=-20;k<w+20;k+=12){A.fillStyle=k/12%2?'#e8b830':'#24262c';A.beginPath();A.moveTo(x+k,y);A.lineTo(x+k+6,y);A.lineTo(x+k+16,y+12);A.lineTo(x+k+10,y+12);A.fill();}A.restore();}
  if(o.win&&Math.random()<o.win&&w>16&&h>14){const ww=3+rint(3),wh=2+rint(2);A.fillStyle='rgba(20,22,30,.9)';for(let yy=y+5;yy<y+h-6;yy+=wh+5)for(let xx=x+5;xx<x+w-6;xx+=ww+4){if(Math.random()<.75){E.fillStyle=Math.random()<.8?'#ffe6c0':'#a0d8ff';E.fillRect(xx,yy,ww,wh);}A.fillRect(xx,yy,ww,wh);}}
  if(o.strips&&Math.random()<.07){E.fillStyle='#fff';if(w>h)E.fillRect(x+4,y+h/2-1,w-8,2);else E.fillRect(x+w/2-1,y+4,2,h-8);}}
 const hd=H.getImageData(0,0,S,S).data,nc=mkCanvas(S,S),N=nc.getContext('2d'),nd=N.createImageData(S,S),str=o.nstr||2.2;
 for(let y=0;y<S;y++)for(let x=0;x<S;x++){const at=(xx,yy)=>hd[(((yy+S)%S)*S+((xx+S)%S))*4]/255;const dx=(at(x+1,y)-at(x-1,y))*str,dy=(at(x,y+1)-at(x,y-1))*str;
  let nx=-dx,ny=dy,nz=1;const l=Math.hypot(nx,ny,nz);const i=(y*S+x)*4;nd.data[i]=(nx/l*.5+.5)*255;nd.data[i+1]=(ny/l*.5+.5)*255;nd.data[i+2]=(nz/l*.5+.5)*255;nd.data[i+3]=255;}
 N.putImageData(nd,0,0);
 const mk=(c,srgb)=>{const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy());if(srgb)t.encoding=THREE.sRGBEncoding;return t;};
 return{alb:mk(ca,true),nrm:mk(nc,false),emi:mk(ce,true)};}
const TX_SHIP=genPanels(512,{min:26,strips:true,hazard:true,nstr:2.4});
const TX_CAP=genPanels(512,{min:16,win:.4,hazard:true,nstr:2});

/* ---------- 재질 ---------- */
const NS=new THREE.Vector2(.85,.85);
function hullMat(color,tx=TX_SHIP,o={}){return new THREE.MeshStandardMaterial({color,map:tx.alb,normalMap:tx.nrm,normalScale:o.ns||NS,metalness:o.m??.62,roughness:o.r??.4,emissiveMap:o.em?tx.emi:null,emissive:o.em||0x000000,emissiveIntensity:o.ei??1.4});}
const glowM=(c,i=2.4)=>new THREE.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:i,metalness:.1,roughness:.4});
const basicAdd=(c,op=1)=>new THREE.MeshBasicMaterial({color:c,blending:THREE.AdditiveBlending,transparent:true,opacity:op,depthWrite:false,fog:false,side:THREE.DoubleSide});
const M={
 glass:new THREE.MeshStandardMaterial({color:0x061224,emissive:0x1a4aa0,emissiveIntensity:.55,metalness:1,roughness:.04}),
 black:new THREE.MeshStandardMaterial({color:0x08090c,metalness:.5,roughness:.6}),
 metal:new THREE.MeshStandardMaterial({color:0x6a7080,metalness:.9,roughness:.25}),
 eHull:hullMat(0x4a3448,TX_CAP,{em:0xff2a50,ei:1.2}),
 eDark:hullMat(0x241a28,TX_CAP),
 eArm:hullMat(0x6a2a48,TX_SHIP),
 eGlow:glowM(0xff2a6a,2.8),eOrange:glowM(0xff6a10,2.6),eViolet:glowM(0xb04aff,2.8),
 rock:new THREE.MeshStandardMaterial({color:0x5a4e4a,roughness:.95,metalness:.05,flatShading:true}),
 rockHot:new THREE.MeshStandardMaterial({color:0x4a3a34,roughness:.9,flatShading:true,emissive:0xff5010,emissiveIntensity:.25}),
};
const env={};
{const pm=new THREE.PMREMGenerator(R);const es=new THREE.Scene();
 const t=canvasTex(512,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#e0ecff');gr.addColorStop(.42,'#5a4c9e');gr.addColorStop(.55,'#22103a');gr.addColorStop(1,'#04020a');g.fillStyle=gr;g.fillRect(0,0,w,h);
  const s=g.createRadialGradient(w*.7,h*.2,0,w*.7,h*.2,80);s.addColorStop(0,'#fff');s.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=s;g.fillRect(0,0,w,h);
  const p=g.createRadialGradient(w*.2,h*.6,0,w*.2,h*.6,110);p.addColorStop(0,'rgba(255,60,160,.9)');p.addColorStop(1,'rgba(255,60,160,0)');g.fillStyle=p;g.fillRect(0,0,w,h);});
 es.add(new THREE.Mesh(new THREE.SphereGeometry(10,32,16),new THREE.MeshBasicMaterial({map:t,side:THREE.BackSide})));
 scene.environment=pm.fromScene(es,.02).texture;}

/* ---------- 지오메트리 헬퍼 (UV를 실제 크기에 맞춰 패널 밀도 유지) ---------- */
const GC=new Map();
function planeG(w,h){const k=`pl${w}|${h}`;if(!GC.has(k))GC.set(k,new THREE.PlaneGeometry(w,h));return GC.get(k);}
function edgeG(w,h){const k=`ed${w}|${h}`;if(!GC.has(k))GC.set(k,new THREE.EdgesGeometry(new THREE.PlaneGeometry(w,h)));return GC.get(k);}
function cachedG(k,fn){if(!GC.has(k))GC.set(k,fn());return GC.get(k);}
function boxG(w,h,d,t=2){const k=`b${w}|${h}|${d}|${t}`;if(GC.has(k))return GC.get(k);const g=new THREE.BoxGeometry(w,h,d),uv=g.attributes.uv;
 const dm=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]],o=Math.random();for(let f=0;f<6;f++)for(let i=0;i<4;i++){const j=f*4+i;uv.setXY(j,uv.getX(j)*dm[f][0]/t+o,uv.getY(j)*dm[f][1]/t+o);}GC.set(k,g);return g;}
function cylG(rt,rb,h,seg=16,t=2){const k=`c${rt}|${rb}|${h}|${seg}|${t}`;if(GC.has(k))return GC.get(k);const g=new THREE.CylinderGeometry(rt,rb,h,seg),uv=g.attributes.uv,c=TAU*Math.max(rt,rb);for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*c/t,uv.getY(i)*h/t);GC.set(k,g);return g;}
function prismG(pts,depth,bevel=.05,t=2){const ck='p'+pts.join(';')+'|'+depth+'|'+bevel+'|'+t;if(GC.has(ck))return GC.get(ck);const s=new THREE.Shape();pts.forEach((p,i)=>i?s.lineTo(p[0],p[1]):s.moveTo(p[0],p[1]));s.closePath();
 const g=new THREE.ExtrudeGeometry(s,{depth,bevelEnabled:bevel>0,bevelThickness:bevel,bevelSize:bevel,bevelSegments:2,steps:1});const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/t,uv.getY(i)/t);
 g.translate(0,0,-depth/2);g.rotateY(PI/2);GC.set(ck,g);return g;}/* 측면 프로파일 [전방, 높이] → 앞이 -z */
function planG(pts,thick,t=2){const ck='q'+pts.join(';')+'|'+thick+'|'+t;if(GC.has(ck))return GC.get(ck);const s=new THREE.Shape();pts.forEach((p,i)=>i?s.lineTo(p[0],p[1]):s.moveTo(p[0],p[1]));s.closePath();
 const g=new THREE.ExtrudeGeometry(s,{depth:thick,bevelEnabled:true,bevelThickness:thick*.35,bevelSize:thick*.35,bevelSegments:1});const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/t,uv.getY(i)/t);
 g.translate(0,0,-thick/2);g.rotateX(-PI/2);GC.set(ck,g);return g;}/* 평면도 [x, 전방] → 수평 */
const GEO={sph:new THREE.SphereGeometry(1,24,16),oct:new THREE.OctahedronGeometry(1,0),ico:new THREE.IcosahedronGeometry(1,0),ico1:new THREE.IcosahedronGeometry(1,1),
 tor:new THREE.TorusGeometry(1,.06,8,64),torT:new THREE.TorusGeometry(1,.14,10,64),cone:new THREE.ConeGeometry(1,1,12),pyr:new THREE.ConeGeometry(1,1,4).rotateY(PI/4),
 rock:new THREE.DodecahedronGeometry(1,1),disk:new THREE.CircleGeometry(1,24),tetra:new THREE.TetrahedronGeometry(1,0),box:new THREE.BoxGeometry(1,1,1)};
{const p=GEO.rock.attributes.position;for(let i=0;i<p.count;i++){_v.fromBufferAttribute(p,i);_v.multiplyScalar(1+(Math.sin(_v.x*5.1)*Math.cos(_v.y*4.3+_v.z*2.7))*.18);p.setXYZ(i,_v.x,_v.y,_v.z);}GEO.rock.computeVertexNormals();}
function mesh(g,m,x=0,y=0,z=0,rx=0,ry=0,rz=0,s=1){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);if(s!==1)typeof s==='number'?o.scale.setScalar(s):o.scale.set(s[0],s[1],s[2]);return o;}
const B=(w,h,d,m,x,y,z,rx,ry,rz,t)=>mesh(boxG(w,h,d,t),m,x,y,z,rx,ry,rz);
const Cy=(rt,rb,h,m,x,y,z,rx,ry,rz,seg,t)=>mesh(cylG(rt,rb,h,seg,t),m,x,y,z,rx,ry,rz);
const Cz=(rt,rb,h,m,x,y,z,seg,t)=>mesh(cylG(rt,rb,h,seg,t),m,x,y,z,PI/2,0,0);/* 앞(-z)쪽이 rb */
const matCache={};
function glowMat(color,op=1){const k=color+'_'+op;return matCache[k]||(matCache[k]=new THREE.SpriteMaterial({map:glowTex,color,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,opacity:op,fog:false}));}
function glow(color,scale,op=1,own=false){const m=own?new THREE.SpriteMaterial({map:glowTex,color,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,opacity:op,fog:false}):glowMat(color,op);const s=new THREE.Sprite(m);s.scale.set(scale,scale,1);s.userData.base=scale;return s;}

/* ---------- 파티클 (크기·알파 개별) ---------- */
function PSys(max,blend,tex){
 const geo=new THREE.BufferGeometry(),pos=new Float32Array(max*3),col=new Float32Array(max*4),siz=new Float32Array(max);
 for(let i=0;i<max;i++)pos[i*3+2]=1e5;
 geo.setAttribute('position',new THREE.BufferAttribute(pos,3));geo.setAttribute('aCol',new THREE.BufferAttribute(col,4));geo.setAttribute('aSize',new THREE.BufferAttribute(siz,1));
 const mat=new THREE.ShaderMaterial({uniforms:{map:{value:tex},uScale:{value:300}},transparent:true,depthWrite:false,blending:blend,
  vertexShader:'attribute vec4 aCol;attribute float aSize;uniform float uScale;varying vec4 vC;void main(){vC=aCol;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=min(aSize*uScale/max(.1,-mv.z),512.);gl_Position=projectionMatrix*mv;}',
  fragmentShader:'uniform sampler2D map;varying vec4 vC;void main(){vec4 t=texture2D(map,gl_PointCoord);gl_FragColor=vec4(vC.rgb*t.rgb,vC.a*t.a);}'});
 const pts=new THREE.Points(geo,mat);pts.frustumCulled=false;scene.add(pts);
 const add=blend===THREE.AdditiveBlending;
 const vel=new Float32Array(max*3),bc=new Float32Array(max*4),life=new Float32Array(max),ml=new Float32Array(max),drag=new Float32Array(max),s0=new Float32Array(max),s1=new Float32Array(max);let head=0,alive=0;
 return{mat,spawn(x,y,z,vx,vy,vz,r,g,b,l,size,d=1.5,size1,a=1){const i=head;head=(head+1)%max;const k=i*3,c=i*4;pos[k]=x;pos[k+1]=y;pos[k+2]=z;vel[k]=vx;vel[k+1]=vy;vel[k+2]=vz;bc[c]=r;bc[c+1]=g;bc[c+2]=b;bc[c+3]=a;life[i]=l;ml[i]=l;drag[i]=d;s0[i]=size;s1[i]=size1??size*.35;alive=1;},
  update(dt,drift){mat.uniforms.uScale.value=ptScale;if(!alive)return;let any=0;
   for(let i=0;i<max;i++){if(life[i]<=0)continue;any=1;life[i]-=dt;const k=i*3,c=i*4;if(life[i]<=0){col[c+3]=0;col[c]=col[c+1]=col[c+2]=0;pos[k+2]=1e5;continue;}
    const f=Math.max(0,1-drag[i]*dt);vel[k]*=f;vel[k+1]*=f;vel[k+2]*=f;pos[k]+=vel[k]*dt;pos[k+1]+=vel[k+1]*dt;pos[k+2]+=(vel[k+2]+drift)*dt;
    const a=life[i]/ml[i];siz[i]=s1[i]+(s0[i]-s1[i])*a;
    if(add){const f2=a*a;col[c]=bc[c]*f2;col[c+1]=bc[c+1]*f2;col[c+2]=bc[c+2]*f2;col[c+3]=1;}else{col[c]=bc[c];col[c+1]=bc[c+1];col[c+2]=bc[c+2];col[c+3]=bc[c+3]*Math.min(1,(1-a)*6)*a;}}
   if(!any)alive=0;geo.attributes.position.needsUpdate=true;geo.attributes.aCol.needsUpdate=true;geo.attributes.aSize.needsUpdate=true;}};}
const sparks=PSys(5000,THREE.AdditiveBlending,glowTex),fire=PSys(1800,THREE.AdditiveBlending,glowTex),smoke=PSys(700,THREE.NormalBlending,smokeTex);

/* 충격파 링 / 플레어 / 파편 */
const rings=[];let ringI=0;{const g=new THREE.RingGeometry(.86,1,72);for(let i=0;i<32;i++){const m=new THREE.Mesh(g,basicAdd(0xffffff));m.visible=false;scene.add(m);rings.push({m,t:0,d:1,s:1});}}
function ring(x,y,z,size,color=0xffaa66,dur=.55,flat=false){const r=rings[ringI++%rings.length];r.m.position.set(x,y,z);r.m.rotation.set(flat?-PI/2:0,0,0);r.m.material.color.setHex(color);r.m.visible=true;r.t=0;r.d=dur;r.s=size*5;}
const flares=[];let flareI=0;for(let i=0;i<16;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:flareTex,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false}));s.visible=false;scene.add(s);flares.push({s,t:0,d:.4,w:1});}
function flare(x,y,z,w,color=0xffd0a0,d=.35){const f=flares[flareI++%flares.length];f.s.position.set(x,y,z);f.s.material.color.setHex(color);f.s.visible=true;f.t=0;f.d=d;f.w=w;}
const debris=[];let debI=0;{const gs=[GEO.tetra,boxG(1,.4,.7),GEO.oct];for(let i=0;i<70;i++){const m=new THREE.Mesh(gs[i%3],i%2?M.eDark:M.metal);m.visible=false;scene.add(m);debris.push({m,v:V3(),w:V3(),t:0});}}
function spawnDebris(x,y,z,n,size){for(let i=0;i<n;i++){const d=debris[debI++%debris.length];d.m.visible=true;d.m.position.set(x,y,z);d.m.scale.setScalar(size*rnd(.15,.45));rndDir(d.v).multiplyScalar(rnd(6,16)*Math.sqrt(size));d.w.set(rnd(-8,8),rnd(-8,8),rnd(-8,8));d.t=rnd(.8,1.6);}}
function updateFX(dt,drift){
 sparks.update(dt,drift);fire.update(dt,drift*1.1);smoke.update(dt,drift*1.2);
 for(const r of rings){if(!r.m.visible)continue;r.t+=dt;const k=r.t/r.d;if(k>=1){r.m.visible=false;continue;}r.m.scale.setScalar(.2+k*r.s);r.m.material.opacity=(1-k)**1.6;}
 for(const f of flares){if(!f.s.visible)continue;f.t+=dt;const k=f.t/f.d;if(k>=1){f.s.visible=false;continue;}const a=1-k;f.s.scale.set(f.w*(1+k*.6),f.w*.18*a,1);f.s.material.opacity=a;}
 for(const d of debris){if(!d.m.visible)continue;d.t-=dt;if(d.t<=0){d.m.visible=false;continue;}d.m.position.addScaledVector(d.v,dt);d.m.position.z+=drift*dt;d.m.rotation.x+=d.w.x*dt;d.m.rotation.y+=d.w.y*dt;if(Math.random()<.5)fire.spawn(d.m.position.x,d.m.position.y,d.m.position.z,0,0,0,1.2,.5,.15,.35,.9,0);}
 flashL.intensity*=Math.pow(.015,dt);}

/* ---------- 엔진 트레일 리본 ---------- */
class Trail{constructor(n,w,color,op=1){this.n=n;this.w=w;this.c=new THREE.Color(color);this.op=op;this.p=[];for(let i=0;i<n;i++)this.p.push(V3());this.init=false;
 const g=new THREE.BufferGeometry();this.pos=new Float32Array(n*2*3);this.col=new Float32Array(n*2*3);g.setAttribute('position',new THREE.BufferAttribute(this.pos,3));g.setAttribute('color',new THREE.BufferAttribute(this.col,3));
 const idx=[];for(let i=0;i<n-1;i++){const a=i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2);}g.setIndex(idx);
 this.mesh=new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,side:THREE.DoubleSide,fog:false}));this.mesh.frustumCulled=false;scene.add(this.mesh);}
 update(head,drift,dt,k=1){const p=this.p;if(!this.init){p.forEach(q=>q.copy(head));this.init=true;}
  for(let i=this.n-1;i>0;i--){p[i].copy(p[i-1]);p[i].z+=drift*dt;}p[0].copy(head);
  for(let i=0;i<this.n;i++){const t=i/(this.n-1),w=this.w*(1-t*.9),f=(1-t)**2.2*k*this.op,j=i*6;
   this.pos[j]=p[i].x-w;this.pos[j+1]=p[i].y;this.pos[j+2]=p[i].z;this.pos[j+3]=p[i].x+w;this.pos[j+4]=p[i].y;this.pos[j+5]=p[i].z;
   for(let s=0;s<2;s++){this.col[j+s*3]=this.c.r*f;this.col[j+s*3+1]=this.c.g*f;this.col[j+s*3+2]=this.c.b*f;}}
  this.mesh.geometry.attributes.position.needsUpdate=true;this.mesh.geometry.attributes.color.needsUpdate=true;}
 reset(){this.init=false;}dispose(){scene.remove(this.mesh);this.mesh.geometry.dispose();this.mesh.material.dispose();}}

let shakeA=0,fovKick=0,flashA=0,hurtA=0,caKick=0;
function shake(a){shakeA=Math.min(1.8,Math.max(shakeA,a));}
function flash(a){flashA=Math.max(flashA,a);}
