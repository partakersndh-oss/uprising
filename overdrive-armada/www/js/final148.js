/* v30.1
   ① 첫 화면: 예전 메뉴가 잠깐 그려졌다 바뀌던 문제 — 검은 막으로 덮고, 새 메인 화면이 다 만들어진 뒤에만 보여 줌
   ② 블루 편대 연출(테오·베가·베가 단독 격추) 중에는 전투 표시(HUD·배너·알림·보스 바)를 숨김
      · 베가의 미사일이 보호막을 깨는 순간 「보호막 붕괴」 배너·포탑 파괴 알림이 뜨고 슬로모션이 풀려
        이름을 부르기 전에 전투 화면이 다시 보이던 문제 수정
   ③ 베가 전사 이후 — 모든 통신을 애도의 통신으로 (편대 손실 경고 반복 등 일상 무전 대체) */
'use strict';
/* ---------- ① 부팅 덮개 ---------- */
(function(){const c=document.getElementById('bootCover');if(!c)return;
 const off=()=>{try{if(window.hmFill)hmFill();}catch(e){}requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(()=>{c.style.opacity='0';setTimeout(()=>c.remove(),520);},120)));};
 if(document.readyState==='complete')off();else addEventListener('load',off,{once:true});
 setTimeout(()=>{if(c.isConnected&&c.style.opacity!=='0'){c.style.opacity='0';setTimeout(()=>c.remove(),520);}},9000);})();

/* ---------- ② 연출 중 전투 표시 숨김 ---------- */
(function(){const st=document.createElement('style');st.textContent=`
body.fsq-cine #hud,body.fsq-cine #pops,body.fsq-cine #banner,body.fsq-cine #toast,body.fsq-cine #popFeed,body.fsq-cine #bombBtn,body.fsq-cine #pauseBtn,body.fsq-cine #blinkBtn,
body.fsq-cine #bossbar,body.fsq-cine #bcard,body.fsq-cine #prog,body.fsq-cine .sysbar,body.fsq-cine #sysBtns,body.fsq-cine #hudBtns,body.fsq-cine #cmP,body.fsq-cine #sysCtl,body.fsq-cine #setBtn,body.fsq-cine #threatTag{opacity:0!important;pointer-events:none!important;transition:opacity .35s}
#hud,#pops,#bossbar{transition:opacity .35s}`;document.head.appendChild(st);})();
{const _bn=banner;banner=function(){try{if(typeof FSQ!=='undefined'&&FSQ.on)return;}catch(e){}return _bn.apply(this,arguments);};}
{const _to=toast;toast=function(){try{if(typeof FSQ!=='undefined'&&FSQ.on)return;}catch(e){}return _to.apply(this,arguments);};}
try{const _fd=feed;feed=function(){try{if(FSQ.on)return;}catch(e){}return _fd.apply(this,arguments);};}catch(e){}

/* ---------- ③ 베가 전사 이후: 애도의 통신 ---------- */
const MO={t0:0,i:0,next:0,low:false,end:false,pend:false,wing:false};
const MO_Q=[
 ['sera','doubt','블루 원 채널, 아직 열어 놨어요. 닫으면 정말 끝나는 것 같아서요. …전투엔 지장 없어요. 정말로.','I\'ve left Blue One\'s channel open. Closing it feels like it would make it real. ...It won\'t affect the fight. Really.'],
 ['luna','worry','격납고 불, 하나도 안 껐어요. 누가 먼저 돌아올지 몰라서요.','I haven\'t turned off a single light in the hangar. I don\'t know who\'s coming back first.'],
 ['aria','worry','조종사님의 사격 간격이 0.2초가 되었습니다. 소령님과 같은 간격입니다. …그 짧은 시간에 배우셨습니다.','Pilot, your firing interval is now 0.2 seconds. The same as the Major\'s. ...You learned it in that short a time.'],
 ['raven','resolve','슬퍼하는 건 귀환해서 해라. 그 녀석 규칙이다. 이름도, 눈물도.','Grieve when you get home. That was her rule. Names, and tears.'],
 ['teo','sad','…의무실 화면으로 보고 있어. 편대장님이 늘 하던 말 있잖아. 숨 쉬어. 숨 쉬고, 쏴.','...I\'m watching from the medbay screen. You know what she always said. Breathe. Breathe, then shoot.'],
 ['sera','focus','적 함선 패턴, 분석 끝났어요. 소령님이 먼저 말씀하실 줄 알고 기다렸어요. …이제 제가 말할게요. 숨 들이마시면 쏴요.','Enemy pattern analysis done. I kept waiting for the Major to call it first. ...So I\'ll say it. When it inhales, it fires.'],
 ['aria','focus','전술 기록에 블루 원의 마지막 좌표가 아직 깜빡입니다. 지우라고 명령하신 분은 아무도 없습니다.','Blue One\'s last coordinates are still blinking in the tactical log. Nobody has ordered me to clear them.'],
 ['luna','worry','소령님 몫으로 챙겨 둔 탄약… 지금 보낼게요. 남기지 말고 다 써 주세요. 그게 그분 몫이에요.','The ammo I set aside for the Major... I\'m sending it now. Don\'t save any. That was her share.'],
 ['teo','sad','나 우는 거 아니야. 깁스가 아파서 그래. …그러니까 너도 울지 말고 쏴.','I\'m not crying. It\'s the cast, it hurts. ...So don\'t you cry either. Shoot.']];
function moSay(i,id,o){const L=MO_Q[i];if(!L)return;let ex=L[1];if(L[0]==='teo'&&ex==='sad'&&!(window.CREW_IMG&&CREW_IMG.teo_sad))ex='worry';fsSay('mo_'+(id||i),L[0],ex,L[2],L[3],Object.assign({pri:7,dur:5},o||{}));}
const moOn=()=>{try{return FS.on&&FS.vegaDone&&stage===1;}catch(e){return false;}};
{const _cs=cmSay;cmSay=function(id,who,text,o){try{if(moOn()&&typeof id==='string'&&!id.startsWith('fs_')){
   if(id==='wing'){if(MO.wing)return;MO.wing=true;return _cs.call(this,'fs_mo_wing','raven',['…좁힐 대형이 없군. 블루 원, 대형은 이제 너 하나다. 그러니 살아남아라. 그게 대형을 지키는 거다.','...No formation left to tighten. Blue One, you are the formation now. So survive. That is how you hold it.'],{pri:8,dur:5,ex:'resolve',cat:'story',cd:999});}
   const isCrit=o&&(o.crit||o.cat==='mission'||o.cat==='boss');if(!isCrit)return;/* 일상 무전은 애도의 흐름으로 대체 */
   let t=Array.isArray(text)?text.slice():[text,text];const m=/「([^」]+)」/.exec(t[0]||'');
   if(m&&who==='aria'&&/시그니처/.test(t[0])){t=['「'+m[1]+'」입니다. …조종사님, 이번에는 막아 줄 분이 없습니다. 직접 피하셔야 합니다. 제가 끝까지 보겠습니다.',(t[1]||'').replace(/!.*$/,'.')+' ...Pilot, there is no one to shield you this time. You must dodge it yourself. I will watch until the end.'];}
   else t=t.map(s=>String(s||'').replace(/!/g,'.'));
   return _cs.call(this,id,who,t,o);}}catch(e){}return _cs.apply(this,arguments);};}
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex.apply(this,arguments);try{
  const on=typeof FSQ!=='undefined'&&FSQ.on;document.body.classList.toggle('fsq-cine',!!on);
  /* 베가 장면: 미사일로 보호막이 깨져도 슬로모션 유지 */
  if(on&&FS.cam==='watch'&&tsTarget>.45)tsTarget=.45;
  if(moOn()&&!on&&state==='play'){const now=performance.now()/1000;if(!MO.t0){MO.t0=now;MO.next=now+12;}
   if(boss&&boss.core&&!MO.low&&now>MO.t0+9&&boss.core.hp<boss.core.max*.3){MO.low=true;fsSay('mo_low','raven','command','블루 원, 마지막이다. 그 녀석이 열어 놓은 문이다. 닫히기 전에 들어가라.','Blue One, this is the last of it. She opened that door. Go through before it closes.',{pri:8,dur:4.6});MO.next=Math.max(MO.next,now+7);}
   else if(boss&&now>=MO.next&&MO.i<MO_Q.length){moSay(MO.i);MO.i++;MO.next=now+11;}}
  if(!FS.on){MO.t0=0;MO.i=0;MO.low=false;MO.end=false;MO.pend=false;MO.wing=false;}
 }catch(e){}};}
/* 격침 → 두 줄의 무전 → 에필로그 */
{const _sc=stageCleared;stageCleared=function(){try{if(moOn()&&!FS.epi&&!MO.end){if(MO.pend)return;MO.pend=true;const a=arguments,self=this;
   fsSay('mo_end1','sera','focus','…헬리오스급, 격침 확인. 블루 편대, 임무 완수. …완수예요, 소령님.','...Helios-class sinking confirmed. Blue Flight, mission complete. ...Complete, Major.',{pri:9,dur:3.6});
   setTimeout(()=>fsSay('mo_end2','raven','base','귀환해라, 블루 원. 이름을 불러 줄 사람들이 기다린다.','Come home, Blue One. There are people waiting to call your name.',{pri:9,dur:3.6}),3200);
   setTimeout(()=>{MO.end=true;MO.pend=false;try{_sc.apply(self,a);}catch(e){}},6400);return;}}catch(e){}return _sc.apply(this,arguments);};}
window.__armada&&(window.__armada.mo=MO);
