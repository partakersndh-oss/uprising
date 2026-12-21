/* 오버드라이브 아마다 v19.2 — 신규 스테이지 ② '외계 행성 제노스' (거대 생체 생명체와의 지표 전투)
   · 발광 균사 숲이 뒤덮은 외계 행성 지표를 저공 비행. 융기한 지면(정점 변위 지형) · 발광 포자탑 · 늑골 아치 · 원경의 거대 보행 생물
   · 지면에서 솟구치는 '거대 지렁이' — 땅을 뚫고 올라와 비행 경로 위로 아치를 그리며 코앞에 다시 꽂힌다 (몸통 접촉 피해, 정점에서 산성탄)
   · 새 적: 가오리 편대(급강하) · 지표 산성 분출체(지면 포대) · 가스 부유체(터지면 사방 탄)
   · 섹터 보스 '군체 모신 티아맷' — 3개 머리 · 촉수 관통/채찍 · 산성 포물탄 · 포자 낭 · 지면 융기 · 포효 충격파
     2단계(50%) '날개 전개' — 협공 포획 · 산성비 · 머리 광선 */
'use strict';
SECTORS.xenos={name:'외계 행성 제노스',desc:'발광 균사 숲이 뒤덮은 외계 행성 지표 · 땅을 뚫고 솟는 거대 생명체 · 가오리 편대 · 섹터 보스: 티아맷',risk:3,reward:'경험치 ×1.5 · 코어 +2',spd:1.15,music:'mid',fog:0x071018,bg:0x03060c,neb:[0x30e0c0,0xc050ff,0x60a0ff],pl:[0x3a6a60,0xc0ffe8],dens:.004,bossKey:'tiamat',midKey:'hive'};
LAYOUT.xenos={meteor:0,comet:0};if(typeof SECT_K!=='undefined')SECT_K.xenos=[.55,.3];if(typeof DUST_C!=='undefined')DUST_C.xenos=[.6,1,.85];if(typeof SCN_HIDE!=='undefined')SCN_HIDE.xenos=1;
if(typeof MV_PLAN!=='undefined')MV_PLAN.xenos=[[13,'right'],[32,'scurve'],[52,'dive']];
{const _mp=makePlan;makePlan=function(sc){if(sc===SECTORS.xenos)return[{t:4,ev:'rays'},{t:9,ev:'worm'},{t:13,ev:'turn_right'},{t:17,ev:'gate'},{t:22,ev:'floaters'},{t:27,ev:'mid'},{t:32,ev:'turn_scurve'},{t:37,ev:'worm'},{t:43,ev:'rays'},{t:47,ev:'gate'},{t:52,ev:'turn_dive'},{t:56,ev:'worm'},{t:64,ev:'boss'}];return _mp(sc);};}
const XN={on:false,worms:[],spT:4,walkT:0};
/* ---------- 재질 ---------- */
const XN_FLESH=new THREE.MeshStandardMaterial({color:0x4a1e48,emissive:0x2a0c30,emissiveIntensity:.9,roughness:.62,metalness:.05,flatShading:true});
const XN_WORM=new THREE.MeshStandardMaterial({color:0x6a2458,emissive:0x5a1040,emissiveIntensity:1.1,roughness:.55,metalness:.05,flatShading:true,fog:false});
const XN_WORM2=new THREE.MeshStandardMaterial({color:0x2a3a3a,emissive:0x104038,emissiveIntensity:.9,roughness:.5,flatShading:true,fog:false});
const XN_SHELL=new THREE.MeshStandardMaterial({color:0x2a3a3a,emissive:0x0c2a28,emissiveIntensity:.7,roughness:.5,metalness:.15,flatShading:true});
const XN_VEIN=new THREE.MeshBasicMaterial({color:0x40ffd0,transparent:true,opacity:.85,blending:THREE.AdditiveBlending,fog:false});
const XN_MAG=new THREE.MeshBasicMaterial({color:0xff50c0,transparent:true,opacity:.85,blending:THREE.AdditiveBlending,fog:false});
/* ---------- 지형 (정점 변위 + 정점 색) ---------- */
function xnGround(){const W=340,L=520,g=new THREE.PlaneGeometry(W,L,44,66);g.rotateX(-PI/2);const p=g.attributes.position,col=new Float32Array(p.count*3);
 for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);const lane=Math.max(0,1-Math.abs(x)/22);const h=(Math.sin(x*.07)*Math.cos(z*.05)*4+Math.sin(x*.21+z*.13)*2.2+Math.sin(z*.31)*1.1)*(1-lane*.85)+(Math.abs(x)>60?Math.sin(x*.04)*9:0);
  p.setY(i,h);const v=(.5+.5*Math.sin(x*.5+z*.37))*(.5+.5*Math.sin(z*.9-x*.2));const vein=v>.82?1:0;col[i*3]=.05+vein*.1;col[i*3+1]=.045+vein*.8+h*.004;col[i*3+2]=.09+vein*.5;}
 g.setAttribute('color',new THREE.BufferAttribute(col,3));g.computeVertexNormals();
 const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,emissive:0x0c1a18,emissiveIntensity:.5,roughness:.95,metalness:0,flatShading:true}));m.frustumCulled=false;return m;}
const xnG=new THREE.Group();xnG.visible=false;scene.add(xnG);const xnTiles=[xnGround(),xnGround()];xnTiles.forEach((t,i)=>{t.position.set(0,-14,-i*520+40);xnG.add(t);});
/* 포자탑 (인스턴스) */
const XN_N=90;const xnStalk=new THREE.InstancedMesh(new THREE.CylinderGeometry(.5,2.2,1,7,1),XN_SHELL,XN_N),xnCap=new THREE.InstancedMesh(new THREE.SphereGeometry(1,10,7),new THREE.MeshStandardMaterial({color:0x40c0b0,emissive:0x20a090,emissiveIntensity:1.1,roughness:.4,transparent:true,opacity:.92}),XN_N);
xnStalk.frustumCulled=xnCap.frustumCulled=false;xnG.add(xnStalk,xnCap);
const xnD=[];for(let i=0;i<XN_N;i++){const s=i%2?1:-1;const x=s*rnd(14,70),h=rnd(8,30);xnD.push({x,z:-rnd(0,520),h,r:rnd(1.6,3.4),c:rnd(.6,1.3),ph:rnd(0,6)});}
xnD.forEach((p,i)=>xnCap.setColorAt(i,new THREE.Color().setHSL(i%5===0?.85:.45+p.c*.1,.85,i%5===0?.55:.42)));
const _xm=new THREE.Matrix4(),_xq=new THREE.Quaternion(),_xs=V3(),_xp=V3(),_xe=new THREE.Euler();
/* 늑골 아치 */
const xnArch=[];{const g=new THREE.TorusGeometry(24,1.4,8,28,PI);for(let i=0;i<5;i++){const m=new THREE.Mesh(g,XN_SHELL);m.position.set(rnd(-6,6),-14,-i*120-80);m.rotation.z=rnd(-.15,.15);xnG.add(m);const v=new THREE.Mesh(new THREE.TorusGeometry(24,.35,6,28,PI),XN_VEIN);m.add(v);xnArch.push(m);}}
/* 원경 거대 보행 생물 */
const xnWalker=new THREE.Group();{const body=mesh(GEO.sph,XN_FLESH,0,0,0,0,0,0,[26,14,40]);xnWalker.add(body);xnWalker.add(mesh(GEO.sph,XN_FLESH,0,8,24,0,0,0,[12,10,16]));for(let k=0;k<4;k++)xnWalker.add(mesh(GEO.sph,XN_MAG,-4+k*3,8,40,0,0,0,1.2));
 const legs=[];for(let k=0;k<6;k++){const s=k%2?1:-1;const L=new THREE.Group();L.position.set(s*20,-4,-24+(k>>1)*24);const up=B(4,46,4,XN_SHELL,s*12,-20,0,0,0,s*.45),lo=B(3,40,3,XN_SHELL,s*28,-56,0,0,0,-s*.2);L.add(up,lo);L.userData={ph:k*1.1,s};xnWalker.add(L);legs.push(L);}
 xnWalker.userData.legs=legs;xnWalker.position.set(105,26,-700);xnWalker.visible=false;scene.add(xnWalker);}
/* ---------- 거대 지렁이 ---------- */
const XW_SEG=28,XW_G=new THREE.CylinderGeometry(1,1.15,1,10,1);XW_G.rotateX(PI/2);
const _wa=V3(),_wb=V3(),_wc=V3(),_we=V3(),_wf=V3();
function xnBez(t,a,c,b,o){const u=1-t;return o.set(u*u*a.x+2*u*t*c.x+t*t*b.x,u*u*a.y+2*u*t*c.y+t*t*b.y,u*u*a.z+2*u*t*c.z+t*t*b.z);}
function xnWorm(){if(!XN.on||state!=='play')return;const x0=rnd(-9,9),x1=clamp(P.x+rnd(-2,2),-9,9);const g=new THREE.Group();const segs=[];
 for(let i=0;i<XW_SEG;i++){const k=i<3?.6+i*.25:1.1-(i/XW_SEG)*.5;const s=new THREE.Mesh(XW_G,i%3===0?XN_WORM2:XN_WORM);s.userData.k=k*3.4;g.add(s);segs.push(s);if(i%2===1){const v=new THREE.Mesh(GEO.torT,XN_MAG);v.scale.set(1.06,1.06,.4);s.add(v);}}
 const maw=new THREE.Group();for(let k=0;k<6;k++){const a=k/6*TAU;const t=mesh(GEO.oct,XN_WORM2,Math.cos(a)*3.2,Math.sin(a)*3.2,0,0,0,a);t.scale.set(1.1,3,1.1);maw.add(t);}maw.add(mesh(GEO.sph,XN_WORM,0,0,-1,0,0,0,3.6));const eye=glow(0xff60c0,11,.9,true);maw.add(eye);g.add(maw);scene.add(g);g.visible=false;
 const w={g,segs,maw,t:-1.2,A:V3(x0,-20,-175),C:V3((x0+x1)/2,34,-100),B:V3(x1,-22,-6),hit:false,shot:0};XN.worms.push(w);
 teleCircle(x0,-6,3,1.1,null,null,0xff50c0);banner('지면 융기','거대 생명체가 땅을 뚫고 나온다','#ff70d0');SFX.roar();shake(.6);
 for(let k=0;k<30;k++)sparks.spawn(x0,-10,-170,rnd(-10,10),rnd(4,22),rnd(-6,6),.6,1,.8,1.2,1.6,1.2);}
function xnWormUpd(d){for(let i=XN.worms.length-1;i>=0;i--){const w=XN.worms[i];w.t+=d*(w.t>1?.62:.42);if(w.t<0)continue;w.g.visible=true;const head=w.t;/* v20.2: 머리가 땅에 닿은 뒤에도 꼬리까지 계속 파고듦 */
  if(head>1&&head<1+XW_SEG*.04&&Math.random()<.6)sparks.spawn(w.B.x+rnd(-3,3),-9,w.B.z+rnd(-3,3),rnd(-9,9),rnd(5,16),rnd(-5,5),.7,.5,.8,.6,1.4,1);
  for(let s=0;s<XW_SEG;s++){const t0=head-s*.04,t1=t0+.04;const seg=w.segs[s];if(t1<=0||t0>=1){seg.visible=false;continue;}seg.visible=true;xnBez(clamp(t0,0,1),w.A,w.C,w.B,_we);xnBez(clamp(t1,0,1),w.A,w.C,w.B,_wf);
   seg.position.copy(_we).add(_wf).multiplyScalar(.5);seg.lookAt(_wf);const len=_we.distanceTo(_wf);const k=seg.userData.k*(1+.06*Math.sin(clock*6-s*.5));seg.scale.set(k,k,len*1.2+.1);}
  const hv=head<1;w.maw.visible=hv;if(hv){xnBez(head,w.A,w.C,w.B,_we);xnBez(Math.min(1,head+.02),w.A,w.C,w.B,_wf);w.maw.position.copy(_wf);w.maw.lookAt(_wf.clone().multiplyScalar(2).sub(_we));w.maw.rotation.z+=clock*2;
   if(head>.3&&head<.7&&w.shot<3&&head>.3+w.shot*.13){w.shot++;aimAt(_wf,P.x+rnd(-2,2),P.y+rnd(-1,1),17,'v',2,2.4);}
   if(head>.5&&Math.random()<.5){rndDir(_wa);sparks.spawn(_wf.x,_wf.y,_wf.z,_wa.x*6,_wa.y*6,_wa.z*6,.9,.3,.7,.5,1.2,1);}}
  /* 몸통 접촉 */
  if(state==='play'&&P.alive&&P.inv<=0){for(const seg of w.segs){if(!seg.visible)continue;const p=seg.position;if(Math.abs(p.z)<3.5&&Math.hypot(P.x-p.x,P.y-p.y)<seg.userData.k*.9+1){hurt(24);pop(P.x,P.y+1.8,0,'거대 생명체 충돌!','#ff70d0');shake(.8);break;}}}
  if(head>=.97&&!w.hit){w.hit=true;explode(w.B.x,-8,w.B.z,3,[.9,.3,.8],0xff50c0);ring(w.B.x,-8,w.B.z,6,0xff50c0,.8,true);shake(1);for(let k=0;k<24;k++)sparks.spawn(w.B.x,-10,w.B.z,rnd(-14,14),rnd(4,20),rnd(-4,4),.6,1,.8,1,1.6,1.2);SFX.thunder&&SFX.thunder(w.B.x);}
  if(w.t>1.06+XW_SEG*.04){scene.remove(w.g);XN.worms.splice(i,1);}}}
/* ---------- 새 적 ---------- */
ENEMY.ray={r:1.5,hp:6,score:220,xp:3,build(){const g=E0();const body=mesh(GEO.sph,XN_FLESH,0,0,0,0,0,0,[1.1,.35,1.6]);g.add(body);for(const s of[-1,1]){const w=mesh(GEO.sph,XN_SHELL,s*1.8,0,-.2,0,0,s*.2,[1.9,.14,1.1]);g.add(w);g.userData.spin.push&&0;}const v=mesh(GEO.sph,XN_MAG,0,.2,.9,0,0,0,.35);g.add(v);g.userData.mz.push(V3(0,0,1.4));g.userData.wings=g.children.slice(1,3);return g;}};
ENEMY.ray.upd=(e,d)=>{const p=e.pos;e.t+=d;const ws=e.m.userData.wings;if(ws)ws.forEach((w,i)=>w.rotation.z=(i?1:-1)*(.2+Math.sin(e.t*9+e.ph)*.5));
 if(e.st===0){p.z+=52*d;p.y=e.y0+Math.sin(e.t*2+e.ph)*1.5;if(p.z>=e.hold){e.st=1;e.t=0;e.dx=P.x-p.x;e.dy=P.y-p.y;}}
 else if(e.st===1){const k=Math.min(1,e.t/1.1);p.x=e.x0+e.dx*k;p.y=e.y0+e.dy*k*1.1-Math.sin(k*PI)*3;p.z+=22*d;e.m.rotation.z=-e.dx*.08*(1-k);if(e.t>1.1){e.st=2;aimAt(muzzleW(e),P.x,P.y,20,'v',1);}}
 else{p.z+=46*d;p.y+=8*d;}};
ENEMY.spitter={r:2,hp:20,score:460,xp:5,build(){const g=E0();g.add(mesh(GEO.sph,XN_FLESH,0,0,0,0,0,0,[2,1.2,2]));const neck=new THREE.Group();neck.position.y=.8;neck.add(Cy(.4,.9,2.4,XN_SHELL,0,1.2,0,0,0,0,8));neck.add(mesh(GEO.sph,XN_MAG,0,2.5,.3,0,0,0,.5));g.add(neck);for(let k=0;k<5;k++){const a=k/5*TAU;g.add(mesh(GEO.oct,XN_SHELL,Math.cos(a)*1.8,.3,Math.sin(a)*1.8,0,0,0,[.4,1,.4]));}g.userData.tur=[neck];g.userData.mz.push(V3(0,3.3,.6));return g;}};
ENEMY.spitter.upd=(e,d)=>{const p=e.pos;p.z+=42*sector.spd*d;for(const h of e.m.userData.tur){_v.set(P.x,P.y,0);h.parent.worldToLocal(_v);h.rotation.y=Math.atan2(_v.x,_v.z);h.rotation.x=-Math.atan2(_v.y,Math.hypot(_v.x,_v.z))*.5;}
 if(e.wind<=0&&p.z>-140&&p.z<-26){e.fire-=d*Math.min(1.3,diff());if(e.fire<=0){e.fire=rnd(2.4,3.4);windup(e,.6,()=>{const m=muzzleW(e);for(let k=0;k<3;k++)fireEB(m.x,m.y,m.z,(e.lockX-m.x)*.09+rnd(-1.5,1.5),9+k*2,(0-m.z)*.09,'v',{});},false);}}};
ENEMY.floater={r:1.6,hp:5,score:180,xp:2,build(){const g=E0();g.add(mesh(GEO.sph,new THREE.MeshStandardMaterial({color:0x80ffc0,emissive:0x30c080,emissiveIntensity:1.2,transparent:true,opacity:.75,roughness:.3}),0,0,0,0,0,0,[1.3,1.5,1.3]));for(let k=0;k<4;k++)g.add(Cy(.05,.12,1.6,XN_SHELL,rnd(-.6,.6),-1.6,rnd(-.6,.6),0,0,0,5));g.add(glow(0x80ffc0,3.5,.45,true));return g;}};
ENEMY.floater.upd=(e,d)=>{const p=e.pos;e.t+=d;p.z+=(16+sector.spd*10)*d;p.x=e.x0+Math.sin(e.t*.8+e.ph)*2;p.y=e.y0+Math.sin(e.t*1.3+e.ph)*1.2;e.m.scale.setScalar(1.35*(1+.06*Math.sin(e.t*5)));
 if(p.z>-9&&p.z<6&&Math.hypot(P.x-p.x,P.y-p.y)<3.2&&!e.popd){e.popd=1;killEnemy(e,false);}};
ENEMY.floater.onKill=e=>{const p=e.pos;for(let k=0;k<8;k++){const a=k/8*TAU+rnd(-.2,.2);fireEB(p.x,p.y,p.z,Math.cos(a)*8,Math.sin(a)*8,6,'v');}ring(p.x,p.y,p.z,2,0x80ffc0,.4);for(let k=0;k<16;k++){rndDir(_v);sparks.spawn(p.x,p.y,p.z,_v.x*9,_v.y*9,_v.z*9,.5,1,.7,.5,.9,1.5);}};
Object.assign(W,{
 rays(){const c=rnd(-4,4);for(let i=0;i<5;i++){const k=i-2;addEnemy('ray',c+k*3.2,5+Math.abs(k)*1.1,-230-Math.abs(k)*9,{hold:rnd(-70,-55)});}toast('가오리 편대 급강하!',true);},
 spitters(){const n=stage>=3?3:2;for(let i=0;i<n;i++)addEnemy('spitter',(i-(n-1)/2)*8+rnd(-1,1),-11.5,-210-i*12,{scale:1.3});},
 floaters(){for(let i=0;i<6;i++)addEnemy('floater',rnd(-10,10),rnd(-2,5),-200-i*14,{});toast('가스 부유체 — 터지면 사방으로 탄이 날아갑니다',true);},
});
{const _se=startEvent;startEvent=function(k){if(k==='worm'){xnWorm();return;}if(k==='rays'){W.rays();return;}if(k==='floaters'){W.floaters();return;}return _se.apply(this,arguments);};}
{const _wp=wavePool;wavePool=function(){const p=_wp.apply(this,arguments);if(sector===SECTORS.xenos)p.push('rays','spitters','floaters','spitters');return p;};}
/* ---------- 섹터 적용 / 갱신 ---------- */
{const _as=applySector;applySector=function(sc){_as(sc);XN.on=sc===SECTORS.xenos;xnG.visible=XN.on;xnWalker.visible=XN.on;if(XN.on){bgG.visible=true;stars.visible=true;scenery.forEach(m=>m.visible=false);scene.fog.color.setHex(0x071018);scene.fog.density=.0046;rimL.color.setHex(0x40c0a0);sun.intensity=1.2;sun.color.setHex(0xb0ffe0);hemi.intensity=.4;hemi.color.setHex(0x60a0c0);XN.spT=5;xnTiles.forEach((t,i)=>t.position.z=-i*520+40);xnWalker.position.set(105,26,-700);}
 else{XN.worms.forEach(w=>scene.remove(w.g));XN.worms.length=0;if(XN.wasOn){sun.intensity=2.1;sun.color.setHex(0xfff2e0);hemi.color.setHex(0x9ab4ff);}}XN.wasOn=XN.on;};}
function xenosUpdate(d,spd,play){if(!XN.on)return;const f=42*SECTORS.xenos.spd*(typeof boostMul==='number'?boostMul:1)*(boss?.3:1);
 for(const t of xnTiles){t.position.z+=f*d;if(t.position.z>560)t.position.z-=1040;}
 for(let i=0;i<XN_N;i++){const p=xnD[i];p.z+=f*d;if(p.z>40)p.z-=560;_xe.set(0,p.ph,0);_xq.setFromEuler(_xe);_xp.set(p.x,-14+p.h/2,p.z);_xs.set(p.r,p.h,p.r);_xm.compose(_xp,_xq,_xs);xnStalk.setMatrixAt(i,_xm);
  const cs=p.r*(.95+.1*Math.sin(clock*1.5+p.ph));_xp.set(p.x,-14+p.h,p.z);_xs.set(cs,cs*.75,cs);_xm.compose(_xp,_xq,_xs);xnCap.setMatrixAt(i,_xm);}
 xnStalk.instanceMatrix.needsUpdate=xnCap.instanceMatrix.needsUpdate=true;xnCap.material.emissiveIntensity=1.1+.3*Math.sin(clock*1.2);
 for(const a of xnArch){a.position.z+=f*d;if(a.position.z>60){a.position.z-=600;a.position.x=rnd(-6,6);}}
 xnWalker.position.z+=f*d*.35;if(xnWalker.position.z>-150){xnWalker.position.z=-900;xnWalker.position.x=(Math.random()<.5?-1:1)*rnd(95,130);}XN.walkT+=d;for(const L of xnWalker.userData.legs){const s=Math.sin(XN.walkT*1.1+L.userData.ph);L.rotation.x=s*.35;L.position.y=-4+Math.max(0,s)*3;}
 if(state==='play')xnWormUpd(Math.min(.1,d));else if(XN.worms.length&&/^(over|hangar|title|route|testroom|missions)$/.test(state)){for(const w of XN.worms)scene.remove(w.g);XN.worms.length=0;}
 if(play&&state==='play'&&!boss&&!mid){XN.spT-=d;if(XN.spT<=0){XN.spT=rnd(5,8)/Math.min(1.3,diff());W.spitters();}}
 if(!TURN&&play)camRoll+=((Math.sin(clock*.4)*.03)-camRoll)*Math.min(1,d*2);}
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);xenosUpdate(d,spd,play);};}
{const _cw=clearWorld;clearWorld=function(){XN.worms.forEach(w=>scene.remove(w.g));XN.worms.length=0;return _cw.apply(this,arguments);};}

/* ================= 보스: 군체 모신 티아맷 ================= */
const TIAMAT={key:'tiamat',name:'군체 모신 티아맷',sub:'거대 생체 군체 · 세 머리 · 촉수 · 산성 포물탄 · 포자 낭 · 지면 융기',hp:1550,special:'xenos',build(){
 const g=new THREE.Group(),parts=[],body=new THREE.Group();g.add(body);
 body.add(mesh(GEO.sph,XN_FLESH,0,0,0,0,0,0,[7.5,5.2,6]));body.add(mesh(GEO.sph,XN_SHELL,0,2.6,-1.5,0,0,0,[6.2,3,5]));for(let k=0;k<7;k++){const a=k/7*PI-PI/2;body.add(mesh(GEO.oct,XN_SHELL,Math.sin(a)*6.4,3+Math.cos(a)*2.5,-2,0,0,-a,[.8,2.6,.8]));}
 const maw=new THREE.Group();maw.position.set(0,-.8,5.6);for(let k=0;k<8;k++){const a=k/8*TAU;const t=mesh(GEO.oct,XN_SHELL,Math.cos(a)*2.4,Math.sin(a)*2,0,0,0,a);t.scale.set(.6,1.8,.6);maw.add(t);}body.add(maw);
 const core=mesh(GEO.sph,glowM(0xff80d0,3.2),0,-.8,5.2,0,0,0,1.9);body.add(core);const cg=glow(0xff70d0,5,0,true);cg.position.set(0,-.8,5.6);body.add(cg);parts.push({kind:'core',obj:core,r:2.6,hp:1});
 /* 세 머리 */
 const heads=[];for(const [x,y,z] of[[-6.5,3.5,2],[6.5,3.5,2],[0,6.5,1]]){const n=new THREE.Group();n.position.set(x,y,z);let par=n;for(let i=0;i<4;i++){const sg=new THREE.Group();sg.position.z=i?1.5:0;sg.add(Cz(.7-i*.08,.8-i*.08,1.6,i%2?XN_FLESH:XN_SHELL,0,0,.8,8));par.add(sg);par=sg;}
  const hd=new THREE.Group();hd.position.z=1.6;hd.add(mesh(GEO.sph,XN_FLESH,0,0,0,0,0,0,[1.4,1.1,1.8]));for(const s of[-1,1])hd.add(mesh(GEO.sph,XN_MAG,s*.6,.4,1.2,0,0,0,.3));hd.add(mesh(GEO.oct,XN_SHELL,0,1,-.4,0,0,0,[.5,1.4,.5]));const ch=glow(0xff50c0,1.6,0,true);ch.position.z=1.8;hd.add(ch);hd.userData={ch};par.add(hd);body.add(n);heads.push({n,hd,ph:rnd(0,6)});parts.push({kind:'gun',obj:hd,r:1.7,hp:120});}
 /* 포자 낭 4 */
 const sacs=[];for(const [x,y,z] of[[-4.6,-2.6,2.5],[4.6,-2.6,2.5],[-3,4.2,3],[3,4.2,3]]){const sc=new THREE.Group();sc.position.set(x,y,z);sc.add(mesh(GEO.sph,new THREE.MeshStandardMaterial({color:0x60ff90,emissive:0x30ff80,emissiveIntensity:1.8,transparent:true,opacity:.82,roughness:.2}),0,0,0,0,0,0,[1.1,1.1,1.3]));const ch=glow(0x90ffb0,1.2,0,true);ch.position.z=1.2;sc.add(ch);sc.userData={ch};body.add(sc);sacs.push(sc);parts.push({kind:'sac',obj:sc,r:1.6,hp:100});}
 /* 촉수 뿌리 */
 const tents=[];for(const [x,y,z,rx,ry] of[[-5.5,-3.4,1,-.9,-.6],[5.5,-3.4,1,-.9,.6],[-7.5,0,0,-.2,-1.1],[7.5,0,0,-.2,1.1]]){const root=new THREE.Group();root.position.set(x,y,z);root.rotation.set(rx,ry,0);body.add(root);let par=root,r0=.8;for(let i=0;i<6;i++){const sg=new THREE.Group();sg.position.z=i?1.2:0;const r1=r0*.84;sg.add(Cz(r1,r0,1.3,i%2?XN_FLESH:XN_SHELL,0,0,.6,8));par.add(sg);par=sg;r0=r1;}const tip=glow(0xff50d0,1.6,1,true);tip.position.z=1.4;par.add(tip);tents.push({root,tip,ph:rnd(0,6)});}
 /* 날개 (2단계 전개) */
 const wings=[];for(const s of[-1,1]){const w=new THREE.Group();w.position.set(s*5,2,-2);const m=mesh(GEO.sph,new THREE.MeshStandardMaterial({color:0x6a2a70,emissive:0xa040c0,emissiveIntensity:.8,transparent:true,opacity:.7,side:THREE.DoubleSide,roughness:.6}),s*8,2,0,0,0,s*.3,[9,4,.4]);w.add(m);for(let k=0;k<4;k++)w.add(B(.3,.3,.3,XN_MAG,s*(3+k*3.4),2.5+k*.6,.2));w.scale.set(.01,.01,.01);body.add(w);wings.push(w);}
 g.userData={body,maw,core,cg,heads,sacs,tents,wings};return{g,parts,front:7};}};
SPECIAL_BOSSES.tiamat=TIAMAT;POSE.tiamat={s:1.75,y:2.2,yaw:0,front:-44};ENG.tiamat='TIAMAT BROOD MOTHER';
if(typeof STYLE!=='undefined')STYLE.tiamat={tag:'거대 생체 군체',sig:[],amb:.85};if(typeof ULT_KIND!=='undefined')ULT_KIND.tiamat='collapse';
Object.assign(PAT,{
 headBeams(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.ct=0;const u=b.g.userData;const hs=u.heads.filter(h=>b.parts.find(p=>p.obj===h.hd&&p.alive));toast('머리 광선 — 광선 사이로!',true);SFX.charge(1.2,0,.08);
   hs.forEach((h,i)=>{const w=h.hd.getWorldPosition(V3());const dir=i%2?1:-1;beamLine(w,clamp(P.x+(i-1)*5,-11,11),1,PI/2,{tele:1.3/Math.min(1.3,diff()),fire:.9,w:.5,color:0xff50c0,dmg:20,rot:ph?dir*.25:0});});}
  return b.ct>3;},
 quake(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.ct=0;b.k=0;b.n2=ph?8:6;toast('지면 융기 — 붉은 원 밖으로!',true);SFX.roar();}
  if(b.k<b.n2&&b.ct>b.k*.3){b.k++;const x=clamp(P.x+rnd(-5,5),-BX,BX),y=clamp(P.y+rnd(-2,2),BYL,BYH);teleCircle(x,y,1.9,1.1/Math.min(1.3,diff()),t=>{impactAt(t.x,t.y,1.9,24);for(let i=0;i<10;i++)sparks.spawn(t.x,-8,0,rnd(-6,6),rnd(8,22),rnd(-3,3),.6,1,.8,.9,1.4,1.2);shake(.35);},null,0xff50c0);}
  return b.k>=b.n2&&b.ct>b.n2*.3+1.4;},
 roar(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.ct=0;b.k=0;banner('포효','충격파 — 틈을 찾아라','#ff70d0');SFX.braam&&SFX.braam();shake(.8);}
  if(b.k<(ph?4:3)&&b.ct>b.k*.7){b.k++;const w=b.core.wp,n=Math.round(26*Math.min(1.4,bulletDens())),gap=rnd(0,TAU);for(let i=0;i<n;i++){const a=i/n*TAU;let da=Math.abs(((a-gap+PI)%TAU+TAU)%TAU-PI);if(da<.5)continue;fireEB(w.x,w.y,w.z,Math.cos(a)*9,Math.sin(a)*6,15,'f');}ring(w.x,w.y,w.z+2,5,0xff70d0,.6);}
  return b.ct>(ph?3.6:3);},
 acidRain(b,d,ph){b.ct+=d;b.tt=(b.tt||0)+d;if(b.n===0){b.n=1;b.ct=0;b.tt=0;toast('산성비 — 위에서 쏟아진다',true);}
  if(b.tt>.16){b.tt=0;const x=rnd(-12,12);fireEB(x,10,-30+rnd(-5,5),rnd(-1,1),-9,8,'v',{burst:Math.random()<.3?rnd(.7,1):0});}
  return b.ct>3.2;},
});
Object.assign(WNAME,{headBeams:'머리 광선',quake:'지면 융기',roar:'포효 충격파',acidRain:'산성비'});
const PL_T1=['tentStrike','acidArc','quake','sporeBloom','tentSweep','roar','larvaSwarm','acidArc'],PL_T2=['tentGrab','headBeams','acidRain','quake','tentStrike','roar','sporeBloom','headBeams','tentSweep'];
PATLIST.tiamat=PL_T1.slice();
{const _sb=spawnBoss;spawnBoss=function(f){const r=_sb.apply(this,arguments);if(boss&&boss.def&&boss.def.key==='tiamat'){PATLIST.tiamat=PL_T1.slice();boss.form=1;}return r;};}
{const _ub=updateBoss;updateBoss=function(d){const b=boss;const k=b&&b.def&&b.def.key;_ub.apply(this,arguments);if(!b||boss!==b||k!=='tiamat')return;const u=b.g.userData;u.cg.material.opacity=.5+.4*Math.sin(clock*5);u.maw.rotation.z+=d*.6;u.maw.scale.setScalar(1+.08*Math.sin(clock*4));
 u.heads.forEach((h,i)=>{h.n.rotation.y=Math.sin(clock*1.1+h.ph)*.35*(i===2?.3:1);h.n.rotation.x=Math.sin(clock*1.7+h.ph)*.2;});u.tents.forEach(t=>{t.root.rotation.z=Math.sin(clock*1.3+t.ph)*.25;});
 if(b.form===2)u.wings.forEach(w=>{const s=Math.min(1,w.scale.x+d*.6);w.scale.setScalar(s);w.rotation.z=Math.sin(clock*2.2)*.15*(w.position.x<0?1:-1);});
 if(b.st==='fight'&&b.form===1&&b.core.hp<b.core.max*.5){b.form=2;clearEB(true);shake(1);ring(b.core.wp.x,b.core.wp.y,b.core.wp.z,14,0xff50c0,.9);banner('날개 전개','티아맷이 분노한다','#ff70d0');PATLIST.tiamat=PL_T2.slice();SFX.roar();if(typeof reShield==='function')reShield(b);}};}
/* 테스트 룸 */
{const add=(id,v,t)=>{const s=$(id);if(s&&![...s.options].some(o=>o.value===v)){const o=document.createElement('option');o.value=v;o.textContent=t;s.appendChild(o);}};add('tSector','xenos',SECTORS.xenos.name);add('tBoss','tiamat',TIAMAT.name);}
window.__armada.xenos={XN,TIAMAT};
