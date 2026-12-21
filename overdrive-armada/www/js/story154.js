/* v31.0 — 첫 스테이지 「세 개의 불빛」 이야기 보강 · 베가 희생 영화 연출 · 스테이지 +1분
   이야기 뼈대
   · 31년 닫혀 있던 관문이 새벽에 갑자기 열림. 본대는 이틀 거리. 함대에 남은 편대는 블루뿐(베가 + 어제 배속된 신병 둘).
   · 임무는 "정찰" — 보고, 기록하고, 돌아온다. 교전 금지. 베가는 신병을 데리고 나가며 무리하지 않으려 함.
   · 테오는 의욕이 앞서 혼자 앞으로 나간다 → 한 번 스치고 베가에게 주의를 듣는다 → 중형기 앞에서 또 나갔다가 격추(1명 탈락).
   · 주인공은 조종이 서툴다. 맞을 때마다 베가가 짧게 가르친다. 테오가 떨어지자 긴장해서 손이 굳는다 → 베가가 호흡으로 잡아 준다.
   · 정찰 결과 헬리오스급 한 척. 사령관은 즉시 귀환 명령 → 그러나 헬리오스가 퇴로를 막음(베가가 무리해서가 아니라 길이 막혀서 싸움).
   · 헬리오스 주포가 주인공을 조준하는 순간 주인공의 손이 다시 굳는다(긴장의 복선 회수) → 베가가 사선으로 들어감(2명 탈락).
   · 반전: 12년간 "피격 0회"로 알려진 베가의 기록은 거짓. 편대원 대신 맞은 47번을 모두 자기 기동 실수로 보고해 왔다. 오늘이 48번째.
*/
'use strict';

/* ================= 1. 스테이지 길이 +1분 ================= */
function stExtend(p,at,ext){const uniq=['mid','boss','fork','boost'];for(const e of p)if(e.t>=at)e.t+=ext;
 const src=p.filter(e=>e.t>2&&e.t<at&&!uniq.includes(e.ev)&&!String(e.ev).startsWith('turn')).sort((a,b)=>a.t-b.t);if(!src.length)src.push({t:0,ev:'gate'},{t:8,ev:'event'});
 let t=at+4,i=0;while(t<at+ext-4){const s=src[i%src.length],nx=src[(i+1)%src.length];p.push(Object.assign({},s,{t}));let gap=nx.t-s.t;if(!(gap>=6))gap=8;t+=Math.min(gap,10);i++;}
 p.sort((a,b)=>a.t-b.t);}
{const _mp=makePlan;makePlan=function(sc){const p=_mp.apply(this,arguments);try{if(!Array.isArray(p)||!p.length)return p;const boss=p.find(e=>e.ev==='boss');if(!boss)return p;
  const mid=p.find(e=>e.ev==='mid');
  if(sc===SECTORS.nebula&&mid){/* 첫 스테이지: 중형기 전 +24초(테오 이야기), 중형기 뒤 +36초(정찰 귀환·긴장 이야기) */stExtend(p,mid.t,24);stExtend(p,mid.t+6,36);}
  else stExtend(p,mid?mid.t+6:Math.round(boss.t*.5),60);}catch(e){console.warn('plan+',e);}return p;};}

/* ================= 2. 연출 중·직후에는 보스 필살기 시작 안 함 ================= */
const SQ={end:-99};
{const _fe=fsqEnd;fsqEnd=function(){SQ.end=performance.now()/1000;return _fe.apply(this,arguments);};}
{const _su=startUlt;startUlt=function(b){try{if((typeof FSQ!=='undefined'&&FSQ.on)||performance.now()/1000-SQ.end<7){if(b)b.ultT=Math.max(b.ultT||0,7);return;}}catch(e){}return _su.apply(this,arguments);};}

/* ================= 3. 음악 낮추기(연출용) ================= */
const MD={k:1,to:1};
{const _mt=musTarget;musTarget=function(){return _mt.apply(this,arguments)*MD.k;};}
function mdTo(v){MD.to=v;}

/* ================= 4. 긴장(손이 굳음) ================= */
const NV={t:0,max:0,hb:0,el:null};
{const st=document.createElement('style');st.textContent=`body.fsq-cine #misWarn,body.fsq-cine #d2G,body.fsq-cine #d2C,body.fsq-cine #dirWarn,body.fsq-cine #bwarn,body.fsq-cine #ultWarn,body.fsq-cine #hzT{display:none!important}
#nvVig{position:fixed;inset:0;pointer-events:none;z-index:3;opacity:0;background:radial-gradient(ellipse at center,rgba(0,0,0,0) 45%,rgba(60,0,10,.55) 85%,rgba(20,0,0,.85) 100%);transition:opacity .3s}`;document.head.appendChild(st);
 NV.el=document.createElement('div');NV.el.id='nvVig';document.body.appendChild(NV.el);}
function nvStart(sec){NV.t=Math.max(NV.t,sec);NV.max=Math.max(NV.max,sec);}
function nvTick(d){if(NV.t<=0||state!=='play'||!P.alive){if(NV.el)NV.el.style.opacity=0;if(NV.t<=0)NV.max=0;return;}
 NV.t-=d;const k=Math.min(1,NV.t/Math.max(1,NV.max*.5));NV.el.style.opacity=(.35+.35*Math.abs(Math.sin(clock*4.2)))*k;
 if(!FS.lockP){P.x=clamp(P.x+(Math.sin(clock*21)*.5+rnd(-.5,.5))*k*.11,-BX,BX);P.y=clamp(P.y+(Math.cos(clock*17)*.5+rnd(-.5,.5))*k*.08,BYL,BYH);}
 NV.hb-=d;if(NV.hb<=0){NV.hb=.62+(1-k)*.35;try{SFX.heartbeat&&SFX.heartbeat();}catch(e){}}}

/* ================= 5. 출격 전 컷신: 관문이 열렸다 · 정찰 출격 ================= */
fsLaunch=function(){return[
 {t:'card',bg:FS_BG('fs1_launch')||'hangar',k:['T-MINUS 4 MIN','T-MINUS 4 MIN'],h:['세 개의 불빛','Three Lights'],s:['블루 편대 · 정찰 출격 대기','BLUE FLIGHT · RECON STANDING BY'],d:3000},
 fN('서른한 해 동안 닫혀 있던 관문이 오늘 새벽 4시 12분에 열렸다. 경보가 울렸을 때, 제7함대의 본대는 이틀 거리에 있었다.','The gate that had been shut for thirty-one years opened at 4:12 this morning. When the alarm sounded, the 7th Fleet\'s main body was two days out.'),
 fS('raven','command','관문 너머에서 무엇이 나오는지, 본대가 오기 전에 봐야 한다. 정찰이다. 보고, 기록하고, 돌아온다. 교전은 피한다.','We need to see what comes through that gate before the main fleet arrives. This is reconnaissance. Look, record, come back. Avoid contact.'),
 fS('sera','worry','지금 출격할 수 있는 편대는… 블루뿐이에요. 소령님, 그리고 어제 배속된 신병 두 명.','The only flight that can launch right now is... Blue. The Major, and two rookies who were assigned yesterday.'),
 fR('vega','base','충분합니다. 정찰은 눈이 많을수록 좋으니까요.','That\'s enough. Recon goes better with more eyes.'),
 fS('raven','command','베가. 무리하지 마라. 이상한 게 보이면 돌아와라. 그게 이번 임무의 전부다.','Vega. Don\'t push it. If you see anything strange, come home. That is the whole mission.'),
 fR('vega','smile','늘 하던 대로요.','Same as always, sir.'),
 fN('출격 4분 전. 격납고에는 출격 직전에만 들리는 소리가 있다. 냉각수 빠지는 소리, 헬멧 잠금쇠 물리는 소리, 그리고 누군가 애써 하는 농담.','Four minutes to launch. A hangar has sounds you only hear right before a sortie. Coolant draining. Helmet latches biting. And someone working hard at a joke.'),
 fS('teo','joy','{N}, 내기 하나 하자. 오늘 격추 적게 한 사람이 일주일 동안 루나 씨 공구 닦기.','{N}, let\'s bet. Whoever gets fewer kills today polishes Luna\'s tools for a week.'),
 fR('luna','confident','한 달이요.','A month.'),
 fS('teo','worry','…한 달이요?','...A month?'),
 fR('luna','smile','제 공구, 많거든요.','I have a lot of tools.'),
 fR('luna','worry','그리고 {N} 씨. 시뮬레이터 기록 봤어요. 조종간을 너무 꽉 쥐어요. 살살 잡아요. 기체가 숨을 못 쉬어요.','And {N}. I saw your simulator logs. You strangle the stick. Hold it gently. The ship can\'t breathe.'),
 fN('테오의 조종석 덮개 안쪽에는 종이별 하나가 붙어 있었다. 여덟 살 여동생이 "오빠 길 잃지 말라고" 접어 준 것이었다. 정비 규정 위반이었다. 루나는 세 번째 점검부터 그걸 못 본 척했다.','A paper star was taped inside Teo\'s canopy. His eight-year-old sister had folded it "so you don\'t get lost." It broke regulations. By the third inspection, Luna had stopped seeing it.'),
 fR('vega','focus','테오, {N}. 규칙 두 개만 다시 말한다.','Teo, {N}. Two rules, once more.'),
 fR('vega','base','하나. 내 앞으로 나가지 마. 오늘은 보러 가는 거지, 잡으러 가는 게 아니다.','One. Don\'t get out in front of me. Today we go to look, not to hunt.'),
 fR('vega','base','둘. 출격 중엔 호출부호로만 부른다. 이름은 돌아와서 부른다.','Two. In the air, callsigns only. Names are for when we get home.'),
 fS('teo','base','{N}, 편대장님은 열두 해 동안 그 규칙을 한 번도 안 깨셨대. 그리고 편대원도 한 명도 안 잃으셨고. 피격도 한 번도 없대.','{N}, twelve years and she\'s never broken that rule. Never lost a wingman, either. Never even been hit, they say.'),
 fR('vega','smile','앞의 두 개는 맞아.','The first two are true.'),
 fS('teo','worry','네?','Ma\'am?'),
 fR('vega','focus','이름을 불리면 사람은 뒤를 돌아본다. 하늘에서는 뒤돌아본 놈부터 떨어져.','Call a man by his name and he looks back. Up there, the ones who look back fall first.'),
 fS('aria','focus','정찰 기록 장치 정상. 보이는 것은 전부 함대로 전송됩니다. 제가 계속 옆에 있겠습니다.','Recon recorder nominal. Everything you see will be relayed to the fleet. I will stay beside you the whole way.'),
 fS('raven','command','블루 편대, 발진 허가. 셋이 나가서, 셋이 돌아온다. 이상.','Blue Flight, cleared to launch. Three go out, three come back. That is all.'),
 fR('vega','resolve','블루 원, 발진.','Blue One, launching.'),
 fS('teo','joy','블루 투, 발진! …엄마, 저 진짜 나가요.','Blue Two, launching! ...Mom, I\'m really going.'),
 fR('vega','base','블루 투. 무전 열려 있다.','Blue Two. Your mic is open.'),
 fS('teo','worry','…블루 투, 발진.','...Blue Two, launching.'),
 fN('세 개의 불빛이 격납고를 빠져나갔다. 함교의 레이븐은 출격 기록에 찍힌 숫자를 오래 내려다보았다. 3.','Three lights slipped out of the hangar. On the bridge, Raven looked down a long while at the number on the launch log. 3.')];};
fsLaunchShort=function(){return[
 {t:'card',bg:FS_BG('fs1_launch')||'hangar',k:['T-MINUS 4 MIN','T-MINUS 4 MIN'],h:['세 개의 불빛','Three Lights'],s:['블루 편대 · 정찰 출격 대기','BLUE FLIGHT · RECON STANDING BY'],d:2200},
 fS('raven','command','정찰이다. 보고, 기록하고, 돌아온다.','Reconnaissance. Look, record, come back.'),
 fR('vega','focus','테오, {N}. 다시 간다. 내 앞으로 나가지 마.','Teo, {N}. Again. Stay behind me.'),
 fS('teo','joy','{N}, 이번엔 진짜 내가 이긴다. 종이별 걸고.','{N}, this time I win for real. I\'ll bet the paper star.'),
 fR('vega','base','그건 걸지 마.','Don\'t bet that.'),
 fS('raven','command','셋이 나가서, 셋이 돌아온다.','Three go out. Three come back.')];};

/* ================= 6. 비행 중 대사 (중형기 전) ================= */
FS_LINES.length=0;
FS_LINES.push(
 [4,'vega','focus','대형 유지. 블루 스리 오른쪽, 블루 투 왼쪽. 간격 두 기체.','Hold formation. Blue Three on my right, Blue Two on my left. Two ship-lengths.'],
 [9,'aria','focus','정찰 기록 시작. 관문까지 거리 1,900. 블루 편대, 함대가 지켜보고 있습니다.','Recon log running. Distance to the gate, 1,900. Blue Flight, the fleet is watching.'],
 [13,'teo','joy','와… 성운 안이 이렇게 예쁜 줄 몰랐어요. 교관님이 예쁜 데서 제일 많이 떨어진다던데.','Whoa... didn\'t know a nebula looked this good inside. Instructor said pretty places drop the most pilots.'],
 [17,'vega','base','교관이 옳았어. 경치는 돌아가서 봐.','Your instructor was right. Sightsee when you\'re home.'],
 [22,'teo','joy','저기 셋! 블루 투가 잡을게요, 금방 와요!','Three of them, there! Blue Two\'s got them, be right back!'],
 [27.5,'vega','alert','블루 투, 혼자 너무 앞으로 나가지 마. 정찰이다, 사냥이 아니야. 앞에 나간 놈부터 표적이 된다.','Blue Two, don\'t get that far out on your own. This is recon, not a hunt. Whoever\'s out front gets targeted first.'],
 [31,'teo','worry','…네. 블루 투, 대형 복귀. 스치기만 했어요. 진짜예요.','...Yes, ma\'am. Blue Two, rejoining. It only grazed me. Really.'],
 [36,'vega','focus','블루 스리, 사격 좋다. 쏘고 나면 바로 자리 옮겨. 멈춰 있는 건 과녁이야.','Blue Three, good shooting. Fire, then move. Anything holding still is a target.'],
 [42,'teo','base','{N}, 돌아가면 뭐 먹을 거야? 난—','{N}, what are you eating when we get back? I\'m—'],
 [45,'vega','focus','블루 투. 호출부호.','Blue Two. Callsign.'],
 [48,'teo','worry','…블루 스리, 돌아가면 뭐 먹을 거야? 난 식당 아줌마가 숨겨 둔 진짜 달걀. 위치 알아.','...Blue Three, what are you eating when we get back? I\'m going for the real eggs the cook hides. I know where.'],
 [53,'vega','smile','…블루 투. 그 위치, 돌아가면 나한테도 알려 줘.','...Blue Two. When we\'re home, tell me where too.']);
/* 테오가 혼자 앞으로 나갔다가 스침 */
const TP={on:false,done:false,pz:-2.5};
{const _mt=fsMateTick;fsMateTick=function(m,d){_mt.apply(this,arguments);try{if(m.id==='teo'&&(m.st==='fly'||m.st==='hurt')&&(m.push||m.pz!=null)){const p=m.g.position,to=m.push?-15:-2.5;
  if(m.pz==null)m.pz=p.z;m.pz+=(to-m.pz)*Math.min(1,d*(m.push?1.6:2.2));p.z=m.pz;
  if(m.push){p.x+=((P.x*.4+2)-p.x)*Math.min(1,d*1.2);p.y+=((P.y+1.6)-p.y)*Math.min(1,d*1.2);}else if(Math.abs(m.pz-to)<.15)m.pz=null;}}catch(e){}};}
function tpTick(){if(TP.done||!FS.on||FS.teoDone||mid||boss)return;const T=fsMate('teo');if(!T||T.st!=='fly')return;const st=run.st||0;
 if(st>=22&&!TP.on){TP.on=true;T.push=true;}
 if(st>=25.5&&!TP.hit){TP.hit=true;const p=T.g.position;explode(p.x,p.y,p.z,1.2,[1,.6,.2],0xff8040);flare(p.x,p.y,p.z,10,0xffa060,.35);shake(.35);try{SFX.boom&&SFX.boom(p.x);}catch(e){}
  for(let i=0;i<16;i++)sparks.spawn(p.x,p.y,p.z,rnd(-4,4),rnd(-2,4),rnd(-2,3),1.7,.9,.35,.5,.5,1.4);T.st='hurt';
  fsSay('tp_hit','teo','alert','앗, 뜨거—! 괜찮아요, 괜찮아요! 스쳤어요!','Ah, hot—! I\'m fine, I\'m fine! Just a graze!',{pri:7,dur:2.4});
  setTimeout(()=>{if(T.st==='hurt'){T.st='fly';}T.push=false;},2400);}
 if(st>=31)TP.done=true;}

/* ================= 7. 서툰 조종 — 베가가 계속 가르친다 ================= */
const CO={cd:0,i:0,still:0,edge:0,said:{}};
const CO_HIT=[
 ['vega','focus','블루 스리, 맞았다. 괜찮아. 맞는 건 맞아 봐야 안다. 대신 같은 데서 두 번은 맞지 마.','Blue Three, you took one. It\'s fine. You only learn hits by taking them. Just don\'t take two in the same spot.'],
 ['vega','base','블루 스리, 조종간 너무 세게 쥐었어. 손목 힘 빼. 기체는 네가 쥐는 만큼 굳는다.','Blue Three, you\'re choking the stick. Loosen your wrist. The ship stiffens as hard as you grip.'],
 ['vega','focus','탄을 보지 말고 탄 사이를 봐. 길은 늘 비어 있는 데 있다.','Don\'t watch the rounds, watch the gaps between them. The way out is always where nothing is.'],
 ['aria','worry','조종사님의 조종 입력이 평균보다 1.8배 많습니다. …조금 덜 움직이셔도 됩니다.','Pilot, your control inputs are 1.8 times the average. ...You can move a little less.'],
 ['vega','smile','블루 스리, 또 그 자리다. 그 자리는 이제 네 자리가 아니야. 옮겨.','Blue Three, same spot again. That spot isn\'t yours anymore. Move.'],
 ['vega','base','숨 참고 있지. 숨 쉬어. 숨 참으면 손이 먼저 굳는다.','You\'re holding your breath. Breathe. Hold your breath and your hands lock up first.'],
 ['vega','focus','블루 스리, 좋아. 아까보다 반 박자 빨랐어. 그 반 박자가 살린다.','Blue Three, good. Half a beat faster than before. That half beat is what keeps you alive.']];
function coOn(){try{return FS.on&&!FSQ.on&&!FS.vegaDone&&fsMate('vega')&&fsMate('vega').st==='fly'&&state==='play';}catch(e){return false;}}
function coSay(L,id){fsSay(id,L[0],L[1],L[2],L[3],{pri:5,dur:4});CO.cd=9;}
{const _h=hurt;hurt=function(){const s0=P.shield;const r=_h.apply(this,arguments);try{if(P.shield<s0&&coOn()&&CO.cd<=0&&CO.i<CO_HIT.length){coSay(CO_HIT[CO.i],'co'+CO.i);CO.i++;}}catch(e){}return r;};}
function coTick(d){if(CO.cd>0)CO.cd-=d;if(!coOn())return;
 const mv=Math.hypot(P.vx||0,P.vy||0);CO.still=mv<.6?CO.still+d:0;if(Math.abs(P.x)>BX-.6)CO.edge+=d;else CO.edge=0;
 if(CO.cd<=0&&CO.still>3.5&&!CO.said.still&&ebs.some(b=>b.on)){CO.said.still=1;coSay(['vega','alert','블루 스리, 멈추지 마. 멈춰 있는 건 과녁이야. 쏘고, 옮기고, 또 쏴.','Blue Three, don\'t stop. Anything still is a target. Fire, shift, fire again.'],'co_still');}
 if(CO.cd<=0&&CO.edge>2.5&&!CO.said.edge){CO.said.edge=1;coSay(['vega','focus','블루 스리, 벽에 붙지 마. 그러면 도망칠 곳이 한쪽뿐이 된다. 가운데로 와.','Blue Three, get off the wall. Hug it and you only have one way out. Come to the middle.'],'co_edge');}}

/* ================= 8. 테오: 중형기 앞에서 또 앞으로 → 격추 · 주인공 긴장 ================= */
fsTeoStart=function(){const T=fsMate('teo');if(!T||T.st!=='fly'||!mid)return;FS.teoDone=true;fsS().seen.teo=1;try{persist();}catch(e){}TP.done=true;
 const src=()=>{const w=mid&&mid.core?mid.core.wp:V3(0,3,-40);return V3(w.x,w.y,w.z);};
 fsqRun([
  {fn:()=>{fsHold(true);tsTarget=.7;T.push=true;},say:['teo','joy','중형기 코어 보여요! 지금이면 잡아요— 블루 투, 들어갑니다!','I can see its core! We can get it now— Blue Two, going in!'],dur:2.2},
  {say:['vega','alert','블루 투, 안 돼! 대형으로 돌아와!','Blue Two, no! Get back in formation!'],dur:1.5},
  {fn:()=>{tsTarget=.55;teleLine(src(),T.g.position.clone(),1.1,0xff3040,.1,null,t=>{t.b.copy(T.g.position);});},say:['aria','alert','블루 투, 조준당했습니다! 회피하세요!','Blue Two, you are being targeted! Evade!'],dur:1.25},
  {fn:()=>{const p=T.g.position,w=src();fsBeam(w,V3(p.x,p.y,p.z),0xff3040,.55,.45);explode(p.x,p.y,p.z,2.2,[1,.6,.2],0xff8040);flare(p.x,p.y,p.z,20,0xffa060,.5);shake(.9);tsTarget=.4;try{SFX.boom&&SFX.boom(p.x);}catch(e){}T.push=false;T.st='hurt';},wait:.5},
  {say:['teo','alert','맞았어요! 엔진 출력이 안 올라가요! 조종간이— 말을 안 들어요!','I\'m hit! Engine won\'t spool! The stick— it won\'t answer!']},
  {say:['vega','alert','블루 투, 탈출해.','Blue Two, eject.'],dur:1.8},
  {say:['teo','worry','아직 날 수 있어요! 한 바퀴만 더 돌면—','I can still fly! One more turn and—'],dur:2.4},
  {say:['vega','resolve','블루 투. 명령이다. 손잡이 당겨.','Blue Two. That\'s an order. Pull the handle.'],dur:2.4},
  {fn:()=>fsTeoEject(T),hide:1,wait:1.4},
  {say:['teo','smile','…종이별이 먼저 나갔어요. 길 안내는 쟤가 하겠죠.','...The paper star went first. Guess it\'s leading the way.']},
  {say:['sera','focus','탈출 포드 신호 확인. 생체 신호 정상이에요. …살아 있어요.','Escape pod beacon confirmed. Vitals normal. ...He\'s alive.']},
  {say:['luna','worry','회수선 바로 보낼게요! 블루 스리, 포드 쪽으로만 탄 안 가게 해 줘요!','Recovery boat launching now! Blue Three, just keep the fire off that pod!']},
  /* 주인공의 손이 굳는다 */
  {fn:()=>{nvStart(16);mdTo(.5);},say:['aria','alert','조종사님 심박 수 172. 조종 입력이 흔들립니다. …조종사님?','Pilot, heart rate 172. Your inputs are shaking. ...Pilot?'],dur:2.6},
  {say:['vega','focus','블루 스리. 내 목소리만 들어.','Blue Three. Just listen to my voice.'],dur:2},
  {say:['vega','base','들이마셔. …내쉬어. 테오는 살아 있다. 넌 지금 여기 있어.','Breathe in. ...And out. Teo is alive. You are here, right now.'],dur:3.6},
  {say:['vega','focus','돌아보지 마. 포드는 함대가 줍는다. 우린 저놈을 떨어뜨린다.','Don\'t look back. The fleet picks up pods. We bring that thing down.']}
 ],()=>{fsHold(false);mdTo(1);});};

/* ================= 9. 테오 이후 ~ 헬리오스 전: 정찰 결과 · 귀환 명령 · 퇴로 차단 ================= */
FS_AFTER.length=0;
FS_AFTER.push(
 [7,'vega','base','블루 스리. 이제 둘이다. 둘이면 편대가 아니라 짝이야. 내 꼬리는 네가 보고, 네 꼬리는 내가 본다.','Blue Three. Two of us now. Two isn\'t a flight, it\'s a pair. You watch my tail, I watch yours.'],
 [15,'vega','smile','아까 손 떨린 거, 부끄러워할 거 없다. 나는 첫 출격 때 조종석에 토했어. 정비사가 한 달 동안 말을 안 걸더라.','Your hands shaking back there, nothing to be ashamed of. I threw up in my cockpit on my first sortie. My mechanic didn\'t speak to me for a month.'],
 [23,'sera','doubt','관문 쪽 중력파 급증. 큰 게 넘어오고 있어요. …형상 대조 중이에요.','Gravity spike at the gate. Something big is coming through. ...Running a silhouette match.'],
 [29,'sera','alert','헬리오스급 전함이에요. 함대가 아니라… 전함 한 척이 혼자 넘어왔어요.','It\'s a Helios-class battleship. Not a fleet... one battleship, alone.'],
 [34,'raven','command','블루 편대, 정찰은 거기까지다. 기록 전송하고 즉시 귀환해라. 교전 금지.','Blue Flight, recon is over. Send the logs and return at once. Do not engage.'],
 [39,'vega','focus','블루 원 수신. 블루 스리, 귀환한다. 내 오른쪽에 붙어.','Blue One copies. Blue Three, we\'re going home. Stay on my right.'],
 [47,'aria','alert','귀환 항로에 적 차단 편대. …헬리오스가 퇴로를 막고 있습니다.','Enemy blocking flight on our return lane. ...The Helios is cutting off our retreat.'],
 [52,'vega','focus','…늦었네. 블루 스리, 저건 이길 상대가 아니야. 틈이 열리면 빠져나간다. 그게 이번 싸움의 전부다.','...Too late. Blue Three, that\'s not something we beat. When a gap opens, we slip through. That\'s the whole fight.'],
 [59,'vega','base','그리고 블루 스리. 테오 일은 네 탓이 아니야. 신병 둘을 데리고 나온 건 나다.','And Blue Three. What happened to Teo isn\'t on you. I\'m the one who brought two rookies out here.']);

/* ================= 10. 베가 — 헬리오스: SF 영화처럼 =================
   샷 구성: ① 와이드(헬리오스 거대함) ② 조종석 뒤(떨리는 시점) ③ 베가 클로즈업 ④ 측면 추적(발사·가로막기) ⑤ 불타는 베가 클로즈업
           ⑥ 어깨 너머(주인공 → 베가 → 포구) ⑦ 로우 앵글(미사일 일제 사격) ⑧ 느린 밀어 들어가기(이름) ⑨ 폭발 뒤 롱숏 */
const FSCAM154={wideH:1,cockpit:1,vegaCU:1,ots:1,lowH:1,name:1,wideAfter:1};
const CM2={t:0,last:null,pos:null,look:null};
/* 카메라는 매 프레임 기본 위치로 되돌아가려 하므로, 이 장면 동안에는 위치를 직접 지정한다.
   샷이 바뀌면 컷(즉시 전환), 샷 안에서는 천천히 흐른다. */
{const _ch=cineCamHook;cineCamHook=function(rd){try{if(FS.vq&&FS.vq.want&&FS.cam==='watch')FS.cam=FS.vq.want;}catch(e){}_ch(rd);try{if(!FS.cam||!FSCAM154[FS.cam]||!FS.vq){CM2.last=null;return;}const E=FS.vq,V=E.V,q=E.prow||fsProw();
  const cut=CM2.last!==FS.cam;if(cut){CM2.last=FS.cam;CM2.t=0;}CM2.t+=rd;const T=CM2.t;
  const vp=V&&V.g&&V.g.parent?V.g.position:V3(P.x,P.y,-5);const out=Math.sign(vp.x-P.x)||-1;let tp,tl;
  switch(FS.cam){
   case'wideH':tp=V3(P.x-out*7,P.y-3.2,20-T*.5);tl=V3(q.x,q.y+2,q.z);break;
   case'cockpit':tp=V3(P.x+.35,P.y+1.55,4.6);tl=V3(q.x*.7+P.x*.3,q.y,q.z);break;
   case'vegaCU':tp=V3(vp.x+out*(4-T*.15),vp.y+1,vp.z-5.2+T*.2);tl=V3(vp.x,vp.y+.15,vp.z+.6);break;
   case'ots':tp=V3(P.x-out*1.7,P.y+.95,4.3-T*.12);tl=V3(vp.x*.8+q.x*.2,vp.y*.8+q.y*.2,vp.z*.8+q.z*.2);break;
   case'lowH':tp=V3(vp.x+out*2.6,vp.y-3.6,vp.z+3.6);tl=V3(q.x,q.y+1.5,q.z);break;
   case'name':{const u=Math.min(1,T/10),e=u*u*(3-2*u);tp=V3(vp.x+out*(3.2-e*1.6),vp.y+.85-e*.4,vp.z-(4.6-e*2.2));tl=V3(vp.x,vp.y+.1,vp.z);break;}
   case'wideAfter':tp=V3(P.x*.5,P.y+7,26+T*.9);tl=V3(0,P.y,-26);break;}
  if(cut||!CM2.pos){CM2.pos=tp.clone();CM2.look=tl.clone();}else{const f=1-Math.exp(-rd*3);CM2.pos.lerp(tp,f);CM2.look.lerp(tl,f);}
  camPos.copy(CM2.pos);if(FS.cam==='cockpit'||NV.t>0&&FS.cam!=='name'){camPos.x+=rnd(-.05,.05);camPos.y+=rnd(-.04,.04);}lookT.copy(CM2.look);}catch(e){}};}
function vgOrb(E){const orb=glow(0xff5030,2,.95,true);orb.position.copy(E.prow);scene.add(orb);E.orb=orb;const core=glow(0xfff0e0,1,1,true);core.position.copy(E.prow);scene.add(core);E.core=core;let t=0;
 fsqFx(d=>{if(!E.orb)return false;t+=d;const s=3+Math.min(t,5)*4.4;orb.scale.setScalar(s);orb.material.opacity=.75+.25*Math.sin(t*18);core.scale.setScalar(s*.35);core.material.opacity=.8+.2*Math.sin(t*23);
  if(Math.random()<d*70){const a=rnd(0,TAU),r=rnd(7,14),q=E.prow;sparks.spawn(q.x+Math.cos(a)*r,q.y+Math.sin(a)*r,q.z+rnd(-2,2),-Math.cos(a)*r*1.7,-Math.sin(a)*r*1.7,0,1.7,.6,.4,rnd(.5,.9),.55,1.4);}});}
fsVegaStart=function(){const V=fsMate('vega');if(!V||V.st!=='fly'||!boss)return;FS.vegaDone=true;fsS().seen.vega=1;try{persist();}catch(e){}
 const E=FS.vq={V,prow:fsProw()};
 fsqRun([
  /* ① 와이드: 거대한 함수 주포가 숨을 들이마신다 */
  {fn:()=>{fsHold(true);tsTarget=.45;E.prow=fsProw();FS.lockP={x:P.x,y:P.y};FS.cam=E.want='wideH';mdTo(.35);vgOrb(E);
    E.ret=fsReticle();E.sight=fsBeam(E.prow,V3(P.x,P.y,0),0xff2020,.07,99);
    fsqFx(d=>{if(!E.sight)return false;E.sight.material.opacity=.45+.4*Math.abs(Math.sin(performance.now()*.012));placeLine(E.sight,E.prow,V3(P.x,P.y,0),.07);});
    try{SFX.charge&&SFX.charge(2.4,0,.1);SFX.alarm&&SFX.alarm();SFX.misLock&&SFX.misLock();}catch(e){}},
   say:['sera','alert','헬리오스 함수 주포 충전— 조준 대상… 블루 스리예요!','Helios prow cannon charging— target is... Blue Three!'],dur:2.4},
  /* ② 조종석 뒤: 손이 다시 굳는다 */
  {fn:()=>{FS.cam=E.want='cockpit';nvStart(9);},say:['aria','alert','조종사님, 회피하십시오! …조종 입력이 없습니다! 조종사님!','Pilot, evade! ...There is no control input! Pilot!'],dur:2.4},
  /* ③ 베가 클로즈업: 조용히 */
  {fn:()=>{FS.cam=E.want='vegaCU';mdTo(.2);},say:['vega','focus','블루 스리. 괜찮아. 손 놔도 돼.','Blue Three. It\'s all right. You can let go.'],dur:2.2},
  {say:['vega','base','들이마셔.','Breathe in.'],dur:1.6},
  {say:['vega','resolve','…내쉬어.','...And out.'],dur:1.3},
  /* ④ 측면 추적: 발사 · 가로막기 (소리가 사라진다) */
  {fn:()=>{mdTo(0);NV.t=0;E.want=null;FS.cam='side';fsFireIntercept(E);},hide:1,wait:2.7},
  /* ⑤ 불타는 베가 */
  {fn:()=>{fsqShow(null);FS.cam=E.want='vegaCU';tsTarget=.4;},say:['vega','worry','…들이마시면 쏘고, 내쉬면 피한다고 했지. 미안. 이번엔 안 피했다.','...Inhale, it fires. Exhale, you dodge. I told you that. Sorry. This time I didn\'t.'],dur:3.8},
  {fn:()=>{V.burn=true;},say:['sera','alert','블루 원 손상 92퍼센트! 사출 장치가 반응하지 않아요!','Blue One, ninety-two percent damage! The ejector isn\'t responding!']},
  /* ⑥ 어깨 너머 — 반전: 피격 0회의 진실 */
  {fn:()=>{FS.cam=E.want='ots';mdTo(.25);},say:['aria','focus','…블루 원의 피격 기록을 다시 확인했습니다. 열두 해 동안 한 번도 안 맞은 게 아닙니다.','...I have re-checked Blue One\'s damage record. It is not zero in twelve years.'],dur:3.4},
  {say:['aria','worry','편대원 대신 맞은 기록이 마흔일곱 번. 전부 본인의 「기동 실수」로 보고되어 있었습니다. …오늘이 마흔여덟 번째입니다.','Forty-seven hits taken in place of a wingman. Every one filed as her own "maneuvering error." ...Today is the forty-eighth.'],dur:5},
  {say:['raven','alert','베가. 탈출해라. 명령이다.','Vega. Eject. That is an order.'],dur:2.2},
  {say:['vega','smile','사령관님 명령은 12년 동안 늘 "돌아와라"였죠. 오늘 처음으로 못 지키네요.','For twelve years your order was always "come home," sir. Today\'s the first time I can\'t keep it.']},
  {say:['vega','focus','블루 스리, 정찰 기록 갖고 있지. 넌 그걸 들고 돌아가. 그게 임무야. 내 몫까지.','Blue Three, you have the recon log. You carry it home. That\'s the mission. Mine too.'],dur:3.8},
  /* ⑦ 로우 앵글: 잔탄 전부 포구로 */
  {fn:()=>{FS.cam=E.want='lowH';mdTo(.45);},say:['vega','focus','잔탄 전부 포구에 넣겠습니다. 앞니 좀 빼 드리죠.','Putting everything I have left down its muzzle. Let\'s knock out a few teeth.'],dur:2.4},
  {fn:()=>fsVegaSalvo(E),hide:1,wait:2.4},
  {say:['vega','base','…들어갔다. 보호막도 같이 날아갔어.','...It went in. Took the shield with it.'],dur:2.6},
  /* ⑧ 이름: 느리게 밀어 들어가는 카메라, 음악은 거의 꺼짐 */
  {fn:()=>{FS.cam=E.want='name';mdTo(.12);tsTarget=.18;},say:['vega','focus','블루 스리.','Blue Three.'],dur:1.9},
  {say:['vega','smile','규칙 기억하지. 이름은 돌아와서 부른다.','You remember the rule. Names are for when we get home.'],dur:3},
  {say:['vega','resolve','난 못 돌아가니까, 지금 부를게. {N}.','I\'m not getting home, so I\'ll say it now. {N}.'],dur:4},
  {say:['vega','smile','좋은 이름이네. 오래 써.','Good name. Wear it a long time.'],dur:3.2},
  /* ⑨ 폭발 → 롱숏 */
  {fn:()=>{const p=V.g.position.clone();E.dash=false;scene.remove(V.g);V.st='gone';fsqShow(null);tsTarget=.25;mdTo(0);
    explode(p.x,p.y,p.z,4.4,[1,.85,.7],0xffffff);for(let i=0;i<5;i++)ring(p.x,p.y,p.z,2+i*1.7,i%2?0x8fe3ff:0xffffff,.7+i*.22);flare(p.x,p.y,p.z,70,0xffe0c0,1);spawnDebris(p.x,p.y,p.z,26,3);flash(.7);shake(1.8);try{SFX.boom&&SFX.boom(0);}catch(e){}},hide:1,wait:2},
  {fn:()=>{FS.cam=E.want='wideAfter';},nar:['통신이 끊겼다. 블루 원의 불빛이 꺼졌다. 성운은 아무 일도 없었다는 듯 계속 아름다웠다.','The channel went dead. Blue One\'s light went out. The nebula went on being beautiful, as if nothing had happened.'],dur:4.8},
  {fn:()=>{mdTo(.6);},say:['raven','resolve','…블루 스리. 지금부터 네가 블루 원이다. 끝내라.','...Blue Three. As of now, you are Blue One. Finish it.'],dur:3.4}
 ],()=>{E.want=null;fsHold(false);FS.buff=true;mdTo(1);NV.t=0;try{if(E.tl&&E.tl.m)E.tl.m.visible=false;}catch(e){}
  banner(cmKo()?'호출부호 계승 · 블루 원':'CALLSIGN INHERITED · BLUE ONE',cmKo()?'헬리오스 보호막 붕괴 — 화력 +30%':'Helios shield down — firepower +30%','#8fe3ff');try{SFX.tierUp&&SFX.tierUp();}catch(e){}
  if(boss)boss.ultT=Math.max(boss.ultT||0,12);
  setTimeout(()=>{if(boss&&FS.buff)fsSay('teo_mb','teo','worry','블루 스리… 아니, 블루 원. 나 의무실이야. 편대장님 신호가 안 잡혀. …부탁이야. 끝내 줘.','Blue Three... no, Blue One. I\'m in medbay. I can\'t raise the Major. ...Please. Finish it.',{pri:7,dur:4.8});},5500);});};

/* ================= 11. 이야기 탭 다시 보기 ================= */
fsTeoScript=function(){return[
 fS('teo','joy','중형기 코어 보여요! 지금이면 잡아요— 블루 투, 들어갑니다!','I can see its core! We can get it now— Blue Two, going in!'),
 fR('vega','alert','블루 투, 안 돼! 대형으로 돌아와!','Blue Two, no! Get back in formation!'),
 fS('aria','alert','블루 투, 조준당했습니다! 회피하세요!','Blue Two, you are being targeted! Evade!'),
 fS('teo','alert','맞았어요! 엔진 출력이 안 올라가요! 조종간이— 말을 안 들어요!','I\'m hit! Engine won\'t spool! The stick— it won\'t answer!'),
 fR('vega','alert','블루 투, 탈출해.','Blue Two, eject.'),
 fS('teo','worry','아직 날 수 있어요! 한 바퀴만 더 돌면—','I can still fly! One more turn and—'),
 fR('vega','resolve','블루 투. 명령이다. 손잡이 당겨.','Blue Two. That\'s an order. Pull the handle.'),
 fN('조종석 덮개가 날아갔다. 종이별 하나가 먼저 빠져나가 성운 속으로 사라졌고, 그 뒤를 탈출 포드가 따랐다.','The canopy blew. A paper star slipped out first and vanished into the nebula. The escape pod followed.'),
 fS('teo','smile','…종이별이 먼저 나갔어요. 길 안내는 쟤가 하겠죠.','...The paper star went first. Guess it\'s leading the way.'),
 fS('sera','focus','탈출 포드 신호 확인. 생체 신호 정상이에요. …살아 있어요.','Escape pod beacon confirmed. Vitals normal. ...He\'s alive.'),
 fS('aria','alert','조종사님 심박 수 172. 조종 입력이 흔들립니다. …조종사님?','Pilot, heart rate 172. Your inputs are shaking. ...Pilot?'),
 fR('vega','focus','블루 스리. 내 목소리만 들어.','Blue Three. Just listen to my voice.'),
 fR('vega','base','들이마셔. …내쉬어. 테오는 살아 있다. 넌 지금 여기 있어.','Breathe in. ...And out. Teo is alive. You are here, right now.'),
 fR('vega','focus','돌아보지 마. 포드는 함대가 줍는다. 우린 저놈을 떨어뜨린다.','Don\'t look back. The fleet picks up pods. We bring that thing down.')];};
fsVegaScript=function(){return[
 fS('sera','alert','헬리오스 함수 주포 충전— 조준 대상… 블루 스리예요!','Helios prow cannon charging— target is... Blue Three!'),
 fS('aria','alert','조종사님, 회피하십시오! …조종 입력이 없습니다! 조종사님!','Pilot, evade! ...There is no control input! Pilot!'),
 fR('vega','focus','블루 스리. 괜찮아. 손 놔도 돼.','Blue Three. It\'s all right. You can let go.'),
 fR('vega','base','들이마셔.','Breathe in.'),
 fR('vega','resolve','…내쉬어.','...And out.'),
 fN('헬리오스의 함수 주포가 숨을 내쉬었다. 그 앞에, 블루 원이 있었다.','Helios\'s prow cannon breathed out. Blue One was in front of it.'),
 fR('vega','worry','…들이마시면 쏘고, 내쉬면 피한다고 했지. 미안. 이번엔 안 피했다.','...Inhale, it fires. Exhale, you dodge. I told you that. Sorry. This time I didn\'t.'),
 fS('sera','alert','블루 원 손상 92퍼센트! 사출 장치가 반응하지 않아요!','Blue One, ninety-two percent damage! The ejector isn\'t responding!'),
 fS('aria','focus','…블루 원의 피격 기록을 다시 확인했습니다. 열두 해 동안 한 번도 안 맞은 게 아닙니다.','...I have re-checked Blue One\'s damage record. It is not zero in twelve years.'),
 fS('aria','worry','편대원 대신 맞은 기록이 마흔일곱 번. 전부 본인의 「기동 실수」로 보고되어 있었습니다. …오늘이 마흔여덟 번째입니다.','Forty-seven hits taken in place of a wingman. Every one filed as her own "maneuvering error." ...Today is the forty-eighth.'),
 fS('raven','alert','베가. 탈출해라. 명령이다.','Vega. Eject. That is an order.'),
 fR('vega','smile','사령관님 명령은 12년 동안 늘 "돌아와라"였죠. 오늘 처음으로 못 지키네요.','For twelve years your order was always "come home," sir. Today\'s the first time I can\'t keep it.'),
 fR('vega','focus','블루 스리, 정찰 기록 갖고 있지. 넌 그걸 들고 돌아가. 그게 임무야. 내 몫까지.','Blue Three, you have the recon log. You carry it home. That\'s the mission. Mine too.'),
 fR('vega','focus','잔탄 전부 포구에 넣겠습니다. 앞니 좀 빼 드리죠.','Putting everything I have left down its muzzle. Let\'s knock out a few teeth.'),
 fR('vega','focus','블루 스리.','Blue Three.'),
 fR('vega','smile','규칙 기억하지. 이름은 돌아와서 부른다.','You remember the rule. Names are for when we get home.'),
 fR('vega','resolve','난 못 돌아가니까, 지금 부를게. {N}.','I\'m not getting home, so I\'ll say it now. {N}.'),
 fR('vega','smile','좋은 이름이네. 오래 써.','Good name. Wear it a long time.'),
 fN('통신이 끊겼다. 블루 원의 불빛이 꺼졌다. 성운은 아무 일도 없었다는 듯 계속 아름다웠다.','The channel went dead. Blue One\'s light went out. The nebula went on being beautiful, as if nothing had happened.'),
 fS('raven','resolve','…블루 스리. 지금부터 네가 블루 원이다. 끝내라.','...Blue Three. As of now, you are Blue One. Finish it.')];};

/* ================= 매 프레임 ================= */
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);
 try{MD.k+=(MD.to-MD.k)*Math.min(1,(performance.now()-(MD.lt||performance.now()))/1000*2.2);MD.lt=performance.now();}catch(e){}
 try{if(play){tpTick();coTick(d);}nvTick(d);}catch(e){console.warn('story154',e);}};}
{const _cw=clearWorld;clearWorld=function(){NV.t=0;MD.to=1;MD.k=1;TP.on=TP.done=TP.hit=false;CO.i=0;CO.cd=0;CO.said={};try{NV.el.style.opacity=0;}catch(e){}return _cw.apply(this,arguments);};}
window.__armada.story154={NV,MD,TP,CO,SQ};
