/* v26.9 — 최종장 「잊힌 함대」 결말 3편 (승무원·통신 > 스토리, FINAL)
   end1 「이름을 짓는 일」 : 메아리의 제안에 답함 → 이름 「새벽」. 메아리는 가져간 이름을 모두 간직하고 있었고, 노래로 돌려주기로 함
   end2 「늦지 않았다」     : 리겔이 관문 깊은 곳에서 제독을 데리고 나옴. 제독이 안에서 버틴 시간도, 레이븐이 기다린 시간도 열한 시간(바깥 31년)
   end3 「점호, 다시」       : 이시르가 이름을 되찾고, 방어선은 문이 아니라 길이 됨. 마지막 점호에서 「새벽」이 대답함 → 엔딩 크레딧
   결말 이후: 메아리 이름이 새벽으로 바뀌고 적대적인 끼어들기 대신 다정한 한마디, 리겔은 모의전 상대, 이시르 보스는 합동 훈련 대사로 바뀜 */
'use strict';
const ENDK=()=>{try{return csSave().ep||{};}catch(e){return{};}};
try{CS_ADM.role=['제1함대 사령관','FIRST FLEET ADMIRAL'];}catch(e){}
if(typeof CS_EPS!=='undefined'){
 const ep=(id,bg,w,t,need,hint,fn)=>{const E={id,kk:'FINAL',bg,w,t,need,hint};Object.defineProperty(E,'S',{get:fn,enumerable:true});CS_EPS.push(E);};
 const D=(w,e,ko,en)=>({t:'say',w,e,side:'r',x:alP([ko,en])}),C=(w,e,ko,en)=>({t:'say',w,e,x:alP([ko,en])}),N=(ko,en,bg)=>{const b={t:'nar',x:alP([ko,en])};if(bg)b.bg=bg;return b;},A=(ko,en)=>({t:'say',w:'adm',x:alP([ko,en])});
 const fl=()=>{try{return cmSave().flags||{};}catch(e){return{};}};
 ep('end1',['inside','voidgate'],'echo',['이름을 짓는 일','The Naming'],()=>!!ENDK().fin2,['라이벌 「점호」 편을 본 뒤','After the rival episode "Roll Call"'],()=>[
  N('관문 양쪽이 조용해진 지 사흘째. 메아리는 같은 질문을 되풀이하지 않았다. 대신 기다렸다. 31년 동안 배운 방식 그대로.',"Three days since both sides of the Gate fell quiet. The Echo did not repeat its question. It waited instead, the way it had learned over thirty-one years."),
  D('echo','base','아직 생각 중이야? 괜찮아. 나는 기다리는 게 제일 익숙해.',"Still thinking? That's all right. Waiting is the thing I know best."),
  C('raven','resolve','하나만 묻겠다. 네가 가져간 이름들은 어디로 갔나.',"One question. The names you took. Where did they go?"),
  D('echo','curious','어디로도 안 갔어. 전부 여기 있어. 하나도 버리지 않았어. 부르는 건 사랑이라고 배웠으니까. 사랑한 걸 버릴 수는 없잖아.',"Nowhere. They are all here. I never threw one away. I learned that calling is love. You can't throw away what you love."),
  C('sera','alert','…잠깐만요. 그럼 이시르에게서 가져간 이름들도요? 지금도 전부?',"...Wait. Then the names you took from the Ithir too? All of them, still?"),
  D('echo','base','응. 노래로 되어 있어서 잊어버릴 수가 없어. 돌려 달라고 하면… 불러 줄 수는 있어.',"Yes. They're made of song, so I can't forget them. If someone asks... I can sing them back."),
  D('fallen','hurt','…내 어미가 부르려던 노래도?',"...Even the song my mother meant to sing?"),
  D('echo','sad','그 노래, 알아. 너한테 부르려던 노래였지. 끝까지 부르지 못했어. 내가 먼저 불렀으니까. …미안해.',"I know that song. It was meant for you. She never finished it, because I sang it first. ...I'm sorry."),
  D('echo','curious','그런데 나는 이름을 받을 수 없어. 이름은 한 일로 받는 거라고 이시르들이 그랬어. 나는 아직 한 게 없어.',"But I can't be given a name. The Ithir say a name is earned by deeds. I haven't done anything yet."),
  C('luna','smile','아니에요. 우리 엄마는 제가 태어나기 석 달 전에 이름을 지었어요. 저도 아무것도 안 했을 때요.',"No, it isn't. My mom named me three months before I was born. I hadn't done anything either."),
  C('sera','smile','이름은 상이 아니에요. 누가 기다리고 있었다는 표시예요.',"A name isn't a prize. It's a sign that someone was waiting for you."),
  C('raven','base','{N}, 자네가 지어 주게. 문 앞까지 온 건 자네였으니까.',"{N}, you name it. You were the one who came all the way to the door."),
  N('{N가} 고른 이름은 짧았다. 밤새 등불을 켜 두던 사람들이 기다리는 것. 당직이 끝나는 시간.',"The name {N} chose was short. The thing everyone who keeps a light on all night is waiting for. The hour the watch ends."),
  C('aria','smile','…「새벽」. 좋은 이름입니다.',"...\"Dawn.\" It is a good name."),
  D('echo','curious','새벽. 새—벽. 이거 내 거야? 아무것도 안 했는데?',"Dawn. Daw—n. This is mine? I haven't done anything."),
  C('raven','smile','그래. 공짜다. 그게 이름이다.',"Yes. It's free. That's what a name is."),
  D('echo','base','그럼 이제 내 차례야. 하나씩 돌려줄게. 가장 오래 기다린 사람부터.',"Then it's my turn. I'll give them back, one at a time. Starting with whoever waited longest."),
  N('그날 밤, 관문 너머에서 처음으로 흉내가 아닌 노래가 흘러나왔다. 이름이었다. 일만 개의.',"That night, for the first time, a song that was not an imitation came through the Gate. It was names. Ten thousand of them.")]);
 ep('end2',['inside','voidgate'],'rigel',['늦지 않았다','Not Late'],()=>!!ENDK().end1,['「이름을 짓는 일」을 본 뒤','After "The Naming"'],()=>[
  N('새벽이 문에서 손을 떼자, 반대편에서 그 문을 붙잡고 있던 손도 비로소 힘을 풀 수 있었다. 루나는 그 손이 31년을 버텼다고 했다. 틀린 말이었다. 그걸 아는 사람은 아직 아무도 없었다.',"When Dawn let go of the door, the hand holding it from the other side could finally let go too. Luna said that hand had held on for thirty-one years. She was wrong. No one knew it yet."),
  D('rigel','serious','교대, 들리나. 지금부터 제독님 자리까지 들어간다. 문 바로 앞이야. 내 자리보다 훨씬 깊어. 거기선 시계가 거의 서 있다. 내 1분이 너희 쪽에선 한 시간쯤 될 거다.',"Relief, do you read. I'm going in to the Admiral's post. Right at the door, far deeper than mine. Clocks barely move there. One of my minutes will be about an hour of yours."),
  D('rigel','smirk','그러니까 오래 걸려도 문 닫지 마라. 이번엔 진짜로.',"So no matter how long it takes, don't close the door. I mean it this time."),
  C('raven','resolve','이번엔 닫지 않는다. 몇 시간이 걸리든.',"I won't close it this time. However many hours it takes."),
  N('레이븐은 스위치 옆에 섰다. 31년 전과 같은 자리, 같은 자세였다. 다른 것은 하나뿐이었다. 이번에는 손을 스위치에서 멀리 두었다.',"Raven stood beside the switch. The same place, the same stance as thirty-one years ago. Only one thing was different. This time he kept his hand away from it."),
  C('sera','worry','사령관님, 열 시간 지났어요. …잠깐이라도 앉으세요.',"Commander, it's been ten hours. ...Please sit down, even for a moment."),
  C('raven','base','31년 전에도 아무도 앉으라고 안 했다. 괜찮다, 세라.',"No one told me to sit thirty-one years ago either. I'm fine, Sera."),
  N('기다림은 열한 시간이 걸렸다. 세라만 기록을 보고 그 숫자를 알아챘다. 31년 전 열아홉 살 소위가 문을 닫기 전에 버틴 시간도 열한 시간이었다.',"The wait took eleven hours. Only Sera noticed the number, in the log. Thirty-one years ago, a nineteen-year-old ensign had held out eleven hours before closing the door."),
  N('열두 번째 시간이 시작될 무렵, 요격기 한 대가 관문을 빠져나왔다. 날개 한쪽이 없었다. 뒷자리에 한 사람이 타고 있었다.',"As the twelfth hour began, one interceptor came out of the Gate. It was missing a wing. Someone was riding in the back seat.",['bridge']),
  D('rigel','smirk','늦었군, 교대. …아니, 이번엔 내가 늦었나.',"You're late, Relief. ...No. This time, I'm the late one."),
  A('소위.',"Ensign."),
  C('raven','resolve','…제독님.',"...Admiral."),
  A('문은 잘 닫았더군. 열한 시간 기다렸다지. 기다리지 말라고 했을 텐데.',"You closed the door well. Waited eleven hours, I hear. I told you not to wait."),
  C('raven','base','명령이셨습니다. 부탁이 아니라. 그래서… 한 번쯤은 어겨 봤습니다.',"It was an order, not a request. So... I disobeyed it, just once."),
  A('나도 하나 어겼다. 안에서 문을 붙잡고 시계를 보며 생각했지. 자네가 기다려 준 만큼은 나도 버텨야 공평하다고. 그래서 딱 열한 시간을 버텼다.',"I broke one too. Holding the door, watching the clock, I thought: it's only fair I hold out as long as you waited. So I held it exactly eleven hours."),
  A('하룻밤이었다, 소위. 긴 밤이었지만.',"One night, Ensign. A long one."),
  A('그 밤 내내 자네 목소리가 들렸다. 21분에 한 번씩, 같은 보고를. "문은 아직 닫혀 있습니다. 죄송합니다." 성실한 녀석이라고 생각했지. 그 목소리 덕에 놓지 않았다.',"All that night I heard your voice. Once every twenty-one minutes, the same report. \"The door is still closed. I am sorry.\" I thought, there's a diligent boy. That voice is why I didn't let go."),
  N('함교가 조용해졌다. 아무도 숫자를 말하지 못했다. 결국 입을 연 것은 숫자를 다루는 아리아였다.',"The bridge went silent. No one could say the number. In the end it was Aria, who deals in numbers, who spoke."),
  C('aria','worry','…제독님. 제독님께서 안에서 보내신 시간은 열한 시간이 맞습니다. 그리고 그 열한 시간 동안, 바깥에서는 31년이 흘렀습니다.',"...Admiral. You did spend eleven hours inside. And during those eleven hours, thirty-one years passed out here."),
  C('raven','base','…21분이 아니었습니다, 제독님. 1년에 한 번이었습니다.',"...It wasn't every twenty-one minutes, sir. It was once a year."),
  N('제독은 그제야 레이븐의 얼굴을 제대로 보았다. 하룻밤 사이에 늙어 버린 얼굴이었다. 열아홉 살 소위의 눈매만 그대로 남아 있었다.',"Only then did the Admiral truly look at Raven's face. It had grown old overnight. Only the eyes of the nineteen-year-old ensign remained."),
  A('…31년.',"...Thirty-one years."),
  A('나는 하룻밤을 버텼는데, 자네는 31년을 버텼군.',"I held out for one night. You held out for thirty-one years."),
  C('raven','resolve','제독님은 문을 붙잡고 계셨습니다. 저는 그 앞에 서 있었을 뿐입니다.',"You were holding the door, sir. I only stood in front of it."),
  A('아니다. 문을 붙잡는 건 하룻밤이면 된다. 문 밖에서 4,012개의 이름을 31년 동안 잊지 않는 건… 내가 시킨 적 없는 일이다. 그게 더 무거운 당직이었다.',"No. Holding a door takes one night. Not forgetting four thousand and twelve names outside it for thirty-one years... I never ordered that. That was the heavier watch."),
  A('그렇다면 이제 자네가 나보다 서른 살은 많군. 자네가 상관 하게.',"Then you're thirty years older than me now. You be the superior officer."),
  C('raven','smile','사양하겠습니다. …대신 하나만 허락해 주십시오.',"I respectfully decline. ...But allow me one thing."),
  N('레이븐은 경례를 올렸다. 31년 전 문을 닫던 날 올린 경례였다. 그날은 받아 줄 사람이 없었다. 제독이 천천히 손을 들어 경례를 받았다. 레이븐은 31년 만에 손을 내렸다. 그리고 기록에서 지워져 있던 제독의 이름을 소리 내어 불렀다. 세라는 그 빈칸에 이름을 다시 적었다.',"Raven raised a salute. The same salute he had raised the day he closed the door, when no one was there to return it. Slowly, the Admiral raised his hand and returned it. After thirty-one years, Raven lowered his. Then he spoke aloud the Admiral's name, the one the records had erased. Sera wrote it back into the empty field."),
  A('리겔. 자네는 몇 년이었나.',"Rigel. How long was it for you?"),
  D('rigel','base','3년입니다. 겨울 세 번.',"Three years, sir. Three winters."),
  A('…미안하다.',"...I'm sorry."),
  D('rigel','smirk','사과는 됐습니다. 대신 진급이나 시켜 주십쇼. 서류상으로 31년 치 밀렸습니다.',"No apology needed. Just promote me. On paper I'm thirty-one years overdue."),
  A('{N}. 자네가 교대인가.',"{N}. You're the relief?"),
  A('다들 늦었다고 하겠지. 리겔도, 저 녀석도, 나도 그렇게 말했을 거다. …틀렸다. 문 앞까지 온 사람은 늦은 게 아니다. 도착한 거다.',"Everyone will tell you that you were late. Rigel, that one, I would have said it too. ...We'd be wrong. Someone who makes it to the door isn't late. They've arrived."),
  D('rigel','smirk','…저 말 하려고 열한 시간 버티신 겁니다, 저 양반. 바깥 시계로는 31년이고.',"...He held out eleven hours just to say that line, you know. Thirty-one years, by your clock.")]);
 ep('end3',['songhall','inside'],'singer',['점호, 다시','Roll Call, Again'],s=>!!ENDK().end2&&!!(s.al&&s.al.kill&&s.al.kill.singer),['「늦지 않았다」를 본 뒤 · 「마지막으로 노래한 자」 격파','After "Not Late" · defeat the Last Singer'],()=>[
  N('새벽은 약속을 지켰다. 하루에 천 개씩, 가져간 이름을 노래로 돌려주었다. 열흘이 걸렸다.',"Dawn kept its promise. A thousand a day, it sang the stolen names back. It took ten days."),
  D('singer','resolve','문지기의 아이야. 아니— {N}. 이제는 이름으로 부르겠다.',"Child of the gatekeepers. No— {N}. From now on I will call you by name."),
  D('singer','sing','우리는 오늘, 31년 만에 처음으로 서로를 이름으로 불렀다. 걸쇠는 이제 필요 없다.',"Today, for the first time in thirty-one years, we called each other by name. I no longer need the clasp."),
  D('mother','base','아이들이 묻는다. 문은 이제 없느냐고.',"The children ask whether there is still a door."),
  C('raven','base','있소. 다만 이제는 막는 문이 아니라 오가는 길이오. 제노스의 하늘은 당신 아이들의 것이오.',"There is. But it is no longer a door that bars the way. It is a road that runs both ways. The sky over Xenos belongs to your children."),
  D('counter','base','9억 7,800만… 아니. 이제 세지 않겠다. 마지막 숫자는 일만이었다. 일만이 오늘, 이름을 되찾았다.',"978 million... No. I will not count anymore. The last number was ten thousand. Ten thousand took back their names today."),
  D('fallen','base','{N}. 내 이름을 들었다. 어미가 부르려던 노래. …번역은 안 된다. 그래도 너한테는 알려 주고 싶었다.',"{N}. I heard my name. The song my mother meant to sing. ...It doesn't translate. I still wanted you to know."),
  D('fallen','grin','그래도 칭호는 안 버린다. 「{N와} 싸운 자」. 이름은 어미가 준 거고, 이건 내가 한 일이니까. 둘 다 내 거다.',"I'm keeping my title, though. Who-Fought-{N}. The name my mother gave me, and this one I earned. Both are mine."),
  D('fallen','fierce','그리고 다음엔 이긴다.',"And next time, I win."),
  N('그날 저녁, 제7함대 함교에서 점호가 시작되었다. 제1함대 4,012개의 이름. 이시르의 노래 일만 개. 「등불」. 그리고 마지막으로—',"That evening, roll call began on the Seventh Fleet's bridge. The First Fleet's 4,012 names. Ten thousand Ithir songs. \"Lantern.\" And last of all—",['bridge']),
  C('raven','resolve','새벽.',"Dawn."),
  D('echo','curious','여기 있어.',"Here."),
  N('11초의 침묵은 더 이상 필요하지 않았다. 대답은 늘 바로 왔다.',"The eleven seconds of silence were no longer needed. The answer always came at once."),
  C('aria','smile','점호 완료. 이상 없음.',"Roll call complete. Nothing to report."),
  N('그리고 교대 신호가 울렸다. 이번에는 방어선을 넘겨받을 사람이 없었다. 지킬 것이 문이 아니라 길이 되었으니까. — 잊힌 함대, 끝.',"And then the relief signal sounded. This time there was no one to hand the line to. What we guarded was no longer a door, but a road. — The Forgotten Fleet. The End.")]);
 /* 마지막 편 뒤에는 엔딩 크레딧 */
 const _ce=csEpisode;csEpisode=function(id,done){if(id==='end3'&&typeof csCredits==='function')return _ce.call(this,id,()=>csCredits(done));return _ce.apply(this,arguments);};
}
/* ================= 결말 이후 ================= */
function endApply(){const E=ENDK();
 if(E.end1){try{CREW.echo.name='DAWN';CREW.echo.role=['새벽 · 이름을 돌려주는 목소리','DAWN · THE VOICE THAT GIVES NAMES BACK'];CREW.echo.quote=['여기 있어.','Here.'];}catch(e){}}
 if(E.end2&&!endApply.r2){endApply.r2=1;try{RV_HAIL.splice(0,RV_HAIL.length,
   [['모의전이다, 교대. 실탄은 아니니까 안심해. …농담이다.',"Mock battle, Relief. Not live rounds, so relax. ...Kidding."],'smirk'],
   [['제독님이 보고 계신다. 둘 다 망신당하지 말자.',"The Admiral is watching. Let's not embarrass each other."],'smirk'],
   [['날개 새로 달았다. 루나가 반나절 만에 해 주더라. 나는 3년을 외날개로 날았는데.',"Got a new wing. Luna did it in half a day. I flew three years on one."],'base'],
   [['오늘은 내가 이긴다. 3년 묵은 감이 돌아왔거든.',"Today I win. Three years of rust are gone."],'serious'],
   [['교대, 몸 풀자. 지는 쪽이 저녁. 이번엔 진짜 저녁.',"Relief, let's warm up. Loser buys dinner. A real dinner this time."],'smirk'],
   [['방어선에 할 일이 없으니 너랑 노는 게 일이다. 덤벼.',"With nothing left to guard, sparring with you is my job now. Come on."],'smirk']);}catch(e){}}
 if(E.end3&&!endApply.r3){endApply.r3=1;try{
   Object.assign(AL_IN,{mother:[['훈련이라더구나. 아이들이 구경하고 있다. 봐주지 않겠다, {N}.',"A drill, they said. The children are watching. I will not go easy, {N}."]],
    deep:[['…위는 여전히 시끄럽다. 그래도 요즘은 가끔 올라온다.',"...It is still loud up there. Still, I come up now and then."]],
    splitter:[['합동 훈련? 좋다. 오늘은 너를 아름답게 맞혀 주지.',"A joint drill? Fine. Today I will hit you beautifully."]],
    counter:[['이제 숫자는 세지 않는다. 대신 네 회피를 센다. 하나.',"I no longer count the seconds. I count your dodges instead. One."]],
    singer:[['{N}. 오늘은 이름이 아니라 실력을 보러 왔다.',"{N}. Today I came to see your skill, not your name."]]});
   Object.assign(AL_HALF,{mother:[['아이들아, 잘 봐 두어라. 이것이 문지기의 비행이다.',"Watch closely, children. This is how a gatekeeper flies."]],deep:[['…빠르다. 위의 것들은 다 빠르다.',"...Fast. Everything up here is fast."]],
    splitter:[['흥. 조금은 아름답군.',"Hm. Somewhat beautiful."]],counter:[['열하나. 열둘. …빠르구나.',"Eleven. Twelve. ...You are quick."]],singer:[['좋다. 계속.',"Good. Continue."]]});
   Object.assign(AL_OUT,{mother:[['좋은 훈련이었다. 아이들이 너를 따라 하겠다고 난리다.',"A good drill. The children are begging to copy you."]],
    deep:[['…밝다. 오늘도.',"...Bright. Again today."]],splitter:[['흠집 하나. 기념으로 남겨 두지.',"One scratch. I will keep it as a souvenir."]],
    counter:[['회피 서른일곱 번. 나쁘지 않다.',"Thirty-seven dodges. Not bad."]],singer:[['잘 보았다. 이름에 걸맞은 비행이다.',"Well flown. Worthy of your name."]]});}catch(e){}}}
endApply();
{const _c=csEnd;csEnd=function(){const r=_c.apply(this,arguments);try{endApply();}catch(e){}return r;};}
/* 새벽: 결말 이후에는 출격마다 한 번쯤 다정한 한마디 */
const DAWN_L=[['{N}, 오늘도 돌아와. 저녁 점호 때 네 이름 부를 거야.',"{N}, come back today too. I'll call your name at evening roll call."],
 ['오늘 이시르 아이 하나가 자기 이름을 처음 불렀어. 나 말고, 자기 목소리로.',"Today an Ithir child said its own name for the first time. Not me. In its own voice."],
 ['리겔이 또 날개를 부러뜨렸대. 루나가 화났어. 나는 그 이름들이 좋아.',"Rigel broke his wing again. Luna's angry. I like all those names."],
 ['새벽이라는 이름, 아직도 신기해. 아무것도 안 했는데 내 거야.',"The name Dawn still feels strange. I didn't do anything, and it's mine."]];
const DW={run:null,t:0,done:false,n:0};
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);if(!play||d<=0)return;try{if(!run||run.test||state!=='play')return;
  if(DW.run!==run){DW.run=run;DW.t=30+Math.random()*30;DW.done=!ENDK().end1||Math.random()>.55;}
  if(!DW.done){DW.t-=d;if(DW.t<=0&&!(typeof RV!=='undefined'&&RV.on)&&!(typeof AL!=='undefined'&&AL.rv)&&!CS.on){DW.done=true;const L=DAWN_L[DW.n++%DAWN_L.length];cmSay('dawn_'+Math.round(clock),'echo',alP(L),{pri:3,dur:4.6,ex:'curious',cat:'story',cd:1});}}}catch(e){}};}
window.__armada&&(window.__armada.end={endApply,ENDK,DW});
