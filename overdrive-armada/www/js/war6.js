/* 오버드라이브 아마다 — v6 "우주 전쟁" 확장
   · 신규 섹터 2종(빙결 위성 협곡 / 궤도 방위선) + 변신·분리 보스 2종(우로보로스 / 키메라) + 중간보스 2종
   · 전 스테이지 공통: 급선회(방향 전환) 기동, 편대 비행(측면·협공·포위·후방·급강하·나선), 신규 적 4종,
     원경 함대전(예광탄·대공 포화·주력함 폭발·도그파이트), 아군 편대 근접 비행, 스테이지 진입 카메라 연출 */
'use strict';
/* ================= 섹터 ================= */
SECTORS.canyon={name:'빙결 위성 협곡',desc:'얼음 위성의 협곡을 저공 비행 · 급선회 연속 · 빙벽 붕락 · 섹터 보스: 우로보로스',risk:3,reward:'경험치 ×1.3 · 코어 +1',spd:1.2,music:'speed',fog:0x081624,bg:0x02070d,neb:[0x40b0ff,0x60e0ff,0x8a7aff],pl:[0x3a6a9a,0xd8f4ff],dens:.0042,bossKey:'ouroboros',midKey:'glacier'};
SECTORS.warfront={name:'궤도 방위선',desc:'아군과 적 함대가 맞붙은 궤도 전선 · 전함 주포 유탄 · 섹터 보스: 키메라',risk:3,reward:'보급품 ×1.5 · 코어 +1',spd:1,music:'stage',fog:0x180a0a,bg:0x070203,neb:[0xff5a3a,0xffa040,0x5a6aff],pl:[0x9a3a20,0xffc8a0],dens:.0046,bossKey:'chimera',midKey:'twin'};
LAYOUT.canyon={giant:[90,300,-950],ice:[-330,150,-1050],sun:[-480,230,-1300],sunC:0xd8f0ff,meteor:0,comet:20};
LAYOUT.warfront={red:[230,-250,-880],moon:[-300,170,-860],sun:[-520,260,-1300],sunC:0xffc8a0,meteor:.5,comet:0,andro:[360,230,-1150]};
Object.assign(POSE,{ouroboros:{s:2.3,y:1.5,yaw:0,front:-34},chimera:{s:2.1,y:1.5,yaw:0,front:-34}});
Object.assign(ENG,{ouroboros:'OUROBOROS SEGMENTED DREADNOUGHT',chimera:'CHIMERA TRANSFORMING FORTRESS'});
const PL_O=[null,['segVolley','lattice','sweep','segVolley','spiral','latticeH'],['crossfire','swarmDive','segBurst','crossfire','swarmDive','homing'],['spokes','swarmDive','nova','ringLattice','spokes','spiral']];
const PL_C=[null,['volley','flak','curtain','impact','volley','zones'],['armBeams','homing','lattice','dash','armBeams','spiral'],['pincer','splitDash','burst','pincer','latticeH','splitDash','nova']];
Object.assign(PATLIST,{ouroboros:PL_O[1].slice(),chimera:PL_C[1].slice(),glacier:['lattice','burst','minefield','fan'],twin:['broadside','fan','latticeH','burst']});

/* ================= 사운드 ================= */
SFX.flyby=function(x=0){if(!AU.ctx)return;nz(1.1,.16,250,3200,'bandpass',{q:1.2,pan:clamp(x/12,-1,1),atk:.5});nz(.9,.1,2600,300,'bandpass',{q:1.4,pan:clamp(-x/12,-1,1),at:AU.ctx.currentTime+.45});vo('sawtooth',90,45,1.2,.05,{lp:500});};
SFX.turn=function(){if(!AU.ctx)return;vo('sawtooth',55,140,2.2,.07,{atk:.8,lp:700});nz(2.4,.12,300,2400,'bandpass',{q:.8,atk:1});};
SFX.transform=function(){if(!AU.ctx)return;const t0=AU.ctx.currentTime;for(let k=0;k<7;k++){nz(.25,.18,1800,300,'bandpass',{q:4,at:t0+k*.32,must:true});vo('square',220-k*18,110-k*9,.2,.05,{at:t0+k*.32,lp:900});}
 vo('sawtooth',80,320,2.4,.08,{atk:1.6,lp:1200,must:true});SFX.roar();};
SFX.farBoom=function(){if(!AU.ctx)return;nz(2.2,.06,260,35,'lowpass',{rev:.9});};

/* ================= DOM: 방향 경보 · 급선회 HUD ================= */
{const st=document.createElement('style');st.textContent=`
#dirWarn{position:fixed;inset:0;pointer-events:none;z-index:6}
#dirWarn i{position:absolute;opacity:0;font-style:normal;font:800 26px/1 system-ui,sans-serif;color:#ff4a6a;text-shadow:0 0 14px #ff2050,0 0 30px #ff2050;letter-spacing:-4px}
#dirWarn i.on{animation:dw .38s ease-in-out infinite alternate}
@keyframes dw{from{opacity:.25}to{opacity:1}}
#dirWarn .L{left:14px;top:50%;transform:translateY(-50%)}#dirWarn .R{right:14px;top:50%;transform:translateY(-50%)}
#dirWarn .T{top:72px;left:50%;transform:translateX(-50%)}#dirWarn .D{bottom:70px;left:50%;transform:translateX(-50%)}
#dirWarn .K{left:50%;bottom:118px;transform:translateX(-50%);font-size:13px;letter-spacing:4px;padding:5px 12px;border:1px solid #ff4a6a;border-radius:14px;background:rgba(40,0,10,.45)}
#dirWarn .lab{position:absolute;left:50%;top:21%;transform:translateX(-50%);font:700 13px/1 system-ui,sans-serif;letter-spacing:5px;color:#ffb0c0;opacity:0;transition:opacity .3s;text-shadow:0 0 10px #ff2050}
#dirWarn .lab.on{opacity:1}
#turnHud{position:fixed;left:50%;top:36%;transform:translate(-50%,-50%);z-index:6;pointer-events:none;text-align:center;opacity:0;transition:opacity .25s}
#turnHud.on{opacity:1}
#turnHud .cv{font:900 54px/1 system-ui,sans-serif;color:#46e6ff;text-shadow:0 0 18px #2ab8ff,0 0 40px #2ab8ff;letter-spacing:-10px}
#turnHud .cv span{display:inline-block;animation:cv .5s linear infinite}
#turnHud .cv span:nth-child(2){animation-delay:.12s}#turnHud .cv span:nth-child(3){animation-delay:.24s}
@keyframes cv{0%{opacity:.15}50%{opacity:1}100%{opacity:.15}}
#turnHud b{display:block;margin-top:10px;font:800 15px/1 system-ui,sans-serif;letter-spacing:6px;color:#dff8ff}
#turnHud small{display:block;margin-top:6px;font:600 11px/1 system-ui,sans-serif;letter-spacing:4px;color:#8ad8ff}
#stCard{position:fixed;left:6vw;bottom:15vh;z-index:6;pointer-events:none;opacity:0;transition:opacity .6s}
#stCard.on{opacity:1}#stCard small{display:block;font:600 11px/1 system-ui,sans-serif;letter-spacing:6px;color:#8ad8ff}
#stCard b{display:block;margin-top:8px;font:800 34px/1 system-ui,sans-serif;color:#fff;letter-spacing:2px;text-shadow:0 0 20px rgba(70,230,255,.5)}
#stCard span{display:block;margin-top:8px;font:500 13px/1.4 system-ui,sans-serif;color:#b8d8e8;max-width:60vw}
#stCard i{display:block;height:2px;width:0;margin-top:12px;background:linear-gradient(90deg,#46e6ff,transparent);transition:width 1.6s}#stCard.on i{width:46vw}`;document.head.appendChild(st);
 const dw=document.createElement('div');dw.id='dirWarn';dw.innerHTML='<i class="L">◀◀</i><i class="R">▶▶</i><i class="T">▲▲</i><i class="D">▼▼</i><i class="K">후방 접근</i><div class="lab"></div>';document.body.appendChild(dw);
 const th=document.createElement('div');th.id='turnHud';th.innerHTML='<div class="cv"><span>◀</span><span>◀</span><span>◀</span></div><b>급선회</b><small></small>';document.body.appendChild(th);
 const sc=document.createElement('div');sc.id='stCard';sc.innerHTML='<small></small><b></b><span></span><i></i>';document.body.appendChild(sc);}
const dwT={L:0,R:0,T:0,D:0,K:0};let dwLabT=0;const dwEl={};for(const k in dwT)dwEl[k]=document.querySelector('#dirWarn .'+k);const dwLab=document.querySelector('#dirWarn .lab');
function dirWarn(sides,label){for(const s of sides)dwT[s]=1.7;if(label){dwLab.textContent=label;dwLabT=1.9;}}
function updDirWarn(rd){for(const k in dwT){if(dwT[k]>0){dwT[k]-=rd;}const el=dwEl[k];const on=dwT[k]>0&&state==='play';if(el.classList.contains('on')!==on){el.classList.toggle('on',on);if(!on)el.style.opacity=0;else el.style.opacity='';}}
 if(dwLabT>0)dwLabT-=rd;const lo=dwLabT>0&&state==='play';if(dwLab.classList.contains('on')!==lo)dwLab.classList.toggle('on',lo);}

/* ================= 예약 실행 (게임 시간 기준) ================= */
let schedQ=[],schedT=0;
function sched(delay,fn){schedQ.push({at:schedT+delay,fn});}
function updSched(d){schedT+=d;for(let i=schedQ.length-1;i>=0;i--){if(schedQ[i].at<=schedT){const f=schedQ[i].fn;schedQ.splice(i,1);if(state==='play'&&run&&P.alive)try{f();}catch(e){console.error(e);}}}}

/* ================= 협곡 지형 · 오로라 · 빙결 입자 ================= */
const canG=new THREE.Group();scene.add(canG);canG.visible=false;const canMods=[];for(let k=0;k<10;k++){const m=canyonModule();m.position.z=40-k*40;canG.add(m);canMods.push(m);}
const auroraG=new THREE.Group();SKY.add(auroraG);auroraG.visible=false;
{const at=canvasTex(512,128,(g,w,h)=>{for(let x=0;x<w;x++){const a=.5+.5*Math.sin(x*.05)*Math.sin(x*.013);const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(120,255,200,0)');gr.addColorStop(.55,`rgba(90,255,190,${.35*a})`);gr.addColorStop(.8,`rgba(120,160,255,${.25*a})`);gr.addColorStop(1,'rgba(120,120,255,0)');g.fillStyle=gr;g.fillRect(x,0,1,h);}});
 for(let k=0;k<3;k++){const geo=new THREE.PlaneGeometry(1400,260,40,1);const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map:at,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false,opacity:.7}));m.position.set(rnd(-200,200),180+k*70,-900-k*120);m.rotation.z=rnd(-.15,.15);m.userData.base=geo.attributes.position.array.slice();m.userData.ph=rnd(0,6);auroraG.add(m);}}
const SNOWN=500,snowPos=new Float32Array(SNOWN*3);for(let i=0;i<SNOWN;i++){snowPos[i*3]=rnd(-40,40);snowPos[i*3+1]=rnd(-14,24);snowPos[i*3+2]=rnd(-200,20);}
const snowGeo=new THREE.BufferGeometry();snowGeo.setAttribute('position',new THREE.BufferAttribute(snowPos,3));const snow=new THREE.Points(snowGeo,new THREE.PointsMaterial({size:.35,map:glowTex,color:0xcff4ff,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,opacity:.8}));snow.frustumCulled=false;snow.visible=false;scene.add(snow);
/* 궤도 방위선: 거대 궤도 고리 구조물 */
const megaRing=new THREE.Group();SKY.add(megaRing);megaRing.visible=false;
{const rm=hullMat(0x5a5048,TX_CAP,{em:0xffa040,ei:1.2,m:.7,r:.4});const R0=640;megaRing.add(new THREE.Mesh(new THREE.TorusGeometry(R0,14,10,220,PI*1.15),rm));megaRing.add(new THREE.Mesh(new THREE.TorusGeometry(R0+16,2.5,6,220,PI*1.15),rm));
 for(let k=0;k<26;k++){const a=k/26*PI*1.15,n=new THREE.Group();n.position.set(Math.cos(a)*R0,Math.sin(a)*R0,0);n.add(mesh(GEO.box,rm,0,0,0,0,0,a,[22,30,22]));const l=glow(k%3?0xffb060:0x60c0ff,26,.8);n.add(l);megaRing.add(n);}
 megaRing.position.set(60,-430,-1000);megaRing.rotation.set(-.3,0,.12);megaRing.scale.setScalar(.9);}
const _applySectorW=applySector;applySector=function(sc){_applySectorW(sc);const k=Object.keys(SECTORS).find(x=>SECTORS[x]===sc);
 canG.visible=k==='canyon';snow.visible=k==='canyon';auroraG.visible=k==='canyon';megaRing.visible=k==='warfront';if(k==='warfront')fleetG.visible=true;
 heading=0;pitchH=0;SKY.rotation.set(0,0,0);bgG.rotation.set(0,0,0);warSetup(k);};

/* ================= 원경 함대전 레이어 (전 섹터) ================= */
const WAR_I={nebula:.45,asteroid:.25,hyper:0,fleet:1,orbit:.6,storm:.3,wreck:.35,void:.25,dread:.6,solar:.2,canyon:.3,warfront:1.3};
const warG=new THREE.Group();SKY.add(warG);let warI=0;
const TRN=90,trPos=new Float32Array(TRN*6),trCol=new Float32Array(TRN*6),trs=[];
const trGeo=new THREE.BufferGeometry();trGeo.setAttribute('position',new THREE.BufferAttribute(trPos,3));trGeo.setAttribute('color',new THREE.BufferAttribute(trCol,3));
const tracers=new THREE.LineSegments(trGeo,new THREE.LineBasicMaterial({vertexColors:true,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false}));tracers.frustumCulled=false;warG.add(tracers);
for(let i=0;i<TRN;i++)trs.push({on:false,p:V3(),v:V3(),len:20,life:0,c:[1,1,1]});
const flaks=[];for(let i=0;i<26;i++){const s=glow(0xffc080,10,0,true);s.visible=false;warG.add(s);flaks.push({s,t:0,dur:.5,sz:10});}
const bigX=[];for(let i=0;i<3;i++){const s=glow(0xffe0b0,80,0,true),r=glow(0xff9050,160,0,true);s.visible=r.visible=false;warG.add(s,r);bigX.push({s,r,t:0,on:false});}
const FTN=10,ftTrail=new Float32Array(FTN*8*6),fts=[];const ftGeo=new THREE.BufferGeometry();ftGeo.setAttribute('position',new THREE.BufferAttribute(ftTrail,3));
const ftLines=new THREE.LineSegments(ftGeo,new THREE.LineBasicMaterial({color:0xbfe0ff,blending:THREE.AdditiveBlending,transparent:true,opacity:.55,depthWrite:false,fog:false}));ftLines.frustumCulled=false;warG.add(ftLines);
for(let i=0;i<FTN;i++){const h=glow(i%2?0xff7080:0x80c8ff,5,.9,true);warG.add(h);fts.push({h,c:V3(),a:rnd(0,TAU),r:rnd(30,70),w:rnd(.5,1.1)*(Math.random()<.5?-1:1),hist:[],ally:i%2===0});}
const warCaps=[];for(let k=0;k<4;k++){const c=capShip(k%2?0x4a3a3a:0x3a4250,k%2?0xff5040:0x60b0ff,rnd(40,60));bakeTree(c);c.scale.setScalar(2.2);c.userData.ally=k%2===0;warG.add(c);warCaps.push(c);}
let battlePts=[];
function warSetup(k){warI=WAR_I[k]??.3;warG.visible=warI>0;battlePts=[V3(rnd(-420,-150),rnd(-40,140),-rnd(650,900)),V3(rnd(150,420),rnd(-40,140),-rnd(650,900)),V3(rnd(-200,200),rnd(80,220),-rnd(800,1000))];
 const capOn=warI>=.6;warCaps.forEach((c,i)=>{c.visible=capOn&&(i<2||warI>=1);const bp=battlePts[i%2];c.position.set(bp.x+(c.userData.ally?-90:90)+rnd(-40,40),bp.y+rnd(-40,40),bp.z+rnd(-60,60));c.rotation.set(rnd(-.2,.2),c.userData.ally?PI/2+rnd(-.4,.4):-PI/2+rnd(-.4,.4),rnd(-.1,.1));});
 fts.forEach((f,i)=>{f.c.copy(battlePts[i%3]);f.hist.length=0;f.h.visible=warI>=.3;});}
function warTracer(a,b,ally){const t=trs.find(x=>!x.on);if(!t)return;t.on=true;t.p.copy(a);t.v.subVectors(b,a).normalize().multiplyScalar(rnd(220,340));t.len=rnd(14,30);t.life=a.distanceTo(b)/t.v.length();t.c=ally?[.4,.8,1.6]:[1.6,.45,.35];}
function warFlak(p,c=0xffc080,sz=10){const f=flaks.find(x=>x.t<=0);if(!f)return;f.t=f.dur=rnd(.35,.7);f.sz=sz*rnd(.7,1.4);f.s.position.copy(p);f.s.material.color.setHex(c);f.s.visible=true;}
function warBig(p){const b=bigX.find(x=>!x.on);if(!b)return;b.on=true;b.t=0;b.s.position.copy(p);b.r.position.copy(p);b.s.visible=b.r.visible=true;if(Math.random()<.7)SFX.farBoom();}
function updWar(d){if(!warG.visible)return;
 const rate=warI;if(Math.random()<d*14*rate){const i=rint(2),a=battlePts[i].clone().add(V3(rnd(-80,80),rnd(-40,40),rnd(-60,60))),b=battlePts[1-i].clone().add(V3(rnd(-80,80),rnd(-40,40),rnd(-60,60)));warTracer(a,b,i===0);if(Math.random()<.3)for(let k=1;k<4;k++)setTimeout(()=>warTracer(a,b,i===0),k*70);}
 if(Math.random()<d*9*rate){const bp=pick(battlePts);warFlak(bp.clone().add(V3(rnd(-120,120),rnd(-60,80),rnd(-80,80))),Math.random()<.5?0xffc080:0xffffff,rnd(6,14));}
 if(Math.random()<d*.12*rate){const c=warCaps.filter(x=>x.visible);const p=c.length&&Math.random()<.6?pick(c).position.clone().add(V3(rnd(-30,30),rnd(-10,10),rnd(-30,30))):pick(battlePts).clone().add(V3(rnd(-60,60),rnd(-30,30),0));warBig(p);for(let k=0;k<6;k++)warFlak(p.clone().add(V3(rnd(-30,30),rnd(-20,20),rnd(-20,20))),0xffa060,rnd(14,26));}
 for(let i=0;i<TRN;i++){const t=trs[i],k=i*6;if(t.on){t.life-=d;t.p.addScaledVector(t.v,d);if(t.life<=0){t.on=false;warFlak(t.p,t.c[0]>1?0xff8060:0x80c0ff,rnd(4,9));}}
  if(!t.on){trPos[k]=trPos[k+3]=0;trPos[k+1]=trPos[k+4]=-1e5;trPos[k+2]=trPos[k+5]=0;continue;}_v.copy(t.v).normalize();trPos[k]=t.p.x;trPos[k+1]=t.p.y;trPos[k+2]=t.p.z;trPos[k+3]=t.p.x-_v.x*t.len;trPos[k+4]=t.p.y-_v.y*t.len;trPos[k+5]=t.p.z-_v.z*t.len;
  trCol[k]=t.c[0];trCol[k+1]=t.c[1];trCol[k+2]=t.c[2];trCol[k+3]=trCol[k+4]=trCol[k+5]=0;}
 trGeo.attributes.position.needsUpdate=true;trGeo.attributes.color.needsUpdate=true;
 for(const f of flaks){if(f.t<=0)continue;f.t-=d;const k=1-f.t/f.dur;f.s.scale.setScalar(f.sz*(.4+k));f.s.material.opacity=(1-k)*.9;if(f.t<=0)f.s.visible=false;}
 for(const b of bigX){if(!b.on)continue;b.t+=d;const k=b.t/2.2;b.s.scale.setScalar(80*(.3+k*1.4));b.s.material.opacity=Math.max(0,1-k)*1;b.r.scale.setScalar(60+k*300);b.r.material.opacity=Math.max(0,.6-k*.6);if(k>=1){b.on=false;b.s.visible=b.r.visible=false;}}
 /* 도그파이트 */let n=0;for(const f of fts){if(!f.h.visible)continue;f.a+=d*f.w;const p=f.h.position;p.set(f.c.x+Math.cos(f.a)*f.r,f.c.y+Math.sin(f.a*1.7)*f.r*.4,f.c.z+Math.sin(f.a)*f.r*.6);f.hist.unshift(p.clone());if(f.hist.length>8)f.hist.pop();
  for(let j=0;j<7;j++){const a=f.hist[j],b=f.hist[j+1]||a,k=(n*7+j)*6;if(!a){ftTrail[k+1]=ftTrail[k+4]=-1e5;continue;}ftTrail[k]=a.x;ftTrail[k+1]=a.y;ftTrail[k+2]=a.z;ftTrail[k+3]=b.x;ftTrail[k+4]=b.y;ftTrail[k+5]=b.z;}
  if(Math.random()<d*1.4*warI){const o=pick(fts.filter(x=>x.ally!==f.ally));if(o)warTracer(p,o.h.position,f.ally);}n++;}
 for(let i=n*7*6;i<ftTrail.length;i++)ftTrail[i]=i%3===1?-1e5:0;ftGeo.attributes.position.needsUpdate=true;
 for(const c of warCaps){if(!c.visible)continue;c.position.x+=(c.userData.ally?1:-1)*d*2;if(Math.random()<d*.8*warI){const o=pick(warCaps.filter(x=>x.visible&&x.userData.ally!==c.userData.ally));if(o)for(let k=0;k<3;k++)warTracer(c.position.clone().add(V3(rnd(-40,40),rnd(4,12),rnd(-20,20))),o.position.clone().add(V3(rnd(-40,40),rnd(-6,6),rnd(-20,20))),c.userData.ally);}}}

/* ================= 아군 편대 근접 비행 (전 섹터) ================= */
const allyShips=[];for(let k=0;k<4;k++){const m=buildShip(k%2?'lancer':'falcon',2,true);m.scale.setScalar(.55);m.visible=false;scene.add(m);allyShips.push({m,on:false,t:0,tr:new Trail(10,.08,0x6ad8ff,.6),v:V3()});}
let allyT=12;
function allyFlyby(){const side=Math.random()<.5?-1:1,y=rnd(5,11),x0=side*rnd(6,14);SFX.flyby(side*6);allyShips.forEach((a,i)=>{a.on=true;a.t=-i*.12;a.m.visible=true;a.m.position.set(x0+(i%2?2.2:-2.2)*(1+Math.floor(i/2)),y+Math.floor(i/2)*1.2,26+i*3);a.v.set(-side*rnd(1,3),-rnd(.5,1.5),-rnd(70,90));a.tr.reset();});
 sched(.9,()=>{const t=targetsList().filter(e=>!e.kind&&e.pos.z>-150);for(let k=0;k<Math.min(3,t.length);k++){const e=t[k];const a=allyShips[k];if(!a.on)continue;arcBolt&&boltLineSafe(a.m.position,e.pos);damageTarget(e,8+stage*2,e.pos.x,e.pos.y,e.pos.z);}});}
function boltLineSafe(a,b){warTracerNear(a,b);}
const nearTr=[];for(let i=0;i<12;i++){const m=mesh(GEO.box,basicAdd(0x80e0ff,.9));m.visible=false;scene.add(m);nearTr.push({m,t:0});}
function warTracerNear(a,b){const o=nearTr.find(x=>x.t<=0);if(!o)return;const len=a.distanceTo(b);o.m.position.copy(a).lerp(b,.5);o.m.lookAt(b);o.m.scale.set(.12,.12,len);o.m.visible=true;o.t=.15;}
function updAllies(d){allyT-=d;if(allyT<=0&&state==='play'&&run&&!boss&&!(cine)){allyT=rnd(16,26)/Math.max(.4,warI+.3);if(warI>0)allyFlyby();}
 for(const a of allyShips){if(!a.on)continue;a.t+=d;if(a.t<0)continue;a.m.position.addScaledVector(a.v,d);a.m.rotation.z=Math.sin(a.t*2)*.3;_v.set(a.m.position.x,a.m.position.y,a.m.position.z+.8);a.tr.update(_v,0,d,1);
  if(Math.random()<d*6){_v2.copy(a.m.position);warTracerNear(_v2,V3(_v2.x+rnd(-1,1),_v2.y+rnd(-1,1),_v2.z-40));}if(a.m.position.z<-260){a.on=false;a.m.visible=false;a.tr.reset();}}
 for(const o of nearTr){if(o.t<=0)continue;o.t-=d;o.m.material.opacity=Math.max(0,o.t/.15);if(o.t<=0)o.m.visible=false;}}

/* ================= 급선회 기동 (방향 전환) ================= */
let heading=0,pitchH=0,camRoll=0,TURN=null;
function startTurn(kind){if(TURN||state!=='play'||!run)return;const isCan=sector===SECTORS.canyon;
 if(!kind||kind==='auto'){const pool=isCan?['left','right']:sector===SECTORS.hyper?['roll','left','right']:['left','right','left','right','dive','climb','roll'];kind=pick(pool);
  if(kind==='left'&&heading<-.6)kind='right';else if(kind==='right'&&heading>.6)kind='left';if(kind==='dive'&&pitchH>.45)kind='climb';else if(kind==='climb'&&pitchH<-.45)kind='dive';}
 const dir=kind==='left'?-1:kind==='right'?1:kind==='climb'?1:kind==='dive'?-1:(Math.random()<.5?-1:1);
 TURN={kind,dir,t:0,warn:1.7,dur:kind==='roll'?1.8:2.6,h0:heading,p0:pitchH};
 const lab={left:['◀','급선회 · 좌현','HARD TURN · PORT'],right:['▶','급선회 · 우현','HARD TURN · STARBOARD'],dive:['▼','급강하','EVASIVE DIVE'],climb:['▲','급상승','FULL CLIMB'],roll:['⟲','배럴 롤','BARREL ROLL']}[kind];
 const th=$('turnHud');th.querySelectorAll('.cv span').forEach(s=>s.textContent=lab[0]);th.querySelector('b').textContent=lab[1];th.querySelector('small').textContent=lab[2];th.classList.add('on');SFX.lockon(1);}
function updTurn(d,rd){const T=TURN;if(!T){camRoll*=Math.pow(.02,rd);P.grp.rotation.z*=Math.pow(.02,rd);P.grp.rotation.x*=Math.pow(.02,rd);return;}T.t+=rd;
 if(T.t<T.warn){if(T.t+rd>=T.warn){$('turnHud').classList.remove('on');SFX.turn();shake(.4);fovKick+=6;}return;}
 $('turnHud').classList.remove('on');const k=Math.min(1,(T.t-T.warn)/T.dur),e=k*k*(3-2*k),bell=Math.sin(k*PI);T.k=k;T.bell=bell;
 if(T.kind==='left'||T.kind==='right'){heading=T.h0+T.dir*.95*e;camRoll=-T.dir*bell*.42;const sh=-T.dir*bell*150*rd;
  for(let i=0;i<STARN;i++){const j=i*3;starPos[j]+=sh;if(starPos[j]>280)starPos[j]-=560;else if(starPos[j]<-280)starPos[j]+=560;}
  for(const s of strData){s.x+=sh*1.4;if(s.x>60)s.x-=120;else if(s.x<-60)s.x+=120;}for(const m of scenery){m.position.x+=sh*1.2;if(m.position.x>110)m.position.x-=220;else if(m.position.x<-110)m.position.x+=220;}
  for(let i=0;i<SNOWN;i++){const j=i*3;snowPos[j]+=sh*.6;if(snowPos[j]>40)snowPos[j]-=80;else if(snowPos[j]<-40)snowPos[j]+=80;}}
 else if(T.kind==='dive'||T.kind==='climb'){pitchH=T.p0-T.dir*.75*e;P.grp.rotation.x=T.dir*bell*.55;const sh=-T.dir*bell*160*rd;for(const m of scenery){m.position.y+=sh*1.1;if(m.position.y>60)m.position.y-=120;else if(m.position.y<-60)m.position.y+=120;}for(let i=0;i<SNOWN;i++){const j=i*3+1;snowPos[j]+=sh*.5;if(snowPos[j]>24)snowPos[j]-=38;else if(snowPos[j]<-14)snowPos[j]+=38;}for(let i=0;i<STARN;i++){const j=i*3+1;starPos[j]+=sh;if(starPos[j]>170)starPos[j]-=340;else if(starPos[j]<-170)starPos[j]+=340;}for(const s of strData){s.y+=sh*1.2;if(s.y>40)s.y-=80;else if(s.y<-40)s.y+=80;}camRoll=Math.sin(k*TAU)*.08;}
 else{camRoll=T.dir*TAU*e;P.grp.rotation.z=-T.dir*TAU*e;}
 SKY.rotation.set(pitchH,heading,0);bgG.rotation.set(pitchH,heading,0);FX.uBlur.value=Math.max(FX.uBlur.value,bell*.7);
 if(k>=1){const kind=T.kind,dir=T.dir;TURN=null;camRoll=kind==='roll'?0:camRoll;if(kind==='roll'){P.grp.rotation.z=0;P.grp.rotation.x=0;}
  if(kind==='left'||kind==='right')sched(.4,()=>F.vSide(dir,pick(['fighter','dart','dart'])));else if(kind==='dive')sched(.4,()=>F.top('dart'));else if(kind==='climb')sched(.4,()=>F.bottom());else sched(.3,()=>F.behind());}}

/* ================= 편대 비행 ================= */
function fmAdd(type,from,ctrl,to,dur,o={}){const e=addEnemy(type,from.x,from.y,from.z,{...o,hold:to.z});e.fm={a:from.clone(),c:ctrl.clone(),b:to.clone(),t:0,dur};return e;}
const _bez=(a,c,b,k,out)=>{const u=1-k;return out.set(u*u*a.x+2*u*k*c.x+k*k*b.x,u*u*a.y+2*u*k*c.y+k*k*b.y,u*u*a.z+2*u*k*c.z+k*k*b.z);};
const _updateEnemiesW=updateEnemies;updateEnemies=function(d){for(const e of enemies)if(e.fm&&e.pos.z>20)e.pos.z=20;_updateEnemiesW(d);
 for(const e of enemies){const f=e.fm;if(!f||!e.alive)continue;f.t+=d;const k=Math.min(1,f.t/f.dur),ke=1-(1-k)*(1-k);const px=e.pos.x;_bez(f.a,f.c,f.b,ke,e.pos);
  const vx=(e.pos.x-px)/Math.max(d,1e-4);e.m.rotation.z=clamp(-vx*.03,-1.1,1.1);if(Math.random()<.35)fire.spawn(e.pos.x,e.pos.y,e.pos.z-.6,0,0,-6,.5,.8,1.6,.25,.6,0);
  e.st=0;e.t=0;if(k>=1){e.fm=null;e.st=0;e.t=0;e.x0=e.pos.x;e.y0=e.pos.y;e.hold=e.pos.z;e.m.rotation.z=0;}}};
const F={
 vSide(side,type='fighter'){const cy=rnd(.5,4),cx=side*rnd(1,5);dirWarn([side<0?'L':'R'],side<0?'좌현 편대 접근':'우현 편대 접근');SFX.flyby(side*10);
  for(let i=0;i<7;i++){const o=i-3,tx=cx+o*2.6,ty=cy-Math.abs(o)*.55,tz=-52-Math.abs(o)*4;fmAdd(type,V3(side*58,ty+rnd(-2,2),-60-i*5),V3(side*24,ty+4,-30-Math.abs(o)*3),V3(tx,ty,tz),1.8+Math.abs(o)*.12,{ph:i});}},
 pincer(type='fighter'){dirWarn(['L','R'],'양측 협공');SFX.flyby(0);for(const side of[-1,1])for(let i=0;i<5;i++){const ty=-2+i*1.8,tx=side*(6+i%2*1.5);fmAdd(i%2?'dart':type,V3(side*60,ty,-40-i*4),V3(side*30,ty+3,-70),V3(tx,ty,-55-i*2),1.7+i*.1,{ph:i});}},
 encircle(type='fighter'){dirWarn(['L','R','T','D'],'포위 편대 — 전방위 접근');SFX.alarm();const n=10;for(let i=0;i<n;i++){const a=i/n*TAU;const tx=clamp(P.x*.5+Math.cos(a)*9,-11,11),ty=clamp(1.5+Math.sin(a)*4.6,-3.5,6.2);
  fmAdd(i%3===0?'dart':type,V3(Math.cos(a)*62,Math.sin(a)*40,-90),V3(Math.cos(a)*30,Math.sin(a)*20,-70),V3(tx,ty,-46-rnd(0,6)),2+rnd(0,.4),{ph:i});}},
 behind(type='dart'){dirWarn(['K'],'후방 편대 — 추월 접근');SFX.flyby(0);const cx=rnd(-5,5);for(let i=0;i<6;i++){const o=i-2.5,tx=cx+o*2.2;fmAdd(type,V3(tx*1.5,9+Math.abs(o),19),V3(tx,7,-12),V3(tx,1.5+rnd(-1.5,2),-48-Math.abs(o)*3),1.5+i*.08,{ph:i});}},
 top(type='ram'){dirWarn(['T'],'상공 급강하 편대');SFX.flyby(0);const cx=clamp(P.x+rnd(-4,4),-8,8);for(let i=0;i<5;i++){const tx=cx+(i-2)*3.2;fmAdd(type,V3(tx,42,-70-i*6),V3(tx,20,-40),V3(tx,rnd(1,5),-50-i*2),1.6+i*.15,{ph:i});}},
 bottom(type='fighter'){dirWarn(['D'],'하방 상승 편대');SFX.flyby(0);for(let i=0;i<6;i++){const tx=-7.5+i*3;fmAdd(i%2?'dart':type,V3(tx,-38,-60-i*4),V3(tx,-16,-36),V3(tx,rnd(-1,3),-52-i),1.7+i*.1,{ph:i});}},
 helix(){dirWarn([],'나선 편대');for(let i=0;i<12;i++){const a=i*.62;addEnemy('drone',Math.cos(a)*4.5,1.5+Math.sin(a)*3,-210-i*5,{amp:3.5,ph:a});}},
 wall(){dirWarn([],'중장갑 전열 접근');for(let i=0;i<3;i++)addEnemy('juggernaut',-7+i*7,rnd(0,3),-240-i*8,{hold:-74+i%2*4,scale:1.35});F.vSide(Math.random()<.5?-1:1,'dart');},
};
Object.assign(W,{fmV:()=>F.vSide(Math.random()<.5?-1:1,stage>=2&&Math.random()<.5?'dart':'fighter'),fmPincer:()=>F.pincer(),fmEncircle:()=>F.encircle(),fmBehind:()=>F.behind(),fmTop:()=>F.top(stage>=2?'ram':'fighter'),fmBottom:()=>F.bottom(),fmHelix:()=>F.helix(),fmWall:()=>F.wall(),
 darts(){const s=Math.random()<.5?-1:1;for(let i=0;i<5;i++)addEnemy('dart',s*rnd(2,9),rnd(-2,5),-200-i*14,{hold:rnd(-46,-36)});},
 rams(){const n=2+Math.min(3,stage);for(let i=0;i<n;i++)addEnemy('ram',rnd(-9,9),rnd(-2,5),-215-i*12,{hold:rnd(-58,-46)});},
 seraph(){addEnemy('seraph',rnd(-5,5),rnd(1,4),-230,{hold:-64});for(let i=0;i<3;i++)addEnemy('drone',rnd(-9,9),rnd(-3,5),-210-i*6,{amp:2,ph:i});},
 jugg(){addEnemy('juggernaut',rnd(-5,5),rnd(0,3),-240,{hold:-72});for(let i=0;i<4;i++)addEnemy('dart',rnd(-9,9),rnd(-2,5),-210-i*10,{hold:rnd(-46,-38)});},
 behind(){F.behind('interceptor');}});
const _wavePoolW=wavePool;wavePool=function(){const p=_wavePoolW(),s=stage+loop*4;p.push('fmV','fmV','darts','fmPincer');if(run.st>12)p.push('fmBehind','fmTop','fmHelix');if(s>=2)p.push('rams','seraph','fmEncircle','jugg','fmBottom');if(s>=3)p.push('fmWall','seraph','fmEncircle');
 if(sector===SECTORS.canyon)p.push('darts','rams','fmTop','fmV');if(sector===SECTORS.warfront)p.push('jugg','seraph','fmPincer','fmEncircle','fmWall');return p;};

/* ================= 신규 적 행동 ================= */
const fmGuard=e=>!!e.fm;
ENEMY.dart.upd=(e,d)=>{if(fmGuard(e))return;const p=e.pos;
 if(e.st===0){p.z+=110*d;p.x+=Math.sin(e.t*6+e.ph)*8*d;if(p.z>=e.hold){e.st=1;e.t=0;e.vx=(p.x>P.x?-1:1)*rnd(16,22);e.fired=0;}}
 else if(e.st===1){p.x+=e.vx*d;p.y=e.y0+Math.sin(e.t*4+e.ph)*1.2;e.m.rotation.z=clamp(-e.vx*.04,-.9,.9);if(Math.abs(p.x)>12.5&&e.t>.4){e.vx*=-1;e.turns=(e.turns||0)+1;}
  if(e.wind<=0&&e.fired<(stage>=3?2:1)&&e.t>.5+e.fired*1.1){e.fired++;windup(e,.38,()=>aimAt(muzzleW(e),e.lockX,e.lockY,30,'e'));}if(e.t>3.4||(e.turns||0)>=2){e.st=2;e.t=0;}}
 else{p.z-=150*d;p.y+=d*8;e.m.rotation.x=-.4;}};
ENEMY.juggernaut.upd=(e,d)=>{if(fmGuard(e))return;const p=e.pos,ud=e.m.userData;
 if(e.st===0){p.z+=13*d;if(p.z>=e.hold){e.st=1;e.t=0;}}else if(e.st===1){p.z+=1.1*d;p.x=e.x0+Math.sin(e.t*.3)*2;if(e.wind<=0){e.fire-=d*Math.min(1.3,diff()*1.2);if(e.fire<=0){e.fire=2.9;windup(e,.9,()=>{const w=muzzleW(e,V3());for(let k=-2;k<=2;k++){_v.set(e.lockX+k*2.6-w.x,e.lockY-w.y,-w.z).normalize().multiplyScalar(15);fireEB(w.x,w.y,w.z,_v.x,_v.y,_v.z,'b');}SFX.eshot(w.x);shake(.15);});}}if(e.t>26)e.st=2;}else p.z+=22*d;
 const lost=Math.floor((1-e.hp/e.max)*ud.armor.length*1.05);e.lost=e.lost||0;while(e.lost<lost&&e.lost<ud.armor.length){const a=ud.armor[e.lost++];a.updateMatrixWorld();const wp=a.getWorldPosition(V3());a.parent.remove(a);a.position.copy(wp);a.scale.multiplyScalar(e.m.scale.x);scene.add(a);flyDebris.push({o:a,v:V3(rnd(-8,8),rnd(2,9),rnd(2,10)),r:V3(rnd(-4,4),rnd(-4,4),rnd(-4,4)),t:2.4});explode(wp.x,wp.y,wp.z,1.2,[1,.6,.3],0xff8040);SFX.clank(wp.x);pop(wp.x,wp.y,wp.z,'장갑 파괴','#ffb070');}};
ENEMY.juggernaut.onKill=e=>{const p=e.pos;for(let k=0;k<4;k++)explode(p.x+rnd(-3,3),p.y+rnd(-1.5,1.5),p.z+rnd(-3,3),2.2,[1,.5,.25],0xff7030);ring(p.x,p.y,p.z,4,0xffa060,.8);spawnDebris(p.x,p.y,p.z,14,3);shake(.6);dropPickup(p.x,p.y,p.z,pick(['P','F','S']));};
const flyDebris=[];function updFlyDebris(d){for(let i=flyDebris.length-1;i>=0;i--){const f=flyDebris[i];f.t-=d;f.o.position.addScaledVector(f.v,d);f.v.y-=d*6;f.o.rotation.x+=f.r.x*d;f.o.rotation.y+=f.r.y*d;if(Math.random()<.3)smoke.spawn(f.o.position.x,f.o.position.y,f.o.position.z,0,1,0,.4,.4,.4,.8,1.6,0);if(f.t<=0){scene.remove(f.o);flyDebris.splice(i,1);}}}
ENEMY.ram.upd=(e,d)=>{if(fmGuard(e))return;const p=e.pos,dr=e.m.userData.spin[0];
 if(e.st===0){p.z+=52*d;if(p.z>=e.hold){e.st=1;e.t=0;const dur=1.05/Math.min(1.25,diff()+.2);e.lockX=P.x;e.lockY=P.y;e.ct=dur;e.tl=teleLine(muzzleW(e,V3()),V3(P.x,P.y,0),dur,0xff3a3a,.12,null,t=>{if(t.t<dur*.62){e.lockX+=(P.x-e.lockX)*.12;e.lockY+=(P.y-e.lockY)*.12;}else if(!t.lk){t.lk=1;t.m.material.color.setHex(0xffffff);}t.a.copy(muzzleW(e,_v3));t.b.set(e.lockX,e.lockY,0);});SFX.charge(dur,p.x,.05);}}
 else if(e.st===1){e.ct-=d;dr.rotation.z+=d*30;e.m.position.x+=rnd(-.05,.05);e.chg.material.opacity=1;e.chg.scale.setScalar(2+Math.sin(e.t*40));if(e.ct<=0){e.st=2;e.dir=V3(e.lockX-p.x,e.lockY-p.y,0-p.z).normalize();e.chg.material.opacity=0;SFX.whoosh(p.x);}}
 else{p.addScaledVector(e.dir,80*d);dr.rotation.z+=d*40;fire.spawn(p.x,p.y,p.z-1.6,rnd(-2,2),rnd(-2,2),-10,1.4,.4,.15,.4,1.2,0);if(Math.random()<.5)smoke.spawn(p.x,p.y,p.z-2,0,0,-4,.5,.4,.4,.8,1.2,0);}
 if(e.st<2)e.m.lookAt(_v.set(e.lockX??P.x,e.lockY??P.y,0));};
ENEMY.seraph.upd=(e,d)=>{if(fmGuard(e))return;const p=e.pos;
 if(e.st===0){p.z+=30*d;if(p.z>=e.hold){e.st=1;e.t=0;e.pt=1;e.pat=rint(3);}}
 else if(e.st===1){p.x=e.x0+Math.sin(e.t*.5)*3;p.y=e.y0+Math.sin(e.t*.8)*.8;e.pt-=d;const w=muzzleW(e,_v3),D=Math.min(1.25,diff()+.15);
  if(e.pat===0&&e.pt<=0){e.pt=1.3/D;e.n=(e.n||0)+1;const n=diff()<.8?10:14;for(let k=0;k<n;k++){const a=k/n*TAU+e.n*.22;fireEB(w.x,w.y,w.z,Math.cos(a)*7.5,Math.sin(a)*5.5,12,'v');}SFX.eshot(w.x);if(e.n%3===0)e.pat=rint(3);}
  else if(e.pat===1){e.sa=(e.sa||0)+d*4.4;if(e.pt<=0){e.pt=.11/D;for(let k=0;k<2;k++){const a=e.sa+k*PI;fireEB(w.x,w.y,w.z,Math.cos(a)*7,Math.sin(a)*5,13,'b');}e.n=(e.n||0)+1;if(e.n%22===0){e.pat=rint(3);e.pt=.8;}}}
  else if(e.pat===2&&e.pt<=0){e.pt=1.6/D;windup(e,.55,()=>aimAt(muzzleW(e),e.lockX,e.lockY,22,'v',5,2.4));e.n=(e.n||0)+1;if(e.n%2===0)e.pat=rint(2);}
  if(e.t>17)e.st=2;}else p.z+=30*d;};

/* ================= 섹터 위험 요소 ================= */
const fallers=[];
function icefall(x,y){const tt=1.35/Math.min(1.2,diff());teleCircle(x,y,2.2,tt,t=>{const m=mesh(GEO.oct,ICE_G,t.x,t.y+26,0,0,rnd(0,3),0,[1.3,3.4,1.3]);scene.add(m);fallers.push({m,x:t.x,y:t.y,t:0});},null,0x60d0ff);SFX.charge(tt,x,.03);}
function updFallers(d){for(let i=fallers.length-1;i>=0;i--){const f=fallers[i];f.t+=d;f.m.position.y=f.y+26*(1-Math.min(1,f.t/.28)**2);f.m.rotation.y+=d*4;
  if(f.t>=.28){scene.remove(f.m);fallers.splice(i,1);for(let k=0;k<40;k++){rndDir(_v);sparks.spawn(f.x,f.y,0,_v.x*12,_v.y*12,_v.z*12,.7,1.3,1.8,.5,.9,1.5);}ring(f.x,f.y,0,2.4,0x9af0ff,.7);flare(f.x,f.y,0,16,0xc0f0ff,.5);shake(.35);SFX.boom(1.2,f.x);
   if(P.alive&&Math.hypot(P.x-f.x,P.y-f.y)<2.3)hurt(22);for(let j=wing.length-1;j>=0;j--){const m=wing[j].m.position;if(Math.hypot(m.x-f.x,m.y-f.y)<2.2)removeWing(j);}}}}
function strayFire(){const vert=Math.random()<.5,src=V3(rnd(-60,60),rnd(20,40),-300);const tt=1.9/Math.min(1.2,diff());
 if(vert){const x=clamp(P.x+rnd(-1.5,1.5),-10,10);beamLine(src,x,1,PI/2,{tele:tt,fire:1.1,w:.95,color:0xff8040,dmg:24});}else{const y=clamp(P.y+rnd(-1,1),-3,5.5);beamLine(src,0,y,rnd(-.12,.12),{tele:tt,fire:1.1,w:.95,color:0xff8040,dmg:24});}
 toast('전함 주포 유탄 — 사선을 벗어나세요!',true);SFX.charge(tt,0,.08);}
const _extDirectorW=typeof extDirector==='function'?extDirector:null;extDirector=function(d){if(_extDirectorW)_extDirectorW(d);
 if(sector===SECTORS.canyon&&!boss){run.icT=(run.icT??5)-d;if(run.icT<=0){run.icT=rnd(4.5,7)/Math.min(1.2,diff());icefall(clamp(P.x+rnd(-2.5,2.5),-BX,BX),clamp(P.y+rnd(-2,2),BYL,BYH));}}
 if(sector===SECTORS.warfront&&!boss){run.sfT=(run.sfT??9)-d;if(run.sfT<=0){run.sfT=rnd(9,13)/Math.min(1.2,diff());strayFire();}}};

/* ================= 이벤트 · 진행표 ================= */
const _makePlanW=makePlan;makePlan=function(sc){const p=_makePlanW(sc);const add=ts=>{for(const t of ts)p.push({t,ev:'turn'});};
 if(sc===SECTORS.hyper)add([27,48]);else if(sc===SECTORS.canyon)add([9,28,45,61]);else add([19,46]);p.sort((a,b)=>a.t-b.t);return p;};
const _startEventW=startEvent;startEvent=function(kind){
 if(kind==='turn'||kind.startsWith('turn_')){startTurn(kind==='turn'?'auto':kind.slice(5));return;}
 if(kind==='event'){if(sector===SECTORS.canyon)kind=pick(['icefall','onslaught','ramstorm']);else if(sector===SECTORS.warfront)kind=pick(['strayfire','onslaught','juggline']);else if(Math.random()<.35)kind='onslaught';}
 const T={onslaught:['전방위 총공세','측면·상공·후방에서 편대가 연속 돌입'],icefall:['빙벽 붕락','협곡 천장의 빙주가 떨어진다'],ramstorm:['충각선 돌격','돌진 함정 다수 접근 — 조준선을 벗어나라'],strayfire:['함대 포격전','아군·적 전함의 주포가 전장을 가른다'],juggline:['중장갑 전열','저거너트 순양함 전열 접근']}[kind];
 if(!T)return _startEventW(kind);SFX.alarm();run.event={kind,t:0,n:0};banner(T[0],T[1],'#ff7a40');};
const _updateEventW=updateEvent;updateEvent=function(d){const e=run.event;if(!e)return;
 if(e.kind==='onslaught'){e.t+=d;const seq=[()=>F.vSide(-1,'fighter'),()=>F.vSide(1,'dart'),()=>F.top(stage>=2?'ram':'fighter'),()=>F.behind(),()=>F.encircle()];if(e.n<seq.length&&e.t>e.n*2.6){seq[e.n]();e.n++;}if(e.t>14)run.event=null;}
 else if(e.kind==='icefall'){e.t+=d;if(e.t>e.n*1.1&&e.n<7){e.n++;icefall(clamp(P.x+rnd(-3,3),-BX,BX),clamp(P.y+rnd(-2.5,2.5),BYL,BYH));if(e.n%3===0)W.darts();}if(e.t>9)run.event=null;}
 else if(e.kind==='ramstorm'){e.t+=d;if(e.t>e.n*2.4&&e.n<3){e.n++;const s=e.n%2?-1:1;dirWarn([s<0?'L':'R'],'충각선 편대');for(let k=0;k<4;k++)fmAdd('ram',V3(s*55,rnd(-2,5),-70-k*6),V3(s*25,4,-40),V3(s*(2+k*2.5),rnd(-1.5,4.5),-50-k*2),1.4+k*.1);}if(e.t>10)run.event=null;}
 else if(e.kind==='strayfire'){e.t+=d;if(e.t>e.n*3&&e.n<3){e.n++;strayFire();if(e.n===2)F.pincer();}if(e.t>10)run.event=null;}
 else if(e.kind==='juggline'){e.t+=d;if(e.n===0){e.n=1;F.wall();}if(e.t>10)run.event=null;}
 else _updateEventW(d);};

/* ================= 스테이지 진입 카메라 연출 ================= */
let introT=0;const INTRO=3;
const _startStageW=startStage;startStage=function(sc){_startStageW(sc);introT=INTRO;$('lb').classList.add('on');
 const c=$('stCard');c.querySelector('small').textContent=`STAGE ${stage}${loop?' · LOOP '+(loop+1):''} — ${({nebula:'NEBULA LANE',asteroid:'ASTEROID BELT',hyper:'HYPER CORRIDOR',fleet:'FLEET ENGAGEMENT',orbit:'ORBITAL DESCENT',storm:'ION STORM',wreck:'SHIP GRAVEYARD',void:'VOID RIFT',dread:'DREADNOUGHT ASSAULT',solar:'STELLAR CORONA',canyon:'GLACIAL MOON CANYON',warfront:'ORBITAL WARFRONT'})[Object.keys(SECTORS).find(k=>SECTORS[k]===sc)]||''}`;
 c.querySelector('b').textContent=sc.name;c.querySelector('span').textContent=sc.desc;c.classList.add('on');$('banner').classList.remove('go');setTimeout(()=>c.classList.remove('on'),3400);};

/* ================= 변신·분리 보스 ================= */
PAT.hold=()=>false;
function bossHM(b){return b.core.max/b.def.hp;}
function addBossParts(b,list){const s=b.g.scale.x,hm=bossHM(b);for(const p of list){p.hp*=hm;p.wp=V3();p.alive=true;p.owner=b;p.r*=s;p.max=p.hp;p.ft=rnd(1.5,3);b.parts.push(p);}}
function reShield(b){b.shieldUp=true;if(b.shell)return;const sh=new THREE.Group();sh.add(mesh(GEO.ico1,new THREE.MeshBasicMaterial({color:0x60d0ff,wireframe:true,transparent:true,opacity:.45,blending:THREE.AdditiveBlending,depthWrite:false,fog:false})));sh.add(mesh(GEO.sph,basicAdd(0x3090ff,.08)));scene.add(sh);b.shell=sh;}
function bossCine(b,o){b.tf={t:0,...o};b.cloak=true;b.cur='hold';clearBeams();clearTeles();clearEB(true);b.lunges=[];$('lb').classList.add('on');banner(o.title,o.sub,'#ff2f74');SFX.transform();SFX.alarm();P.inv=Math.max(P.inv,o.dur+1);
 const w=b.core.wp;flare(w.x,w.y,w.z,90,0xffd0e0,1);for(let i=0;i<4;i++)ring(w.x,w.y,w.z,4+i*3,i%2?0xffffff:0xff2f74,.9+i*.2);flash(.4);shake(1);}
function updBossCine(b,rd){const f=b.tf;f.t+=rd;const k=Math.min(1,f.t/f.dur);f.anim(k,rd);
 if(Math.random()<rd*18){const p=pick(b.parts.filter(x=>x.alive))||b.core;rndDir(_v);for(let i=0;i<10;i++)sparks.spawn(p.wp.x,p.wp.y,p.wp.z,_v.x*14+rnd(-4,4),_v.y*14+rnd(-4,4),_v.z*14,1.6,1,.6,.5,.8,2);}
 if(f.mid!==true&&k>.5){f.mid=true;const w=b.core.wp;flare(w.x,w.y,w.z,120,0xffffff,1.1);for(let i=0;i<5;i++)ring(w.x,w.y,w.z+i,5+i*3.5,i%2?0x60e0ff:0xff2f74,1+i*.2);flash(.6);shake(1.5);SFX.boom(4,0);if(f.onMid)f.onMid();}
 if(k>=1){b.tf=null;b.cloak=false;b.cur=null;b.atk=1.2;b.pi=-1;$('lb').classList.remove('on');if(f.done)f.done();}}
/* 보스 스폰 확장 */
const _spawnBossW=spawnBoss;spawnBoss=function(){_spawnBossW();const b=boss;if(!b)return;b.lunges=[];b.form=1;
 if(b.def.key==='ouroboros'){PATLIST.ouroboros=PL_O[1].slice();b.ringA=0;b.headLocal=V3();}
 if(b.def.key==='chimera'){PATLIST.chimera=PL_C[1].slice();b.open=0;b.spread=0;}};
/* 런지(돌격) 공용: 보스 부속(Object3D)을 세계 좌표 경로로 돌진시킴 */
function lungeObj(b,obj,lx,ly,tele,hitR,dmg){const w=obj.getWorldPosition(V3());const L={obj,from:w,to:V3(lx,ly,8),t:-tele,dur:.55,back:.7,hitR,dmg,hit:false};b.lunges.push(L);
 const tl=teleLine(w,V3(lx,ly,0),tele,0xff3a60,.14);tl.track=t=>{t.a.copy(obj.getWorldPosition(_v3));};teleCircle(lx,ly,hitR*.9,tele,null,null,0xff3a60);SFX.charge(tele,lx,.05);return L;}
function lungePos(b,obj,out){const L=b.lunges.find(x=>x.obj===obj);if(!L||L.t<0)return false;const t=L.t;let k;if(t<L.dur){k=t/L.dur;_bez(L.from,V3((L.from.x+L.to.x)/2,(L.from.y+L.to.y)/2+2,(L.from.z+L.to.z)/2),L.to,k*k,out);}else{k=Math.min(1,(t-L.dur)/L.back);out.lerpVectors(L.to,L.home||L.from,k*k*(3-2*k));}return true;}
function updLunges(b,d){for(let i=b.lunges.length-1;i>=0;i--){const L=b.lunges[i];L.t+=d;if(L.t<0)continue;if(!L.snd){L.snd=1;SFX.whoosh(L.to.x);}
  const w=L.obj.getWorldPosition(_v3);if(L.t<L.dur&&Math.random()<.8)fire.spawn(w.x,w.y,w.z-2,rnd(-3,3),rnd(-3,3),-12,1.4,.5,.6,.5,1.4,0);
  if(!L.hit&&L.t<L.dur+.1&&Math.abs(w.z)<3&&P.alive&&Math.hypot(P.x-w.x,P.y-w.y)<L.hitR){L.hit=true;hurt(L.dmg);}
  if(L.t>L.dur+L.back)b.lunges.splice(i,1);}}
function worldToBoss(b,wx,wy,wz,out){return out.set((wx-b.g.position.x)/b.g.scale.x,(wy-b.g.position.y)/b.g.scale.y,(wz-b.g.position.z)/b.g.scale.z);}
/* ---- 우로보로스 ---- */
function ouroArrange(b,d){const u=b.g.userData,s=b.g.scale.x,t=b.t+(b.st==='enter'?0:0);const segs=u.segs;const alive=segs.filter((g,i)=>b.parts.find(p=>p.obj===g).alive);
 const jaw=b.cur&&b.cur!=='hold'?.42:.1+Math.sin(clock*2)*.05;u.jawU.rotation.x+=(-jaw-u.jawU.rotation.x)*Math.min(1,d*8);u.jawL.rotation.x+=(jaw-u.jawL.rotation.x)*Math.min(1,d*8);u.mc.material.opacity=b.cur?.6+.4*Math.sin(clock*20):0;
 const lf=Math.min(1,d*(b.form===1?6:2.4));
 if(b.form===1){const path=(tt)=>_v.set(Math.sin(tt*.8)*3.4,Math.sin(tt*1.3)*1.3,0);const h=path(t);u.head.position.lerp(h,lf);const hd=path(t+.1);u.head.rotation.set(0,(hd.x-h.x)*1.4,0);u.head.quaternion.setFromEuler(u.head.rotation);
  segs.forEach((g,i)=>{const tt=t-(i+1)*.42;const p=path(tt);_v2.set(p.x,p.y,-(i+1)*3.7);if(!lungePos(b,g,_v3))g.position.lerp(_v2,lf);else{worldToBoss(b,_v3.x,_v3.y,_v3.z,_v2);g.position.copy(_v2);}const p2=path(tt+.15);_v.set(p2.x-p.x,p2.y-p.y,.9).normalize();g.quaternion.setFromUnitVectors(Z1,_v);});
  u.link.material.opacity=0;}
 else if(b.form===2){const hw=worldToBoss(b,0,6.8,-60,V3());u.head.position.lerp(hw,lf*.5);u.head.quaternion.slerp(Q0,lf);const n=Math.max(1,alive.length);
  alive.forEach((g,i)=>{const a=b.t*.22+i*TAU/n;const wx=Math.cos(a)*12,wy=1.5+Math.sin(a)*6,wz=-33+Math.sin(b.t+i)*2;if(lungePos(b,g,_v3))worldToBoss(b,_v3.x,_v3.y,_v3.z,_v2);else worldToBoss(b,wx,wy,wz,_v2);g.position.lerp(_v2,lungePos(b,g,_v3)?1:lf);
   _v.set(P.x-wx,P.y-wy,-wz).normalize();g.quaternion.slerp(_q.setFromUnitVectors(Z1,_v),lf);});
  u.link.material.opacity=0;}
 else{b.ringA+=d*.35;const R=9.6/s,cx=worldToBoss(b,0,1.5,-42,V3());const ring=[u.head,...alive];const n=ring.length;
  ring.forEach((g,i)=>{const a=b.ringA+i*TAU/n;_v2.set(cx.x+Math.cos(a)*R,cx.y+Math.sin(a)*R*.85,cx.z);if(g!==u.head&&lungePos(b,g,_v3)){worldToBoss(b,_v3.x,_v3.y,_v3.z,_v2);g.position.copy(_v2);}else g.position.lerp(_v2,lf);_v.set(-Math.sin(a),Math.cos(a)*.85,0).normalize();g.quaternion.slerp(_q.setFromUnitVectors(Z1,_v),lf);});
  const lp=u.link.geometry.attributes.position;for(let i=0;i<9;i++){const g=ring[i%n];lp.setXYZ(i,g.position.x,g.position.y,g.position.z);}lp.needsUpdate=true;u.link.geometry.setDrawRange(0,Math.min(9,n+1));u.link.material.opacity=.55+.3*Math.sin(clock*6);}
 if(b.form>=2){b.g.position.x+=(0-b.g.position.x)*Math.min(1,d*2);}}
const Z1=V3(0,0,1),Q0=new THREE.Quaternion(),_q=new THREE.Quaternion();
function ouroUpdate(b,d){ouroArrange(b,d);if(b.st!=='fight'||b.tf)return;const segAlive=b.parts.filter(p=>p.kind==='seg'&&p.alive).length;
 if(b.form===1&&(b.core.hp<b.core.max*.7||segAlive<=4)){bossCine(b,{title:'분리 — 군체 모드',sub:'분절체가 흩어져 사방을 포위한다 · 분절체를 먼저 격파하라',dur:3.2,anim:(k)=>{},onMid:()=>{b.form=2;b.parts.filter(p=>p.kind==='seg'&&p.alive).forEach(p=>{p.hp=p.max;const w=p.wp;explode(w.x,w.y,w.z,1.6,[.5,.9,1.6],0x60e0ff);ring(w.x,w.y,w.z,2.5,0x60e0ff,.6);});},done:()=>{PATLIST.ouroboros=PL_O[2].slice();toast('본체 실드 강화 — 분절체를 먼저 파괴!',true);}});}
 else if(b.form===2&&(b.core.hp<b.core.max*.36||segAlive===0)){bossCine(b,{title:'재합체 — 우로보로스 고리',sub:'꼬리를 문 거대한 고리로 변신 · 고리 안쪽의 틈을 노려라',dur:3.4,anim:()=>{},onMid:()=>{b.form=3;b.ringA=0;let n=0;for(const p of b.parts){if(p.kind==='seg'&&!p.alive&&n<4){n++;p.alive=true;p.obj.visible=true;p.hp=p.max*.4;const w=p.obj.getWorldPosition(V3());ring(w.x,w.y,w.z,3,0x60e0ff,.7);}}if(n)reShield(b);},done:()=>{PATLIST.ouroboros=PL_O[3].slice();toast('분절체 재생 — 고리를 끊어내라!',true);}});}}
/* ---- 키메라 ---- */
function chimArrange(b,d){const u=b.g.userData,s=b.g.scale.x;u.iris.rotation.z+=d*(b.form>=2?2.2:.4);u.mc.material.opacity=b.cur&&b.cur!=='hold'?.5+.5*Math.sin(clock*18):0;
 const lf=Math.min(1,d*3);const open=b.open;u.petals.forEach((p,i)=>{p.userData.pl.rotation.x=lerp(1.25,-.38,open);});
 u.wings.forEach(w=>{const ud=w.userData,sd=ud.s;ud.fin.scale.x=lerp(.05,1,open);ud.arm.visible=open>.02;ud.arm.scale.z=lerp(.05,1,Math.min(1,open*1.3));ud.fin.rotation.z=sd*Math.sin(clock*2.2)*.12*open;
  if(b.form>=2&&ud.arm.visible){_v.set(P.x,P.y,0);ud.arm.parent.worldToLocal(_v);_v.sub(ud.arm.position);ud.arm.rotation.y=clamp(Math.atan2(_v.x,_v.z),-.5,.5);ud.arm.rotation.x=clamp(-Math.atan2(_v.y,Math.hypot(_v.x,_v.z)),-.4,.4);}
  let tx=sd*lerp(1.6,3.4,open),ty=0,tz=0;if(b.form===3){const wl=worldToBoss(b,sd*10.5,1.5+Math.sin(b.t*.9+sd)*2.6,-32+Math.cos(b.t*.6+sd)*2,V3());tx=wl.x;ty=wl.y;tz=wl.z;}
  if(lungePos(b,w,_v3)){worldToBoss(b,_v3.x,_v3.y,_v3.z,_v2);w.position.copy(_v2);}else{w.position.x+=(tx-w.position.x)*lf;w.position.y+=(ty-w.position.y)*lf;w.position.z+=(tz-w.position.z)*lf;}
  if(b.form===3){w.rotation.z=Math.sin(b.t*1.3+sd)*.25;}});
 if(b.form===3){const c=worldToBoss(b,0,4.2,-48,V3());u.center.position.lerp(c,lf);b.g.position.x+=(0-b.g.position.x)*Math.min(1,d*2);}}
function chimUpdate(b,d){chimArrange(b,d);if(b.st!=='fight'||b.tf)return;const u=b.g.userData;
 for(const w of u.wings){const wc=b.parts.find(p=>p.obj===w.userData.wc);if(wc&&!wc.alive&&w.visible&&!w.userData.dead){w.userData.dead=true;const p=w.getWorldPosition(V3());for(let k=0;k<6;k++)explode(p.x+rnd(-3,3),p.y+rnd(-2,2),p.z+rnd(-3,3),2.4,[1,.5,.3],0xff6040);spawnDebris(p.x,p.y,p.z,20,3);ring(p.x,p.y,p.z,6,0xff4060,1);flash(.4);shake(1);
  b.parts.filter(x=>x.alive&&isChild(w,x.obj)).forEach(x=>{x.alive=false;});w.visible=false;banner('분리 유닛 격파','','#ffc847');}}
 if(b.form===1&&b.core.hp<b.core.max*.67){bossCine(b,{title:'변신 — 강습 형태',sub:'장갑이 열리며 포신이 전개된다',dur:3.4,anim:(k)=>{b.open=Math.min(1,Math.max(0,(k-.15)/.7));},onMid:()=>{b.form=2;},done:()=>{b.open=1;PATLIST.chimera=PL_C[2].slice();u.wings.forEach(w=>{w.userData.arm.visible=true;});addBossParts(b,u.wings.map(w=>({kind:'arm',obj:w.userData.arm,r:2.2,hp:170,off:V3(0,0,5)})));reShield(b);toast('강습 형태 — 양팔 주포부터 파괴!',true);}});}
 else if(b.form===2&&b.core.hp<b.core.max*.34){bossCine(b,{title:'분리 — 3기 분산 형태',sub:'요새가 셋으로 갈라져 협공한다 · 분리 유닛의 동력로를 노려라',dur:3.4,anim:(k)=>{},onMid:()=>{b.form=3;u.wings.forEach(w=>w.userData.wc.visible=true);},done:()=>{PATLIST.chimera=PL_C[3].slice();addBossParts(b,u.wings.map(w=>({kind:'wingcore',obj:w.userData.wc,r:1.6,hp:150})));reShield(b);}});}}
function isChild(root,o){while(o){if(o===root)return true;o=o.parent;}return false;}
/* 보스 갱신 훅 (보스 updateBoss 후 실행) */
function warBossUpdate(d,rd){const b=boss;if(!b)return;if(b.def.key==='ouroboros')ouroUpdate(b,d);else if(b.def.key==='chimera')chimUpdate(b,d);else return;
 if(b.lunges&&b.lunges.length)updLunges(b,d);if(b.tf)updBossCine(b,rd);}
/* 본체 피해 보정: 우로보로스 분리 상태에서는 분절체 2기 이상 생존 시 본체 피해 25% */
const _damageTargetW=damageTarget;damageTarget=function(t,dmg,x,y,z,q){if(t&&t.kind==='core'&&boss&&t.owner===boss){if(boss.tf)return;if(boss.def.key==='ouroboros'&&boss.form===2&&boss.parts.filter(p=>p.kind==='seg'&&p.alive).length>=2)dmg*=.25;}return _damageTargetW(t,dmg,x,y,z,q);};
/* ---- 신규 패턴 ---- */
const segsOf=b=>b.parts.filter(p=>p.alive&&(p.kind==='seg'));
Object.assign(PAT,{
 segVolley(b,d,ph){const gs=segsOf(b);if(!gs.length)return PAT.volley(b,d,ph);if(b.n===0){b.n=1;b.ct=0;b.lx=P.x;b.ly=P.y;gs.forEach(p=>teleLine(p.wp,V3(P.x,P.y,0),.8,0x60e0ff,.05));SFX.charge(.8,0,.07);b.k=0;}
  b.ct+=d;if(b.ct>=.8+b.k*.16&&b.k<gs.length){const p=gs[b.k++];aimAt(p.wp,b.lx+rnd(-1,1),b.ly+rnd(-.6,.6),24*Math.min(1.2,diff()),'b',ph?3:2,2);}return b.k>=gs.length&&b.ct>1.6;},
 crossfire(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.ct=0;const D=Math.min(1.2,diff());const sx=clamp(P.x+rnd(-3,3),-8,8),sy=clamp(P.y+rnd(-1.5,1.5),-2,4.5);const gs=segsOf(b),src=()=>(gs.length?pick(gs):b.core).wp;
   for(let j=0;j<2;j++)for(const s of[-1,1]){const x=sx+s*(2.3+4.6*j);if(Math.abs(x)<14)beamLine(src(),x,1,PI/2,{tele:1.6/D,fire:.9,w:.42,color:0x60e0ff});}
   b.sx=sx;b.sy=sy;toast('교차 포화 — 빛줄기 사이 칸으로!',true);SFX.charge(1.4,0,.07);}
  if(b.n===1&&b.ct>.5){b.n=2;const D=Math.min(1.2,diff()),gs=segsOf(b);for(const s of[-1,1])for(let j=0;j<2;j++){const y=b.sy+s*(2.2+4.4*j);if(y>-5.5&&y<7.5)beamLine((gs.length?pick(gs):b.core).wp,0,y,0,{tele:1.4/D,fire:.9,w:.42,color:0xa070ff});}}
  return b.n===2&&beams.length===0&&b.ct>.8;},
 swarmDive(b,d,ph){const isO=b.def.key==='ouroboros';const objs=isO?segsOf(b).map(p=>p.obj):b.g.userData.wings.filter(w=>w.visible&&!w.userData.dead);if(!objs.length)return PAT.burst(b,d,ph);
  if(b.n===0){b.n=1;b.ct=0;b.k=0;b.max=Math.min(isO?(ph?4:3):2,objs.length);toast(isO?'분절체 돌격 — 조준원을 벗어나세요!':'분리 유닛 돌격!',true);}
  b.ct+=d;const iv=isO?.75:1.3;if(b.k<b.max&&b.ct>=b.k*iv){const o=objs[b.k%objs.length];b.k++;lungeObj(b,o,clamp(P.x,-BX,BX),clamp(P.y,BYL,BYH),.95/Math.min(1.2,diff()+.1),isO?2.6:3.4,24);}
  return b.k>=b.max&&b.lunges.length===0&&b.ct>1;},
 segBurst(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;segsOf(b).forEach(p=>ring(p.wp.x,p.wp.y,p.wp.z,1.6,0xa070ff,.5));SFX.charge(.6,0,.05);}
  if(b.ct>.6&&b.n<3){b.n++;b.ct=.3;for(const p of segsOf(b)){const w=p.wp;for(let k=0;k<9;k++){const a=k/9*TAU+b.n*.3;fireEB(w.x,w.y,w.z+1,Math.cos(a)*6,Math.sin(a)*4.5,15,'v');}}SFX.eshot(0);}return b.n>=3&&b.ct>.7;},
 ringLattice(b,d,ph){return PAT.lattice(b,d,ph);},
 armBeams(b,d,ph){const D=Math.min(1.2,diff());b.ct+=d;if(b.n===0){b.n=1;b.ct=0;const gx=clamp(P.x+rnd(-2.5,2.5),-7,7),tt=1.7/D,ft=1.4;const arms=b.parts.filter(p=>p.alive&&p.kind==='arm');const srcL=(arms.find(p=>p.wp.x<0)||b.core).wp,srcR=(arms.find(p=>p.wp.x>=0)||b.core).wp;
   teleZone(gx,1,3.8,12,tt,null,0x40ffc0);beamLine(srcL,-12.5,1,PI/2,{tele:tt,fire:ft,w:.75,vx:(gx-1.95+12.5)/(ft*.7),stopX:gx-1.95,color:0xff3060});beamLine(srcR,12.5,1,PI/2,{tele:tt,fire:ft,w:.75,vx:-(12.5-gx-1.95)/(ft*.7),stopX:gx+1.95,color:0xff3060});
   toast('양팔 주포 협공 — 광선이 닫히기 전에 틈으로!',true);SFX.charge(tt,0,.1);}return beams.length===0&&b.ct>.5;},
 pincer(b,d,ph){const D=Math.min(1.2,diff());b.ct+=d;if(b.n===0){b.n=1;b.ct=0;const gy=clamp(P.y+rnd(-1.5,1.5),-2,4.5),tt=1.7/D,ft=1.4;const ws=b.g.userData.wings.filter(w=>w.visible&&!w.userData.dead);const sw=i=>ws[i]?ws[i].getWorldPosition(V3()):b.core.wp;
   teleZone(0,gy,26,3.6,tt,null,0x40ffc0);beamLine(sw(0),0,-6,0,{tele:tt,fire:ft,w:.7,vx:0,color:0xff6040});beamLine(sw(1),0,8,0,{tele:tt,fire:ft,w:.7,color:0xff6040});
   const bs=beams.slice(-2);bs[0].vy=(gy-1.85+6)/(ft*.7);bs[0].stopY=gy-1.85;bs[1].vy=-(8-gy-1.85)/(ft*.7);bs[1].stopY=gy+1.85;toast('상하 협공 광선 — 광선 사이로!',true);SFX.charge(tt,0,.1);}
  if(b.n===1&&b.ct>1.2){b.n=2;const w=b.core.wp;for(let k=0;k<16;k++){const a=k/16*TAU;fireEB(w.x,w.y,w.z+2,Math.cos(a)*7,Math.sin(a)*5,15,'v');}SFX.eshot(0);}return beams.length===0&&b.ct>.5;},
 splitDash(b,d,ph){return PAT.swarmDive(b,d,ph);},
});
/* 상하 이동 광선 지원(vy/stopY) */
const _updateBeamsW=updateBeams;updateBeams=function(d){for(const b of beams){if(b.st===1&&b.vy){b.cy+=b.vy*d;if(b.stopY!==undefined&&(b.vy>0?b.cy>b.stopY:b.cy<b.stopY))b.cy=b.stopY;}}_updateBeamsW(d);};
/* 중간보스 확장 */
function warMidUpdate(d){const m=mid;if(!m)return;if(m.key==='twin'&&m.g.userData.halves){const sep=m.st==='fight'?(Math.sin(m.t*.5)>.2?3.4:0):0;m.sep=(m.sep||0)+(sep-(m.sep||0))*Math.min(1,d*2);m.g.userData.halves.forEach((h,i)=>{h.position.x=(i?1:-1)*(2.6+m.sep);h.rotation.z=(i?1:-1)*m.sep*.04;});m.g.userData.teth2.scale.set(5+m.sep*2,.12+Math.sin(m.t*20)*.05,.12);}
 if(m.key==='glacier'&&m.st==='fight'&&!m.cur)passiveGuns(m,d,.7*diff());}

/* ================= 메인 훅 ================= */
const _extUpdateW=extUpdate;extUpdate=function(d,spd,play){_extUpdateW(d,spd,play);const rd=Math.min(.1,d/Math.max(.05,timeScale));
 /* 협곡 */
 if(canG.visible){const curve=TURN&&(TURN.kind==='left'||TURN.kind==='right')?TURN.dir*(TURN.t<TURN.warn?Math.min(1,TURN.t/TURN.warn):Math.max(0,1-(TURN.k||0)*1.4)):0;canG.userData.c=(canG.userData.c||0)+(curve-(canG.userData.c||0))*Math.min(1,d*3);
  const c=canG.userData.c;for(const m of canMods){m.position.z+=spd*d;if(m.position.z>60)m.position.z-=400;const zz=Math.min(0,m.position.z)/-160;m.position.x=c*zz*zz*55;m.rotation.y=-c*zz*.5;}}
 if(snow.visible){for(let i=0;i<SNOWN;i++){const j=i*3+2;snowPos[j]+=spd*1.1*d;snowPos[j-1]-=d*1.5;if(snowPos[j]>20){snowPos[j]-=220;snowPos[j-1]=rnd(-14,24);}}snowGeo.attributes.position.needsUpdate=true;}
 if(auroraG.visible)auroraG.children.forEach(m=>{const a=m.geometry.attributes.position,b0=m.userData.base;for(let i=0;i<a.count;i++)a.array[i*3+1]=b0[i*3+1]+Math.sin(b0[i*3]*.006+clock*.4+m.userData.ph)*30;a.needsUpdate=true;m.material.opacity=.5+.25*Math.sin(clock*.3+m.userData.ph);});
 if(megaRing.visible)megaRing.rotation.z+=d*.004;
 updWar(d);updAllies(d);updFlyDebris(d);updFallers(d);updSched(play?d:0);updDirWarn(rd);
 if(play)updTurn(d,rd);
 warBossUpdate(d,rd);warMidUpdate(d);
 if(introT>0){introT-=rd;if(introT<=0)$('lb').classList.remove('on');}};
/* 카메라 */
const _cineCamHookW=cineCamHook;cineCamHook=function(rd){_cineCamHookW(rd);if(cine)return;const f=1-Math.exp(-rd*5);
 if(TURN&&TURN.bell){const T=TURN;if(T.kind==='left'||T.kind==='right'){lookT.x+=T.dir*T.bell*9;camPos.x-=T.dir*T.bell*1.6*f;}else if(T.kind==='dive'||T.kind==='climb'){lookT.y+=T.dir*T.bell*15;camPos.y+=T.dir*T.bell*3.2*f;}}
 if(introT>0&&run){const k=1-introT/INTRO,e=1-Math.pow(1-k,3);const ox=lerp(16,0,e),oy=lerp(7,0,e),oz=lerp(-30,0,e);camPos.x+=(P.x*.55+ox-camPos.x)*Math.min(1,rd*9);camPos.y+=(4+oy-camPos.y)*Math.min(1,rd*9);camPos.z+=(14+oz*.0+lerp(-6,0,e)-camPos.z)*Math.min(1,rd*9);lookT.set(P.x*(1-e)+P.x*.72*e,P.y*.55,lerp(4,-32,e));}
 if(boss&&boss.tf){const bp=boss.g.position,k=Math.min(1,boss.tf.t/boss.tf.dur),a=lerp(-.5,.5,k),g=1-Math.exp(-rd*4);camPos.x+=(Math.sin(a)*14-camPos.x)*g;camPos.y+=(5.5-camPos.y)*g;camPos.z+=(16-camPos.z)*g;lookT.set(bp.x*.6,bp.y+1,Math.max(bp.z*.75,-60));}};
const _renderFrameW=renderFrame;renderFrame=function(){if(camRoll){cam.rotateZ(camRoll);_renderFrameW();cam.rotateZ(-camRoll);}else _renderFrameW();};
/* 원경 회전 시 태양 렌즈 플레어 보정 */
const _skyUpdateW=skyUpdate;skyUpdate=function(d,spd,camP){_skyUpdateW(d,spd,camP);if((heading||pitchH)&&sunCore.visible){sunCore.getWorldPosition(_v).project(cam);const on=_v.z<1&&Math.abs(_v.x)<1.3&&Math.abs(_v.y)<1.3;sunFlare.material.opacity=on?.85:0;ghosts.forEach(g=>g.material.opacity=0);}};
/* 정리 */
const _clearWorldW=clearWorld;clearWorld=function(){_clearWorldW();schedQ.length=0;fallers.forEach(f=>scene.remove(f.m));fallers.length=0;flyDebris.forEach(f=>scene.remove(f.o));flyDebris.length=0;TURN=null;camRoll=0;P.grp.rotation.z=0;$('turnHud').classList.remove('on');for(const k in dwT)dwT[k]=0;
 allyShips.forEach(a=>{a.on=false;a.m.visible=false;a.tr.reset();});heading=0;pitchH=0;SKY.rotation.set(0,0,0);bgG.rotation.set(0,0,0);introT=0;};
/* 버그 수정: 후방 출현 적이 생성 즉시 화면 밖 판정으로 사라지던 문제 */
W.behind=()=>{toast('후방에서 적 접근!',true);F.behind('interceptor');};

const _killEnemyW=killEnemy;killEnemy=function(e,r){const was=e.alive;_killEnemyW(e,r);if(was&&r&&sector===SECTORS.warfront&&Math.random()<.12)dropPickup(e.pos.x,e.pos.y,e.pos.z,Math.random()<.7?'C':pick(['P','F','S']));};
const _gainXPW=gainXP;gainXP=function(n){_gainXPW(n*(sector===SECTORS.canyon?1.3:1));};
/* ================= 최적화: 신규 모델 정적 메시 병합 ================= */
if(!window.__nobake){for(const k of['dart','juggernaut','ram','seraph']){const ob=ENEMY[k].build;ENEMY[k].build=function(){return bakeTree(ob(),null,'E_'+k);};}
 [OUROBOROS,CHIMERA,MIDS.glacier,MIDS.twin].forEach(def=>{const ob=def.build;def.build=function(){const r=ob.call(def);bakeTree(r.g,r.parts.map(p=>p.obj),'B_'+(def.key||def.name));return r;};});canMods.forEach(m=>bakeTree(m));bakeTree(megaRing);}
/* ================= 테스트 룸 확장 ================= */
initTestRoom();
{const s=$('tEvent');const extra=[['turn_left','급선회 · 좌현'],['turn_right','급선회 · 우현'],['turn_dive','급강하'],['turn_roll','배럴 롤'],['onslaught','전방위 총공세(편대)'],['icefall','빙벽 붕락(협곡)'],['ramstorm','충각선 돌격'],['strayfire','함대 포격전(방위선)'],['juggline','중장갑 전열']];
 s.insertAdjacentHTML('beforeend',extra.map(([v,t])=>`<option value="${v}">${t}</option>`).join(''));}
if(typeof fillSel==='function'&&$('tWeapon2'))fillSel('tWeapon2',[['','없음'],...Object.entries(WEAPONS).map(([k,w])=>[k,w.name])]);
Object.assign(window.__armada,{F,startTurn,get TURN(){return TURN;},sched,formation:k=>F[k]&&F[k]()});
