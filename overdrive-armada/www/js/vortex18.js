/* 오버드라이브 아마다 — v15 초광속 소용돌이 회랑 (하이퍼 회랑 강화형) + 보스 '헤르메스'
   · 터널이 위·아래·좌·우로 계속 휘어지고, 휘는 방향으로 화면이 기울며(뱅크) 배경이 흘러감
   · 터널 링이 나선으로 비틀리며 회전, 초광속 입자선이 커브 바깥으로 쏠림, 끝에는 소용돌이 성운
   · 레이저 차단벽도 터널 곡선을 따라 휘어 보이고, 기체 위치에서는 정확히 판정
   · 보스: 볼텍스 레이서 헤르메스 — 앞에서 꽁무니를 보이며 질주, 터널을 따라 좌우로 누빔, 회피 기동
     패턴: 나선 레이저 날개 · 슬라럼 고리 관문 · 후방 기뢰 격자 · 후미 포 연사 · (2단계) 리미터 해제 쌍나선
   · 하이퍼 회랑 최적화: 방사형 블러 샘플 10 → 6 (모바일 GPU 부하 감소 → 사운드 끊김 완화) */
'use strict';
/* ---- 방사형 블러 경량화 ---- */
{const m=finalPass.material;m.fragmentShader=m.fragmentShader.replace('i<10;i++','i<6;i++').replace('float(i)*.012','float(i)*.02').replace('col/=10.;','col/=6.;');m.needsUpdate=true;}

/* ================= 섹터 ================= */
SECTORS.vortex={name:'초광속 소용돌이',desc:'휘어지는 초광속 터널 · 급커브 연속 · 레이저 차단벽 · 섹터 보스: 헤르메스',risk:3,reward:'점수 ×2 · 코어 +1',spd:3.4,music:'speed',fog:0x040614,bg:0x010208,neb:[0x40e0ff,0xb04aff,0xff4ab0],pl:[0x2a3a8a,0xd0e0ff],dens:.0038,bossKey:'hermes'};
LAYOUT.vortex={meteor:0,comet:0};
if(typeof SECT_K!=='undefined')SECT_K.vortex=[.9,.7];if(typeof DUST_C!=='undefined')DUST_C.vortex=[.6,.85,1];SCN_HIDE.vortex=1;
{const _mp=makePlan;makePlan=function(sc){if(sc===SECTORS.vortex)return[{t:7,ev:'gate'},{t:13,ev:'rush'},{t:24,ev:'boost'},{t:31,ev:'swarm'},{t:39,ev:'rush'},{t:49,ev:'gate'},{t:53,ev:'boost'},{t:63,ev:'boss'}];return _mp(sc);};}
{const _ge=gainXP;}
/* ---- 터널 ---- */
const VX_PLATE=hullMat(0x1c2230,TX_CAP,{m:.8,r:.4}),VX_C=glowM(0x40e0ff,1.5),VX_M=glowM(0xc050ff,1.5);
function vxRing(k){const g=new THREE.Group(),N=12,RX=16,RY=12.5,col=k%2?VX_M:VX_C;
 for(let s=0;s<N;s++){const a=s/N*TAU+PI/N,a2=(s+1)/N*TAU+PI/N;const x1=Math.cos(a)*RX,y1=Math.sin(a)*RY+1,x2=Math.cos(a2)*RX,y2=Math.sin(a2)*RY+1;const mx=(x1+x2)/2,my=(y1+y2)/2,L=Math.hypot(x2-x1,y2-y1),ang=Math.atan2(y2-y1,x2-x1);
  g.add(B(L+.2,.9,1.6,VX_PLATE,mx*1.04,my*1.04-(my-1)*.04*0,0,0,0,ang,3));g.add(B(L*.8,.14,.3,col,mx*.985,my*.985+.012,.85,0,0,ang));if(s%3===0)g.add(B(.5,1.6,.5,col,mx*1.07,my*1.07,0,0,0,ang));}
 return g;}
const vxG=new THREE.Group();scene.add(vxG);vxG.visible=false;const vxRings=[];for(let k=0;k<30;k++){const r=vxRing(k);r.position.z=20-k*13;r.userData.z=r.position.z;r.userData.tw=k*.08;vxG.add(r);vxRings.push(r);}
const vxSwirl=(()=>{const t=canvasTex(512,512,(g,w,h)=>{const cx=w/2,cy=h/2;for(let arm=0;arm<4;arm++)for(let i=0;i<500;i++){const s=i/500,a=arm*PI/2+s*7,r=s*230;g.fillStyle=`rgba(${arm%2?200:90},${arm%2?110:200},255,${(1-s)*.18})`;g.beginPath();g.arc(cx+Math.cos(a)*r,cy+Math.sin(a)*r,4+s*16,0,TAU);g.fill();}
  const gr=g.createRadialGradient(cx,cy,0,cx,cy,60);gr.addColorStop(0,'rgba(255,255,255,.9)');gr.addColorStop(1,'rgba(120,200,255,0)');g.fillStyle=gr;g.fillRect(0,0,w,h);});
 const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:t,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false,opacity:.5}));m.scale.setScalar(420);m.position.set(0,1,-460);vxG.add(m);return m;})();
if(!window.__nobake)vxRings.forEach((r,k)=>bakeTree(r,null,'VXR'+(k%2)));
/* ---- 곡률 ---- */
const VX={cx:0,cy:0,tx:0,ty:0,t:0,twist:.15,tw:0,red:0};
const vxZZ=z=>Math.max(0,-z)/200;
function vxOff(z,out){const q=vxZZ(z),q2=q*q;out.x=VX.cx*30*q2;out.y=VX.cy*18*q2;return out;}
const _vo={x:0,y:0};
function vxUpdate(d,spd,play){if(!vxG.visible)return;const live=play&&!!run;const fast=42*SECTORS.vortex.spd*(typeof boostMul==='number'?boostMul:1)*(boss&&boss.form===2?1.25:1);
 VX.t-=d;if(VX.t<=0){VX.t=rnd(2.6,4.2);const r=Math.random();if(r<.18){VX.tx=0;VX.ty=0;}else{VX.tx=rnd(.45,1)*(Math.random()<.5?-1:1);VX.ty=Math.random()<.55?rnd(.3,.9)*(Math.random()<.5?-1:1):0;}if(Math.random()<.3)VX.twist=rnd(-.5,.5);}
 const k=Math.min(1,d*.9);VX.cx+=(VX.tx-VX.cx)*k;VX.cy+=(VX.ty-VX.cy)*k;VX.tw+=VX.twist*d;
 for(const r of vxRings){r.userData.z+=fast*d;if(r.userData.z>24)r.userData.z-=390;const z=r.userData.z;vxOff(z,_vo);r.position.set(_vo.x,_vo.y,z);const q=vxZZ(z);r.rotation.set(VX.cy*q*.5*.6,-VX.cx*q*.5*.8,VX.tw+r.userData.tw);}
 vxSwirl.position.set(VX.cx*30*5.3,1+VX.cy*18*5.3,-460);vxSwirl.rotation.z-=d*(1.2+Math.abs(VX.twist));
 /* 카메라 뱅크 + 배경 흐름 */
 if(typeof camRoll!=='undefined'&&!TURN){camRoll=-VX.cx*.32+Math.sin(clock*.7)*.03;}
 if(typeof heading!=='undefined'&&!TURN){heading+=VX.cx*d*.35;pitchH+=((-VX.cy*.18)-pitchH)*Math.min(1,d*1.5);SKY.rotation.set(pitchH,heading,0);bgG.rotation.set(pitchH,heading,0);}
 const sh=-VX.cx*d*26,shy=-VX.cy*d*16;for(const s of strData){s.x+=sh;s.y+=shy;if(s.x>60)s.x-=120;else if(s.x<-60)s.x+=120;if(s.y>45)s.y-=90;else if(s.y<-45)s.y+=90;}
 if(typeof FX!=='undefined'&&live)FX.uBlur.value=Math.max(FX.uBlur.value,.25+Math.abs(VX.cx)*.25);
 /* 차단벽도 곡선을 따라 휘어 보이게 (판정 지점에서는 오프셋 0) */
 for(const o of obstacles){if(!o.g)continue;vxOff(o.g.position.z,_vo);o.g.position.x=_vo.x;o.g.position.y=_vo.y;}
 /* 2단계 붉은 터널 */
 const tr=boss&&boss.def.key==='hermes'&&boss.form===2?1:0;VX.red+=(tr-VX.red)*Math.min(1,d*2);VX_C.emissive.setRGB(.25+.75*VX.red,.88*(1-VX.red)+.12,1-VX.red*.8);VX_C.color.copy(VX_C.emissive);VX_M.emissive.setRGB(.75+.25*VX.red,.31*(1-VX.red)+.1,1-VX.red*.75);VX_M.color.copy(VX_M.emissive);}
{const _as=applySector;applySector=function(sc){_as(sc);const k=Object.keys(SECTORS).find(x=>SECTORS[x]===sc);vxG.visible=k==='vortex';if(k==='vortex'){VX.cx=VX.cy=VX.tx=VX.ty=0;VX.t=3;scenery.forEach(m=>m.visible=false);rimL.color.setHex(0x8a50ff);rimL.userData.t16=true;}};}

/* ================= 보스: 볼텍스 레이서 헤르메스 ================= */
const HERMES={key:'hermes',name:'볼텍스 레이서 헤르메스',sub:'초고속 추격형 · 나선 레이저 · 슬라럼 관문 · 후방 기뢰',hp:1200,special:'vortex',build(){
 const Mt=bossMat(0x8a92a4,0x40e0ff),Mx=bossMat(0x30343e,0xb050ff),g=new THREE.Group(),parts=[];const i=new THREE.Group();g.add(i);
 i.add(Cz(2.1,.35,15,Mt.H,0,0,0,10));i.add(Cz(1.5,.25,12,Mx.H,0,.9,-1,8));i.add(B(.28,2.4,9,Mt.H,0,2,2));i.add(B(.12,.12,13,Mt.G,0,1.15,-.5));
 for(const s of[-1,1]){i.add(B(9,.32,3.6,Mt.H,s*5.2,-.2,2.6,0,s*-.42,0,3));i.add(B(7.5,.08,.25,Mt.G,s*5,-.02,1.3,0,s*-.42,0));
  const pod=new THREE.Group();pod.position.set(s*9.3,-.2,4.6);pod.add(Cz(.55,.4,4.6,Mx.H,0,0,0,10));pod.add(B(.1,.1,3.8,Mt.G,0,.56,0));const ch=glow(0x60e0ff,1.6,0,true);ch.position.z=2.6;pod.add(ch);
  const mz=Cz(.25,.25,1.2,M.metal,0,0,2.6,8);pod.add(mz);pod.userData={ch};i.add(pod);parts.push({kind:'gun',obj:pod,r:1.5,hp:95});
  i.add(B(.25,2.6,2.2,Mt.H,s*3.4,1.2,6,0,0,s*.35));}
 const eng=[];for(const [x,y] of[[-2.3,-.4],[2.3,-.4]]){const e=new THREE.Group();e.position.set(x,y,6.6);e.add(Cz(1.2,1.4,3.2,Mx.H,0,0,0,14));e.add(Cz(1.25,1.25,.5,M.metal,0,0,1.7,14));const fl=glow(0x80e8ff,2.8,.8,true);fl.position.z=2.4;e.add(fl);const ch=glow(0xb070ff,2,0,true);ch.position.z=2;e.add(ch);e.userData={ch,fl};i.add(e);eng.push(e);parts.push({kind:'pod',obj:e,r:1.8,hp:125});}
 const r1=mesh(GEO.torT,Mt.G,0,0,5.4,0,0,0,3.4),r2=mesh(GEO.torT,Mx.G,0,0,6.2,0,0,0,2.7);i.add(r1,r2);
 const core=mesh(GEO.sph,glowM(0xd0f4ff,3.4),0,.3,5.2,0,0,0,1.2);i.add(core);const cg=glow(0x80e8ff,2.2,0,true);cg.position.z=5.6;i.add(cg);
 for(const s of[-1,1]){const n=glow(s<0?0xff3030:0x30ff60,.8);n.position.set(s*9.3,.4,2.4);i.add(n);}
 parts.push({kind:'core',obj:core,r:2.2,hp:1});g.userData={i,r1,r2,eng,cg};return{g,parts,front:7.5};}};
SPECIAL_BOSSES.hermes=HERMES;POSE.hermes={s:2.15,y:2.2,yaw:0,front:-38};ENG.hermes='HERMES VORTEX RACER';
if(!window.__nobake){const ob=HERMES.build;HERMES.build=function(){const r=ob.call(HERMES);bakeTree(r.g,r.parts.map(p=>p.obj),'B18_hermes');return r;};}
if(typeof AGILE!=='undefined')AGILE.hermes=1;
if(typeof STYLE!=='undefined')STYLE.hermes={tag:'초고속 추격형',sig:[],amb:.8};
/* ---- 패턴 ---- */
Object.assign(PAT,{
 spiralBlades(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;const nb=ph?3:2,a0=rnd(0,PI),dir=Math.random()<.5?-1:1;for(let k=0;k<nb;k++)beamLine(b.core.wp,0,1.5,a0+k*PI/nb,{rot:dir*(ph?.75:.55),tele:1.1,fire:ph?3:2.4,len:34,color:0x40e0ff});
   if(!b.sSB){b.sSB=1;toast('나선 레이저 날개 — 회전 방향을 따라 함께 돌며 피하세요!',true);}SFX.charge(1.1,0,.07);}return b.ct>(ph?4.4:3.8);},
 slalomGates(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.k=0;b.cnt=0;b.gx=rnd(-6,6);if(!b.sSG){b.sSG=1;toast('슬라럼 관문 — 고리의 빈틈으로 통과!',true);}}b.k+=d;const N=ph?6:5;
  if(b.k>=.42&&b.cnt<N){b.k=0;b.cnt++;b.gx=clamp(b.gx+rnd(-7,7),-9,9);const gy=rnd(-1.5,4.5),w=b.core.wp,n=26;for(let k=0;k<n;k++){const a=k/n*TAU;const x=Math.cos(a)*13,y=1.5+Math.sin(a)*9.5;const tx=x*.55,ty=y*.55;
   const ix=b.gx+Math.cos(a)*0,iy=gy;const dx=(x*.62)-b.gx,dy=(y*.62)-gy;if(Math.hypot(dx,dy*1.2)<3.4)continue;const T=-w.z/24;fireEB(x*.62,y*.62,w.z+2,0,0,24,'b');}
   for(let k=0;k<14;k++){const x=rnd(-12,12),y=rnd(-3,8);if(Math.hypot(x-b.gx,(y-gy)*1.2)<3.6)continue;fireEB(x,y,w.z+2,0,0,24,'e');}ring(b.gx,gy,w.z+2,3,0x60ff90,.4);SFX.eshot(0);}return b.cnt>=N&&b.k>.5;},
 mineGrid(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.k=0;b.cnt=0;}b.k+=d;if(b.k>=.5&&b.cnt<(ph?5:4)){b.k=0;b.cnt++;const w=b.core.wp,off=b.cnt%2?0:1.6;for(let x=-11+off;x<=11;x+=3.2)for(let y=-2+off*.5;y<=7;y+=3.4)if(Math.random()<.62)fireEB(x,y,w.z+1,0,0,22+stage,'v');SFX.mineBeep&&SFX.mineBeep(0);}return b.cnt>=(ph?5:4)&&b.k>.6;},
 tailGuns(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.k=0;b.cnt=0;}b.k+=d;if(b.k>=.11&&b.cnt<(ph?18:12)){b.k=0;b.cnt++;const gs=gunsOf(b);const src=gs.length?gs[b.cnt%gs.length].wp:b.core.wp;const L=leadPoint(src,34,.9);_v.set(L.x-src.x,L.y-src.y,-src.z).normalize().multiplyScalar(34);fireEB(src.x,src.y,src.z+1,_v.x,_v.y,_v.z,'e');if(b.cnt%3===0)SFX.eshot(src.x);}return b.cnt>=(ph?18:12)&&b.ct>1.6;},
});
PATLIST.hermes=['tailGuns','spiralBlades','slalomGates','mineGrid','tailGuns','spiralBlades','slalomGates'];
const PL_H2=['spiralBlades','tailGuns','slalomGates','spiralBlades','mineGrid','tailGuns','slalomGates'];
/* ---- 갱신: 터널을 따라 누비는 비행 + 2단계 ---- */
function hermesUpdate(b,d){const u=b.g.userData;u.eng.forEach((e,k)=>{if(e.userData.fl)e.userData.fl.material.opacity=.55+.25*Math.sin(clock*40+k*2);});u.cg.material.opacity=.6+.4*Math.sin(clock*12);
 if(b.st==='fight'&&Math.random()<.6){const w=b.core.wp;fire.spawn(w.x+rnd(-2.6,2.6),w.y-.3,w.z+9,rnd(-1,1),rnd(-1,1),rnd(18,30),.5,.85,1,.25,.9,0);}
 if(b.st!=='fight'||b.tf)return;
 if(b.form===1&&b.core.hp<b.core.max*.5){bossCine(b,{title:'리미터 해제',sub:'초광속 오버드라이브 · 터널이 붉게 달아오른다',dur:3,anim:k=>{},onMid:()=>{b.form=2;flash(.4);shake(1.2);startBoost&&startBoost();},
  done:()=>{PATLIST.hermes=PL_H2.slice();reShield(b);const ns=u.eng.filter(e=>!b.parts.find(p=>p.obj===e&&p.alive));if(ns.length){ns.forEach(e=>{const p=b.parts.find(q=>q.obj===e);if(p){p.alive=true;p.hp=p.max*.8;}});}}});}}
{const _ubV=updateBoss;updateBoss=function(d){const b=boss;if(!b||b.def.key!=='hermes')return _ubV(d);if(b.vw){b.g.position.x-=b.vw.x;b.g.position.y-=b.vw.y;}_ubV(d);if(boss!==b||!b.g.parent)return;
  const vw=b.vw||(b.vw={x:0,y:0});const z=b.g.position.z;vxOff(z,_vo);const tx=_vo.x*4+Math.sin(b.t*.9)*4.5,ty=_vo.y*3+Math.sin(b.t*1.3)*1.4;const f=Math.min(1,d*2);vw.x+=(tx-vw.x)*f;vw.y+=(ty-vw.y)*f;
  b.g.position.x+=vw.x;b.g.position.y+=vw.y;b.g.rotation.z=-(tx-vw.x)*.06+(b.ev?b.ev.roll:0);updParts(b);};}
{const _sbH=spawnBoss;spawnBoss=function(f){const r=_sbH(f);if(boss&&boss.def.key==='hermes'){PATLIST.hermes=['tailGuns','spiralBlades','slalomGates','mineGrid','tailGuns','spiralBlades','slalomGates'];boss.form=1;}return r;};}

/* ---- 테스트 룸 · 훅 ---- */
{const add=(id,v,t)=>{const s=$(id);if(s&&![...s.options].some(o=>o.value===v)){const o=document.createElement('option');o.value=v;o.textContent=t;s.appendChild(o);}};add('tSector','vortex',SECTORS.vortex.name);add('tBoss','hermes',HERMES.name);}
const _extUpdateV=extUpdate;extUpdate=function(d,spd,play){_extUpdateV(d,spd,play);const rd=Math.min(.1,d/Math.max(.05,timeScale));vxUpdate(rd,spd,play);
 if(boss&&boss.def.key==='hermes'){hermesUpdate(boss,d);if(boss&&boss.tf)updBossCine(boss,rd);}};
window.__armada.HERMES=HERMES;
