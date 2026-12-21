/* v32.4 — 윙맨 유대 · 이야기 · 강화 · 대화 보강 + 과금 요소
   [유대] 테오·마야와 함께 격추하고 함께 출격을 마칠수록 유대가 쌓여 다섯 단계까지 오른다.
     · 단계마다 효과가 열리고(합류 시간 · 보스 피해 · 받는 피해 감소 · 이탈 때 보급), 1·3·5단계에서 유대 이야기가 한 편씩 열린다
     · 테오: 종이별 서른한 개 → 차석의 속도 → 달걀 내기 / 마야: 팬케이크의 이름 → 왼쪽 자리 → 깨우지 말 것, 그 뒤
   [강화] 테오 「연계 사격」(함께 비행 중 보스·중간 보스 피해 +) · 마야 「응급 보급」(이탈할 때 실드 회복)
   [대화] 성격이 드러나는 잡담 여덟 줄 + 새 구역 두 곳에서의 한마디
   [과금] 함대 성장 기금 · 블루 편대 후원 팩 · 크리스탈 강화 「편대 모듈」 두 종 · 아마다 패스에 유대 경험치 +50% */
'use strict';
const W2U=s=>{try{return tr(s);}catch(e){return s;}};
const BOND_XP=[0,40,110,220,380,600];
const BOND_N=['낯선 편대','등을 맡긴 사이','같은 박자','서로의 귀환','이름을 부르는 사이','한 편대'];
const BOND_PERK={teo:['합류 시간 +3초','함께 비행 중 보스 피해 +6%','합류 시간 +6초','함께 비행 중 보스 피해 +12%','이중주: 테오가 이탈할 때 폭탄 1발 보급'],
 maya:['합류 시간 +3초','함께 비행 중 받는 피해 -8%','합류 시간 +6초','함께 비행 중 받는 피해 -15%','방패: 마야가 이탈할 때 실드 40% 회복']};
function bdSv(){save.bond=save.bond||{};for(const k of['teo','maya'])save.bond[k]=Object.assign({xp:0,lv:0},save.bond[k]||{});return save.bond;}
const bdLv=k=>{try{return bdSv()[k].lv||0;}catch(e){return 0;}};
const w2Pass=()=>{try{return typeof passOn==='function'&&passOn();}catch(e){return false;}};
const w2Cup=k=>{try{return save.cup&&save.cup[k]||0;}catch(e){return 0;}};
function bdAdd(k,n,quiet,raw){const b=bdSv()[k];const mul=raw?1:(w2Pass()?1.5:1)*(1+.25*w2Cup('cBond'));b.xp=Math.round((b.xp+n*mul)*10)/10;let lv=0;for(let i=0;i<BOND_XP.length;i++)if(b.xp>=BOND_XP[i])lv=i;
 if(lv>b.lv){b.lv=lv;if(!quiet)setTimeout(()=>{try{banner(W2U('유대 단계 상승'),W2U(k==='teo'?'블루 투 · 테오':'블루 포 · 마야')+' · '+W2U(BOND_N[lv]),k==='teo'?'#ffd36a':'#ff6fb8');SFX.good&&SFX.good();}catch(e){}
    if(lv===1||lv===3||lv===5)setTimeout(()=>{try{toast(W2U('새 유대 이야기가 열렸어요. 격납고의 강화에서 볼 수 있어요'));}catch(e){}},2600);},900);}
 try{persist();}catch(e){}}
const bdDurBonus=k=>(bdLv(k)>=3?6:bdLv(k)>=1?3:0)+3*w2Cup('cWing')+(save.buys&&save.buys.wingpack?5:0);
/* ---------- 새 강화 항목 ---------- */
try{TEO_UPG.push({k:'duo',n:['연계 사격','Linked Fire'],max:3,c:l=>[5000,11000,18000][l],d:l=>(cmKo()?'함께 비행 중 보스·중간 보스 피해 +':'Boss damage while flying together +')+(l*5)+'%'});
 MY_UPG.push({k:'aid',n:['응급 보급','Field Resupply'],max:3,c:l=>[5000,11000,18000][l],d:l=>(cmKo()?'마야가 이탈할 때 실드 +':'Shield restored when Maya leaves +')+([0,12,20,28][l])+'%'});}catch(e){console.warn('w2 upg',e);}
{const _t=teoSv;teoSv=function(){const s=_t.apply(this,arguments);if(s.lv.duo===undefined)s.lv.duo=0;return s;};const _m=mySv;mySv=function(){const s=_m.apply(this,arguments);if(s.lv.aid===undefined)s.lv.aid=0;return s;};}
/* ---------- 효과 연결 ---------- */
{const _ts=teoSpawn;teoSpawn=function(){const r=_ts.apply(this,arguments);try{TEO.dur+=bdDurBonus('teo');TEO.w2={sec:0};}catch(e){}return r;};
 const _ms=mySpawn;mySpawn=function(){const r=_ms.apply(this,arguments);try{MY.dur+=bdDurBonus('maya');MY.w2={sec:0};}catch(e){}return r;};
 const _tk=teoOnKill;teoOnKill=function(){const r=_tk.apply(this,arguments);try{bdAdd('teo',1);}catch(e){}return r;};
 const _mk=myOnKill;myOnKill=function(){const r=_mk.apply(this,arguments);try{bdAdd('maya',1);}catch(e){}return r;};
 const _tl=teoLeave;teoLeave=function(kind){const m=TEO.m,was=m&&m.st;const r=_tl.apply(this,arguments);try{if(was==='fly'&&TEO.m&&TEO.m.st==='leave'){bdAdd('teo',kind==='hurt'?4:8);
    if(kind!=='hurt'&&bdLv('teo')>=5&&run&&!run.w2Bomb){run.w2Bomb=1;P.bombs=(P.bombs||0)+1;toast(W2U('이중주: 테오가 폭탄 1발을 넘겨 주었어요'));}}}catch(e){}return r;};
 const _ml=myLeave;myLeave=function(kind){const m=MY.m,was=m&&m.st;const r=_ml.apply(this,arguments);try{if(was==='fly'&&MY.m&&MY.m.st==='leave'){bdAdd('maya',kind==='hurt'?4:8);
    const aid=[0,.12,.2,.28][mySv().lv.aid||0]+(kind!=='hurt'&&bdLv('maya')>=5?.4:0);if(aid>0&&P.alive){P.shield=Math.min(P.maxShield,P.shield+P.maxShield*aid);toast(W2U('마야가 실드를 채워 주고 떠났어요'));try{ring(P.x,P.y,0,3,0xff6fb8,.6);}catch(e){}}}}catch(e){}return r;};
 const _dt=damageTarget;damageTarget=function(t,dmg){try{if(TEO.m&&TEO.m.st==='fly'){const k=(bdLv('teo')>=4?.12:bdLv('teo')>=2?.06:0)+.05*(teoSv().lv.duo||0);if(k)arguments[1]=dmg*(1+k);}}catch(e){}return _dt.apply(this,arguments);};
 const _h=hurt;hurt=function(dmg){try{if(MY.m&&MY.m.st==='fly'){const k=bdLv('maya')>=4?.15:bdLv('maya')>=2?.08:0;if(k)arguments[0]=dmg*(1-k);}}catch(e){}return _h.apply(this,arguments);};}
/* ---------- 대화: 성격이 드러나는 잡담 ---------- */
try{TEO_CHAT.push(
 ['worry','방금 적기 조종사랑 눈이 마주친 것 같아. 걔도 무서워 보이더라. …그래서 내가 먼저 쐈어. 미안하다고 하면서.','I think I just locked eyes with that pilot. He looked scared too. ...So I fired first. Saying sorry while I did.'],
 ['smile','나 말이 많지? 무전이 조용하면 내 심장 소리가 들려서 그래. 그게 진짜 시끄럽거든.','I talk a lot, right? When the radio goes quiet I can hear my own heart. And that thing is loud.'],
 ['base','루나가 내 기체에 낙서해 놨어. 「천천히 와도 됨」. 스피드형한테 할 말이냐고. …안 지웠어.','Luna scribbled on my hull. "You may come home slowly." Who writes that on a speed ship? ...I left it there.'],
 ['focus','너, 왼쪽으로 꺾기 전에 어깨가 먼저 움직이는 거 알아? 사관학교 때부터 그랬어. 그래서 내가 네 왼쪽에 있는 거야.','You know your shoulder moves before you break left? Did it back at the academy too. That is why I fly on your left.']);
 MY_CHAT.push(
 ['joy','아침에 세라가 커피를 줬어요. 「늦지 않은 기념」이래요. 나 이제 기념받는 사람이에요!','Sera handed me a coffee this morning. "To celebrate being on time," she said. I am someone people celebrate now!'],
 ['base','포탄마다 이름을 써 둬요. 오늘 건 「일찍 일어난 벌」. 누구 벌인지는 저쪽이 알겠죠.','I write a name on every shell. Today\'s is "The price of waking up early." The other side can work out whose price.'],
 ['smile','테오 소위는 무서우면 말이 많아지고, 나는 무서우면 대포가 커져요. 블루 스리는요? …아, 조용해지는구나.','Ensign Teo talks more when he is scared. My guns get bigger when I am. And you, Blue Three? ...Ah. You go quiet.'],
 ['worry','가끔 왼쪽이 통째로 깜깜해요. 그럴 땐 블루 스리 엔진 소리를 들어요. 그게 내 왼쪽 눈이에요.','Sometimes my whole left side goes dark. Then I listen for your engine, Blue Three. That is my left eye.']);}catch(e){console.warn('w2 chat',e);}
const W2_SEC={archive:{teo:['worry','석판에 적힌 거, 전부 조종사 이름이야. …내 이름 칸은 비워 뒀으면 좋겠다. 아주 오래.','Those slabs are all pilots\' names. ...I hope they keep my line blank. For a very long time.'],
  maya:['smile','도서관에서는 조용히 하랬는데. …대포는 조용히 못 쏘는데 어떡하죠?','They say to keep quiet in a library. ...What do I do? My guns do not have a quiet setting.']},
 mirror:{teo:['base','바다에 우리가 비쳐. 편대가 두 배야. …저 아래 편대는 아직 넷이네.','The sea is reflecting us. Twice the flight. ...The flight down there still has four.'],
  maya:['joy','달이 두 개예요? 내 눈이 이상한 건가… 아, 진짜 두 개구나. 다행이다!','Two moons? Is it my eye again... oh, there really are two. What a relief!']}};
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex.apply(this,arguments);try{if(!play||boss||mid)return;const sk=sector===SECTORS.archive?'archive':sector===SECTORS.mirror?'mirror':null;if(!sk)return;
   if(TEO.m&&TEO.m.st==='fly'&&TEO.t>11&&TEO.w2&&!TEO.w2.sec){TEO.w2.sec=1;const L=W2_SEC[sk].teo;tL('teo',L[0],L[1],L[2],{id:'sec_'+sk,pri:6,dur:5});}
   if(MY.m&&MY.m.st==='fly'&&MY.t>11&&MY.w2&&!MY.w2.sec){MY.w2.sec=1;const L=W2_SEC[sk].maya;mL('maya',L[0],L[1],L[2],{id:'sec_'+sk,pri:6,dur:5});}}catch(e){}};}
/* ---------- 유대 이야기 ---------- */
const w2Bg=()=>{try{return[FS_BG('fs1_launch')||'hangar'];}catch(e){return['hangar'];}};
const W2_EP=[
 {id:'bd_teo1',w:'teo',lv:1,t:['종이별 서른한 개','Thirty-One Paper Stars'],S:()=>[
  fN('격납고 구석, 테오의 사물함 문 안쪽에는 종이별이 줄지어 붙어 있었다. 출격 한 번에 하나씩.','In a corner of the hangar, paper stars lined the inside of Teo\'s locker door. One for every sortie.'),
  fS('teo','smile','누나가 그랬어. 무서울 때마다 하나씩 접으래. 그럼 손이 바빠서 덜 떨린대.','My sister told me to fold one every time I get scared. Busy hands shake less, she says.'),
  fS('teo','joy','근데 나는 접는 속도보다 무서워지는 속도가 더 빨라. 그래서 스피드형인가 봐.','Trouble is, I get scared faster than I can fold. Maybe that is why they gave me the speed ship.'),
  fS('luna','worry','테오 소위님, 별이 너무 많아서 사물함 문이 안 닫혀요.','Ensign Teo, there are so many stars your locker will not shut.'),
  fS('teo','worry','닫히면 안 돼. 닫히면 다 접은 거잖아. …다 접으면, 더 접을 이유가 없어지는 거고.','It must not shut. Shut means I am done folding. ...And done folding means no reason left to fold.'),
  fN('그는 웃으면서 별 하나를 내 손에 올려놓았다. 접힌 자리마다 손톱자국이 남아 있었다.','He laughed and set one star in my palm. Every crease still carried the mark of a fingernail.')]},
 {id:'bd_teo2',w:'teo',lv:3,t:['차석의 속도','The Speed of Second Place'],S:()=>[
  fN('모의 비행실 기록판 맨 위에는 아직도 내 이름이, 바로 그 아래에는 테오의 이름이 있었다.','At the top of the simulator board my name still stood. Directly beneath it, Teo\'s.'),
  fS('teo','focus','솔직히 말할게. 사관학교 내내 네 등만 보고 날았어. 그래서 빨라진 거야. 따라잡으려고.','I will be honest. All through the academy I flew staring at your back. That is how I got fast. Chasing it.'),
  fS('teo','base','근데 편대장님이 그랬어. 빠른 놈은 먼저 도착하는 놈이 아니라, 늦은 사람한테 먼저 돌아가는 놈이라고.','But the Major said a fast pilot is not the one who arrives first. It is the one who gets back first to whoever fell behind.'),
  fS('teo','smile','그날부터 나는 앞으로 안 날아. 네 쪽으로 날아. 해 보니까 방향이 다르더라, 그게.','Since that day I do not fly forward. I fly toward you. Turns out those are different directions.'),
  fS('sera','base','…블루 투의 선회 기록이 지난달보다 빨라졌어요. 전부 블루 스리 쪽으로 꺾은 기록이에요.','...Blue Two\'s turn times are faster than last month. Every one of them is a turn toward Blue Three.'),
  fS('teo','joy','봐, 분석관이 증명했어. 나 이제 차석 아니야. 네 쪽으로는 내가 수석이야.','See? The analyst proved it. I am not second anymore. Toward you, I graduate first.')]},
 {id:'bd_teo3',w:'teo',lv:5,t:['달걀 내기','The Egg Bet'],S:()=>[
  fN('새벽 식당. 테오가 접시를 내려놓았다. 진짜 달걀이었다. 함대에서 가장 구하기 어렵다는.','The mess hall before dawn. Teo set down the plates. Real eggs. The hardest thing to find in the whole fleet.'),
  fS('teo','smile','편대장님이랑 한 내기, 기억나? 무사히 돌아오면 진짜 달걀. 나 그거 한 번도 못 이겼어.','Remember the bet with the Major? Real eggs for whoever makes it home. I never won it. Not once.'),
  fS('teo','worry','편대장님이 매번 먼저 돌아와 있었거든. 식당 불 켜 놓고. 접시는 늘 세 개였어.','She was always back before us. Lights on in the mess hall. Always three plates.'),
  fS('teo','resolve','오늘은 내가 먼저 왔어. 처음으로. …그래서 알았어. 이기는 사람이 제일 오래 기다리는 거더라.','Today I got here first. First time ever. ...And now I know. The one who wins is the one who waits longest.'),
  fN('접시는 세 개였다. 하나는 아무도 손대지 않았다. 다 식을 때까지, 우리는 그 접시 이야기를 하지 않았다.','There were three plates. Nobody touched the third. Until it went cold, neither of us said a word about it.'),
  fS('teo','smile','다음 내기는 너랑 할래. 조건은 같아. 무사히 돌아오기. 지는 사람은… 없는 걸로 하자.','The next bet is with you. Same terms. Make it home. And the loser... let us say there is not one.')]},
 {id:'bd_maya1',w:'maya',lv:1,t:['팬케이크의 이름','The Name of Pancake'],S:()=>[
  fN('정비 구역. 마야는 찌그러진 착륙 다리를 손수건으로 닦고 있었다. 다친 무릎을 닦아 주듯이.','The maintenance bay. Maya was wiping a dented landing strut with her handkerchief, the way one tends a scraped knee.'),
  fS('maya','smile','다들 내가 덜렁대서 그런 줄 알죠? 반은 맞아요. 나머지 반은, 내가 얘를 믿어서 그래요.','Everyone thinks it is because I am clumsy, right? Half true. The other half is that I trust her.'),
  fS('maya','joy','얘는 무거워서 넘어져도 안 부서져요. 그러니까 나는 마음 놓고 넘어질 수 있어요. 좋은 친구죠?','She is heavy, so she does not break when she falls. Which means I get to fall without worrying. Good friend, right?'),
  fS('luna','worry','좋은 친구는 맞는데, 고치는 사람 생각도 좀 해 줘요…','A good friend, sure, but spare a thought for whoever repairs her...'),
  fS('maya','base','루나, 내가 내릴 때마다 제일 먼저 뛰어오는 게 너잖아. 그래서 나, 일부러 네 쪽으로 내려.','Luna, you are always the first one running when I come down. So I land toward you. On purpose.'),
  fN('루나는 대답 대신 렌치를 떨어뜨렸다. 마야는 그 소리가 제일 좋은 대답이라는 듯 웃었다.','Luna answered by dropping her wrench. Maya smiled as though no answer could have been better.')]},
 {id:'bd_maya2',w:'maya',lv:3,t:['왼쪽 자리','The Seat on the Left'],S:()=>[
  fN('브리핑실에서 마야는 늘 내 오른쪽에 앉는다. 처음에는 우연인 줄 알았다.','In the briefing room Maya always sits on my right. At first I took it for chance.'),
  fS('maya','base','왼쪽 눈으로는 거리가 안 보여요. 그래서 믿는 사람을 왼쪽에 둬요. 안 보이는 쪽을 맡기는 거예요.','My left eye cannot judge distance. So I keep someone I trust on my left. I hand them the side I cannot see.'),
  fS('maya','smile','처음엔 벽을 뒀어요. 벽은 안 움직이니까. 근데 벽은 내가 넘어져도 안 잡아 주더라고요.','At first I kept a wall there. Walls do not move. But a wall never caught me when I fell, either.'),
  fS('raven','base','블루 포. 다음 출격 대형이다. 네 왼쪽은 블루 스리로 편성했다. 이의 있나.','Blue Four. Formation for the next sortie. I have put Blue Three on your left. Objections?'),
  fS('maya','joy','없어요! …사령관님, 그거 제가 부탁하려던 건데. 어떻게 아셨어요?','None! ...Commander, I was about to ask for exactly that. How did you know?'),
  fS('raven','base','명단은 내가 짠다. 누가 누구 쪽으로 기우는지는, 삼십 년을 보면 안다.','I write the rosters. Watch for thirty years and you learn who leans toward whom.')]},
 {id:'bd_maya3',w:'maya',lv:5,t:['깨우지 말 것, 그 뒤','Do Not Wake Her, and After'],S:()=>[
  fN('마야가 지갑에서 접힌 종이를 꺼냈다. 베가 소령의 출격 명단. 마야의 이름 옆에는 한 줄이 적혀 있었다.','Maya drew a folded page from her wallet. Major Vega\'s sortie roster. Beside Maya\'s name, a single line.'),
  fS('maya','base','「깨우지 말 것」. 그날 나는 늦잠을 잤고, 소령님은 나를 안 깨웠어요. 그래서 내가 여기 있어요.','"Do not wake her." I overslept that day, and the Major let me. That is why I am standing here.'),
  fS('maya','worry','오래 생각했어요. 벌이었을까, 봐준 걸까. 답을 못 찾아서 그냥 대포를 더 큰 걸로 바꿨어요.','I thought about it for a long time. Punishment, or mercy? I never found the answer, so I just fitted a bigger gun.'),
  fS('maya','resolve','근데 이제 알 것 같아요. 그건 명령이 아니라 부탁이었어요. 남은 사람들을 부탁한다는.','But I think I see it now. It was not an order. It was a request. Look after the ones who are left.'),
  fN('그녀는 명단 뒷면에 무언가를 적어 내게 보여 주었다. 「블루 스리: 깨워 줄 것. 매일.」','She wrote something on the back of the roster and showed me. "Blue Three: wake me. Every day."'),
  fS('maya','joy','내일 아침부터예요. 나 못 일어나면 책임져요. 방패가 늦잠 자면 큰일이잖아요!','Starting tomorrow morning. If I do not get up, that is on you. A shield cannot go oversleeping!')]}];
try{if(typeof CS_EPS!=='undefined')for(const E of W2_EP){const bg=w2Bg();CS_EPS.push({id:E.id,kk:'WING BOND',bg,w:(typeof CREW!=='undefined'&&CREW[E.w])?E.w:'luna',get t(){const L=(typeof I18N!=='undefined'&&I18N.lang)||'ko';return[E.t[0],L==='en'||L==='ko'?E.t[1]:W2U(E.t[0])];},need:()=>bdLv(E.w)>=E.lv,hint:[(E.w==='teo'?'테오':'마야')+' 유대 '+['','한','두','세','네','다섯'][E.lv]+' 단계',(E.w==='teo'?'Teo':'Maya')+' bond stage '+['','one','two','three','four','five'][E.lv]],get S(){return E.S();}});}}catch(e){console.warn('w2 ep',e);}
/* ---------- 격납고: 유대 패널 ---------- */
(function(){const st=document.createElement('style');st.textContent=`
#hangar:not([hidden])~#epChip{display:none!important}
#hgBody .bdP{margin:10px 0 12px;padding:12px 14px;border-radius:12px;border:1px solid rgba(255,211,106,.35);background:linear-gradient(135deg,rgba(255,211,106,.1),rgba(10,14,30,.4))}
#hgBody .bdP.m{border-color:rgba(255,111,184,.4);background:linear-gradient(135deg,rgba(255,111,184,.12),rgba(10,14,30,.4))}
#hgBody .bdP .bdH{display:flex;justify-content:space-between;align-items:baseline;gap:8px;flex-wrap:wrap}#hgBody .bdP .bdH b{font:800 14px "Noto Sans KR",sans-serif;color:#fff0cc}#hgBody .bdP.m .bdH b{color:#ffe0ee}
#hgBody .bdP .bdH span{font:600 11px ui-monospace,monospace;color:#b9c6da}
#hgBody .bdP .bdB{height:6px;border-radius:4px;background:rgba(255,255,255,.1);margin:8px 0 10px;overflow:hidden}#hgBody .bdP .bdB i{display:block;height:100%;background:linear-gradient(90deg,#ffd36a,#ff9a3a)}#hgBody .bdP.m .bdB i{background:linear-gradient(90deg,#ff9fd0,#ff3f7a)}
#hgBody .bdP ol{margin:0 0 10px;padding:0;list-style:none;display:grid;gap:4px}#hgBody .bdP li{font:500 12px/1.45 "Noto Sans KR",sans-serif;color:#7f8ca3;display:flex;gap:8px}#hgBody .bdP li.on{color:#e9f2ff}#hgBody .bdP li u{text-decoration:none;font:700 10.5px ui-monospace,monospace;min-width:30px;color:inherit;opacity:.8}
#hgBody .bdP .bdE{display:flex;gap:8px;flex-wrap:wrap}#hgBody .bdP .bdE button{flex:1 1 150px;min-height:40px;padding:8px 10px;border-radius:9px;border:1px solid rgba(255,255,255,.22);background:rgba(8,12,26,.6);color:#eaf2ff;font:700 12px "Noto Sans KR",sans-serif;text-align:left}
#hgBody .bdP .bdE button[disabled]{opacity:.45}#hgBody .bdP .bdE button.nw{border-color:#ffd36a;box-shadow:0 0 12px rgba(255,211,106,.35)}#hgBody .bdP .bdE button small{display:block;font:500 10.5px "Noto Sans KR",sans-serif;color:#aab7cc;margin-top:2px}`;document.head.appendChild(st);})();
{const _ru=renderUpg;renderUpg=function(){const r=_ru.apply(this,arguments);try{const k=HGS.ut==='teo'?'teo':HGS.ut==='maya'?'maya':null;const el=$('hgBody');const old=el.querySelector('.bdP');if(old)old.remove();if(!k)return r;
   const b=bdSv()[k],lv=b.lv,nx=BOND_XP[Math.min(5,lv+1)],pv=BOND_XP[lv],pct=lv>=5?100:Math.max(0,Math.min(100,(b.xp-pv)/(nx-pv)*100));let seen={};try{seen=csSave().ep||{};}catch(e){}
   const perks=BOND_PERK[k].map((p,i)=>`<li class="${lv>i?'on':''}"><u>Lv ${i+1}</u><span>${W2U(p)}</span></li>`).join('');
   const eps=W2_EP.filter(E=>E.w===k).map(E=>{const ok=lv>=E.lv;return`<button type="button" ${ok?`data-bdep="${E.id}"`:'disabled'} class="${ok&&!seen[E.id]?'nw':''}">${ok?'▶ '+(cmKo()?E.t[0]:W2U(E.t[0])):'? ? ?'}<small>${ok?(seen[E.id]?W2U('다시 보기'):W2U('새 이야기')):W2U('유대')+' Lv '+E.lv}</small></button>`;}).join('');
   const html=`<div class="bdP ${k==='maya'?'m':'t'}"><div class="bdH"><b>${W2U('유대')} Lv ${lv} · ${W2U(BOND_N[lv])}</b><span>${lv>=5?'MAX':Math.floor(b.xp)+' / '+nx}</span></div><div class="bdB"><i style="width:${pct.toFixed(0)}%"></i></div><ol>${perks}</ol><div class="bdE">${eps}</div></div>`;
   const g=el.querySelector('.hgGrid');if(g)g.insertAdjacentHTML('beforebegin',html);else el.insertAdjacentHTML('beforeend',html);}catch(e){console.warn('w2 bond ui',e);}return r;};}
$('hangar').addEventListener('click',e=>{const t=e.target.closest('[data-bdep]');if(!t)return;e.stopPropagation();try{SFX.click&&SFX.click();csEpisode(t.dataset.bdep,()=>{try{renderHangar();}catch(x){}});}catch(x){console.warn('w2 ep play',x);}},true);
/* ================= 과금 요소 ================= */
const FUND_MS=[[5,300],[10,400],[15,500],[20,700],[25,900],[30,1200]];
function fundCheck(quiet){try{if(!save.fund||!save.fund.on)return 0;save.fund.got=save.fund.got||{};let n=0;for(const[m,c]of FUND_MS)if((save.maxStage||0)>=m&&!save.fund.got[m]){save.fund.got[m]=1;n+=c;}
  if(n){save.crystals=(save.crystals||0)+n;try{persist();updCry();}catch(e){}if(!quiet)try{toast(W2U('함대 성장 기금')+' · '+W2U('크리스탈')+' +'+n.toLocaleString());}catch(e){}}return n;}catch(e){return 0;}}
{const _ss=startStage;startStage=function(){const r=_ss.apply(this,arguments);try{if(run&&!run.test&&stage>(save.maxStage||0)){save.maxStage=stage;setTimeout(()=>fundCheck(),3500);}}catch(e){}return r;};}
try{SHOP_SPECIAL.push({id:'fund',kind:'fund',price:13000,name:'함대 성장 기금',desc:'스테이지 5 · 10 · 15 · 20 · 25 · 30에 처음 도달할 때마다 크리스탈 지급\n이미 도달한 구간은 구매 즉시 지급',bonus:'합계 크리스탈 4,000',once:true},
  {id:'wingpack',kind:'wingpack',price:7700,name:'블루 편대 후원 팩',desc:'크리스탈 900 · 윙맨 합류 시간 +5초 (영구)\n테오와 마야의 유대 경험치 +120',bonus:'1회 한정',once:true});
 const ps=SHOP_SPECIAL.find(x=>x.id==='pass30');if(ps&&!/유대/.test(ps.desc))ps.desc+='\n윙맨 유대 경험치 +50%';}catch(e){console.warn('w2 shop',e);}
{const _g=grant;grant=function(item){try{if(item.kind==='fund'){save.fund={on:1,got:(save.fund&&save.fund.got)||{}};fundCheck(true);}
   else if(item.kind==='wingpack'){save.crystals=(save.crystals||0)+900;bdAdd('teo',120,true,true);bdAdd('maya',120,true,true);}}catch(e){console.warn('w2 grant',e);}return _g.apply(this,arguments);};}
{const _rs=renderShop;renderShop=function(){_rs.apply(this,arguments);try{const sp=$('shopP');const fc=sp.querySelector('[data-buy="fund"]');
   if(fc&&save.fund&&save.fund.on){const got=save.fund.got||{};const row=FUND_MS.map(([m,c])=>`<span style="display:inline-block;margin:3px 6px 0 0;padding:2px 7px;border-radius:8px;font:700 10.5px ui-monospace,monospace;border:1px solid ${got[m]?'#7dffc8':'rgba(255,255,255,.25)'};color:${got[m]?'#7dffc8':'#aab7cc'}">${m} · ◆${c}${got[m]?' ✓':''}</span>`).join('');
    if(!fc.querySelector('.fdRow')){const d=document.createElement('div');d.className='fdRow';d.innerHTML=row;fc.appendChild(d);}}}catch(e){}};}
try{CUPG.push({k:'cWing',n:'편대 연료 증설',d:l=>`윙맨 합류 시간 +${l*3}초`,max:3,c:l=>260+l*180},{k:'cBond',n:'유대 기록기',d:l=>`윙맨 유대 경험치 +${l*25}%`,max:2,c:l=>300+l*240});
 CUP_CAT.push({id:'wg',n:'편대 모듈',e:'WINGMAN',col:'#ffd36a',ks:['cWing','cBond']});
 Object.assign(CUP_IC,{cWing:'<path d="M3 13l9-7 9 7-9 3z"/><path d="M12 16v4M8 20h8" opacity=".7"/>',cBond:'<path d="M8 8a4 4 0 100 8h2M16 8a4 4 0 110 8h-2"/><path d="M9 12h6"/>'});}catch(e){console.warn('w2 cup',e);}
window.__armada&&(window.__armada.w2={bdSv,bdAdd,bdLv,W2_EP,fundCheck});
