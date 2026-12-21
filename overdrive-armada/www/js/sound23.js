/* 오버드라이브 아마다 — v17.3 사운드 정리: 튐(클릭·팝) 제거 + SF 영화풍 음색 통일
   [튀는 소리 원인과 해결]
   1) 보이스 스틸링 · 덕킹에서 cancelScheduledValues 사용 → 진행 중이던 엔벨로프가 이전 값으로 순간 복귀하며 '틱'
      → cancelAndHoldAtTime 으로 현재 값을 붙잡은 뒤 부드럽게 감쇠
   2) 음악 킥마다 패드 볼륨을 즉시 0.4로 떨어뜨리는 사이드체인(setValueAtTime) → 매 박자 '톡' 소리
      → 6ms 지수 감쇠 + 부드러운 복귀로 교체
   3) 저음 사인(폭발 서브·킥)의 4ms 어택 → 저역 클릭
      → 주파수에 따라 어택 자동 확장 (저음 12ms · 중음 7ms · 고음 5ms)
   4) 꼬리가 다 줄기 전에 발음을 정지 → 끝에서 '딱'
      → 정지 시점을 감쇠 시정수의 7배 이후로
   5) 마스터 과구동 → 겹칠 때 클리퍼가 찌그러짐
      → 효과음 버스·프리 게인 하향, 클리퍼 완화, 리미터 어택·릴리즈 완만화
   [SF 음색 통일]
   · 8비트 느낌의 사각파 삐삐음 제거: 효과음 사각파 → 고음은 순수 핑(사인), 저음은 필터 걸린 톱니파
   · 효과음 전체 고역 상한 6kHz (귀를 찌르는 고음 억제), 음악 아르페지오는 부드러운 플럭으로
   · 재설계: 플레이어 사격 · 명중 · 장갑 튕김 · 게이트 통과/실패 · 경보 클랙슨 · 락온 소나 · 미사일 락 · 기뢰 · 실드 · UI */
'use strict';
const S23={};
/* ---------- 1. 스틸링 · 덕킹: 현재 값 유지 후 감쇠 ---------- */
function holdAt(p,t){try{if(p.cancelAndHoldAtTime)p.cancelAndHoldAtTime(t);else{const v=p.value;p.cancelScheduledValues(t);p.setValueAtTime(v,t);}}catch(e){}}
a17steal=function(pri){const c=AU.ctx,now=c.currentTime;let vi=-1,vp=9,vt=1e9;
 for(let i=0;i<A17.list.length;i++){const v=A17.list[i];if(v.dead)continue;if(v.pri<pri&&(v.pri<vp||(v.pri===vp&&v.t0<vt))){vi=i;vp=v.pri;vt=v.t0;}}
 if(vi<0)return false;const v=A17.list[vi];v.dead=true;try{holdAt(v.g.gain,now);v.g.gain.setTargetAtTime(0,now,.012);v.s.stop(now+.09);}catch(e){}return true;};
a17duck=function(amt,dur){if(!AU.duck)return;const t=AU.ctx.currentTime,g=AU.duck.gain;holdAt(g,t);g.setTargetAtTime(1-amt,t,.03);g.setTargetAtTime(1,t+.09,dur);};
/* ---------- 2. 발음 엔진: 주파수 적응 어택 · 안전한 꼬리 · 음색 정리 ---------- */
vo=function(type,f0,f1,dur,vol,o={}){const mus=!!o.bus;const pri=o.pri??(o.must?3:A17.cur);if(!a17admit(o.must,mus,pri)||vol<=.0002)return;const c=AU.ctx;const t=Math.max(c.currentTime,o.at??c.currentTime);
 let lp=o.lp,lp1=o.lp1;
 if(type==='square'){if(mus){type='sawtooth';lp=Math.min(lp||2600,2600);vol*=.8;}else if(f0>=900){type='sine';vol*=1.15;lp=0;}else{type='sawtooth';lp=Math.min(lp||1800,1800);vol*=.85;}}
 if(!mus){if(type==='sawtooth'&&!lp)lp=4200;if(lp)lp=Math.min(lp,6000);if(type!=='sine'&&type!=='triangle'&&!lp)lp=6000;if(f0>3400&&type!=='sawtooth'){const s=3400/f0;f0*=s;f1*=s;}}
 const osc=c.createOscillator(),g=c.createGain();osc.type=type;osc.frequency.setValueAtTime(Math.max(18,f0),t);if(f1!==f0)osc.frequency.exponentialRampToValueAtTime(Math.max(18,f1),t+dur*(o.sweep||1));if(o.det)osc.detune.value=o.det;
 const amin=f0<130?.012:f0<420?.007:.005;const a=Math.max(amin,o.atk||0),hold=t+Math.max(a,dur*.45),tau=Math.max(.012,dur*.12);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+a);g.gain.setTargetAtTime(0,hold,tau);
 let n=osc;if(lp){const f=c.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(lp,t);if(lp1)f.frequency.exponentialRampToValueAtTime(Math.max(40,mus?lp1:Math.min(lp1,6000)),t+dur);f.Q.value=Math.min(o.q||.9,mus?8:5);osc.connect(f);n=f;}
 n.connect(g);g.connect(a17out(o));const rs=a17rev(o.rev);if(rs)g.connect(rs);osc.start(t);osc.stop(hold+tau*7+.02);a17reg(osc,g,pri,mus);};
nz=function(dur,vol,f0,f1,type='lowpass',o={}){const mus=!!o.bus;const pri=o.pri??(o.must?3:A17.cur);if(!a17admit(o.must,mus,pri)||vol<=.0002)return;const c=AU.ctx;const t=Math.max(c.currentTime,o.at??c.currentTime);
 if(!mus&&type==='highpass'){f0=Math.min(f0,7000);f1=Math.min(f1,7000);vol*=.8;}
 const s=c.createBufferSource();s.buffer=AU.noise;s.loop=true;s.playbackRate.value=o.rate||1;const f=c.createBiquadFilter();f.type=type;f.Q.value=Math.min(o.q||.8,6);f.frequency.setValueAtTime(Math.max(30,f0),t);if(f1!==f0)f.frequency.exponentialRampToValueAtTime(Math.max(30,f1),t+dur);
 const g=c.createGain(),a=Math.max(.004,o.atk||0),hold=t+Math.max(a,dur*.45),tau=Math.max(.01,dur*.12);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+a);g.gain.setTargetAtTime(0,hold,tau);
 s.connect(f);f.connect(g);g.connect(a17out(o));const rs=a17rev(o.rev);if(rs)g.connect(rs);s.start(t,Math.random()*1.8);s.stop(hold+tau*7+.02);a17reg(s,g,pri,mus);};
/* ---------- 오디오 스레드 부하 경감 (부하 초과 시 '지직' 언더런 방지) ---------- */
A17.VMAX=30;A17.VMUST=42;if(typeof PERF!=='undefined'){PERF.high.vmax=30;PERF.mid.vmax=27;PERF.low.vmax=22;A17.VMAX=(PERF[OPT.perf]||PERF.high).vmax;}
{const _ad=a17admit;a17admit=function(must,mus,pri){if(mus&&AU.mv>=48)return false;return _ad(must,mus,pri);};}
{const _ir=a17ir;a17ir=function(c,sec,b){return _ir(c,Math.min(sec,2.1),b);};}
/* ---------- 3. 마스터 · 패드 사이드체인 ---------- */
function s23graph(){const c=AU.ctx;if(!c||S23.done||!AU.g17)return;S23.done=true;
 if(AU.sfx)AU.sfx.gain.value=.66;
 if(AU.glue){AU.glue.threshold.value=-18;AU.glue.ratio.value=2.5;AU.glue.attack.value=.02;AU.glue.release.value=.32;}
 if(AU.lim){AU.lim.threshold.value=-2;AU.lim.knee.value=3;AU.lim.attack.value=.003;AU.lim.release.value=.22;}
 /* 소프트 클리퍼 완화: 리미터 앞 웨이브셰이퍼 곡선 교체 */
 if(AU.pad){const p=AU.pad.gain;p.setValueAtTime=function(v,tt){holdAt(p,tt);AudioParam.prototype.setTargetAtTime.call(p,v,tt,.006);S23.pt=tt;return p;};
  p.linearRampToValueAtTime=function(v,tt){AudioParam.prototype.setTargetAtTime.call(p,v,(S23.pt??tt-.2)+.03,Math.max(.02,(tt-(S23.pt??tt-.2))/3));return p;};}}
/* 클리퍼 곡선: 생성 시점 가로채기 (a17graph 전에 설치) */
{const _cws=AudioContext.prototype.createWaveShaper;AudioContext.prototype.createWaveShaper=function(){const w=_cws.call(this);let set=false;Object.defineProperty(w,'oversample',{configurable:true,get(){return 'none';},set(v){}});
  Object.defineProperty(w,'curve',{configurable:true,get(){return this.__c||null;},set(cv){if(!set&&cv&&cv.length===2048){set=true;const N=2048,n=new Float32Array(N),k=1.1;for(let i=0;i<N;i++){const x=i/(N-1)*2-1;n[i]=Math.tanh(x*k)/Math.tanh(k);}cv=n;}
   this.__c=cv;Object.getOwnPropertyDescriptor(WaveShaperNode.prototype,'curve').set.call(this,cv);}});return w;};}
/* ---------- 4. SF 효과음 재설계 ---------- */
const now23=()=>AU.ctx.currentTime;
Object.assign(SFX,{
 blaster(x){if(!throttle('bl',72))return;const p=panX(x),v=pv();vo('sine',1350*v,360,.085,.022,{pan:p});vo('sawtooth',820*v,190,.09,.009,{pan:p,lp:2600,lp1:700});nz(.03,.009,5200,2600,'bandpass',{q:1.4,pan:p});},
 hit(){if(!throttle('ht',45))return;nz(.05,.012,2600,900,'bandpass',{q:1.3});vo('sine',760,300,.06,.011);},
 clank(x){if(!throttle('clk',70))return;const p=panX(x);nz(.07,.018,3400,2200,'bandpass',{q:5,pan:p,rev:.15});vo('triangle',rnd(1500,1900),rnd(1100,1300),.09,.014,{pan:p,rev:.2});},
 good(){if(!AU.ctx)return;const t=now23();vo('sine',523,1046,.32,.05,{rev:.5,sweep:.6});vo('sine',784,1568,.3,.025,{at:t+.04,rev:.5,sweep:.6});vo('sawtooth',262,523,.4,.012,{lp:1400,lp1:3200,rev:.4});nz(.45,.035,1800,8000,'bandpass',{q:2.5,rev:.5,atk:.08});},
 bad(){vo('sawtooth',240,70,.55,.07,{lp:1100,lp1:300,det:-18});vo('sawtooth',244,68,.55,.06,{lp:1100,lp1:300,det:18});vo('sine',120,45,.5,.08);nz(.4,.05,1800,300,'bandpass',{q:1.5});},
 alarm(){if(!AU.ctx)return;const t=now23();for(let i=0;i<6;i++){const a=t+i*.42;vo('sawtooth',440,440,.24,.045,{at:a,atk:.03,lp:1300,q:2,rev:.5,must:true});vo('sawtooth',330,330,.22,.04,{at:a+.21,atk:.03,lp:1100,q:2,rev:.5,must:true});vo('sine',110,110,.4,.035,{at:a,atk:.04,must:true});}},
 lockon(dur=1){if(!AU.ctx)return;const t=now23();let at=0,step=.22;while(at<dur){vo('sine',1480,1480,.12,.028,{at:t+at,rev:.35});vo('sine',2960,2960,.05,.006,{at:t+at});at+=step;step=Math.max(.07,step*.8);}},
 misLock(){if(!AU.ctx)return;const t=now23();for(let k=0;k<3;k++)vo('sine',1180+k*60,1180+k*60,.1,.03,{at:t+k*.09,rev:.3});},
 mineBeep(x){if(!throttle('mb',160))return;vo('sine',1050,1050,.07,.016,{pan:panX(x),rev:.2});},
 shield(){vo('sawtooth',340,55,.42,.09,{lp:2000,lp1:220,q:3});vo('sine',1100,300,.16,.028);nz(.32,.12,3200,380,'bandpass',{q:2,rev:.35});vo('sine',90,40,.32,.11);a17duck(.22,.28);},
 click(){vo('sine',1100,1400,.06,.04,{rev:.15});nz(.02,.012,5000,5000,'bandpass',{q:2});},
 select(){vo('sine',660,990,.16,.05,{rev:.35});vo('sine',1320,1980,.1,.018,{rev:.3});},
});
{const _pick=SFX.pick;SFX.pick=function(c){if(!AU.ctx)return;const t=now23(),f=c==='P'?880:c==='F'?784:c==='S'?988:c==='B'?622:1175;vo('sine',f,f*1.5,.24,.06,{at:t,rev:.45,sweep:.5,must:true});vo('sine',f*2,f*3,.16,.016,{at:t+.03,rev:.4,must:true});nz(.25,.02,2500,7000,'bandpass',{q:2.5,rev:.4,at:t});};}
/* 기존 래퍼(중요도) 재적용 */
for(const k of Object.keys(SFX)){const f=SFX[k];if(typeof f!=='function'||f.__p)continue;const pr=SFX_PRI[k]??1;const w=function(){const p=A17.cur;A17.cur=pr;try{return f.apply(this,arguments);}finally{A17.cur=p;}};w.__p=1;SFX[k]=w;}
/* 그래프 준비 후 마스터 조정 */
{const iv=setInterval(()=>{if(AU.ctx&&AU.g17){s23graph();if(S23.done)clearInterval(iv);}},300);}
window.__armada.S23=S23;
