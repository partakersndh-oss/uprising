/* v31.2 — 주인공(남/여 선택)이 직접 말한다 · 주포 장면을 명확하게 재연출 · 테오 플래시백 · 격려와 반격 · 두 번째 주포는 피한다
   이야기 뼈대(3막)
   1막  훈련과 정찰: 서툰 신병(주인공)을 베가가 가르친다. 테오가 앞서 나가다 격추.
   2막  무너짐: 주인공은 눈을 깜빡일 때마다 테오가 맞는 장면을 본다. 헬리오스 주포가 조준하는 순간 그 장면이 겹쳐 손이 굳는다.
         베가가 사선으로 들어가 대신 맞는다(48번째). 마지막 미사일로 보호막과 주포를 부수고 코어를 드러낸 뒤 이름을 부르고 간다.
   3막  일어섬: 무너진 주인공을 함대 전원이 붙잡는다. "발가락부터." 손이 움직인다. "블루 원, 교전."
         헬리오스가 다시 주포를 충전한다 — 이번에는 들이마시고, 내쉬고, 피한다. 그리고 끝낸다. */
'use strict';

/* ================= 1. 주인공 ================= */
const HERO={g:null};
const HERO_LOOK={m:{skin:'#f1d0b6',sh:'#d6a688',hair:'#27304a',hl:'#5d7098',eye:'#2f9be0',eye2:'#c2e8ff',ew:9.2,eh:10.4,jaw:1},
                 f:{skin:'#ffe3d5',sh:'#f0baa6',hair:'#3b2c5e',hl:'#9a82d0',eye:'#36b6d6',eye2:'#cdf5ff',ew:10.4,eh:12.4,jaw:0}};
try{if(!CREW.hero)CREW.hero={name:'BLUE THREE',role:['블루 스리 · 신임 소위','BLUE THREE · ENSIGN'],col:'#7FD6FF',quote:['…발가락부터.','...Toes first.']};}catch(e){}
function heroApply(){const g=(save&&save.hero)==='f'?'f':'m';HERO.g=g;try{CM_LOOK.hero=HERO_LOOK[g];for(const k in CM_URL)if(k.indexOf('hero_')===0)delete CM_URL[k];}catch(e){}
 try{CREW.hero.name=String((save&&save.pilot)||'BLUE THREE').toUpperCase();}catch(e){}
 /* 그림이 들어오면(herom_*, herof_*) 자동으로 사용 */
 try{const X=window.CREW_IMG||(window.CREW_IMG={});for(const k in X)if(k.indexOf('hero_')===0)delete X[k];for(const k in X)if(k.indexOf('hero'+g+'_')===0)X['hero_'+k.slice(6)]=X[k];
  if(window.CREW_FULL){if(CREW_FULL['hero'+g])CREW_FULL.hero=CREW_FULL['hero'+g];else delete CREW_FULL.hero;}}catch(e){}}
/* 그림이 오기 전까지 쓰는 임시 초상: 헬멧을 쓴 조종사 */
function heroSvg(g,ex){const f=g==='f',c1=f?'#b69cff':'#6fc6ff',c2=f?'#3b2c5e':'#1d3557',skin=f?'#ffe3d5':'#f1d0b6',eye=f?'#36b6d6':'#2f9be0';
 const brow=ex==='alert'||ex==='worry'||ex==='sad'?'M58 73 L72 69 M102 69 L88 73':ex==='resolve'||ex==='focus'?'M58 69 L72 73 M102 73 L88 69':'M58 71 L72 71 M88 71 L102 71';
 const mouth=ex==='alert'?'<ellipse cx="80" cy="101" rx="6" ry="5" fill="#7a2f2f"/>':ex==='smile'||ex==='joy'?'<path d="M71 99 Q80 107 89 99" stroke="#8a4a3a" stroke-width="2.4" fill="none" stroke-linecap="round"/>':ex==='sad'||ex==='worry'?'<path d="M72 103 Q80 97 88 103" stroke="#8a4a3a" stroke-width="2.4" fill="none" stroke-linecap="round"/>':'<path d="M73 101 L87 101" stroke="#8a4a3a" stroke-width="2.4" stroke-linecap="round"/>';
 return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160"><defs><linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16304f"/><stop offset="1" stop-color="#070d1a"/></linearGradient><linearGradient id="h" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4f8ff"/><stop offset="1" stop-color="#9fb2cc"/></linearGradient></defs>
<rect width="160" height="160" fill="url(#b)"/><path d="M0 120 L160 96 L160 160 L0 160Z" fill="${c2}" opacity=".5"/>
${f?`<path d="M36 80 Q28 128 44 150 L62 150 L56 96Z M124 80 Q132 128 116 150 L98 150 L104 96Z" fill="${c2}"/>`:''}
<path d="M28 160 Q30 124 58 118 L102 118 Q130 124 132 160Z" fill="#e9eef7"/><path d="M58 118 L80 142 L102 118" fill="none" stroke="${c1}" stroke-width="5"/><rect x="68" y="104" width="24" height="20" fill="${skin}"/>
<ellipse cx="80" cy="80" rx="31" ry="35" fill="${skin}"/>
<path d="M40 84 Q36 30 80 28 Q124 30 120 84 L112 84 Q112 56 80 54 Q48 56 48 84Z" fill="url(#h)"/><path d="M40 84 Q36 30 80 28" fill="none" stroke="${c1}" stroke-width="4"/><path d="M76 28 L84 28 L84 54 L76 54Z" fill="${c1}"/>
<rect x="34" y="76" width="12" height="26" rx="5" fill="#8fa3bd"/><rect x="114" y="76" width="12" height="26" rx="5" fill="#8fa3bd"/><path d="M40 102 Q46 122 70 124" fill="none" stroke="#8fa3bd" stroke-width="3"/><circle cx="72" cy="124" r="4" fill="${c1}"/>
<ellipse cx="65" cy="82" rx="${f?6.4:5.4}" ry="${ex==='alert'?7.6:f?6.6:5.2}" fill="#fff"/><ellipse cx="95" cy="82" rx="${f?6.4:5.4}" ry="${ex==='alert'?7.6:f?6.6:5.2}" fill="#fff"/><circle cx="65" cy="83" r="3.6" fill="${eye}"/><circle cx="95" cy="83" r="3.6" fill="${eye}"/><circle cx="66" cy="81.6" r="1.2" fill="#fff"/><circle cx="96" cy="81.6" r="1.2" fill="#fff"/>
<path d="${brow}" stroke="${c2}" stroke-width="3" stroke-linecap="round"/>${mouth}</svg>`);}
{const _cp=cmPortrait;cmPortrait=function(id,ex){if(id==='hero'){const X=window.CREW_IMG||{};return X['hero_'+ex]||X.hero_base||heroSvg(HERO.g||'m',ex||'base');}return _cp.apply(this,arguments);};}
{const _pf=fsqPf;fsqPf=function(w,e){const r=_pf.apply(this,arguments);if(r||w!=='hero')return r;try{return cmPortrait('hero',e||'base');}catch(x){return '';}};}
/* 선택 화면 */
{const st=document.createElement('style');st.textContent=`#heroPick{position:fixed;inset:0;z-index:120;display:none;align-items:center;justify-content:center;background:radial-gradient(ellipse at center,rgba(6,14,30,.94),rgba(1,3,10,.98))}
#heroPick.on{display:flex}#heroPick .bx{text-align:center;max-width:92vw}
#heroPick h2{font:800 13px/1 "Chakra Petch",ui-monospace,monospace;letter-spacing:8px;color:#7fd6ff;margin:0 0 10px}
#heroPick h1{font:800 26px/1.2 "Noto Sans KR","Chakra Petch",sans-serif;color:#eaf6ff;margin:0 0 6px;letter-spacing:2px}
#heroPick p{font:500 13px/1.5 "Noto Sans KR",sans-serif;color:#9fb6cc;margin:0 0 22px}
#heroPick .row{display:flex;gap:22px;justify-content:center;flex-wrap:wrap}
#heroPick button{width:210px;padding:18px 14px 16px;border-radius:16px;border:1px solid rgba(127,214,255,.4);background:linear-gradient(180deg,rgba(14,30,54,.95),rgba(8,16,32,.95));color:#eaf6ff;cursor:pointer;transition:transform .15s,box-shadow .15s,border-color .15s}
#heroPick button:hover,#heroPick button:focus{transform:translateY(-4px);border-color:#8fe3ff;box-shadow:0 0 34px rgba(90,200,255,.45);outline:none}
#heroPick img{width:170px;height:190px;object-fit:cover;object-position:50% 18%;border-radius:12px;display:block;margin:0 auto 12px;background:#0a1626}
#heroPick b{display:block;font:800 18px/1 "Noto Sans KR",sans-serif;letter-spacing:3px}#heroPick small{display:block;margin-top:6px;font:700 10px/1 ui-monospace,monospace;letter-spacing:4px;color:#7fd6ff}
#gunTag{position:fixed;left:0;top:0;z-index:57;pointer-events:none;display:none;transform:translate(-50%,-50%);padding:5px 10px;border:1px solid #ff4060;background:rgba(40,0,8,.75);color:#ff8a9a;font:800 12px/1 "Chakra Petch","Noto Sans KR",sans-serif;letter-spacing:3px;white-space:nowrap;animation:gtB .35s steps(2) infinite}
#gunTag.ok{border-color:#7dffb0;color:#b9ffd6;background:rgba(0,30,14,.75);animation:none}
@keyframes gtB{50%{opacity:.35}}
#fbk{position:fixed;inset:0;z-index:56;pointer-events:none;opacity:0;display:flex;align-items:center;justify-content:center;background:radial-gradient(ellipse at center,rgba(255,236,224,.92),rgba(120,20,20,.92))}
#fbk .c{display:flex;align-items:center;gap:22px;filter:sepia(.7) contrast(1.15);transform:scale(1.04)}
#fbk img{width:170px;height:170px;object-fit:cover;border-radius:10px;box-shadow:0 0 50px rgba(120,0,0,.6)}
#fbk span{max-width:46vw;font:italic 700 24px/1.4 "Noto Sans KR",serif;color:#3a0a0a;text-shadow:0 0 18px rgba(255,255,255,.7)}
#vegaEcho{position:fixed;left:50%;top:30%;transform:translateX(-50%);z-index:57;pointer-events:none;opacity:0;transition:opacity .35s;font:italic 700 30px/1.3 "Noto Sans KR",serif;color:#cfefff;text-shadow:0 0 22px rgba(120,210,255,.95);white-space:nowrap;letter-spacing:4px}`;document.head.appendChild(st);
 for(const id of['heroPick','gunTag','fbk','vegaEcho']){const e=document.createElement('div');e.id=id;document.body.appendChild(e);}
 $('fbk').innerHTML='<div class="c"><img alt=""><span></span></div>';}
function heroPick(done){const el=$('heroPick'),ko=cmKo(),T=(k,e)=>{if(ko)return k;try{return window.trS?window.trS(e):e;}catch(x){return e;}};
 const pf=g=>{const X=window.CREW_IMG||{};return X['hero'+g+'_base']||heroSvg(g,'base');};
 el.innerHTML=`<div class="bx"><h2>BLUE THREE · PILOT FILE</h2><h1>${T('조종사를 선택하세요','Choose your pilot')}</h1><p>${T('블루 스리, 어제 배속된 신임 소위. 이 이야기의 주인공입니다.','Blue Three, an ensign assigned yesterday. The hero of this story.')}</p>
 <div class="row"><button data-g="m"><img src="${pf('m')}" alt=""><b>${T('남성 조종사','Male pilot')}</b><small>ENSIGN · M</small></button><button data-g="f"><img src="${pf('f')}" alt=""><b>${T('여성 조종사','Female pilot')}</b><small>ENSIGN · F</small></button></div></div>`;
 el.classList.add('on');el.querySelectorAll('button').forEach(b=>b.onclick=()=>{try{save.hero=b.dataset.g;persist&&persist();SFX.select&&SFX.select();}catch(e){}heroApply();el.classList.remove('on');done&&done();});}
document.addEventListener('click',e=>{try{const b=e.target&&e.target.closest&&e.target.closest('#btnPlay,#btnAgain,#btnHangarPlay');if(!b||save.hero||HERO.pass)return;
  e.stopImmediatePropagation();e.preventDefault();heroPick(()=>{HERO.pass=true;try{b.click();}finally{HERO.pass=false;}});}catch(x){}},true);
heroApply();

const s6T=(k,e)=>{if(cmKo())return k;try{return window.trS?window.trS(e):e;}catch(x){return e;}};
/* ================= 2. 테오 플래시백 ================= */
const FB={t:0,dur:0};
function fbShow(strong){const el=$('fbk');try{el.querySelector('img').src=(window.CREW_IMG&&(CREW_IMG.teo_alert||CREW_IMG.teo_base))||cmPortrait('teo','alert');
  const tx=s6T('맞았어요! 조종간이— 말을 안 들어요!','I\'m hit! The stick— it won\'t answer!');el.querySelector('span').textContent='“'+tx+'”';}catch(e){}
 FB.dur=strong?1.9:1.15;FB.t=FB.dur;flash(.5);shake(strong?1:.6);try{SFX.boom&&SFX.boom(0);SFX.heartbeat&&SFX.heartbeat();}catch(e){}}
function fbTick(rd){if(FB.t<=0)return;FB.t-=rd;const el=$('fbk'),k=Math.max(0,FB.t/FB.dur);el.style.opacity=(k>.85?(1-k)/.15:Math.min(1,k*1.6)).toFixed(3);if(FB.t<=0)el.style.opacity=0;}

/* ================= 3. 대사 — 주인공이 말한다 ================= */
{const _fl=fsLaunch;fsLaunch=function(){const a=_fl.apply(this,arguments);try{
  const i=a.findIndex(x=>x&&JSON.stringify(x).includes('무서워지면 다른 건 다 잊고'));
  if(i>=0)a.splice(i+1,0,fS('hero','worry','…편대장님도 첫 출격 때 무서우셨습니까?','...Were you scared on your first sortie too, ma\'am?'),
   fR('vega','smile','무서웠지. 지금도 무섭다. 그래서 아직 살아 있는 거야.','I was. I still am. That\'s why I\'m still alive.'));}catch(e){}return a;};}
{/* 비행 중(중형기 전): 주인공의 한마디 */
 const i=FS_LINES.findIndex(L=>L[0]===43.5);if(i>=0){FS_LINES.splice(i,0,[41.2,'hero','smile','…감사합니다, 블루 원. 방금 여기 나와서 처음으로 숨을 쉰 것 같습니다.','...Thank you, Blue One. I think that\'s the first breath I\'ve taken out here.']);
  for(const L of FS_LINES)if(L[0]>=43.5)L[0]+=1.4;}}
FS_AFTER.length=0;
FS_AFTER.push(
 [6,'vega','base','블루 스리. 이제 둘이다. 둘이면 편대가 아니라 짝이야. 내 꼬리는 네가 보고, 네 꼬리는 내가 본다.','Blue Three. Two of us now. Two isn\'t a flight, it\'s a pair. You watch my tail, I watch yours.'],
 [11.5,'hero','worry','블루 원. 눈을 깜빡일 때마다 보입니다. 테오 기체에 불이 붙던 게. 바로 옆이었습니다.','Blue One. Every time I blink I see it. Teo\'s ship catching fire. He was right beside me.'],
 [16.5,'vega','base','보이는 게 정상이다. 지우려고 하지 마. 옆에 두고 날아. 나도 마흔 몇 개를 옆에 두고 난다.','Seeing it is normal. Don\'t try to erase it. Fly with it beside you. I fly with forty-some of my own.'],
 [22.5,'vega','smile','그리고 손 떨린 거, 부끄러워할 거 없다. 나는 첫 출격 때 조종석에 토했어. 정비사가 한 달 동안 말을 안 걸더라.','And your hands shaking, nothing to be ashamed of. I threw up in my cockpit on my first sortie. My mechanic didn\'t speak to me for a month.'],
 [28.5,'sera','doubt','관문 쪽 중력파 급증. 큰 게 넘어오고 있어요. …형상 대조 중이에요.','Gravity spike at the gate. Something big is coming through. ...Running a silhouette match.'],
 [32.5,'sera','alert','헬리오스급 전함이에요. 함대가 아니라… 전함 한 척이 혼자 넘어왔어요.','It\'s a Helios-class battleship. Not a fleet... one battleship, alone.'],
 [36.5,'raven','command','블루 편대, 정찰은 거기까지다. 기록 전송하고 즉시 귀환해라. 교전 금지. 저건 본대가 와서 상대한다.','Blue Flight, recon is over. Send the logs and return at once. Do not engage. That one is for the main fleet.'],
 [41,'sera','alert','사령관님— 본대 긴급 통신이에요. 본대 항로 한가운데에도… 관문이 열렸대요. 새 관문이요.','Commander— priority signal from the main fleet. Another gate has opened, right in the middle of their route. A new one.'],
 [46,'sera','doubt','「관문을 막으러 진입한다」가 마지막 통신이에요. 그 뒤로 본대 전체가 응답이 없어요. …한 척도요.','"Entering to seal the gate" was the last thing they sent. Since then the whole main fleet has gone silent. ...Every ship.'],
 [51,'raven','resolve','…전 함대에 알린다. 본대는 실종이다. 지원은 오지 않는다. 이 관문 앞에는 우리뿐이다.','...All hands, this is the Commander. The main fleet is missing. No support is coming. We are all there is at this gate.'],
 [55.5,'hero','worry','…그럼 저 관문에서 나오는 적들을 막을 사람이—','...Then the ones who stop what is coming through that gate are—'],
 [58.5,'vega','focus','아무도 없지. 그러니까 더더욱 살아서 돌아간다. 이 기록을 들고 갈 사람이 우리뿐이야. 내 오른쪽에 붙어.','Nobody. Which is exactly why we get home alive. We\'re the only ones left to carry this log back. Stay on my right.'],
 [63.5,'aria','alert','귀환 항로에 적 차단 편대. …헬리오스가 퇴로를 막고 있습니다.','Enemy blocking flight on our return lane. ...The Helios is cutting off our retreat.'],
 [67.5,'vega','focus','…늦었네. 블루 스리, 잘 들어. 저건 이길 상대가 아니야. 틈이 열리면 빠져나간다. 그게 이번 싸움의 전부다.','...Too late. Blue Three, listen. That\'s not something we beat. When a gap opens, we slip through. That\'s the whole fight.'],
 [73,'vega','base','그리고 긴장하지 마. 긴장은 내가 한다. 넌 숨 쉬고, 발가락 움직이고, 내 날개만 봐. 셋만 해.','And don\'t tense up. I\'ll do the worrying. You breathe, wiggle your toes, and watch my wing. Just those three.']);
/* 본대 실종 통신이 들어갈 시간: 첫 스테이지 보스 직전 +16초 */
{const _mp6=makePlan;makePlan=function(sc){const p=_mp6.apply(this,arguments);try{if(Array.isArray(p)&&sc===SECTORS.nebula){const b=p.find(e=>e.ev==='boss');if(b&&p.find(e=>e.ev==='mid'))stExtend(p,b.t-2,16);}}catch(e){}return p;};}
/* 헬리오스 교전 중: 테오가 자꾸 떠오른다 */
HB_L.length=0;
HB_L.push(
 [9,'hero','alert','…또 보입니다. 조준선이, 테오한테 가던 그 조준선이—','...I see it again. The targeting line, the one that went to Teo—',1],
 [13.5,'vega','base','블루 스리, 그건 아까 일이다. 지금은 지금이야. 어깨 내려. 넌 잘하고 있어.','Blue Three, that was then. Now is now. Drop your shoulders. You\'re doing fine.'],
 [23,'hero','worry','손이… 손이 또 굳습니다, 블루 원.','My hands... they\'re locking up again, Blue One.',1],
 [27,'vega','focus','세 손가락. 숨. 발가락. 순서대로 해. 얼어붙는 건 겁쟁이라서가 아니야. 몸이 아직 이 일을 모르는 거다.','Three fingers. Breath. Toes. In that order. Freezing up doesn\'t make you a coward. Your body just doesn\'t know this job yet.'],
 [37,'vega','base','좋아, 그 박자야. 오늘 네 탓인 건 하나도 없다. 신병 둘을 데리고 나온 건 나야.','Good, that\'s the rhythm. Nothing today is on you. I\'m the one who brought two rookies out here.']);
hbTick=function(d){if(!boss||boss.st!=='fight'||FS.vegaDone||FSQ.on||!FS.on||!fsMate('vega')||fsMate('vega').st!=='fly'){if(!boss){HB.t=0;HB.i=0;}return;}HB.t+=d;
 const L=HB_L[HB.i];if(L&&HB.t>=L[0]){HB.i++;if(L[5]){fbShow(false);nvStart(5,{bpm:160});NV2.cap=.6;}fsSay('hb'+HB.i,L[1],L[2],L[3],L[4],{pri:6,dur:4.4});}};
/* 테오 장면에 주인공의 말 끼워 넣기 */
{const _fr=fsqRun;fsqRun=function(steps,done){try{
  const has=k=>steps.findIndex(s=>s&&s.say&&typeof s.say[2]==='string'&&s.say[2].indexOf(k)>=0);
  let i=has('탈출 포드 신호 확인');if(i>=0&&has('조종사님 심박 수 176')>=0){steps.splice(i+1,0,{say:['hero','alert','테오— 테오가… 제 바로 옆이었습니다. 바로 옆에서—','Teo— Teo was... right beside me. Right beside me—'],dur:3});
   i=has('넷 셀 동안 들이마셔');if(i>=0)steps.splice(i+1,0,{say:['hero','worry','…넷. …넷. …들립니다, 블루 원.','...Four. ...Four. ...I hear you, Blue One.'],dur:3});}
 }catch(e){}return _fr.apply(this,arguments);};}

/* ================= 4. 주포 장면 — 누가 봐도 알 수 있게 =================
   ⓐ 조준(주인공 뒤에서): 붉은 조준선이 헬리오스 포구에서 주인공 기체까지. 기체는 움찔거릴 뿐 못 움직인다. 「조종 불능」
   ⓑ 발사(옆에서 멀리): 화면 한쪽에 헬리오스, 반대쪽에 주인공. 광선이 조준선을 따라 느리게 다가온다. 베가가 그 선 위로 뛰어든다.
   ⓒ 가로막음(주인공 뒤에서): 광선이 베가의 보호막에서 멈추고 갈라져 주인공 양옆으로 지나간다. 주인공 기체는 무사. */
const G2={m:[],tag:false};
function g2Line(col,op){const m=new THREE.Mesh(lineGeo,basicAdd(col,op));m.frustumCulled=false;scene.add(m);G2.m.push(m);return m;}
function g2Clear(){for(const m of G2.m)scene.remove(m);G2.m=[];G2.tag=false;$('gunTag').style.display='none';}
const _g2v=new THREE.Vector3();
function g2Tag(){const el=$('gunTag');if(!G2.tag){el.style.display='none';return;}try{_g2v.set(P.x,P.y+1.5,0).project(cam);const r=canvas.getBoundingClientRect();el.style.left=(r.left+(_g2v.x+1)/2*r.width)+'px';el.style.top=(r.top+(1-_g2v.y)/2*r.height)+'px';el.style.display=_g2v.z<1?'block':'none';}catch(e){}}
{const _ch=cineCamHook;cineCamHook=function(rd){_ch(rd);try{const E=FS.vq;if(!E||!FS.cam)return;const q=E.prow||fsProw(),P0=E.P0||V3(P.x,P.y,0);let tp,tl;
  const V=E.V,vp=V&&V.g&&V.g.parent?V.g.position:P0,out=Math.sign(vp.x-P.x)||-1;
  switch(FS.cam){
   case'aimBehind':tp=V3(P.x-out*1.9,P.y+2.3,7.6);tl=V3(P0.x+(q.x-P0.x)*.3,P0.y+(q.y-P0.y)*.3-2.6,(q.z)*.3);break;
   case'sideFar':{const mx=(P0.x+q.x)/2,my=(P0.y+q.y)/2,mz=(P0.z+q.z)/2,dx=q.x-P0.x,dz=q.z-P0.z,l=Math.hypot(dx,dz)||1,D=Math.max(22,l*.92);tp=V3(mx-out*(-dz/l)*D,my+5.5,mz-out*(dx/l)*D);tl=V3(mx,my+.6,mz);break;}
   case'behindHero':tp=V3(P.x+out*1.1,P.y+2.1,8.2);tl=E.ip?V3(E.ip.x,E.ip.y-1.3,E.ip.z):V3(q.x,q.y,q.z);break;
   case'heroCU':tp=V3(P.x+2.7,P.y+1.05,-4.4);tl=V3(P.x,P.y+.2,0);break;
   default:return;}
  camPos.copy(tp);lookT.copy(tl);}catch(e){}};}
function g2Aim(E){const q=E.prow,ln=g2Line(0xff2020,.8),ln2=g2Line(0xffb0a0,.9);E.aimL=[ln,ln2];E.aimR=new THREE.Mesh(new THREE.RingGeometry(1.75,2.05,4,1),basicAdd(0xff3030,.95));E.aimR.frustumCulled=false;scene.add(E.aimR);G2.m.push(E.aimR);G2.tag=true;const el=$('gunTag');el.className='';el.textContent=s6T('조종 불능','NO CONTROL');let t=0;
 fsqFx(d=>{if(!E.aimL)return false;t+=d;const a=V3(P.x,P.y,0);placeLine(ln,q,a,.42);placeLine(ln2,q,a,.11);ln.material.opacity=.5+.45*Math.abs(Math.sin(t*9));if(E.aimR){E.aimR.position.set(P.x,P.y,0);E.aimR.lookAt(cam.position);E.aimR.scale.setScalar(1+.18*Math.sin(t*12));E.aimR.rotation.z=t*1.4;}
  /* 움직이려 하지만 굳어서 제자리에서 움찔거릴 뿐 */if(FS.lockP){P.x=FS.lockP.x+Math.sin(t*31)*.16+Math.sin(t*5.3)*.1;P.y=FS.lockP.y+Math.sin(t*27)*.07;}return true;});}
function g2Fire(E){const V=E.V,q=E.prow.clone(),P0=V3(P.x,P.y,0);E.P0=P0;const ip=P0.clone().lerp(q,.27);ip.y+=.2;E.ip=ip;
 if(E.sight){E.sight.visible=false;E.sight=null;}if(E.ret){scene.remove(E.ret);E.ret=null;}
 V.st='cut';const from=V.g.position.clone();let t=0;const TB=1.9,TV=1.45,kI=.73;
 FS.cam=E.want='sideFar';tsTarget=.15;flare(q.x,q.y,q.z,46,0xff8060,.8);flash(.3);shake(1.1);try{SFX.boom&&SFX.boom(0);SFX.bigLaser&&SFX.bigLaser();}catch(e){}
 const bm=g2Line(0xff3020,.95),bw=g2Line(0xffffff,.95),hd=glow(0xffd0b0,5,1,true);scene.add(hd);const ghosts=[];
 fsqFx(d=>{t+=d;const k=Math.min(1,t/TB),head=q.clone().lerp(P0,k*kI);placeLine(bm,q,head,1.5);placeLine(bw,q,head,.5);hd.position.copy(head);hd.scale.setScalar(5+Math.sin(t*40));
  const u=Math.min(1,t/TV),e=u*u*(3-2*u),p=V.g.position;p.copy(from).lerp(ip,e);V.g.rotation.set(0,0,Math.sin(u*Math.PI)*-1.1*Math.sign(ip.x-from.x||1));
  if(u<1&&Math.random()<d*50){const gh=glow(0x8fe3ff,1.8,.7,true);gh.position.copy(p);scene.add(gh);ghosts.push({g:gh,t:0});}
  for(let i=ghosts.length-1;i>=0;i--){const g=ghosts[i];g.t+=d;g.g.material.opacity=Math.max(0,.7-g.t*1.1);if(g.t>.65){scene.remove(g.g);ghosts.splice(i,1);}}
  if(k>=1){scene.remove(hd);for(const g of ghosts)scene.remove(g.g);g2Impact(E,bm,bw);return false;}return true;});}
function g2Impact(E,bm,bw){NV2.hrSet=194;const V=E.V,q=E.prow,ip=E.ip,p=V.g.position;FS.cam=E.want='behindHero';tsTarget=.1;flash(.55);shake(1.8);try{SFX.boom&&SFX.boom(0);}catch(e){}
 if(E.aimL){E.aimL.forEach(m=>{scene.remove(m);});E.aimL=null;}if(E.aimR){scene.remove(E.aimR);E.aimR=null;}
 /* 보호막: 포구 쪽을 향한 푸른 반구 */
 const dome=new THREE.Mesh(new THREE.SphereGeometry(2.7,28,16,0,TAU,0,Math.PI*.55),basicAdd(0x8fe3ff,.55));dome.position.copy(ip);dome.lookAt(q);dome.rotateX(Math.PI/2);scene.add(dome);G2.m.push(dome);
 const core=glow(0xdff6ff,6,.95,true);core.position.copy(ip);scene.add(core);G2.m.push(core);
 const sp=[];for(const s of[-1,1]){sp.push([s,g2Line(0xff6040,.9),g2Line(0xfff0e0,.9)]);}
 const el=$('gunTag');el.className='ok';el.textContent=s6T('피해 없음','NO DAMAGE');
 let t=0;fsqFx(d=>{t+=d;if(t>.5)tsTarget=.3;if(t<2.9){const a=V3(p.x,p.y,p.z);placeLine(bm,q,a,1.7+Math.sin(t*50)*.2);placeLine(bw,q,a,.6);
   for(const[s,l1,l2]of sp){const b=V3(P.x+s*(3.4+Math.sin(t*9)*.3),P.y+.4,11);placeLine(l1,a,b,.42);placeLine(l2,a,b,.14);}
   dome.position.copy(p);dome.material.opacity=.35+.35*Math.random();dome.scale.setScalar(1+Math.sin(t*37)*.06);core.position.copy(p);core.material.opacity=.6+.4*Math.random();core.scale.setScalar(5+Math.random()*2);
   if(Math.random()<d*90)sparks.spawn(p.x,p.y,p.z+.6,rnd(-8,8),rnd(-6,7),rnd(1,8),1.7,1.2,.7,rnd(.4,.9),.45,1.6);if(Math.random()<d*7)shake(.5);return true;}
  g2Clear();ring(p.x,p.y,p.z,3.8,0x8fe3ff,.6);V.burn=true;if(E.orb){scene.remove(E.orb);E.orb=null;}if(E.core){scene.remove(E.core);E.core=null;}
  E.dash=true;fsqFx(dd=>{if(!E.dash)return false;const pp=V.g.position;V.g.rotation.z=Math.sin(performance.now()*.004)*.25;
   if(Math.random()<dd*40)sparks.spawn(pp.x,pp.y,pp.z,rnd(-1,1),rnd(0,2),rnd(1,3),.6,.55,.5,rnd(.5,1),.9,1.6);if(Math.random()<dd*20)sparks.spawn(pp.x,pp.y,pp.z,rnd(-2,2),rnd(-1,2),rnd(-1,2),1.7,.8,.25,.5,.4,1.4);return true;});
  return false;});}

fsVegaStart=function(){const V=fsMate('vega');if(!V||V.st!=='fly'||!boss)return;FS.vegaDone=true;fsS().seen.vega=1;try{persist();}catch(e){}tuEnd(true);
 const E=FS.vq={V,prow:fsProw()};const N=()=>String((save&&save.pilot)||'');
 fsqRun([
  /* ── 2막: 무너짐 ── ① 와이드: 주포가 숨을 들이마신다 */
  {fn:()=>{fsHold(true);tsTarget=.45;E.prow=fsProw();FS.lockP={x:P.x,y:P.y};E.P0=V3(P.x,P.y,0);FS.cam=E.want='wideH';mdTo(.35);vgOrb(E);nvStart(90,{bpm:184,freeze:true});NV2.hrSet=172;
    try{SFX.charge&&SFX.charge(2.4,0,.1);SFX.alarm&&SFX.alarm();SFX.misLock&&SFX.misLock();}catch(e){}},
   say:['sera','alert','헬리오스 함수 주포 충전— 조준 대상… 블루 스리예요!','Helios prow cannon charging— target is... Blue Three!'],dur:2.4},
  /* ② 조종석: 테오가 겹쳐 보인다 */
  {fn:()=>{FS.cam=E.want='cockpit';fbShow(true);},say:['hero','alert','테오 때랑 똑같습니다— 조준선이, 똑같이— 손이, 손이 안 움직입니다!','It\'s the same as Teo— the same line— my hands, my hands won\'t move!'],dur:3.4},
  {say:['aria','alert','조종사님 심박 수 184! 시야 협착, 조종 입력 없음— 조종사님, 손이 굳었습니다!','Pilot, heart rate 184! Tunnel vision, no control input— Pilot, your hands have locked!'],dur:2.8},
  /* ③ ⓐ 조준: 여기서부터는 화면을 가리지 않는다 */
  {fn:()=>{FS.cam=E.want='aimBehind';NV2.cap=.3;NV2.hrSet=180;NV2.freeze=false;mdTo(.2);g2Aim(E);},say:['vega','focus','블루 스리, 긴장 풀어. 발가락부터 움직여.','Blue Three, ease off. Move your toes first.'],dur:2.4},
  {say:['hero','alert','안 됩니다— 안 움직입니다! 피할 수가 없습니다!','I can\'t— they won\'t move! I can\'t get clear!'],dur:2.4},
  {say:['vega','base','괜찮아. 처음엔 다 그래. 네 잘못이 아니야.','It\'s all right. Everyone\'s first time goes like this. It isn\'t your fault.'],dur:2.8},
  {say:['vega','resolve','숨만 쉬어. 이번 건 내가 맡는다.','Just breathe. I\'ve got this one.'],dur:2.2},
  /* ④ ⓑ 발사 · 베가가 사선으로 */
  {fn:()=>{mdTo(0);g2Fire(E);},say:['sera','alert','주포 발사! …블루 원이 사선으로 들어갔어요!','Main gun firing! ...Blue One just flew into the line of fire!'],dur:2.1},
  /* ⓒ 가로막음 */
  {say:['aria','alert','직격— 블루 원이 받았습니다. 조종사님 기체, 피해 없음.','Direct hit— Blue One took it. Your ship is undamaged, Pilot.'],dur:2.9},
  /* ⑤ 불타는 베가 */
  {fn:()=>{fsqShow(null);FS.cam=E.want='vegaCU';tsTarget=.4;NV2.bpm=160;NV2.hrSet=186;},say:['vega','worry','…들이마시면 쏘고, 내쉬면 피한다고 가르쳤지. 미안. 선생이 먼저 규칙을 어겼네.','...Inhale, it fires. Exhale, you dodge. That\'s what I taught you. Sorry. Teacher broke her own rule first.'],dur:4.2},
  {fn:()=>{V.burn=true;},say:['sera','alert','블루 원 손상 92퍼센트! 사출 장치가 반응하지 않아요!','Blue One, 92 percent damage! The ejector isn\'t responding!']},
  /* ⑥ 반전 */
  {fn:()=>{FS.cam=E.want='ots';mdTo(.25);NV2.cap=.42;NV2.bpm=156;NV2.hrSet=178;},say:['aria','focus','…블루 원의 피격 기록을 다시 확인했습니다. 열두 해 동안 한 번도 안 맞은 게 아닙니다.','...I have re-checked Blue One\'s damage record. It is not zero in twelve years.'],dur:3.6},
  {say:['aria','worry','편대원 대신 맞은 기록이 마흔일곱 번. 전부 본인의 「기동 실수」로 보고되어 있었습니다. …오늘이 마흔여덟 번째입니다.','Forty-seven hits taken in place of a wingman. Every one filed as her own "maneuvering error." ...Today is the forty-eighth.'],dur:5.2},
  {fn:()=>{FS.cam=E.want='cockpit';},say:['hero','sad','소령님— 왜— 저 같은 걸 왜—','Major— why— why for someone like me—'],dur:2.6},
  {fn:()=>{FS.cam=E.want='vegaCU';},say:['vega','smile','편대원이니까. 그게 이유의 전부야.','Because you\'re my wingman. That\'s the entire reason.'],dur:3},
  {say:['raven','alert','베가. 탈출해라. 명령이다.','Vega. Eject. That is an order.'],dur:2.2},
  {say:['vega','smile','사령관님 명령은 열두 해 동안 늘 "돌아와라"였죠. 오늘 처음으로 못 지키네요.','For twelve years your order was always "come home," sir. Today\'s the first time I can\'t keep it.']},
  {say:['vega','base','블루 스리, 방금 얼어붙은 거, 부끄러워하지 마. 다음엔 발가락부터 움직여. 그럼 손이 따라온다. 그거 하나만 기억해.','Blue Three, don\'t be ashamed that you froze. Next time, move your toes first. The hands will follow. Remember just that one thing.'],dur:5.2},
  /* ⑦ 마지막 일제 사격 — 거의 다 부수고 간다 */
  {fn:()=>{FS.cam=E.want='lowH';mdTo(.45);},say:['vega','focus','잔탄 전부 포구에 넣겠습니다. 저 배, 반쯤은 제가 가져갑니다. 나머지는— 블루 스리 몫으로 남겨 두죠.','Everything I have left goes down its muzzle. I\'ll take half that ship with me. The rest— I\'ll leave for Blue Three.'],dur:4},
  {fn:()=>fsVegaSalvo(E),hide:1,wait:2.4},
  {fn:()=>{try{if(boss&&boss.core){boss.core.hp=Math.min(boss.core.hp,boss.core.max*.5);const q=fsProw();for(let i=0;i<6;i++)setTimeout(()=>{try{explode(q.x+rnd(-7,7),q.y+rnd(-3,3),q.z+rnd(-8,0),3,[1,.6,.3],0xff8040);shake(.5);}catch(e){}},i*160);}}catch(e){}},
   say:['sera','focus','헬리오스 보호막 소실, 주포 파손, 코어 손상 70퍼센트…! 소령님이 혼자서—','Helios shield gone, main gun damaged, core at 70 percent damage...! The Major did that alone—'],dur:3.4},
  /* ⑧ 이름 */
  {fn:()=>{FS.cam=E.want='name';mdTo(.12);tsTarget=.18;NV2.cap=.22;NV2.bpm=132;NV2.hrSet=170;},say:['vega','focus','블루 스리.','Blue Three.'],dur:1.9},
  {say:['vega','smile','규칙 기억하지. 이름은 돌아와서 부른다.','You remember the rule. Names are for when we get home.'],dur:3},
  {say:['vega','resolve','난 못 돌아가니까, 지금 부를게. {N}.','I\'m not getting home, so I\'ll say it now. {N}.'],dur:4},
  {say:['vega','smile','좋은 이름이네. 오래 써.','Good name. Wear it a long time.'],dur:3.2},
  /* ⑨ 폭발 → 롱숏 */
  {fn:()=>{const p=V.g.position.clone();E.dash=false;scene.remove(V.g);V.st='gone';fsqShow(null);tsTarget=.25;mdTo(0);
    explode(p.x,p.y,p.z,4.4,[1,.85,.7],0xffffff);for(let i=0;i<5;i++)ring(p.x,p.y,p.z,2+i*1.7,i%2?0x8fe3ff:0xffffff,.7+i*.22);flare(p.x,p.y,p.z,70,0xffe0c0,1);spawnDebris(p.x,p.y,p.z,26,3);flash(.7);shake(1.8);try{SFX.boom&&SFX.boom(0);}catch(e){}},hide:1,wait:2},
  {fn:()=>{FS.cam=E.want='wideAfter';},nar:['통신이 끊겼다. 블루 원의 불빛이 꺼졌다. 성운은 아무 일도 없었다는 듯 계속 아름다웠다.','The channel went dead. Blue One\'s light went out. The nebula went on being beautiful, as if nothing had happened.'],dur:4.8},
  /* ── 3막: 일어섬 ── */
  {fn:()=>{FS.cam=E.want='heroCU';NV2.cap=.6;NV2.bpm=171;NV2.hrSet=176;mdTo(.2);},say:['hero','sad','…못 합니다. 저 때문에— 저 때문에 소령님이—','...I can\'t. Because of me— because of me, the Major—'],dur:3.4},
  {say:['raven','resolve','블루 스리. 그 녀석은 마흔여덟 번을 맞으면서 보고서에 한 번도 "때문에"라고 쓰지 않았다. 고개 들어. 본대는 오지 않는다. 이 관문 앞에 선 건 이제 너다. 지금부터 네가 블루 원이다.','Blue Three. Forty-eight hits, and not once did she write "because of" in a report. Head up. The main fleet is not coming. The one standing at this gate now is you. As of now, you are Blue One.'],dur:8},
  {say:['teo','worry','{N}! 나야, 테오! 나 살아 있어! 그러니까 그 장면 그만 돌려 봐. 난 괜찮아. 넌 앞을 봐!','{N}! It\'s me, Teo! I\'m alive! So stop replaying it. I\'m fine. You look forward!'],dur:4.8},
  {say:['luna','worry','기체는 멀쩡해요, 제가 보장해요. 떨리는 건 기체가 아니라 손이에요. 그리고 손은… 발가락부터래요.','The ship is fine, I guarantee it. It isn\'t the ship that\'s shaking, it\'s your hands. And hands... start with the toes, she said.'],dur:5},
  {say:['sera','focus','소령님이 길을 열어 두고 가셨어요. 보호막 없음, 주포 반파, 코어 노출. …지금이 아니면 닫혀요.','The Major left the way open. No shield, main gun half gone, core exposed. ...If not now, it closes.'],dur:4.6},
  {fn:()=>{NV2.bpm=150;NV2.cap=.4;NV2.hrSet=158;},say:['aria','focus','조종사님 심박 수 171… 158… 내려가고 있습니다. 저는 끝까지 옆에 있겠습니다.','Pilot, heart rate 171... 158... it is coming down. I will stay beside you to the end.'],dur:4.4},
  {fn:()=>{NV2.bpm=118;NV2.cap=.2;NV2.hrSet=126;mdTo(.7);tsTarget=.6;},say:['hero','focus','…발가락. …넷. 들이마시고. …손이, 움직입니다.','...Toes. ...Four. Breathe in. ...My hands. They\'re moving.'],dur:4.4},
  {fn:()=>{try{addWing(2);for(const w of wing.slice(-2))ring(w.m.position.x,w.m.position.y,0,1.2,0x8fe3ff,.5);SFX.good&&SFX.good();}catch(e){}},say:['aria','focus','베가 소령의 기동 기록 마흔여덟 건을 무인기 연계망에 올렸습니다. 지금부터 호위 무인기는 소령님이 날던 방식으로 납니다.','I have loaded Major Vega\'s forty-eight maneuver logs into the drone link. From now on, your escort drones fly the way she flew.'],dur:5},
  {say:['hero','resolve','…소령님이 아직 편대에 있습니다.','...The Major is still in the flight.'],dur:3},
  {fn:()=>{NV.t=0;mdTo(1);flash(.3);try{SFX.tierUp&&SFX.tierUp();}catch(e){}},say:['hero','resolve','블루 원, 교전.','Blue One, engaging.'],dur:2.4}
 ],()=>{NV2.hrSet=0;FS.vT=performance.now();E.want=null;g2Clear();fsHold(false);FS.buff=true;mdTo(1);NV.t=0;DG.armed=true;DG.w=0;DG.s1=false;
  banner(s6T('호출부호 계승 · 블루 원','CALLSIGN INHERITED · BLUE ONE'),s6T('헬리오스 보호막 붕괴 — 화력 +30%','Helios shield down — firepower +30%'),'#8fe3ff');
  try{P.inv=Math.max(P.inv||0,3);}catch(e){}if(boss){boss.ultT=Math.max(boss.ultT||0,14);boss.atk=Math.max(boss.atk||0,3);}});};

/* 베가 이후의 통신: 애도에서 격려로 */
try{const keep=[MO_Q[2],MO_Q[4],MO_Q[5],MO_Q[7]];MO_Q.length=0;
 MO_Q.push(keep[0],['hero','focus','…보입니다. 탄 사이가 보입니다, 소령님.','...I can see them. The gaps between the rounds, Major.'],keep[1],keep[2],keep[3]);}catch(e){}

/* ================= 5. 두 번째 주포 — 이번에는 피한다 ================= */
const DG={armed:false,on:false,done:false,t:0,L:null,ph:0,ln:null,moved:false};
function dgEcho(on){const el=$('vegaEcho');if(on){const tx=s6T('…내쉬어.','...And out.');el.textContent=tx;el.style.opacity=1;}else el.style.opacity=0;}
function dgEnd(){DG.on=false;DG.done=true;dgEcho(false);tuHint(null);if(DG.ln){DG.ln.forEach(m=>scene.remove(m));DG.ln=null;}G2.tag=false;$('gunTag').style.display='none';if(tsTarget<1)tsTarget=1;}
function dgTick(rd){
 if(!DG.on){if(DG.armed&&!DG.done&&boss&&boss.st==='fight'&&!FSQ.on&&state==='play')DG.w=(DG.w||0)+rd;if(DG.armed&&!DG.done&&DG.w>9&&boss&&boss.st==='fight'&&boss.core&&boss.core.hp<boss.core.max*.17&&boss.core.hp>0&&state==='play'&&!FSQ.on&&P.alive){DG.on=true;DG.t=0;DG.ph=0;DG.moved=false;
   boss.cur=null;boss.ct=0;boss.atk=8;boss.ultT=Math.max(boss.ultT||0,12);DG.ln=[g2Line(0xff2020,.8),g2Line(0xffb0a0,.9)];G2.m=G2.m.filter(m=>!DG.ln.includes(m));
   tsTarget=.6;nvStart(7,{bpm:152});NV2.cap=.42;try{SFX.charge&&SFX.charge(2.6,0,.1);SFX.alarm&&SFX.alarm();}catch(e){}
   fsSay('dg1','aria','alert','주포 재충전! 조준 대상— 블루 원!','Main gun recharging! Target— Blue One!',{pri:9,dur:2.2});}return;}
 if(!boss||state!=='play'||!P.alive){dgEnd();return;}DG.t+=rd;const q=fsProw(),t=DG.t;if(boss.cur){boss.cur=null;boss.ct=0;}boss.atk=Math.max(boss.atk,2.5);
 if(DG.ph<2){const a=DG.ph===1&&DG.L?DG.L:V3(P.x,P.y,0);placeLine(DG.ln[0],q,a,.18);placeLine(DG.ln[1],q,a,.05);DG.ln[0].material.opacity=.45+.4*Math.abs(Math.sin(t*10));}
 if(DG.ph===0&&t>1.1&&!DG.s1){DG.s1=true;fsSay('dg2','hero','focus','…발가락부터. 들이마시고—','...Toes first. Breathe in—',{pri:9,dur:2});}
 if(DG.ph===0&&t>2.7){DG.ph=1;DG.L=V3(P.x,P.y,0);tsTarget=.3;dgEcho(true);tuHint(tuK(['←','←'])+' / '+tuK(['→','→']),'◀ TAP TAP ▶','pulse');try{SFX.misLock&&SFX.misLock();}catch(e){}}
 if(DG.ph===1){if(ROLL.t>0)DG.moved=true;
  if(t>3.75){DG.ph=2;const L=DG.L,hit=Math.hypot(P.x-L.x,P.y-L.y)<1.5&&ROLL.t<=0;dgEcho(false);tuHint(null);
   DG.ln.forEach(m=>{m.material.color.setHex(0xff3020);});placeLine(DG.ln[0],q,V3(L.x,L.y,6),1.6);placeLine(DG.ln[1],q,V3(L.x,L.y,6),.55);DG.ln[1].material.color.setHex(0xffffff);
   flash(.45);shake(1.4);try{SFX.bigLaser&&SFX.bigLaser();SFX.boom&&SFX.boom(0);}catch(e){}DG.hit=hit;
   if(hit){try{P.inv=0;hurt(26);}catch(e){}fsSay('dg3','hero','worry','큭— …다음엔, 피합니다.','Gh— ...Next time, I dodge.',{pri:9,dur:3});}
   else{tsTarget=.22;NV.t=0;try{pop(P.x,P.y+1.6,0,tr('회피!'),'#9fe8ff',true);}catch(e){}
    fsSay('dg3','hero','resolve','…피했습니다. 피했습니다, 소령님.','...I dodged it. I dodged it, Major.',{pri:9,dur:3.2});
    setTimeout(()=>{try{if(boss)fsSay('dg4','raven','base','봤다. 그 녀석도 봤을 거다.','I saw. She would have seen it too.',{pri:9,dur:3.2});}catch(e){}},3300);
    try{boss.atk=6;boss.core.hp-=boss.core.max*.04;banner(s6T('주포 과열','MAIN GUN OVERHEAT'),s6T('코어 완전 노출 — 지금이다','Core fully exposed — now'),'#8fe3ff');}catch(e){}}}}
 if(DG.ph===2&&t>4.6)dgEnd();}

{const _sg=sgCard;sgCard=function(){if(DG.on)return;return _sg.apply(this,arguments);};}
/* ================= 6. 에필로그 ================= */
{const _ep=fsEpilogue;fsEpilogue=function(){const a=_ep.apply(this,arguments);try{
  let i=a.findIndex(x=>x&&JSON.stringify(x).includes('그건 네 거야'));
  if(i>=0)a.splice(i+1,0,fR('hero','sad','…발가락부터 움직이라고 하셨어. 그럼 손이 따라온다고.','...She told me to move my toes first. That the hands would follow.'),
   fS('teo','worry','…그게 뭐야.','...What is that.'),fR('hero','smile','살아남는 법.','How to stay alive.'));
  i=a.findIndex(x=>x&&JSON.stringify(x).includes('무겁게 들고 다녀라'));
  if(i>=0)a.splice(i+1,0,fR('hero','resolve','…블루 원, 접수했습니다. 정찰 기록, 전부 가지고 돌아왔습니다.','...Blue One, acknowledged. The recon log came home. All of it.'),
   fN('본대는 그날 밤에도 응답하지 않았다. 관문은 두 개가 열렸고, 하나를 닫으러 들어간 함대는 돌아오지 않았다. 남은 관문 앞에는 순양함 한 척과 조종사 한 명이 있었다.','The main fleet did not answer that night either. Two gates had opened, and the fleet that went in to close one had not come back. At the other stood one cruiser and one pilot.'));}catch(e){}return a;};}

/* ================= 매 프레임 ================= */
let S6_T=performance.now();
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);const now=performance.now(),rd=Math.min(.05,(now-S6_T)/1000);S6_T=now;
 try{fbTick(rd);g2Tag();}catch(e){}
 try{dgTick(rd);}catch(e){console.warn('dg',e);dgEnd();}};}
{const _cw=clearWorld;clearWorld=function(){g2Clear();DG.armed=DG.on=DG.done=false;DG.s1=false;DG.w=0;if(DG.ln){DG.ln.forEach(m=>scene.remove(m));DG.ln=null;}dgEcho(false);FB.t=0;try{$('fbk').style.opacity=0;}catch(e){}return _cw.apply(this,arguments);};}
/* 러시아어·폴란드어처럼 주어의 성별에 따라 동사·형용사 형태가 바뀌는 언어용: 여성 조종사일 때만 쓰는 대사 교정.
   i18s150.js의 one()이 이 표를 먼저 확인함(키 = 원문 영어, 완전히 같아야 함). */
window.I18N_FEM={
 ru:{
  "...I dodged it. I dodged it, Major.":"...Получилось. Я ушла от выстрела, майор."
 },
 pl:{
  "Major— why— why for someone like me—":"Majorze... dlaczego... dlaczego dla kogoś takiej jak ja...",
  "...I dodged it. I dodged it, Major.":"...Udało się. Zrobiłam unik, majorze.",
  "...Blue One, acknowledged. The recon log came home. All of it.":"...Niebieski Jeden, przyjęłam. Zapis ze zwiadu wrócił do domu. Cały."
 }
};
window.__armada.story156={HERO,heroPick,heroApply,DG,G2,fbShow};
