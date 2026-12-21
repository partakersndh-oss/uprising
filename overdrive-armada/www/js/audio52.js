/* v19.2 — 사운드 안정화 + SF 영화풍 시네마틱 레이어
   [끊김·지지직 해결]
   · 오디오 컨텍스트 지연 힌트: 모바일 'playback' / 데스크톱 'balanced' → 렌더 버퍼 확대, 언더런(지지직) 방지
   · 리버브 IR 2.1초 → 1.3초 (오디오 스레드 부하 ½ 이하)
   · 적응형 거버너: 프레임이 느려지면 동시 발음 수·리버브 송신·효과음 레이어를 자동으로 줄임 (겹칠 때 끊기는 현상 완화)
   · 음악 파일 재생 중에는 절차적 음악 발음을 생성하지 않음 (이중 부하 제거)
   · 발음 스틸링 페이드 12ms → 28ms (뚝 끊기는 느낌 완화)
   [시네마틱 레이어]
   · 보스 등장 BRAAM + 서브 임팩트 + 라이저, 보스 격파 다단 폭발 + 충격파 + 잔해 후폭풍
   · 중간보스 격파, 플레이어 격추(파워다운 + 음악 먹먹해짐), 스테이지 클리어 코드, 워프 라이저·베이스 드롭
   · 섹터 진입 무전 교신, 전투 중 원거리 굉음·통신 블립 앰비언스, 실드 위험 심박 경보, 선체 피격 금속음 */
'use strict';
const A52={tier:0,frame:16,lastT:performance.now(),mobile:matchMedia('(pointer:coarse)').matches,bossDying:false,amb:{t:0}};
/* ---------- 1. 컨텍스트 지연 힌트 ---------- */
{const _AC=window.AudioContext||window.webkitAudioContext;if(_AC&&!_AC.__a52){const W=function(o){return new _AC(Object.assign({latencyHint:A52.mobile?'playback':'balanced'},o||{}));};W.prototype=_AC.prototype;W.__a52=1;window.AudioContext=W;if(window.webkitAudioContext)window.webkitAudioContext=W;}}
/* ---------- 2. 리버브 단축 ---------- */
{const _ir=a17ir;a17ir=function(c,sec,b){return _ir(c,Math.min(sec,1.3),b);};}
/* ---------- 3. 스틸링 페이드 완화 ---------- */
a17steal=function(pri){const c=AU.ctx,now=c.currentTime;let vi=-1,vp=9,vt=1e9;
 for(let i=0;i<A17.list.length;i++){const v=A17.list[i];if(v.dead)continue;if(v.pri<pri&&(v.pri<vp||(v.pri===vp&&v.t0<vt))){vi=i;vp=v.pri;vt=v.t0;}}
 if(vi<0)return false;const v=A17.list[vi];v.dead=true;try{holdAt(v.g.gain,now);v.g.gain.setTargetAtTime(0,now,.028);v.s.stop(now+.2);}catch(e){}return true;};
/* ---------- 4. 적응형 거버너 ---------- */
const A52_CAP=[[40,56,48],[30,44,40],[22,34,30]];
function a52tick(){const n=performance.now(),dt=Math.min(200,n-A52.lastT);A52.lastT=n;A52.frame+=(dt-A52.frame)*.06;
 const want=A52.frame>52?2:A52.frame>33?1:0;if(want!==A52.tier){A52.tier=want;const C=A52_CAP[want];A17.VMAX=C[0];A17.VMUST=C[1];A52.musCap=C[2];
  if(AU.revB)AU.revB.forEach((g,i)=>g.gain.setTargetAtTime([.15,.3,.5,.75,1][i]*(want===2?.5:want===1?.75:1),AU.ctx.currentTime,.3));}
 requestAnimationFrame(a52tick);}
requestAnimationFrame(a52tick);
{const _ad=a17admit;a17admit=function(must,mus,pri){if(mus&&AU.mv>=(A52.musCap||48))return false;if(A52.tier>0&&!must&&(pri??A17.cur)<=0&&Math.random()<A52.tier*.3)return false;return _ad(must,mus,pri);};}
/* 음악 파일 재생 중엔 절차 음악 생략 */
{const _mt=musTick;musTick=function(){if(window.MUSIC&&MUSIC.active&&MUSIC.cur){const c=AU.ctx;if(c)AU.next=c.currentTime+.05;return;}return _mt.apply(this,arguments);};}
/* ---------- 5. 시네마틱 효과음 ---------- */
const T52=()=>AU.ctx?AU.ctx.currentTime:0;
Object.assign(SFX,{
 /* 보스 등장: BRAAM */
 braam(){if(!AU.ctx)return;const t=T52();for(const [f,d] of[[55,-12],[55,12],[82.4,-7],[110,5],[164.8,0]])vo('sawtooth',f*.94,f,2.6,.07,{at:t,atk:.18,lp:300,lp1:2200,q:1.5,det:d,rev:1,must:true});
  vo('sine',48,30,1.6,.3,{at:t+.1,atk:.02,must:true});nz(2.4,.09,120,1800,'lowpass',{at:t,atk:1.9,rev:.75,must:true});nz(.5,.14,3000,600,'bandpass',{at:t+.08,q:.7,rev:.5,must:true});a17duck(.5,1.4);},
 /* 라이저: 긴장 상승 */
 riser(d=2.2,vol=.06){if(!AU.ctx)return;const t=T52();nz(d,vol,300,6000,'bandpass',{at:t,q:1.2,atk:d*.85,rev:.6,must:true});vo('sawtooth',110,440,d,vol*.6,{at:t,atk:d*.8,lp:600,lp1:3000,sweep:1,must:true});},
 /* 베이스 드롭 */
 drop(){if(!AU.ctx)return;const t=T52();vo('sine',140,28,1.4,.4,{at:t,atk:.012,must:true});nz(.9,.14,900,80,'lowpass',{at:t,rev:.9,must:true});a17duck(.4,.8);},
 /* 보스 격파: 다단 폭발 + 충격파 + 잔해 */
 megaBoom(){if(!AU.ctx)return;const t=T52();
  nz(.09,.3,6000,2200,'highpass',{at:t,must:true});vo('sine',130,22,1.8,.55,{at:t,atk:.015,must:true});nz(1.6,.4,2400,90,'lowpass',{at:t+.02,rev:1,must:true});
  nz(.8,.22,400,8000,'bandpass',{at:t+.25,q:.9,atk:.05,rev:.8,must:true});
  for(let i=0;i<7;i++){const a=t+.5+i*rnd(.12,.3);nz(.14,.12,rnd(1500,5000),500,'bandpass',{at:a,q:3,pan:rnd(-.9,.9),rev:.6,must:true});}
  for(let i=0;i<3;i++)vo('triangle',rnd(300,700),rnd(90,160),1.2,.04,{at:t+.6+i*.3,rev:.9,pan:rnd(-.6,.6),must:true});
  nz(4.5,.18,420,40,'lowpass',{at:t+.3,atk:.1,rev:1,must:true});a17duck(.7,2.2);},
 /* 중간보스 격파 */
 bigBoom(){if(!AU.ctx)return;const t=T52();vo('sine',120,26,1.2,.4,{at:t,atk:.012,must:true});nz(1.1,.3,2000,100,'lowpass',{at:t,rev:.9,must:true});nz(.5,.14,500,7000,'bandpass',{at:t+.18,q:1,atk:.04,rev:.7,must:true});
  for(let i=0;i<4;i++)nz(.1,.09,rnd(1800,4500),600,'bandpass',{at:t+.4+i*.17,q:3,pan:rnd(-.7,.7),rev:.5,must:true});nz(2.6,.12,380,45,'lowpass',{at:t+.2,atk:.08,rev:1,must:true});a17duck(.5,1.4);},
 /* 플레이어 격추: 폭발 + 파워다운 */
 powerDown(){if(!AU.ctx)return;const t=T52();vo('sawtooth',320,40,1.9,.07,{at:t+.2,atk:.05,lp:1400,lp1:150,q:2,rev:.6,must:true});vo('sine',200,30,1.6,.1,{at:t+.25,must:true});
  for(let i=0;i<5;i++)nz(.05,.06,rnd(2000,5000),1000,'bandpass',{at:t+.3+i*rnd(.08,.25),q:4,pan:rnd(-.8,.8),must:true});nz(2.2,.1,600,60,'lowpass',{at:t,rev:1,must:true});
  if(AU.duck){const g=AU.duck.gain;holdAt(g,t);g.setTargetAtTime(.25,t,.25);g.setTargetAtTime(1,t+2.4,.8);}},
 /* 스테이지 클리어 코드 + 무전 확인음 */
 clearChord(){if(!AU.ctx)return;const t=T52();[[261.6,0],[329.6,.06],[392,.12],[523.3,.2],[659.3,.3]].forEach(([f,a])=>{vo('sawtooth',f,f,1.6,.028,{at:t+a,atk:.08,lp:2200,det:-6,rev:.8,must:true});vo('sawtooth',f*1.003,f*1.003,1.6,.028,{at:t+a,atk:.08,lp:2200,det:6,rev:.8,must:true});});
  vo('sine',65.4,65.4,1.8,.14,{at:t,atk:.05,must:true});nz(1.2,.05,1500,9000,'bandpass',{at:t+.1,q:2,atk:.3,rev:.7,must:true});SFX.radio(t+.9,2);},
 /* 무전 교신: 스퀠치 + 필터 노이즈 버스트 + 확인 삐 */
 radio(at,n=3){if(!AU.ctx)return;let a=at??T52();for(let i=0;i<n;i++){const d=rnd(.18,.42);nz(.03,.05,2400,2400,'bandpass',{at:a,q:6,must:true});nz(d,.028,rnd(1100,1700),rnd(1400,2200),'bandpass',{at:a+.03,q:2.2,atk:.02,must:true});a+=d+rnd(.08,.2);}
  vo('sine',1760,1760,.07,.025,{at:a+.05,must:true});vo('sine',2093,2093,.07,.02,{at:a+.13,must:true});},
 /* 선체 금속 피격 */
 hullHit(){if(!AU.ctx)return;const t=T52();vo('triangle',rnd(420,520),rnd(180,220),.5,.07,{at:t,rev:.5,must:true});nz(.12,.12,900,200,'lowpass',{at:t,must:true});vo('sine',80,40,.35,.16,{at:t,must:true});nz(.4,.03,3000,1200,'bandpass',{at:t+.03,q:3,rev:.6,must:true});},
 /* 실드 위험 심박 */
 heartbeat(){if(!AU.ctx)return;const t=T52();vo('sine',70,45,.16,.22,{at:t,atk:.01,must:true});vo('sine',66,42,.14,.17,{at:t+.17,atk:.01,must:true});},
 /* 원거리 굉음(앰비언스) */
 farRumble(){if(!AU.ctx)return;const t=T52();nz(rnd(2,3.5),rnd(.025,.045),rnd(90,200),40,'lowpass',{at:t,atk:.6,rev:1,pan:rnd(-.8,.8),must:true});},
 /* 통신 블립(앰비언스) */
 commBlip(){if(!AU.ctx)return;const t=T52();const f=pick([1318,1568,1760]);vo('sine',f,f,.05,.012,{at:t,rev:.4,pan:rnd(-.5,.5),must:true});vo('sine',f*1.25,f*1.25,.05,.009,{at:t+.08,rev:.4,must:true});},
});
/* 필수 효과음 중요도 */
Object.assign(SFX_PRI,{braam:3,riser:3,drop:3,megaBoom:3,bigBoom:3,powerDown:3,clearChord:3,radio:2,hullHit:3,heartbeat:2,farRumble:0,commBlip:0});
for(const k of['braam','riser','drop','megaBoom','bigBoom','powerDown','clearChord','radio','hullHit','heartbeat','farRumble','commBlip']){const f=SFX[k];const pr=SFX_PRI[k];const w=function(){const p=A17.cur;A17.cur=pr;try{return f.apply(this,arguments);}finally{A17.cur=p;}};w.__p=1;SFX[k]=w;}
/* ---------- 6. 훅 ---------- */
{const _roar=SFX.roar;SFX.roar=function(){_roar.apply(this,arguments);SFX.braam();};SFX.roar.__p=1;}
{const _warp=SFX.warp;SFX.warp=function(){_warp.apply(this,arguments);SFX.riser(1.4,.05);setTimeout(()=>SFX.drop(),1250);};SFX.warp.__p=1;}
{const _bd=bossDown;bossDown=function(){const was=boss&&boss.st==='fight';_bd.apply(this,arguments);if(was){A52.bossDying=true;SFX.riser(3.2,.07);const t=T52();for(let i=0;i<6;i++)nz(.08,.08,rnd(1500,4000),700,'bandpass',{at:t+.4+i*.5,q:3,pan:rnd(-.8,.8),rev:.5,must:true});}};}
{const _ff=SFX.fanfare;SFX.fanfare=function(){if(A52.bossDying){A52.bossDying=false;SFX.megaBoom();setTimeout(()=>_ff.apply(this,arguments),420);return;}_ff.apply(this,arguments);};SFX.fanfare.__p=1;}
{const _md=midDown;midDown=function(){const was=!!mid;_md.apply(this,arguments);if(was)SFX.bigBoom();};}
{const _pd=playerDie;playerDie=function(){const was=P.alive;_pd.apply(this,arguments);if(was)SFX.powerDown();};}
{const _sc=stageCleared;stageCleared=function(){SFX.clearChord();return _sc.apply(this,arguments);};}
{const _hurt=hurt;hurt=function(dmg){const ok=P.inv<=0&&P.alive&&state==='play';_hurt.apply(this,arguments);if(ok){SFX.hullHit();if(P.alive&&P.shield/P.maxShield<.3&&throttle('shcrit',6000)){const t=T52();for(let i=0;i<3;i++){vo('sawtooth',520,520,.14,.035,{at:t+i*.26,atk:.02,lp:1600,q:2,rev:.5,must:true});vo('sine',1040,1040,.08,.015,{at:t+i*.26,must:true});}}}};}
/* 섹터 진입 무전 */
{const _mm=musMode;musMode=function(m,i){const prev=AU.mode;_mm.apply(this,arguments);if(m!=='title'&&m!=='boss'&&m!=='mid'&&prev!==m&&state==='play'&&AU.ctx)setTimeout(()=>SFX.radio(undefined,3),900);};}
/* 전투 앰비언스: 원거리 굉음 · 통신 블립 · 실드 위험 심박 */
setInterval(()=>{if(!AU.ctx||AU.muted||AU.paused||state!=='play'||document.hidden)return;const a=A52.amb;a.t+=1;
 if(Math.random()<.11&&A52.tier<2)SFX.farRumble();if(Math.random()<.07&&!boss)SFX.commBlip();
 if(P.alive&&P.shield/P.maxShield<.3){SFX.heartbeat();}},1000);
window.__armada&&(window.__armada.A52=A52);
