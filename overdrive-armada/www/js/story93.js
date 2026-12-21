/* v23.1 — 스토리 「THE FORGOTTEN FLEET」 10장 · 임무 지령 통신 · 보호 대상 함선 통신
   · 스토리: 장마다 승무원 대화 2~3줄 + 「항해 기록」(스토리 탭에서 다시 읽기). 조건을 채우면 한 장씩 열림
   · 임무: 임무가 생기면 담당 승무원이 통신으로 먼저 알림 — 무엇을(금색 목표 줄) · 어떻게 · 왜
   · 보호 대상: 수송선 「민들레」(다니엘) · 여객선 「아우로라」(엘레나)가 직접 통신(구조 요청·피해 보고·감사) */
'use strict';
const ST93={m:null,hp:{},done:null};
/* ================= 스토리 ================= */
CM_FLAGS.length=0;CM_FLAGS.push(
{k:'f1',t:['이름을 부르는 소리','Voices Calling Names'],
 L:[['sera','doubt',['조종사님, 이상한 신호가 잡혀요. 아군 주파수도 적 주파수도 아니에요. …누군가 이름을 부르고 있어요.','Pilot, I\'m picking up something strange. Not our frequency, not theirs. ...Someone is calling out names.']],
    ['raven','base',['잡음일 거다. 기록만 해 두고 임무에 집중하라.','Static, most likely. Log it and stay on mission.']]],
 g:['성운 항로에 들어선 지 4분 뒤, 세라가 미확인 신호를 잡았다. 암호도 좌표도 아니었다. 낮고 고른 목소리가 사람의 이름을 하나씩 읽고 있었다. 사령관은 잡음이라고 했다. 다만 그 말을 하기 전에 1초쯤 아무 말이 없었다.',
    'Four minutes into the lane, Sera caught an unidentified signal. It was neither cipher nor coordinates. A low, even voice was reading out human names, one at a time. The Commander called it static. But he was silent for a full second before he said so.']},
{k:'f2',t:['4,012개의 이름','4,012 Names'],
 L:[['sera','focus',['같은 신호가 또 잡혔어요. 이름은 모두 4,012개. 끝까지 읽으면 11초 쉬고 처음으로 돌아가요.','The same signal again. 4,012 names in all. It reaches the end, waits eleven seconds, and starts over.']],
    ['aria','worry',['4,012명이면… 함대 하나의 정원입니다.','4,012... that is the full complement of one fleet.']]],
 g:['신호는 섹터를 가리지 않고 따라왔다. 4,012개의 이름, 마지막 이름 뒤에 11초의 침묵, 그리고 다시 첫 이름. 세라는 보고서에 이렇게 적었다. "이것은 방송이 아니다. 점호다. 누군가 대답을 기다리고 있다."',
    'The signal followed us from sector to sector. 4,012 names, eleven seconds of silence after the last, then the first again. Sera wrote in her report: "This is not a broadcast. It is a roll call. Someone is waiting for an answer."']},
{k:'f3',t:['교범 제7장','Doctrine, Chapter Seven'],
 L:[['aria','focus',['사령관님, 방금 격파한 적함의 진형은 우리 교범 7장 그대로였습니다. 31년 전에 삭제된 장입니다.','Commander, that ship fought in the formation from Chapter Seven of our own doctrine. A chapter deleted thirty-one years ago.']],
    ['raven','resolve',['…우연이다. 다음 목표로 이동하라.','...Coincidence. Proceed to the next objective.']]],
 g:['아리아는 적의 움직임을 읽는 법을 낡은 교범에서 배웠다. 그래서 알아볼 수 있었다. 적 대형함이 펼친 진형은 제7장 「후퇴 없는 방어선」. 31년 전 교범에서 통째로 삭제된 장이다. 그 장을 쓴 제독의 이름도 함께 지워져 있었다.',
    'Aria learned to read enemy movement from an old manual, which is why she recognized it. The capital ship had deployed Chapter Seven, "The Line Without Retreat" — a chapter cut whole from the doctrine thirty-one years ago. The name of the admiral who wrote it was erased along with it.']},
{k:'f4',t:['질문하는 강철','Steel That Asks'],
 L:[['sera','surprise',['방금 그 공격 직전에 신호가 강해졌어요! 저 함선은 쏘기 전에 먼저 무언가를 묻고 있어요.','The signal spiked right before that attack! That ship asks something before it fires.']],
    ['sera','doubt',['우리가 대답하지 못하니까… 쏘는 거예요.','We can\'t answer... so it shoots.']]],
 g:['대형함은 주포를 쏘기 0.4초 전에 짧은 신호를 보낸다. 세라가 풀어낸 내용은 한 줄이었다. "소속을 밝혀라." 우리는 한 번도 대답하지 않았다. 대답하는 법을 아는 사람이 없었기 때문이다.',
    'A capital ship sends a short burst 0.4 seconds before its main gun fires. Sera decoded it into one line: "Identify yourself." We have never once replied. No one knew how.']},
{k:'f5',t:['손으로 쓴 글씨','Written by Hand'],
 L:[['luna','surprise',['이 장갑판, 우리 규격이에요! 그것도 31년 전 규격이요. 안쪽에 손글씨가 있어요… "집에 가면 열어 볼 것".','This armor plate is our spec! Thirty-one years old. There\'s handwriting inside... "Open when we get home."']],
    ['luna','worry',['사령관님, 이거… 적함이 아니잖아요.','Commander, this... this isn\'t an enemy ship, is it.']]],
 g:['루나가 잔해에서 건진 장갑판 안쪽에는 일련번호와 누군가의 낙서가 남아 있었다. 번호는 제1함대 보급 목록과 일치했다. 31년 전 "전원 실종"으로 기록이 닫힌 함대. 우리가 지금까지 격파해 온 것은 그 함대의 배였다.',
    'Inside the plate Luna salvaged were a serial number and a scribbled note. The number matched the supply rolls of the First Fleet — the fleet whose file was closed thirty-one years ago as "lost with all hands." The ships we have been destroying are theirs.']},
{k:'f6',t:['사령관의 침묵','The Commander\'s Silence'],
 L:[['raven','resolve',['그 장갑판은 내 방으로 가져와라. 이 일은 당분간 함교 밖으로 나가지 않는다.','Bring that plate to my quarters. For now, this does not leave the bridge.']],
    ['aria','worry',['사령관님… 알고 계셨습니까?','Commander... did you know?']],
    ['raven','base',['임무에 집중하라, 아리아.','Stay on mission, Aria.']]],
 g:['사령관은 화내지 않았다. 놀라지도 않았다. 아리아는 그게 가장 이상했다고 나중에 말했다. 그날 밤 사령관실의 불은 꺼지지 않았고, 통신 기록에는 31년 전 주파수로 보낸 호출이 한 건 남았다. 응답은 없었다.',
    'The Commander was not angry. He was not surprised either. That, Aria said later, was the strangest part. His cabin light stayed on all night, and the comm log shows one hail sent on a frequency retired thirty-one years ago. No reply.']},
{k:'f7',t:['문을 닫은 소위','The Ensign Who Closed the Door'],
 L:[['raven','resolve',['31년 전, 제1함대는 공허의 관문 너머로 들어갔다. 관문을 닫으라는 명령을 받은 건 열아홉 살짜리 소위였다.','Thirty-one years ago the First Fleet went through the Void Gate. The order to seal it behind them fell to a nineteen-year-old ensign.']],
    ['raven','base',['내가 닫았다. 4,012명이 아직 저쪽에 있을 때.','I sealed it. With 4,012 people still on the other side.']]],
 g:['레이븐은 처음으로 전부 말했다. 관문 너머에서 무언가가 오고 있었고, 제1함대는 그것을 막으러 들어갔다. 제독의 마지막 명령은 짧았다. "우리가 돌아오지 않으면 문을 닫아라." 그는 닫았다. 그리고 31년 동안 4,012개의 이름을 외웠다.',
    'For the first time Raven told all of it. Something was coming through the Gate, and the First Fleet went in to stop it. The admiral\'s last order was brief: "If we do not come back, close the door." He closed it. Then he spent thirty-one years memorizing 4,012 names.']},
{k:'f8',t:['교대 신호','The Relief Signal'],
 L:[['sera','focus',['점호 끝에 한 줄이 더 있었어요. "교대 병력은 암구호로 응답하라." 저 함대는 우리를 공격하는 게 아니에요. 방어선을 지키는 거예요.','There was one more line after the roll call: "Relief force, respond with the countersign." That fleet isn\'t attacking us. It is holding a line.']],
    ['luna','worry',['승무원도 없는 배가… 31년 동안이나요?','Ships with no crew... for thirty-one years?']]],
 g:['배에는 이제 아무도 없다. 남은 것은 마지막 명령뿐이다. "교대가 올 때까지 방어선을 지켜라." 함대는 암구호에 답하지 못하는 모든 것을 적으로 본다. 그 암구호를 아는 사람은 이제 한 명뿐이다.',
    'No one is aboard anymore. Only the last order remains: "Hold the line until relieved." The fleet treats everything that cannot give the countersign as hostile. Only one living person still knows it.']},
{k:'f9',t:['응답','The Answer'],
 L:[['raven','command',['전 채널 개방. 여기는 제7함대 사령관 레이븐. 암구호 — "등불은 꺼지지 않는다."','Open all channels. This is Raven, commanding Seventh Fleet. Countersign — "The lantern does not go out."']],
    ['sera','surprise',['…응답이 왔어요! "확인. 늦었군, 소위."','...It answered! "Confirmed. You are late, Ensign."']],
    ['aria','alert',['포문이 닫히지 않습니다! 신호는 받았지만 자동 방어가 멈추지 않습니다!','Its gun ports are still open! It heard us, but the automatic defense won\'t stand down!']]],
 g:['응답은 왔다. 그러나 포문은 닫히지 않았다. 31년 된 방어 체계는 암구호만으로 풀리지 않는다. 정지 명령은 기함만 내릴 수 있고, 그 기함은 관문 앞에 서 있다. 레이븐은 "늦었군"이라는 말을 세 번 다시 들었다.',
    'The answer came. The gun ports stayed open. A thirty-one-year-old defense grid does not unlock on a countersign alone. Only the flagship can order a stand-down, and the flagship stands at the Gate. Raven replayed the words "you are late" three times.']},
{k:'f10',t:['31년째 이상 없음','Year Thirty-One, All Quiet'],
 L:[['sera','alert',['발신원을 찾았어요. 공허의 관문 좌표예요. 그리고… 관문이 열려 있어요.','I\'ve found the source. The Void Gate. And... the Gate is open.']],
    ['raven','resolve',['닫았다. 내 손으로.','I sealed it. With my own hand.']],
    ['sera','focus',['방금 새 전문이 들어왔어요. "제1함대, 31년째 이상 없음. 교대를 요청한다."','A new message just came in. "First Fleet. Year thirty-one, all quiet. Requesting relief."']]],
 g:['관문은 열려 있었다. 누가 다시 열었는지는 아직 모른다. 분명한 것은 하나다. 제1함대는 지금도 그 앞에서 무언가를 막고 있고, 31년 만에 처음으로 교대를 요청했다. 사령관은 항로를 관문으로 잡았다. — 다음 장에서 계속',
    'The Gate was open. Who reopened it, we do not yet know. One thing is certain: the First Fleet is still out there holding something back, and for the first time in thirty-one years it has asked to be relieved. The Commander set course for the Gate. — To be continued']});
for(const F of CM_FLAGS){F.who=F.L[0][0];F.ex=F.L[0][1];F.x=F.L[0][2];}
cmFlag=function(k){const c=cmSave();if(c.flags[k])return false;const F=CM_FLAGS.find(f=>f.k===k);if(!F)return false;c.flags[k]=1;persist();
 F.L.forEach((l,i)=>cmSay('story_'+k+'_'+i,l[0],l[2],{pri:3,dur:Math.min(7.5,3.4+cmT(l[2]).length*.055),ex:l[1],cat:'story',story:true,cd:1}));
 setTimeout(()=>{try{if(state==='play')toast((cmKo()?'항해 기록 갱신 — ':'Voyage log updated — ')+(CM_FLAGS.indexOf(F)+1)+'. '+cmT(F.t),true);}catch(e){}},1200);return true;};
cmStory=function(ev){const c=cmSave(),f=c.flags,st=c.st,n=Object.keys(st.grp).length;const later=k=>setTimeout(()=>{if(state==='play'&&!boss)cmFlag(k);},9500);
 if(ev==='stage'){if(!f.f1)return later('f1');if(!f.f2&&n>=3)return later('f2');if(f.f3&&f.f5&&!f.f6)return later('f6');if(f.f7&&!f.f8&&n>=5)return later('f8');}
 if(ev==='bosskill'){if(f.f2&&!f.f3&&st.bk>=3)return void cmFlag('f3');if(f.f6&&!f.f7&&st.bk>=6)return void cmFlag('f7');if(f.f9&&!f.f10&&st.bk>=12)return void cmFlag('f10');}
 if(ev==='sig'&&f.f3&&!f.f4)return void setTimeout(()=>cmFlag('f4'),4200);
 if(ev==='fortclear'&&f.f2&&!f.f5)return void cmFlag('f5');
 if(ev==='boss'&&f.f8&&!f.f9)return void setTimeout(()=>{if(boss)cmFlag('f9');},9000);};
{const _sb=spawnBoss;spawnBoss=function(){const r=_sb.apply(this,arguments);try{if(boss&&run&&!run.test)cmStory('boss');}catch(e){}return r;};}
function cmStoryHTML(){const c=cmSave(),ko=cmKo(),T=(a,b)=>ko?a:b;const n=CM_FLAGS.filter(F=>c.flags[F.k]).length;
 const hint=[T('첫 출격에서 열립니다','Opens on your first sortie'),T('서로 다른 계열의 섹터 3곳을 방문','Visit 3 different kinds of sector'),T('보스 3기 격파','Defeat 3 bosses'),T('보스의 시그니처 공격을 목격','Witness a boss signature attack'),T('요새·잔해 계열 섹터 클리어','Clear a fortress or wreck sector'),T('3장과 5장을 연 뒤 다음 스테이지','Next stage after chapters 3 and 5'),T('보스 6기 격파','Defeat 6 bosses'),T('서로 다른 계열의 섹터 5곳을 방문','Visit 5 different kinds of sector'),T('8장을 연 뒤 보스와 조우','Meet a boss after chapter 8'),T('보스 12기 격파','Defeat 12 bosses'),T('10장을 연 뒤 「사건의 지평선」 진입','Enter the Event Horizon after chapter 10'),T('11장을 연 뒤 기함 「등불」과 조우','Meet the flagship Lantern after chapter 11'),T('12장을 연 뒤 「등불」 격파','Defeat the Lantern after chapter 12'),T('13장을 연 뒤 다른 섹터로 출격','Sortie to another sector after chapter 13'),T('14장을 연 뒤 「오로라 빙하」 진입','Enter the Aurora Glacier after chapter 14'),T('15장을 연 뒤 요새 「북극성」과 조우','Meet the fortress Polaris after chapter 15'),T('16장을 연 뒤 「북극성」 격파','Defeat Polaris after chapter 16')];
 let h=`<div class="pro"><h3>THE FORGOTTEN FLEET</h3><p>${T('31년 전, 제1함대 4,012명이 공허의 관문 너머로 사라졌다. 기록은 한 줄로 닫혔다. "전원 실종." 그리고 오늘, 누군가 그 이름들을 다시 부르기 시작했다.','Thirty-one years ago, the 4,012 souls of the First Fleet vanished beyond the Void Gate. The record was closed in one line: "Lost with all hands." Today, someone has begun calling their names again.')}</p><i>${T('항해 기록','Voyage log')} ${n} / ${CM_FLAGS.length}</i></div>`;
 CM_FLAGS.forEach((F,i)=>{if(c.flags[F.k])h+=`<div class="fl"><h4><b>${String(i+1).padStart(2,'0')}</b>${esc(cmT(F.t))}</h4><p class="g">${esc(cmT(F.g))}</p>${F.L.map(l=>`<p class="dl" style="--c:${CREW[l[0]].col}"><img src="${cmPortrait(l[0],l[1])}" alt=""><span><b>${CREW[l[0]].name}</b>${esc(cmT(l[2]))}</span></p>`).join('')}</div>`;
  else h+=`<div class="fl lk"><h4><b>${String(i+1).padStart(2,'0')}</b>? ? ?</h4><p>${T('잠긴 기록','Locked')} — ${hint[i]}</p></div>`;});return h;}
(function(){const st=document.createElement('style');st.textContent=`
#crewScr .pro{border-left:3px solid #a879ff;padding:4px 0 4px 14px;margin:0 0 16px}#crewScr .pro h3{margin:0;font:800 22px "Chakra Petch",sans-serif;letter-spacing:.18em;color:#e6dcff}#crewScr .pro p{font:500 14.5px/1.7 "Noto Serif KR","Noto Sans KR",serif;color:#d2daee;margin:6px 0 4px;max-width:46em}#crewScr .pro i{font:700 11px "Chakra Petch",sans-serif;font-style:normal;letter-spacing:.2em;color:#a879ff}
#crewScr .fl{padding:14px 16px}#crewScr .fl h4{font-size:16px;display:flex;align-items:baseline;gap:10px;margin:0 0 8px}#crewScr .fl h4 b{font:800 22px "Chakra Petch",sans-serif;color:#a879ff;opacity:.8}
#crewScr .fl p.g{font:500 14px/1.75 "Noto Serif KR","Noto Sans KR",serif;color:#dfe6f6;max-width:48em;margin:0 0 10px}
#crewScr .fl p.dl{display:flex;gap:10px;align-items:flex-start;margin:6px 0 0;padding:6px 8px;background:rgba(8,14,32,.6);border-left:2px solid var(--c);font:500 13px/1.5 "Noto Sans KR",sans-serif;max-width:48em}
#crewScr .fl p.dl img{width:34px;height:41px;object-fit:cover;object-position:50% 18%;border:1px solid var(--c);flex:none}#crewScr .fl p.dl b{display:block;font:700 10.5px "Chakra Petch",sans-serif;letter-spacing:.14em;color:var(--c)}`;document.head.appendChild(st);})();
/* ================= 임무 지령 통신 ================= */
const MS93={
 hunt:{who:'aria',ex:'focus',obj:m=>[`정예기 ${m.goal}기 격추`,`Shoot down ${m.goal} elite craft`],x:['노란 표식이 붙은 적기가 이 편대의 지휘기입니다. 떨어뜨리면 적 편대의 연계가 끊깁니다. 위치는 제가 계속 알려 드리겠습니다.','The yellow-marked craft lead this wing. Drop them and the enemy formation falls apart.'],
  ok:['지휘기를 전부 격추했습니다. 적 편대가 흩어지고 있습니다. 잘하셨습니다.','All lead craft down. The enemy wing is scattering.'],ng:['지휘기를 놓쳤습니다. 괜찮습니다, 조종사님 잘못이 아닙니다. 다음 기회에 잡으면 됩니다.','We lost the lead craft. Their formation holds. We\'ll get another chance.']},
 supply:{who:'luna',ex:'joy',obj:m=>[`보급 캡슐 ${m.goal}개 회수`,`Collect ${m.goal} supply capsules`],x:['떠내려오는 파란 캡슐에 기체를 대기만 하면 돼요! 안에 수리 부품이 들어 있어서, 모으면 실드를 고쳐 드릴 수 있어요.','Just touch the blue capsules drifting in! They hold repair parts — bring them home and I can patch your shield.'],
  ok:['전부 받았어요! 바로 실드 수리 들어갈게요!','Got them all! Starting shield repairs now!'],ng:['캡슐이 흘러가 버렸네요… 괜찮아요, 있는 부품으로 버텨 볼게요.','The capsules drifted off... It\'s okay, I\'ll make do with what we have.']},
 sat:{who:'sera',ex:'focus',obj:m=>[`통신 위성 ${m.goal}기 복구`,`Restore ${m.goal} comm satellites`],x:['위성 바로 아래에 머물러 있으면 복구 신호가 전송돼요. 이 위성이 살아나야 그 신호의 발신원을 추적할 수 있어요.','Hold position right beneath a satellite and the repair signal uploads. We need them alive to trace that signal\'s source.'],
  ok:['위성 연결 완료. 추적 범위가 넓어졌어요.','Satellites linked. Our tracking range just widened.'],ng:['위성 복구 실패예요. 추적은 다른 방법을 찾아볼게요.','Satellite repair failed. I\'ll find another way to trace it.']},
 escort:{who:'raven',ex:'command',guest:'daniel',obj:m=>['수송선 「민들레」 호위 — 내구 0이면 실패','Protect the transport Dandelion to the end'],x:['수송선에 달라붙는 적기를 먼저 격추하라. 저 배에는 전선 병원으로 가는 의약품이 실려 있다.','Kill whatever closes on the transport first. That ship carries medicine for the front-line hospital.'],
  call:['여기는 수송선 「민들레」, 조종사 다니엘! 적기가 붙었어요. 이 배엔 대포가 없거든요, 호위 좀 부탁합니다!','Transport Dandelion, pilot Daniel here! I\'ve got hostiles on me and not one gun aboard — I could use an escort!'],
  h1:['선체에 구멍이 났어요! 짐은 아직 멀쩡해요, 조금만 더요!','Hull breach! The cargo\'s still fine — just a little longer!'],h2:['엔진에 불이 붙었어요! 더는 못 버텨요!','Engine\'s on fire! I can\'t take much more!'],
  ok:['살았다! 약속한 짐은 꼭 배달할게요. 다음엔 제가 밥 살게요!','Made it! This cargo gets delivered, I promise. Dinner\'s on me next time!'],ng:['수송선 신호 소실. …임무를 계속한다.','Transport signal lost. ...Continue the mission.'],okWho:'daniel',ngWho:'raven'},
 sos:{who:'raven',ex:'command',guest:'elena',obj:m=>['여객선 「아우로라」 호위 — 내구 0이면 실패','Protect the liner Aurora'],x:['승객 312명이 타고 있다. 여객선을 노리는 해적기를 최우선으로 격추하라.','There are 312 passengers aboard. Pirate craft going for the liner are your first priority.'],
  h1:['선체 손상이 커지고 있어요! 승객들을 안쪽 구획으로 옮기는 중이에요!','Hull damage is spreading! We\'re moving passengers to the inner decks!'],h2:['더 맞으면 선체가 버티지 못해요! 제발 서둘러 주세요!','One more hit and the hull won\'t hold! Please, hurry!'],
  ok:['해적이 물러갔어요. 승객 312명 모두 무사해요. 정말 고맙습니다, 조종사님.','The pirates are pulling back. All 312 passengers are safe. Thank you, pilot. Truly.'],ng:['아우로라의 신호가 끊겼다. …기록해 둬라. 우리는 계속 간다.','Aurora\'s signal is gone. ...Log it. We go on.'],okWho:'elena',ngWho:'raven'},
 chase:{who:'sera',ex:'alert',obj:m=>['도주하는 적 연락선 격추','Shoot down the fleeing courier'],x:['저 배에 우리 함대 배치도가 실려 있어요. 뿌리는 기뢰를 피하면서 제한 시간 안에 잡아야 해요.','That ship carries our fleet deployment map. Dodge the mines it drops and bring it down before time runs out.'],
  ok:['연락선 격추 확인. 배치도는 넘어가지 않았어요.','Courier down. The deployment map never left.'],ng:['연락선이 빠져나갔어요. 함대 배치를 바꾸라고 전할게요.','The courier got away. I\'ll tell the fleet to change its deployment.']},
 nohit:{who:'aria',ex:'alert',obj:m=>[`${Math.round(m.lim)}초 동안 무피격 유지`,`Take no hits for ${Math.round(m.lim)} seconds`],x:['적이 우리 회피 패턴을 기록하고 있습니다. 한 번이라도 맞으면 그 자료가 넘어갑니다. 공격보다 회피에 집중하세요.','The enemy is recording our evasion patterns. One hit and that data is theirs. Dodge first, shoot second.'],
  ok:['무피격으로 통과했습니다. 적은 아무것도 얻지 못했습니다. 훌륭했습니다.','Clean pass. They got nothing from us.'],ng:['피격을 확인했습니다. 다치신 곳은 없습니까? 회피 패턴은 제가 다시 짜겠습니다. 걱정하지 마세요.','Hit confirmed. Part of our pattern is exposed. We\'ll change our moves next time.']},
 convoy:{who:'raven',ex:'command',obj:m=>[`적 수송선 ${m.goal}척 격파`,`Destroy ${m.goal} enemy transports`],x:['화면을 가로지르는 적 수송선이다. 놓치면 적 전선에 탄약이 들어간다. 지나가기 전에 잡아라.','Enemy transports are crossing your field. Every one that slips through feeds their front line. Stop them before they pass.'],
  ok:['수송대 차단 확인. 적 전선의 탄약이 마를 것이다.','Convoy cut. Their front line will run dry.'],ng:['수송선이 빠져나갔다. 다음 교전이 거칠어질 것이다. 대비하라.','The transports got through. The next fight will be rougher. Be ready.']},
 jammer:{who:'sera',ex:'focus',obj:m=>[`재밍 탑 ${m.goal}기 파괴`,`Destroy ${m.goal} jammer towers`],x:['재밍 탑이 함대 통신을 끊고 있어요. 모두 부숴야 지원 요청이 다시 연결돼요.','Those towers are cutting fleet comms. Break all of them and our support line reconnects.'],
  ok:['재밍 해제. 함대 통신이 돌아왔어요.','Jamming cleared. Fleet comms are back.'],ng:['재밍이 계속돼요. 당분간 지원 없이 버텨야 해요.','The jamming holds. We\'re on our own for a while.']},
 pods:{who:'elena',ex:'alert',obj:m=>[`탈출 포드 ${m.goal}개 회수`,`Recover ${m.goal} escape pods`],x:['여기는 의무관 엘레나예요. 포드마다 생존자가 타고 있어요. 기체를 대기만 하면 회수돼요. 한 명도 두고 가지 말아 주세요.','Medical officer Elena here. Every pod has a survivor inside. Just touch a pod to recover it. Please, leave no one behind.'],
  ok:['전원 회수했어요. 모두 숨이 붙어 있어요. 고마워요.','Everyone recovered, everyone breathing. Thank you.'],ng:['포드 몇 개를 놓쳤어요… 수색대를 보낼게요. 조종사님 탓이 아니에요.','We lost some pods... I\'ll send search teams. This is not on you, pilot.']}};
function ms93Order(m){const D=MS93[m.type];if(!D)return;cmSay('msn_'+m.type+'_'+(stage||0)+'_'+Math.round(clock),D.who,D.x,{pri:6,dur:7.5,ex:D.ex,cat:'mission',cd:2,mission:D.obj(m)});}
/* 조난 통신(타자기 상자)을 엘레나 통신으로 대체 */
try{m68Comm=function(lines,done){cmSay('sos_call_'+Math.round(clock),'elena',['메이데이, 메이데이! 여기는 여객선 「아우로라」, 의무관 엘레나예요. 해적 편대에게 쫓기고 있어요. 승객 312명, 엔진 출력이 떨어지고 있어요!','Mayday, mayday! Liner Aurora, medical officer Elena. Pirates are on us — 312 passengers, and our engines are failing!'],{pri:6,dur:5.2,ex:'alert',cat:'mission',cd:2});SFX.radio&&SFX.radio();
  const t0=clock;const iv=setInterval(()=>{if(state!=='play'&&state!=='pause'){clearInterval(iv);return;}if(clock-t0>=5){clearInterval(iv);done&&done();}},200);};}catch(e){}
{const _ex=extUpdate;let acc=0;extUpdate=function(d,spd,play){_ex(d,spd,play);if(!play||!run||run.test)return;acc+=d;if(acc<.3)return;acc=0;const m=run.msn;
  if(m!==ST93.m){ST93.m=m;CM.q=CM.q.filter(x=>x.cat!=='mission');ST93.hp={};ST93.ord=false;ST93.end=false;if(m&&MS93[m.type]&&MS93[m.type].call&&m.type==='escort')cmSay('esc_call_'+Math.round(clock),'daniel',MS93.escort.call,{pri:6,dur:4.6,ex:'alert',cat:'mission',cd:2});}
  if(!m)return;const D=MS93[m.type];if(!D)return;
  if(!ST93.ord&&m.phase!=='call'){ST93.ord=true;ms93Order(m);}
  if(D.guest&&!m.done){if(m.hp<55&&!ST93.hp.a){ST93.hp.a=1;cmSay('g_h1_'+Math.round(clock),D.guest,D.h1,{pri:5,dur:3.4,ex:'worry',cat:'mission',cd:2});}
   if(m.hp<25&&!ST93.hp.b){ST93.hp.b=1;cmSay('g_h2_'+Math.round(clock),D.guest,D.h2,{pri:7,dur:3.4,ex:'alert',cat:'mission',cd:2});}}
  if(m.done&&!ST93.end){ST93.end=true;const who=m.ok?(D.okWho||D.who):(D.ngWho||D.who);cmSay('msn_end_'+Math.round(clock),who,m.ok?D.ok:D.ng,{pri:5,dur:4.2,ex:m.ok?(CREW[who].ex.includes('smile')?'smile':'base'):(CREW[who].ex.includes('resolve')?'resolve':CREW[who].ex.includes('worry')?'worry':'base'),cat:'mission',cd:2});}};}
/* 통신 기록 분류에 '임무' 추가 표시는 기록 화면의 종류 목록(mission)으로 처리 */
window.__armada.st93={ST93,MS93};
