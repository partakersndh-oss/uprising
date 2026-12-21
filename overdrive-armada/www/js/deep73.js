/* v20.8 — 신규 스테이지 ② 심해 행성 탈라사 (deep) + 보스 '심연의 포식자 아비스 앵글러'
   · 빛이 닿지 않는 외계 바다 속: 위에서 내리꽂는 물빛 기둥, 떠다니는 해양 눈, 해저 암반과 발광 해초 숲, 저 멀리 지나가는 거대 생물 그림자
   · 위험: 발광 해파리(주기적으로 전기 방전 — 가까이 있으면 감전) · 해류(기체를 한쪽으로 밀어냄)
   · 보스 아비스 앵글러: 발광 미끼로 끌어당기기 · 턱 돌진 · 기포 기뢰 · 음파 고리 · (2단계) 심연의 어둠 */
'use strict';
SECTORS.deep={name:'심해 행성 탈라사',desc:'빛이 닿지 않는 외계 바다 · 발광 해파리의 전기장과 거센 해류 · 섹터 보스: 아비스 앵글러',risk:3,reward:'점수 ×1.6 · 코어 +2',spd:.95,music:'mid',fog:0x0c3e5e,bg:0x0c3e5e,neb:[0x30a0ff,0x40ffd0,0x8060ff],pl:[0x103050,0x80e0ff],dens:.0035,bossKey:'angler'};
LAYOUT.deep={meteor:0,comet:0};if(typeof SECT_K!=='undefined')SECT_K.deep=[.5,.3];if(typeof DUST_C!=='undefined')DUST_C.deep=[.5,.85,1];if(typeof SCN_HIDE!=='undefined')SCN_HIDE.deep=1;
if(typeof MV_PLAN!=='undefined')MV_PLAN.deep=[[16,'dive'],[36,'left'],[54,'right']];
{const _mp=makePlan;makePlan=function(sc){if(sc===SECTORS.deep)return[{t:4,ev:'jellies'},{t:8,ev:'gate'},{t:12,ev:'current'},{t:16,ev:'turn_dive'},{t:20,ev:'jellies'},{t:25,ev:'zigzag'},{t:29,ev:'mid'},{t:34,ev:'current'},{t:36,ev:'turn_left'},{t:40,ev:'jellies'},{t:44,ev:'gate'},{t:47,ev:'fork'},{t:58,ev:'jellies'},{t:61,ev:'current'},{t:68,ev:'boss'}];return _mp(sc);};}
const DP={on:false,wasOn:false,g:new THREE.Group(),kelp:[],rays:[],cur:null,seen:{},dark:0};DP.g.visible=false;scene.add(DP.g);
/* 해저 */
{const geo=new THREE.PlaneGeometry(240,560,48,112);const p=geo.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);p.setZ(i,Math.sin(x*.11)*2.4+Math.cos(y*.07+x*.05)*3+(Math.abs(x)>30?(Math.abs(x)-30)*.5:0)+Math.random()*.8);}geo.computeVertexNormals();
 const m=new THREE.MeshStandardMaterial({color:0x082030,emissive:0x010a12,roughness:1,metalness:0,flatShading:true});DP.tiles=[];for(let k=0;k<2;k++){const t=new THREE.Mesh(geo,m);t.rotation.x=-PI/2;t.position.set(0,-17,-k*560+40);DP.g.add(t);DP.tiles.push(t);}}
/* 발광 해초 */
const DPM={kelp:new THREE.MeshStandardMaterial({color:0x0a3a30,emissive:0x0a5a48,emissiveIntensity:.8,roughness:.7,side:THREE.DoubleSide}),tip:glowM(0x40ffd0,2.6),tip2:glowM(0xb070ff,2.6),rock:new THREE.MeshStandardMaterial({color:0x14303c,roughness:.9,flatShading:true})};
function dpKelp(K,z){const side=Math.random()<.5?-1:1;const kl=K.kind==='kelp';K.g.position.set(side*rnd(kl?13:11,kl?36:26),-17,z);if(K.kind)K.g.scale.setScalar(kl?rnd(1.5,2.2):rnd(1.8,2.6));else K.g.scale.setScalar(rnd(.8,1.5));K.g.rotation.y=rnd(0,TAU);}
/* 최적화: 십자 잎 2장을 한 기하로 합쳐 모든 해초가 공유 (그리기 호출 ↓) */
const DP_LEAF=(()=>{const w=.7,pos=[-w,0,0, w,0,0, w,1,0, -w,1,0, 0,0,-w, 0,0,w, 0,1,w, 0,1,-w],idx=[0,1,2,0,2,3,4,5,6,4,6,7],uv=[0,0,1,0,1,1,0,1,0,0,1,0,1,1,0,1];const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g;})();
for(let k=0;k<34;k++){const g=new THREE.Group();const segs=[];let y=0;const n=5+Math.floor(Math.random()*3);for(let s=0;s<n;s++){const h=rnd(2.4,3.6);const seg=new THREE.Group();seg.position.y=y;const lf=new THREE.Mesh(DP_LEAF,DPM.kelp);lf.scale.y=h;seg.add(lf);
  (segs.length?segs[segs.length-1]:g).add(seg);if(segs.length)seg.position.y=segs[segs.length-1].userData.h;seg.userData.h=h;segs.push(seg);y=0;}
 const tip=mesh(GEO.sph,Math.random()<.7?DPM.tip:DPM.tip2,0,segs[segs.length-1].userData.h,0,0,0,0,.35);segs[segs.length-1].add(tip);if(Math.random()<.35)g.add(mesh(GEO.rock,DPM.rock,rnd(-2,2),0,rnd(-2,2),0,0,0,rnd(1.5,3)));
 DP.g.add(g);const K={g,segs,ph:rnd(0,6)};dpKelp(K,-480+k*15);DP.kelp.push(K);}
/* 물빛 기둥 */
{const c=document.createElement('canvas');c.width=64;c.height=256;const g=c.getContext('2d');const gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,'rgba(160,230,255,.9)');gr.addColorStop(1,'rgba(160,230,255,0)');g.fillStyle=gr;g.fillRect(0,0,64,256);
 const gx=g.createLinearGradient(0,0,64,0);gx.addColorStop(0,'rgba(0,0,0,1)');gx.addColorStop(.5,'rgba(0,0,0,0)');gx.addColorStop(1,'rgba(0,0,0,1)');g.globalCompositeOperation='destination-out';g.fillStyle=gx;g.fillRect(0,0,64,256);const t=new THREE.CanvasTexture(c);
 for(let k=0;k<10;k++){const m=new THREE.MeshBasicMaterial({map:t,transparent:true,opacity:.3,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false});const r=new THREE.Mesh(new THREE.PlaneGeometry(rnd(5,11),70),m);r.position.set(rnd(-40,40),18,-60-k*30);r.rotation.z=rnd(-.35,.35);DP.g.add(r);DP.rays.push({r,ph:rnd(0,6)});}}
/* 수면 쪽이 밝은 바다 배경 */
{const c=document.createElement('canvas');c.width=8;c.height=256;const g=c.getContext('2d');const gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,'#1a6a96');gr.addColorStop(.3,'#10507a');gr.addColorStop(.55,'#0c3e5e');gr.addColorStop(1,'#0c3e5e');g.fillStyle=gr;g.fillRect(0,0,8,256);
 const t=new THREE.CanvasTexture(c);const bd=new THREE.Mesh(new THREE.PlaneGeometry(2400,900),new THREE.MeshBasicMaterial({map:t,fog:false,depthWrite:false}));bd.position.set(0,110,-640);DP.g.add(bd);DP.bd=bd;
 const sf=new THREE.Mesh(new THREE.PlaneGeometry(1600,1600),new THREE.MeshBasicMaterial({color:0x3ab0e0,transparent:true,opacity:.18,fog:false,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending}));sf.rotation.x=PI/2;sf.position.y=60;DP.g.add(sf);}
/* 해양 눈 */
{const N=600,pos=new Float32Array(N*3);for(let i=0;i<N;i++)pos.set([rnd(-50,50),rnd(-16,24),rnd(-300,20)],i*3);const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));
 DP.snow=new THREE.Points(geo,new THREE.PointsMaterial({color:0x9fe8ff,size:.35,transparent:true,opacity:.7,blending:THREE.AdditiveBlending,depthWrite:false}));DP.g.add(DP.snow);}
/* 거대 생물 그림자 */
{const g=new THREE.Group();const m=new THREE.MeshBasicMaterial({color:0x020a12,transparent:true,opacity:.75,fog:false});g.add(mesh(GEO.sph,m,0,0,0,0,0,0,[30,7,9]));g.add(mesh(GEO.cone,m,-38,0,0,0,0,PI/2,[8,18,3]));for(const s of[-1,1])g.add(mesh(GEO.cone,m,4,-2,s*10,s*.5,0,PI/2,[3,14,1.2]));
 for(let k=0;k<6;k++){const l=glow(0x40c8ff,2.4,.8,true);l.position.set(20-k*7,1,7.5);g.add(l);}g.position.set(260,24,-520);DP.whale=g;DP.g.add(g);}
/* ---------- 해파리 ---------- */
const DP_JM={bell:new THREE.MeshStandardMaterial({color:0x60c8ff,emissive:0x2080ff,emissiveIntensity:1.6,transparent:true,opacity:.55,roughness:.2,side:THREE.DoubleSide,depthWrite:false}),bell2:new THREE.MeshStandardMaterial({color:0xd080ff,emissive:0xa040ff,emissiveIntensity:1.6,transparent:true,opacity:.55,roughness:.2,side:THREE.DoubleSide,depthWrite:false}),
 core:glowM(0xbff4ff,3),ten:new THREE.LineBasicMaterial({color:0x80e0ff,transparent:true,opacity:.7,blending:THREE.AdditiveBlending})};
ENEMY.jelly={r:1.5,hp:5,score:220,xp:3,build(){const g=E0(),bm=Math.random()<.65?DP_JM.bell:DP_JM.bell2;const bell=new THREE.Mesh(new THREE.SphereGeometry(1.4,20,12,0,TAU,0,PI*.55),bm);g.add(bell);g.add(mesh(GEO.sph,DP_JM.core,0,.2,0,0,0,0,.5));
 const ten=[];for(let k=0;k<7;k++){const a=k/7*TAU;const pts=[];for(let s=0;s<8;s++)pts.push(new THREE.Vector3(Math.cos(a)*.9,-s*.55,Math.sin(a)*.9));const geo=new THREE.BufferGeometry().setFromPoints(pts);const l=new THREE.Line(geo,DP_JM.ten);g.add(l);ten.push({l,a});}
 const zap=new THREE.Mesh(new THREE.RingGeometry(.8,1,40),new THREE.MeshBasicMaterial({color:0x9fe8ff,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));g.add(zap);
 g.userData={bell,ten,zap};g.userData.mz=[V3(0,0,0)];g.userData.spin=[];return g;}};
ENEMY.jelly.upd=(e,d)=>{const p=e.pos,u=e.m.userData;if(e.st===0){p.z+=26*d;if(p.z>=e.hold){e.st=1;e.t=0;e.zt=rnd(1.5,2.5);}}else{p.z+=3*d;p.x+=Math.sin(e.t*.6+e.ph)*d*1.4+(P.x-p.x)*d*.12;p.y+=Math.sin(e.t*1.8+e.ph)*d*1.6+(P.y-p.y)*d*.08;if(e.t>16)p.z+=14*d;}
 const pul=.5+.5*Math.sin(e.t*3.2+e.ph);u.bell.scale.set(1+pul*.15,1-pul*.18,1+pul*.15);for(const t of u.ten){const pa=t.l.geometry.attributes.position;for(let s=1;s<8;s++)pa.setX(s,Math.cos(t.a)*.9+Math.sin(e.t*3+s*.7+t.a)*.25*s/4);pa.needsUpdate=true;}
 e.m.lookAt(_v.set(p.x,p.y+10,p.z));e.m.rotation.x=0;
 if(e.st===1){e.zt-=d;const z=u.zap;if(e.zt<.7&&e.zt>0){z.material.opacity=.3+.3*Math.sin(clock*40);z.scale.setScalar(1+(.7-e.zt)*1.2);}
  if(e.zt<=0){e.zt=rnd(2.4,3.2);z.material.opacity=1;z.scale.setScalar(4.2);for(let k=0;k<10;k++){const a=rnd(0,TAU);sparks.spawn(p.x+Math.cos(a)*3,p.y+Math.sin(a)*3,p.z,Math.cos(a)*6,Math.sin(a)*6,0,.6,.9,1.6,.4,.5,1);}
   if(P.alive&&Math.hypot(P.x-p.x,P.y-p.y)<3.6&&Math.abs(p.z)<6){hurt(10);sparks.spawn(P.x,P.y,0,0,4,0,.6,.9,1.6,.4,.6,1);}SFX.zap?SFX.zap(p.x):SFX.hit&&SFX.hit();}
  else if(e.zt>.7)z.material.opacity=Math.max(0,z.material.opacity-d*3);}};
W.jellies=function(){const n=6+Math.min(5,stage+(loop||0)*2);const cx=clamp(P.x,-6,6);for(let k=0;k<n;k++)addEnemy('jelly',clamp(cx+rnd(-11,11),-12,12),rnd(-3,5.5),-120-k*9,{hold:rnd(-34,-18),ph:rnd(0,6),scale:rnd(1,1.35)});
 if(!DP.seen.jelly){DP.seen.jelly=1;toast('발광 해파리 — 빛이 번쩍이면 전기 방전! 가까이 가지 마라',true);}};
/* ---------- 해류 ---------- */
function dpCurrent(){const dir=Math.random()<.5?1:-1;DP.cur={dir,t:0,dur:4.6};banner(dir>0?'해류 →':'← 해류','거센 해류가 기체를 밀어낸다 — 거슬러 버텨라','#7ff6ff');SFX.whoosh&&SFX.whoosh(0);}
function dpCurUpd(d){const c=DP.cur;if(!c)return;c.t+=d;const k=c.t<.6?c.t/.6:c.t>c.dur-.6?(c.dur-c.t)/.6:1;if(P.alive&&state==='play')P.x=clamp(P.x+c.dir*6*k*d,-BX,BX);
 for(let i=0;i<4;i++)sparks.spawn(-c.dir*16,rnd(BYL-2,BYH+3),rnd(-40,4),c.dir*rnd(30,50),rnd(-1,1),rnd(4,10),.5,.85,1,.3,.6,1);if(c.t>=c.dur)DP.cur=null;}
/* ---------- 갱신 ---------- */
function dpUpdate(d,spd,play){if(!DP.on){if(DP.dark>0)dpDark(0);return;}const f=42*SECTORS.deep.spd*(typeof boostMul==='number'?boostMul:1)*(boss?.3:1);
 for(const t of DP.tiles){t.position.z+=f*d;if(t.position.z>320)t.position.z-=1120;}
 for(const K of DP.kelp){K.g.position.z+=f*d;if(K.g.position.z>50)dpKelp(K,K.g.position.z-510);for(let s=0;s<K.segs.length;s++){K.segs[s].rotation.z=Math.sin(clock*1.1+K.ph+s*.6)*.12;K.segs[s].rotation.x=Math.cos(clock*.8+K.ph+s*.5)*.08;}}
 for(const R of DP.rays){R.r.position.z+=f*d*.3;if(R.r.position.z>20)R.r.position.z-=300;R.r.material.opacity=.2+.12*Math.sin(clock*.7+R.ph);R.r.position.x+=Math.sin(clock*.2+R.ph)*d*.6;}
 const pa=DP.snow.geometry.attributes.position;for(let i=0;i<pa.count;i++){let z=pa.getZ(i)+f*d*.6;let y=pa.getY(i)-d*.4;if(z>20)z-=320;if(y<-16)y+=40;pa.setZ(i,z);pa.setY(i,y);}pa.needsUpdate=true;
 const w=DP.whale;w.position.x-=d*9;w.position.y=24+Math.sin(clock*.2)*4;w.rotation.y=PI;if(w.position.x<-280){w.position.x=280;w.position.z=-rnd(420,620);}
 if(Math.random()<d*14)sparks.spawn(rnd(-14,14),rnd(-15,-6),rnd(-60,-5),rnd(-.5,.5),rnd(2,4),0,.6,.9,1,.25,3,1);
 dpCurUpd(d);}
/* 어둠 연출(보스 2단계) */
{const st=document.createElement('style');st.textContent='#dpDark{position:fixed;inset:0;pointer-events:none;z-index:4;opacity:0;transition:opacity .6s;background:radial-gradient(circle at var(--x,50%) var(--y,60%),rgba(0,0,0,0) 0,rgba(0,0,0,0) 120px,rgba(0,4,10,.94) 300px)}';document.head.appendChild(st);document.body.insertAdjacentHTML('beforeend','<div id="dpDark"></div>');}
function dpDark(v){DP.dark=v;$('dpDark').style.opacity=v;}
function dpDarkFollow(){if(DP.dark<=0)return;_v.set(P.x,P.y,0).project(cam);const el=$('dpDark');el.style.setProperty('--x',((_v.x*.5+.5)*100)+'%');el.style.setProperty('--y',((-_v.y*.5+.5)*100)+'%');}
{const _as=applySector;applySector=function(sc){_as.apply(this,arguments);DP.on=sc===SECTORS.deep;DP.g.visible=DP.on;DP.cur=null;
 if(DP.on){bgG.visible=false;stars.visible=false;scenery.forEach(m=>m.visible=false);scene.fog.color.setHex(0x0c3e5e);scene.fog.density=.0075;rimL.color.setHex(0x40c8ff);DP.hi=hemi.intensity;sun.intensity=.9;sun.color.setHex(0x9fd8ff);hemi.intensity=.5;hemi.color.setHex(0x2060a0);}
 else{dpDark(0);if(DP.wasOn){stars.visible=true;bgG.visible=true;sun.intensity=2.1;sun.color.setHex(0xfff2e0);hemi.color.setHex(0x9ab4ff);if(DP.hi!==undefined)hemi.intensity=DP.hi;}}DP.wasOn=DP.on;};}
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);dpUpdate(d,spd,play);dpDarkFollow();};}
{const _se=startEvent;startEvent=function(k){if(k==='jellies'){W.jellies();return;}if(k==='current'){dpCurrent();return;}return _se.apply(this,arguments);};}
{const _wp=wavePool;wavePool=function(){const p=_wp.apply(this,arguments);if(sector===SECTORS.deep)p.push('jellies','jellies','intercept');return p;};}
{const _cw=clearWorld;clearWorld=function(){DP.cur=null;dpDark(0);return _cw.apply(this,arguments);};}

/* ================= 보스: 아비스 앵글러 ================= */
const ANGLER={key:'angler',name:'심연의 포식자 아비스 앵글러',sub:'거대 심해 포식 생물 · 발광 미끼 · 턱 돌진 · 기포 기뢰',hp:1600,build(){
 const g=new THREE.Group(),i=new THREE.Group(),parts=[];g.add(i);
 const skin=new THREE.MeshStandardMaterial({color:0x1c4a58,emissive:0x0a3040,emissiveIntensity:1,roughness:.55,metalness:.2,flatShading:true}),belly=new THREE.MeshStandardMaterial({color:0x2a4a50,emissive:0x081e24,roughness:.6,flatShading:true});
 const tooth=new THREE.MeshStandardMaterial({color:0xe8f4f0,emissive:0x406060,emissiveIntensity:.6,roughness:.3}),dot=glowM(0x40c8ff,2.6),lureM=glowM(0xd8fff4,4);
 const body=new THREE.Mesh(new THREE.IcosahedronGeometry(1,2),skin);body.scale.set(6.4,5,7.4);i.add(body);
 const jawU=new THREE.Group();jawU.position.set(0,.4,4.8);for(let k=0;k<9;k++){const a=-1.25+k*.31;jawU.add(mesh(GEO.cone,tooth,Math.sin(a)*4.6,-.2,Math.cos(a)*1.4,PI,0,0,[.32,1.6+Math.random()*.9,.32]));}i.add(jawU);
 const jawL=new THREE.Group();jawL.position.set(0,-1.2,2.6);const jl=new THREE.Mesh(new THREE.IcosahedronGeometry(1,1),belly);jl.scale.set(5.4,1.6,4.4);jl.position.z=2.6;jawL.add(jl);for(let k=0;k<10;k++){const a=-1.3+k*.29;jawL.add(mesh(GEO.cone,tooth,Math.sin(a)*4.8,1.4,2.6+Math.cos(a)*3.6,0,0,0,[.34,1.9+Math.random()*1.1,.34]));}i.add(jawL);
 const maw=mesh(GEO.sph,glowM(0xff6040,2.6),0,-.4,4.2,0,0,0,[3.2,1.6,1]);i.add(maw);const mg=glow(0xff7040,5,.7,true);mg.position.set(0,-.4,5);i.add(mg);
 for(const s of[-1,1]){const ey=mesh(GEO.sph,glowM(0xc0ffe8,3.4),s*3.4,2.2,4.4,0,0,0,.55);i.add(ey);}
 /* 발광 미끼 */const lure=new THREE.Group();let lp=new THREE.Group();lp.position.set(0,4.6,1.5);lure.add(lp);const stalk=[];for(let k=0;k<7;k++){const sg=new THREE.Group();sg.position.y=k?1.3:0;sg.add(Cy(.18,.24,1.4,skin,0,.7,0));sg.rotation.x=.24;(stalk.length?stalk[stalk.length-1]:lp).add(sg);stalk.push(sg);}
 const bulb=new THREE.Group();bulb.position.y=1.5;stalk[stalk.length-1].add(bulb);bulb.add(mesh(GEO.sph,lureM,0,0,0,0,0,0,.95));const lg=glow(0xd0fff0,8,.8,true);bulb.add(lg);i.add(lure);parts.push({kind:'lure',obj:bulb,r:1.6,hp:150});
 for(const s of[-1,1]){const gl=new THREE.Group();gl.position.set(s*5.6,-.6,-.4);for(let k=0;k<3;k++)gl.add(B(.4,2.6-k*.4,.2,belly,s*.1,0,-k*.7,0,s*.3,0));const gg=glow(0x40ffd0,2.4,.8,true);gl.add(gg);gl.add(Cz(.25,.3,1.2,M.metal,s*.4,0,.9,8));i.add(gl);parts.push({kind:'gun',obj:gl,r:1.8,hp:120});
  i.add(mesh(planG([[0,1.6],[s*5.5,2.6],[s*6.4,-.6],[0,-1.8]],.2),skin,s*4.2,-1.4,-1.2,0,0,s*-.3));}
 i.add(mesh(planG([[0,0],[0,4.6],[-.2,5.2],[-.2,0]],5.5),skin,2.7,1.2,-3.6,0,PI/2,0));const tail=new THREE.Group();tail.position.z=-7.4;tail.add(mesh(planG([[0,0],[4.6,-3.2],[3.2,0],[4.6,3.2]],.2),skin,0,0,0,0,PI/2,PI/2));i.add(tail);
 for(let k=0;k<14;k++){const a=k/14*PI-PI/2;i.add(mesh(GEO.sph,dot,Math.sin(a)*6.3,-1.6+Math.cos(k)*.4,Math.cos(a)*2-1,0,0,0,.18));}
 parts.push({kind:'core',obj:maw,r:2.8,hp:1});g.userData={i,jawL,jawU,stalk,bulb,lg,tail,mg};return{g,parts,front:5};}};
SPECIAL_BOSSES.angler=ANGLER;POSE.angler={s:2.1,y:1.8,yaw:0,front:-44};ENG.angler='ABYSS ANGLER APEX PREDATOR';if(typeof STYLE!=='undefined')STYLE.angler={tag:'심해 포식 생물',sig:[],amb:.75};if(typeof ULT_KIND!=='undefined')ULT_KIND.angler='collapse';
const PL_AN1=['chomp','bubbleMines','lurePull','fan','sonar','needles'],PL_AN2=['abyssDark','chomp','bubbleMines','lurePull','sonar','chomp','spokes'];PATLIST.angler=PL_AN1.slice();
const DP_BUB=[];const anDk=()=>Math.min(1.3,diff())*(1+(loop||0)*.1);
Object.assign(PAT,{
 chomp(b,d,ph){b.ct+=d;b.chgT=clock;const u=b.g.userData,p=b.g.position,H={x:0,y:b.pose?b.pose.y:1.8,z:b.zEnd},T1=1.3/anDk(),T2=T1+.32,T3=T2+.35,T4=T3+.9;
  if(b.n===0){b.n=1;b.ct=0;b.k=0;b.hitc=0;b.tx=clamp(P.x,-8,8);b.ty=clamp(P.y,-2.5,5);teleCircle(b.tx,b.ty,3.6,T2,null,null,0xff5030);banner('턱 돌진','붉은 원 밖으로 — 거대한 턱이 덮친다','#ff8a60');SFX.roar&&SFX.roar();}
  const t=b.ct;u.open=t<T2?Math.min(1,t/T1):t<T3?0:0;
  if(t<T1){const e=t/T1;p.z=H.z-8*e;p.x=H.x+(b.tx-H.x)*.3*e;p.y=H.y+1*e;}
  else if(t<T2){const e=((t-T1)/(T2-T1))**2;p.z=H.z-8+(-12-(H.z-8))*e;p.x=H.x+(b.tx-H.x)*(.3+.7*e);p.y=H.y+1+((b.ty+.4)-(H.y+1))*e;}
  else{if(!b.hitc){b.hitc=1;impactAt(b.tx,b.ty,3.6,28);shake(1.2);ring(b.tx,b.ty,0,7,0xff7050,.5,true);SFX.megaBoom?SFX.megaBoom():0;if(ph){for(let k=0;k<12;k++){const a=k/12*TAU;fireEB(b.tx+Math.cos(a)*3,b.ty+Math.sin(a)*2.4,-14,Math.cos(a)*6,Math.sin(a)*4.5,12,'b');}}}
   if(t>T3){const e=Math.min(1,(t-T3)/(T4-T3));const ee=e*e*(3-2*e);p.z=-12+(H.z+12)*ee;p.x=b.tx+(H.x-b.tx)*ee;p.y=(b.ty+.4)+(H.y-(b.ty+.4))*ee;}}
  if(t>T4+.15){if(ph&&b.k<1){b.k++;b.ct=0;b.hitc=0;b.tx=clamp(P.x,-8,8);b.ty=clamp(P.y,-2.5,5);teleCircle(b.tx,b.ty,3.6,T2,null,null,0xff5030);return false;}p.set(H.x,H.y,H.z);return true;}return false;},
 lurePull(b,d,ph){b.ct+=d;const u=b.g.userData;if(b.n===0){b.n=1;b.tt=0;banner('유혹의 빛','미끼 쪽으로 끌려간다 — 반대로 버텨라','#c0fff0');SFX.charge&&SFX.charge(1.2,0,.07);}
  const lureAlive=b.parts.some(q=>q.kind==='lure'&&q.alive);const on=b.ct>.6&&b.ct<3.8&&lureAlive;u.lureHot=on?1:0;
  if(on&&P.alive){const w=u.bulb.getWorldPosition(V3());P.x+=(clamp(w.x,-BX,BX)-P.x)*d*.75;P.y+=(clamp(w.y,BYL,BYH)-P.y)*d*.75;if(Math.random()<.6)sparks.spawn(P.x,P.y,0,(w.x-P.x)*.5,(w.y-P.y)*.5,w.z*.2,.7,1,.95,.3,.6,1);
   b.tt+=d;if(b.tt>.32/anDk()){b.tt=0;aimAt(w,P.x+rnd(-1.5,1.5),P.y+rnd(-1,1),16,'b');}}
  return b.ct>4.2||(!lureAlive&&b.ct>.8);},
 bubbleMines(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.k=0;toast('기포 기뢰 — 터지기 전에 거리를 벌려라!',true);}
  const N=ph?8:6;if(b.k<N&&b.ct>.2+b.k*.22){b.k++;const w=b.core.wp;const tx=clamp(P.x+rnd(-7,7),-11,11),ty=clamp(P.y+rnd(-3,3),BYL,BYH);const m=mesh(GEO.sph,new THREE.MeshStandardMaterial({color:0x80e0ff,emissive:0x2080ff,emissiveIntensity:1.4,transparent:true,opacity:.6,roughness:.1}),w.x,w.y,w.z+3,0,0,0,.9);scene.add(m);DP_BUB.push({m,a:V3(w.x,w.y,w.z+3),b:V3(tx,ty,-3),t:0,T:1.7/anDk()});SFX.pop&&SFX.pop();}
  return b.k>=N&&b.ct>.2+N*.22+2;},
 sonar(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.k=0;}const N=ph?3:2;if(b.k<N&&b.ct>b.k*1.1){b.k++;const w=b.core.wp,n=30,gap=Math.floor(Math.random()*n),gw=ph?3:4;for(let k=0;k<n;k++){if(((k-gap+n)%n)<gw)continue;const a=k/n*TAU;fireEB(w.x,w.y,w.z+3,Math.cos(a)*8,Math.sin(a)*6,13*anDk(),'e');}ring(w.x,w.y,w.z,8,0x40c8ff,.5);SFX.sonar?SFX.sonar():SFX.commBlip&&SFX.commBlip();}return b.ct>N*1.1+1;},
 abyssDark(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.tt=0;banner('심연의 어둠','모든 빛이 꺼진다 — 발광 탄을 피하라','#7ff6ff');dpDark(1);}b.tt+=d;
  if(b.ct>.8&&b.ct<5.6&&b.tt>.5/anDk()){b.tt=0;const w=b.core.wp;for(let k=-1;k<=1;k++)aimAt(w,P.x+k*3,P.y,11,'f');}
  if(b.ct>6){dpDark(0);return true;}return false;}
});
function dpBubUpd(d){for(let i=DP_BUB.length-1;i>=0;i--){const q=DP_BUB[i];q.t+=d;const k=Math.min(1,q.t/q.T);q.m.position.lerpVectors(q.a,q.b,1-(1-k)**2);const s=.9+Math.sin(q.t*14)*.08+(k>.8?(k-.8)*2:0);q.m.scale.setScalar(s);
  if(k>=1||state!=='play'){scene.remove(q.m);DP_BUB.splice(i,1);if(state==='play'){const p=q.b;for(let n=0;n<10;n++){const a=n/10*TAU;fireEB(p.x,p.y,p.z,Math.cos(a)*7,Math.sin(a)*7,4,'b');}ring(p.x,p.y,p.z,3,0x80e0ff,.4);}}}}
{const _sb=spawnBoss;spawnBoss=function(){const r=_sb.apply(this,arguments);if(boss&&boss.def&&boss.def.key==='angler'){PATLIST.angler=PL_AN1.slice();boss.form=1;}return r;};}
{const _ub=updateBoss;updateBoss=function(d){const b=boss,k=b&&b.def&&b.def.key;_ub.apply(this,arguments);dpBubUpd(d);if(!b||boss!==b||k!=='angler')return;const u=b.g.userData;
 if(b.st==='fight'&&!(clock-(b.chgT||-9)<.12)){const p=b.g.position,q=Math.min(1,d*3);p.x+=(0-p.x)*q;p.z+=(b.zEnd-p.z)*q;}
 const op=(u.open||0)*.55+Math.max(0,Math.sin(b.t*1.3))*.08;u.jawL.rotation.x+=(op-u.jawL.rotation.x)*Math.min(1,d*8);
 for(let s=0;s<u.stalk.length;s++){u.stalk[s].rotation.x=.24+Math.sin(b.t*1.4+s*.5)*.06;u.stalk[s].rotation.z=Math.sin(b.t*.9+s*.4)*.08;}
 u.lg.material.opacity=(u.lureHot?1:.55)+.25*Math.sin(clock*(u.lureHot?14:3));u.lg.scale.setScalar((u.lureHot?11:8)*(1+.1*Math.sin(clock*5)));u.tail.rotation.y=Math.sin(b.t*1.6)*.35;u.i.rotation.z=Math.sin(b.t*.5)*.06;u.mg.material.opacity=.4+.3*Math.sin(clock*4);
 if(b.st==='fight'&&b.form===1&&b.core.hp<b.core.max*.5){b.form=2;PATLIST.angler=PL_AN2.slice();b.pi=-1;clearEB(true);shake(1);banner('경고','아비스 앵글러 — 광란','#ff2f74');SFX.roar&&SFX.roar();}
 if(b.st!=='fight'&&DP.dark>0)dpDark(0);};}
{const _cw=clearWorld;clearWorld=function(){for(const q of DP_BUB)scene.remove(q.m);DP_BUB.length=0;return _cw.apply(this,arguments);};}
window.__armada.dp={DP,dpCurrent,dpDark};
