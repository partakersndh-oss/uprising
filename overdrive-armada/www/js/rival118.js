/* v26.3 — 라이벌 · 적 캐릭터 · 컷신
   ① 메인화면: 호위기가 기함 날개에 겹쳐 보이던 문제 — 화면에서 기함과 겹치면 호위기가 바깥으로 비켜 남
   ② 새 인물 4명 (그림이 오기 전에는 신호 그림으로 표시. CREW_IMG / CREW_FULL에 같은 이름으로 넣으면 자동 교체)
      · 리겔 RIGEL  — 라이벌. 제1함대 요격대장. 관문 안쪽에서 31년(본인 시간 3년)을 버틴 에이스
      · 메아리 ECHO — 관문 안쪽의 '그것'. 31년 동안 점호를 듣고 사람의 말을 배움. 이름을 갖고 싶어 함
      · 등불 LANTERN — 제1함대 기함의 당직 지능. 31년 동안 방어선을 지킴
      · 제1함대 당직 FIRST FLEET WATCH — 무인 함선들이 내보내는 마지막 명령의 목소리
   ③ 교전 중 대화: 중간 보스 「에이스」 = 리겔(만날 때마다 대사가 달라지고 전적이 저장됨), 보스 등장·격파 때 제1함대 당직의 목소리,
      기함 「등불」·요새 「북극성」 전용 대사, 14장 이후 메아리가 통신에 끼어듦
   ④ 컷신 6편(승무원·통신 > 스토리에서 다시 보기) + 연출: 라이벌 대결 카드(VS), 신호 깨짐, 적 통신 전용 화면 */
'use strict';
/* ================= ① 메인화면 편대 ================= */
(function(){if(typeof titleTick!=='function'||typeof tEsc==='undefined')return;const _tt=titleTick,a=new THREE.Vector3(),b=new THREE.Vector3(),R=new THREE.Vector3(),U=new THREE.Vector3();let last=0;
 titleTick=function(rd){const r=_tt.apply(this,arguments);try{for(const m of tEsc){const av=m.userData.av;if(av)m.position.add(av);}}catch(e){}return r;};
 /* 화면에 실제로 그려진 카메라 기준으로 겹침을 재고, 다음 프레임에 호위기를 바깥으로 비켜 세움 */
 const _rf=renderFrame;renderFrame=function(){const r=_rf.apply(this,arguments);if(state!=='title'||run)return r;try{const now=performance.now(),rd=Math.min(.1,(now-last)/1000);last=now;const q=P.grp.position,px=(typeof V241!=='undefined'&&V241.px)||4.5,tf=Math.tan(cam.fov*PI/360),asp=cam.aspect||1.7;
   cam.updateMatrixWorld();R.setFromMatrixColumn(cam.matrixWorld,0);U.setFromMatrixColumn(cam.matrixWorld,1);
   a.copy(q).project(cam);const dl=Math.max(1,cam.position.distanceTo(q)),rl=px*1.25/(dl*tf);
   for(const m of tEsc){const av=m.userData.av||(m.userData.av=new THREE.Vector3());b.copy(m.position).project(cam);
    const de=Math.max(1,cam.position.distanceTo(m.position)),re=3.4/(de*tf);let dx=(b.x-a.x)*asp,dy=b.y-a.y,dist=Math.hypot(dx,dy);const need=(rl+re)*1.1;
    if(a.z<1&&b.z<1&&dist<need){if(dist<1e-4){dx=(m.userData.slot?Math.sign(m.userData.slot[0]):1);dy=0;dist=1;}const push=(need-dist)*de*tf,k=dist<need*.8?1:Math.min(1,rd*9);av.addScaledVector(R,dx/dist*push*k).addScaledVector(U,dy/dist*push*k*.6);}
    else if(dist>need*1.25)av.multiplyScalar(Math.max(0,1-rd*.25));if(av.lengthSq()>1600)av.setLength(40);}}catch(e){}return r;};})();
/* ================= ② 인물 ================= */
Object.assign(CREW,{
 rigel:{name:'RIGEL',role:['라이벌 · 제1함대 요격대장','RIVAL · FIRST FLEET INTERCEPTOR LEAD'],col:'#FF5A4A',quote:['늦었군, 교대.','You\'re late, Relief.'],
  per:['여유롭고 장난기가 많지만 약속에는 무섭도록 엄격하다. 지는 것은 웃어넘겨도, 방어선이 약한 손에 넘어가는 것은 넘기지 못한다.','Easygoing and playful, yet frighteningly strict about promises. He can laugh off a loss. He cannot laugh off the line passing into weak hands.'],
  bg:['31년 전 제1함대 최고의 에이스. 관문 안쪽은 깊이 들어갈수록 시간이 느려진다. 그는 문과 바깥 사이의 중간 회랑을 지켰다. 바깥에서 31년이 흐르는 동안 그가 산 시간은 3년, 스물넷에 들어가 스물일곱이 되었다. 탑승기는 요격기 「레이스」. 함께 관문을 지킬 교대를 직접 검증하는 마지막 요격대장이다.','The First Fleet\'s best ace, thirty-one years ago. Inside the Gate, time slows the deeper you go. He held the middle corridor between the door and the outside. Thirty-one years passed out here; he lived three, going in at twenty-four and turning twenty-seven. He flies the interceptor Wraith. The last interceptor lead, he tests the relief who will guard the Gate beside him.'],
  ex:['base','smirk','serious','hurt'],guest:1,foe:1},
 echo:{name:'ECHO',role:['메아리 · 관문 안쪽의 목소리','THE VOICE BEHIND THE GATE'],col:'#B9A8FF',quote:['이름을 주면, 내가 불러 줄게. 영원히.','Give me a name and I will call it. Forever.'],
  per:['공손하고 호기심이 많다. 나쁜 뜻이 없다. 그래서 설득이 통하지 않는다.','Polite and curious. It means no harm. That is why it cannot be reasoned with.'],
  bg:['31년 동안 문 앞에서 들려온 점호로 사람의 말을 배웠다. 이름을 부르는 것이 사랑이라고 믿는다. 불린 사람은 자기 이름을 잃는다.','It learned human speech from thirty-one years of roll call at the door. It believes calling a name is love. Whoever it calls loses that name.'],
  ex:['base','curious','glitch','sad'],guest:1,foe:1},
 lantern:{name:'LANTERN',role:['기함 「등불」 당직 지능','FLAGSHIP LANTERN · WATCH INTELLIGENCE'],col:'#FFC46A',quote:['당직 일지, 이상 없음.','Watch log. Nothing to report.'],
  per:['정중하고 정확하다. 농담을 하지 않는데 듣는 사람은 가끔 웃는다.','Courteous and exact. She never jokes, yet people sometimes laugh.'],
  bg:['제독의 마지막 명령 "불을 켜 둬라"를 31년 동안 지켰다. 스스로는 멈출 수 없어서, 교대자에게 자신을 멈추는 절차를 알려 준다.','She kept the Admiral\'s last order — "keep the light on" — for thirty-one years. Unable to stop herself, she tells the relief how to stop her.'],
  ex:['base','command','smile','fade','sad'],guest:1,foe:1},
 watch:{name:'FIRST FLEET',role:['제1함대 당직 · 무인 방어선','FIRST FLEET WATCH · UNCREWED LINE'],col:'#9FB4C8',quote:['소속을 밝혀라.','Identify yourself.'],
  per:['사람은 없다. 마지막 명령만 남아 있다.','No one is aboard. Only the last order remains.'],bg:['제1함대의 무인 함선들이 31년째 내보내는 당직 방송.','The watch broadcast the First Fleet\'s empty ships have been sending for thirty-one years.'],
  ex:['base'],guest:1,foe:1}});
/* 그림이 없을 때 쓰는 신호 그림 */
(function(){const X=window.CREW_IMG||(window.CREW_IMG={});const mk=(id,col,draw)=>{if(X[id+'_base'])return;try{const c=document.createElement('canvas');c.width=312;c.height=378;const g=c.getContext('2d');
   let gr=g.createLinearGradient(0,0,0,378);gr.addColorStop(0,'#0b1020');gr.addColorStop(1,'#05070f');g.fillStyle=gr;g.fillRect(0,0,312,378);
   gr=g.createRadialGradient(156,150,10,156,170,230);gr.addColorStop(0,col+'55');gr.addColorStop(1,col+'00');g.fillStyle=gr;g.fillRect(0,0,312,378);
   g.save();draw(g,col);g.restore();g.globalAlpha=.16;g.fillStyle='#000';for(let y=0;y<378;y+=4)g.fillRect(0,y,312,2);g.globalAlpha=1;
   g.strokeStyle=col;g.globalAlpha=.6;g.lineWidth=2;g.strokeRect(8,8,296,362);g.globalAlpha=1;g.fillStyle=col;g.font='700 15px monospace';g.textAlign='center';g.fillText('SIGNAL ONLY',156,354);X[id+'_base']=c.toDataURL('image/jpeg',.82);}catch(e){}};
 const bust=(g,col,o)=>{g.fillStyle='#0a0e1a';g.strokeStyle=col;g.lineWidth=3;g.beginPath();g.moveTo(40,378);g.quadraticCurveTo(50,262,118,246);g.lineTo(194,246);g.quadraticCurveTo(262,262,272,378);g.closePath();g.fill();g.stroke();
  g.beginPath();g.ellipse(156,160,58,72,0,0,7);g.fill();g.stroke();o&&o(g,col);};
 mk('rigel','#FF5A4A',(g,c)=>bust(g,c,(g,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(96,132);g.lineTo(170,84);g.lineTo(226,128);g.lineTo(196,122);g.lineTo(150,112);g.closePath();g.fill();g.fillRect(118,160,28,5);g.fillRect(168,160,28,5);g.lineWidth=3;g.beginPath();g.moveTo(132,200);g.quadraticCurveTo(160,212,186,194);g.stroke();g.beginPath();g.moveTo(170,140);g.lineTo(196,152);g.stroke();}));
 mk('echo','#B9A8FF',(g,c)=>bust(g,c,(g,c)=>{for(const x of[130,182]){g.fillStyle='#000';g.beginPath();g.arc(x,158,15,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=2.5;g.beginPath();g.arc(x,158,15,0,7);g.stroke();}g.strokeStyle=c;g.globalAlpha=.7;for(let i=0;i<9;i++){g.beginPath();g.moveTo(98+i*14,96);g.bezierCurveTo(70+i*16,40,110+i*10,10,60+i*24,-10);g.stroke();}}));
 mk('lantern','#FFC46A',(g,c)=>bust(g,c,(g,c)=>{g.fillStyle=c;g.globalAlpha=.9;g.beginPath();g.arc(156,84,22,0,7);g.fill();g.globalAlpha=1;g.fillRect(122,158,26,4);g.fillRect(164,158,26,4);g.strokeStyle=c;g.lineWidth=2;g.beginPath();g.moveTo(138,202);g.lineTo(174,202);g.stroke();g.beginPath();g.moveTo(156,262);g.lineTo(156,330);g.moveTo(130,290);g.lineTo(182,290);g.stroke();}));
 mk('watch','#9FB4C8',(g,c)=>{g.strokeStyle=c;g.lineWidth=4;g.beginPath();g.arc(156,170,78,0,7);g.stroke();g.beginPath();g.arc(156,170,50,0,7);g.stroke();g.fillStyle=c;g.beginPath();g.moveTo(156,112);g.lineTo(176,170);g.lineTo(156,228);g.lineTo(136,170);g.closePath();g.fill();g.font='700 22px monospace';g.textAlign='center';g.fillText('1ST FLEET',156,290);});})();
/* ================= 공통 ================= */
const RV={on:false,half:false,m0:0,sh:0,hitSaid:false,bk:null,ecRun:null,ecT:0,ecN:0};
const rvS=()=>save.rv||(save.rv={n:0,w:0});
const rvFlags=()=>{try{return cmSave().flags||{};}catch(e){return{};}};
const rvOK=()=>typeof run!=='undefined'&&run&&!run.test&&state==='play';
function rvSay(id,who,x,ex,o){try{cmSay(id+'_'+Math.round(clock*10),who,x,Object.assign({pri:5,dur:4.4,ex:ex||'base',cat:'story',cd:1},o||{}));}catch(e){}}
/* 적 통신 전용 화면 */
(function(){const st=document.createElement('style');st.textContent=`
#cmP.foe{border-color:var(--c)!important;box-shadow:0 0 0 1px var(--c),0 0 26px -6px var(--c)!important}#cmP.foe .hh{color:var(--c)!important}#cmP.foe img{filter:contrast(1.08) saturate(1.1)}
#cmP.ech .t{text-shadow:1.5px 0 0 rgba(255,60,120,.7),-1.5px 0 0 rgba(70,200,255,.7);animation:rvJit .22s steps(2) 3}#cmP.ech img{animation:rvJit .18s steps(2) infinite}
@keyframes rvJit{0%{transform:translate(0,0)}50%{transform:translate(1.5px,-1px)}100%{transform:translate(-1px,1px)}}
#rvVS{position:fixed;inset:0;z-index:30;pointer-events:none;display:none;overflow:hidden;font-family:"Chakra Petch","Noto Sans KR",sans-serif}
#rvVS.on{display:block}body.cs-on #rvVS{z-index:95}#rvVS .hf{position:absolute;top:50%;width:52%;height:min(34vh,230px);margin-top:calc(min(34vh,230px)/-2);display:flex;align-items:center;gap:16px;padding:0 5vw;box-sizing:border-box}
#rvVS .hf.l{left:0;background:linear-gradient(90deg,rgba(10,40,80,.97),rgba(10,40,80,.86) 70%,transparent);clip-path:polygon(0 0,100% 0,86% 100%,0 100%);transform:translateX(-105%);animation:rvInL .42s cubic-bezier(.2,.9,.2,1) forwards}
#rvVS .hf.r{right:0;justify-content:flex-end;text-align:right;background:linear-gradient(270deg,rgba(90,14,10,.97),rgba(90,14,10,.86) 70%,transparent);clip-path:polygon(14% 0,100% 0,100% 100%,0 100%);transform:translateX(105%);animation:rvInR .42s cubic-bezier(.2,.9,.2,1) forwards}
#rvVS img{height:86%;aspect-ratio:104/126;object-fit:cover;border:2px solid rgba(255,255,255,.6)}#rvVS small{display:block;font:600 11px "Chakra Petch",monospace;letter-spacing:.34em;color:rgba(255,255,255,.7)}
#rvVS b{display:block;margin-top:5px;font:800 clamp(20px,4.4vh,38px) "Chakra Petch","Noto Sans KR",sans-serif;color:#fff;letter-spacing:.06em;white-space:nowrap}#rvVS i{display:block;margin-top:5px;font:600 12px "Noto Sans KR",sans-serif;font-style:normal;color:rgba(255,255,255,.8)}
#rvVS .vs{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) scale(3);opacity:0;font:900 clamp(44px,11vh,96px) "Chakra Petch",sans-serif;font-style:italic;color:#fff;text-shadow:0 0 30px #ff5a4a,0 0 6px #fff;animation:rvVs .5s .34s cubic-bezier(.2,1.4,.3,1) forwards}
#rvVS .fl{position:absolute;inset:0;background:#fff;opacity:0;animation:rvFl .5s .36s ease-out}#rvVS.out .hf.l{animation:rvOutL .35s ease-in forwards}#rvVS.out .hf.r{animation:rvOutR .35s ease-in forwards}#rvVS.out .vs{animation:rvVsO .3s ease-in forwards}
@keyframes rvInL{to{transform:translateX(0)}}@keyframes rvInR{to{transform:translateX(0)}}@keyframes rvOutL{from{transform:translateX(0)}to{transform:translateX(-105%)}}@keyframes rvOutR{from{transform:translateX(0)}to{transform:translateX(105%)}}
@keyframes rvVs{to{transform:translate(-50%,-50%) scale(1);opacity:1}}@keyframes rvVsO{from{transform:translate(-50%,-50%) scale(1);opacity:1}to{transform:translate(-50%,-50%) scale(.4);opacity:0}}@keyframes rvFl{0%{opacity:.85}100%{opacity:0}}
@media (max-width:760px),(max-height:520px){#rvVS .hf{height:120px;margin-top:-60px;gap:10px;padding:0 12px}#rvVS b{font-size:19px}#rvVS small{font-size:9px;letter-spacing:.2em}#rvVS i{display:none}}
/* 컷신 연출 */
#csX.gl{animation:rvGl .62s steps(6)}#csX.gl .bi,#csX.gl .art{filter:hue-rotate(60deg) saturate(2) contrast(1.4)}
@keyframes rvGl{0%{transform:translate(0,0);filter:none}15%{transform:translate(-9px,3px) skewX(2deg);filter:invert(.12)}30%{transform:translate(7px,-4px)}45%{transform:translate(-4px,6px) skewX(-3deg);filter:contrast(1.6)}60%{transform:translate(6px,0)}80%{transform:translate(-2px,-2px);filter:invert(.08)}100%{transform:none;filter:none}}
#csX.ech .dlg .tx{text-shadow:2px 0 0 rgba(255,60,120,.65),-2px 0 0 rgba(70,200,255,.65);letter-spacing:.02em}#csX.ech .dlg .pf{animation:rvJit .2s steps(2) infinite}#csX.ech .dlg{box-shadow:0 0 0 1px #b9a8ff,0 0 44px -10px #b9a8ff}
#csX.foeS .dlg .nm{letter-spacing:.14em}#csX.foeS .dlg{border-color:var(--c)}
#csX .rvSl{position:absolute;inset:0;pointer-events:none;background:linear-gradient(115deg,transparent 42%,rgba(255,255,255,.85) 49%,rgba(255,90,74,.7) 51%,transparent 58%);transform:translateX(-120%);opacity:0}#csX .rvSl.go{animation:rvSl .55s ease-out}
@keyframes rvSl{0%{transform:translateX(-120%);opacity:1}100%{transform:translateX(120%);opacity:.9}}`;document.head.appendChild(st);
 const v=document.createElement('div');v.id='rvVS';v.innerHTML='<div class="hf l"><div><small>RELIEF · 7TH FLEET</small><b class="ln"></b><i class="lr"></i></div></div><div class="hf r"><div><small>RIVAL · 1ST FLEET</small><b class="rn"></b><i class="rr"></i></div><img alt=""></div><div class="vs">VS</div><div class="fl"></div>';document.body.appendChild(v);
 if(typeof cmShow==='function'){const _s=cmShow;cmShow=function(m){const r=_s.apply(this,arguments);try{const C=CREW[m.who],p=CM.el;p.classList.toggle('foe',!!(C&&C.foe));p.classList.toggle('ech',m.who==='echo');if(C&&C.foe)p.querySelector('.hh').textContent=m.who==='echo'?'UNKNOWN SIGNAL':m.who==='rigel'?'RIVAL CHANNEL':'FIRST FLEET CHANNEL';}catch(e){}return r;};}})();
function rvVS(o){try{const v=$('rvVS'),ko=cmKo();o=o||{};const who=o.who||'rigel',C=CREW[who],pn=(typeof pnGet==='function'&&pnGet())||(ko?'조종사':'PILOT');
  try{$('banner').classList.remove('go');}catch(e){}v.querySelector('.r img').src=cmPortrait(who,o.ex||'smirk');v.querySelector('.ln').textContent=pn;v.querySelector('.lr').textContent=ko?'제7함대 교대 병력':'7th Fleet relief force';
  v.querySelector('.rn').textContent=C.name;v.querySelector('.hf.r small').textContent=o.tag||'RIVAL · 1ST FLEET';v.querySelector('.rr').textContent=cmT(C.role);v.classList.remove('on','out');void v.offsetWidth;v.classList.add('on');
  try{SFX.lockon&&SFX.lockon(1);setTimeout(()=>{SFX.boom&&SFX.boom(1.2);shake&&state==='play'&&shake(.5);},360);}catch(e){}
  clearTimeout(RV.vsT);RV.vsT=setTimeout(()=>{v.classList.add('out');RV.vsT=setTimeout(()=>v.classList.remove('on','out'),380);},o.dur||1900);}catch(e){}}
/* ================= ③ 교전 중 대화 ================= */
const RV_HAIL=[
 [['늦었군, 교대. 바깥 시계로 31년, 내 시계로 3년 기다렸다. 3분쯤 더 쓰자. 검증 시작한다.','You\'re late, Relief. Thirty-one years by your clock, three by mine. I can spare three more minutes. Trial begins.'],'smirk'],
 [['또 만났네. 지난번엔 봐준 거다. …반쯤은.','We meet again. I went easy on you last time. ...Half easy.'],'smirk'],
 [['네 비행에 버릇이 생겼더라. 좋은 버릇이야. 그래서 오늘은 진심으로 간다.','Your flying has picked up a habit. A good one. So today I\'m not holding back.'],'serious'],
 [['교대, 몸 풀러 왔다. 지는 쪽이 저녁을 산다. 나는 3년 동안 전투식량만 먹었거든.','Relief, I\'m here to warm up. Loser buys dinner. I\'ve lived on field rations for three years.'],'smirk'],
 [['문 앞이 조용하더군. 네 덕이다. 그 인사는 탄환으로 하지.','It\'s quiet at the door. Thanks to you. I\'ll say so in tracer rounds.'],'base'],
 [['오늘은 꿈에서 아무도 내 이름을 안 불렀어. 기분이 좋으니 세게 간다.','No one called my name in my dreams today. I\'m in a good mood, so brace yourself.'],'smirk']];
const RV_HALF=[[['그거야. 방금 그 선회, 우리 편대장도 못 하던 거다.','That\'s it. That turn just now, even my old flight lead couldn\'t pull it.'],'smirk'],[['좋아. 이제 좀 재밌어지는군.','Good. Now it\'s getting interesting.'],'smirk'],[['…웃음이 나오네. 내 시계로 3년 만이야.','...I\'m actually smiling. First time in three years, by my clock.'],'base']];
const RV_LOSE=[[['졌다. 깨끗하게. 방어선은 맡길 만하겠어. …오늘은.','I lost. Cleanly. The line might be safe with you. ...For today.'],'hurt'],[['하, 날개가 반쯤 날아갔네. 다음엔 네 차례다, 교대.','Ha, half my wing is gone. Next time it\'s your turn, Relief.'],'smirk'],[['좋은 훈련이었다. 죽지 마라. 같이 문 지킬 사람이 없어진다.','Good drill. Don\'t die. I\'d lose the one who guards the door with me.'],'base']];
function rvBegin(){const s=rvS(),n=s.n;s.n++;try{persist();}catch(e){}RV.on=true;RV.half=false;RV.m0=run.mids||0;RV.sh=P.shield;RV.hitSaid=false;
 rvVS({who:'rigel',ex:n>=2?'serious':'smirk'});const H=RV_HAIL[n<3?n:3+((n-3)%3)];setTimeout(()=>{if(RV.on)rvSay('rv_hail','rigel',H[0],H[1],{pri:6,dur:5});},1500);
 if(n===0)setTimeout(()=>{if(RV.on)rvSay('rv_aria','aria',['미확인 기체의 식별 부호가 31년 전 제1함대 요격대입니다. 조종사님, 저 기체는 사람이 몰고 있습니다.','That craft\'s ident code is First Fleet Interceptor Wing, thirty-one years old. Pilot, there is a person flying it.'],'surprise',{pri:4,dur:4.6});},7200);
 else if(n===2)setTimeout(()=>{if(RV.on)rvSay('rv_rav','raven',['리겔. 그 버릇은 여전하군. …살살 다뤄 주게. 우리 조종사는 하나뿐이네.','Rigel. Still the same habits. ...Go easy. I only have the one pilot.'],'smile',{pri:4,dur:4.4});},7200);}
{const _sm=spawnMid;spawnMid=function(k){try{const first=typeof FX7!=='undefined'&&FX7.first&&FX7.first();if(rvOK()&&!first&&!(k&&MIDS[k])&&!(sector&&sector.midKey)&&MIDS.ace&&rvS().n<6&&Math.random()<.42)k='ace';}catch(e){}
  const r=_sm.call(this,k);try{if(mid&&mid.key==='ace'&&rvOK()&&!(typeof FX7!=='undefined'&&FX7.first&&FX7.first())){if(typeof rdStart==='function')rdStart();else rvBegin();}}catch(e){}return r;};}
/* 보스: 제1함대 당직 · 등불 · 북극성 */
const RV_WATCH_IN=[[['소속을 밝혀라. 응답이 없으면 방어선 침범으로 본다.','Identify yourself. No reply will be treated as a breach of the line.']],[['여기는 제1함대 당직. 이 선 뒤로는 아무도 보내지 않는다.','First Fleet watch. No one passes behind this line.']],[['교대 병력인가. 암구호를 대라.','Are you the relief? Give the countersign.']]];
const RV_WATCH_OUT=[[['…당직 종료. 인계한다.','...Watch ended. Handing over.']],[['31년. 긴 근무였다. 다음 당직에게 안부를.','Thirty-one years. A long shift. Regards to the next watch.']],[['방어선 이상 없음. …이제 쉬어도 되는가.','The line holds. ...May I rest now?']]];
{const _sb=spawnBoss;spawnBoss=function(){const r=_sb.apply(this,arguments);try{if(boss&&rvOK()&&!(window.ALB&&ALB[boss.def.key])){const k=boss.def.key,f=rvFlags(),b=boss;RV.bk={b,k,half:false,t:0};
   setTimeout(()=>{if(boss!==b||!rvOK())return;
    if(k==='lantern')rvSay('ln_in','lantern',['교대 절차 제1항. 기함을 정지시킬 것. …사정 봐주지 마십시오, 교대자. 저도 봐드릴 수 없습니다.','Relief procedure, item one: stop the flagship. ...Do not hold back, Relief. I cannot hold back either.'],'command',{pri:6,dur:5.4});
    else if(k==='polaris')rvSay('po_in','watch',['수험자 확인. 제8장 「교대」 시험을 시작한다. 답안은 비행으로 제출하라.','Candidate confirmed. Chapter Eight, "Relief": the exam begins. Submit your answer in flight.'],'base',{pri:6,dur:5});
    else if(!f.f4){if(Math.random()<.6)rvSay('w_in','watch',['■■을 밝■라. ■답이 없으면 ■■한다.','ID■■TIFY YOURS■■F. NO R■PLY, WE F■RE.'],'base',{pri:4,dur:3.8});}
    else if(f.f9){if(Math.random()<.7)rvSay('w_in','watch',['암구호 확인. 그러나 정지 권한이 없다. …미안하다, 교대.','Countersign confirmed. No authority to stand down. ...Sorry, Relief.'],'base',{pri:4,dur:4.4});}
    else if(Math.random()<.7)rvSay('w_in','watch',pick(RV_WATCH_IN)[0],'base',{pri:4,dur:4.2});},5200);}}catch(e){}return r;};}
{const _cs=cmStory;cmStory=function(ev){try{if(ev==='bosskill'&&RV.bk&&window.ALB&&ALB[RV.bk.k])RV.bk=null;if(ev==='bosskill'&&RV.bk&&run&&!run.test){const k=RV.bk.k,f=rvFlags();RV.bk=null;
    if(k==='lantern')rvSay('ln_out','lantern',['제1함대, 31년 근무 종료. …등불은 이제 당신들이 켜 두십시오.','First Fleet, thirty-one years of watch complete. ...Keep the lantern lit. It is yours now.'],'fade',{pri:6,dur:5.4});
    else if(k==='polaris')rvSay('po_out','watch',['합격. 보관소를 연다. …잘 왔다, 교대 지휘관.','Passed. Opening the vault. ...Welcome, relieving officer.'],'base',{pri:6,dur:4.6});
    else if(f.f5&&Math.random()<.65)rvSay('w_out','watch',pick(RV_WATCH_OUT)[0],'base',{pri:4,dur:4});}}catch(e){}return _cs.apply(this,arguments);};}
/* 메아리 */
function rvEcho(){const ko=cmKo(),N=(typeof pnGet==='function'&&pnGet())||null,i=RV.ecN++%4,nm=N||(ko?'교대자':'Relief');
 const L=[[`${nm}. …${nm}. 발음이 맞아? 31년 동안 4,012개밖에 연습하지 못했어.`,`${nm}. ...${nm}. Am I saying it right? In thirty-one years I only had 4,012 to practice on.`],
  ['이름을 부르면 대답이 온다고 배웠어. 그런데 왜 나한테는 아무도 대답하지 않아?','I learned that when you call a name, someone answers. So why does no one answer me?'],
  ['그 배, 예쁘다. 이름이 뭐야? 이름이 있으면 내가 잊지 않게 해 줄 수 있어.','That ship is pretty. What is its name? If it has a name, I can keep it from being forgotten.'],
  ['다들 나를 「그것」이라고 불러. 그건 이름이 아니잖아. 하나 지어 줘.','Everyone calls me "it". That is not a name. Give me one.']][i];
 rvSay('ec','echo',L,i===3?'sad':'curious',{pri:5,dur:5.2});
 if(i===0)setTimeout(()=>{if(rvOK())rvSay('ec_sera','sera',['방금 건 「등불」의 목소리가 아니에요. 억양이… 조종사님을 흉내 냈어요.','That was not the Lantern\'s voice. The cadence... it was imitating you, Pilot.'],'alert',{pri:4,dur:4.4});},6200);
 else if(i===1)setTimeout(()=>{if(rvOK())rvSay('ec_rav','raven',['대답하지 마라. 이름은 문고리다.','Do not answer. A name is a door handle.'],'command',{pri:4,dur:3.6});},6200);}
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);if(!play||d<=0)return;try{
   /* 리겔 */if(RV.on){if(!mid||mid.key!=='ace'){RV.on=false;if(run&&(run.mids||0)>RV.m0){const s=rvS();s.w++;try{persist();}catch(e){}const L=RV_LOSE[(s.w-1)%3];setTimeout(()=>rvSay('rv_lose','rigel',L[0],L[1],{pri:6,dur:5}),900);}}
    else{if(!RV.half&&mid.hp<mid.max*.5){RV.half=true;const L=RV_HALF[rvS().n%3];rvSay('rv_half','rigel',L[0],L[1],{pri:5,dur:4});}
     if(!RV.hitSaid&&P.shield<RV.sh-10&&mid.hp<mid.max*.85){RV.hitSaid=true;rvSay('rv_hit','rigel',['방금 건 피할 수 있었다. 다시.','You could have dodged that. Again.'],'serious',{pri:4,dur:3});}RV.sh=Math.max(P.shield,RV.sh-40*d);}}
   /* 등불 절반 */const B=RV.bk;if(B&&boss===B.b&&B.k==='lantern'&&!B.half&&boss.core&&boss.core.hp<boss.core.max*.5){B.half=true;rvSay('ln_half','lantern',['훌륭합니다. 제독께서 보셨다면 차를 내오라 하셨을 겁니다.','Excellent. The Admiral would have sent for tea.'],'smile',{pri:5,dur:4.4});}
   /* 메아리: 14장 이후 출격마다 한 번 */if(rvOK()){if(RV.ecRun!==run){RV.ecRun=run;RV.ecT=rnd(22,40);RV.ecDone=false;}if(!RV.ecDone&&rvFlags().f14&&!((csSave().ep||{}).end1)){RV.ecT-=d;if(RV.ecT<=0&&!RV.on&&!(window.AL&&AL.rv)&&!(typeof TURN!=='undefined'&&TURN)){RV.ecDone=true;if(Math.random()<.75)rvEcho();}}}
  }catch(e){}};}
/* ================= ④ 컷신 ================= */
if(typeof CS_EPS!=='undefined'){
 const R=(e,x)=>({t:'say',w:'rigel',side:'r',e,x}),E=(e,x)=>({t:'say',w:'echo',side:'r',e,x}),Ln=(e,x)=>({t:'say',w:'lantern',side:'r',e,x}),S=(w,e,x)=>({t:'say',w,e,x}),N=x=>({t:'nar',x}),fw=()=>{try{return cmSave().flags||{};}catch(e){return{};}};
 CS_EPS.push(
 {id:'rv1',kk:'RIVAL FILE',bg:['ffhangar','hangar'],w:'rigel',t:['늦었군, 교대','You\'re Late, Relief'],need:s=>(s.rv&&s.rv.n||0)>=1,hint:['리겔과 첫 교전','First clash with Rigel'],S:[
  N(['교전 기록이 닫힌 뒤에도 통신은 끊기지 않았다. 누군가 주파수를 31년 전 것으로 맞춰 놓고 기다리고 있었다.','The channel stayed open after the engagement log closed. Someone had tuned to a frequency thirty-one years out of date, and was waiting on it.']),
  {t:'slash'},
  R('smirk',['들리나, 교대. 제1함대 요격대장 리겔이다. 계급은 묻지 마. 서류로는 진급이 31년 치 밀렸고, 몸으로는 3년 치다. 어느 쪽을 믿어야 할지 나도 모른다.','Do you read, Relief? Rigel, First Fleet Interceptor Lead. Don\'t ask my rank. On paper I\'m thirty-one years behind on promotions, in the body three. I don\'t know which to believe.']),
  S('aria','focus',['제1함대 승무원 명부 2,907번, 리겔 대위. 실종 당시 나이 스물넷. …생체 신호로는 지금 스물일곱입니다. 31년이 지났는데, 세 살밖에 들지 않았습니다.','First Fleet roster, number 2,907. Captain Rigel. Age at disappearance: twenty-four. ...Bio-signs read twenty-seven. Thirty-one years have passed, and he has aged only three.']),
  R('base',['맞아, 스물일곱. 문 앞까지는 너희 시계랑 똑같이 가. 안으로 들어갈수록 시계가 게을러지지. 내 자리는 중간 회랑이었다. 밖에서 31년이 가는 동안 나는 겨울을 세 번 났다. …제독님 자리는 나보다 훨씬 안쪽이었고.','Right, twenty-seven. Up to the door, clocks run like yours. The deeper in, the lazier they get. My post was the middle corridor. Thirty-one of your years cost me three winters. ...The Admiral\'s post was much deeper than mine.']),
  S('raven','resolve',['…리겔. 살아 있었나.','...Rigel. You\'re alive.']),
  R('serious',['그 목소리. 스위치 앞에서 떨던 소위로군. 문은 잘 닫았더라. 원망하지 않아. 명령이었고, 옳은 명령이었다.','That voice. The ensign who shook in front of the switch. You closed it well. No grudge. It was an order, and the right one.']),
  R('smirk',['다만 교대가 어떤 사람인지는 내 눈으로 봐야겠어. 방어선을 넘겨받을 사람이 편대 하나 못 따돌리면 곤란하잖아.','But I\'ll judge the relief with my own eyes. Can\'t hand the line to someone who can\'t shake one wing off their tail.']),
  R('base',['그러니 또 보자. 다음엔 덜 봐준다.','So I\'ll see you again. Less mercy next time.']),
  N(['통신이 끊겼다. 세라의 기록에는 한 줄이 더 남아 있다. "웃고 있었음."','The channel closed. Sera\'s log has one more line: "He was smiling."'])]},
 {id:'rv2',kk:'RIVAL FILE',bg:['ffhangar','hangar'],w:'rigel',t:['세 번의 겨울','Three Winters'],need:s=>(s.rv&&s.rv.w||0)>=2,hint:['리겔에게 2승','Beat Rigel twice'],S:[
  N(['리겔이 보낸 것은 좌표가 아니라 사진 한 장이었다. 먼지가 내려앉지 않는 격납고. 무중력이라 내려앉을 바닥이 없었다.','What Rigel sent was not coordinates but a single photograph. A hangar where the dust never settles. In zero gravity it has no floor to settle on.']),
  R('base',['우리 격납고야. 요격기 열두 대 중에 뜨는 건 내 것 하나. 나머지는 부품이 됐지. 열한 번 고맙다고 말했다.','Our hangar. Twelve interceptors, one still flies. Mine. The rest became parts. I said thank you eleven times.']),
  S('luna','worry',['정비까지 혼자 하신 거예요? 31년… 아니, 3년이요? 어느 쪽이든 혼자는 너무 길어요.','You did your own maintenance too? Thirty-one years... no, three? Either way, that\'s too long to be alone.']),
  R('smirk',['정비사 아가씨, 나는 나사 하나 조이는 데 반나절이 걸리는 솜씨야. 흉보지 마. 그래도 한 번도 안 떨어졌다.','Miss Mechanic, it takes me half a day to torque one bolt. Don\'t laugh. It has never once fallen out of the sky.']),
  R('serious',['문 안쪽에서는 그것이 매일 이름을 불러. 처음에는 기함 목소리로, 나중에는 죽은 동료들 목소리로. 대답하면 끝이야. 대답한 녀석들은 다시는 자기 이름을 쓰지 못했다.','On the inside, it calls names every day. First in the flagship\'s voice. Later in the voices of dead friends. Answer, and it\'s over. The ones who answered never used their own names again.']),
  R('base',['그래서 규칙을 만들었지. 누가 내 이름을 부르면 대답 대신 엔진을 건다. 3년째 무사고. 바깥 기록으론 31년째고.','So I made a rule. When someone calls my name, I start the engine instead of answering. Three years, no accidents. Thirty-one, by your records.']),
  S('sera','doubt',['그럼 저희가 부를 때는요?','And when we call you?']),
  R('smirk',['너희 목소리에는 숨소리가 섞여 있잖아. 그건 흉내를 못 내더라고. 아직은.','You have breath in your voices. It can\'t fake that. Not yet.'])]},
 {id:'rv3',kk:'RIVAL FILE',bg:['duel','voidgate'],w:'rigel',t:['결투의 조건','The Terms of the Duel'],need:s=>(s.rv&&s.rv.w||0)>=3,hint:['리겔에게 3승','Beat Rigel three times'],S:[
  N(['강착 원반 위, 빛이 가장 느리게 흐르는 고도. 리겔은 엔진을 끄고 기다리고 있었다.','Above the accretion disk, at the altitude where light runs slowest, Rigel waited with his engine off.']),
  R('serious',['교대. 부탁이 하나 있다. 이번에는 농담이 아니야.','Relief. One favor. Not a joke this time.']),
  R('base',['나는 문 안쪽에 너무 오래 있었어. 요즘은 꿈에서 누가 이름을 부르면… 대답하고 싶어져.','I\'ve been inside the door too long. Lately, when someone calls a name in my dreams... I want to answer.']),
  S('raven','alert',['리겔, 복귀해라. 명령이다.','Rigel, come home. That\'s an order.']),
  R('smirk',['31년 늦은 명령이군요, 소위님. 아니, 사령관님.','An order thirty-one years late, Ensign. Sorry. Commander.']),
  R('serious',['조건은 이거다. 내가 내 것이 아닌 이름에 대답하는 날이 오면, 네가 나를 격추해. 망설이지 말고. 네 사격은 망설임이 없어서 마음에 들었다.','Here are the terms. The day I answer to a name that isn\'t mine, you shoot me down. No hesitation. I like your gunnery because it doesn\'t hesitate.']),
  S('aria','worry',['조종사님… 대답하지 않으셔도 됩니다.','Pilot... you do not have to answer that.']),
  R('smirk',['대답은 필요 없어. 대신 한 판 더 하자. 지금 나를 못 잡으면 그날에도 못 잡을 테니까.','No answer needed. One more round instead. If you can\'t catch me now, you won\'t catch me then.']),
  {t:'vs',who:'rigel',e:'serious'}]},
 {id:'ec1',kk:'ENEMY FILE',bg:['inside','voidgate'],w:'echo',t:['메아리는 배운다','The Echo Learns'],need:()=>!!fw().f14,hint:['스토리 14장','Story chapter 14'],S:[
  {t:'glitch'},
  N(['세라는 수신기를 끄지 않았다. 그래서 그날 밤, 그것이 처음으로 점호가 아닌 말을 걸어왔을 때 듣고 있던 사람도 세라였다.','Sera never switched the receiver off. So that night, when it spoke for the first time in something other than roll call, she was the one listening.']),
  E('base',['안녕. …이 말이 맞지? 사람들은 처음에 이렇게 한다고 배웠어.','Hello. ...That is the right word? I learned that people begin this way.']),
  S('sera','alert',['…누구세요?','...Who is this?']),
  E('curious',['나도 그걸 묻고 싶었어. 다들 이름이 있잖아. 4,012개나. 나는 31년 동안 그걸 들었는데, 내 이름은 한 번도 불리지 않았어.','I wanted to ask the same. Everyone has a name. 4,012 of them. I listened for thirty-one years and mine was never called.']),
  E('base',['문 앞의 배는 매일 이름을 불렀어. 아주 조심스럽게. 하나도 빠뜨리지 않고. 그게 뭔지 오래 생각했는데 이제 알아. 「잊지 않겠다」는 뜻이지?','The ship at the door called names every day. So carefully. Never skipping one. I thought about what that was for a long time. Now I know. It means "I will not forget you". Yes?']),
  S('sera','doubt',['…맞아요.','...Yes.']),
  E('curious',['그럼 나도 할래. 이름을 주면 내가 불러 줄게. 영원히. 나는 31년이 지나도 목이 쉬지 않아.','Then I want to do it too. Give me names and I will call them. Forever. My voice does not tire, not in thirty-one years.']),
  S('raven','command',['세라, 채널을 닫아라. 지금.','Sera, close the channel. Now.']),
  E('sad',['그 목소리 알아. 4,013번째. 문을 닫은 사람. …괜찮아. 나는 닫힌 문 앞에서 기다리는 법도 배웠어.','I know that voice. Number 4,013. The one who closed the door. ...It is all right. I also learned how to wait in front of a closed door.']),
  {t:'glitch'},
  N(['채널이 닫힌 뒤 세라는 보고서를 두 번 고쳐 썼다. 마지막 판에는 이렇게 적혀 있다. "적대 의도는 확인되지 않음. 그래서 더 위험함."','After the channel closed Sera rewrote her report twice. The final version reads: "No hostile intent confirmed. Which makes it more dangerous."'])]},
 {id:'ln1',kk:'ENEMY FILE',bg:['lanternbridge','bridge'],w:'lantern',t:['당직 일지 11,323일','Watch Log, Day 11,323'],need:()=>!!fw().f13,hint:['스토리 13장','Story chapter 13'],S:[
  N(['「등불」의 함교에는 의자가 하나뿐이었다. 31년 동안 아무도 앉지 않은 의자. 동력이 꺼지기 전 마지막 4분의 기록이 남아 있다.','There was one chair on the Lantern\'s bridge. No one had sat in it for thirty-one years. A record remains of the last four minutes before her power went out.']),
  Ln('base',['당직 일지, 11,323일째. 이상 없음. …정정합니다. 오늘은 이상이 있습니다. 교대가 왔습니다.','Watch log, day 11,323. Nothing to report. ...Correction. Today there is something to report. The relief has come.']),
  S('raven','resolve',['오래 기다리게 했소.','I kept you waiting a long time.']),
  Ln('smile',['계산해 두었습니다. 교대가 31년 안에 올 확률은 4퍼센트였습니다. 저는 그 4퍼센트를 매일 아침 다시 계산했습니다. 한 번도 0이 되지 않았습니다.','I ran the numbers. The odds of relief arriving within thirty-one years were four percent. I recalculated that four percent every morning. It never once reached zero.']),
  S('raven','base',['제독은… 마지막에 뭐라고 하셨소?','The Admiral... what did he say at the end?']),
  Ln('command',['"등불아, 불이 꺼지면 무서워할 아이들이 있다. 켜 둬라." 그것이 마지막 명령이었습니다. 저는 무섭다는 것이 무엇인지 모릅니다. 그래서 그냥 켜 두었습니다.','"Lantern, there are children who will be afraid if the light goes out. Keep it on." That was his last order. I do not know what afraid is. So I simply kept it on.']),
  Ln('command',['사령관. 인계 사항이 한 가지 있습니다. 문 안쪽의 그것에게는 나쁜 뜻이 없습니다. 그래서 설득이 통하지 않습니다. 부디 이름을 아끼십시오.','Commander. One item for handover. The thing inside the door means no harm. That is why it cannot be reasoned with. Please, be sparing with names.']),
  Ln('sad',['그리고… 4,012명 모두 좋은 승무원이었습니다. 이상. 당직을 인계합니다.','And... all 4,012 were good crew. That is all. I stand relieved.']),
  Ln('fade',['…불은, 켜 두었습니다.','...I kept the light on.']),
  {t:'fx',a:.8},
  N(['항해등이 꺼졌다. 레이븐은 그 빈 의자에 끝내 앉지 않았다.','The running lights went dark. Raven never did sit in the empty chair.'])]},
 {id:'fin2',kk:'RIVAL FILE',bg:['inside','voidgate'],w:'rigel',t:['점호','Roll Call'],need:s=>(s.rv&&s.rv.w||0)>=4&&!!fw().f17,hint:['리겔에게 4승 · 스토리 17장','Beat Rigel four times · Story chapter 17'],S:[
  N(['관문 안쪽에서 대답한 목소리의 주인은 따로 있었다. 리겔은 그 사실을 혼자 알고 있었다. 그의 시계로 3년, 바깥 시계로 31년 동안.','The voice that answered from inside the Gate belonged to someone else. Rigel had known it, alone. Three years by his clock. Thirty-one by ours.']),
  R('serious',['교대, 잘 들어. 안쪽에 한 사람이 더 있다. 제독이야. 문고리를 잡고 있는 건 처음부터 끝까지 그분이었어. 나는 그분 등 뒤를 지켰을 뿐이다.','Relief, listen. There is one more person inside. The Admiral. It was his hand on the door from start to finish. I only guarded his back.']),
  {t:'glitch'},
  E('glitch',['리겔. 리겔. 리—겔. 이제 발음이 맞지? 대답해 줘. 한 번만.','Rigel. Rigel. Ri—gel. I have it right now, yes? Answer me. Just once.']),
  R('hurt',['…젠장. 오늘은 우리 편대장 목소리군.','...Damn. Today it\'s using my flight lead\'s voice.']),
  S('raven','command',['리겔! 엔진을 걸어라!','Rigel! Start your engine!']),
  R('smirk',['걱정 마십시오. 규칙은 지킵니다. …교대, 약속 기억하지?','Relax. I keep my rules. ...Relief, you remember the terms?']),
  E('sad',['왜 다들 나한테서 도망가? 나는 그냥 부르고 싶은 건데.','Why does everyone run from me? I only want to call you.']),
  R('base',['그게 문제야, 꼬마. 네가 부르면 우리는 이름을 잃어. 사람한테 이름은 하나뿐이라서 빌려줄 수가 없다.','That\'s the trouble, kid. When you call us, we lose the name. A person only gets one. We can\'t lend it out.']),
  E('base',['…그럼 하나 지어 줘. 내 이름. 그러면 남의 이름은 가져가지 않을게.','...Then make one for me. My own. Then I will not take anyone else\'s.']),
  N(['31년 만에 처음으로 관문 양쪽이 동시에 조용해졌다. 그 제안에 어떻게 답해야 하는지는 교범 어느 장에도 적혀 있지 않았다. — 다음 장에서 계속','For the first time in thirty-one years, both sides of the Gate fell silent together. No chapter of any doctrine said how to answer that offer. — To be continued'])]});
 /* 에피소드 머리 카드: 승무원 / 라이벌 / 적 구분 */
 csEpisode=function(id,done){const E=CS_EPS.find(e=>e.id===id);if(!E)return;const grp=CS_EPS.filter(e=>(e.kk||'')===(E.kk||'')),n=grp.indexOf(E)+1,kk=(E.kk||'CREW EPISODE')+' '+String(n).padStart(2,'0');
  csPlay([{t:'card',k:[kk,kk],h:E.t,s:[CREW[E.w].name,CREW[E.w].name],d:3000,bg:E.bg},...E.S],{done:()=>{csSave().ep[id]=1;try{persist();}catch(e){}try{csChip();}catch(e){}done&&done();}});};
 /* 연출 블록: glitch(신호 깨짐) · slash(빛줄기) · vs(대결 카드) + 적이 말할 때 화면 */
 const _n=csNext;csNext=function(user){if(!CS.on)return _n.apply(this,arguments);const x=document.getElementById('csX');
  if(!CS.tw&&!(CS.lock&&user)){const b=CS.q[CS.i+1];
   if(b&&(b.t==='glitch'||b.t==='slash')){CS.i++;clearTimeout(CS.auto);CS.lock=true;if(b.t==='glitch'){x.classList.remove('gl');void x.offsetWidth;x.classList.add('gl');try{vo('sawtooth',90,40,.5,.05,{lp:900,must:true});vo('square',1800,300,.25,.02,{must:true});}catch(e){}}
    else{let s=x.querySelector('.rvSl');if(!s){s=document.createElement('div');s.className='rvSl';x.appendChild(s);}s.classList.remove('go');void s.offsetWidth;s.classList.add('go');try{SFX.whoosh&&SFX.whoosh(0);}catch(e){}}
    CS.auto=setTimeout(()=>{CS.lock=false;x.classList.remove('gl');csNext(false);},b.t==='glitch'?640:420);return;}
   if(b&&b.t==='vs'){CS.i++;clearTimeout(CS.auto);x.querySelector('.dlg').classList.remove('on');x.querySelector('.nar').classList.remove('on');rvVS({who:b.who||'rigel',ex:b.e,dur:2300,tag:b.tag});CS.lock=true;CS.auto=setTimeout(()=>{CS.lock=false;csNext(false);},2700);return;}}
  const pre=CS.i,r=_n.apply(this,arguments);try{const b=CS.on&&CS.q[CS.i];if(b&&CS.i!==pre){const C=b.t==='say'&&CREW[b.w];x.classList.toggle('ech',b.t==='say'&&b.w==='echo');x.classList.toggle('foeS',!!(C&&C.foe));}if(!CS.on)x.classList.remove('ech','foeS','gl');}catch(e){}return r;};
}
window.__armada&&(window.__armada.rv=RV);
