/* v28.7 — 첫 스테이지 스토리 「블루 편대 · 세 개의 불빛」
   · 첫 스테이지(성운 항로)는 블루 편대 3기가 함께 출격: 편대장 베가 소령(블루 원) · 테오 소위(블루 투) · 플레이어(블루 스리)
   · 두 동료는 실제로 옆에서 날며 적을 쏘고, 이름표와 통신으로 존재감을 가짐
   · 중간 보스전: 테오 피격 → 탈출(생존, 회수) — 「종이별」
   · 헬리오스 보스전: 함수 주포가 플레이어를 겨눈 순간 베가가 막아섬 → 전사 — 「이름은 귀환해서 부른다」
     규칙(출격 중엔 호출부호만, 이름은 귀환해서)을 지켜 온 그가 마지막에 처음으로 플레이어의 이름을 부름
     이후 플레이어가 호출부호 「블루 원」을 계승, 보호막 붕괴 + 화력 30% 상승으로 마무리
   · 보스 격파 후 에필로그 「빈 자리」 — 끝에 미확인 신호가 베가의 목소리로 "여기는 블루 원" (메아리 복선)
   · 이야기를 끝까지 보면 다음 출격부터는 일반 첫 스테이지. 중간에 격추되면 다음 출격에서 다시
   · 첫 스테이지에는 리겔이 나오지 않음(중간 보스 · 엄호 모두)
   · 그림: 베가·테오 얼굴/전신과 배경 2장은 제미나이로 그려 오면 교체 — 그 전엔 기본 초상 */
'use strict';
const FS={on:false,mates:[],ev:null,said:{},buff:false,vegaDone:false,teoDone:false,epi:false,tag:[]};
const fsS=()=>save.fs1||(save.fs1={done:0,tries:0,seen:{}});
function fsActive(){try{return !!(run&&!run.test&&stage===1&&!loop&&!fsS().done);}catch(e){return false;}}
const fsN=()=>{const n=(typeof pnGet==='function'&&pnGet())||'';return n||(cmKo()?'조종사':'Pilot');};
const fsT=p=>[String(p[0]).replace(/\{N\}/g,fsN()),String(p[1]).replace(/\{N\}/g,fsN())];

/* ---------- 인물 ---------- */
try{Object.assign(CREW,{
 vega:{name:'VEGA',role:['블루 편대장 · 소령','BLUE LEADER · MAJOR'],col:'#8FE3FF',quote:['이름은 귀환해서 부른다.','Names are for when we get home.'],
  per:['말수가 적고 건조한 농담을 한다. 출격 중엔 누구든 호출부호로만 부른다. 12년 동안 편대원을 한 명도 잃지 않았다.','Few words, dry jokes. In the air she calls everyone by callsign only. In twelve years she has never lost a wingman.'],
  bg:['레이븐이 받은 첫 번째 생도. 제7함대에서 가장 오래 비행한 편대장.','The first cadet Raven ever took on. The longest-serving flight lead in the Seventh Fleet.'],ex:['base','focus','smile','alert','resolve','worry'],guest:1},
 teo:{name:'TEO',role:['블루 투 · 소위','BLUE TWO · ENSIGN'],col:'#FFD36A',quote:['내기할래? 격추 수 적은 쪽이 공구 닦기.','Wanna bet? Fewer kills polishes the tools.'],
  per:['수다스럽고 겁이 많지만 그걸 농담으로 덮는다. 조종석에 여동생이 접어 준 종이별을 붙이고 다닌다.','Talkative and scared, and he hides it with jokes. A paper star folded by his little sister rides taped in his cockpit.'],
  bg:['플레이어와 같은 기수의 사관학교 동기. 오늘이 첫 실전.','Your academy classmate. Today is his first real sortie.'],ex:['base','joy','worry','alert','smile','focus','sad'],guest:1}});
 Object.assign(CM_LOOK,{vega:{skin:'#f6d8c4',sh:'#dfb49c',hair:'#c9d2dc',hl:'#f2f6fa',eye:'#3a8cc8',eye2:'#a8dcff',ew:8.8,eh:8.4,jaw:1},
  teo:{skin:'#f8dcc0',sh:'#e6b896',hair:'#7a4a26',hl:'#c08850',eye:'#3c8a4a',eye2:'#a8e0a0',ew:9.6,eh:11,jaw:0}});}catch(e){console.warn('fs crew',e);}

/* ---------- 대본 ---------- */
const fS=(w,e,ko,en,o)=>Object.assign({t:'say',w,e,x:fsT([ko,en])},o||{}),fR=(w,e,ko,en,o)=>fS(w,e,ko,en,Object.assign({side:'r'},o||{})),fN=(ko,en,bg)=>{const b={t:'nar',x:fsT([ko,en])};if(bg)b.bg=bg;return b;};
const FS_BG=k=>(window.CINE_BG&&CINE_BG[k])?k:null;
function fsLaunch(){return[
 {t:'card',bg:FS_BG('fs1_launch')||'hangar',k:['T-MINUS 4 MIN','T-MINUS 4 MIN'],h:['세 개의 불빛','Three Lights'],s:['블루 편대 · 출격 대기','BLUE FLIGHT · STANDING BY'],d:3000},
 fN('출격 4분 전. 격납고에는 출격 직전에만 들리는 소리가 있다. 냉각수 빠지는 소리, 헬멧 잠금쇠 물리는 소리, 그리고 누군가 애써 하는 농담.','Four minutes to launch. A hangar has sounds you only hear right before a sortie. Coolant draining. Helmet latches biting. And someone working hard at a joke.'),
 fS('teo','joy','{N}, 내기 하나 하자. 오늘 격추 적게 한 사람이 일주일 동안 루나 씨 공구 닦기.','{N}, let\'s bet. Whoever gets fewer kills today polishes Luna\'s tools for a week.'),
 fR('luna','confident','한 달이요.','A month.'),
 fS('teo','worry','…한 달이요?','...A month?'),
 fR('luna','smile','제 공구, 많거든요.','I have a lot of tools.'),
 fN('테오의 조종석 덮개 안쪽에는 종이별 하나가 붙어 있었다. 여덟 살 여동생이 "오빠 길 잃지 말라고" 접어 준 것이었다. 정비 규정 위반이었다. 루나는 세 번째 점검부터 그걸 못 본 척했다.','A paper star was taped inside Teo\'s canopy. His eight-year-old sister had folded it "so you don\'t get lost." It broke regulations. By the third inspection, Luna had stopped seeing it.'),
 fR('vega','focus','테오, {N}. 규칙 하나만 다시 말한다.','Teo, {N}. One rule, once more.'),
 fR('vega','base','출격 중엔 호출부호로만 부른다. 이름은 돌아와서 부른다.','In the air, callsigns only. Names are for when we get home.'),
 fS('teo','base','{N}, 편대장님은 12년 동안 그 규칙을 한 번도 안 깨셨대. 그리고 편대원도 한 명도 안 잃으셨고.','{N}, twelve years and she\'s never broken that rule. Never lost a wingman, either.'),
 fR('vega','smile','같은 얘기야.','Same thing.'),
 fS('teo','worry','네?','Ma\'am?'),
 fR('vega','focus','이름을 불리면 사람은 뒤를 돌아본다. 하늘에서는 뒤돌아본 놈부터 떨어져.','Call a man by his name and he looks back. Up there, the ones who look back fall first.'),
 fS('aria','focus','성운 항로입니다. 게이트로 편대와 화력을 키우고, 구역 끝의 적 지휘함을 격파합니다. 제가 계속 옆에 있겠습니다.','This is the Nebula Lane. Grow your wing and firepower through the gates, then destroy the enemy command ship at the end. I will stay beside you the whole way.'),
 fS('raven','command','블루 편대, 발진 허가. 셋이 나가서, 셋이 돌아온다. 이상.','Blue Flight, cleared to launch. Three go out, three come back. That is all.'),
 fR('vega','resolve','블루 원, 발진.','Blue One, launching.'),
 fS('teo','joy','블루 투, 발진! …엄마, 저 진짜 나가요.','Blue Two, launching! ...Mom, I\'m really going.'),
 fR('vega','base','블루 투. 무전 열려 있다.','Blue Two. Your mic is open.'),
 fS('teo','worry','…블루 투, 발진.','...Blue Two, launching.'),
 fN('세 개의 불빛이 격납고를 빠져나갔다. 함교의 레이븐은 출격 기록에 찍힌 숫자를 오래 내려다보았다. 3.','Three lights slipped out of the hangar. On the bridge, Raven looked down a long while at the number on the launch log. 3.')];}
function fsLaunchShort(){return[
 {t:'card',bg:FS_BG('fs1_launch')||'hangar',k:['T-MINUS 4 MIN','T-MINUS 4 MIN'],h:['세 개의 불빛','Three Lights'],s:['블루 편대 · 출격 대기','BLUE FLIGHT · STANDING BY'],d:2200},
 fR('vega','focus','테오, {N}. 다시 간다. 규칙은 그대로.','Teo, {N}. Again. Same rule.'),
 fS('teo','joy','{N}, 이번엔 진짜 내가 이긴다. 종이별 걸고.','{N}, this time I win for real. I\'ll bet the paper star.'),
 fR('vega','base','그건 걸지 마.','Don\'t bet that.'),
 fS('raven','command','셋이 나가서, 셋이 돌아온다.','Three go out. Three come back.')];}
/* 이야기 탭 다시 보기용 (실제 게임에서는 전투 화면 위 자막으로 진행) */
function fsTeoScript(){return[
 fS('aria','alert','블루 투, 조준당했습니다! 회피하세요!','Blue Two, you are being targeted! Evade!'),
 fS('teo','alert','맞았어요! 엔진 출력이 안 올라가요! 조종간이— 말을 안 들어요!','I\'m hit! Engine won\'t spool! The stick— it won\'t answer!'),
 fR('vega','alert','블루 투, 탈출해.','Blue Two, eject.'),
 fS('teo','worry','아직 날 수 있어요! 한 바퀴만 더 돌면—','I can still fly! One more turn and—'),
 fR('vega','resolve','블루 투. 명령이다. 손잡이 당겨.','Blue Two. That\'s an order. Pull the handle.'),
 fN('조종석 덮개가 날아갔다. 종이별 하나가 먼저 빠져나가 성운 속으로 사라졌고, 그 뒤를 탈출 포드가 따랐다.','The canopy blew. A paper star slipped out first and vanished into the nebula. The escape pod followed.'),
 fS('teo','smile','…종이별이 먼저 나갔어요. 길 안내는 쟤가 하겠죠.','...The paper star went first. Guess it\'s leading the way.'),
 fS('sera','focus','탈출 포드 신호 확인. 생체 신호 정상이에요. …살아 있어요.','Escape pod beacon confirmed. Vitals normal. ...He\'s alive.'),
 fS('luna','worry','회수선 바로 보낼게요! 블루 스리, 포드 쪽으로만 탄 안 가게 해 줘요!','Recovery boat launching now! Blue Three, just keep the fire off that pod!'),
 fR('vega','focus','블루 스리, 돌아보지 마. 포드는 함대가 줍는다. 우린 저놈을 떨어뜨린다.','Blue Three, don\'t look back. The fleet picks up pods. We bring that thing down.')];}
function fsVegaScript(){return[
 fS('sera','alert','주포 조준 고정! 블루 스리, 피할 시간이—','Main gun locked! Blue Three, there\'s no time to—'),
 fR('vega','base','블루 스리, 거기 그대로 있어.','Blue Three. Stay right where you are.'),
 fN('헬리오스의 함수 주포가 숨을 내쉬었다. 그 앞에, 블루 원이 있었다.','Helios\'s prow cannon breathed out. Blue One was in front of it.'),
 fR('vega','worry','…들이마시면 쏘고, 내쉬면 피한다고 했지. 미안. 이번엔 안 피했다.','...Inhale, it fires. Exhale, you dodge. I told you that. Sorry. This time I didn\'t.'),
 fS('sera','alert','블루 원 손상 92퍼센트! 사출 장치가 반응하지 않아요!','Blue One, ninety-two percent damage! The ejector isn\'t responding!'),
 fS('raven','alert','베가. 탈출해라. 명령이다.','Vega. Eject. That is an order.'),
 fR('vega','smile','사령관님 명령은 12년 동안 늘 "돌아와라"였죠. 오늘 처음으로 못 지키네요.','For twelve years your order was always "come home," sir. Today\'s the first time I can\'t keep it.'),
 fR('vega','focus','잔탄 전부 포구에 넣겠습니다. 앞니 좀 빼 드리죠.','Putting everything I have left down its muzzle. Let\'s knock out a few teeth.'),
 fR('vega','base','…들어갔다. 보호막도 같이 날아갔어.','...It went in. Took the shield with it.'),
 fR('vega','focus','블루 스리.','Blue Three.'),
 fR('vega','smile','규칙 기억하지. 이름은 돌아와서 부른다.','You remember the rule. Names are for when we get home.'),
 fR('vega','resolve','난 못 돌아가니까, 지금 부를게. {N}.','I\'m not getting home, so I\'ll say it now. {N}.'),
 fR('vega','smile','좋은 이름이네. 오래 써.','Good name. Wear it a long time.'),
 {t:'fx',a:.9},
 fN('통신이 끊겼다. 블루 원의 불빛이 꺼졌다. 성운은 아무 일도 없었다는 듯 계속 아름다웠다.','The channel went dead. Blue One\'s light went out. The nebula went on being beautiful, as if nothing had happened.'),
 fS('raven','resolve','…블루 스리. 지금부터 네가 블루 원이다. 끝내라.','...Blue Three. As of now, you are Blue One. Finish it.')];}
function fsEpilogue(){return[
 {t:'card',fsEpi:1,bg:FS_BG('fs1_memorial')||'hangar',k:['AFTER ACTION','AFTER ACTION'],h:['빈 자리','The Empty Bay'],s:['블루 편대 · 출격 3 · 귀환 1 · 생존 2','BLUE FLIGHT · 3 OUT · 1 HOME · 2 ALIVE'],d:3200},
 fN('블루 편대의 정비 칸은 셋이었다. 하나에는 기체가 돌아왔다. 하나에는 탈출 포드가 실려 왔다. 하나는 비어 있었다.','Blue Flight had three bays. A ship came back to one. An escape pod was carried into another. The third stayed empty.'),
 fS('luna','worry','소령님 칸… 아침에 제가 닦아 놨어요. 닦지 말 걸 그랬어요.','The Major\'s bay... I polished it this morning. I wish I hadn\'t.'),
 fS('teo',(window.CREW_IMG&&CREW_IMG.teo_sad)?'sad':'worry','편대장님이 마지막에 뭐라고 하셨어? …아니다. 말하지 마. 그건 네 거야.','What did she say at the end? ...No. Don\'t tell me. That one\'s yours.'),
 fN('테오는 목발을 짚은 채 빈 칸 앞에 종이별 하나를 내려놓았다. 동생에게 하나 더 접어 달라고 부탁했다고 했다. 이번 건 길 잃지 말라는 게 아니라, 잘 가라는 거라고.','Leaning on a crutch, Teo set a paper star down in the empty bay. He said he\'d asked his sister to fold one more. Not "don\'t get lost" this time. "Safe travels."'),
 fS('raven','resolve','베가는 내 첫 생도였다. 12년 동안 편대원을 한 명도 잃지 않았지.','Vega was my first cadet. In twelve years she never lost a wingman.'),
 fS('raven','base','…오늘도 잃지 않았다.','...She didn\'t lose one today, either.'),
 fS('raven','command','블루 원. 그 호출부호는 이제 네 거다. 무겁게 들고 다녀라. 그게 그 이름을 쓰는 법이다.','Blue One. That callsign is yours now. Carry it heavy. That is how that name is worn.'),
 fS('aria','worry','소령님의 마지막 기동을 전술 기록에 저장했습니다. 지우지 않겠습니다. 다음에 같은 순간이 오면, 이번에는 제가 먼저 알려 드리겠습니다.','I have saved the Major\'s last maneuver to the tactical log. I will not delete it. If that moment comes again, this time I will warn you first.'),
 fN('그날 밤, 세라는 성운 항로의 미확인 신호를 다시 들었다. 잡음일 확률이 높았다. 통계적으로는.','That night Sera listened again to the unidentified signal on the nebula lane. It was probably noise. Statistically.',FS_BG('analysis')?'analysis':null),
 fS('sera','doubt','…사령관님. 이 신호, 방금 호출부호를 말했어요.','...Commander. This signal just said a callsign.'),
 {t:'glitch'},
 fR('vega','base','블루 편대, 들리나. 여기는 블루 원.','Blue Flight, do you read. This is Blue One.',{n:['미확인 신호','UNKNOWN SIGNAL']}),
 fS('raven','alert','…그 주파수 닫아. 지금. 아무도 대답하지 마.','...Close that frequency. Now. Nobody answers it.'),
 {t:'card',bg:'voidgate',k:['CHAPTER 0 · END','CHAPTER 0 · END'],h:['아무도 대답하지 마라','Nobody Answers'],s:['잊힌 함대 · 프롤로그','THE FORGOTTEN FLEET · PROLOGUE'],d:3400}];}

/* ---------- 비행 중 통신 ---------- */
const FS_LINES=[
 [6,'vega','focus','대형 유지. 블루 스리 오른쪽, 블루 투 왼쪽. 간격 두 기체.','Hold formation. Blue Three on my right, Blue Two on my left. Two ship-lengths.'],
 [16,'teo','joy','와… 성운 안이 이렇게 예쁜 줄 몰랐어요. 교관님이 예쁜 데서 제일 많이 떨어진다던데.','Whoa... didn\'t know a nebula looked this good inside. Instructor said pretty places drop the most pilots.'],
 [21,'vega','base','교관이 옳았어. 경치는 돌아가서 봐.','Your instructor was right. Sightsee when you\'re home.'],
 [37,'vega','focus','블루 스리, 사격 좋다. 쏘고 나면 바로 자리 옮겨. 멈춰 있는 건 과녁이야.','Blue Three, good shooting. Fire, then move. Anything holding still is a target.'],
 [50,'teo','base','{N}, 돌아가면 뭐 먹을 거야? 난—','{N}, what are you eating when we get back? I\'m—'],
 [53,'vega','focus','블루 투. 호출부호.','Blue Two. Callsign.'],
 [56,'teo','worry','…블루 스리, 돌아가면 뭐 먹을 거야? 난 식당 아줌마가 숨겨 둔 진짜 달걀. 위치 알아.','...Blue Three, what are you eating when we get back? I\'m going for the real eggs the cook hides. I know where.'],
 [61,'vega','smile','…블루 투. 그 위치, 돌아가면 나한테도 알려 줘.','...Blue Two. When we\'re home, tell me where too.']];
const FS_AFTER=[
 [10,'vega','base','블루 스리. 이제 둘이다. 둘이면 편대가 아니라 짝이야. 내 꼬리는 네가 보고, 네 꼬리는 내가 본다.','Blue Three. Two of us now. Two isn\'t a flight, it\'s a pair. You watch my tail, I watch yours.']];
function fsSay(id,who,ex,ko,en,o){try{cmSay('fs_'+id,who,fsT([ko,en]),Object.assign({pri:6,dur:4,ex,cat:'story',cd:999},o||{}));}catch(e){}}

/* ---------- 동료 기체 ---------- */
const FSM={};
function fsMats(k,h,e,t){return FSM[k]||(FSM[k]={H:hullMat(h,TX_SHIP,{em:e,ei:.9,m:.84,r:.28}),D:hullMat(0x141822,TX_SHIP,{m:.78,r:.42}),T:glowM(t,3.6)});}
function fsModel(frame,M,col){const g=buildShip(frame,2),S=smat(frame,false);g.traverse(o=>{if(!o.isMesh)return;if(o.material===S.H)o.material=M.H;else if(o.material===S.D)o.material=M.D;else if(o.material===S.T)o.material=M.T;});
 const a=glow(col,2,.05,true);g.add(a);g.userData.aura=a;g.scale.setScalar(.8);return g;}
function fsTagEl(col){const e=document.createElement('div');e.className='fsTag';e.style.setProperty('--c',col);e.innerHTML='<b></b>';document.body.appendChild(e);return e;}
(function(){const st=document.createElement('style');st.textContent=`.fsTag{position:fixed;left:0;top:0;pointer-events:none;z-index:4;display:none}
.fsTag b{position:absolute;left:14px;top:-34px;white-space:nowrap;padding:2px 7px 3px;font:700 11px "Chakra Petch","Noto Sans KR",sans-serif;letter-spacing:.14em;color:#fff;background:linear-gradient(90deg,rgba(10,20,40,.8),rgba(10,20,40,0));border-left:2px solid var(--c);text-shadow:0 0 6px var(--c)}
.fsTag b small{display:block;font-size:9px;letter-spacing:.24em;color:var(--c);margin-top:1px}
body.help-on .fsTag{display:none!important}`;document.head.appendChild(st);})();
function fsMakeMates(){fsKill();const V={id:'vega',g:fsModel('lancer',fsMats('v',0xdfe8f2,0x2aa8ff,0x8fe3ff),0x8fe3ff),sx:-1,dx:-4.4,dy:1.1,col:'#8FE3FF',cs:['블루 원','BLUE ONE'],nm:['베가 소령','MAJ. VEGA'],fire:.6,alive:true,st:'fly'};
 const T={id:'teo',g:fsModel('falcon',fsMats('t',0xe8d2a0,0xff9a20,0xffd36a),0xffd36a),sx:1,dx:4.4,dy:.5,col:'#FFD36A',cs:['블루 투','BLUE TWO'],nm:['테오 소위','ENS. TEO'],fire:.9,alive:true,st:'fly'};
 for(const m of[V,T]){m.g.position.set(P.x+m.dx,P.y+m.dy,10);scene.add(m.g);m.tr=null;m.el=fsTagEl(m.col);m.kills=0;FS.mates.push(m);}FS.on=true;}
function fsKill(){for(const m of FS.mates){scene.remove(m.g);try{rdTrailKill(m.tr);}catch(e){}if(m.el)m.el.remove();}FS.mates.length=0;FS.on=false;}
const FSB=[];function fsBeam(a,b,col,w,t){let m=FSB.find(x=>!x.visible);if(!m){if(FSB.length>=10)return null;m=new THREE.Mesh(lineGeo,basicAdd(col,.9));scene.add(m);FSB.push(m);}m.visible=true;m.material.color.setHex(col);m.userData.t=t;m.userData.t0=t;placeLine(m,a,b,w);m.material.opacity=.95;return m;}
function fsMate(id){return FS.mates.find(m=>m.id===id);}
function fsMateTick(m,d){const g=m.g,p=g.position;
 if(m.st==='hurt'){const tx=clamp(P.x+m.dx,-12,12),ty=clamp(P.y+m.dy-.6+Math.sin(clock*3)*.4,-3.5,7);p.x+=(tx-p.x)*Math.min(1,d*1.5);p.y+=(ty-p.y)*Math.min(1,d*1.5);g.rotation.z=Math.sin(clock*5)*.5;
  if(Math.random()<d*40)sparks.spawn(p.x,p.y,p.z,rnd(-1,1),rnd(0,2),rnd(1,3),.55,.5,.5,rnd(.5,1),.9,1.6);if(Math.random()<d*12)sparks.spawn(p.x,p.y,p.z,rnd(-2,2),rnd(-1,2),rnd(-1,2),1.7,.8,.25,.5,.4,1.4);}
 else if(m.st==='fly'){const tx=clamp(P.x+m.dx+Math.sin(clock*.7+m.dx)*.5,-12,12),ty=clamp(P.y+m.dy+Math.sin(clock*1.1+m.dx)*.35,-3.5,7),tz=-2.5+Math.sin(clock*.5+m.dx)*1.2;const px=p.x;
  p.x+=(tx-p.x)*Math.min(1,d*3);p.y+=(ty-p.y)*Math.min(1,d*3);p.z+=(tz-p.z)*Math.min(1,d*2);g.rotation.set(0,0,clamp(-(p.x-px)/Math.max(d,1e-3)*.07,-.7,.7));
  m.fire-=d;if(m.fire<=0&&state==='play'){m.fire=m.id==='vega'?.55:.75;let best=null,bd=1e9;for(const e of enemies){if(!e.alive||e.pos.z<-150||e.pos.z>-8)continue;const dd=(e.pos.x-p.x)**2+(e.pos.y-p.y)**2;if(dd<bd){bd=dd;best=e;}}
   const tgt=best?best.pos:(mid&&mid.st==='fight'&&mid.core)?mid.core.wp:(boss&&boss.st==='fight'&&boss.core)?boss.core.wp:null;
   if(tgt){const a=V3(p.x,p.y,p.z-1.2);fsBeam(a,tgt,m.id==='vega'?0x8fe3ff:0xffd36a,.1,.12);flare(a.x,a.y,a.z,3,m.id==='vega'?0x8fe3ff:0xffd36a,.2);try{SFX.eshot&&SFX.eshot(p.x);}catch(e){}
    if(best){best.hp-=Math.max(best.max*(m.id==='vega'?.16:.11),1.2);sparks.spawn(tgt.x,tgt.y,tgt.z,0,2,0,1.6,1.4,1.1,.3,.35,1);if(best.hp<=0){m.kills++;killEnemy(best,true);fsOnKill(m);}}
    else{const T=(mid&&mid.st==='fight')?mid.core:boss.core;try{damageTarget(T,m.id==='vega'?2.2:1.4,tgt.x,tgt.y,tgt.z,true);}catch(e){}}}}}
 else if(m.st==='down'){m.vt=(m.vt||0)+d;p.x+=m.vx*d;p.y-=(2+m.vt*5)*d;p.z+=6*d;g.rotation.z+=d*5*m.sx;g.rotation.x+=d*1.5;if(Math.random()<d*30)sparks.spawn(p.x,p.y,p.z,rnd(-1,1),rnd(0,2),rnd(1,3),.5,.5,.5,rnd(.5,1),.9,1.6);
  if(Math.random()<d*14)sparks.spawn(p.x,p.y,p.z,rnd(-2,2),rnd(-2,2),rnd(-2,2),1.6,.7,.2,.5,.4,1.4);
  if(m.vt>4.5){m.st='gone';scene.remove(g);if(m.el)m.el.style.display='none';}}
 if(m.tr)try{rdTrail(m.tr,g,false);}catch(e){}
 if(g.userData.aura)g.userData.aura.material.opacity=.04+.03*Math.sin(clock*5+m.dx);
 const el=m.el;if(!el)return;if(m.st!=='fly'){el.style.display='none';return;}const v=_rdv.copy(p);v.y+=1;v.project(cam);if(v.z>1){el.style.display='none';return;}
 el.style.display='block';el.style.transform=`translate(${(v.x*.5+.5)*innerWidth}px,${(-v.y*.5+.5)*innerHeight}px)`;const ko=cmKo();{const _b=el.querySelector('b'),_h=(ko?m.cs[0]:m.cs[1])+'<small>'+(ko?m.nm[0]:m.nm[1])+'</small>';if(_b._h!==_h){_b._h=_h;_b.innerHTML=_h;}};}
function fsOnKill(m){if(m.id==='teo'&&!FS.said.tk){FS.said.tk=1;fsSay('tk','teo','joy','블루 투, 첫 격추! 보셨어요? 보셨죠?','Blue Two, first kill! Did you see? You saw that, right?');setTimeout(()=>{if(FS.on)fsSay('tk2','vega','base','봤다. 다음 거.','Saw it. Next.');},2600);}}

/* ---------- 연출 공용 ---------- */
function fsFreeze(script,done,bg){let fz=false;if(state==='play'){state='pause';fz=true;try{SFX.laser&&SFX.laser(false);}catch(e){}}
 try{csPlay(script,{bg:bg||null,done:()=>{if(fz&&state==='pause'){state='play';last=performance.now();}try{done&&done();}catch(e){console.warn('fs done',e);}}});}catch(e){if(fz){state='play';last=performance.now();}done&&done();}}
function fsClearThreats(){try{clearEB(true);}catch(e){}try{hvClear(false);}catch(e){}try{clearTeles();}catch(e){}try{clearWalls();}catch(e){}try{bigBeams.forEach(x=>scene.remove(x.g));bigBeams.length=0;}catch(e){}}

/* ---------- 전투 화면 위 자막 연출 (게임은 계속 그려지고, 대사는 실제 시간으로 흐름) ---------- */
const FSQ={on:false,q:[],t:0,raf:0,last:0,done:null,fx:[]};
(function(){const st=document.createElement('style');st.textContent=`#fsq{position:fixed;left:50%;bottom:calc(9vh + 18px);transform:translateX(-50%);width:min(900px,88vw);z-index:58;display:none;cursor:pointer}
#fsq .b{display:flex;gap:16px;align-items:center;background:linear-gradient(90deg,rgba(5,9,20,.9),rgba(5,9,20,.55));border-left:3px solid var(--c,#8fe3ff);padding:12px 20px 14px;box-shadow:0 0 30px rgba(0,0,0,.5)}
#fsq img{width:66px;height:80px;object-fit:cover;border:1px solid var(--c,#8fe3ff);flex:none}
#fsq .n{font:700 13px "Chakra Petch","Noto Sans KR",sans-serif;letter-spacing:.16em;color:var(--c,#8fe3ff)}#fsq .n small{font-size:11px;letter-spacing:.06em;opacity:.75;margin-left:8px;color:#cfe}
#fsq .x{font:500 clamp(15px,1.35vw,21px)/1.55 "Noto Sans KR",sans-serif;color:#fff;margin-top:4px;text-shadow:0 1px 6px #000}
#fsq.nar .b{background:none;box-shadow:none;border:none;justify-content:center;text-align:center}#fsq.nar img,#fsq.nar .n{display:none}
#fsq.nar .x{font-family:"Noto Serif KR","Nanum Myeongjo",serif;font-style:normal;color:#dfe8ff;letter-spacing:.02em}
body.fsq-on .fsTag,body.fsq-on #misWarn{display:none!important}`;document.head.appendChild(st);
 const e=document.createElement('div');e.id='fsq';e.innerHTML='<div class="b"><img alt=""><div><div class="n"></div><div class="x"></div></div></div>';document.body.appendChild(e);
 e.addEventListener('click',()=>{if(FSQ.on&&FSQ.cur&&FSQ.cur.say)FSQ.t=Math.min(FSQ.t,.05);});})();
function fsqPf(w,e){try{return (window.CREW_IMG&&(CREW_IMG[w+'_'+e]||CREW_IMG[w+'_base']))||'';}catch(x){return '';}}
function fsqShow(s){const el=$('fsq');if(!el)return;if(!s){el.style.display='none';return;}el.style.display='block';const ko=cmKo();
 if(s.nar){el.className='nar';el.querySelector('.x').textContent=fsT(s.nar)[ko?0:1];return;}
 const [w,e,k,n]=s.say,C=CREW[w]||{};el.className='';el.style.setProperty('--c',C.col||'#8fe3ff');const im=el.querySelector('img'),src=fsqPf(w,e);im.style.display=src?'block':'none';if(src)im.src=src;
 const role=C.role?(ko?C.role[0]:C.role[1]):'';el.querySelector('.n').innerHTML=(C.name||w.toUpperCase())+(role?'<small>'+role+'</small>':'');el.querySelector('.x').textContent=fsT([k,n])[ko?0:1];}
function fsqRun(steps,done){FSQ.on=true;FSQ.q=steps.slice();FSQ.done=done;FSQ.cur=null;FSQ.t=0;try{$('lb').classList.add('on');}catch(e){}document.body.classList.add('fsq-on');try{CM.el.style.visibility='hidden';}catch(e){}
 FSQ.last=performance.now();if(!FSQ.raf)FSQ.raf=requestAnimationFrame(fsqLoop);}
function fsqEnd(){FSQ.on=false;FSQ.cur=null;fsqShow(null);try{if(!cine)$('lb').classList.remove('on');}catch(e){}document.body.classList.remove('fsq-on');try{CM.el.style.visibility='';}catch(e){}const d=FSQ.done;FSQ.done=null;try{d&&d();}catch(e){console.warn('fsq done',e);}}
function fsqNext(){const s=FSQ.q.shift();FSQ.cur=s||null;if(!s){fsqEnd();return;}
 if(s.fn){try{s.fn();}catch(e){console.warn('fsq fn',e);}}
 if(s.say||s.nar){fsqShow(s);const len=(fsT(s.say?[s.say[2],s.say[3]]:s.nar)[cmKo()?0:1]).length;FSQ.t=s.dur||clamp(1.5+len*.055,2.2,5.5);}else if(s.hide)fsqShow(null);
 if(s.wait!=null)FSQ.t=s.wait;}
function fsqLoop(){FSQ.raf=0;if(!FSQ.on&&!FSQ.fx.length)return;FSQ.raf=requestAnimationFrame(fsqLoop);const now=performance.now(),d=Math.min(.1,(now-FSQ.last)/1000);FSQ.last=now;
 if(state!=='play')return;
 for(let i=FSQ.fx.length-1;i>=0;i--){const f=FSQ.fx[i];let keep=true;try{keep=f(d)!==false;}catch(e){keep=false;}if(!keep)FSQ.fx.splice(i,1);}
 if(FSQ.on){FSQ.t-=d;if(FSQ.t<=0)fsqNext();if(FS.hold){FSQ.ct=(FSQ.ct||0)+d;if(FSQ.ct>.4){FSQ.ct=0;try{clearEB(true);}catch(e){}try{hvClear(false);}catch(e){}if(boss){boss.atk=99;boss.cur=null;}if(mid)mid.atk=99;}}}}
function fsqFx(f){FSQ.fx.push(f);if(!FSQ.raf){FSQ.last=performance.now();FSQ.raf=requestAnimationFrame(fsqLoop);}}
{const _cs=cmSay;cmSay=function(id){if(FSQ.on&&!String(id).startsWith('fs_'))return;return _cs.apply(this,arguments);};}
function fsHold(on){if(on){FS.hold={wv:run.waveT};run.waveT=999;fsClearThreats();if(mid)mid.atk=99;if(boss){boss.cur=null;boss.ct=0;boss.atk=99;}tsTarget=.45;slowT=999;}
 else{FS.cam=null;FS.lockP=null;if(FS.hold)run.waveT=Math.min(FS.hold.wv,4);FS.hold=null;P.inv=Math.max(P.inv,1.5);if(mid)mid.atk=1.4;if(boss)boss.atk=1.6;tsTarget=1;slowT=0;}}
function fsProw(){try{const b=new THREE.Box3().setFromObject(boss.g),c=b.getCenter(new THREE.Vector3());return V3(c.x,c.y,b.max.z-1);}catch(e){const w=boss.core.wp;return V3(w.x,w.y,w.z+8);}}

/* ---------- 테오: 중간 보스전 (전투 화면에서) ---------- */
function fsTeoStart(){const T=fsMate('teo');if(!T||T.st!=='fly'||!mid)return;FS.teoDone=true;fsS().seen.teo=1;try{persist();}catch(e){}
 const src=()=>{const w=mid&&mid.core?mid.core.wp:V3(0,3,-40);return V3(w.x,w.y,w.z);};
 fsqRun([
  {fn:()=>{fsHold(true);tsTarget=.6;teleLine(src(),T.g.position.clone(),1.1,0xff3040,.1,null,t=>{t.b.copy(T.g.position);});},say:['aria','alert','블루 투, 조준당했습니다! 회피하세요!','Blue Two, you are being targeted! Evade!'],dur:1.25},
  {fn:()=>{const p=T.g.position,w=src();fsBeam(w,V3(p.x,p.y,p.z),0xff3040,.55,.45);explode(p.x,p.y,p.z,2.2,[1,.6,.2],0xff8040);flare(p.x,p.y,p.z,20,0xffa060,.5);shake(.9);tsTarget=.4;try{SFX.boom&&SFX.boom(p.x);}catch(e){}T.st='hurt';},wait:.5},
  {say:['teo','alert','맞았어요! 엔진 출력이 안 올라가요! 조종간이— 말을 안 들어요!','I\'m hit! Engine won\'t spool! The stick— it won\'t answer!']},
  {say:['vega','alert','블루 투, 탈출해.','Blue Two, eject.'],dur:1.8},
  {say:['teo','worry','아직 날 수 있어요! 한 바퀴만 더 돌면—','I can still fly! One more turn and—'],dur:2.4},
  {say:['vega','resolve','블루 투. 명령이다. 손잡이 당겨.','Blue Two. That\'s an order. Pull the handle.'],dur:2.4},
  {fn:()=>fsTeoEject(T),hide:1,wait:1.4},
  {say:['teo','smile','…종이별이 먼저 나갔어요. 길 안내는 쟤가 하겠죠.','...The paper star went first. Guess it\'s leading the way.']},
  {say:['sera','focus','탈출 포드 신호 확인. 생체 신호 정상이에요. …살아 있어요.','Escape pod beacon confirmed. Vitals normal. ...He\'s alive.']},
  {say:['luna','worry','회수선 바로 보낼게요! 블루 스리, 포드 쪽으로만 탄 안 가게 해 줘요!','Recovery boat launching now! Blue Three, just keep the fire off that pod!']},
  {say:['vega','focus','블루 스리, 돌아보지 마. 포드는 함대가 줍는다. 우린 저놈을 떨어뜨린다.','Blue Three, don\'t look back. The fleet picks up pods. We bring that thing down.']}
 ],()=>{fsHold(false);});}
function fsTeoEject(T){const p=T.g.position.clone();T.st='down';T.vx=T.sx*2.2;T.vt=0;ring(p.x,p.y,p.z,2,0xffd36a,.5);flare(p.x,p.y+.5,p.z,10,0xfff0c0,.4);
 /* 종이별: 먼저 빠져나가 빙글빙글 날아감 */
 const star=glow(0xfff2c0,1.1,1,true);star.position.copy(p);scene.add(star);const sv=V3(T.sx*-1.5,4.5,3);let st=0;
 fsqFx(d=>{st+=d;star.position.addScaledVector(sv,d);sv.y-=d*1.2;star.material.rotation+=d*6;star.material.opacity=Math.max(0,1-st/3.5);if(st>3.5){scene.remove(star);return false;}});
 /* 탈출 포드 */
 setTimeout(()=>{try{const pod=(typeof ejMakePod==='function')?ejMakePod():glow(0xffe8a0,1.6,1,true);pod.position.copy(p);if(pod.scale)pod.scale.setScalar(1.1);scene.add(pod);const v=V3(T.sx*-.8,6,3.5);let t=0;
  fsqFx(d=>{t+=d;v.y-=d*2.5;pod.position.addScaledVector(v,d);pod.rotation&&(pod.rotation.z+=d*1.5);if(pod.userData&&pod.userData.bc)pod.userData.bc.material.opacity=Math.sin(t*14)>0?1:.15;
   if(Math.random()<d*30)sparks.spawn(pod.position.x,pod.position.y,pod.position.z,rnd(-.5,.5),rnd(-1.2,0),rnd(-1.5,-.3),1.7,1,.4,rnd(.3,.5),.35,1.2);if(t>5){scene.remove(pod);return false;}});}catch(e){}},350);}

/* ---------- 베가: 헬리오스 (전투 화면에서) ---------- */
function fsVegaStart(){const V=fsMate('vega');if(!V||V.st!=='fly'||!boss)return;FS.vegaDone=true;fsS().seen.vega=1;try{persist();}catch(e){}
 const E=FS.vq={V,prow:fsProw()};let orb=null;
 fsqRun([
  /* 1. 조준 — 카메라가 옆으로 돌아 주포와 플레이어를 한 줄에 담고, 붉은 표적 고리가 플레이어를 조여 옴 */
  {fn:()=>{fsHold(true);tsTarget=.5;E.prow=fsProw();FS.lockP={x:P.x,y:P.y};FS.cam='side';
    orb=glow(0xff5030,2,.95,true);orb.position.copy(E.prow);scene.add(orb);E.orb=orb;const core=glow(0xfff0e0,1,1,true);core.position.copy(E.prow);scene.add(core);E.core=core;let t=0;
    fsqFx(d=>{if(!E.orb)return false;t+=d;const s=3+Math.min(t,3.4)*6;orb.scale.setScalar(s);orb.material.opacity=.75+.25*Math.sin(t*18);core.scale.setScalar(s*.35);core.material.opacity=.8+.2*Math.sin(t*23);
     if(Math.random()<d*70){const a=rnd(0,TAU),r=rnd(7,14),q=E.prow;sparks.spawn(q.x+Math.cos(a)*r,q.y+Math.sin(a)*r,q.z+rnd(-2,2),-Math.cos(a)*r*1.7,-Math.sin(a)*r*1.7,0,1.7,.6,.4,rnd(.5,.9),.55,1.4);}});
    E.ret=fsReticle();E.sight=fsBeam(E.prow,V3(P.x,P.y,0),0xff2020,.07,99);
    fsqFx(d=>{if(!E.sight)return false;E.sight.material.opacity=.45+.4*Math.abs(Math.sin(performance.now()*.012));placeLine(E.sight,E.prow,V3(P.x,P.y,0),.07);});
    try{SFX.charge&&SFX.charge(1.6,0,.1);SFX.alarm&&SFX.alarm();SFX.misLock&&SFX.misLock();}catch(e){}},
   say:['sera','alert','주포가 블루 스리를 조준했어요! 고정됐어요— 피할 시간이 없어요!','The main gun is locked on Blue Three! It\'s fixed— there\'s no time to dodge!'],dur:2.3},
  {say:['vega','base','블루 스리, 거기 그대로 있어.','Blue Three. Stay right where you are.'],dur:1.6},
  /* 2. 발사 — 광선 머리가 플레이어를 향해 날아오고, 베가가 잔상을 끌며 사선 위로 뛰어든다 */
  {fn:()=>{fsFireIntercept(E);},hide:1,wait:2.6},
  {fn:()=>{fsqShow(null);},say:['vega','worry','…들이마시면 쏘고, 내쉬면 피한다고 했지. 미안. 이번엔 안 피했다.','...Inhale, it fires. Exhale, you dodge. I told you that. Sorry. This time I didn\'t.'],dur:3.6},
  {fn:()=>{V.burn=true;tsTarget=.45;},say:['sera','alert','블루 원 손상 92퍼센트! 사출 장치가 반응하지 않아요!','Blue One, ninety-two percent damage! The ejector isn\'t responding!']},
  {say:['raven','alert','베가. 탈출해라. 명령이다.','Vega. Eject. That is an order.'],dur:2.2},
  {say:['vega','smile','사령관님 명령은 12년 동안 늘 "돌아와라"였죠. 오늘 처음으로 못 지키네요.','For twelve years your order was always "come home," sir. Today\'s the first time I can\'t keep it.']},
  /* 4. 잔탄 전부 — 미사일 일제 사격이 주포 포구로 */
  {say:['vega','focus','잔탄 전부 포구에 넣겠습니다. 앞니 좀 빼 드리죠.','Putting everything I have left down its muzzle. Let\'s knock out a few teeth.'],dur:2.4},
  {fn:()=>fsVegaSalvo(E),hide:1,wait:2.4},
  {say:['vega','base','…들어갔다. 보호막도 같이 날아갔어.','...It went in. Took the shield with it.'],dur:2.6},
  /* 5. 이름 */
  {say:['vega','focus','블루 스리.','Blue Three.'],dur:1.7},
  {say:['vega','smile','규칙 기억하지. 이름은 돌아와서 부른다.','You remember the rule. Names are for when we get home.'],dur:3},
  {say:['vega','resolve','난 못 돌아가니까, 지금 부를게. {N}.','I\'m not getting home, so I\'ll say it now. {N}.'],dur:3.8},
  {say:['vega','smile','좋은 이름이네. 오래 써.','Good name. Wear it a long time.'],dur:3},
  /* 6. 폭발 */
  {fn:()=>{const p=V.g.position.clone();E.dash=false;scene.remove(V.g);V.st='gone';fsqShow(null);tsTarget=.25;
    explode(p.x,p.y,p.z,4.4,[1,.85,.7],0xffffff);for(let i=0;i<5;i++)ring(p.x,p.y,p.z,2+i*1.7,i%2?0x8fe3ff:0xffffff,.7+i*.22);flare(p.x,p.y,p.z,70,0xffe0c0,1);spawnDebris(p.x,p.y,p.z,26,3);flash(.7);shake(1.8);try{SFX.boom&&SFX.boom(0);}catch(e){}},hide:1,wait:2},
  {nar:['통신이 끊겼다. 블루 원의 불빛이 꺼졌다. 성운은 아무 일도 없었다는 듯 계속 아름다웠다.','The channel went dead. Blue One\'s light went out. The nebula went on being beautiful, as if nothing had happened.'],dur:4.6},
  {say:['raven','resolve','…블루 스리. 지금부터 네가 블루 원이다. 끝내라.','...Blue Three. As of now, you are Blue One. Finish it.'],dur:3.4}
 ],()=>{fsHold(false);FS.buff=true;try{if(E.tl&&E.tl.m)E.tl.m.visible=false;}catch(e){}
  banner(cmKo()?'호출부호 계승 · 블루 원':'CALLSIGN INHERITED · BLUE ONE',cmKo()?'헬리오스 보호막 붕괴 — 화력 +30%':'Helios shield down — firepower +30%','#8fe3ff');try{SFX.tierUp&&SFX.tierUp();}catch(e){}
  setTimeout(()=>{if(boss&&FS.buff)fsSay('teo_mb','teo','worry','블루 스리… 아니, 블루 원. 나 의무실이야. 편대장님 신호가 안 잡혀. …부탁이야. 끝내 줘.','Blue Three... no, Blue One. I\'m in medbay. I can\'t raise the Major. ...Please. Finish it.',{pri:7,dur:4.8});},5500);});}
function fsVegaSalvo(E){const V=E.V;let n=0;const N=10;
 const fire=()=>{if(!boss||n>=N)return;n++;const a=V.g.position.clone(),q=fsProw();const m=glow(0xbfefff,1.3,1,true);m.position.copy(a);scene.add(m);
  const side=(n%2?1:-1)*rnd(4,9),mid=V3((a.x+q.x)/2+side,(a.y+q.y)/2+rnd(2,6),(a.z+q.z)/2);let t=0;const T=rnd(.8,1.05);try{SFX.missile&&SFX.missile();}catch(e){}
  fsqFx(d=>{t+=d;const k=Math.min(1,t/T),u=1-k;m.position.set(u*u*a.x+2*u*k*mid.x+k*k*q.x,u*u*a.y+2*u*k*mid.y+k*k*q.y,u*u*a.z+2*u*k*mid.z+k*k*q.z);
   if(Math.random()<d*70)sparks.spawn(m.position.x,m.position.y,m.position.z,rnd(-.4,.4),rnd(-.4,.4),rnd(-.4,.4),1.2,1.4,1.7,rnd(.25,.45),.4,1.2);
   if(k>=1){scene.remove(m);explode(q.x+rnd(-1.5,1.5),q.y+rnd(-1,1),q.z,2,[1,.6,.3],0xff8040);shake(.5);
    if(n>=N&&!E.broke){E.broke=true;fsVegaBreak();}return false;}});
  setTimeout(fire,110);};
 fire();}
function fsVegaBreak(){try{const b=boss;if(!b)return;const g=b.parts.filter(q=>q.alive&&q.kind!=='core').sort((a,c)=>c.wp.z-a.wp.z).slice(0,2);g.forEach(q=>partDown(q));b.shieldUp=false;b.core.hp-=b.core.max*.1;
 const q=fsProw();for(let i=0;i<4;i++)explode(q.x+rnd(-5,5),q.y+rnd(-2.5,2.5),q.z+rnd(-3,1),2.8,[1,.6,.3],0xff8040);ring(q.x,q.y,q.z,9,0x60c8ff,.9);ring(q.x,q.y,q.z,14,0x60c8ff,1.2);flash(.35);shake(1.2);
 banner(cmKo()?'헬리오스 보호막 붕괴':'HELIOS SHIELD DOWN',cmKo()?'함수 주포 파괴':'Prow cannon destroyed','#60c8ff');}catch(e){console.warn('fs break',e);}}

/* ---------- 매 프레임 ---------- */
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);try{
  for(let i=FSB.length-1;i>=0;i--){const m=FSB[i];if(!m.visible)continue;m.userData.t-=d;m.material.opacity=Math.max(0,m.userData.t/(m.userData.t0||.12))*.95;if(m.userData.t<=0)m.visible=false;}
  if(FS.on&&state!=='play'){for(const m of FS.mates)if(m.el)m.el.style.display='none';}
  if(!FS.on)return;if(!fsActive()||!P.alive||(state!=='play'&&state!=='pause')){if(!fsActive())fsKill();else if(!P.alive){for(const m of FS.mates){if(m.g)m.g.visible=false;if(m.el)m.el.style.display='none';m.hid=1;}}return;}
  for(const m of FS.mates)if(m.hid){m.hid=0;if(m.g)m.g.visible=m.st!=='gone';if(m.st!=='gone'&&m.g){m.g.position.set(P.x+(m.dx||0),P.y+(m.dy||0),10);}}
  if(play){for(const m of FS.mates)if(m.st!=='gone')fsMateTick(m,d);
   const st=run.st||0;if(!mid&&!boss&&!FS.teoDone)for(const L of FS_LINES){const id='l'+L[0];if(!FS.said[id]&&st>=L[0]){FS.said[id]=1;if(fsMate(L[1])&&fsMate(L[1]).st!=='fly')continue;fsSay(id,L[1],L[2],L[3],L[4]);}}
   if(FS.teoDone&&!mid&&!boss&&!FS.vegaDone){FS.aT=(FS.aT||0)+d;for(const L of FS_AFTER){const id='a'+L[0];if(!FS.said[id]&&FS.aT>=L[0]){FS.said[id]=1;fsSay(id,L[1],L[2],L[3],L[4]);}}}
   /* 중간 보스: 체력 60% 이하 또는 교전 14초 */
   if(mid&&mid.st==='fight'&&!FS.teoDone&&!FSQ.on&&!(typeof CS!=='undefined'&&CS.on)){if(typeof fsMidDuel==='function')fsMidDuel(d);else{FS.mT=(FS.mT||0)+d;if(mid.hp<mid.max*.6||FS.mT>14)fsTeoStart();}}
   /* 헬리오스: 코어 45% 이하 */
   if(boss&&boss.st==='fight'&&!boss.tf&&!FS.vegaDone&&!FSQ.on&&!(typeof CS!=='undefined'&&CS.on)&&boss.core&&boss.core.hp<=boss.core.max*.45)fsVegaStart();}
 }catch(e){console.warn('fs',e);}};}
/* 연출 전에 쓰러지지 않게: 테오 사건 전 중간 보스 체력 40% 아래로, 베가 사건 전 보스 코어 35% 아래로 안 내려감 · 계승 뒤 화력 +30% */
{const _dt=damageTarget;damageTarget=function(t,dmg,x,y,z,q){try{if(FSQ.on&&t&&(t.owner===mid||t.owner===boss))dmg=0;if(FS.on&&t&&t.kind){if(FS.buff&&t.owner===boss)dmg*=1.3;
   if(mid&&t.owner===mid&&!FS.teoDone){const k=t.kind==='core'?1:.3,room=Math.max(0,mid.hp-mid.max*.4);if(dmg*k>room)dmg=room/k;}
   if(boss&&t.owner===boss&&t.kind==='core'&&!FS.vegaDone){const k=boss.shieldUp?.45:1,room=Math.max(0,t.hp-t.max*.35);if(dmg*k>room)dmg=room/k;}}}catch(e){}
  return _dt.call(this,t,dmg,x,y,z,q);};}
/* 중간 보스 처치 → 테오 회수 소식 */
{const _md=midDown;midDown=function(){const was=FS.on&&FS.teoDone&&mid;const r=_md.apply(this,arguments);
  if(was){setTimeout(()=>{fsSay('teo_ok','luna','joy','테오 소위 회수했어요! 다리 하나 부러졌는데… 첫마디가 "내기 아직 유효해요?"였어요.','Ensign Teo recovered! One broken leg... and the first thing he said was "is the bet still on?"',{pri:7,dur:4.6});
   setTimeout(()=>{if(FS.on&&fsMate('vega')&&fsMate('vega').st==='fly')fsSay('teo_ok2','vega','smile','유효하다고 전해. 그리고 지고 있다고도.','Tell him it\'s on. And that he\'s losing.',{pri:6,dur:3.6});},4800);},2200);}return r;};}
/* 중간 보스 등장 */
{const _sm2=spawnMid;spawnMid=function(k){const r=_sm2.apply(this,arguments);if(FS.on&&mid&&!FS.teoDone){setTimeout(()=>{if(!FS.on||!mid)return;fsSay('m_in','sera','doubt','중형기 접근. …이상해요. 사격 박자가 우리 교범이랑 똑같아요.','Mid-size contact. ...That\'s strange. Its firing rhythm matches our own manual.',{pri:6,dur:4});
   setTimeout(()=>{if(FS.on&&mid&&fsMate('vega')&&fsMate('vega').st==='fly')fsSay('m_in2','vega','focus','블루 편대, 흩어져. 저놈 눈은 하나다. 셋을 한꺼번에 못 본다.','Blue Flight, break. It has one eye. It can\'t watch three of us at once.',{pri:6,dur:3.4});},4200);},3600);}return r;};}
/* 보스 등장 직전 베가의 조언 */
{const _sb=spawnBoss;spawnBoss=function(f){const r=_sb.apply(this,arguments);if(FS.on&&boss&&!FS.vegaDone){setTimeout(()=>{if(FS.on&&fsMate('vega')&&fsMate('vega').st==='fly')fsSay('vg_adv','vega','focus','블루 스리, 저 배 주포는 쏘기 전에 길게 숨을 들이마신다. 들이마시면 쏘고, 내쉬면 피하는 거다. 기억해.','Blue Three, that ship\'s main gun takes a long breath before it fires. Inhale, it fires. Exhale, you dodge. Remember that.',{pri:7,dur:5});},6200);}return r;};}
/* 보스 격파 → 에필로그 후 보상 */
{const _sc=stageCleared;stageCleared=function(){if(FS.on&&FS.vegaDone&&!FS.epi&&fsActive()){FS.epi=true;const s=fsS();s.done=1;s.seen.epi=1;try{persist();}catch(e){}fsKill();
   FS.epiPend=true;return _sc.apply(this,arguments);}return _sc.apply(this,arguments);};}
/* 첫 스테이지 시작: 이야기 진행 중이면 블루 편대 출격 */
{const _ss=startStage;startStage=function(sc){const act=(()=>{try{return run&&!run.test&&stage===1&&!loop&&!fsS().done&&sc===SECTORS.nebula;}catch(e){return false;}})();
  if(act){save.secSeen=save.secSeen||{};save.secSeen.nebula=1;}
  const r=_ss.apply(this,arguments);fsKill();Object.assign(FS,{said:{},buff:false,vegaDone:false,teoDone:false,epi:false,ev:null,mT:0,aT:0});
  if(act&&fsActive()){fsMakeMates();const s=fsS();const first=!s.tries;s.tries=(s.tries||0)+1;try{persist();}catch(e){}
   FS.pre=false;}
  return r;};}
{const _cw=clearWorld;clearWorld=function(){if(FSQ.on){FSQ.q=[];FSQ.done=null;fsqEnd();}FSQ.fx.length=0;fsKill();for(const m of FSB)m.visible=false;return _cw.apply(this,arguments);};}

/* ---------- 첫 스테이지에는 리겔이 나오지 않음 ---------- */
{const _sm=spawnMid;spawnMid=function(k){try{if(stage===1&&!loop&&(!k||k==='ace')){const L=Object.keys(MIDS).filter(x=>!MIDS[x].sector&&x!=='ace');k=(FS.on&&MIDS.cruiser)?'cruiser':(sector&&sector.midKey&&sector.midKey!=='ace'?sector.midKey:pick(L));}}catch(e){}return _sm.call(this,k);};}
{const _rw=raWant;raWant=function(){if(stage===1&&!loop)return false;return _rw.apply(this,arguments);};}

/* ---------- 이야기 탭 다시 보기 ---------- */
try{const ep=(id,t,need,hint,fn,w)=>{const E={id,kk:'BLUE FLIGHT',bg:['hangar'],w,t,need,hint};Object.defineProperty(E,'S',{get:fn,enumerable:true});CS_EPS.push(E);};
 const sn=()=>fsS().seen||{};
 ep('fs_launch',['세 개의 불빛','Three Lights'],()=>!!sn().launch,['첫 스테이지 출격','Launch the first stage'],fsLaunch,'vega');
 ep('fs_teo',['종이별','The Paper Star'],()=>!!sn().teo,['첫 스테이지 중간 보스','First stage mid-boss'],fsTeoScript,'teo');CS_EPS[CS_EPS.length-1].bg=[FS_BG('fs1_battle')||'bridge'];
 ep('fs_vega',['이름은 귀환해서 부른다','Names Are for Home'],()=>!!sn().vega,['첫 스테이지 보스','First stage boss'],fsVegaScript,'vega');CS_EPS[CS_EPS.length-1].bg=[FS_BG('fs1_battle')||'bridge'];
 ep('fs_epi',['빈 자리','The Empty Bay'],()=>!!sn().epi,['첫 스테이지 클리어','Clear the first stage'],fsEpilogue,'vega');}catch(e){console.warn('fs eps',e);}
if(typeof I18N!=='undefined'&&I18N.map){for(const[k,v]of[['블루 편대장 · 소령','BLUE LEADER · MAJOR'],['블루 투 · 소위','BLUE TWO · ENSIGN']])I18N.map.set(k,v);}
window.__armada&&(window.__armada.fs=FS);

/* v29.0: 출격 컷신은 출격 버튼을 누른 뒤, 게임이 시작되기 전에 재생 (프롤로그와 같은 방식)
   · 출격 / 다시 출격 / 격납고 출격 버튼 클릭을 가로채 컷신 → 끝나면 다시 클릭해 실제 출격
   · 처음 설치한 사용자는 프롤로그 → 출격 컷신 → 출격 순서 */
function fsPending(){try{return !fsS().done&&csAuto();}catch(e){return false;}}
for(const id of['btnPlay','btnAgain','btnHangarPlay']){const b=$(id);if(!b)continue;
 b.addEventListener('click',e=>{if(FS.pass||!fsPending()||(typeof CS!=='undefined'&&CS.on))return;e.stopImmediatePropagation();e.preventDefault();
  const s=fsS(),first=!s.tries;try{SFX.select&&SFX.select();}catch(x){}
  fsCov(true,0);CS.fsL=true;setTimeout(()=>{if(CS.on)fsCov(false,.35);},560);
  csPlay(first?fsLaunch():fsLaunchShort(),{bg:[FS_BG('fs1_launch')||'hangar'],done:()=>{s.seen.launch=1;try{persist();}catch(x){}FS.pre=true;FS.pass=true;try{b.click();}finally{FS.pass=false;}setTimeout(()=>{FS.pre=false;},4000);
   let n=0;const iv=setInterval(()=>{n++;if((typeof state!=='undefined'&&state==='play')||n>60){clearInterval(iv);setTimeout(()=>fsCov(false,.6),350);}},50);}});},true);}
/* v29.8: 출격 컷신 앞뒤를 검은 화면으로 이어 붙임 — 컷신이 서서히 나타날 때 뒤의 함대 배경이, 끝날 때 메인 화면이 비치지 않도록 */
function fsCov(on,fade){let c=document.getElementById('fsCov');if(!c){c=document.createElement('div');c.id='fsCov';c.style.cssText='position:fixed;inset:0;z-index:95;background:#01030a;pointer-events:none;opacity:0;display:none';document.body.appendChild(c);}
 c.style.transition=fade?'opacity '+fade+'s ease':'none';if(on){c.style.display='block';c.style.opacity='1';}else{c.style.opacity='0';clearTimeout(c._t);c._t=setTimeout(()=>{if(c.style.opacity==='0')c.style.display='none';},(fade||0)*1000+30);}}
{const _ce=csEnd;csEnd=function(){if(CS.on&&CS.fsL){CS.fsL=false;fsCov(true,0);}
 else if(CS.on&&CS.q===CS_PRO&&fsPending()){fsCov(true,0);setTimeout(()=>{if(!CS.on)fsCov(false,.5);},1600);}return _ce.apply(this,arguments);};}
/* 프롤로그 시작도 검은 화면에서 바로 */
{const _cp=csPrologue;csPrologue=function(){fsCov(true,0);setTimeout(()=>{if(CS.on)fsCov(false,.35);},560);return _cp.apply(this,arguments);};}

/* 장면 중에는 피해를 받지 않음(무적 보호막 표시 없이) */
{const _h=hurt;hurt=function(){if(FSQ.on)return;return _h.apply(this,arguments);};}

/* ---------- v29.5 연출 도구: 표적 고리 · 발사와 가로막기 · 연출 카메라 · 플레이어 고정 ---------- */
const FSRG=new THREE.RingGeometry(.92,1,48);
function fsReticle(){const g=new THREE.Group();const mk=(r,o)=>{const m=new THREE.Mesh(FSRG,basicAdd(0xff2a2a,o));m.scale.setScalar(r);g.add(m);return m;};
 const a=mk(3.2,.9),b=mk(2.2,.7),c=mk(1.2,.9);const ticks=[];for(let k=0;k<4;k++){const t=new THREE.Mesh(new THREE.PlaneGeometry(.7,.14),basicAdd(0xff4040,.95));t.userData.k=k;g.add(t);ticks.push(t);}
 g.position.set(P.x,P.y,.2);scene.add(g);let t=0;
 fsqFx(d=>{if(!g.parent)return false;t+=d;g.position.set(P.x,P.y,.2);const k=Math.min(1,t/1.8);a.scale.setScalar(3.4-1.6*k);b.scale.setScalar(2.4-1.1*k);b.rotation.z+=d*2.2;a.rotation.z-=d*1.3;
  const blink=(Math.sin(t*(10+k*14))>0)?1:.35;a.material.opacity=.9*blink;c.material.opacity=.9*blink;
  for(const q of ticks){const ang=q.userData.k*Math.PI/2+t*.8,r=2.6-1.2*k;q.position.set(Math.cos(ang)*r,Math.sin(ang)*r,0);q.rotation.z=ang;}});
 return g;}
function fsFireIntercept(E){const V=E.V,p=V.g.position,q=E.prow.clone(),P0=V3(P.x,P.y,0);
 const ip=P0.clone().lerp(q,.16);ip.y+=.25;/* 가로막을 지점 */
 if(E.orb){scene.remove(E.orb);E.orb=null;}if(E.core){scene.remove(E.core);E.core=null;}if(E.sight){E.sight.visible=false;E.sight=null;}
 V.st='cut';const from=p.clone();let t=0;const T=1.25,ki=.84;/* 광선 머리가 가로막을 지점에 닿는 시각 = T*ki */
 tsTarget=.18;flare(q.x,q.y,q.z,40,0xff8060,.7);flash(.25);shake(1);try{SFX.boom&&SFX.boom(0);SFX.bigLaser&&SFX.bigLaser();}catch(e){}
 const ghosts=[];let hit=false;
 fsqFx(d=>{t+=d;
  if(!hit){const k=Math.min(1,t/T);/* 광선 머리 */const head=q.clone().lerp(P0,k);fsBeam(q,head,0xff3020,1.25,.06);fsBeam(q,head,0xffffff,.45,.06);flare(head.x,head.y,head.z,5,0xffb090,.12);
   /* 베가 돌진: ki 시점에 정확히 도착 */const u=Math.min(1,t/(T*ki)),e=u*u*(3-2*u);p.copy(from).lerp(ip,e);V.g.rotation.set(0,0,Math.sin(u*Math.PI)*-.9*Math.sign(ip.x-from.x||1));
   if(Math.random()<d*40){const gh=glow(0x8fe3ff,1.6,.6,true);gh.position.copy(p);scene.add(gh);ghosts.push({g:gh,t:0});}
   if(k>=ki){hit=true;fsImpact(E,ip);}}
  for(let i=ghosts.length-1;i>=0;i--){const g=ghosts[i];g.t+=d;g.g.material.opacity=Math.max(0,.6-g.t*1.2);if(g.t>.5){scene.remove(g.g);ghosts.splice(i,1);}}
  return !hit||ghosts.length>0;});}
function fsImpact(E,ip){const V=E.V,q=E.prow,p=V.g.position;FS.cam='impact';tsTarget=.3;if(E.ret){scene.remove(E.ret);E.ret=null;}
 flash(.5);shake(1.6);ring(ip.x,ip.y,ip.z,3.2,0xffffff,.5);try{SFX.boom&&SFX.boom(0);}catch(e){}
 const sh=glow(0x8fe3ff,4.6,.95,true);sh.position.copy(p);scene.add(sh);let t=0;const side=V3(1,0,0);
 fsqFx(d=>{t+=d;if(t<2.1){const pp=p;fsBeam(q,V3(pp.x,pp.y,pp.z),0xff3020,1.5,.08);fsBeam(q,V3(pp.x,pp.y,pp.z),0xffffff,.55,.08);
   /* 갈라진 광선: 플레이어 양옆을 스치고 지나감 */for(const s of[-1,1]){const a=V3(pp.x,pp.y,pp.z+.4),b=V3(P.x+s*(3.2+Math.sin(t*9)*.3),P.y+.3,9);fsBeam(a,b,0xff6040,.38,.08);fsBeam(a,b,0xfff0e0,.12,.08);}
   sh.position.copy(pp);sh.material.opacity=.55+.45*Math.random();sh.scale.setScalar(4.4+Math.random()*1.6);
   if(Math.random()<d*80)sparks.spawn(pp.x,pp.y,pp.z+.6,rnd(-7,7),rnd(-5,6),rnd(1,7),1.7,1.2,.7,rnd(.4,.9),.45,1.6);if(Math.random()<d*6)shake(.5);return true;}
  scene.remove(sh);ring(p.x,p.y,p.z,3.8,0x8fe3ff,.6);V.burn=true;FS.cam='watch';
  /* 그 자리에서 불타며 버팀 */E.dash=true;fsqFx(dd=>{if(!E.dash)return false;const pp=V.g.position;V.g.rotation.z=Math.sin(performance.now()*.004)*.25;
   if(Math.random()<dd*40)sparks.spawn(pp.x,pp.y,pp.z,rnd(-1,1),rnd(0,2),rnd(1,3),.6,.55,.5,rnd(.5,1),.9,1.6);if(Math.random()<dd*20)sparks.spawn(pp.x,pp.y,pp.z,rnd(-2,2),rnd(-1,2),rnd(-1,2),1.7,.8,.25,.5,.4,1.4);});
  return false;});}
{const _ch=cineCamHook;cineCamHook=function(rd){_ch(rd);try{if(!FS.cam||!FS.vq)return;const E=FS.vq,V=E.V,q=E.prow||fsProw(),f=1-Math.exp(-rd*3.2);let tp,tl;
  if(FS.cam==='side'){const mx=(P.x+q.x)/2,my=(P.y+q.y)/2,mz=(0+q.z)/2;const sx=(P.x>=0?1:-1);tp=V3(P.x+sx*15,P.y+5,9);tl=V3(mx,my,mz*.55);}
  else if(FS.cam==='impact'){const vp=V.g.position;const sx=(P.x>=0?1:-1);tp=V3(vp.x+sx*7,vp.y+2.6,vp.z+9);tl=V3((vp.x+P.x)/2,(vp.y+P.y)/2,vp.z-4);}
  else{const vp=V.g&&V.g.parent?V.g.position:V3(P.x,P.y,-6);tp=V3(P.x*.5,P.y+4.2,12);tl=V3(vp.x*.8,vp.y,vp.z-10);}
  camPos.x+=(tp.x-camPos.x)*f;camPos.y+=(tp.y-camPos.y)*f;camPos.z+=(tp.z-camPos.z)*f;lookT.copy(tl);}catch(e){}};}
{const _ex2=extUpdate;extUpdate=function(d,spd,play){_ex2(d,spd,play);try{if(FS.lockP&&P.alive){P.x=FS.lockP.x;P.y=FS.lockP.y;P.vx=0;P.vy=0;}}catch(e){}};}

/* 에필로그: 목발 짚은 테오 전신(CREW_FULL.teo_crutch)이 있으면 그 장면 동안만 바꿔 보여 줌 */
{const _cp2=csPlay;csPlay=function(script,o){try{if(script&&script[0]&&script[0].fsEpi&&window.CREW_FULL&&CREW_FULL.teo_crutch){const keep=CREW_FULL.teo;CREW_FULL.teo=CREW_FULL.teo_crutch;
   o=Object.assign({},o||{});const d=o.done;o.done=function(){CREW_FULL.teo=keep;return d&&d.apply(this,arguments);};const r=_cp2.call(this,script,o);
   const iv=setInterval(()=>{if(!CS.on){clearInterval(iv);if(CREW_FULL.teo===CREW_FULL.teo_crutch)CREW_FULL.teo=keep;}},500);return r;}}catch(e){}return _cp2.apply(this,arguments);};}
