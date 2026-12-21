/* v25.9 — 부서지는 구조물 · 땅을 뚫는 연출
   ① 파편 시스템: 돌·얼음·결정 조각 220개를 한 번에 그림(인스턴스 1회). 중력·회전·바닥 튕김·땅과 함께 흘러감
   ② 보스·중간 보스가 '돌진'(빠르게 움직이는 순간·덮치기)할 때 몸에 닿은 구조물이 부서짐
      · 솟아오른 기둥(빙주·결정 첨탑·생체 기둥) · 오로라 빙탑·유빙 · 제노스 포자탑 · 프리즘 결정 · 심해 해초 · 떠다니는 암석
      · 구조물은 기울며 무너지고, 조각이 돌진 방향으로 튀고, 먼지·충격 고리·짧은 흔들림
   ③ 제노스 거대 지렁이: 땅을 뚫고 나올 때 / 다시 파고들 때 바위가 튀고 흙먼지 기둥·균열 구덩이가 남음, 몸통이 지나가는 동안 흙이 계속 튐
   ④ 솟아오르는 기둥: 땅을 뚫는 순간 작은 조각이 튐 */
'use strict';
const SM={N:220,n:0,head:0,im:null,o:new THREE.Object3D(),brk:[],cd:0,lastSnd:0,craters:[],ci:0,
 P:new Float32Array(220*3),V:new Float32Array(220*3),R:new Float32Array(220*3),W:new Float32Array(220*3),S:new Float32Array(220),L:new Float32Array(220),ML:new Float32Array(220),G:new Float32Array(220),ST:new Uint8Array(220),
 pal:{
  ice:{c:[[.5,.78,.95],[.92,.97,1],[.28,.58,.85],[.95,.98,1]],dust:[.82,.93,1],spark:[.6,.9,1],ring:0xbfeeff},
  snow:{c:[[.92,.97,1],[.55,.8,.95],[.85,.93,1]],dust:[.9,.96,1],spark:[.7,.92,1],ring:0xdff4ff},
  xenos:{c:[[.27,.19,.31],[.19,.13,.23],[.36,.24,.38],[.2,.85,.72]],dust:[.5,.32,.58],spark:[1,.4,.8],ring:0xff70d0},
  soil:{c:[[.24,.17,.27],[.16,.11,.2],[.33,.23,.34],[.12,.09,.15],[.22,.8,.7]],dust:[.42,.3,.48],spark:[1,.45,.8],ring:0xd070c0},
  crystal:{c:[[.55,.88,1],[.78,.6,1],[.4,.7,.95],[.9,.97,1]],dust:[.72,.88,1],spark:[.7,.9,1],ring:0x9fe8ff},
  bio:{c:[[.25,.17,.28],[.2,.12,.22],[.35,.2,.34],[1,.35,.75]],dust:[.5,.3,.5],spark:[1,.4,.8],ring:0xff70c0},
  kelp:{c:[[.14,.72,.58],[.1,.5,.42],[.3,.95,.82],[.08,.34,.3]],dust:[.3,.75,.68],spark:[.4,1,.9],ring:0x60ffd8},
  rock:{c:[[.4,.34,.3],[.3,.26,.24],[.5,.42,.36]],dust:[.55,.48,.42],spark:[1,.7,.4],ring:0xffb080}}};
/* ---------- ① 파편 ---------- */
(function(){const g=new THREE.IcosahedronGeometry(1,0),p=g.attributes.position;let s=7.3;const rn=()=>{s=Math.sin(s*12.9898+78.233)*43758.5453;return s-Math.floor(s);};const J={};
 for(let i=0;i<p.count;i++){const k=p.getX(i).toFixed(2)+p.getY(i).toFixed(2)+p.getZ(i).toFixed(2);const j=J[k]||(J[k]=.62+rn()*.6);p.setXYZ(i,p.getX(i)*j,p.getY(i)*j*.8,p.getZ(i)*j);}g.computeVertexNormals();
 const m=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.7,metalness:.05,flatShading:true});
 m.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n#ifdef USE_COLOR\ntotalEmissiveRadiance+=vColor.rgb*(.16+.5*smoothstep(.75,1.,max(vColor.r,max(vColor.g,vColor.b))));\n#endif');};
 const im=new THREE.InstancedMesh(g,m,SM.N);im.frustumCulled=false;im.visible=false;const c=new THREE.Color(1,1,1),z=new THREE.Matrix4().makeScale(0,0,0);for(let i=0;i<SM.N;i++){im.setColorAt(i,c);im.setMatrixAt(i,z);}scene.add(im);SM.im=im;SM.zero=z;SM.col=c;})();
function smChunk(x,y,z,vx,vy,vz,size,col,life,gy){const i=SM.head;SM.head=(i+1)%SM.N;const k=i*3;if(SM.L[i]<=0)SM.n++;SM.P[k]=x;SM.P[k+1]=y;SM.P[k+2]=z;SM.V[k]=vx;SM.V[k+1]=vy;SM.V[k+2]=vz;
 SM.R[k]=rnd(0,6);SM.R[k+1]=rnd(0,6);SM.R[k+2]=rnd(0,6);SM.W[k]=rnd(-7,7);SM.W[k+1]=rnd(-7,7);SM.W[k+2]=rnd(-7,7);SM.S[i]=size;SM.L[i]=SM.ML[i]=life;SM.G[i]=gy;SM.ST[i]=0;
 const sh=rnd(.8,1.1);SM.im.setColorAt(i,SM.col.setRGB(col[0]*sh,col[1]*sh,col[2]*sh));SM.im.instanceColor.needsUpdate=true;SM.im.visible=true;}
/* 한 번의 '터짐': 조각 + 먼지 + 불티. o={n,size,up,spread,dx,dz,gy,h,life,dust} */
function smBurst(x,y,z,palKey,o){o=o||{};const Pl=SM.pal[palKey]||SM.pal.rock,q=(typeof PF80!=='undefined'&&PF80.lv>=2)?.55:1,n=Math.max(3,Math.round((o.n||10)*q)),sz=o.size||.6,up=o.up??12,sp=o.spread??8,gy=o.gy??-60,h=o.h||0,dx=o.dx||0,dz=o.dz||0;
 for(let i=0;i<n;i++){const a=rnd(0,TAU),r=rnd(.25,1)*sp,big=i<n*.22?rnd(1.2,1.6):rnd(.45,1);smChunk(x+Math.cos(a)*sz*.8,y+rnd(0,h),z+Math.sin(a)*sz*.8,Math.cos(a)*r+dx*rnd(.5,1.1),rnd(.35,1)*up,Math.sin(a)*r*.7+dz*rnd(.5,1.1),sz*big,Pl.c[Math.floor(Math.random()*Pl.c.length)],(o.life||1.9)*rnd(.75,1.2),gy);}
 const dn=Math.round((o.dust??6)*q),D=Pl.dust;for(let i=0;i<dn;i++){const a=rnd(0,TAU),r=rnd(1,4)*(1+sz*.4);smoke.spawn(x+Math.cos(a)*sz,y+rnd(0,h*.7),z+Math.sin(a)*sz,Math.cos(a)*r+dx*.3,rnd(1.5,5.5),Math.sin(a)*r+dz*.3,D[0],D[1],D[2],rnd(.9,1.7),rnd(2.5,4.5)*(.7+sz*.5),1.6,rnd(6,10)*(.7+sz*.4),.5);}
 const S=Pl.spark,sn=Math.round(n*.9);for(let i=0;i<sn;i++)sparks.spawn(x,y+rnd(0,h),z,rnd(-1,1)*sp*1.3+dx*.5,rnd(.2,1)*up*1.1,rnd(-1,1)*sp+dz*.5,S[0],S[1],S[2],rnd(.35,.8),rnd(.5,1.1),1.4);}
function smUpdChunks(d,spd){if(!SM.n){if(SM.im.visible)SM.im.visible=false;return;}const o=SM.o,P=SM.P,V=SM.V,R=SM.R,W=SM.W,air=spd*.15;let alive=0;
 for(let i=0;i<SM.N;i++){if(SM.L[i]<=0)continue;SM.L[i]-=d;if(SM.L[i]<=0){SM.im.setMatrixAt(i,SM.zero);continue;}alive++;const k=i*3;
  if(SM.ST[i]<2){V[k+1]-=34*d;P[k]+=V[k]*d;P[k+1]+=V[k+1]*d;P[k+2]+=(V[k+2]+(SM.ST[i]?spd:air))*d;R[k]+=W[k]*d;R[k+1]+=W[k+1]*d;R[k+2]+=W[k+2]*d;
   const gy=SM.G[i]+SM.S[i]*.35;if(P[k+1]<gy&&V[k+1]<0){P[k+1]=gy;if(V[k+1]>-7||SM.ST[i]===1){SM.ST[i]=2;}else{SM.ST[i]=1;V[k+1]*=-.34;V[k]*=.5;V[k+2]*=.4;W[k]*=.5;W[k+1]*=.5;W[k+2]*=.5;if(Math.random()<.4)smoke.spawn(P[k],gy,P[k+2],rnd(-1,1),rnd(.5,2),rnd(-1,1),.5,.45,.5,.7,1.6,1.5,3.5,.35);}}}
  else P[k+2]+=spd*d;
  const a=SM.L[i]/SM.ML[i],s=SM.S[i]*(a<.25?a*4:1);o.position.set(P[k],P[k+1],P[k+2]);o.rotation.set(R[k],R[k+1],R[k+2]);o.scale.set(s,s,s);o.updateMatrix();SM.im.setMatrixAt(i,o.matrix);if(P[k+2]>30)SM.L[i]=.001;}
 SM.n=alive;SM.im.instanceMatrix.needsUpdate=true;}
function smSound(x,z,big){if(clock-SM.lastSnd<.14)return;SM.lastSnd=clock;try{const k=clamp(1.15-Math.abs(z)/140,.25,1)*(big?1.5:1);SFX.boom&&SFX.boom(k,x);if(big&&SFX.farRumble)SFX.farRumble();}catch(e){}}
/* ---------- ② 보스 돌진 → 구조물 파괴 ---------- */
const _smV=new THREE.Vector3(),_smB=new THREE.Box3(),_smS=new THREE.Vector3();
function smSize(b){if(b._smR)return b._smR;let hx=6,hy=4,hz=6;try{b.g.updateMatrixWorld(true);_smB.makeEmpty();b.g.traverse(o=>{if(!o.isMesh||!o.visible||!o.geometry||(o.material&&o.material.blending===THREE.AdditiveBlending))return;if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();_smB.union(new THREE.Box3().copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld));});
  if(!_smB.isEmpty()){_smB.getSize(_smS);hx=clamp(_smS.x*.3,3,10);hy=clamp(_smS.y*.4,2.5,9);hz=clamp(_smS.z*.3,3,12);}}catch(e){}return b._smR={hx,hy,hz};}
/* 부딪힌 구조물 1개 처리: it=자료, kind: 'f'=크기 필드 축소, 'g'=그룹 축소, 'pf'=솟은 기둥 제거 */
function smBreak(B,x,y0,h,z,r,palKey,it,kind,fields){if(it._sb)return;it._sb=1;const L=Math.hypot(B.vx,B.vz)||1,dx=B.vx/L*15,dz=B.vz/L*11,hh=Math.min(h,16),far=Math.abs(z)>120;
 smBurst(x,y0,z,palKey,{n:far?7:clamp(10+hh*.8,11,26),size:clamp(r*.55,.6,2.2),up:14+hh*.4,spread:8+r,dx,dz,gy:y0,h:hh,dust:far?3:8,life:2.3});
 ring(x,y0+Math.min(hh*.5,5),z,clamp(r*.9,1.6,4.5),SM.pal[palKey].ring,.5);flare(x,y0+Math.min(hh*.5,5),z,clamp(r*3,6,14),SM.pal[palKey].ring,.22);ring(x,y0+.3,z,clamp(r*1.1,2,5),SM.pal[palKey].ring,.7,true);
 shake(clamp(.75-Math.abs(z)/170,.12,.6));smSound(x,z,r>3||hh>14);SM.cd=.05;
 if(kind==='pf'){const i=PF.list.indexOf(it);if(i>=0){scene.remove(it.g);PF.list.splice(i,1);}return;}
 const rec={it,kind,t:0,z:kind==='g'?it.g.position.z:it.z,f:null,tilt:(B.vx>=0?1:-1)*rnd(.5,.9)};if(kind==='f'){rec.f={};for(const k of fields)rec.f[k]=it[k];}else rec.s0=it.g.scale.x;SM.brk.push(rec);}
function smUpdBroken(d){for(let i=SM.brk.length-1;i>=0;i--){const r=SM.brk[i],it=r.it,z=r.kind==='g'?it.g.position.z:it.z;
  if(z<r.z-60){/* 뒤로 재배치됨 → 원래대로 */if(r.kind==='f')for(const k in r.f)it[k]=r.f[k];else it.g.rotation.z=0;it._sb=0;SM.brk.splice(i,1);continue;}r.z=z;
  if(r.t<.3){r.t+=d;const k=Math.max(.001,1-r.t/.26),e=k*k;if(r.kind==='f'){for(const f in r.f)it[f]=r.f[f]*e;}else{it.g.scale.setScalar(Math.max(.001,r.s0*e));it.g.rotation.z=r.tilt*(1-k);}}}}
function smClear(){for(const r of SM.brk){if(r.kind==='f')for(const k in r.f)r.it[k]=r.f[k];else{r.it.g.rotation.z=0;r.it.g.scale.setScalar(r.s0);}r.it._sb=0;}SM.brk.length=0;for(const c of SM.craters)c.m.visible=false;}
/* 구조물 목록(스테이지별). hit(B,x,y0,h,z,r): 돌진 몸체와 겹치는지 */
function smHit(B,x,y0,h,z,r){const ex=B.hx+r+B.m,ez=B.hz+r+B.m*.5;return x>B.xa-ex&&x<B.xb+ex&&z>B.za-ez&&z<B.zb+ez&&B.y+B.hy+B.m>y0&&B.y-B.hy-B.m<y0+h;}
function smSweep(B,x0,z0){B.xa=Math.min(B.x,x0);B.xb=Math.max(B.x,x0);B.za=Math.min(B.z,z0);B.zb=Math.max(B.z,z0);}
const SM_AD=[
 /* 솟아오른 기둥 */function(B){if(typeof PF==='undefined'||!PF.list.length)return;const snow=typeof snowOn==='function'&&snowOn();for(let i=PF.list.length-1;i>=0;i--){const o=PF.list[i];if(o._sb||o.grow<.25)continue;const z=o.g.position.z,y0=o.down?o.base-o.h:o.base;
   if(smHit(B,o.x,y0,o.h,z,o.r))smBreak(B,o.x,y0,o.h,z,o.r*1.3,snow?'ice':o.kind==='crystal'?'crystal':'bio',o,'pf');}},
 /* 오로라: 빙탑 · 유빙 */function(B){if(typeof S101==='undefined'||!S101.au||!S101.au.on)return;for(const s of S101.au.S){if(s._sb||s.z<B.za-B.hz-12||s.z>B.zb+B.hz+12)continue;if(smHit(B,s.x,-11,s.h,s.z,s.w))smBreak(B,s.x,-11,s.h,s.z,s.w,'ice',s,'f',['h','w']);}
  if(typeof ICE!=='undefined')for(const b of ICE.B){if(b._sb||b.z<B.za-B.hz-14||b.z>B.zb+B.hz+14)continue;const r=b.s*1.1;if(smHit(B,b.x,-7.5,r*2,b.z,r))smBreak(B,b.x,-7,r*1.6,b.z,r,'snow',b,'f',['s']);}},
 /* 제노스: 포자탑 */function(B){if(typeof XN==='undefined'||!XN.on||typeof xnD==='undefined')return;for(const p of xnD){if(p._sb||p.z<B.za-B.hz-9||p.z>B.zb+B.hz+9)continue;if(smHit(B,p.x,-14,p.h,p.z,p.r))smBreak(B,p.x,-13.5,p.h,p.z,p.r,'xenos',p,'f',['h','r']);}},
 /* 프리즘: 결정 */function(B){if(typeof PR==='undefined'||!PR.on||typeof prD==='undefined')return;for(const p of prD){if(p._sb||p.z<B.za-B.hz-9||p.z>B.zb+B.hz+9)continue;if(smHit(B,p.x,p.y-p.sy*.5,p.sy,p.z,p.sx))smBreak(B,p.x,p.y-p.sy*.4,p.sy*.8,p.z,p.sx,'crystal',p,'f',['sx','sy']);}},
 /* 심해: 해초·산호 */function(B){if(typeof DP==='undefined'||!DP.kelp||!DP.g||!DP.g.visible)return;for(const K of DP.kelp){const p=K.g.position;if(K._sb||p.z<B.za-B.hz-12||p.z>B.zb+B.hz+12)continue;const s=K.g.scale.x,h=7*s,r=1.6*s;if(smHit(B,p.x,-17,h,p.z,r))smBreak(B,p.x,-16.5,h,p.z,r*.45,'kelp',K,'g');}},
 /* 떠다니는 암석·잔해 */function(B){if(typeof enemies==='undefined')return;for(let i=enemies.length-1;i>=0;i--){const e=enemies[i];if(!e||!e.alive||e._sb||(e.type!=='rock'&&e.type!=='wreck'&&e.type!=='rockgun'))continue;const p=e.pos,r=e.r||2;
   if(p.x>B.xa-B.hx-r&&p.x<B.xb+B.hx+r&&p.z>B.za-B.hz-r&&p.z<B.zb+B.hz+r&&Math.abs(p.y-B.y)<B.hy+r){e._sb=1;const L=Math.hypot(B.vx,B.vz)||1;smBurst(p.x,p.y,p.z,'rock',{n:10,size:clamp(r*.4,.4,1.4),up:9,spread:10,dx:B.vx/L*14,dz:B.vz/L*10,dust:5});smSound(p.x,p.z,false);shake(.3);try{killEnemy(e,false);}catch(x){}}}}];
const SM_B={x:0,y:0,z:0,hx:0,hy:0,hz:0,vx:0,vz:0,m:0,xa:0,xb:0,za:0,zb:0};
function smRam(b,d){if(!b||!b.g||b.dead)return;const p=b.g.position;if(b._smP===undefined){b._smP=[p.x,p.y,p.z];b._smSp=0;b._smT=0;return;}
 const q=b._smP,ox=q[0],oz=q[2],vx=(p.x-q[0])/d,vy=(p.y-q[1])/d,vz=(p.z-q[2])/d;q[0]=p.x;q[1]=p.y;q[2]=p.z;b._smT+=d;const sp=Math.hypot(vx,vy,vz);if(sp>260){b._smSp=0;return;}b._smSp+=(sp-b._smSp)*Math.min(1,d*14);
 let lun=false;if(b.lunges&&b.lunges.length){for(const L of b.lunges){if(L.t<=0||L.t>L.dur+.05||!L.obj)continue;lun=true;L.obj.getWorldPosition(_smV);const lp=L._sp;let lx=_smV.x,lz=_smV.z;if(lp){lx=lp[0];lz=lp[2];SM_B.vx=(_smV.x-lp[0])/d;SM_B.vz=(_smV.z-lp[2])/d;lp[0]=_smV.x;lp[2]=_smV.z;}else{L._sp=[_smV.x,0,_smV.z];SM_B.vx=0;SM_B.vz=30;}
   SM_B.x=_smV.x;SM_B.y=_smV.y;SM_B.z=_smV.z;SM_B.hx=SM_B.hy=SM_B.hz=(L.hitR||2.5)+.8;SM_B.m=1.5;smSweep(SM_B,lx,lz);for(const f of SM_AD)f(SM_B);}}
 if(b._smSp<13||b._smT<.4||p.z<-210)return;const S=smSize(b);SM_B.m=5+Math.min(5,b._smSp/22);SM_B.x=p.x;SM_B.y=p.y;SM_B.z=p.z;SM_B.hx=S.hx;SM_B.hy=S.hy;SM_B.hz=S.hz;SM_B.vx=vx;SM_B.vz=vz;smSweep(SM_B,ox,oz);for(const f of SM_AD)f(SM_B);}
/* ---------- ③ 지렁이: 땅을 뚫고 나옴 / 파고듦 ---------- */
const SM_GY=-13.4;
(function(){/* 균열 구덩이(바닥에 붙는 판) */const cv=document.createElement('canvas');cv.width=cv.height=256;const g=cv.getContext('2d');g.translate(128,128);
 let gr=g.createRadialGradient(0,0,0,0,0,124);gr.addColorStop(0,'rgba(4,2,8,1)');gr.addColorStop(.3,'rgba(6,3,10,.96)');gr.addColorStop(.42,'rgba(30,14,36,.7)');gr.addColorStop(.7,'rgba(20,10,26,.28)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.arc(0,0,124,0,7);g.fill();
 let s=3.1;const rn=()=>{s=Math.sin(s*12.9898+78.233)*43758.5453;return s-Math.floor(s);};g.lineCap='round';
 for(let k=0;k<13;k++){let a=k/13*6.283+rn()*.3,r=34,x=Math.cos(a)*r,y=Math.sin(a)*r;const len=70+rn()*46;g.beginPath();g.moveTo(x,y);while(r<len){r+=6+rn()*9;a+=(rn()-.5)*.5;x=Math.cos(a)*r;y=Math.sin(a)*r;g.lineTo(x,y);}
  g.strokeStyle='rgba(255,90,200,.55)';g.lineWidth=3.4;g.stroke();g.strokeStyle='rgba(255,215,245,.9)';g.lineWidth=1.1;g.stroke();}
 gr=g.createRadialGradient(0,0,26,0,0,50);gr.addColorStop(0,'rgba(255,90,200,0)');gr.addColorStop(.55,'rgba(255,110,210,.5)');gr.addColorStop(1,'rgba(255,90,200,0)');g.fillStyle=gr;g.beginPath();g.arc(0,0,50,0,7);g.fill();
 const tex=new THREE.CanvasTexture(cv);if('colorSpace' in tex)tex.colorSpace=THREE.SRGBColorSpace||tex.colorSpace;const geo=new THREE.PlaneGeometry(1,1);geo.rotateX(-PI/2);
 for(let i=0;i<5;i++){const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map:tex,transparent:true,opacity:0,depthWrite:false,fog:true,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));m.visible=false;m.renderOrder=1;scene.add(m);SM.craters.push({m,t:0,d:1});}})();
function smCrater(x,y,z,size,dur){const c=SM.craters[SM.ci++%SM.craters.length];c.m.position.set(x,y+.12,z);c.m.rotation.y=rnd(0,TAU);c.m.scale.set(size,1,size);c.m.visible=true;c.t=0;c.d=dur;c.s=size;}
function smUpdCraters(d,spd){for(const c of SM.craters){if(!c.m.visible)continue;c.t+=d;c.m.position.z+=spd*d;const k=c.t/c.d;if(k>=1||c.m.position.z>40){c.m.visible=false;continue;}const g=Math.min(1,c.t*5);c.m.scale.set(c.s*(.55+.45*g),1,c.s*(.55+.45*g));c.m.material.opacity=g*(k>.6?(1-k)/.4:1);}}
function smWormT(w,from,to){/* 곡선이 땅 높이를 지나는 지점 */let pt=from;for(let i=1;i<=40;i++){const t=from+(to-from)*i/40,u=1-t,y=u*u*w.A.y+2*u*t*w.C.y+t*t*w.B.y,py=(1-pt)*(1-pt)*w.A.y+2*(1-pt)*pt*w.C.y+pt*pt*w.B.y;if((py-SM_GY)*(y-SM_GY)<=0)return(pt+t)/2;pt=t;}return to;}
if(typeof xnWormUpd==='function'){const _u=xnWormUpd,_p=new THREE.Vector3(),_q=new THREE.Vector3();
 xnWormUpd=function(d){_u.apply(this,arguments);const many=XN.worms.length>2?.6:1;
  for(const w of XN.worms){if(w.t<0)continue;if(!w._sm){const tu=smWormT(w,0,.4),td=smWormT(w,.6,1);w._sm={tu,td,up:xnBez(tu,w.A,w.C,w.B,new THREE.Vector3()),dn:xnBez(td,w.A,w.C,w.B,new THREE.Vector3()),e:0,p:0,sa:0,sb:0};}
   const m=w._sm,body=XW_SEG*.04,near=m.dn.z>-30;
   /* 솟구침 */if(!m.e&&w.t>=m.tu-.015){m.e=1;const x=m.up.x,z=m.up.z;xnBez(Math.min(1,m.tu+.05),w.A,w.C,w.B,_q);const tx=(_q.x-x)*.6;
     const fk=clamp(-z/70,1,2.4);smBurst(x,SM_GY,z,'soil',{n:20*many,size:1.2*fk,up:24+fk*5,spread:11+fk*3,dx:tx,dz:5,gy:SM_GY,h:1.5,dust:12*many,life:2.8});smBurst(x,SM_GY,z,'soil',{n:9*many,size:.6*fk,up:32+fk*5,spread:5,gy:SM_GY,dust:0,life:2.4});
     smCrater(x,SM_GY,z,26,5);ring(x,SM_GY+.4,z,5.5,0xff70d0,.8,true);ring(x,SM_GY+.4,z,3,0xffffff,.45,true);flare(x,SM_GY+2,z,22,0xff80d0,.3);shake(.55);smSound(x,z,true);}
   if(m.e&&w.t>m.tu&&w.t<m.tu+body){m.sa-=d;if(m.sa<=0){m.sa=.07;const x=m.up.x+rnd(-2.6,2.6),z=m.up.z+rnd(-2.6,2.6);const a=rnd(0,TAU);smChunk(x,SM_GY+.5,z,Math.cos(a)*rnd(3,9),rnd(9,19),Math.sin(a)*rnd(3,7),rnd(.3,.75),SM.pal.soil.c[Math.floor(Math.random()*5)],rnd(1.3,2),SM_GY);
     if(Math.random()<.6)smoke.spawn(x,SM_GY+.6,z,Math.cos(a)*3,rnd(3,7),Math.sin(a)*3,.42,.3,.48,rnd(.8,1.4),3.5,1.6,8,.45);}}
   /* 파고듦 */if(!m.p&&w.t>=m.td-.01){m.p=1;const x=m.dn.x,z=m.dn.z,k=near?.75:1;xnBez(Math.max(0,m.td-.05),w.A,w.C,w.B,_q);const tx=(x-_q.x)*.5;
     smBurst(x,SM_GY,z,'soil',{n:22*many*k,size:1.3*k,up:24,spread:15,dx:tx,dz:near?-3:6,gy:SM_GY,h:1,dust:13*many,life:2.6});smBurst(x,SM_GY,z,'soil',{n:10*many,size:.55,up:36,spread:6,gy:SM_GY,dust:0,life:2.3});
     smCrater(x,SM_GY,z,27,4.5);ring(x,SM_GY+.4,z,near?4:6.5,0xff70d0,.7,true);ring(x,SM_GY+.4,z,near?2.2:3.5,0xffffff,.45,true);flare(x,SM_GY+2,z,26,0xff80d0,.32);shake(.7);smSound(x,z,true);
     /* 흙먼지 기둥 */for(let i=0;i<8;i++)smoke.spawn(x+rnd(-2,2),SM_GY+rnd(0,2),z+rnd(-2,2),rnd(-1.5,1.5),rnd(7,15),rnd(-1.5,1.5),.4,.28,.46,rnd(1.2,2),4,1.1,rnd(9,13),.5);}
   if(m.p&&w.t>m.td&&w.t<m.td+body){m.sb-=d;if(m.sb<=0){m.sb=.06;const a=rnd(0,TAU),x=m.dn.x+Math.cos(a)*rnd(2.4,3.8),z=m.dn.z+Math.sin(a)*rnd(2.4,3.8);smChunk(x,SM_GY+.4,z,Math.cos(a)*rnd(4,10),rnd(8,17),Math.sin(a)*rnd(3,8)-(near?3:0),rnd(.28,.7),SM.pal.soil.c[Math.floor(Math.random()*5)],rnd(1.2,1.9),SM_GY);
     if(Math.random()<.7)smoke.spawn(x,SM_GY+.5,z,Math.cos(a)*4,rnd(2,6),Math.sin(a)*4,.42,.3,.48,rnd(.8,1.3),3.2,1.6,7.5,.42);}}}};}
/* ---------- ④ 솟아오르는 기둥이 땅을 뚫는 순간 ---------- */
if(typeof pfUpdate==='function'){const _pu=pfUpdate;pfUpdate=function(d){_pu.apply(this,arguments);for(const o of PF.list){if(o._chip||o.grow<.06)continue;o._chip=1;const z=o.g.position.z;if(z>-10)continue;const snow=typeof snowOn==='function'&&snowOn();
   smBurst(o.x,o.base,z,snow?'snow':o.kind==='crystal'?'crystal':'bio',{n:5,size:o.r*.3,up:o.down?-4:13,spread:5,gy:o.down?-60:o.base,dust:2,life:1.4});}};}
/* ---------- 보스전 동안 길가 구조물을 조금 더 가깝게 (돌진에 실제로 걸리도록) ----------
   아직 멀리(안개 속) 있는 것만 옮기고, 전투가 끝나면 화면 밖에서 제자리로 돌려놓음 */
const SM_CW=[
 {on:()=>typeof S101!=='undefined'&&S101.au&&S101.au.on,arr:()=>S101.au.S,p:.5,ok:s=>s.w<=4.8,nx:s=>12.5+s.w+rnd(0,4.5),keep:0},
 {on:()=>typeof S101!=='undefined'&&S101.au&&S101.au.on&&typeof ICE!=='undefined',arr:()=>ICE.B,p:.4,ok:b=>b.s>1.6&&b.s<6,nx:b=>12+b.s*1.3+rnd(0,4.5),keep:1},
 {on:()=>typeof XN!=='undefined'&&XN.on&&typeof xnD!=='undefined',arr:()=>xnD,p:.3,ok:q=>q.r<=3,nx:q=>12.5+q.r+rnd(0,4.5),keep:1},
 {on:()=>typeof PR!=='undefined'&&PR.on&&typeof prD!=='undefined',arr:()=>prD,p:.4,ok:q=>Math.abs(q.x)>=21&&q.y>-12&&q.y<12,nx:q=>13+q.sx+rnd(0,4.5),keep:1},
 {on:()=>typeof DP!=='undefined'&&DP.g&&DP.g.visible&&DP.kelp,arr:()=>DP.kelp,p:.4,g:1,ok:()=>true,nx:K=>12+rnd(0,4.5),keep:0}];
function smCrowd(){const fight=(typeof boss!=='undefined'&&boss)||(typeof mid!=='undefined'&&mid);SM.cwAny=0;
 for(const C of SM_CW){if(!C.on())continue;const A=C.arr();for(let i=0;i<A.length;i++){const it=A[i],pos=C.g?it.g.position:it,z=pos.z;
   if(it._cw){SM.cwAny=1;if(z>it._cwm)it._cwm=z;else if(z<it._cwm-100){/* 재배치됨 */it._cw=0;if(C.keep&&it._x0!==undefined&&!fight){pos.x=it._x0;it._x0=undefined;}continue;}
    if(!fight&&(z<-260||z>24)){it._cw=0;if(C.keep&&it._x0!==undefined){pos.x=it._x0;it._x0=undefined;}}continue;}
   if(fight&&z<-230&&z>-900){it._cw=1;it._cwm=z;SM.cwAny=1;if(Math.random()<C.p&&C.ok(it)&&!it._sb){if(C.keep&&it._x0===undefined)it._x0=pos.x;pos.x=(pos.x<0?-1:1)*C.nx(it);}}}}}
function smCrowdReset(){for(const C of SM_CW){let A;try{A=C.arr();}catch(e){continue;}if(!A)continue;for(const it of A){if(it._x0!==undefined){(C.g?it.g.position:it).x=it._x0;it._x0=undefined;}it._cw=0;}}}
/* ---------- 매 프레임 ---------- */
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);try{const dd=Math.min(.05,d);smUpdChunks(dd,spd);smUpdCraters(dd,spd);if(SM.brk.length)smUpdBroken(dd);
   if(play&&d>0){if(SM.cd>0)SM.cd-=d;SM.cwT=(SM.cwT||0)-d;if(SM.cwT<=0){SM.cwT=.25;const fg=(typeof boss!=='undefined'&&boss)||(typeof mid!=='undefined'&&mid);if(fg||SM.cwAny)smCrowd();}if(typeof boss!=='undefined'&&boss)smRam(boss,Math.max(.004,d));if(typeof mid!=='undefined'&&mid)smRam(mid,Math.max(.004,d));}}catch(e){if(typeof SF87!=='undefined')SF87.err.smash=(SF87.err.smash||0)+1;}};}
{const _cw=clearWorld;clearWorld=function(){smClear();for(let i=0;i<SM.N;i++){if(SM.L[i]>0){SM.L[i]=0;SM.im.setMatrixAt(i,SM.zero);}}SM.n=0;SM.im.instanceMatrix.needsUpdate=true;SM.im.visible=false;return _cw.apply(this,arguments);};}
{const _as=applySector;applySector=function(){smClear();smCrowdReset();return _as.apply(this,arguments);};}
window.__armada&&(window.__armada.sm=SM);
