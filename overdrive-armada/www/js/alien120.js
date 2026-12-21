/* v26.6 — 외계 종족 「이시르」 · 외계 라이벌 · 전투 전 컷신
   이시르: 말을 노래로 하는 종족. 관문 너머에서 「메아리」(이름을 먹는 것)에게 쫓겨 도망치다 31년 전 제1함대의 방어선에 막혔다.
   메아리는 이름을 가져가지만, 한 일(공적)로 붙인 칭호는 가져가지 못한다 → 이시르는 이름 대신 칭호로 서로를 부른다.
   조종사가 탄 보스(제1함대 무인함은 그대로 둠):
     티아맷·스킬라 = 「천 개의 알을 품은 자」 / 아비스 앵글러 = 「아래에서 기다린 자」 / 크리살리스·아스트레아 = 「빛을 쪼개는 자」
     크로노스 = 「시간을 세는 자」 / 헤르메스 = 라이벌 「N번 진 자」 / 타나토스 = 「마지막으로 노래한 자」(지휘관)
   라이벌: 외계 구간(제노스·생체 성운·탈라사·결정 미궁·시간 균열·소용돌이·지평선·코로나)의 중간 보스를 몰고 나타남.
           질 때마다 칭호가 바뀜(한 번 진 자 → 두 번 진 자 …). 6번 지면 「○○와 싸운 자」로 이름을 바꿈.
   처음 만나는 외계 보스는 전투 직전에 게임을 멈추고 짧은 컷신(건너뛰기 가능). 이후에는 통신으로만 말함.
   그림: CREW_IMG['mother_base'] 등 / CREW_FULL['mother'] / CINE_BG['exodus' · 'ithirdeck' · 'songhall']에 넣으면 자동 교체. */
'use strict';
const ALB={tiamat:'mother',scylla:'mother',angler:'deep',crysalis:'splitter',astrea:'splitter',kronos:'counter',hermes:'fallen',thanatos:'singer'};
window.ALB=ALB;
const ALSEC={xenos:1,bio:1,deep:1,prism:1,chrono:1,vortex:1,abyss:1,solar:1};
const AL={pb:null,rv:false,rvSt:0,m0:0,half:false,hitSaid:false,fz:false};window.AL=AL;
const alS=()=>{const s=save.al||(save.al={});s.seen=s.seen||{};s.cnt=s.cnt||{};s.kill=s.kill||{};s.rv=s.rv||{n:0,w:0};return s;};
const alNm=()=>(typeof pnGet==='function'&&pnGet())||(cmKo()?'교대자':'Relief');
function alJ(w,a,b){const c=w.charCodeAt(w.length-1);if(c>=0xAC00&&c<=0xD7A3)return (c-0xAC00)%28?b:a;return /[aeiouyAEIOUY]$/.test(w)?a:b;}
function fvName(ko){const s=alS(),n=s.rv.w;if(s.ren){const nm=alNm();return ko?nm+alJ(nm,'와','과')+' 싸운 자':'WHO FOUGHT '+nm.toUpperCase();}
 if(ko){if(!n)return'한 번도 지지 않은 자';const K=['한','두','세','네','다섯','여섯','일곱','여덟','아홉','열'];return(n<=10?K[n-1]+' 번':n+'번')+' 진 자';}
 return !n?'UNBROKEN':n===1?'ONCE-FALLEN':n===2?'TWICE-FALLEN':n===3?'THRICE-FALLEN':'FALLEN ×'+n;}
function alF(s,ko){const nm=alNm();return s.replace(/\{N가\}/g,nm+alJ(nm,'가','이')).replace(/\{N은\}/g,nm+alJ(nm,'는','은')).replace(/\{N와\}/g,nm+alJ(nm,'와','과')).replace(/\{N를\}/g,nm+alJ(nm,'를','을')).replace(/\{N\}/g,nm).replace(/\{F\}/g,fvName(ko));}
const alP=p=>[alF(p[0],true),alF(p[1],false)];
/* ================= 인물 ================= */
Object.assign(CREW,{
 mother:{name:'MOTHER',role:['이시르 · 천 개의 알을 품은 자','ITHIR · MOTHER OF A THOUSAND'],col:'#FF8FD0',quote:['우리 아이들은 처음으로 하늘을 보았다.','Our children have seen the sky for the first time.'],
  per:['자신을 「우리」라고 부른다. 둥지와 새끼를 지키는 일 앞에서는 어떤 협상도 하지 않는다.','She calls herself "we". Where the nest is concerned, she does not negotiate.'],
  bg:['천 개의 알을 품고 31년을 문 앞에서 버텼다. 그중 하늘을 본 아이는 제노스 행성에서 태어난 아이들이 처음이다.','She carried a thousand eggs through thirty-one years at the door. The ones hatched on Xenos are the first to ever see a sky.'],ex:['base','angry','defeat'],guest:1,foe:1,ith:1},
 deep:{name:'THE DEEP',role:['이시르 · 아래에서 기다린 자','ITHIR · SHE WHO WAITED BELOW'],col:'#3FD8C8',quote:['여기는 아무도 이름을 부르지 않는다.','No one calls names down here.'],
  per:['느리고 조용하다. 불쌍히 여기는 것을 가장 싫어한다.','Slow and quiet. Hates being pitied above all.'],
  bg:['메아리가 이름을 부를까 봐 탈라사의 바다 밑바닥에서 11년을 숨어 지냈다. 내려오는 빛은 모두 먹었다.','Afraid the Echo would call her name, she hid on the floor of Thalassa\'s sea for eleven years, devouring every light that came down.'],ex:['base','angry','defeat'],guest:1,foe:1,ith:1},
 splitter:{name:'SPLITTER',role:['이시르 · 빛을 쪼개는 자','ITHIR · THE LIGHTSPLITTER'],col:'#8FE3FF',quote:['노래는 훔칠 수 있다. 빛은 훔칠 수 없다.','Songs can be stolen. Light cannot.'],
  per:['오만하고 아름다운 것에 집착한다. 싸움도 작품이라고 생각한다.','Arrogant, obsessed with beauty. Treats every battle as a work of art.'],
  bg:['노래를 버리고 빛의 굴절로만 말하는 유일한 이시르. 그래서 메아리가 끝내 찾지 못했다.','The only Ithir who abandoned song and speaks in refracted light. That is why the Echo never found her.'],ex:['base','angry','defeat'],guest:1,foe:1,ith:1},
 counter:{name:'COUNTER',role:['이시르 · 시간을 세는 자','ITHIR · COUNTER OF HOURS'],col:'#E8C27A',quote:['멈추면, 그 사이에 누군가가 잊힌다.','If I stop, someone is forgotten in between.'],
  per:['늙고 정확하다. 모든 것을 초 단위로 말한다. 화를 내는 대신 숫자를 하나 더 센다.','Old and exact. Speaks in seconds. Instead of raging, he counts one more.'],
  bg:['문이 닫힌 순간부터 한 번도 세는 것을 멈추지 않았다. 문 앞은 바깥과 같은 속도로 시간이 흐르는 곳이라, 그의 31년은 우리의 31년과 같다. 31년 전 문 앞에 있던 일만 명을 기억하는 마지막 증인.','He has not stopped counting since the door closed. Time at the door runs as it does outside, so his thirty-one years are ours. The last witness to the ten thousand at the door.'],ex:['base','angry','defeat'],guest:1,foe:1,ith:1},
 fallen:{role:['외계 라이벌 · 이시르 추격대','ALIEN RIVAL · ITHIR PURSUIT WING'],col:'#5CF2A8',quote:['공짜로 받은 이름이라니, 반칙이다.','A name you got for free? That\'s cheating.'],
  per:['젊고 시끄럽고 솔직하다. 질 때마다 기뻐한다. 지는 것도 한 일이라서, 새 칭호가 생기기 때문이다.','Young, loud, honest. He is delighted every time he loses — a loss is a deed, and a deed earns a new title.'],
  bg:['알에서 나오기 전에 어미의 이름을 메아리에게 빼앗겼다. 그래서 자기 이름의 노래를 모른다. 진 횟수만큼 날개 장갑에 칼자국을 긋는다.','The Echo took his mother\'s name before he hatched, so he never heard the song of his own. He carves one mark on his wing for every loss.'],ex:['base','grin','fierce','hurt'],guest:1,foe:1,ith:1},
 singer:{name:'LAST SINGER',role:['이시르 지휘관 · 마지막으로 노래한 자','ITHIR COMMANDER · THE LAST SINGER'],col:'#E6E6FF',quote:['나는 노래하지 않는다. 아직 이름이 있기 때문에.','I do not sing. I still have a name.'],
  per:['말이 없다. 목의 빛으로만 뜻을 전한다. 한 번 한 말은 바꾸지 않는다.','Silent. Speaks only through the light in her throat. Never takes back a word.'],
  bg:['이시르에게 남은 마지막 진짜 이름을 지니고 있다. 그 이름이 새어 나가지 않도록 은빛 걸쇠로 입을 잠갔다.','She carries the last true name the Ithir have left, and sealed her mouth with a silver clasp so it cannot escape.'],ex:['base','sing','sorrow','resolve'],guest:1,foe:1,ith:1}});
Object.defineProperty(CREW.fallen,'name',{get(){return fvName(cmKo());},enumerable:true,configurable:true});
/* 그림이 오기 전 신호 그림 */
(function(){const X=window.CREW_IMG||(window.CREW_IMG={});
 const mk=(id,col,o)=>{if(X[id+'_base'])return;try{const c=document.createElement('canvas');c.width=312;c.height=378;const g=c.getContext('2d');
  let gr=g.createLinearGradient(0,0,0,378);gr.addColorStop(0,'#071216');gr.addColorStop(1,'#03070a');g.fillStyle=gr;g.fillRect(0,0,312,378);
  gr=g.createRadialGradient(156,150,10,156,170,230);gr.addColorStop(0,col+'55');gr.addColorStop(1,col+'00');g.fillStyle=gr;g.fillRect(0,0,312,378);
  g.fillStyle='#0a1418';g.strokeStyle=col;g.lineWidth=3;g.beginPath();g.moveTo(34,378);g.quadraticCurveTo(52,270,124,252);g.lineTo(188,252);g.quadraticCurveTo(260,270,278,378);g.closePath();g.fill();g.stroke();
  g.beginPath();g.moveTo(156,40);g.bezierCurveTo(222,52,214,180,180,236);g.lineTo(132,236);g.bezierCurveTo(98,180,90,52,156,40);g.closePath();g.fill();g.stroke();
  g.beginPath();g.moveTo(156,40);g.quadraticCurveTo(160,10,190,0);g.moveTo(156,40);g.quadraticCurveTo(150,8,118,2);g.stroke();
  g.fillStyle=col;for(const[x,y,r]of[[134,138,9],[178,138,9],[142,164,5],[170,164,5]]){g.beginPath();g.arc(x,y,r,0,7);g.fill();}
  g.globalAlpha=.8;for(let i=0;i<3;i++){g.beginPath();g.moveTo(140,248+i*9);g.lineTo(172,248+i*9);g.stroke();}g.globalAlpha=1;
  o&&o(g,col);g.globalAlpha=.16;g.fillStyle='#000';for(let y=0;y<378;y+=4)g.fillRect(0,y,312,2);g.globalAlpha=1;
  g.strokeStyle=col;g.globalAlpha=.6;g.lineWidth=2;g.strokeRect(8,8,296,362);g.globalAlpha=1;g.fillStyle=col;g.font='700 15px monospace';g.textAlign='center';g.fillText('SONG ONLY · ITHIR',156,354);X[id+'_base']=c.toDataURL('image/jpeg',.82);}catch(e){}};
 mk('mother','#FF8FD0',(g,c)=>{g.fillStyle=c;for(let i=0;i<7;i++){g.globalAlpha=.75;g.beginPath();g.arc(96+i*20,44+Math.abs(i-3)*12,8,0,7);g.fill();}g.globalAlpha=1;});
 mk('deep','#3FD8C8',(g,c)=>{g.strokeStyle=c;g.lineWidth=2;g.beginPath();g.moveTo(156,40);g.quadraticCurveTo(230,20,236,80);g.stroke();g.fillStyle=c;g.beginPath();g.arc(236,88,10,0,7);g.fill();});
 mk('splitter','#8FE3FF',(g,c)=>{g.fillStyle=c;g.globalAlpha=.7;for(const[x,y]of[[70,250],[242,250],[96,236],[216,236]]){g.beginPath();g.moveTo(x,y);g.lineTo(x+10,y-60);g.lineTo(x+20,y);g.closePath();g.fill();}g.globalAlpha=1;});
 mk('counter','#E8C27A',(g,c)=>{g.strokeStyle=c;g.lineWidth=2;for(let i=0;i<3;i++){g.beginPath();g.ellipse(156,270+i*16,70-i*10,8,0,0,7);g.stroke();}});
 mk('fallen','#5CF2A8',(g,c)=>{g.strokeStyle=c;g.lineWidth=3;for(let i=0;i<5;i++){g.beginPath();g.moveTo(222+i*9,282);g.lineTo(230+i*9,330);g.stroke();}});
 mk('singer','#E6E6FF',(g,c)=>{g.fillStyle='#c8ccd8';g.fillRect(130,200,52,16);g.strokeStyle=c;g.lineWidth=1.5;g.strokeRect(130,200,52,16);});})();
/* ================= 화면 효과 ================= */
(function(){const st=document.createElement('style');st.textContent=`
#cmP.ith{border-color:var(--c)!important;box-shadow:0 0 0 1px var(--c),0 0 30px -8px var(--c)!important}#cmP.ith .t{text-shadow:0 0 12px rgba(140,255,220,.35)}
#csX.ith .dlg{box-shadow:0 0 0 1px var(--c,#7fe),0 0 46px -12px var(--c,#7fe)}#csX.ith .dlg .tx{text-shadow:0 0 14px rgba(140,255,220,.4)}
#csX.ith .dlg::after{content:'ITHIR SONG · TRANSLATED';position:absolute;right:14px;top:-18px;font:600 10px "Chakra Petch",monospace;letter-spacing:.24em;color:rgba(160,255,225,.75)}
#csX.ith .art.r.on{filter:drop-shadow(0 0 18px rgba(120,255,210,.25))}`;document.head.appendChild(st);})();
{const _s=cmShow;cmShow=function(m){const r=_s.apply(this,arguments);try{const C=CREW[m.who],p=CM.el;p.classList.toggle('ith',!!(C&&C.ith));if(C&&C.ith)p.querySelector('.hh').textContent=m.who==='fallen'?'RIVAL · ITHIR SONG':'ITHIR SONG · TRANSLATED';}catch(e){}return r;};}
{const _n=csNext;csNext=function(){const r=_n.apply(this,arguments);try{const x=document.getElementById('csX'),b=CS.on&&CS.q[CS.i];if(b&&b.t==='say'){const C=CREW[b.w];x.classList.toggle('ith',!!(C&&C.ith));if(C&&C.ith)x.style.setProperty('--c',C.col);}if(!CS.on)x.classList.remove('ith');}catch(e){}return r;};}
/* ================= 대사 ================= */
const AL_IN={
 mother:[['아이들아, 둥지로. 어미가 노래를 시작한다.',"Children, to the nest. Mother begins to sing."],['또 왔느냐, 문지기. 이번엔 무엇을 가져가려고.',"Back again, gatekeeper. What will you take this time?"],['우리 아이 하나가 너희 배를 보고 웃었다. 너는 그 아이에게 무엇을 쏠 테냐.',"One of our children laughed at the sight of your ship. What will you fire at that child?"]],
 deep:[['…빛이다. 또 빛이 내려왔다.',"...Light. More light coming down."],['위는 시끄럽다. 너도 시끄럽다.',"It is loud up there. You are loud too."],['내려와라. 여기는 아무도 이름을 부르지 않는다.',"Come down. No one calls names down here."]],
 splitter:[['다시 왔군. 색이 하나뿐인 것들.',"Back again. The one-colored things."],['빛을 봐라. 그리고 피해 봐라. 둘 다 할 수 있다면.',"Look at the light. Then dodge it. If you can do both."],['오늘의 작품은 너다, 문지기.',"Today's masterpiece is you, gatekeeper."]],
 counter:[['9억 7,763만 3천 초. 늦었다.',"977,633,000 seconds. You are late."],['한 번 더 세어 주마. 네가 떨어질 때까지.',"I will count once more. Until you fall."],['시간은 공평하다. 너희에게만 빨리 흐를 뿐.',"Time is fair. It merely runs faster for you."]],
 singer:[['[목 빛 해독] 물러서라. 두 번 말하지 않는다.',"[Throat-light decoded] Stand down. I will not say it twice."],['[목 빛 해독] 문지기의 아이야. 오늘은 무엇을 배우러 왔느냐.',"[Throat-light decoded] Child of the gatekeepers. What have you come to learn today?"]]};
const AL_HALF={
 mother:[['천 개 중에 하나라도 남으면, 우리는 진 것이 아니다.',"If one in a thousand survives, we have not lost."],['아프구나. 아이들이 듣지 않게 조용히 아프마.',"It hurts. I will hurt quietly, so the children do not hear."]],
 deep:[['…따뜻하다. 너희 탄환은.',"...Warm. Your shots are warm."],['더 깊이. 더 깊이.',"Deeper. Deeper."]],
 splitter:[['흠집이 났군. …흠집도 빛을 쪼갠다. 나쁘지 않다.',"A scratch. ...Scratches split light too. Not bad."],['대칭이 깨졌다. 다시 맞춘다.',"Symmetry broken. Rebalancing."]],
 counter:[['초가 길어진다. 좋지 않은 징조다.',"The seconds grow long. A bad sign."],['아직 세고 있다. 아직.',"Still counting. Still."]],
 singer:[['[목 빛 해독] …걸쇠가 흔들린다.',"[Throat-light decoded] ...The clasp is shaking."],['[목 빛 해독] 이 정도로는 노래하지 않는다.',"[Throat-light decoded] This is not enough to make me sing."]]};
const AL_OUT={
 mother:[['…다른 별을 찾아라, 아이들아. 이번엔 문이 없는 곳으로.',"...Find another world, children. One with no doors this time."],['노래가… 끊긴다. 누가 대신 불러 주겠느냐.',"The song... breaks. Who will sing it now?"]],
 deep:[['물 위는… 이렇게 밝았구나.',"So the surface... was this bright."],['…이제 올라가도 되겠다.',"...I suppose I can go up now."]],
 splitter:[['…부서지는 것도 아름답군. 처음 알았다.',"...Breaking is beautiful too. I never knew."],['기억해 둬라. 내 마지막 색은 너희가 만든 거다.',"Remember. My last color was one you made."]],
 counter:[['…세는 것을 멈춰도 되겠군.',"...I suppose I may stop counting."],['마지막 숫자는 네가 기억해라.',"You keep the last number."]],
 singer:[['[목 빛 해독] 아직이다. 아직 이 이름을 줄 수는 없다.',"[Throat-light decoded] Not yet. I cannot give this name yet."],['[목 빛 해독] 너희 사령관에게 전해라. 숫자는 일만이었다고.',"[Throat-light decoded] Tell your commander. The number was ten thousand."]]};
const AL_AFTER={
 mother:['aria','base',['격파 확인. …지상의 작은 생체 반응들이 흩어지고 있습니다. 추적하지 않겠습니다.',"Kill confirmed. ...Small life signs on the ground are scattering. I will not pursue."]],
 deep:['luna','worry',['물 위가 밝았대요. …괜히 마음이 이상하네요.',"She said the surface was bright. ...I feel strange about that."]],
 splitter:['sera','base',['마지막 빛 패턴은 번역 안 했어요. 그냥 예뻐서 저장해 뒀어요.',"I didn't translate that last light pattern. I just saved it. It was pretty."]],
 counter:['raven','resolve',['…마지막 숫자는 내가 기억하겠소.',"...I will remember the last number."]],
 singer:['aria','focus',['적 지휘관 신호 소실. 다른 이시르 함선들의 노래가… 전부 멈췄습니다.',"Enemy commander's signal lost. The songs of the other Ithir ships... have all stopped."]]};
const FV_HAIL=[
 ['나는 「한 번도 지지 않은 자」. 네 이름이 진짜인지 확인하러 왔다, {N}.',"I am Unbroken. I came to see if your name is real, {N}."],
 ['나는 「한 번 진 자」! 이 이름, 마음에 든다. 너에게서 왔으니까.',"I am Once-Fallen! I like this name. It came from you."],
 ['「두 번 진 자」다. 오늘은 이름을 바꾸러 왔다. 좋은 쪽으로.',"Twice-Fallen. I came to change my name today. For the better."],
 ['{N}! 오늘도 이름 하나 받으러 왔다.',"{N}! I came to earn another name today."],
 ['어제 하루 종일 네 선회를 따라 했다. 확인해 봐라.',"I spent all of yesterday copying your turns. Check my work."],
 ['날개에 칼자국 그을 자리가 얼마 안 남았다. 그러니까 오늘은 이긴다.',"I'm running out of room on my wing for marks. So today I win."]];
const FV_REN=[['「{F}」, 출격! …좋다. 이름을 말할 때마다 기분이 좋아.',"{F}, launching! ...Good. Saying my name feels good every time."],['오늘은 이름을 바꾸지 않아도 된다. 그냥 싸우자, {N}.',"No need to change names today. Let's just fight, {N}."],['다음 이름은 「{N를} 이긴 자」다. 기다려라.',"My next name will be Who-Beat-{N}. Wait for it."]];
const FV_HALF=[['그거다! 그 기동, 이름 붙여도 되나?',"That! That move — can I name it?"],['아프다! 좋다! 계속해!',"It hurts! Good! Keep going!"],['잠깐, 그건 어떻게 한 거야?',"Wait, how did you do that?"]];
const FV_LOSE=[['또 졌다! 이제 내 이름은 「{F}」다! 고맙다, {N}!',"Lost again! My name is {F} now! Thanks, {N}!"],['칼자국 하나 추가. …다음엔 네 날개에 그어 주마.',"One more mark. ...Next time I carve one on your wing."],['기억해라. 지는 쪽이 더 많이 배운다. 그러니까 다음엔 내가 이긴다.',"Remember: the loser learns more. So next time, I win."]];
function alSay(id,who,p,ex,o){try{cmSay('al_'+id+'_'+Math.round(clock*10),who,alP(p),Object.assign({pri:5,dur:4.6,ex:ex||'base',cat:'story',cd:1},o||{}));}catch(e){}}
/* ================= 컷신 대본 ================= */
const aS=(w,e,ko,en)=>({t:'say',w,e,side:'r',x:alP([ko,en])}),aC=(w,e,ko,en)=>({t:'say',w,e,x:alP([ko,en])}),aN=(ko,en)=>({t:'nar',x:alP([ko,en])});
const AL_FC=()=>[aC('sera','alert','잠깐만요. 적 함선에서 나오는 건 무선이 아니라… 노래예요.',"Wait. What's coming off that ship isn't radio. It's... singing."),
 aC('sera','base','번역기 돌릴게요. 신뢰도 61퍼센트. 단어 몇 개는 틀릴 수 있어요.',"Running the translator. Confidence sixty-one percent. Some words may be wrong."),
 aC('aria','focus','종족 식별 불가. 데이터베이스에 「이시르」로 임시 등록합니다. 그들이 스스로를 부르는 소리입니다.',"Species unidentified. Logging them as \"Ithir\" for now. It is the sound they use for themselves.")];
const AL_PRE={
 mother:()=>[aN('행성 전체가 숨을 쉬고 있었다. 지표면의 둥지들이 일제히 빛을 내더니, 하나의 목소리로 노래하기 시작했다.',"The whole planet was breathing. The nests on its surface lit up at once and began to sing in a single voice."),
  aS('mother','base','문지기의 배로구나. 31년 동안 우리를 문 앞에 세워 두던 그 배.',"A gatekeeper's ship. The kind that kept us standing at the door for thirty-one years."),
  aC('aria','focus','교신 내용 분석 중입니다. …조종사님, 상대는 저희를 다른 함대로 여기고 있습니다.',"Analyzing the transmission. ...Pilot, they believe we are another fleet."),
  aS('mother','angry','다른 함대? 너희 배에서 같은 냄새가 난다. 쇠와 명령의 냄새.',"Another fleet? Your ships smell the same. Iron, and orders."),
  aS('mother','base','이 별에서 우리 아이들은 처음으로 하늘을 보았다. 천 개의 알 중에 하늘을 본 것은 이 아이들이 처음이다.',"On this world our children saw a sky for the first time. Of a thousand eggs, these are the first to ever see one."),
  aS('mother','angry','그러니 돌아가라. 아니면, 어미가 어떻게 싸우는지 보고 가라.',"So turn back. Or stay, and see how a mother fights.")],
 deep:()=>[aN('수심 4,000미터. 계기판의 빛이 모두 꺼진 뒤에도, 바닥에서 작은 등불 하나가 흔들리고 있었다.',"Four thousand meters down. After every light on the console had gone dark, one small lamp still swayed on the sea floor."),
  aS('deep','base','…또 빛이 내려왔다.',"...More light, coming down."),
  aS('deep','base','11년 동안 내려온 빛은 모두 먹었다. 배가 고파서가 아니다. 위로 올라가면, 그것이 내 이름을 부를까 봐.',"For eleven years I ate every light that came down. Not from hunger. If I went up, it might call my name."),
  aC('luna','worry','저 아래에서 11년을 혼자 있었다고요…?',"She's been down there alone for eleven years...?"),
  aS('deep','angry','불쌍해하지 마라, 작은 빛. 그 빛도 먹을 수 있다.',"Do not pity me, little light. I can eat that light too.")],
 splitter:()=>[aN('미궁의 모든 결정면이 한꺼번에 돌아섰다. 수천 갈래로 쪼개진 빛이 우리 함대를 비추었다. 공격이 아니었다. 관찰이었다.',"Every facet of the maze turned at once. Light, split a thousand ways, fell across our fleet. It was not an attack. It was an appraisal."),
  aS('splitter','base','너희 무기는 빛을 한 가지 색으로만 쓰는군. 낭비다. 그리고 못생겼다.',"Your weapons use light in one color only. Wasteful. And ugly."),
  aC('sera','doubt','…목소리가 없어요. 빛이 굴절되는 패턴으로 말하고 있어요. 노래를 하지 않는 이시르라니.',"...There's no voice. She's speaking in refraction patterns. An Ithir who doesn't sing."),
  aS('splitter','base','노래는 훔칠 수 있다. 빛은 훔칠 수 없지. 그것은 그걸 몰랐고, 나는 알았다.',"A song can be stolen. Light cannot. It never knew that. I did."),
  aS('splitter','angry','앉아서 구경해라, 문지기. 아름다운 것을 부수는 데 얼마나 걸리는지 보여 주지.',"Sit and watch, gatekeeper. I will show you how long it takes to break something beautiful.")],
 counter:()=>[aN('시계들이 거꾸로 돌기 시작했다. 함교의 날짜 표시가 31년 전 그날에서 멈췄다.',"The clocks began to run backward. The date on the bridge display stopped on a day thirty-one years ago."),
  aS('counter','base','문이 닫힌 지 9억 7,763만 2,048초. 너희는 31년이라고 부르더군. 짧은 말이다.',"977,632,048 seconds since the door closed. You call it thirty-one years. A short word for it."),
  aS('counter','base','나는 한 번도 세는 것을 멈추지 않았다. 멈추면, 그 사이에 누군가가 잊힐 테니까.',"I have never once stopped counting. If I stop, someone is forgotten in between."),
  aC('raven','resolve','…나도 세었소. 다른 방식으로.',"...I counted too. In a different way."),
  aS('counter','angry','그렇다면 너도 알겠지. 늦은 쪽이 갚아야 한다는 것을. 9억 7,763만 2,049초.',"Then you know: the one who is late must pay. 977,632,049.")],
 fallen:()=>[aN('요격기 한 대가 대열에서 빠져나와 정면으로 다가왔다. 날개 장갑에는 아무 표시도 없었다. 아직은.',"One interceptor broke formation and came straight at us. Its wing armor bore no marks. Not yet."),
  aS('fallen','grin','문지기의 새 조종사! 너 이름이 있다며? 태어날 때부터?',"The gatekeepers' new pilot! They say you have a name? Since birth?"),
  aS('fallen','base','나는 「한 번도 지지 않은 자」다. 내가 한 일로 얻은 이름이다. 너희처럼 공짜로 받은 게 아니라고.',"I am Unbroken. I earned that name by what I did. Not handed it for free, like you."),
  ((save.rv&&(save.rv.intro||save.rv.n>0))?aC('aria','focus','조종사님, 상대 기체의 기동이 리겔 대위와 닮았습니다. …아니요, 더 거칩니다.',"Pilot, that craft moves like Captain Rigel's. ...No. Rougher."):
   aC('aria','focus','조종사님, 저 기체는 편대 기동을 하지 않습니다. 혼자 싸우는 법만 아는 비행입니다. …아무도 가르쳐 주지 않은 기동이에요.',"Pilot, that craft flies no formation at all. It only knows how to fight alone. ...Maneuvers nobody ever taught it.")),
  aS('fallen','fierce','자, {N}. 그 이름이 진짜인지 확인해 보자.',"Come on, {N}. Let's see if that name is real."),
  {t:'vs',who:'fallen',e:'fierce',tag:'RIVAL · ITHIR'}],
 singer:()=>[aN('지평선 가장자리에서 빛이 휘어졌다. 그 안에서, 은빛 걸쇠로 입을 잠근 존재가 천천히 고개를 들었다.',"Light bent at the edge of the horizon. Within it, a figure with a silver clasp across its mouth slowly raised its head."),
  aC('sera','alert','이 신호… 다른 이시르들이 전부 여기에 맞춰서 노래하고 있었어요. 지휘관이에요.',"This signal... every other Ithir has been singing in time to it. This is their commander."),
  aS('singer','base','[목 빛 해독] 나는 노래하지 않는다. 나에게는 아직 이름이 있기 때문에.',"[Throat-light decoded] I do not sing. I still have a name."),
  aS('singer','resolve','[목 빛 해독] 문지기의 아이야. 너희가 막은 것이 무엇이었는지, 아직 모르는구나.',"[Throat-light decoded] Child of the gatekeepers. You still do not know what it was you held back."),
  aC('aria','focus','에너지 반응 계측 불가. 조종사님, 지금까지의 어떤 적과도 다릅니다.',"Energy readings off the scale. Pilot, this is unlike anything we have faced."),
  aS('singer','resolve','[목 빛 해독] 그렇다면 보여 주마. 31년 동안 문 앞에서 우리가 무엇이 되었는지.',"[Throat-light decoded] Then I will show you. What we became, in thirty-one years at the door.")]};
const AL_T={mother:['천 개의 알을 품은 자','Mother of a Thousand'],deep:['아래에서 기다린 자','She Who Waited Below'],splitter:['빛을 쪼개는 자','The Lightsplitter'],counter:['시간을 세는 자','Counter of Hours'],fallen:['라이벌 등장','A Rival Appears'],singer:['마지막으로 노래한 자','The Last Singer']};
/* 전투를 멈추고 컷신 */
function alFreeze(script){csPlay(script,{done:()=>{if(AL.fz&&state==='pause'){state='play';last=performance.now();}AL.fz=false;}});if(state==='play'){state='pause';AL.fz=true;try{SFX.laser(false);}catch(e){}}}
function alPre(p){const s=alS();const sc=[{t:'card',k:['ENEMY CONTACT','ENEMY CONTACT'],h:AL_T[p],s:[CREW[p].name,CREW[p].name],d:1900}];if(!s.fc){s.fc=1;sc.push(...AL_FC());}sc.push(...AL_PRE[p]());alFreeze(sc);}
/* ================= 보스 ================= */
{const _sb=spawnBoss;spawnBoss=function(){const r=_sb.apply(this,arguments);try{AL.pb=null;if(boss&&run&&!run.test){const p=ALB[boss.def.key];if(p)AL.pb={b:boss,p,st:0,half:false};}}catch(e){}return r;};}
function alBossStart(B){const s=alS(),p=B.p,first=!s.seen[p],n=s.cnt[p]||0;s.cnt[p]=n+1;s.seen[p]=1;try{persist();}catch(e){}
 if(p==='fallen'){alRvStart(true,first);return;}
 if(first&&csAuto()){alPre(p);return;}
 const L=AL_IN[p];alSay('in','' +p,L[n%L.length],n%3===2?'angry':'base',{pri:6});}
function alBossKill(){const B=AL.pb;if(B)B.dead=1;AL.pb=null;if(!B||!run||run.test)return;const s=alS(),p=B.p,k=s.kill[p]||0;s.kill[p]=k+1;
 if(p==='fallen'){alRvWin();return;}try{persist();}catch(e){}
 const L=AL_OUT[p];alSay('out',p,L[k%L.length],'defeat',{pri:6,dur:5});
 if(!k){const A=AL_AFTER[p];setTimeout(()=>{if(state==='play'||state==='cards')alSay('aft',A[0],A[2],A[1],{pri:4,dur:4.4});},5600);}}
{const _cs=cmStory;cmStory=function(ev){try{if(ev==='bosskill'&&AL.pb&&!AL.pb.dead)alBossKill();}catch(e){}return _cs.apply(this,arguments);};}
/* ================= 라이벌 ================= */
function alRvStart(isBoss,first){const s=alS();if(!isBoss){s.rv.n++;}AL.rv=true;AL.rvBoss=isBoss;AL.half=false;AL.hitSaid=false;AL.m0=run.mids||0;AL.sh=P.shield;try{persist();}catch(e){}
 if(first&&csAuto()){alPre('fallen');return;}
 rvVS({who:'fallen',ex:s.rv.w?'grin':'fierce',tag:'RIVAL · ITHIR'});
 const w=s.rv.w,L=s.ren?FV_REN[(s.rv.n+s.cnt.fallen)%FV_REN.length]:w<3?FV_HAIL[w]:FV_HAIL[3+(s.rv.n%3)];setTimeout(()=>{if(AL.rv)alSay('rv',w?'fallen':'fallen',L,'grin',{pri:6,dur:5});},1500);
 if(s.rv.w===1&&!s.rvRx){s.rvRx=1;setTimeout(()=>{if(AL.rv)alSay('rvrx','luna',['저 외계인, 진 걸 자랑하고 있어요… 이름이 바뀌었대요.',"That alien is bragging about losing... he says his name changed."],'smile',{pri:4,dur:4.2});},7400);}}
function alRvWin(){const s=alS();AL.rv=false;s.rv.w++;try{persist();}catch(e){}const L=FV_LOSE[(s.rv.w-1)%FV_LOSE.length];setTimeout(()=>alSay('rvl','fallen',L,'hurt',{pri:6,dur:5}),900);}
{const _sm=spawnMid;spawnMid=function(k){const r=_sm.apply(this,arguments);try{const sk=Object.keys(SECTORS).find(q=>SECTORS[q]===sector);const fs=typeof FX7!=='undefined'&&FX7.first&&FX7.first();
  if(mid&&mid.key!=='ace'&&run&&!run.test&&!fs&&ALSEC[sk]&&!(typeof RV!=='undefined'&&RV.on)){const s=alS();if(Math.random()<(s.rv.n?.38:.6)){AL.rvPend=mid;}}}catch(e){}return r;};}
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);if(!play||d<=0)return;try{
  const B=AL.pb;if(B&&!B.dead&&B.st===1&&(B.b.st==='dying'||B.b.st==='dead')){alBossKill();}
  else if(B&&boss===B.b){if(B.st===0&&boss.st==='fight'){B.st=1;alBossStart(B);}
   else if(B.st===1&&!B.half&&boss.core&&boss.core.hp<boss.core.max*.5&&!CS.on){B.half=true;if(B.p==='fallen'){const L=FV_HALF[alS().rv.w%3];alSay('rvh','fallen',L,'grin',{pri:5,dur:3.8});}else{const L=AL_HALF[B.p];alSay('half',B.p,L[(alS().cnt[B.p]||1)%L.length],'angry',{pri:5,dur:4.2});}}}
  if(AL.rvPend){if(mid!==AL.rvPend)AL.rvPend=null;else if(mid.st==='fight'){AL.rvPend=null;const s=alS();alRvStart(false,!s.seen.fallen);s.seen.fallen=1;}}
  if(AL.rv&&!AL.rvBoss){if(!mid){if(run&&(run.mids||0)>AL.m0)alRvWin();else AL.rv=false;}
   else if(!CS.on){if(!AL.half&&mid.hp<mid.max*.5){AL.half=true;const L=FV_HALF[alS().rv.n%3];alSay('rvh','fallen',L,'grin',{pri:5,dur:3.8});}
    if(!AL.hitSaid&&P.shield<AL.sh-10){AL.hitSaid=true;alSay('rvhit','fallen',['맞혔다! 지금 그거, 내 이름에 넣어도 되겠지?',"A hit! I can put that one in my name, right?"],'grin',{pri:4,dur:3.2});}AL.sh=Math.max(P.shield,AL.sh-40*d);}}
  if(AL.rv&&AL.rvBoss&&!boss)AL.rv=false;
 }catch(e){}};}
/* ================= 스토리 에피소드 (승무원·통신 > 스토리) ================= */
if(typeof CS_EPS!=='undefined'){
 const ep=(id,bg,w,t,need,hint,fn)=>{const E={id,kk:'ALIEN FILE',bg,w,t,need,hint};Object.defineProperty(E,'S',{get:fn,enumerable:true});CS_EPS.push(E);};
 const sn=p=>s=>!!(s.al&&s.al.seen&&s.al.seen[p]),fl=()=>{try{return cmSave().flags||{};}catch(e){return{};}};
 for(const p of['mother','deep','splitter','counter','fallen','singer'])ep('al_'+p,['ithirdeck','voidgate'],p,AL_T[p],sn(p),[`${CREW[p].role[0].split(' · ')[1]||'이시르'}와 처음 교전`,'First battle with '+(CREW[p].role[1].split(' · ')[1]||'the Ithir')],()=>AL_PRE[p]());
 ep('al_x1',['exodus','voidgate'],'counter',['문 앞의 일만 명','Ten Thousand at the Door'],s=>!!fl().f7&&Object.keys((s.al&&s.al.seen)||{}).length>=2,['스토리 7장 · 이시르 2종 이상과 교전','Story ch. 7 · fought 2+ kinds of Ithir'],()=>[
  aN('「시간을 세는 자」는 격추되기 직전, 기록 한 묶음을 보내왔다. 31년 전 관문 안쪽, 제1함대의 눈에 비친 장면이었다.',"Just before he went down, the Counter of Hours sent us a bundle of records. Thirty-one years ago, inside the Gate, as seen through the First Fleet's eyes."),
  aS('counter','base','보아라. 너희 제1함대가 문을 막아섰을 때, 우리 배 앞에 무엇이 있었는지.',"Look. When your First Fleet barred the door, see what stood in front of our ships."),
  aN('화면 가득 작은 배들이 떠 있었다. 무장은 없었다. 배마다 같은 빛이 깜박이고 있었다. 세라가 번역했다. 「아이들이 타고 있다.」',"The screen was full of small ships. Unarmed. Each one blinked the same light. Sera translated it: \"Children aboard.\""),
  aC('sera','alert','…피난선이에요. 전부 다.',"...They're refugee ships. Every one of them."),
  aS('counter','base','우리는 빼앗으러 온 것이 아니다. 도망치고 있었다. 우리 뒤에, 이름을 먹는 것이 오고 있었으니까.',"We did not come to take. We were running. Behind us came the thing that eats names."),
  aC('raven','resolve','제독은… 마지막에 알았던 거요. 그래서 문을 닫으라 했지. 저들을 막으려던 게 아니라, 뒤에 오는 것을 막으려고.',"The Admiral... he understood, at the end. That's why he ordered the door closed. Not to stop them. To stop what followed them."),
  aS('counter','angry','그리고 문은 우리 앞에서 닫혔다. 그 앞에 일만 명이 있었다.',"And the door closed in front of us. Ten thousand of us stood before it."),
  aC('raven','resolve','…그 스위치를 누른 것이 나였소.',"...I was the one who threw that switch."),
  aS('counter','base','알고 있다. 9억 7,763만 초 동안 나는 그 손을 미워했다. 오늘은… 잘 모르겠다.',"I know. For 977 million seconds, I hated that hand. Today... I am not sure."),
  aN('기록은 거기서 끝났다. 그날 밤 레이븐은 4,012개의 이름이 적힌 수첩 맨 뒤에 숫자 하나를 더 적었다. 10,000.',"The records ended there. That night, on the last page of the notebook that held 4,012 names, Raven wrote one more number. 10,000.")]);
 ep('al_x2',['ithirdeck','hangar'],'fallen',['공짜로 받은 이름','A Name for Free'],s=>!!(s.al&&s.al.rv&&s.al.rv.w>=3),['외계 라이벌에게 3승','Beat the alien rival 3 times'],()=>[
  aN('그는 이번에는 도망치지 않았다. 부서진 날개를 끌고 우리 함대 옆에 나란히 섰다. 통신 채널은 열려 있었다.',"This time he didn't run. He dragged his broken wing alongside our fleet and held position. The channel was open."),
  aS('fallen','base','궁금한 게 있다. 너희 아이들은 정말 태어나자마자 이름을 받나? 아무것도 안 했는데?',"I have a question. Do your children really get names the moment they're born? Without doing anything?"),
  aC('luna','smile','네. 우리 엄마는 제 이름을 제가 태어나기 석 달 전에 지어 놨대요.',"Yep. My mom picked my name three months before I was born."),
  aS('fallen','fierce','태어나기도 전에! 그건… 그건 반칙이다.',"Before you were even born! That's... that's cheating."),
  aC('sera','smile','반칙은 아니고요. 누가 기다리고 있었다는 뜻이에요.',"It's not cheating. It just means someone was waiting for you."),
  aS('fallen','base','우리도 그랬다. 그것이 오기 전에는. 아이가 알에서 나오면 어미가 이름을 딱 한 번 노래해 줬다. 그 노래를 평생 몸 안에 지니고 다녔지.',"So did we. Before it came. When a child hatched, its mother sang its name once. Only once. You carried that song inside you all your life."),
  aS('fallen','hurt','나는 그 노래를 모른다. 내가 알을 깨기 전에, 그것이 어미의 이름을 먼저 가져갔으니까.',"I don't know my song. Before I broke my shell, it took my mother's name first."),
  aS('fallen','grin','그래서 하는 일마다 이름을 붙인다. 지금은 「{F}」. 나쁘지 않지? 전부 너에게서 받은 거다, {N}.',"So I give myself a name for everything I do. Right now I'm {F}. Not bad, right? I got every one of them from you, {N}."),
  aN('통신이 끊기기 직전, 그는 날개 장갑에 칼자국을 하나 더 그었다. 세라는 그 장면을 기록에 남기지 않았다.',"Just before the channel closed, he carved one more mark into his wing. Sera left that out of the log.")]);
 ep('al_x3',['duel','voidgate'],'fallen',['싸운 자','The One Who Fought'],s=>!!(s.al&&s.al.rv&&s.al.rv.w>=6),['외계 라이벌에게 6승','Beat the alien rival 6 times'],()=>{const s=alS();const pre=s.ren;s.ren=0;const old=fvName(cmKo());s.ren=1;try{persist();}catch(e){}return[
  aN('여섯 번째 칼자국 옆에 일곱 번째를 그을 자리가 없었다. 장갑판이 꽉 찼다.',"Beside the sixth mark there was no room for a seventh. The armor plate was full."),
  aS('fallen','base','{N}. 오늘은 싸우러 온 게 아니다. 이름을 바꾸러 왔다.',"{N}. I didn't come to fight today. I came to change my name."),
  aS('fallen','base','진 횟수를 세는 건 그만두겠다. 세다 보니 알겠더라. 나는 지고 있던 게 아니라, 매번 너한테 배우고 있었다.',"I'm done counting losses. Counting taught me something. I wasn't losing. Every time, I was learning from you."),
  aC('aria','surprise','…상대가 무장을 해제했습니다. 조종사님, 처음 보는 광경입니다.',"...He has powered down his weapons. Pilot, I have never seen this before."),
  aS('fallen','grin',`그래서 새 이름이다. 「${old}」는 오늘로 끝. 내가 한 일 중에 가장 큰 일로 짓는다.`,`So, a new name. ${old} ends today. I'll name myself after the biggest thing I've ever done.`),
  aS('fallen','fierce','앞으로 내 이름은 「{N와} 싸운 자」다. 그것은 이 이름을 가져가지 못한다. 이건 이름이 아니라, 일어난 일이니까.',"From now on, my name is Who-Fought-{N}. It can't take this one. It isn't a name. It's something that happened."),
  aC('raven','smile','…좋은 이름이군.',"...That is a good name."),
  aS('fallen','grin','물론 다음엔 이긴다. 그럼 또 바꿔야겠지. 「{N를} 이긴 자」. 기다려라.',"Of course, next time I win. Then I'll have to change it again. Who-Beat-{N}. Wait for it."),
  {t:'vs',who:'fallen',e:'grin',tag:'RIVAL · ITHIR'}];});
 ep('al_x4',['songhall','inside'],'singer',['마지막 노래','The Last Song'],s=>!!fl().f17&&!!(s.al&&s.al.kill&&s.al.kill.singer),['스토리 17장 · 「마지막으로 노래한 자」 격파','Story ch. 17 · defeat the Last Singer'],()=>[
  aN('「마지막으로 노래한 자」의 배는 더는 싸우지 않았다. 그녀는 함대 사이를 천천히 지나와, 사령선 창 앞에서 멈췄다.',"The Last Singer's ship fought no more. She drifted slowly through our fleet and stopped before the flagship's window."),
  aS('singer','base','[목 빛 해독] 너희 사령관이 4,012개의 이름을 불렀을 때, 그것이 처음으로 조용해졌다.',"[Throat-light decoded] When your commander called the 4,012 names, it fell silent for the first time."),
  aS('singer','sorrow','[목 빛 해독] 31년 동안 우리는 이름을 숨겼다. 숨기면 지킬 수 있다고 믿었다. 틀렸다. 숨긴 이름은 아무도 불러 주지 않으니, 결국 잊혔다.',"[Throat-light decoded] For thirty-one years we hid our names. We believed hiding them would keep them safe. We were wrong. No one called the hidden names, and so they were forgotten."),
  aC('raven','resolve','이름은 숨기는 게 아니라… 살아 있는 목소리로 부르는 것이었소.',"A name isn't something you hide... it's something you call, in a living voice."),
  aS('singer','resolve','[목 빛 해독] 그래서 부탁하러 왔다. 우리 종족에게 남은 마지막 이름을 너희가 맡아 다오.',"[Throat-light decoded] So I have come to ask. Keep the last name my people have left."),
  aC('sera','alert','걸쇠를… 풀고 있어요.',"She's... unfastening the clasp."),
  {t:'fx',a:.7},
  aS('singer','sing','[노래 · 번역 불가]',"[Song · untranslatable]"),
  aN('번역기는 아무것도 출력하지 않았다. 그럴 필요가 없었다. 함교에 있던 모두가 그 노래를 들었고, 모두가 그것이 이름이라는 것을 알았다.',"The translator printed nothing. It didn't need to. Everyone on the bridge heard the song, and everyone knew it was a name."),
  aS('singer','sorrow','이제 나는 이름이 없다. 그것은 너희가 지닌다. 잊지 마라. 잊으면, 그것이 가져간다.',"Now I have no name. You carry it. Do not forget. If you forget, it takes it."),
  aC('aria','base','기록 완료. …아니요. 기록하지 않겠습니다. 저도 기억하겠습니다.',"Logged. ...No. I will not log it. I will remember it, too."),
  aN('그날 이후 제7함대의 점호는 4,012개의 이름으로 끝나지 않는다. 마지막에 노래가 하나 더 있다. 가사는 없다.',"Since that day, the Seventh Fleet's roll call no longer ends at 4,012 names. There is one more song at the end. It has no words.")]);
}
window.__armada&&(window.__armada.al={AL,alS,fvName,alPre});
