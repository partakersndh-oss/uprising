/* 오버드라이브 아마다 v18.6 — 크리스탈 전용 기체·무기·강화
   기체: 세라프(성광 방벽) · 녹스(공허 흡수)   무기: 프리즘 스플리터 · 스텔라 랜스
   강화: 결정 장갑 · 프리즘 증폭기 · 오버드라이브 점화 · 황금 수집기 · 피닉스 코어
   외관: 무지갯빛 간섭 재질 · 빛의 날개/초승달 칼날 · 전용 오라·탄 궤적 · 격납고/상점 3D 썸네일 */
'use strict';
/* ================= 3D 썸네일 렌더러 (도감·상점·격납고 공용) ================= */
const THUMB={sc:new THREE.Scene(),cam:new THREE.PerspectiveCamera(28,4/3,.1,8000),rt:null,cache:{},q:[],busy:false,
 init(){if(this.rt)return;const s=this.sc;s.add(new THREE.HemisphereLight(0xdfeaff,0x24203a,1.9));const k=new THREE.DirectionalLight(0xffffff,3.2);k.position.set(6,9,5);s.add(k);
  const r=new THREE.DirectionalLight(0x90a8ff,1.7);r.position.set(-7,2,-9);s.add(r);const f=new THREE.DirectionalLight(0xffd8b0,.7);f.position.set(0,-6,4);s.add(f);
  this.rt=new THREE.WebGLRenderTarget(16,16,{depthBuffer:true});if(R.outputEncoding===THREE.sRGBEncoding)this.rt.texture.encoding=THREE.sRGBEncoding;},
 frame(obj,dir){const box=meshBox(obj),c=box.getCenter(new THREE.Vector3()),sz=box.getSize(new THREE.Vector3());const cam=this.cam;
  const r=Math.max(sz.x*.5,sz.y*.8,sz.z*.42)||1;const d=(r/Math.tan(cam.fov*PI/360))*1.02;const v=new THREE.Vector3(...(dir||[1,.55,-1.1])).normalize();
  cam.position.copy(c).addScaledVector(v,d);cam.near=d*.02;cam.far=d*6;cam.updateProjectionMatrix();cam.lookAt(c);},
 draw(obj,w,h,o={}){this.init();const ss=o.ss||2,W=w*ss,H=h*ss;this.rt.setSize(W,H);this.cam.aspect=w/h;
  const sc=this.sc;sc.environment=scene.environment||null;sc.add(obj);obj.updateMatrixWorld(true);if(!o.keepCam)this.frame(obj,o.dir);
  const hidden=[];if(o.lock)obj.traverse(x=>{if((x.isSprite||x.isPoints||x.isLine)&&x.visible){x.visible=false;hidden.push(x);}});
  const ov=o.lock?(this.lockM||(this.lockM=new THREE.MeshBasicMaterial({color:0x223650}))):null;sc.overrideMaterial=ov;
  const pr=R.getRenderTarget(),cc=R.getClearColor(new THREE.Color()),ca=R.getClearAlpha(),ac=R.autoClear,sci=R.getScissorTest&&R.getScissorTest();
  if(R.setScissorTest)R.setScissorTest(false);R.setRenderTarget(this.rt);R.setClearColor(0x000000,0);R.autoClear=true;R.clear(true,true,true);R.render(sc,this.cam);
  const buf=new Uint8Array(W*H*4);R.readRenderTargetPixels(this.rt,0,0,W,H,buf);R.setRenderTarget(pr);R.setClearColor(cc,ca);R.autoClear=ac;if(R.setScissorTest&&sci)R.setScissorTest(true);
  sc.overrideMaterial=null;hidden.forEach(x=>x.visible=true);sc.remove(obj);
  for(let i=0;i<buf.length;i+=4){const m=Math.max(buf[i],buf[i+1],buf[i+2]);if(buf[i+3]<m)buf[i+3]=m;}
  const big=o.big||(this._big=this._big||document.createElement('canvas'));big.width=W;big.height=H;const bx=big.getContext('2d');const id=bx.createImageData(W,H);
  for(let y=0;y<H;y++)id.data.set(buf.subarray((H-1-y)*W*4,(H-y)*W*4),y*W*4);bx.putImageData(id,0,0);
  const out=o.out||document.createElement('canvas');out.width=w;out.height=h;const ox=out.getContext('2d');ox.clearRect(0,0,w,h);ox.imageSmoothingQuality='high';ox.drawImage(big,0,0,w,h);return out;},
 /* 비동기 캐시: 한 프레임에 하나씩 */
 get(key,build,o={}){if(this.cache[key])return Promise.resolve(this.cache[key]);return new Promise(res=>{this.q.push({key,build,o,res});this.pump();});},
 pump(){if(this.busy||!this.q.length)return;this.busy=true;requestAnimationFrame(()=>{const j=this.q.shift();let url='';
  try{if(this.cache[j.key])url=this.cache[j.key];else{const n0=scene.children.length;const obj=j.build();for(let i=scene.children.length-1;i>=n0;i--)scene.remove(scene.children[i]);
    if(obj){url=this.draw(obj,j.o.w||320,j.o.h||240,j.o).toDataURL('image/png');disposeThumb(obj);}this.cache[j.key]=url;}}catch(e){console.warn('thumb',j.key,e);}
  j.res(url);this.busy=false;this.pump();});}};
const GEO_SET=new Set(Object.values(GEO));
function meshBox(o){o.updateMatrixWorld(true);const box=new THREE.Box3(),b=new THREE.Box3();o.traverse(x=>{if(!x.isMesh||!x.visible||!x.geometry)return;const m=x.material;if(m&&m.blending===THREE.AdditiveBlending&&x.geometry.type!=='TorusGeometry')return;if(!x.geometry.boundingBox)x.geometry.computeBoundingBox();b.copy(x.geometry.boundingBox).applyMatrix4(x.matrixWorld);box.union(b);});if(box.isEmpty())box.setFromObject(o);return box;}
function disposeThumb(o){o.traverse(x=>{if(x.geometry&&!GEO_SET.has(x.geometry)&&!(typeof BAKE_CACHE!=='undefined'&&[...BAKE_CACHE.values()].includes(x.geometry)))x.geometry.dispose();});}

/* ================= 무지갯빛 간섭 재질 ================= */
const IRI={t:{value:0}};let iriN=0;
function iriMat(color,o={}){const m=hullMat(color,TX_SHIP,{em:o.em||0x000000,ei:o.ei??1.4,m:o.m??.88,r:o.r??.2});const id=++iriN;
 m.onBeforeCompile=sh=>{sh.uniforms.uT=IRI.t;sh.uniforms.uIC={value:new THREE.Color(o.tint??0xffffff)};sh.uniforms.uII={value:o.ii??1.3};sh.uniforms.uIP={value:o.ip??2.2};
  sh.fragmentShader='uniform float uT;uniform vec3 uIC;uniform float uII;uniform float uIP;\n'+sh.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
  {vec3 vd=normalize(vViewPosition);float fr=pow(1.0-clamp(abs(dot(normal,vd)),0.0,1.0),uIP);
   vec3 iri=0.5+0.5*cos(6.2832*(vec3(0.0,0.33,0.67)+fr*1.4+uT*0.09+vViewPosition.y*0.05+vViewPosition.x*0.035));
   totalEmissiveRadiance+=iri*uIC*fr*uII;
   float sc=smoothstep(0.986,1.0,sin(vViewPosition.y*1.6+vViewPosition.x*0.55-uT*2.4));totalEmissiveRadiance+=uIC*sc*0.4;}`);};
 m.customProgramCacheKey=()=>'iri'+id;return m;}
function gradTex(c0,c1){return canvasTex(32,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.18,c1);gr.addColorStop(.6,c0);gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,w,h);
 const gx=g.createLinearGradient(0,0,w,0);gx.addColorStop(0,'rgba(0,0,0,.85)');gx.addColorStop(.5,'rgba(0,0,0,0)');gx.addColorStop(1,'rgba(0,0,0,.85)');g.globalCompositeOperation='destination-out';g.fillStyle=gx;g.fillRect(0,0,w,h);});}
const featherM=new THREE.MeshBasicMaterial({map:gradTex('rgba(255,236,170,1)','rgba(170,240,255,1)'),blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,side:THREE.DoubleSide,fog:false});
const voidBladeM=new THREE.MeshBasicMaterial({map:gradTex('rgba(190,90,255,1)','rgba(80,230,255,1)'),blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,side:THREE.DoubleSide,fog:false});

/* ================= 크리스탈 전용 기체 ================= */
FRAMES.seraph={name:'세라프',role:'성광 수호형',desc:'9초마다 성광 방벽 충전 — 피격 1회를 완전히 막음 · 빛의 날개',spd:16.5,shield:130,hull:0xf3efe6,dark:0x4a3a1c,accent:0xffe2a0,prem:true,cost:1200,base:'falcon',
 tint:0xfff4e0,ability:'성광 방벽: 9초마다 충전되어 피격 1회를 완전히 무효화 (큰 공격은 절반)'};
FRAMES.nox={name:'녹스',role:'공허 포식형',desc:'적 탄을 스치면 실드 회복 · 18회 스치면 공허 폭발 · 초승달 칼날',spd:19,shield:100,hull:0x1a1624,dark:0x0a0810,accent:0xb45cff,prem:true,cost:1500,base:'lancer',
 tint:0xa070ff,ability:'공허 흡수: 적 탄을 아슬아슬하게 스치면 실드 +1 · 18회마다 주변 탄 소거 + 공허 폭발'};
FRAME_COST.seraph=FRAME_COST.nox=Infinity;
const PREM_FR=['seraph','nox'];
function premMats(f,wing){const F=FRAMES[f];if(f==='seraph')return{H:iriMat(0xfffaf0,{em:0xffe6b0,ei:1.1,tint:0xfff0d8,ii:wing?.55:.75,ip:2.6,m:.55,r:.28}),D:iriMat(0xd8a640,{em:0xffc860,ei:1.6,tint:0xffd890,ii:.5,m:1,r:.22}),T:glowM(0xfff0c0,2.8),acc:F.accent};
 return{H:iriMat(0x110e18,{em:0xb45cff,ei:2.2,tint:0x7a30ff,ii:wing?.4:.55,ip:4.5,m:.3,r:.45}),D:iriMat(0x050408,{em:0x7050ff,ei:1.6,tint:0x40d8ff,ii:.35,ip:4.5,m:.3,r:.5}),T:glowM(0xd090ff,4.6),acc:F.accent};}
const PMAT={};const pm=(f,w)=>PMAT[f+(w?'w':'')]||(PMAT[f+(w?'w':'')]=premMats(f,w));
let NODEC=false;{const _dec=decorate;decorate=function(g,t,f){if(NODEC||f==='seraph'||f==='nox')return;return _dec.apply(this,arguments);};}
const PREMV=[];
PREM_FR.forEach(f=>{SHIP_EXT[f]=function(t,w){const base=FRAMES[f].base,k=base+(w?'w':''),old=shipMats[k];shipMats[k]=pm(f,w);NODEC=true;let g;
 try{g=buildShip(base,t,w);}finally{NODEC=false;if(old)shipMats[k]=old;else delete shipMats[k];}g.userData.frame=f;premDecor(g,f,t,w);return g;};});
function featherTex(c0,c1){return canvasTex(256,64,(g,w,h)=>{const gr=g.createLinearGradient(0,0,w,0);gr.addColorStop(0,c0);gr.addColorStop(.55,c1);gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;
 g.beginPath();g.moveTo(0,h*.3);g.quadraticCurveTo(w*.55,h*.02,w,h*.48);g.quadraticCurveTo(w*.55,h*.98,0,h*.7);g.closePath();g.fill();
 g.strokeStyle='rgba(255,255,255,.95)';g.lineWidth=3;g.beginPath();g.moveTo(0,h*.5);g.lineTo(w*.92,h*.48);g.stroke();
 g.globalCompositeOperation='destination-out';for(let x=30;x<w;x+=26){g.fillStyle='rgba(0,0,0,.55)';g.fillRect(x,0,3,h);}});}
const featherM2=new THREE.MeshBasicMaterial({map:featherTex('rgba(255,244,200,1)','rgba(150,235,255,.9)'),blending:THREE.AdditiveBlending,transparent:true,opacity:.62,depthWrite:false,side:THREE.DoubleSide,fog:false});
const voidM2=new THREE.MeshBasicMaterial({map:featherTex('rgba(200,110,255,1)','rgba(70,220,255,.85)'),blending:THREE.AdditiveBlending,transparent:true,opacity:.8,depthWrite:false,side:THREE.DoubleSide,fog:false});
function premDecor(g,f,t,w){const s=1/g.scale.x;const box=meshBox(g);const W=(box.max.x-box.min.x)*s/2,Lz=(box.max.z-box.min.z)*s,zc=(box.max.z+box.min.z)/2*s,top=box.max.y*s;
 const px={f,t,w,parts:[],orbs:[],feathers:[],ph:Math.random()*9};g.userData.prem=px;
 const wingG=(len,ht,mat)=>{const ge=new THREE.PlaneGeometry(len,ht);ge.translate(len/2,0,0);return new THREE.Mesh(ge,mat);};
 if(f==='seraph'){
  const n=w?2:(t>=3?3:2);for(let i=0;i<n;i++)for(const sd of[-1,1]){const len=W*(w?1.1:1.35)*(1-i*.12),ht=W*(w?.32:.4)*(1-i*.15);const m=wingG(len,ht,featherM2);
   const piv=new THREE.Group();piv.position.set(sd*W*.18,top*.55+i*.05,zc+Lz*(.05+i*.12));m.scale.x=sd;piv.add(m);
   const rz=sd*(.38+i*.3),ry=-sd*(.32+i*.18);piv.rotation.set(0,ry,rz);piv.userData={sd,i,rz};g.add(piv);px.feathers.push(piv);}
  if(t>=2||w){const halo=new THREE.Group();const h1=new THREE.Mesh(new THREE.TorusGeometry(1,.05,6,72),basicAdd(0xffe2a0,.7)),h2=new THREE.Mesh(new THREE.TorusGeometry(.82,.018,4,72),basicAdd(0xffffff,.5));halo.add(h1,h2);
   for(let k=0;k<6;k++){const r=new THREE.Mesh(new THREE.OctahedronGeometry(.08),basicAdd(0xfff6d0,1));const a=k/6*TAU;r.position.set(Math.cos(a),Math.sin(a),0);r.scale.set(1,1,2);halo.add(r);}
   halo.scale.setScalar(W*(w?.2:.24));halo.position.set(0,top+W*(w?.14:.18),zc+Lz*.3);halo.rotation.x=-1.05;g.add(halo);px.halo=halo;}
  if(!w&&t>=3){for(let k=0;k<4;k++){const o=new THREE.Mesh(new THREE.OctahedronGeometry(.14),iriMat(0xffffff,{em:0xbff6ff,ei:2.4,ii:1.6}));o.scale.set(.7,1.6,.7);g.add(o);px.orbs.push(o);}}
  if(!w){const au=glow(0xffe8b0,W*2.2,.2,true);au.position.set(0,top*.3,zc);g.add(au);px.aura=au;}
 }else{
  const n=w?1:(t>=3?2:1);for(let i=0;i<n;i++)for(const sd of[-1,1]){const len=W*(w?1.05:1.3)*(1-i*.2),ht=W*(w?.3:.36);const m=wingG(len,ht,voidM2);const piv=new THREE.Group();
   piv.position.set(sd*W*.25,-top*.05-i*.12,zc-Lz*(.08-i*.2));m.scale.x=sd;piv.add(m);const rz=-sd*(.12+i*.28),ry=sd*(.55+i*.25);piv.rotation.set(0,ry,rz);piv.userData={sd,i,rz};g.add(piv);px.feathers.push(piv);}
  if(!w)for(const sd of[-1,1]){const c=new THREE.Mesh(new THREE.TorusGeometry(W*.42,.07,5,40,PI*.9),basicAdd(0xd8a0ff,1));c.position.set(sd*W*.55,0,zc+Lz*.05);c.rotation.set(-PI/2,0,sd>0?PI*.55:PI*.55+PI*-.0+PI*.0-PI*.9+PI);g.add(c);
   const sp=new THREE.Mesh(new THREE.ConeGeometry(.07,W*.42,6),pm('nox',w).T);sp.position.set(sd*W*1.0,0,zc-Lz*.08);sp.rotation.set(-PI/2,0,0);g.add(sp);}
  const core=new THREE.Group();const cr=new THREE.Mesh(new THREE.OctahedronGeometry(1),glowM(0xb45cff,3.6));cr.scale.set(.55,.55,1.5);core.add(cr);const rim=glow(0xb45cff,3.2,.85,true);core.add(rim);
  const rr=new THREE.Mesh(new THREE.TorusGeometry(1.1,.07,4,48),basicAdd(0x80f0ff,.95));core.add(rr);core.scale.setScalar(W*(w?.1:.13));core.position.set(0,top*.9,zc+Lz*.1);g.add(core);px.halo=core;px.ring=rr;
  if(!w&&t>=3){for(let k=0;k<3;k++){const o=glow(0xc070ff,.6,1,true);g.add(o);px.orbs.push(o);}}if(!w){const au=glow(0x7a30ff,W*2.4,.16,true);au.position.set(0,0,zc);g.add(au);px.aura=au;}}
 px.W=W;px.zc=zc;px.top=top;PREMV.push(g);if(PREMV.length>60){for(let i=PREMV.length-1;i>=0;i--)if(!PREMV[i].parent)PREMV.splice(i,1);}}
function animPrem(d){IRI.t.value+=d;for(let i=PREMV.length-1;i>=0;i--){const g=PREMV[i];if(!g.parent){if(PREMV.length>30)PREMV.splice(i,1);continue;}const x=g.userData.prem;if(!x)continue;x.ph+=d;const t=x.ph;
 if(x.f==='seraph'){x.feathers.forEach(p=>{const u=p.userData;p.rotation.z=u.rz+u.sd*Math.sin(t*2.2+u.i*.7)*.14;});if(x.halo){x.halo.rotation.z+=d*.6;x.halo.children[0].material.opacity=.5+.15*Math.sin(t*4);}
  x.orbs.forEach((o,k)=>{const a=t*1.6+k*TAU/4;o.position.set(Math.cos(a)*x.W*1.1,Math.sin(a*1.3)*x.W*.18+x.top*.4,x.zc+Math.sin(a)*x.W*.7);o.rotation.y+=d*3;});
  if(x.aura)x.aura.material.opacity=.16+.07*Math.sin(t*2.5);}
 else{if(x.ring){x.ring.rotation.z+=d*2.4;x.ring.rotation.x=1.2+Math.sin(t*1.3)*.3;}if(x.halo)x.halo.children[0].rotation.z+=d*1.5;x.feathers.forEach(p=>{const u=p.userData;p.rotation.z=u.rz+u.sd*Math.sin(t*3.1+u.i)*.06;});x.orbs.forEach((o,k)=>{const a=-t*2.2+k*TAU/3;o.position.set(Math.cos(a)*x.W*.95,x.top*.2+Math.sin(a*2)*.25,x.zc+Math.sin(a)*x.W*.8);o.scale.setScalar(.55+.25*Math.sin(t*6+k));});
  if(x.aura)x.aura.material.opacity=.12+.08*Math.sin(t*3.3);}}}

/* ---------- 기체 능력 ---------- */
const aegisB=new THREE.Mesh(new THREE.IcosahedronGeometry(2.3,1),new THREE.MeshBasicMaterial({color:0xffe6a0,wireframe:true,transparent:true,opacity:.3,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));aegisB.visible=false;P.grp.add(aegisB);
const aegisG=glow(0xffe6a0,6,.25,true);aegisG.visible=false;P.grp.add(aegisG);
{const _nr=newRun;newRun=function(){_nr.apply(this,arguments);P.aegis=P.frame==='seraph';P.aegisT=0;P.voidC=0;applyCUP();};}
{const _h=hurt;hurt=function(dmg){if(P.frame==='seraph'&&P.aegis&&P.inv<=0&&P.alive&&state==='play'&&!(run&&run.god)){P.aegis=false;P.aegisT=9;
  ring(P.x,P.y,0,2.4,0xffe6a0,.5);ring(P.x,P.y,0,3.4,0xffffff,.4);flare(P.x,P.y,0,10,0xffe6a0,.3);for(let i=0;i<14;i++){rndDir(_v);sparks.spawn(P.x+_v.x*2.2,P.y+_v.y*2.2,_v.z*2.2,_v.x*10,_v.y*10,_v.z*10,1.8,1.5,.8,.4,.7,2);}
  vo('sine',880,1760,.25,.06,{rev:.6});vo('triangle',1320,1320,.35,.03,{rev:.7});P.inv=.6;
  if(dmg>=P.maxShield*.3)return _h.call(this,dmg*.5);return;}
 return _h.apply(this,arguments);};}
function voidBurst(){const x=P.x,y=P.y,R0=13;P.voidC=0;for(let k=0;k<3;k++)ring(x,y,0,(R0*(.45+k*.25))/4,k%2?0x80f0ff:0xb45cff,.5+k*.12);flare(x,y,0,16,0xb45cff,.35);shake(.5);
 for(let i=0;i<40;i++){const a=rnd(0,TAU);sparks.spawn(x,y,0,Math.cos(a)*28,Math.sin(a)*20,rnd(-8,8),1.2,.5,2,.5,.9,1.5);}
 for(const b of ebs)if(b.on&&Math.hypot(b.s.position.x-x,b.s.position.y-y,b.s.position.z)<R0){b.on=false;b.s.visible=false;}
 const dm=70+P.tier*20;for(const t of targetsList()){const p=tpos(t);if(Math.hypot(p.x-x,p.y-y,p.z*.5)<R0+t.r)damageTarget(t,dm,p.x,p.y,p.z);}
 vo('sine',90,40,.9,.2,{rev:.6});vo('sawtooth',600,80,.5,.05,{lp:2400,rev:.5});if(typeof pop==='function')pop(x,y+2.2,0,'공허 폭발','#d0a0ff');}
function premAbility(d){const pr=P.frame==='seraph'||P.frame==='nox',play=state==='play'&&run&&P.alive;
 aegisB.visible=aegisG.visible=play&&P.frame==='seraph'&&!!P.aegis;
 if(!play||!pr)return;const x=P.x,y=P.y;
 if(P.frame==='seraph'){if(!P.aegis){P.aegisT-=d;if(P.aegisT<=0){P.aegis=true;ring(x,y,0,1.8,0xffe6a0,.4);vo('sine',660,1320,.2,.03);}}else{aegisB.rotation.y+=d*.8;aegisB.rotation.x+=d*.3;aegisB.material.opacity=.22+.12*Math.sin(clock*5);}
  if(Math.random()<.7){const sd=Math.random()<.5?-1:1;sparks.spawn(x+sd*rnd(1.2,2.4),y+rnd(.2,1),rnd(.5,1.5),sd*rnd(1,3),rnd(-.5,1.5),rnd(14,24),1.8,1.55,.9,rnd(.35,.6),rnd(.35,.6),1.2);}}
 else{for(const b of ebs){if(!b.on){b.gz=false;continue;}if(b.gz)continue;const q=b.s.position;if(Math.abs(q.z)>3.2)continue;const dd=Math.hypot(q.x-x,q.y-y);if(dd<2.3&&dd>.85){b.gz=true;P.shield=Math.min(P.maxShield,P.shield+1);P.voidC=(P.voidC||0)+1;
   for(let k=0;k<4;k++)sparks.spawn(q.x,q.y,q.z,rnd(-4,4),rnd(-4,4),rnd(2,8),1.1,.45,2,.3,.5,2);if(P.voidC>=18)voidBurst();}}
  if(Math.random()<.8){const sd=Math.random()<.5?-1:1;sparks.spawn(x+sd*rnd(1,2.2),y+rnd(-.3,.4),rnd(.5,1.5),sd*rnd(.5,2),rnd(-.5,.5),rnd(16,26),.9,.35,1.9,rnd(.3,.55),rnd(.4,.7),1);}
  if(Math.random()<.12)smoke.spawn(x+rnd(-1,1),y,1.5,rnd(-1,1),rnd(-.5,.5),18,.1,.04,.18,1.1,1.6,1,4,.35);}}
{const _u=updateHUD;updateHUD=function(){_u.apply(this,arguments);const s=$('subs');if(!s||!run)return;if(P.frame==='seraph')s.textContent+=P.aegis?' · 성광 방벽 준비':` · 방벽 ${Math.max(0,P.aegisT).toFixed(1)}초`;else if(P.frame==='nox')s.textContent+=` · 공허 ${P.voidC||0}/18`;};}

/* ================= 크리스탈 전용 무기 ================= */
WEAPONS.prism={name:'프리즘 스플리터',desc:'결정탄이 명중하면 무지개 5갈래로 분열 · 뒤의 적까지 관통',cost:Infinity,col:'#bff6ff',prem:true,crys:900};
WEAPONS.stellar={name:'스텔라 랜스',desc:'무한 관통 성광 투창 + 날개 끝 별빛 연사 · 착탄 시 성폭',cost:Infinity,col:'#ffe6a0',prem:true,crys:1100};
WD.prism={tag:'분광 분열형 · 크리스탈',st:[5,4,4,4],sp:'명중 시 무지개 5갈래 분열 · 후방 적 관통',leg:'오로라 캐스케이드',legSp:'7갈래 분열 + 2차 분열',c:0xbff6ff};
WD.stellar={tag:'성광 투창형 · 크리스탈',st:[4,3,5,5],sp:'무한 관통 투창 + 별빛 연사 · 착탄 성폭',leg:'갤럭틱 저지먼트',legSp:'3연 투창 + 천공의 낙뢰',c:0xffe6a0};
const PREM_WP=['prism','stellar'];
PBG.pz=new THREE.OctahedronGeometry(.34);PBG.pz.scale(1,1,3.4);PBM.pz=basicAdd(0xeaffff);
{const sg=new THREE.BoxGeometry(.11,.11,2.4);const RC=[0xff5a7a,0xffa040,0xfff060,0x60ff9a,0x50c8ff,0xb070ff];RC.forEach((c,i)=>{PBG['p'+i]=sg;PBM['p'+i]=basicAdd(c);});}
PBG.sl=new THREE.CylinderGeometry(.06,.2,7.5,6);PBG.sl.rotateX(-PI/2);PBM.sl=basicAdd(0xfff4c8);PBG.sn=new THREE.BoxGeometry(.08,.08,1.8);PBM.sn=basicAdd(0xffd870);
const RAINB=[[2,.5,.7],[2,1.1,.3],[1.8,1.8,.4],[.5,2,.9],[.4,1.4,2],[1.3,.6,2]];
function prismSplit(hx,hy,hz,dmg,n,gen,leg){for(let i=0;i<n;i++){const k=i-(n-1)/2,vx=k*(gen?7:9.5),vy=Math.sin(i*2.3)*2.6;const b=firePB('p'+(i%6),hx,hy,hz-1.4,vx,vy,dmg,gen?0:1,-175);
  if(b&&leg&&!gen)b.onHit=(t,x,y,z)=>prismSplit(x,y,z,dmg*.55,2,1,false);}
 for(let i=0;i<(lowQ?4:9);i++){const c=RAINB[i%6];sparks.spawn(hx,hy,hz,rnd(-9,9),rnd(-9,9),rnd(-9,4),c[0],c[1],c[2],.3,.55,2);}if(!gen)ring(hx,hy,hz,.45,0xffffff,.22);}
FIRE.prism=function(s,d,m){s.t-=d;if(s.t>0)return;const L=LV(s),x=P.x,y=P.y,dmg=(1.55+L*.34)*TB()*LM(s)*m;s.t=Math.max(.12,.21-L*.008);
 const core=(px,vx,dm)=>{const b=firePB('pz',px,y,-1.8,vx,0,dm,0,-195);if(b)b.onHit=(t,hx,hy,hz)=>prismSplit(hx,hy,hz,dm*.42,s.leg?7:5,0,s.leg);};
 core(x,0,dmg);if(L>=4||s.leg){core(x-1.1,-2.4,dmg*.7);core(x+1.1,2.4,dmg*.7);}if(L>=8&&P.tier>=2){core(x-2,-6,dmg*.5);core(x+2,6,dmg*.5);}
 if(throttle('pzs',70)){vo('triangle',2400,3600,.07,.025,{pan:panX(x)});vo('sine',1200,1800,.09,.02,{pan:panX(x)});}};
FIRE.stellar=function(s,d,m){s.t-=d;s.nt=(s.nt||0)-d;const L=LV(s),x=P.x,y=P.y;
 if(s.nt<=0){s.nt=Math.max(.075,.14-L*.005);s.sd=-(s.sd||1);firePB('sn',x+s.sd*1.5,y-.05,-1,0,0,(.55+L*.1)*TB()*LM(s)*m,0,-250);}
 if(s.t>0)return;s.t=Math.max(.42,.72-L*.026);const dm=(30+L*8.2)*TB()*LM(s)*m;
 const spear=(vx,dd)=>{const b=firePB('sl',x,y,-2.2,vx,0,dd,40,-340);if(!b)return;b.ap=1.6;b.onHit=(t,hx,hy,hz)=>{if(clock-(b.lb||0)<.06)return;b.lb=clock;ring(hx,hy,hz,.55,0xffe6a0,.3);
   for(let i=0;i<(lowQ?4:8);i++){const a=i/8*TAU;sparks.spawn(hx,hy,hz,Math.cos(a)*12,Math.sin(a)*12,rnd(-4,4),2,1.7,.9,.35,.6,2);}
   for(const u of targetsList()){if(u===t)continue;const q=tpos(u);if(q.distanceTo(_v.set(hx,hy,hz))<3.4)damageTarget(u,dd*.3,q.x,q.y,q.z,true);}
   if(s.leg&&Math.random()<.5){boltLine(hx+rnd(-1,1),hy+20,hz-6,hx,hy,hz,1.2);damageTarget(t,dd*.5,hx,hy,hz);}};};
 spear(0,dm);if(s.leg){spear(-5,dm*.75);spear(5,dm*.75);}
 flare(x,y,-2,6,0xffe6a0,.15);vo('sawtooth',1400,260,.2,.045,{pan:panX(x),lp:4200});vo('triangle',1760,2640,.22,.025,{pan:panX(x),rev:.5});};
Object.assign(WB,{prism:.87,stellar:.6});Object.assign(LB,{prism:.62,stellar:.66});
function premTrails(){let n=0;for(const b of pbs){if(!b.on)continue;const t=b.type;if(t!=='pz'&&t!=='sl')continue;if(++n>36)break;const p=b.m.position;
 if(t==='pz'){b.m.rotation.z+=.3;const c=RAINB[(Math.random()*6)|0];sparks.spawn(p.x,p.y,p.z+1,rnd(-1,1),rnd(-1,1),rnd(6,14),c[0],c[1],c[2],.18,.32,1);}
 else{sparks.spawn(p.x+rnd(-.15,.15),p.y+rnd(-.15,.15),p.z+3,rnd(-1.5,1.5),rnd(-1.5,1.5),rnd(10,20),2,1.6,.8,.22,.45,1);}}}
/* 런 중 무기 게이트·카드에서 크리스탈 무기가 공짜로 나오지 않게 */
if(typeof anyWeapon==='function'){anyWeapon=function(){const ws=Object.keys(WEAPONS).filter(w=>w!==P.weapon&&(!WEAPONS[w].prem||save.weapons[w]));return pick(ws);};}

/* ================= 크리스탈 강화 ================= */
const CUPG=[
 {k:'cArmor',n:'결정 장갑',d:l=>`최대 실드 +${l*6}%`,max:5,c:l=>120+l*80},
 {k:'cAmp',n:'프리즘 증폭기',d:l=>`모든 공격 피해 +${l*5}%`,max:5,c:l=>150+l*100},
 {k:'cStart',n:'오버드라이브 점화',d:l=>`출격 시 무기 Lv +${l} · 폭탄 +${l}`,max:3,c:l=>200+l*150},
 {k:'cGold',n:'황금 수집기',d:l=>`크레딧 획득 +${l*20}%`,max:3,c:l=>220+l*160},
 {k:'cRevive',n:'피닉스 코어',d:l=>'출격마다 1회, 격추 순간 그 자리에서 자동 부활',max:1,c:l=>900},
];
const cupL=k=>save.cup[k]||0;
function applyCUP(){if(!run)return;const a=cupL('cArmor');if(a){P.maxShield=Math.round(P.maxShield*(1+.06*a));P.shield=P.maxShield;}
 const s=cupL('cStart');if(s){if(P.ws&&P.ws[0])P.ws[0].lv=Math.min(9,P.ws[0].lv+s);P.bombs=(P.bombs||0)+s;}run.phx=false;}
{const _dt=damageTarget;damageTarget=function(t,dmg){const l=cupL('cAmp');if(l&&state==='play')arguments[1]=dmg*(1+.05*l);return _dt.apply(this,arguments);};}
{const _er=endRun;endRun=function(){const g=cupL('cGold'),c0=save.up.credit;if(g)save.up.credit=c0+g*2;try{return _er.apply(this,arguments);}finally{save.up.credit=c0;}};}
{const _pd=playerDie;playerDie=function(){if(run&&!run.test&&cupL('cRevive')&&!run.phx){run.phx=true;P.alive=true;P.shield=P.maxShield*.5;P.inv=3;
  for(let k=0;k<5;k++)ring(P.x,P.y,0,1.5+k,k%2?0xffffff:0xff9a40,.5+k*.1);flare(P.x,P.y,0,30,0xffb060,.5);for(let i=0;i<50;i++){rndDir(_v);sparks.spawn(P.x,P.y,0,_v.x*22,_v.y*22+6,_v.z*22,2,1,.3,.7,.9,1.2);}
  if(typeof clearEB==='function')clearEB(true);banner('피닉스 코어','불사조처럼 재기동','#ffb060');vo('sawtooth',220,880,.6,.06,{lp:3000,rev:.6});return;}
 return _pd.apply(this,arguments);};}
if(typeof permProgress==='function'){const _pp=permProgress;permProgress=function(){const tot=CUPG.reduce((a,u)=>a+u.max,0),cur=CUPG.reduce((a,u)=>a+cupL(u.k),0);return Math.min(1,_pp()+cur/tot*.12);};}

/* ================= 격납고 ================= */
{const st=document.createElement('style');st.textContent=`
#hgBody .item.prem{position:relative;isolation:isolate;background:linear-gradient(120deg,rgba(60,35,110,.55),rgba(10,14,32,.85) 55%,rgba(70,55,20,.35))!important;border-radius:10px}
#hgBody .item.prem::before{content:"";position:absolute;inset:0;border-radius:inherit;padding:1px;background:conic-gradient(from var(--pa,0deg),#7fe4ff,#b48cff,#ffd27a,#ff7ab8,#7fe4ff);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;animation:paRot 4s linear infinite;z-index:-1;pointer-events:none}
#hangar h2.t{white-space:nowrap}#hgBody .item.prem{flex-wrap:wrap}#hgBody .item.prem .th{width:100%;height:auto;aspect-ratio:16/8;flex:none;border-radius:8px;order:-1;background:radial-gradient(circle at 50% 55%,rgba(150,120,255,.35),rgba(0,0,0,.35));object-fit:cover}
#hgBody .item.prem b{background:linear-gradient(90deg,#e8fdff,#cdb6ff,#ffe2a0);-webkit-background-clip:text;background-clip:text;color:transparent}
#hgBody .item.prem b small{-webkit-text-fill-color:#9ab0d0}
#hgBody .cbadge{display:inline-flex;align-items:center;gap:3px;margin-left:6px;padding:1px 6px;border-radius:9px;font:800 9px "Chakra Petch",monospace;letter-spacing:.14em;color:#071225;background:linear-gradient(90deg,#7fe4ff,#c4a2ff,#ffd27a);vertical-align:2px;-webkit-text-fill-color:#071225}
#hgBody .abil{display:block;margin-top:3px;font-size:11.5px;color:#ffe2a0}
#hgBody .mini.cry{background:linear-gradient(90deg,#46d8ff,#9a7cff)!important;color:#060a18!important;border:0!important;font-weight:800}
#hgBody .mini.cry:disabled{opacity:.45}
#hgBody .phd{margin:14px 2px 6px;font:700 11px "Chakra Petch",monospace;letter-spacing:.28em;color:#c4b2ff;display:flex;align-items:center;gap:8px}#hgBody .phd::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,rgba(180,150,255,.5),transparent)}`;document.head.appendChild(st);}
const thumbKey=(ty,k)=>ty+':'+k;
function frameThumb(k,o={}){return THUMB.get('fr:'+k+(o.lock?':L':''),()=>{const g=buildShip(k,3);return g;},{w:o.w||320,h:o.h||240,dir:[1,.5,-1.15],lock:o.lock});}
function weaponArt(k){const key='wp:'+k;if(THUMB.cache[key])return THUMB.cache[key];const c=document.createElement('canvas');c.width=320;c.height=240;const g=c.getContext('2d');
 const bg=g.createRadialGradient(160,130,10,160,130,200);bg.addColorStop(0,k==='prism'?'#1d2a52':'#3a2a10');bg.addColorStop(1,'#04060e');g.fillStyle=bg;g.fillRect(0,0,320,240);g.globalCompositeOperation='lighter';
 if(k==='prism'){const cols=['#ff5a7a','#ffa040','#fff060','#60ff9a','#50c8ff','#b070ff'];g.lineCap='round';
  for(let i=0;i<6;i++){g.strokeStyle=cols[i];g.lineWidth=5;g.shadowColor=cols[i];g.shadowBlur=14;g.beginPath();g.moveTo(150,128);g.lineTo(312,40+i*32);g.stroke();}
  g.shadowColor='#bff6ff';g.shadowBlur=26;g.fillStyle='#eaffff';g.beginPath();g.moveTo(40,128);g.lineTo(150,110);g.lineTo(168,128);g.lineTo(150,146);g.closePath();g.fill();
  g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=2;g.beginPath();g.moveTo(10,128);g.lineTo(60,128);g.stroke();}
 else{g.shadowColor='#ffd27a';g.shadowBlur=30;const gr=g.createLinearGradient(20,0,300,0);gr.addColorStop(0,'rgba(255,220,140,0)');gr.addColorStop(.7,'#fff2c8');gr.addColorStop(1,'#ffffff');g.fillStyle=gr;
  g.beginPath();g.moveTo(16,124);g.lineTo(300,118);g.lineTo(316,120);g.lineTo(300,122);g.lineTo(16,128);g.closePath();g.fill();
  for(let i=0;i<26;i++){const x=rnd(30,300),y=rnd(40,200),r=rnd(1,3.5);g.fillStyle=`rgba(255,${200+rint(55)},${120+rint(80)},${rnd(.4,1)})`;g.shadowBlur=10;g.beginPath();g.arc(x,y,r,0,TAU);g.fill();}
  for(const yy of[86,162]){g.strokeStyle='rgba(255,216,112,.85)';g.lineWidth=3;g.beginPath();g.moveTo(150,yy);g.lineTo(230,yy);g.stroke();}}
 return THUMB.cache[key]=c.toDataURL('image/png');}
const _rh41=renderHangar;renderHangar=function(){_rh41.apply(this,arguments);const el=$('hgBody');if(!el)return;
 if(hgTab==='frames'||hgTab==='weapons'){const keys=hgTab==='frames'?PREM_FR:PREM_WP;let first=null;
  for(const k of keys){const b=el.querySelector(`[data-k="${k}"]`);if(!b)continue;const it=b.closest('.item');if(!it)continue;it.classList.add('prem');if(!first)first=it;
   const own=hgTab==='frames'?save.frames[k]:save.weapons[k],cost=hgTab==='frames'?FRAMES[k].cost:WEAPONS[k].crys;
   const nm=it.querySelector('b');if(nm&&!nm.querySelector('.cbadge'))nm.insertAdjacentHTML('beforeend','<span class="cbadge">◆ CRYSTAL</span>');
   if(hgTab==='frames'){const tx=it.querySelector('.it');if(tx&&!tx.querySelector('.abil'))tx.insertAdjacentHTML('beforeend',`<span class="abil">✦ ${FRAMES[k].ability}</span>`);}
   const sw=it.querySelector('.sw');if(sw){const im=document.createElement('img');im.className='th';im.alt='';sw.replaceWith(im);if(hgTab==='frames')frameThumb(k).then(u=>{if(u)im.src=u;});else im.src=weaponArt(k);}
   if(!own){const nb=document.createElement('button');nb.className='mini cry';nb.type='button';nb.dataset.act='cbuy';nb.dataset.ty=hgTab==='frames'?'frame':'weapon';nb.dataset.k=k;nb.innerHTML=`${CRY_SVG(11)} ${cost.toLocaleString()}`;b.replaceWith(nb);}}
  if(first){const h=document.createElement('div');h.className='phd';h.textContent='◆ 크리스탈 전용';first.before(h);}}
 else if(hgTab==='upg'){el.insertAdjacentHTML('beforeend','<div class="phd">◆ 크리스탈 강화</div>'+CUPG.map(u=>{const l=cupL(u.k),mx=l>=u.max,c=u.c(l);
  return`<div class="item prem"><div class="lv">${'<i class="on"></i>'.repeat(l)}${'<i></i>'.repeat(u.max-l)}</div><div class="it"><b>${u.n} <small>Lv ${l}/${u.max}</small></b><span>${mx?u.d(l):'다음: '+u.d(l+1)}</span></div><button class="mini cry" data-act="cup" data-k="${u.k}" type="button" ${mx?'disabled':''}>${mx?'최대':CRY_SVG(11)+' '+c.toLocaleString()}</button></div>`;}).join(''));}};
$('hangar').addEventListener('click',e=>{const t=e.target.closest('[data-act="cbuy"],[data-act="cup"]');if(!t)return;e.stopPropagation();SFX.click&&SFX.click();
 if(t.dataset.act==='cbuy')PREMIUM.buyDialog(t.dataset.ty,t.dataset.k,()=>refreshMeta());
 else{const u=CUPG.find(x=>x.k===t.dataset.k),l=cupL(u.k),c=u.c(l);if(l>=u.max)return;if(save.crystals<c){noCry(c);return;}
  openM(`<h3>${u.n} Lv ${l+1}</h3><div class="ds">${u.d(l+1)}</div><div class="pp">${CRY_SVG(20)} ${c.toLocaleString()}</div><div class="bt"><button class="no" type="button">취소</button><button class="ok" type="button">강화</button></div>`,
   ()=>{save.crystals-=c;save.cup[u.k]=l+1;persist();updCry();SFX.good&&SFX.good();toast(`${u.n} Lv ${l+1} 강화 완료`);refreshMeta();});}},true);
function noCry(c){openM(`<h3>크리스탈이 부족해요</h3><div class="ds">필요 ${c.toLocaleString()} · 보유 ${save.crystals.toLocaleString()}</div><div class="bt"><button class="no" type="button">닫기</button><button class="ok" type="button">충전하러 가기</button></div>`,()=>openShop());}

/* ================= 공개 API (상점·도감용) ================= */
const PREMIUM={
 list(){return[...PREM_FR.map(k=>({type:'frame',key:k,name:FRAMES[k].name+' · '+FRAMES[k].role,short:FRAMES[k].ability.split(':')[0]+' — '+FRAMES[k].desc.split('·')[0],cost:FRAMES[k].cost,own:!!save.frames[k],img:THUMB.cache['fr:'+k]})),
  ...PREM_WP.map(k=>({type:'weapon',key:k,name:WEAPONS[k].name,short:WD[k].sp,cost:WEAPONS[k].crys,own:!!save.weapons[k],img:weaponArt(k)}))];},
 fillThumbs(root){root.querySelectorAll('[data-gear]').forEach(el=>{const[ty,k]=el.dataset.gear.split(':');if(ty!=='frame'||el.querySelector('img'))return;frameThumb(k).then(u=>{const w=el.querySelector('.wv');if(u&&w){const im=document.createElement('img');im.src=u;im.alt='';w.replaceWith(im);}});});},
 buyDialog(ty,k,cb){const own=ty==='frame'?save.frames[k]:save.weapons[k];const nm=ty==='frame'?FRAMES[k].name:WEAPONS[k].name,cost=ty==='frame'?FRAMES[k].cost:WEAPONS[k].crys;
  const ds=ty==='frame'?`${FRAMES[k].role} · 실드 ${FRAMES[k].shield} · 속도 ${FRAMES[k].spd}\n${FRAMES[k].ability}`:`${WD[k].tag}\n${WEAPONS[k].desc}\n전설 각성: ${WD[k].leg} — ${WD[k].legSp}`;
  const img=ty==='frame'?(THUMB.cache['fr:'+k]||''):weaponArt(k);const pic=img?`<img src="${img}" alt="" style="width:100%;border-radius:10px;margin-bottom:10px;background:radial-gradient(circle,rgba(150,120,255,.3),transparent)">`:'';
  if(own){openM(`${pic}<h3>${nm}</h3><div class="ds">${ds}</div><div class="bt"><button class="no" type="button">닫기</button><button class="ok" type="button">${ty==='frame'?'선택':'장착'}</button></div>`,()=>{if(ty==='frame')save.frame=k;else save.weapon=k;persist();refreshMeta();cb&&cb();});return;}
  if(save.crystals<cost){openM(`${pic}<h3>${nm}</h3><div class="ds">${ds}</div><div class="pp">${CRY_SVG(20)} ${cost.toLocaleString()}</div><div class="tn">보유 크리스탈 ${save.crystals.toLocaleString()} · ${(cost-save.crystals).toLocaleString()} 부족</div><div class="bt"><button class="no" type="button">닫기</button><button class="ok" type="button">충전하러 가기</button></div>`,()=>openShop());return;}
  openM(`${pic}<h3>${nm}</h3><div class="ds">${ds}</div><div class="pp">${CRY_SVG(20)} ${cost.toLocaleString()}</div><div class="bt"><button class="no" type="button">취소</button><button class="ok" type="button">구매</button></div>`,()=>{
   save.crystals-=cost;if(ty==='frame'){save.frames[k]=1;save.frame=k;}else{save.weapons[k]=1;save.weapon=k;}persist();updCry();SFX.good&&SFX.good();if(SFX.fanfare)SFX.fanfare();
   const m=$('shopM');m.className='on win';m.querySelector('.bx').innerHTML=`${pic}<h3>${nm} 획득!</h3><div class="ds">${ty==='frame'?'기함으로 지정했어요':'주무기로 장착했어요'}</div><div class="bt"><button class="ok" type="button">확인</button></div>`;m.querySelector('.ok').onclick=()=>{m.className='';};
   refreshMeta();cb&&cb();});},
 frameThumb,weaponArt,CUPG};

/* ================= 테스트 룸 · 프레임 훅 ================= */
for(const[id,keys,src]of[['tFrame',PREM_FR,FRAMES],['tWeapon',PREM_WP,WEAPONS],['tWeapon2',PREM_WP,WEAPONS]]){const s=$(id);if(!s)continue;for(const k of keys){if(s.querySelector(`option[value="${k}"]`))continue;const o=document.createElement('option');o.value=k;o.textContent='◆ '+(src[k].name)+(src[k].role?' · '+src[k].role:'');s.appendChild(o);}}
{const _eu=extUpdate;extUpdate=function(d,spd,play){_eu.apply(this,arguments);const rd=Math.min(.1,d/Math.max(.05,timeScale));animPrem(rd);premAbility(d);if(play)premTrails();};}
window.__armada.premium={PREMIUM,THUMB,CUPG,voidBurst,iriMat};
