/* v30.5 — 두 번째 윙맨 「블루 포 · 마야 준위」 + 윙맨 선택
   · 스테이지 3 이상 시작 때 [테오 · 스피드형] [마야 · 파워형] [단독 출격] 중 선택(10초 뒤 지난 선택)
   · 테오(스피드형): 빠른 연사 · 회피 기동(피격을 배럴롤로 피함) · 엄호 사격 — 금색 팔콘
   · 마야(파워형): 중포(범위 피해) · 일제 포격(유도탄) · 두꺼운 장갑 · 연료 제한 — 진홍·분홍 타이탄
   · 격납고 > 강화 > 「블루 포 · 마야」 별도 강화 / 테오 강화도 스피드형 항목으로 재정리
   · 마야 이야기: ① 착륙 실패(첫 만남) ② 거리감(왼쪽 눈) ③ 깨우지 말 것(원래 명단) ④ 무거운 기체(버텨 낸 가로막기) */
'use strict';
/* ---------- 기체 색 구분: 베가=하늘·흰, 테오=진한 금빛, 마야=진홍·분홍 ---------- */
try{if(typeof FSM!=='undefined')delete FSM.t;}catch(e){}
const WCOL={vega:0x8fe3ff,teo:0xffc21a,maya:0xff4f9a};
try{if(typeof FSM!=='undefined')delete FSM.v;}catch(e){}
{const _fm=fsMats;fsMats=function(k,h,e,t){
  if(k==='t'&&!FSM.t)return _fm.call(this,'t',0xffb300,0xff8a00,0xffc21a);   /* 테오: 진한 노랑 */
  if(k==='v'&&!FSM.v)return _fm.call(this,'v',0xeaf6ff,0x1f9cff,0x8fe3ff);   /* 베가: 흰 동체 + 하늘색 */
  if(k==='m'&&!FSM.m)return _fm.call(this,'m',0xff2f78,0xff1f8a,0xff6fb8);   /* 마야: 진홍·분홍 */
  return _fm.apply(this,arguments);};}
/* 꼬리 쪽 색 광원 + 엔진 잔광: 뒤에서 봐도 누구인지 한눈에 */
{const _md=fsModel;fsModel=function(frame,M,col){const g=_md.apply(this,arguments);try{if(col!=null){
  const cc=new THREE.Color(col);g.traverse(o=>{const mt=o.material;if(!mt||Array.isArray(mt)||mt===M.H||mt===M.D)return;if(o.isSprite||mt.blending===THREE.AdditiveBlending||(mt.isMeshBasicMaterial&&mt.transparent)){o.material=mt.clone();o.material.color.copy(cc);}});
  const a=glow(col,2.4,.85,true);a.position.set(0,.05,1.25);g.add(a);const b=glow(col,1.1,1,true);b.position.set(0,.05,1.9);g.add(b);
  const st=new THREE.Mesh(new THREE.PlaneGeometry(.16,2.6),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));st.rotation.x=-Math.PI/2;st.position.set(0,.02,2.9);g.add(st);
  g.userData.wTail=[a,b,st];}}catch(e){}return g;};}
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex.apply(this,arguments);try{const t=clock;for(const m of[TEO.m,MY.m,...(typeof FS!=='undefined'&&FS.mates?FS.mates:[])]){const w=m&&m.g&&m.g.userData.wTail;if(!w)continue;const k=.8+.25*Math.sin(t*14+(m.id||'').length);w[0].scale.setScalar(2.4*k);w[2].scale.y=.8+.4*Math.sin(t*9);}}catch(e){}};}

/* ---------- 저장 ---------- */
function wgSv(){if(!save.wing)save.wing={pick:(save.teo&&save.teo.on===0)?'solo':'teo'};return save.wing;}
function mySv(){if(!save.maya)save.maya={met:0,lv:{dur:0,pow:0,arm:0,sal:0},k:0,rank:0,sorties:0,ev:{}};const s=save.maya;s.lv=Object.assign({dur:0,pow:0,arm:0,sal:0},s.lv||{});s.ev=s.ev||{};return s;}

/* ---------- 테오: 스피드형으로 재정리 ---------- */
try{const U=TEO_UPG;U[1].n=['연사 속도','Fire Rate'];U[1].d=l=>(cmKo()?'연사 +':'Rate +')+(l*12)+'% · '+(cmKo()?'피해 +':'Damage +')+(l*8)+'%';
 U[2].n=['회피 기동','Evasion'];U[2].d=l=>(cmKo()?'피격 회피 확률 ':'Dodge chance ')+Math.round(Math.min(.85,.3+l*.11)*100)+'%';}catch(e){}
teoFire=function(m,d,s){m.fire-=d;if(m.fire>0||state!=='play')return;m.fire=.42*(1-.12*s.lv.atk*.8);m.alt=-(m.alt||1);const p=m.g.position;let best=null,bd=1e9;
 for(const e of enemies){if(!e.alive||e.pos.z<-150||e.pos.z>-8)continue;const dd=(e.pos.x-p.x)**2+(e.pos.y-p.y)**2;if(dd<bd){bd=dd;best=e;}}
 const tgt=best?best.pos:(mid&&mid.st==='fight'&&mid.core)?mid.core.wp:(boss&&boss.st==='fight'&&boss.core)?boss.core.wp:null;if(!tgt)return;
 const a=V3(p.x+m.alt*.3,p.y,p.z-1.2),mul=1+.08*s.lv.atk;fsBeam(a,tgt,WCOL.teo,.06,.08);flare(a.x,a.y,a.z,2,WCOL.teo,.14);try{SFX.eshot&&SFX.eshot(p.x);}catch(e){}
 if(best){best.hp-=Math.max(best.max*.075*mul,.9*mul);sparks.spawn(tgt.x,tgt.y,tgt.z,0,2,0,1.6,1.3,.2,.25,.3,1);if(best.hp<=0){m.kills++;killEnemy(best,true);teoOnKill();}}
 else{const T=(mid&&mid.st==='fight')?mid.core:boss.core;try{damageTarget(T,1*mul,tgt.x,tgt.y,tgt.z,true);}catch(e){}}};
teoDefend=function(m,d,s){const p=m.g.position;m.aim-=d;
 if(m.aim<=0){m.aim=rnd(3,5);const sh=enemies.filter(e=>e.alive&&e.pos.z<-25&&e.pos.z>-110);if(sh.length){const e=sh[Math.floor(Math.random()*sh.length)];
   for(let i=0;i<2;i++)setTimeout(()=>{try{if(!TEO.m||TEO.m.st!=='fly'||!e.alive)return;const q=e.pos,L=Math.hypot(p.x-q.x,p.y-q.y,p.z-q.z),sp=22;const b=fireEB(q.x,q.y,q.z,(p.x-q.x)/L*sp,(p.y-q.y)/L*sp,(p.z-q.z)/L*sp,'e');if(b)b.teo=1;}catch(x){}},i*150);}}
 for(const b of ebs){if(!b.on)continue;const q=b.s.position;
  /* 스피드형: 맞기 직전 확률로 배럴롤 회피 */
  if(!m.rollT&&Math.abs(q.z-p.z)<4&&q.z<p.z&&b.v.z>0&&(q.x-p.x)**2+(q.y-p.y)**2<2.2&&!b.__td){b.__td=1;if(Math.random()<Math.min(.85,.3+s.lv.def*.11)){m.rollT=.42;m.rollS=(q.x>p.x?-1:1);
    try{const gh=glow(WCOL.teo,1.3,.6,true);gh.position.copy(p);scene.add(gh);setTimeout(()=>scene.remove(gh),260);}catch(e){}if(!TEO.said.dodge){TEO.said.dodge=1;tL('teo','joy','봤어? 피했어! 이게 스피드형이다!','See that? Dodged it! That\'s what speed is for!',{id:'dodge',pri:6,dur:3});}}}
  if(Math.abs(q.z-p.z)<1.6&&(q.x-p.x)**2+(q.y-p.y)**2<1.4){if(m.rollT){b.on=false;b.s.visible=false;continue;}b.on=false;b.s.visible=false;TEO.hp-=19;
   ring(p.x,p.y,p.z,1.3,WCOL.teo,.3);sparks.spawn(q.x,q.y,q.z,0,1,2,1.6,1.2,.6,.4,.5,1);
   if(TEO.hp<55&&!TEO.said.h1){TEO.said.h1=1;tL('teo','alert','맞았어! …괜찮아. 아직 날 수 있어.','Took one! ...I\'m okay. Still flying.',{id:'h1',pri:6,dur:3});}
   if(TEO.hp<=0){teoLeave('hurt');return;}}
  else if(b.teo&&q.z>p.z+2.5){b.on=false;b.s.visible=false;}}};
/* 배럴롤 표현(teoTick 뒤에 덧입힘) */
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex.apply(this,arguments);try{const m=TEO.m;if(play&&m&&m.rollT>0){m.rollT=Math.max(0,m.rollT-d);const k=1-m.rollT/.42;m.g.rotation.z+=m.rollS*k*Math.PI*2;m.g.position.x+=m.rollS*Math.sin(k*Math.PI)*d*14;}}catch(e){}};}

/* ---------- 마야 ---------- */
const MY={m:null,t:0,dur:20,hp:180,said:{},ev:null,lastLine:0,flewStage:0,home:0,salT:0};
const MY_DUR=[20,24,29,34,40,47],MY_RANK=[0,6,18,40,75,120],MY_SAL=[18,15,12,9];
const MY_RANKN=[['착륙 사고뭉치','Landing Hazard'],['조준 보정 중','Calibrating'],['포격 지원','Fire Support'],['중포 에이스','Heavy Gun Ace'],['블루 편대의 방패','Blue Flight\'s Shield'],['아무도 안 잃는 사람','The One Who Loses No One']];
const MY_UPG=[
 {k:'dur',n:['연료 탱크','Fuel Tank'],max:5,c:l=>[1500,3200,5600,8800,13000][l],d:l=>(cmKo()?'편대 비행 ':'Formation flight ')+MY_DUR[l]+(cmKo()?'초':'s')},
 {k:'pow',n:['중포 화력','Heavy Gun'],max:5,c:l=>[1400,3000,5200,8200,12000][l],d:l=>(cmKo()?'포탄 피해 +':'Shell damage +')+(l*25)+'% · '+(cmKo()?'폭발 반경 +':'Blast radius +')+(l*12)+'%'},
 {k:'arm',n:['복합 장갑','Composite Armor'],max:5,c:l=>[1200,2600,4600,7400,11000][l],d:l=>(cmKo()?'받는 피해 -':'Damage taken -')+(l*14)+'%'},
 {k:'sal',n:['일제 포격','Barrage'],max:3,c:l=>[4000,9000,15000][l],d:l=>(cmKo()?`유도 포탄 ${6+l*2}발 · ${MY_SAL[l]}초마다`:`${6+l*2} homing shells every ${MY_SAL[l]}s`)}];
const mL=(w,ex,ko,en,o)=>fsSay('maya_'+(o&&o.id||Math.random().toString(36).slice(2,7)),w,ex,ko,en,Object.assign({pri:6,dur:4.2,cd:1},o||{}));
/* 마야를 승무원 목록에 등록(얼굴 그림이 없으면 루나 얼굴을 분홍으로 대신하지 않고, 이니셜 배지 사용) */
try{if(typeof CREW!=='undefined'&&!CREW.maya){CREW.maya={name:'MAYA',role:['블루 포 · 준위','BLUE FOUR · WARRANT OFFICER'],col:'#FF6FB8',quote:['피하지 못하면, 버티면 돼요!','If you can\'t dodge, just hold!'],
  per:['덜렁대고 목소리가 크고 잘 웃는다. 착륙할 때마다 유도선을 벗어나서, 루나가 기체 이름을 「팬케이크」라고 지어 줬다. 함대에서 제일 큰 대포를 단다.','Clumsy, loud, laughs easily. She misses the landing line every time, so Luna named her ship "Pancake." She carries the biggest guns in the fleet.'],
  bg:['보급 항로에서 차출된 중형 화력기 조종사. 원래 첫 출격 명단의 블루 스리 자리에 그녀의 이름이 있었다.','A heavy-gunship pilot pulled from the supply lane. Her name was originally in the Blue Three slot of the first sortie roster.'],ex:['base','joy','smile','worry','alert','focus','sad','resolve'],guest:1};}
 if(typeof CM_LOOK!=='undefined'&&!CM_LOOK.maya)CM_LOOK.maya={skin:'#ffe2d4',sh:'#f2b8a4',hair:'#ff4f9a',hl:'#ffa0cc',eye:'#d0306a',eye2:'#ffc0dc',ew:10.4,eh:12.4,jaw:0};}catch(e){}

function myIntro(){return[
 {t:'card',bg:FS_BG('fs1_launch')||'hangar',k:['NEW WING','NEW WING'],h:['블루 포, 착륙… 실패','Blue Four, Landing... Failed'],s:['보급 항로에서 전입 · 중형 화력기 「타이탄」','Transferred from the supply lane · Heavy gunship "Titan"'],d:3000},
 fN('격납고 7번 칸에 중형기 한 대가 비스듬히 내려앉았다. 착륙 유도선을 두 칸이나 벗어나서.','A heavy gunship came down crooked in hangar bay seven. Two bays off the landing line.'),
 fS('luna','worry','마야 준위님… 유도선은 저쪽인데요.','Warrant Officer Maya... the landing line\'s over there.'),
 fS('maya','joy','알아요, 알아! 유도선이 움직였어요. 아까는 분명 여기 있었다니까요?','I know, I know! The line moved. It was right here a second ago, I swear!'),
 fS('raven','base','블루 포, 마야. 보급 항로에서 차출됐다. 화력은 함대 최상급, 착륙은 함대 최하급.','Blue Four, Maya. Pulled from the supply lane. Best firepower in the fleet. Worst landings in the fleet.'),
 fS('maya','smile','칭찬이죠? 칭찬으로 들을게요! 블루 스리, 잘 부탁해요. 부수는 건 내가 다 할게요. 대신 피하는 건 좀 알려 줘요.','That was a compliment, right? I\'m taking it as one! Blue Three, nice to meet you. I\'ll do all the smashing. You teach me the dodging.'),
 fS('luna','smile','기체 이름도 지어 드렸어요. 「팬케이크」. 착륙할 때마다 납작해지거든요.','I named her ship, too. "Pancake." It gets flatter every landing.'),
 fS('maya','focus','…베가 소령님 얘기, 들었어요. 나, 원래 그 출격 명단에 있었거든요.','...I heard about Major Vega. I was supposed to be on that sortie, you know.'),
 fN('그 말을 하고 마야는 바로 웃었다. 너무 빨리 웃어서, 아무도 더 묻지 못했다.','She laughed right after she said it. Laughed so fast that nobody could ask anything more.')];}

function mySpawn(){myKill(true);const s=mySv();const g=fsModel('titan',fsMats('m',0xc8284f,0xff2f8f,0xff6fb8),0xff6fb8);g.scale.multiplyScalar(.92);
 const m={id:'maya',g,dx:-4.6,dy:-.4,col:'#FF6FB8',cs:['블루 포','BLUE FOUR'],nm:['마야 준위','WO. MAYA'],fire:1.2,st:'fly',kills:0,aim:3,bump:rnd(7,12)};g.position.set(P.x+m.dx,P.y+m.dy,12);scene.add(g);m.el=fsTagEl(m.col);
 MY.m=m;MY.t=0;MY.dur=MY_DUR[s.lv.dur];MY.hp=180;MY.said={};MY.flewStage=stage;MY.salT=MY_SAL[s.lv.sal]*.6;s.sorties=(s.sorties||0)+1;try{persist();}catch(e){}
 const r=s.rank;const J=r>=3?['블루 포 합류. 중포 장전 완료. 블루 스리, 왼쪽 맡겨요. 오른쪽은 다 부술게요.','Blue Four joining. Heavy guns loaded. Blue Three, I\'m trusting you with my left. Everything on the right goes boom.']:r>=1?['블루 포 합류! 오늘은 유도선 안 벗어났어요. 한 칸밖에.','Blue Four joining! Didn\'t miss the landing line today. Only by one bay.']:['블루 포, 합류합니다! …어, 블루 스리 어디 있어요? 아, 거기! 안녕!','Blue Four, joining! ...Uh, where\'s Blue Three? Oh, there! Hi!'];
 mL('maya','joy',J[0],J[1],{id:'join',pri:7});
 const E=s.ev;MY.ev=null;
 if(!E.eye&&s.sorties>=2&&stage>=4)MY.ev={k:'eye',at:5};
 else if(E.eye&&!E.roster&&s.sorties>=4&&stage>=4)MY.ev={k:'roster',at:4};
 else if(E.roster&&!E.heavy&&s.sorties>=6&&s.rank>=2)MY.ev={k:'heavy',at:6};
 if(MY.ev)MY.dur=Math.max(MY.dur,MY.ev.k==='eye'?30:MY.ev.k==='roster'?32:28);}
function myKill(force){if(MY.beam&&force){scene.remove(MY.beam);MY.beam=null;}const m=MY.m;if(!m)return;scene.remove(m.g);if(m.el)m.el.remove();MY.m=null;}
function myLeave(kind){const m=MY.m;if(!m||m.st!=='fly')return;m.st='leave';m.lt=0;const r=mySv().rank;
 if(kind==='hurt')mL('maya','alert','쿵! 괜찮아요, 장갑이 두꺼워서! …근데 이번 건 좀 아프다. 블루 포, 귀환할게요.','Boom! I\'m fine, thick armor! ...Okay, that one stung. Blue Four, heading home.',{id:'hurt',pri:7});
 else if(r>=3)mL('maya','smile','연료 바닥. 블루 포, 이탈. 블루 스리, 남은 건 네 몫이야. 착륙은… 이번엔 똑바로 해 볼게.','Fuel\'s empty. Blue Four, breaking off. Blue Three, the rest is yours. And the landing... I\'ll try to do it straight this time.',{id:'lv',pri:6});
 else mL('maya','worry','연료 바닥! 무거운 건 기름을 너무 많이 먹어요. 블루 포, 귀환! …유도선, 제발 가만히 있어라.','Fuel\'s gone! Heavy ships drink like crazy. Blue Four, returning! ...Landing line, please hold still.',{id:'lv',pri:6});}
function myTick(d){const m=MY.m,g=m.g,p=g.position,s=mySv();
 if(m.st==='fly'){MY.t+=d;let dx=m.dx;
  /* 덜렁: 가끔 대형을 벗어나 주인공 쪽으로 쏠렸다가 돌아감 */
  m.bump-=d;if(m.bump<=0&&!m.bt){m.bt=1.1;m.bump=rnd(14,22);if(!MY.said.bump){MY.said.bump=1;setTimeout(()=>mL('maya','alert','앗, 미안! 미안미안! 거기 있는 줄 몰랐어요!','Oops, sorry! Sorry sorry! Didn\'t know you were there!',{id:'bump',pri:6,dur:3}),300);}}
  if(m.bt>0){m.bt-=d;dx=m.dx*(.25+.75*Math.abs(Math.cos((1.1-m.bt)/1.1*Math.PI)));}
  if(m.lock){dx=m.lock.x-P.x;}
  const tx=clamp(P.x+dx+Math.sin(clock*.5)*.4,-12.5,12.5),ty=clamp(P.y+m.dy+Math.sin(clock*.8)*.3,-3.6,7),tz=m.lock?m.lock.z:-3+Math.sin(clock*.4)*.8;const px=p.x;
  const k=m.lock?Math.min(1,d*9):Math.min(1,d*2.2);p.x+=(tx-p.x)*k;p.y+=((m.lock?m.lock.y:ty)-p.y)*k;p.z+=(tz-p.z)*Math.min(1,d*(m.lock?8:1.6));g.rotation.set(0,0,clamp(-(p.x-px)/Math.max(d,1e-3)*.05,-.45,.45));
  if(!m.lock){myFire(m,d,s);myDefend(m,d,s);mySalvo(m,d,s);myChat(d,s);}
  if(MY.ev&&!MY.ev.go&&MY.t>=MY.ev.at&&!boss&&!(typeof CS!=='undefined'&&CS.on)){MY.ev.go=1;({eye:myEye,roster:myRoster,heavy:myHeavy})[MY.ev.k]();}
  if(MY.t>=MY.dur&&!(MY.ev&&MY.ev.go&&!MY.ev.done))myLeave();}
 else if(m.st==='leave'){m.lt+=d;p.y+=d*(2+m.lt*5);p.z+=d*(3+m.lt*9);p.x-=d*3;g.rotation.z-=d*.6;g.rotation.x=-.35;if(m.lt>2.6){myKill();return;}}
 if(Math.random()<d*(MY.hp<70?14:0))sparks.spawn(p.x,p.y,p.z,rnd(-1,1),rnd(0,2),rnd(1,3),.55,.5,.5,rnd(.5,1),.9,1.6);
 const el=m.el;if(!el)return;if(m.st==='leave'||state!=='play'){el.style.display='none';return;}const v=_rdv.copy(p);v.y+=1.1;v.project(cam);if(v.z>1){el.style.display='none';return;}
 el.style.display='block';el.style.transform=`translate(${(v.x*.5+.5)*innerWidth}px,${(-v.y*.5+.5)*innerHeight}px)`;const ko=cmKo(),left=Math.max(0,Math.ceil(MY.dur-MY.t));
 {const _b=el.querySelector('b'),_h=(ko?m.cs[0]:m.cs[1])+'<small>'+(ko?m.nm[0]:m.nm[1])+' · '+left+(ko?'초':'s')+'</small>';if(_b._h!==_h){_b._h=_h;_b.innerHTML=_h;}}}
function myFire(m,d,s){m.fire-=d;if(m.fire>0||state!=='play')return;m.fire=1.15;const p=m.g.position;let best=null,bd=1e9;
 for(const e of enemies){if(!e.alive||e.pos.z<-150||e.pos.z>-8)continue;const dd=(e.pos.x-p.x)**2+(e.pos.y-p.y)**2-(e.max||1)*.4;if(dd<bd){bd=dd;best=e;}}
 const tgt=best?best.pos.clone():(mid&&mid.st==='fight'&&mid.core)?mid.core.wp.clone():(boss&&boss.st==='fight'&&boss.core)?boss.core.wp.clone():null;if(!tgt)return;
 const mul=1+.25*s.lv.pow,R=3.4*(1+.12*s.lv.pow),a=V3(p.x,p.y-.2,p.z-1.6);fsBeam(a,tgt,WCOL.maya,.24,.2);flare(a.x,a.y,a.z,4.2,WCOL.maya,.3);try{SFX.boom&&SFX.boom(p.x);}catch(e){}
 setTimeout(()=>{try{if(state!=='play')return;explode(tgt.x,tgt.y,tgt.z,1.6,[1,.4,.7],WCOL.maya);ring(tgt.x,tgt.y,tgt.z,R*.8,WCOL.maya,.45);
   for(const e of enemies){if(!e.alive)continue;const dd=Math.hypot(e.pos.x-tgt.x,e.pos.y-tgt.y,(e.pos.z-tgt.z)*.5);if(dd>R)continue;const f=e===best?1:.5;e.hp-=Math.max(e.max*.26*mul*f,2.4*mul*f);if(e.hp<=0){m.kills++;killEnemy(e,true);myOnKill();}}
   if(!best){const T=(mid&&mid.st==='fight')?mid.core:(boss&&boss.core);if(T)damageTarget(T,3.2*mul,tgt.x,tgt.y,tgt.z,true);}}catch(e){}},110);}
function myDefend(m,d,s){const p=m.g.position;m.aim-=d;
 if(m.aim<=0){m.aim=rnd(3,4.5);const sh=enemies.filter(e=>e.alive&&e.pos.z<-25&&e.pos.z>-110);if(sh.length){const e=sh[Math.floor(Math.random()*sh.length)];
   for(let i=0;i<3;i++)setTimeout(()=>{try{if(!MY.m||MY.m.st!=='fly'||!e.alive)return;const q=e.pos,L=Math.hypot(p.x-q.x,p.y-q.y,p.z-q.z),sp=21;const b=fireEB(q.x,q.y,q.z,(p.x-q.x)/L*sp,(p.y-q.y)/L*sp,(p.z-q.z)/L*sp,'e');if(b)b.maya=1;}catch(x){}},i*140);}}
 for(const b of ebs){if(!b.on)continue;const q=b.s.position;if(Math.abs(q.z-p.z)<1.8&&(q.x-p.x)**2+(q.y-p.y)**2<1.9){b.on=false;b.s.visible=false;MY.hp-=15*(1-.14*s.lv.arm);
   ring(p.x,p.y,p.z,1.7,WCOL.maya,.35);sparks.spawn(q.x,q.y,q.z,0,1,2,1.7,.6,1,.4,.5,1);
   if(MY.hp<100&&!MY.said.h1){MY.said.h1=1;mL('maya','joy','맞았어요! 근데 하나도 안 아파요. 두꺼우니까!','Took a hit! Didn\'t hurt at all. Thick, remember!',{id:'h1',pri:6,dur:3});}
   if(MY.hp<=0){myLeave('hurt');return;}}
  else if(b.maya&&q.z>p.z+2.5){b.on=false;b.s.visible=false;}}}
function mySalvo(m,d,s){MY.salT-=d;if(MY.salT>0||state!=='play')return;MY.salT=MY_SAL[s.lv.sal];const n=6+s.lv.sal*2,p=m.g.position;
 const T=enemies.filter(e=>e.alive&&e.pos.z<-8&&e.pos.z>-130);const bossT=(mid&&mid.st==='fight'&&mid.core)?mid.core:(boss&&boss.st==='fight'&&boss.core)?boss.core:null;if(!T.length&&!bossT)return;
 if(!MY.said.sal){MY.said.sal=1;mL('maya','joy','일제 포격! 귀 막아요—!','Barrage! Cover your ears—!',{id:'sal',pri:7,dur:2.6});}
 for(let i=0;i<n;i++){const e=T.length?T[i%T.length]:null;const r=glow(WCOL.maya,1.1,1,true);r.position.set(p.x+rnd(-.8,.8),p.y+.4,p.z-1);scene.add(r);const v=V3(rnd(-6,6),rnd(4,9),-6);let t=0;
  fsqFx(dd=>{t+=dd;if(state!=='play'&&t>3){scene.remove(r);return false;}const tp=e&&e.alive?e.pos:bossT?bossT.wp:null;if(!tp){scene.remove(r);return false;}const dv=V3(tp.x-r.position.x,tp.y-r.position.y,tp.z-r.position.z),L=dv.length();
   if(L<1.6||t>3){scene.remove(r);try{explode(tp.x,tp.y,tp.z,1.3,[1,.4,.7],WCOL.maya);if(e&&e.alive){e.hp-=Math.max(e.max*.35,3);if(e.hp<=0){m.kills++;killEnemy(e,true);myOnKill();}}else if(bossT)damageTarget(bossT,2.4,tp.x,tp.y,tp.z,true);}catch(x){}return false;}
   v.lerp(dv.normalize().multiplyScalar(48),Math.min(1,dd*4));r.position.addScaledVector(v,dd);if(Math.random()<dd*30)sparks.spawn(r.position.x,r.position.y,r.position.z,0,0,0,1.6,.6,1,.3,.25,.6);});}}
const MY_CHAT=[
 ['joy','오늘 아침도 늦을 뻔했어요. 근데 안 늦었어요! …5초 늦었나?','Nearly late again this morning. But I wasn\'t! ...Five seconds, maybe?'],
 ['smile','큰 대포는 좋아요. 맞히기 쉽고, 소리 크고, 내가 여기 있다고 다들 알잖아요.','Big guns are the best. Easy to hit with, loud, and everyone knows I\'m here.'],
 ['base','팬케이크한테 오늘은 착하게 굴자고 했어요. 대답은 안 하더라고요. 기체니까.','I told Pancake to behave today. She didn\'t answer. Being a ship and all.'],
 ['worry','블루 스리는 어떻게 그렇게 가볍게 피해요? 나는 피하려고 하면 이미 맞아 있어요.','How do you dodge so lightly, Blue Three? By the time I try, I\'ve already been hit.'],
 ['smile','루나가 그러는데, 내 착륙 기록이 격납고 벽에 붙어 있대요. 반성문 말고 명예의 전당이래요.','Luna says my landing record is pinned to the hangar wall. Not as a warning. As a hall of fame.']];
function myChat(d,s){const now=performance.now()/1000;if(now-MY.lastLine<7||MY.ev&&MY.ev.go&&!MY.ev.done)return;
 if(mid&&mid.st==='fight'&&!MY.said.mid){MY.said.mid=1;MY.lastLine=now;mL('maya','focus','중형기! 저건 내 거예요. 큰 건 큰 걸로 잡는 거야.','Mid-size! That one\'s mine. Big things get big guns.',{id:'mid'});return;}
 if(P.shield<P.maxShield*.35&&!MY.said.low){MY.said.low=1;MY.lastLine=now;MY.salT=Math.min(MY.salT,.5);mL('maya','alert','블루 스리, 실드! 내가 다 날려 버릴게, 숨어 있어요!','Blue Three, your shield! I\'ll blow everything away, stay low!',{id:'low',pri:7});return;}
 if(MY.t>8&&!MY.said.chat){MY.said.chat=1;MY.lastLine=now;const ev=s.ev;let L;
  if(ev.heavy)L=['resolve','이제 안 무서워요. 피하지 못하면 버티면 되니까. 그거, 편대장님이 남겨 준 답이에요.','I\'m not scared anymore. If I can\'t dodge, I hold. That\'s the answer the Major left me.'];
  else if(ev.roster)L=['smile','소령님 명단, 지갑에 넣고 다녀요. 「깨우지 말 것」. …이제 내가 일찍 일어나요.','I keep the Major\'s roster in my wallet. "Do not wake her." ...So now I wake up early on my own.'];
  else if(ev.eye)L=['base','블루 스리, 내 왼쪽 좀 봐 줘요. 오른쪽은 내가 다 부술게요.','Blue Three, watch my left for me. I\'ll smash everything on the right.'];
  else{s.ci=((s.ci||0)+1)%MY_CHAT.length;L=MY_CHAT[s.ci];}
  mL('maya',L[0],L[1],L[2],{id:'chat'});}}
function myOnKill(){const s=mySv();s.k=(s.k||0)+1;
 if(!MY.said.k1){MY.said.k1=1;mL('maya','joy','펑! 봤어요? 크게 터졌죠? 원래 이렇게 크게 터져요!','Boom! Did you see? Big one, right? They always go that big!',{id:'k1',pri:7});}
 let r=0;for(let i=0;i<MY_RANK.length;i++)if(s.k>=MY_RANK[i])r=i;
 if(r>(s.rank||0)){s.rank=r;const R=[null,
   ['joy','블루 스리! 나 방금 조준 보정 한 번에 맞췄어요. 한 번에! …두 번이었나.','Blue Three! I calibrated in one shot just now. One! ...Maybe two.'],
   ['focus','이상해요. 포탄이 날아가는 길이 보여요. 눈이 아니라, 손으로 보이는 느낌이에요.','Weird. I can see where the shells will go. Not with my eyes. With my hands, somehow.'],
   ['smile','관제에서 나보고 중포 에이스래요. 착륙은 여전히 최하급인데. …둘 다 기록이니까 괜찮아요.','Control\'s calling me a heavy-gun ace. My landings are still the worst. ...Both are records, so it\'s fine.'],
   ['resolve','블루 편대의 방패. 그 호칭, 받을게요. 대신 방패 뒤에 있는 사람은 꼭 돌아가야 해요. 약속이에요.','Blue Flight\'s shield. I\'ll take that title. But whoever stands behind the shield has to make it home. That\'s the deal.'],
   ['resolve','아무도 안 잃는 사람. …편대장님이 되고 싶었던 거, 그거였죠? 내가 대신 해 볼게요. 무거운 쪽으로.','The one who loses no one. ...That\'s what the Major wanted to be, right? I\'ll try it for her. The heavy way.']][r];
  if(R)setTimeout(()=>mL('maya',R[0],R[1],R[2],{id:'rk'+r,pri:7,dur:5}),1200);
  setTimeout(()=>{try{banner(cmKo()?'블루 포 성장':'BLUE FOUR GROWS',(cmKo()?'호칭 · ':'Rank · ')+MY_RANKN[r][cmKo()?0:1],'#ff6fb8');}catch(e){}},400);}
 try{persist();}catch(e){}}

/* ---------- 마야 이야기 ② 거리감 ---------- */
function myEye(){const m=MY.m;if(!m)return;m.bt=1.6;m.dx=-1.2;setTimeout(()=>{if(MY.m)MY.m.dx=-4.6;},1800);
 const q=[[0,'sera','alert','블루 포! 블루 스리와 거리 0.4미터, 충돌 경보!','Blue Four! Point-four meters from Blue Three, collision warning!'],
  [2.8,'maya','alert','으앗, 미안! 미안미안! 거리가… 생각보다 가까웠네.','Whoa, sorry! Sorry sorry! The distance was... closer than I thought.'],
  [7,'sera','doubt','…블루 포 조준 보정값이 이상해요. 왼쪽으로만 계속 틀어져 있어요. 매번, 같은 각도로.','...Blue Four\'s targeting offset is strange. It always drifts left. Every time, the same angle.'],
  [12.4,'maya','smile','아, 그거? 비밀이었는데. 왼쪽 눈이 좀 안 좋아요. 거리를 잘 못 재요. 그래서 맨날 부딪히고, 맨날 유도선을 벗어나요.','Oh, that? It was a secret. My left eye\'s not great. I can\'t judge distance. That\'s why I bump into things. That\'s why I miss the landing line.'],
  [18.6,'maya','joy','그래서 큰 대포를 달았어요. 큰 건 맞히기 쉽잖아요. 덜렁대는 거 아니에요. …아니, 덜렁대긴 해요. 그건 원래 성격이고.','So I put on the biggest guns. Big things are easier to hit. I\'m not clumsy. ...Okay, I am clumsy. That part\'s just me.'],
  [24.4,'raven','base','…비행 기록에 없던 사항이다.','...That wasn\'t in your flight record.'],
  [27.6,'maya','worry','적으면 못 날잖아요. 사령관님, 이번 한 번만 못 들은 걸로 해 주세요.','If I wrote it down, they\'d ground me. Commander, just this once, pretend you didn\'t hear.'],
  [31.6,'raven','command','…못 들었다. 대신 블루 스리 오른쪽에 붙어라. 왼쪽은 블루 스리가 본다.','...I heard nothing. But you fly on Blue Three\'s right from now on. Blue Three watches your left.']];
 for(const L of q)setTimeout(()=>{if(run&&P.alive)mL(L[1],L[2],L[3],L[4],{id:'e'+L[0],pri:9,dur:5.4});},L[0]*1000);
 setTimeout(()=>{const s=mySv();s.ev.eye=1;try{persist();}catch(e){}if(MY.ev)MY.ev.done=1;},35000);}
/* ---------- ③ 깨우지 말 것 ---------- */
function myRoster(){const q=[[0,'luna','worry','마야 준위님, 소령님 사물함에서 이게 나왔어요. 첫 출격… 원래 명단이요.','Warrant Officer Maya, this was in the Major\'s locker. The first sortie\'s... original roster.'],
  [4.6,'maya','sad','…알아요. 블루 스리 자리에 내 이름. 그날 나 늦잠 잤거든요. 그래서 블루 스리가 대신 탔고, 그래서… 그래서 편대장님이.','...I know. My name in the Blue Three slot. I overslept that day. So Blue Three flew instead, and so... so the Major...'],
  [11.4,'luna','base','아니에요. 뒷면 보세요. 소령님 글씨예요.','No. Look at the back. That\'s the Major\'s handwriting.'],
  [15,'maya','sad','「블루 포 마야 — 보급 항로로 돌림. 헬리오스급 주포 앞에서 무거운 기체는 못 피한다. 다음 출격에 데려간다. 깨우지 말 것.」','"Blue Four, Maya — reassign to supply lane. A heavy ship can\'t dodge a Helios main gun. Take her next sortie. Do not wake her."'],
  [22.6,'maya','sad','…깨우지 말 것. 나, 늦잠 잔 게 아니었어. 아무도 안 깨운 거였어.','...Do not wake her. I didn\'t oversleep. Nobody woke me.'],
  [27.4,'maya','resolve','편대장님이 날 뺀 줄 알았어요. 못 미더워서. 덜렁대니까. …아니었네. 남겨 둔 거였네. 다음 출격에 쓰려고.','I thought she cut me. Because I couldn\'t be trusted. Because I\'m clumsy. ...That wasn\'t it. She kept me back. For the next sortie.'],
  [33.4,'raven','base','그 녀석은 명단을 짤 때마다, 누구를 데려갈지보다 누구를 돌려보낼지를 먼저 골랐다.','Every time she drew up a roster, she picked who to send home before she picked who to take.']];
 for(const L of q)setTimeout(()=>{if(run&&P.alive)mL(L[1],L[2],L[3],L[4],{id:'r'+L[0],pri:9,dur:5.6});},L[0]*1000);
 setTimeout(()=>{const s=mySv();s.ev.roster=1;try{persist();}catch(e){}if(MY.ev)MY.ev.done=1;},38000);}
/* ---------- ④ 무거운 기체: 주인공을 노린 포격을 몸으로 막고, 버텨 낸다 ---------- */
function myHeavy(){const m=MY.m;if(!m)return;
 mL('sera','alert','고에너지 반응! 원거리 포격, 블루 스리 조준! 피할 시간이 없어요—','High-energy spike! Long-range shot locked on Blue Three! No time to dodge—',{id:'h0',pri:9,dur:3});
 const src=V3(clamp(P.x*.4,-6,6),P.y+3,-90);const tel=glow(0xff2f5a,6,.9,true);tel.position.copy(src);scene.add(tel);MY.beam=tel;let t=0,phase=0,beam=null;
 P.inv=Math.max(P.inv||0,6);
 fsqFx(dd=>{t+=dd;if(!run){scene.remove(tel);if(beam)scene.remove(beam);return false;}tel.scale.setScalar(6+Math.sin(t*20)*1.5+t*2);
  if(phase===0&&t>1.6){phase=1;mL('maya','resolve','이번엔 늦잠 안 자!','Not oversleeping this time!',{id:'h1',pri:9,dur:2.4});const mm=MY.m;if(mm){mm.lock={x:P.x+(src.x-P.x)*.08,y:P.y+(src.y-P.y)*.08,z:-7};}tsTarget=.3;}
  if(phase===1&&t>2.3){phase=2;const mm=MY.m;const end=mm?mm.g.position.clone():V3(P.x,P.y,-7);const L=src.distanceTo(end);beam=new THREE.Mesh(new THREE.CylinderGeometry(.55,.55,L,10,1,true),new THREE.MeshBasicMaterial({color:0xff5a7a,transparent:true,opacity:.85,blending:THREE.AdditiveBlending,depthWrite:false}));
   beam.position.copy(src).lerp(end,.5);beam.lookAt(end);beam.rotateX(Math.PI/2);scene.add(beam);try{flash(.25);shake(.8);}catch(e){}}
  if(phase===2){const mm=MY.m;if(mm){const p=mm.g.position;ring(p.x,p.y,p.z,2.2+Math.sin(t*30)*.3,WCOL.maya,.08);if(Math.random()<dd*40)sparks.spawn(p.x,p.y,p.z+.5,rnd(-3,3),rnd(-3,3),rnd(2,6),1.7,.7,1,.4,.6,1.2);}
   if(beam)beam.material.opacity=.6+.3*Math.sin(t*40);if(t>4.6){phase=3;scene.remove(beam);beam=null;scene.remove(tel);MY.beam=null;tsTarget=1;if(MY.m){MY.m.lock=null;MY.hp=Math.max(30,MY.hp*.35);}
    const q=[[.4,'sera','alert','블루 포 장갑 31%… 살아 있어요! 블루 포, 살아 있어요!','Blue Four armor at thirty-one percent... she\'s alive! Blue Four is alive!'],
     [4.4,'maya','sad','…봐요, 편대장님. 버텼어요. 무거우니까. 피하지 못하면, 버티면 되는 거였어요.','...See, Major? I held. Because I\'m heavy. If you can\'t dodge, you hold. That was it all along.'],
     [10.6,'maya','resolve','편대장님은 가벼워서 못 버틴 거예요. 나는 무거워요. 그래서 남겨 둔 거였어요. 바로 이 순간에 쓰라고.','The Major couldn\'t hold because she was light. I\'m heavy. That\'s why she kept me back. For exactly this moment.'],
     [16.6,'raven','base','…블루 포. 이번엔 아무도 잃지 않았다.','...Blue Four. This time, we lost no one.'],
     [20.6,'maya','joy','블루 스리! 돌아가면 이름 불러 줘요. 이번엔 두 번 불러도 돼요. 난 메아리 아니니까!','Blue Three! Call my name when we get home. Twice is fine this time. I\'m not the Echo!']];
    for(const L of q)setTimeout(()=>{if(run&&P.alive)mL(L[1],L[2],L[3],L[4],{id:'hv'+L[0],pri:9,dur:5.4});},L[0]*1000);
    setTimeout(()=>{const s=mySv();s.ev.heavy=1;try{persist();}catch(e){}if(MY.ev)MY.ev.done=1;},25000);return false;}}
  return true;});}

/* ---------- 출격 선택 창: 테오 / 마야 / 단독 ---------- */
(function(){const st=document.createElement('style');st.textContent=`
#teoAsk .bx.w3{display:block;width:min(720px,94vw)}
#teoAsk .w3 .hd{font:600 10px "Chakra Petch",monospace;letter-spacing:.24em;color:#cfd8e6;margin-bottom:4px}
#teoAsk .w3 h3{margin:0 0 12px}
#teoAsk .wcs{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:12px}
#teoAsk .wc{all:unset;cursor:pointer;display:grid;grid-template-columns:78px 1fr;gap:10px;padding:10px;border-radius:12px;border:1px solid var(--c);background:linear-gradient(150deg,color-mix(in srgb,var(--c) 16%,transparent),rgba(8,12,24,.5));transition:transform .12s}
#teoAsk .wc:hover{transform:translateY(-2px)}#teoAsk .wc.last{box-shadow:0 0 0 2px var(--c) inset}
#teoAsk .wc img,#teoAsk .wc .ini{width:78px;height:96px;object-fit:cover;border-radius:8px}
#teoAsk .wc .ini{display:grid;place-items:center;background:color-mix(in srgb,var(--c) 30%,#0a0d18);font:900 34px "Chakra Petch",sans-serif;color:#fff}
#teoAsk .wc b{display:block;font:800 15px "Noto Sans KR",sans-serif;color:#fff}
#teoAsk .wc em{font-style:normal;display:inline-block;margin:3px 0 5px;padding:1px 7px;border-radius:9px;background:var(--c);color:#14070d;font:800 10.5px "Noto Sans KR",sans-serif}
#teoAsk .wc span{display:block;font:500 11.5px/1.5 "Noto Sans KR",sans-serif;color:#ddd6e4}
#teoAsk .wc q{display:block;margin-top:4px;font:500 11.5px/1.45 "Noto Sans KR",sans-serif;color:#fff3c8;quotes:none}
#teoAsk .solo{all:unset;cursor:pointer;display:block;text-align:center;padding:10px;border-radius:10px;border:1px solid rgba(255,255,255,.25);color:#e8eef8;font:700 13.5px "Noto Sans KR",sans-serif}
@media(max-width:620px){#teoAsk .wcs{grid-template-columns:1fr}}`;document.head.appendChild(st);})();
const MY_ASKL=[['팬케이크 정비 완료! 오늘은 똑바로 내릴게요.','Pancake\'s tuned up! I\'ll land straight today.'],['큰 거 있으면 불러 줘요. 큰 건 내 담당!','Got something big? Call me. Big things are my department!'],['연료 꽉 채웠어요. 무거운 건 기름도 무겁게.','Tanks are full. Heavy ships, heavy fuel.']];
teoAsk=function(){const d=TEO.ask,ko=cmKo(),ts=teoSv(),ms=mySv(),w=wgSv();state='pause';TEO.asking=true;
 const img=k=>(window.CREW_IMG&&CREW_IMG[k])||'';const tL1=fsT(TEO_ASKL[(ts.sorties||0)%TEO_ASKL.length])[ko?0:1],mL1=fsT(MY_ASKL[(ms.sorties||0)%MY_ASKL.length])[ko?0:1];
 const mImg=img('maya_smile')||img('maya_base');
 d.innerHTML=`<div class="bx w3"><div class="hd">BLUE FLIGHT · WINGMAN SELECT</div><h3>${ko?'함께 출격할 윙맨을 고르세요':'Choose your wingman'}</h3><div class="wcs">
  <button type="button" class="wc ${w.pick==='teo'?'last':''}" data-w="teo" style="--c:#ffc21a"><img alt="" src="${img('teo_smile')||img('teo_base')}"><div><b>${ko?'블루 투 · 테오 소위':'Blue Two · Ens. Teo'}</b><em>${ko?'스피드형':'SPEED'}</em><span>${ko?'빠른 연사 · 회피 기동 · 엄호 사격':'Rapid fire · Evasive rolls · Cover fire'}<br>${TEO_RANKN[ts.rank||0][ko?0:1]} · ${TEO_DUR[ts.lv.dur]}${ko?'초':'s'}</span><q>"${tL1}"</q></div></button>
  <button type="button" class="wc ${w.pick==='maya'?'last':''}" data-w="maya" style="--c:#ff4f9a">${mImg?`<img alt="" src="${mImg}">`:'<div class="ini">M</div>'}<div><b>${ko?'블루 포 · 마야 준위':'Blue Four · WO Maya'}</b><em>${ko?'파워형':'POWER'}</em><span>${ko?'중포 범위 피해 · 일제 포격 · 두꺼운 장갑':'Heavy splash shells · Barrage · Thick armor'}<br>${ms.met?MY_RANKN[ms.rank||0][ko?0:1]+' · '+MY_DUR[ms.lv.dur]+(ko?'초':'s'):(ko?'신규 전입':'New transfer')}</span><q>"${ms.met?mL1:(ko?'처, 처음 뵙겠습니다! 착륙은… 곧 해요!':'N-nice to meet you! The landing... is coming!')}"</q></div></button>
 </div><button type="button" class="solo">${ko?'단독 출격':'Fly solo'}</button><div class="tm"></div></div>`;
 d.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>wgAnswer(b.dataset.w));d.querySelector('.solo').onclick=()=>wgAnswer('solo');
 let n=10;const tm=d.querySelector('.tm'),nm={teo:ko?'테오':'Teo',maya:ko?'마야':'Maya',solo:ko?'단독':'solo'}[w.pick];const tk=()=>{tm.textContent=ko?`${n}초 뒤 지난 선택(${nm})으로 출격 · 격납고 > 영구 강화에서 윙맨별 강화`:`Auto-launch with last choice (${nm}) in ${n}s · Upgrade each wingman in Hangar > Upgrades`;};tk();
 clearInterval(TEO.askT);TEO.askT=setInterval(()=>{n--;if(n<=0){clearInterval(TEO.askT);wgAnswer(w.pick);}else tk();},1000);d.classList.add('on');};
function wgAnswer(pick){if(!TEO.asking)return;TEO.asking=false;clearInterval(TEO.askT);TEO.ask.classList.remove('on');const w=wgSv();w.pick=pick;teoSv().on=pick==='teo'?1:0;try{persist();}catch(e){}
 if(state==='pause')state='play';
 if(pick==='teo')teoSpawn();
 else if(pick==='maya'){const s=mySv();if(!s.met){s.met=1;try{persist();}catch(e){}try{csPlay(myIntro(),{bg:[FS_BG('fs1_launch')||'hangar'],done:()=>setTimeout(()=>{if(run&&P.alive)mySpawn();},250)});}catch(e){mySpawn();}}else mySpawn();}
 else tL('teo','base','알았어. 격납고 불 켜 놓고 기다릴게. …돌아와, 블루 원.','Got it. I\'ll keep the hangar lights on. ...Come back, Blue One.',{id:'solo',pri:5,dur:3.6});}

/* ---------- 연결 ---------- */
{const _ss=startStage;startStage=function(){myKill(true);MY.flewStage=0;MY.home=0;return _ss.apply(this,arguments);};}
{const _cw=clearWorld;clearWorld=function(){myKill(true);return _cw.apply(this,arguments);};}
{const _sc=stageCleared;stageCleared=function(){try{if(MY.flewStage===stage&&MY.home!==stage&&run&&!run.test){MY.home=stage;const s=mySv();
   if(s.ev.heavy)mL('maya','joy','돌아왔다! 블루 스리, 아니 {N}! 착륙도 똑바로 했어요. …거의!','We\'re back! Blue Three— no, {N}! I landed straight, too. ...Almost!',{id:'home',pri:8,dur:4.4});
   else mL('maya','smile','블루 스리, 귀환 확인! 나는 유도선이랑 한판 하러 갑니다.','Blue Three, return confirmed! I\'m off to wrestle the landing line.',{id:'home',pri:6,dur:3.4});}}catch(e){}myKill();return _sc.apply(this,arguments);};}
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex.apply(this,arguments);try{if(MY.m){if(!P.alive||!run)myKill(true);else if(play)myTick(d);else if(MY.m.el&&state!=='play')MY.m.el.style.display='none';}}catch(e){console.warn('maya',e);}};}

/* ---------- 격납고 > 강화 > 블루 포 · 마야 ---------- */
(function(){const st=document.createElement('style');st.textContent=`#hgBody .hgSeg button.maya.on{background:linear-gradient(90deg,#ff6fb8,#ff2f6a)!important;color:#1a0610!important}
#hgBody .myHd{grid-column:1/-1;display:flex;gap:14px;align-items:center;padding:10px 14px;border:1px solid rgba(255,111,184,.35);border-radius:10px;background:linear-gradient(90deg,rgba(255,79,154,.12),transparent)}
#hgBody .myHd .ini,#hgBody .myHd img{width:58px;height:70px;border-radius:8px;object-fit:cover;display:grid;place-items:center;background:#3a1026;font:900 26px "Chakra Petch",sans-serif;color:#fff}
#hgBody .myHd b{display:block;font:800 15px "Noto Sans KR",sans-serif;color:#ffe3f0}#hgBody .myHd span{font:600 11.5px/1.5 "Noto Sans KR",sans-serif;color:#e0c8d4}`;document.head.appendChild(st);})();
{const _ru=renderUpg;renderUpg=function(){const isM=HGS.ut==='maya';if(isM)HGS.ut='cr';_ru.apply(this,arguments);if(isM)HGS.ut='maya';try{const el=$('hgBody'),seg=el.querySelector('.hgSeg');if(!seg)return;const ko=cmKo();
  if(!seg.querySelector('.maya'))seg.insertAdjacentHTML('beforeend',`<button type="button" data-ut="maya" class="maya">${ko?'블루 포 · 마야':'Blue Four · Maya'}</button>`);
  const tb=seg.querySelector('.teo');if(tb)tb.textContent=ko?'블루 투 · 테오 (스피드)':'Blue Two · Teo (Speed)';const mb=seg.querySelector('.maya');if(mb)mb.textContent=ko?'블루 포 · 마야 (파워)':'Blue Four · Maya (Power)';
  if(!isM)return;seg.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.ut==='maya'));const s=mySv(),lock=!(fsS().done);const mi=(window.CREW_IMG&&(CREW_IMG.maya_smile||CREW_IMG.maya_base))||'';
  const hd=`<div class="myHd">${mi?`<img alt="" src="${mi}">`:'<div class="ini">M</div>'}<div><b>${ko?'블루 포 · 마야 준위 — 파워형':'Blue Four · WO Maya — Power'} · ${MY_RANKN[s.rank||0][ko?0:1]}</b><span>${lock?(ko?'첫 스테이지 이야기를 마치면 스테이지 3부터 고를 수 있습니다.':'Available from stage 3 after the first stage story.'):(ko?`함께 격추 ${s.k||0} · 함께 출격 ${s.sorties||0}회 · 중포 범위 피해와 일제 포격, 두꺼운 장갑. 연료 때문에 비행 시간이 제한됩니다.`:`Kills together ${s.k||0} · Sorties ${s.sorties||0} · Heavy splash shells, barrage, thick armor. Flight time limited by fuel.`)}</span></div></div>`;
  const tiles=MY_UPG.map(u=>{const l=s.lv[u.k]||0,mx=l>=u.max,c=mx?0:u.c(l);return`<div class="hgU"><b>${u.n[ko?0:1]}<small>Lv ${l}/${u.max}</small></b><div class="bar"><i style="width:${l/u.max*100}%;background:linear-gradient(90deg,#ff6fb8,#ff2f6a)"></i></div><span>${mx?u.d(l):(ko?'다음: ':'Next: ')+u.d(l+1)}</span><button type="button" data-maya="${u.k}" ${mx||save.credits<c?'disabled':''}>${mx?(ko?'최대':'MAX'):fmtCr(c)}</button></div>`;}).join('');
  const g=el.querySelector('.hgGrid');g.classList.remove('cx');g.innerHTML=hd+tiles;}catch(e){console.warn('maya upg',e);}};}
$('hangar').addEventListener('click',e=>{const b=e.target.closest('[data-maya]');if(!b)return;e.stopPropagation();const s=mySv(),u=MY_UPG.find(x=>x.k===b.dataset.maya);if(!u)return;const l=s.lv[u.k]||0;if(l>=u.max)return;const c=u.c(l);if((save.credits||0)<c)return;
 save.credits-=c;s.lv[u.k]=l+1;try{persist();}catch(x){}try{SFX.tierUp&&SFX.tierUp();}catch(x){}renderUpg();try{if(typeof updateCurrency==='function')updateCurrency();}catch(x){}},true);
window.__armada&&(window.__armada.maya=MY);
