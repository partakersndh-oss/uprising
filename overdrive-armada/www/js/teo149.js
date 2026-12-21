/* v30.2 — 블루 투 테오 복귀
   · 첫 스테이지 이야기를 마친 뒤, 스테이지 3부터 테오가 합류할 수 있음(다리 회복 · 군의관 조건 "연속 비행 20초")
   · 처음 합류: 재회 컷신 → 동행 선택 / 이후 스테이지 3 이상 시작마다 동행 여부 선택(10초 뒤 지난 선택으로 자동)
   · 테오는 정해진 시간 동안 편대 비행(사격·엄호) 후 이탈. 피격이 쌓이면 일찍 귀환
   · 격납고 > 강화 > 「블루 투 · 테오」: 합류 시간 · 공격력 · 방어력 · 엄호 사격
   · 성장: 함께 격추한 수로 계급(호칭)이 오르고, 대사가 달라짐
   · 이야기: ① 재회 ② 메아리가 부르는 목소리(테오 이탈 → 붙잡기) ③ 두 번째 이름(규칙의 진짜 이유) ④ 종이별 안의 글씨 */
'use strict';
const TEO={m:null,ask:null,t:0,dur:20,hp:100,said:{},ev:null,lastLine:0,flewStage:0};
function teoSv(){if(!save.teo)save.teo={on:1,met:0,lv:{dur:0,atk:0,def:0,cov:0},k:0,rank:0,sorties:0,ev:{}};const s=save.teo;s.lv=Object.assign({dur:0,atk:0,def:0,cov:0},s.lv||{});s.ev=s.ev||{};return s;}
const TEO_DUR=[20,25,30,36,43,50],TEO_RANK=[0,8,25,50,90,140];
const TEO_RANKN=[['복귀 비행','Return Flight'],['편대 감각','Formation Sense'],['침착','Steady'],['에이스 후보','Ace Candidate'],['블루 원의 윙맨','Blue One\'s Wingman'],['두 번째 편대장','The Second Lead']];
const TEO_UPG=[
 {k:'dur',n:['합류 시간','Sortie Time'],max:5,c:l=>[1500,3200,5600,8800,13000][l],d:l=>(cmKo()?'편대 비행 ':'Formation flight ')+TEO_DUR[l]+(cmKo()?'초':'s')},
 {k:'atk',n:['공격력','Firepower'],max:5,c:l=>[1200,2600,4600,7400,11000][l],d:l=>(cmKo()?'피해 +':'Damage +')+(l*22)+'% · '+(cmKo()?'연사 +':'Rate +')+(l*7)+'%'},
 {k:'def',n:['방어력','Armor'],max:5,c:l=>[1200,2600,4600,7400,11000][l],d:l=>(cmKo()?'받는 피해 -':'Damage taken -')+(l*13)+'%'},
 {k:'cov',n:['엄호 사격','Cover Fire'],max:3,c:l=>[4000,9000,15000][l],d:l=>l?(cmKo()?`블루 원을 노린 탄 요격 · ${[0,12,9,6][l]}초마다`:`Shoots down a shot aimed at you every ${[0,12,9,6][l]}s`):(cmKo()?'엄호 사격 없음':'No cover fire')}];
const tL=(w,ex,ko,en,o)=>fsSay('teo_'+(o&&o.id||Math.random().toString(36).slice(2,7)),w,ex,ko,en,Object.assign({pri:6,dur:4.2,cd:1},o||{}));
const teoReady=()=>{try{return run&&!run.test&&fsS().done&&stage>=3&&P.alive;}catch(e){return false;}};

/* ---------- 재회 컷신 ---------- */
function teoReunion(){return[
 {t:'card',bg:FS_BG('fs1_launch')||'hangar',k:['REUNION','REUNION'],h:['블루 투, 복귀','Blue Two, Returning'],s:['의무실 퇴원 · 조건부 비행 허가','Released from medbay · Conditional flight clearance'],d:3000},
 fN('테오의 깁스는 열하루 만에 풀렸다. 군의관은 비행 허가서에 조건을 하나 적었다. 연속 비행 20초. 그 이상은 다리가 버티지 못한다고.','Teo\'s cast came off after eleven days. The flight surgeon wrote one condition on the clearance: twenty seconds of continuous flight. Any longer and the leg wouldn\'t hold.'),
 fS('teo','joy','{N}! 나 왔어. 다리? 멀쩡해. 거의. …20초짜리 멀쩡함이긴 한데.','{N}! I\'m back. The leg? Fine. Mostly. ...Twenty seconds\' worth of fine.'),
 fS('luna','worry','테오 소위 기체, 소령님 칸에 넣어 뒀어요. …괜찮죠? 거기가 활주로랑 제일 가까워서요.','I put Ensign Teo\'s ship in the Major\'s bay. ...Is that all right? It\'s the closest to the runway.'),
 fS('teo','base','괜찮아. 오히려 좋아. 옆에서 편대장님이 "다음 거" 하고 잔소리하는 것 같아서.','It\'s fine. Better, even. Feels like she\'s right there going "next."'),
 fS('raven','command','블루 투. 20초다. 1초라도 넘기면 내가 직접 끌어 내린다.','Blue Two. Twenty seconds. One second over and I\'ll drag you down myself.'),
 fS('teo','smile','20초면 충분해요. 편대장님은 3초에 네 기를 잡았잖아요. 저는… 한 대쯤은.','Twenty is plenty, sir. She took four in three seconds. Me... one, maybe.'),
 fS('teo','focus','{N}. 데려갈지 말지는 네가 정해. 편대장님이 그랬거든. 편대장은 데려갈 사람을 고르는 자리가 아니라, 데려간 사람을 다 데려오는 자리라고.','{N}. Whether I come is your call. She told me once: a flight lead doesn\'t pick who to take. A flight lead brings back everyone they took.')];}

/* ---------- 동행 선택 ---------- */
(function(){const st=document.createElement('style');st.textContent=`
#teoAsk{position:fixed;inset:0;z-index:60;display:none;align-items:center;justify-content:center;background:rgba(2,6,14,.62);backdrop-filter:blur(3px)}
#teoAsk.on{display:flex}
#teoAsk .bx{width:min(560px,92vw);display:grid;grid-template-columns:112px 1fr;gap:16px;padding:20px 22px;border:1px solid rgba(255,211,106,.4);border-radius:14px;background:linear-gradient(160deg,rgba(28,24,12,.95),rgba(8,12,24,.96));box-shadow:0 18px 60px rgba(0,0,0,.55)}
#teoAsk img{width:112px;height:136px;object-fit:cover;border-radius:10px;border:1px solid rgba(255,211,106,.35)}
#teoAsk .k{font:600 10px "Chakra Petch",monospace;letter-spacing:.24em;color:#ffd36a}
#teoAsk h3{margin:4px 0 6px;font:800 19px "Noto Sans KR",sans-serif;color:#fff6dc}
#teoAsk p{margin:0 0 10px;font:500 13.5px/1.55 "Noto Sans KR",sans-serif;color:#e9e4d6}
#teoAsk .st{display:flex;gap:12px;flex-wrap:wrap;font:600 11px "Noto Sans KR",sans-serif;color:#cfc6ad;margin-bottom:12px}
#teoAsk .st b{color:#ffd36a}
#teoAsk .bt{display:flex;gap:10px}
#teoAsk button{all:unset;cursor:pointer;flex:1;text-align:center;padding:11px 10px;border-radius:10px;font:800 14px "Noto Sans KR",sans-serif}
#teoAsk .y{background:linear-gradient(90deg,#ffd36a,#ff9a20);color:#1a1204}
#teoAsk .n{border:1px solid rgba(255,255,255,.25);color:#e8eef8}
#teoAsk .tm{grid-column:1/-1;font:600 10.5px "Noto Sans KR",sans-serif;color:#9aa4b4;text-align:right}`;document.head.appendChild(st);
 const d=document.createElement('div');d.id='teoAsk';d.innerHTML='<div class="bx"><img alt=""><div><div class="k">BLUE TWO · STANDBY</div><h3></h3><p></p><div class="st"></div><div class="bt"><button type="button" class="y"></button><button type="button" class="n"></button></div></div><div class="tm"></div></div>';document.body.appendChild(d);TEO.ask=d;
 d.querySelector('.y').addEventListener('click',()=>teoAnswer(true));d.querySelector('.n').addEventListener('click',()=>teoAnswer(false));})();
const TEO_ASKL=[['오늘도 20초, 빌려줄래?','Lend me twenty seconds again today?'],['다리 상태 양호. 기체도 양호. 겁은… 조금.','Leg: good. Ship: good. Nerves: ...a little.'],['블루 투, 대기 중. 네가 부르면 간다.','Blue Two, standing by. Call and I\'ll come.'],['종이별 붙였어. 이번엔 두 개.','Star\'s taped on. Two of them this time.']];
function teoAsk(){const s=teoSv(),d=TEO.ask,ko=cmKo(),r=s.rank;state='pause';TEO.asking=true;
 d.querySelector('img').src=(window.CREW_IMG&&(CREW_IMG.teo_smile||CREW_IMG.teo_base))||'';
 d.querySelector('h3').textContent=ko?'블루 투 · 테오 소위와 함께 출격할까요?':'Launch with Blue Two, Ensign Teo?';
 const L=TEO_ASKL[(s.sorties||0)%TEO_ASKL.length];d.querySelector('p').textContent='"'+fsT(L)[ko?0:1]+'"';
 d.querySelector('.st').innerHTML=`<span>${ko?'호칭':'Rank'} <b>${TEO_RANKN[r][ko?0:1]}</b></span><span>${ko?'편대 비행':'Flight'} <b>${TEO_DUR[s.lv.dur]}${ko?'초':'s'}</b></span><span>${ko?'공격':'ATK'} <b>Lv ${s.lv.atk}</b></span><span>${ko?'방어':'DEF'} <b>Lv ${s.lv.def}</b></span><span>${ko?'엄호':'COVER'} <b>Lv ${s.lv.cov}</b></span>`;
 d.querySelector('.y').textContent=ko?'함께 출격':'Fly together';d.querySelector('.n').textContent=ko?'단독 출격':'Fly solo';
 let n=10;const tm=d.querySelector('.tm');const tick=()=>{tm.textContent=(ko?`${n}초 뒤 지난 선택(${s.on?'함께':'단독'})으로 출격 · 격납고 > 강화에서 테오 강화`:`Auto-launch with last choice (${s.on?'together':'solo'}) in ${n}s · Upgrade Teo in Hangar > Upgrades`);};tick();
 clearInterval(TEO.askT);TEO.askT=setInterval(()=>{n--;if(n<=0){clearInterval(TEO.askT);teoAnswer(!!s.on);}else tick();},1000);d.classList.add('on');}
function teoAnswer(yes){if(!TEO.asking)return;TEO.asking=false;clearInterval(TEO.askT);TEO.ask.classList.remove('on');const s=teoSv();s.on=yes?1:0;try{persist();}catch(e){}
 if(state==='pause')state='play';if(yes)teoSpawn();else{tL('teo','base','알았어. 격납고 불 켜 놓고 기다릴게. …돌아와, 블루 원.','Got it. I\'ll keep the hangar lights on. ...Come back, Blue One.',{id:'solo',pri:5,dur:3.6});}}

/* ---------- 비행 ---------- */
function teoSpawn(){teoKill(true);const s=teoSv();const g=fsModel('falcon',fsMats('t',0xe8d2a0,0xff9a20,0xffd36a),0xffd36a);
 const m={id:'teo2',g,sx:1,dx:4.2,dy:.6,col:'#FFD36A',cs:['블루 투','BLUE TWO'],nm:['테오 소위','ENS. TEO'],fire:1,st:'fly',kills:0,aim:3,covT:4};g.position.set(P.x+m.dx,P.y+m.dy,12);scene.add(g);m.el=fsTagEl(m.col);
 TEO.m=m;TEO.t=0;TEO.dur=TEO_DUR[s.lv.dur];TEO.hp=100;TEO.said={};TEO.flewStage=stage;s.sorties=(s.sorties||0)+1;try{persist();}catch(e){}
 const r=s.rank;const J=r>=3?['블루 투 합류. 대형 맞춘다. 블루 원, 네 왼쪽은 내가 본다.','Blue Two joining. Matching formation. Blue One, I\'ve got your left.']:r>=1?['블루 투, 합류. …이 말 하면 아직도 누가 "다음 거"라고 대답할 것 같아.','Blue Two, joining. ...Every time I say it, I half expect someone to answer "next."']:['블루 투, 합류! 20초짜리지만 진짜 블루 투야.','Blue Two, joining! Twenty seconds\' worth, but the real Blue Two.'];
 tL('teo','joy',J[0],J[1],{id:'join',pri:7});
 /* 이야기 이벤트 예약 */
 const E=s.ev;TEO.ev=null;
 if(!E.echo&&s.sorties>=2&&stage>=4)TEO.ev={k:'echo',at:6};
 else if(E.echo&&!E.name&&s.sorties>=4&&stage>=5)TEO.ev={k:'name',at:5};
 else if(E.name&&!E.star&&s.sorties>=6&&s.rank>=2)TEO.ev={k:'star',at:4};
 if(TEO.ev)TEO.dur=Math.max(TEO.dur,TEO.ev.k==='echo'?26:TEO.ev.k==='name'?30:24);}
function teoKill(force){const keep=!force&&TEO.ev&&TEO.ev.k==='name'&&TEO.ev.go&&!TEO.ev.done;if(TEO.orb&&!keep){scene.remove(TEO.orb);TEO.orb=null;}const m=TEO.m;if(!m)return;scene.remove(m.g);if(m.el)m.el.remove();TEO.m=null;}
function teoLeave(kind){const m=TEO.m;if(!m||m.st!=='fly'&&m.st!=='lure')return;m.st='leave';m.lt=0;const s=teoSv(),r=s.rank;
 if(kind==='hurt')tL('teo','alert','피격— 괜찮아, 괜찮아! 블루 투, 귀환한다. 이번엔 다리 말고 기체가 부러졌어.','Hit— I\'m fine, I\'m fine! Blue Two, heading home. This time it\'s the ship that broke, not the leg.',{id:'hurt',pri:7});
 else if(r>=4)tL('teo','smile','블루 투, 이탈. 블루 원, 뒤는 걱정 마. 돌아가서 네 이름 부를 준비하고 있을게.','Blue Two, breaking off. Blue One, don\'t worry about your six. I\'ll be home, ready to call your name.',{id:'lv',pri:6});
 else if(r>=2)tL('teo','focus','시간 됐다. 블루 투, 이탈. 이번엔 내가 격납고 불 켜 놓을게.','Time. Blue Two, breaking off. This time I\'ll be the one keeping the hangar lights on.',{id:'lv',pri:6});
 else tL('teo','worry',`${TEO.dur}초 끝. …미안, 다리가 신호를 보내. 블루 투, 이탈. 나머지는 네 거야.`,`${TEO.dur} seconds. ...Sorry, the leg's talking. Blue Two, breaking off. The rest is yours.`,{id:'lv',pri:6});}
function teoTick(d){const m=TEO.m,g=m.g,p=g.position,s=teoSv();
 if(m.st==='fly'){TEO.t+=d;const tx=clamp(P.x+m.dx+Math.sin(clock*.7)*.5,-12,12),ty=clamp(P.y+m.dy+Math.sin(clock*1.1)*.35,-3.5,7),tz=-2.5+Math.sin(clock*.5)*1.2;const px=p.x;
  p.x+=(tx-p.x)*Math.min(1,d*3);p.y+=(ty-p.y)*Math.min(1,d*3);p.z+=(tz-p.z)*Math.min(1,d*2);g.rotation.set(0,0,clamp(-(p.x-px)/Math.max(d,1e-3)*.07,-.7,.7));
  teoFire(m,d,s);teoDefend(m,d,s);teoCover(m,d,s);teoChat(d,s);
  if(TEO.ev&&!TEO.ev.go&&TEO.t>=TEO.ev.at&&!boss&&!(typeof CS!=='undefined'&&CS.on)){TEO.ev.go=1;({echo:teoEcho,name:teoName,star:teoStar})[TEO.ev.k]();}
  if(TEO.t>=TEO.dur&&!(TEO.ev&&TEO.ev.go&&!TEO.ev.done))teoLeave();}
 else if(m.st==='lure'){const L=TEO.lure;L.t+=d;const tx=L.x,ty=L.y;p.x+=(tx-p.x)*Math.min(1,d*1.1);p.y+=(ty-p.y)*Math.min(1,d*1.1);p.z+=(-14-p.z)*Math.min(1,d*.6);g.rotation.z=Math.sin(clock*2)*.3;
  if(TEO.orb){TEO.orb.material.opacity=.5+.3*Math.sin(clock*9);TEO.orb.scale.setScalar(5+Math.sin(clock*5));}
  const dd=Math.hypot(P.x-p.x,P.y-p.y);if(dd<3.6&&L.t>.8){teoEchoEnd(true);}else if(L.t>8)teoEchoEnd(false);}
 else if(m.st==='leave'){m.lt+=d;p.y+=d*(3+m.lt*6);p.z+=d*(4+m.lt*10);p.x+=d*m.sx*3;g.rotation.z+=d*.8;g.rotation.x=-.4;if(m.lt>2.4){teoKill();return;}}
 if(Math.random()<d*(TEO.hp<40?14:0))sparks.spawn(p.x,p.y,p.z,rnd(-1,1),rnd(0,2),rnd(1,3),.55,.5,.5,rnd(.5,1),.9,1.6);
 const el=m.el;if(!el)return;if(m.st==='leave'||state!=='play'){el.style.display='none';return;}const v=_rdv.copy(p);v.y+=1;v.project(cam);if(v.z>1){el.style.display='none';return;}
 el.style.display='block';el.style.transform=`translate(${(v.x*.5+.5)*innerWidth}px,${(-v.y*.5+.5)*innerHeight}px)`;const ko=cmKo();const left=Math.max(0,Math.ceil(TEO.dur-TEO.t));
 {const _b=el.querySelector('b'),_h=(ko?m.cs[0]:m.cs[1])+'<small>'+(ko?m.nm[0]:m.nm[1])+' · '+left+(ko?'초':'s')+'</small>';if(_b._h!==_h){_b._h=_h;_b.innerHTML=_h;}};}
function teoFire(m,d,s){m.fire-=d;if(m.fire>0||state!=='play')return;m.fire=.75*(1-.07*s.lv.atk);const p=m.g.position;let best=null,bd=1e9;
 for(const e of enemies){if(!e.alive||e.pos.z<-150||e.pos.z>-8)continue;const dd=(e.pos.x-p.x)**2+(e.pos.y-p.y)**2;if(dd<bd){bd=dd;best=e;}}
 const tgt=best?best.pos:(mid&&mid.st==='fight'&&mid.core)?mid.core.wp:(boss&&boss.st==='fight'&&boss.core)?boss.core.wp:null;if(!tgt)return;
 const a=V3(p.x,p.y,p.z-1.2),mul=1+.22*s.lv.atk;fsBeam(a,tgt,0xffd36a,.1,.12);flare(a.x,a.y,a.z,3,0xffd36a,.2);try{SFX.eshot&&SFX.eshot(p.x);}catch(e){}
 if(best){best.hp-=Math.max(best.max*.11*mul,1.2*mul);sparks.spawn(tgt.x,tgt.y,tgt.z,0,2,0,1.6,1.4,1.1,.3,.35,1);if(best.hp<=0){m.kills++;killEnemy(best,true);teoOnKill();}}
 else{const T=(mid&&mid.st==='fight')?mid.core:boss.core;try{damageTarget(T,1.4*mul,tgt.x,tgt.y,tgt.z,true);}catch(e){}}}
function teoDefend(m,d,s){const p=m.g.position;m.aim-=d;
 if(m.aim<=0){m.aim=rnd(3.5,5.5);const sh=enemies.filter(e=>e.alive&&e.pos.z<-25&&e.pos.z>-110);if(sh.length){const e=sh[Math.floor(Math.random()*sh.length)];
   for(let i=0;i<2;i++)setTimeout(()=>{try{if(!TEO.m||TEO.m.st!=='fly'||!e.alive)return;const q=e.pos,L=Math.hypot(p.x-q.x,p.y-q.y,p.z-q.z),sp=22;const b=fireEB(q.x,q.y,q.z,(p.x-q.x)/L*sp,(p.y-q.y)/L*sp,(p.z-q.z)/L*sp,'e');if(b)b.teo=1;}catch(x){}},i*150);}}
 for(const b of ebs){if(!b.on)continue;const q=b.s.position;if(Math.abs(q.z-p.z)<1.6&&(q.x-p.x)**2+(q.y-p.y)**2<1.4){b.on=false;b.s.visible=false;const dmg=14*(1-.13*s.lv.def);TEO.hp-=dmg;
   ring(p.x,p.y,p.z,1.3,0xffd36a,.3);sparks.spawn(q.x,q.y,q.z,0,1,2,1.6,1.2,.6,.4,.5,1);
   if(TEO.hp<55&&!TEO.said.h1){TEO.said.h1=1;tL('teo','alert','맞았어! …괜찮아. 아직 날 수 있어.','Took one! ...I\'m okay. Still flying.',{id:'h1',pri:6,dur:3});}
   if(TEO.hp<=0){teoLeave('hurt');return;}}
  else if(b.teo&&q.z>p.z+2.5){b.on=false;b.s.visible=false;}}}
function teoCover(m,d,s){if(!s.lv.cov||!P.alive)return;m.covT-=d;if(m.covT>0)return;const p=m.g.position;
 for(const b of ebs){if(!b.on||b.teo)continue;const q=b.s.position;if(q.z<-12||q.z>-2||b.v.z<=0)continue;const tt=-q.z/b.v.z,hx=q.x+b.v.x*tt-P.x,hy=q.y+b.v.y*tt-P.y;
  if(hx*hx+hy*hy<.8){fsBeam(V3(p.x,p.y,p.z-1),q.clone(),0xffd36a,.08,.14);sparks.spawn(q.x,q.y,q.z,0,0,0,1.6,1.3,.5,.4,.6,1);b.on=false;b.s.visible=false;m.covT=[0,12,9,6][s.lv.cov];
   if(!TEO.said.cov){TEO.said.cov=1;tL('teo','focus',s.rank>=3?'6시. …편대장님 대사 빌렸어.':'잡았다! 네 뒤로 오던 거. 나도 할 수 있다니까!',s.rank>=3?'Six o\'clock. ...Borrowed her line.':'Got it! The one coming at your back. Told you I could!',{id:'cov',pri:6,dur:3});}break;}}}
const TEO_CHAT=[
 ['base','다리? 괜찮아. 페달 밟을 때만 좀… 괜찮다니까.','The leg? Fine. Only when I hit the pedal... I said it\'s fine.'],
 ['joy','누나한테 종이별 또 받았어. 이번엔 두 개. 하나는 네 거래.','Got more paper stars from my sister. Two this time. One\'s yours, she says.'],
 ['worry','편대장님은 비행 중에 말을 안 했잖아. 근데 나는 말을 해야 덜 무서워. …둘 다 맞는 방법이었으면 좋겠다.','She never talked in the air. But I\'m less scared when I do. ...I hope both ways were right.'],
 ['focus','방금 그 기동, 편대장님 박자였어. 0.2초. 너도 들려? 그 박자.','That maneuver just now was her rhythm. Point-two seconds. You hear it too?'],
 ['smile','돌아가면 진짜 달걀. 위치는 아직 비밀이야. 편대장님한테만 말했었거든.','Real eggs when we\'re back. The spot\'s still a secret. I only ever told her.']];
function teoChat(d,s){const now=performance.now()/1000;if(now-TEO.lastLine<7||TEO.ev&&TEO.ev.go&&!TEO.ev.done)return;
 if(mid&&mid.st==='fight'&&!TEO.said.mid){TEO.said.mid=1;TEO.lastLine=now;tL('teo','focus','중형기다. 이번엔 안 떨어져. …안 떨어진다고 했다.','Mid-size. Not going down this time. ...I said I\'m not.',{id:'mid'});return;}
 if(P.shield<P.maxShield*.35&&!TEO.said.low){TEO.said.low=1;TEO.lastLine=now;m_covNow();tL('teo','alert','블루 원, 실드! 내 쪽으로 붙어. 이번엔 내가 막을 차례야.','Blue One, your shield! Tuck in on me. My turn to cover.',{id:'low',pri:7});return;}
 if(TEO.t>8&&!TEO.said.chat){TEO.said.chat=1;TEO.lastLine=now;s.ci=((s.ci||0)+1)%TEO_CHAT.length;const L=TEO_CHAT[s.ci];tL('teo',L[0],L[1],L[2],{id:'chat'});}}
function m_covNow(){const m=TEO.m;if(m)m.covT=0;}
function teoOnKill(){const s=teoSv();s.k=(s.k||0)+1;
 if(!TEO.said.k1){TEO.said.k1=1;if(s.k<=1)tL('teo','joy','하나! …편대장님, 보셨죠? 이번엔 대답 안 해 주셔도 돼요.','One! ...Major, did you see? You don\'t have to answer this time.',{id:'k1',pri:7});}
 let r=0;for(let i=0;i<TEO_RANK.length;i++)if(s.k>=TEO_RANK[i])r=i;
 if(r>(s.rank||0)){s.rank=r;const R=[null,
   ['joy','블루 원! 나 방금 대형 안 깨고 쐈어. 대형 안 깨고! …별거 아니라고? 나한텐 별거야.','Blue One! I just fired without breaking formation. Without breaking it! ...Not a big deal? It is to me.'],
   ['focus','이상하다. 무서운 건 똑같은데, 손이 안 떨려. 편대장님이 그랬지. 겁은 없어지는 게 아니라 자리를 잡는 거라고.','Weird. I\'m just as scared, but my hands are steady. She said fear doesn\'t leave. It just finds its seat.'],
   ['smile','관제에서 나보고 에이스 후보래. 웃기지. 내기에서 맨날 지던 놈이. …편대장님, 내기 아직 유효해요.','Control\'s calling me an ace candidate. Funny, right? The guy who always lost the bet. ...Major, the bet\'s still on.'],
   ['resolve','블루 원. 이제 네 윙맨이라고 불러도 돼? …대답은 돌아가서 해. 이름이랑 같이.','Blue One. Can I call myself your wingman now? ...Answer when we\'re home. Along with my name.'],
   ['resolve','레이븐 사령관님이 그러셨어. 편대장이 하나 더 필요하대. …그 자리, 아직은 비워 둘게. 편대장님 칸처럼.','Commander Raven says the fleet needs another flight lead. ...I\'ll leave that seat empty a while longer. Like her bay.']][r];
  if(R)setTimeout(()=>tL('teo',R[0],R[1],R[2],{id:'rk'+r,pri:7,dur:5}),1200);
  setTimeout(()=>{try{banner(cmKo()?'블루 투 성장':'BLUE TWO GROWS',(cmKo()?'호칭 · ':'Rank · ')+TEO_RANKN[r][cmKo()?0:1],'#ffd36a');}catch(e){}},400);}
 try{persist();}catch(e){}}

/* ---------- 이야기 ② 메아리가 부르는 목소리 ---------- */
function teoEcho(){const m=TEO.m;if(!m)return;tL('sera','doubt','…잠깐만요. 블루 원 채널이 살아났어요. 닫아 둔 채널인데.','...Wait. Blue One\'s channel just came alive. I had it closed.',{id:'e1',pri:9,dur:3.4});
 setTimeout(()=>{if(!TEO.m)return;try{flash(.15);vo('sawtooth',90,60,.5,.05);}catch(e){}tL('vega','base','블— 루 투. 이쪽이다. …다음 거.','Blu— e Two. This way. ...Next.',{id:'e2',pri:9,dur:3});},3600);
 setTimeout(()=>{const m=TEO.m;if(!m||m.st!=='fly')return;tL('teo','worry','편대장님…? 편대장님이에요?! 블루 투, 따라갑니다!','Major...? Is that you?! Blue Two, following!',{id:'e3',pri:9,dur:3});
  const x=P.x>0?-10:10;TEO.lure={x,y:6,t:0};m.st='lure';const o=glow(0x7a3cff,5,.7,true);o.position.set(x,6.5,-28);scene.add(o);TEO.orb=o;
  setTimeout(()=>{try{banner(cmKo()?'블루 투 이탈':'BLUE TWO BREAKING FORMATION',cmKo()?'테오에게 바짝 붙어 붙잡아라':'Fly close to Teo and pull him back','#ffd36a');}catch(e){}
   tL('raven','command','블루 원! 블루 투한테 붙어라. 끌고 와!','Blue One! Get on Blue Two. Bring him back!',{id:'e4',pri:9,dur:3});},700);},7000);}
function teoEchoEnd(ok){const m=TEO.m;if(!m)return;m.st='fly';TEO.ev.done=1;const s=teoSv();s.ev.echo=1;try{persist();}catch(e){}if(TEO.orb){const o=TEO.orb;try{explode(o.position.x,o.position.y,o.position.z,2,[.6,.3,1],0x7a3cff);}catch(e){}scene.remove(o);TEO.orb=null;}
 if(ok)tL('teo','sad','…{N}. 네 기체가 앞을 막았어. 그래서 정신 차렸어. 편대장님은… 출격 중에 "이쪽이다" 같은 말 안 했어. 뒤를 보라고 한 적도 없어.','...{N}. Your ship cut in front of me. That snapped me out of it. She never said "this way" in the air. She never once told anyone to look back.',{id:'e5',pri:9,dur:6});
 else tL('teo','sad','…아니야. 편대장님은 출격 중에 "이쪽이다" 같은 말 안 했어. 뒤를 보라고 한 적도 없어. …돌아갈게. 미안.','...No. She never said "this way" in the air. She never told anyone to look back. ...I\'m coming back. Sorry.',{id:'e5',pri:9,dur:6});
 setTimeout(()=>tL('sera','focus','신호 분석 끝났어요. 블루 원의 목소리가 아니에요. 호출부호를 흉내 낸 거예요. …메아리요.','Signal analysis done. That wasn\'t Blue One\'s voice. It mimicked her callsign. ...The Echo.',{id:'e6',pri:9,dur:4.6}),6400);
 setTimeout(()=>tL('teo','worry','호출부호를 흉내 낸다고…? 그럼 편대장님이 출격 중엔 이름을 안 부른 게… 아니야. 설마.','It mimics callsigns...? Then the reason she never said names in the air... No. It can\'t be.',{id:'e7',pri:9,dur:4.6}),11400);}

/* ---------- 이야기 ③ 두 번째 이름 ---------- */
function teoName(){const m=TEO.m;if(!m)return;
 const q=[[0,'sera','alert','또 그 채널이에요. 이번엔… 이름을 말하고 있어요.','That channel again. This time... it\'s saying a name.'],
  [3.4,'vega','base','…{N}.','...{N}.'],
  [5.8,'teo','resolve','아니. 편대장님은 그 이름, 딱 한 번 불렀어. 두 번은 안 불러. …그러니까 저건 가짜야.','No. She said that name exactly once. She doesn\'t say it twice. ...So that\'s a fake.'],
  [11,'teo','focus','이제 알겠어. 편대장님이 왜 이름은 돌아와서 부르라고 했는지. 하늘에서 부른 이름은 메아리가 주워 가. 그리고 그 목소리로 다시 불러.','Now I get it. Why she said names are for home. A name spoken up here, the Echo picks it up. And calls it back in her voice.'],
  [17.5,'teo','sad','편대장님은 그걸 알면서 네 이름을 불렀어. 메아리가 들을 걸 알면서. …진짜는 딱 한 번이라는 걸 네가 기억하게 하려고.','She knew that, and she still called your name. Knowing the Echo would hear. ...So you\'d always know the real one comes only once.'],
  [24,'teo','resolve','그러니까 이번엔 내가 지킨다. 출격 중엔 호출부호로만. …블루 원, 저 신호 같이 끊자.','So this time I keep the rule. Callsigns only in the air. ...Blue One, let\'s cut that signal. Together.']];
 for(const L of q)setTimeout(()=>{if(run&&P.alive)tL(L[1],L[2],L[3],L[4],{id:'n'+L[0],pri:9,dur:5.4});},L[0]*1000);
 setTimeout(()=>{if(!run||!P.alive)return;try{flash(.12);vo('sawtooth',80,50,.6,.05);}catch(e){}const o=glow(0x7a3cff,6,.8,true);o.position.set(0,6,-32);scene.add(o);TEO.orb=o;},3200);
 setTimeout(()=>{const o=TEO.orb;if(!o)return;let t=0;fsqFx(dd=>{t+=dd;if(!TEO.orb)return false;if(TEO.m&&Math.random()<dd*14)fsBeam(V3(TEO.m.g.position.x,TEO.m.g.position.y,TEO.m.g.position.z-1),o.position.clone(),0xffd36a,.12,.12);
   if(Math.random()<dd*10)fsBeam(V3(P.x,P.y,-1),o.position.clone(),0x8fe3ff,.1,.1);o.scale.setScalar(6-t*1.4);
   if(t>3.2){try{explode(o.position.x,o.position.y,o.position.z,3,[.7,.4,1],0x9a6cff);ring(o.position.x,o.position.y,o.position.z,8,0xffd36a,.8);}catch(e){}scene.remove(o);TEO.orb=null;
    const s=teoSv();s.ev.name=1;try{persist();}catch(e){}if(TEO.ev)TEO.ev.done=1;tL('raven','resolve','…신호 소멸. 블루 투, 잘했다. 그 녀석 규칙을, 그 녀석보다 잘 지켰다.','...Signal gone. Blue Two, well done. You kept her rule better than she did.',{id:'n_end',pri:9,dur:4.6});return false;}});},27500);}

/* ---------- 이야기 ④ 종이별 안의 글씨 ---------- */
function teoStar(){const q=[[0,'teo','base','{N}— 아니, 블루 원. 할 말 있어. 편대장님 사물함 정리했어. 내가 첫 출격 전에 드린 종이별이 있더라.','Blue One. I need to tell you something. I cleaned out the Major\'s locker. The paper star I gave her before our first sortie was there.'],
  [5.6,'teo','worry','펴 봤어. …미안. 펴 봤어.','I unfolded it. ...Sorry. I did.'],
  [8.6,'teo','sad','안에 편대장님 글씨로 이렇게 적혀 있었어. "블루 투 — 테오. 블루 스리 — {N}. 귀환하면 부를 것."','Inside, in her handwriting: "Blue Two — Teo. Blue Three — {N}. Call when home."'],
  [15,'raven','base','…그 녀석다운 메모군. 출격할 때마다 그걸 쥐고 나갔을 거다.','...That\'s her, all right. She\'d have carried it out every sortie.'],
  [19.4,'teo','resolve','편대장님, 처음부터 우리 이름 부를 생각이었어. 돌아가서. 셋 다 같이. 그러니까 블루 원, 우리 꼭 돌아가자. 그 메모, 내가 대신 읽을게. 거기서.','She meant to call our names from the start. Back home. All three of us. So, Blue One, we\'re going home. I\'ll read that note for her. Back there.']];
 for(const L of q)setTimeout(()=>{if(run&&P.alive)tL(L[1],L[2],L[3],L[4],{id:'s'+L[0],pri:9,dur:5.4});},L[0]*1000);
 setTimeout(()=>{const s=teoSv();s.ev.star=1;try{persist();}catch(e){}if(TEO.ev)TEO.ev.done=1;},24500);}

/* 스테이지 클리어: 테오와 함께한 스테이지면 귀환 인사(④ 이후엔 이름을 부름) */
{const _sc=stageCleared;stageCleared=function(){try{const s=teoSv();if(TEO.flewStage===stage&&teoReady()&&!TEO.home){TEO.home=stage;
   if(s.ev.star)tL('teo','joy','돌아왔다. 그러니까 이제 부를게. {N}. …어서 와, {N}.','We\'re back. So now I\'ll say it. {N}. ...Welcome home, {N}.',{id:'home',pri:8,dur:4.4});
   else tL('teo','smile','블루 원, 귀환 확인. 격납고 불, 켜 놨어.','Blue One, return confirmed. Hangar lights are on.',{id:'home',pri:6,dur:3.4});}}catch(e){}teoKill();return _sc.apply(this,arguments);};}

/* ---------- 연결 ---------- */
{const _ss=startStage;startStage=function(sc){teoKill(true);TEO.flewStage=0;TEO.home=0;const r=_ss.apply(this,arguments);
 try{if(teoReady()){const s=teoSv();let n=0;const iv=setInterval(()=>{n++;if(!teoReady()||n>90){clearInterval(iv);return;}
   if(state==='play'&&!(typeof CS!=='undefined'&&CS.on)&&!(typeof FSQ!=='undefined'&&FSQ.on)){clearInterval(iv);
    if(!s.met){s.met=1;try{persist();}catch(e){}try{csPlay(teoReunion(),{bg:[FS_BG('fs1_launch')||'hangar'],done:()=>setTimeout(()=>{if(teoReady()&&state==='play')teoAsk();},250)});}catch(e){teoAsk();}}
    else teoAsk();}},200);}}catch(e){}return r;};}
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex.apply(this,arguments);try{if(TEO.m){if(!P.alive||!run)teoKill();else if(play)teoTick(d);else if(TEO.m.el&&state!=='play')TEO.m.el.style.display='none';}}catch(e){console.warn('teo',e);}};}
{const _cw=clearWorld;clearWorld=function(){teoKill(true);if(TEO.asking){TEO.asking=false;clearInterval(TEO.askT);TEO.ask.classList.remove('on');}return _cw.apply(this,arguments);};}

/* ---------- 격납고 > 강화 > 블루 투 ---------- */
(function(){const st=document.createElement('style');st.textContent=`#hgBody .hgSeg button.teo.on{background:linear-gradient(90deg,#ffd36a,#ff9a20)!important;color:#1a1204!important}
#hgBody .teoHd{grid-column:1/-1;display:flex;gap:14px;align-items:center;padding:10px 14px;border:1px solid rgba(255,211,106,.3);border-radius:10px;background:linear-gradient(90deg,rgba(255,211,106,.09),transparent)}
#hgBody .teoHd img{width:58px;height:70px;object-fit:cover;border-radius:8px}#hgBody .teoHd b{display:block;font:800 15px "Noto Sans KR",sans-serif;color:#fff3d0}#hgBody .teoHd span{font:600 11.5px/1.5 "Noto Sans KR",sans-serif;color:#d8ceb4}`;document.head.appendChild(st);})();
{const _ru=renderUpg;renderUpg=function(){const isT=HGS.ut==='teo';if(isT)HGS.ut='cr';_ru.apply(this,arguments);if(isT)HGS.ut='teo';try{const el=$('hgBody'),seg=el.querySelector('.hgSeg');if(!seg)return;const ko=cmKo();
  if(!seg.querySelector('.teo')){seg.insertAdjacentHTML('beforeend',`<button type="button" data-ut="teo" class="teo">${ko?'블루 투 · 테오':'Blue Two · Teo'}</button>`);}
  if(!isT)return;seg.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.ut==='teo'));const s=teoSv(),lock=!(fsS().done);
  const hd=`<div class="teoHd"><img alt="" src="${(window.CREW_IMG&&(CREW_IMG.teo_smile||CREW_IMG.teo_base))||''}"><div><b>${ko?'블루 투 · 테오 소위':'Blue Two · Ens. Teo'} — ${TEO_RANKN[s.rank||0][ko?0:1]}</b><span>${lock?(ko?'첫 스테이지 이야기를 마치면 스테이지 3부터 합류합니다.':'Joins from stage 3 after you finish the first stage story.'):(ko?`함께 격추 ${s.k||0} · 함께 출격 ${s.sorties||0}회 · 스테이지 3부터 출격마다 동행 여부를 고릅니다.`:`Kills together ${s.k||0} · Sorties ${s.sorties||0} · Choose at each stage from 3 on.`)}</span></div></div>`;
  const tiles=TEO_UPG.map(u=>{const l=s.lv[u.k]||0,mx=l>=u.max,c=mx?0:u.c(l);return`<div class="hgU"><b>${u.n[ko?0:1]}<small>Lv ${l}/${u.max}</small></b><div class="bar"><i style="width:${l/u.max*100}%;background:linear-gradient(90deg,#ffd36a,#ff9a20)"></i></div><span>${mx?u.d(l):(ko?'다음: ':'Next: ')+u.d(l+1)}</span><button type="button" data-teo="${u.k}" ${mx||save.credits<c?'disabled':''}>${mx?(ko?'최대':'MAX'):fmtCr(c)}</button></div>`;}).join('');
  const g=el.querySelector('.hgGrid');g.classList.remove('cx');g.innerHTML=hd+tiles;}catch(e){console.warn('teo upg',e);}};}
$('hangar').addEventListener('click',e=>{const b=e.target.closest('[data-teo]');if(!b)return;e.stopPropagation();const s=teoSv(),u=TEO_UPG.find(x=>x.k===b.dataset.teo);if(!u)return;const l=s.lv[u.k]||0;if(l>=u.max)return;const c=u.c(l);if((save.credits||0)<c)return;
 save.credits-=c;s.lv[u.k]=l+1;try{persist();}catch(x){}try{SFX.tierUp&&SFX.tierUp();}catch(x){}try{if(typeof hmFill==='function')hmFill();}catch(x){}renderUpg();try{if(typeof updateCurrency==='function')updateCurrency();}catch(x){}},true);
window.__armada&&(window.__armada.teo=TEO);
