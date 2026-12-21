/* 오버드라이브 아마다 — v15.1 사운드 끊김 전수 수정 · 오류 검증 · 최적화
   [사운드 끊김 사례와 해결]
   1) 연속 격파 시 폭발음이 발음 한도를 독점 → 사격·피격음까지 탈락
      · 효과음별 중요도(0~3) 부여, 한도 초과 시 '덜 중요한 오래된 소리'를 10ms 페이드로 양보시키고 재생(보이스 스틸링)
      · 50ms 신규 발음 제한은 중요도 0~1에만 적용
      · 폭발음 병합: 45ms 안에 같은 크기 이하 폭발은 하나로 합침, 잔해 레이어는 최저 중요도
   2) 전화·앱 전환·블루투스 전환 시 오디오가 '일시중단(interrupted/suspended)'되어 이후 무음 → 화면 복귀·터치·키 입력 시 자동 재개
   3) 보스 첫 등장 시 셰이더 컴파일·모델 생성으로 프레임이 수백 ms 멈춰 음악 예약이 밀림
      → 타이틀 화면 대기 중 보스·중간보스 모델과 셰이더를 미리 생성(프리웜)
   [최적화]
   · 생체 성운 산호 모듈·조선소 비계 모듈 계층 평탄화 병합, 조선소 표시등 스프라이트를 포인트 1회 그리기로
   · 포자 낭 재질 공유(생성마다 새 재질 → 누수 방지) */
'use strict';
/* ================= 1. 중요도 + 보이스 스틸링 ================= */
const SFX_PRI={shield:3,crash:3,thud:3,pickup:3,pick:3,gain:3,good:3,bad:3,tierUp:3,alarm:3,warp:3,select:3,click:3,misLock:3,heavy:3,fanfare:3,transform:3,bomb:3,
 roar:2,charge:2,lockon:2,rail:2,beam:2,nova:2,boom:2,misLaunch:2,zap:2,teleport:2,thunder:2,plasma:2,
 missile:1,eshot:1,whoosh:1,flyby:1,turn:1,farBoom:0,blaster:0,hit:0,clank:0,mineBeep:0};
A17.cur=1;A17.list=[];
for(const k of Object.keys(SFX)){const f=SFX[k];if(typeof f!=='function'||f.__p)continue;const pr=SFX_PRI[k]??1;const w=function(){const p=A17.cur;A17.cur=pr;try{return f.apply(this,arguments);}finally{A17.cur=p;}};w.__p=1;SFX[k]=w;}
/* 나중에 추가되는 SFX도 감싸기 */
{const wrapLate=()=>{for(const k of Object.keys(SFX)){const f=SFX[k];if(typeof f!=='function'||f.__p)continue;const pr=SFX_PRI[k]??1;const w=function(){const p=A17.cur;A17.cur=pr;try{return f.apply(this,arguments);}finally{A17.cur=p;}};w.__p=1;SFX[k]=w;}};setTimeout(wrapLate,0);setTimeout(wrapLate,1500);}
function a17steal(pri){const c=AU.ctx,now=c.currentTime;let vi=-1,vp=9,vt=1e9;
 for(let i=0;i<A17.list.length;i++){const v=A17.list[i];if(v.dead)continue;if(v.pri<pri&&(v.pri<vp||(v.pri===vp&&v.t0<vt))){vi=i;vp=v.pri;vt=v.t0;}}
 if(vi<0)return false;const v=A17.list[vi];v.dead=true;try{v.g.gain.cancelScheduledValues(now);v.g.gain.setTargetAtTime(.0001,now,.008);v.s.stop(now+.05);}catch(e){}return true;}
a17admit=function(must,mus,pri){const c=AU.ctx;if(!c||AU.muted||c.state!=='running')return false;if(mus)return AU.mv<64;
 const P2=pri??(must?3:A17.cur);const now=c.currentTime;if(now-A17.winT>.05){A17.winT=now;A17.winN=0;}
 const live=A17.list.length;const cap=P2>=3?A17.VMUST:A17.VMAX;
 if(live>=cap&&!a17steal(P2))return false;
 if(P2<=1){if(A17.winN>=9)return false;A17.winN++;}return true;};
/* 등록: vo/nz 재정의 (중요도·보이스 목록 관리) */
function a17reg(src,g,pri,mus){if(mus){AU.mv++;}else{const v={s:src,g,pri,t0:AU.ctx.currentTime,dead:false};A17.list.push(v);src.__v=v;}AU.voices++;
 src.onended=()=>{AU.voices--;if(mus)AU.mv--;else{const i=A17.list.indexOf(src.__v);if(i>=0)A17.list.splice(i,1);}try{g.disconnect();}catch(e){}};}
vo=function(type,f0,f1,dur,vol,o={}){const mus=!!o.bus;const pri=o.pri??(o.must?3:A17.cur);if(!a17admit(o.must,mus,pri)||vol<=.0002)return;const c=AU.ctx;const t=Math.max(c.currentTime,o.at??c.currentTime);
 const osc=c.createOscillator(),g=c.createGain();osc.type=type;osc.frequency.setValueAtTime(Math.max(18,f0),t);if(f1!==f0)osc.frequency.exponentialRampToValueAtTime(Math.max(18,f1),t+dur*(o.sweep||1));if(o.det)osc.detune.value=o.det;
 const a=Math.max(.004,o.atk||.004);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+a);g.gain.setTargetAtTime(.0001,t+Math.max(a,dur*.45),dur*.12);
 let n=osc;if(o.lp){const f=c.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(o.lp,t);if(o.lp1)f.frequency.exponentialRampToValueAtTime(Math.max(40,o.lp1),t+dur);f.Q.value=o.q||1;osc.connect(f);n=f;}
 n.connect(g);g.connect(a17out(o));const rs=a17rev(o.rev);if(rs)g.connect(rs);osc.start(t);osc.stop(t+dur*1.15+.06);a17reg(osc,g,pri,mus);};
nz=function(dur,vol,f0,f1,type='lowpass',o={}){const mus=!!o.bus;const pri=o.pri??(o.must?3:A17.cur);if(!a17admit(o.must,mus,pri)||vol<=.0002)return;const c=AU.ctx;const t=Math.max(c.currentTime,o.at??c.currentTime);
 const s=c.createBufferSource();s.buffer=AU.noise;s.loop=true;s.playbackRate.value=o.rate||1;const f=c.createBiquadFilter();f.type=type;f.Q.value=o.q||.8;f.frequency.setValueAtTime(Math.max(30,f0),t);if(f1!==f0)f.frequency.exponentialRampToValueAtTime(Math.max(30,f1),t+dur);
 const g=c.createGain(),a=Math.max(.003,o.atk||.003);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+a);g.gain.setTargetAtTime(.0001,t+Math.max(a,dur*.45),dur*.12);
 s.connect(f);f.connect(g);g.connect(a17out(o));const rs=a17rev(o.rev);if(rs)g.connect(rs);s.start(t,Math.random()*1.8);s.stop(t+dur*1.15+.06);a17reg(s,g,pri,mus);};
/* 폭발음 병합 + 레이어 경량화 */
{const B0={t:0,s:0};SFX.boom=function(size,x=0,z=0){const c=AU.ctx;if(!c)return;const now=c.currentTime;if(now-B0.t<.045&&size<=B0.s+.5)return;B0.t=now;B0.s=size;
 const k=Math.min(size,6),far=clamp(-z/220,0,1),vol=1-far*.7,p=panX(x);
 nz(.3+.24*k,Math.min(.42,.15+.07*k)*vol,(6000-far*4600)*(.45+k*.09),140,'lowpass',{pan:p,rev:Math.min(.9,.2+k*.1+far*.4),pri:2});
 vo('sine',95+k*4,24,.45+.2*k,Math.min(.5,.14+.08*k)*vol,{pan:p,pri:2});
 if(k>=1.5)nz(.03,.13*vol,9000,4000,'highpass',{pan:p,pri:1});
 const n=Math.min(4,Math.floor(k));for(let i=0;i<n;i++)nz(.05+Math.random()*.05,.05*vol,rnd(1600,6000),700,'bandpass',{q:4,pan:p+rnd(-.3,.3),at:now+rnd(.03,.25+k*.07),pri:0});
 if(k>=2.5)vo('sawtooth',rnd(60,90),28,1+k*.18,.04*vol,{lp:520,lp1:90,rev:.6,pan:p,at:now+.06,pri:1});
 if(k>=3){nz(2+k*.35,.16*vol,480,45,'lowpass',{rev:.95,atk:.06,pri:3});a17duck(Math.min(.45,.1+k*.06),.5);}};SFX.boom.__p=1;}

/* ================= 2. 오디오 중단 자동 재개 ================= */
function a17resume(){const c=AU.ctx;if(!c)return;if(c.state!=='running'&&!AU.muted){c.resume().catch(()=>{});}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(a17resume,60);});
addEventListener('focus',a17resume);addEventListener('pageshow',a17resume);
for(const ev of['pointerdown','touchend','keydown'])addEventListener(ev,a17resume,{passive:true,capture:true});
setInterval(()=>{if(state==='play'&&!document.hidden)a17resume();},2000);

/* ================= 3. 프리웜 (셰이더·보스 모델 미리 생성) ================= */
const PRE={q:null,done:false};
function prewarmStep(){if(PRE.done)return;if(state==='play'){setTimeout(prewarmStep,3000);return;}if(!PRE.q){PRE.q=[...BOSSES,...Object.values(SPECIAL_BOSSES),...Object.values(MIDS)];}
 const def=PRE.q.shift();if(!def){PRE.done=true;return;}
 try{const r=def.build();r.g.position.set(0,-900,-400);r.g.scale.setScalar(.01);scene.add(r.g);R.compile(scene,cam);scene.remove(r.g);}catch(e){console.warn('prewarm',def.key||def.name,e);}
 setTimeout(prewarmStep,state==='title'?120:400);}
setTimeout(prewarmStep,2500);

/* ================= 4. 최적화 ================= */
if(!window.__nobake){
 if(typeof bioMods!=='undefined')bioMods.forEach(m=>flatBake(m));
 if(typeof yardMods!=='undefined')yardMods.forEach(m=>{const keep=[m.userData.gt,m.userData.fr].filter(Boolean);keep.forEach(x=>m.remove(x));spritesToPoints(m,2.2);flatBake(m);keep.forEach(x=>m.add(x));});}
{const SPM=new THREE.MeshStandardMaterial({color:0x803060,emissive:0xff40a0,emissiveIntensity:1.4,roughness:.4});
 if(typeof mkSpore==='function'){mkSpore=function(m,tx,ty,bz){const g=new THREE.Group();const a=new THREE.Sprite(SPORE_M);a.scale.setScalar(1.8);g.add(a);g.add(mesh(GEO.ico,SPM,0,0,0,0,0,0,.5));g.position.copy(m);
  const sp=10+stage*.3;_v.set(tx-m.x,ty-m.y,-m.z).normalize().multiplyScalar(sp);return hvAdd({type:'spore',g,v:_v.clone(),life:9,dmg:14,r:1.1,bz,a});};}}
window.__armada.fix19={PRE,A17};
