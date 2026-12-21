/* 오버드라이브 아마다 — v16 메인 화면 리디자인 (출시 수준 시네마틱 타이틀)
   · 시네마틱 카메라: 기함 측면 추적 → 후방 추격 → 전면 저각 → 편대 와이드, 9초마다 부드럽게 전환
   · 호위 편대 4기 + 원경 주력함 2척이 함께 비행, 타이틀 전용 FOV
   · 워드마크 로고(빛 스윕), 부팅 시퀀스, HUD 코너 브래킷·스캔라인·좌표 판독, 레터박스
   · 메뉴: 대형 START 바 + 번호식 항목(국문/영문), 지휘관 기록 패널, 하단 유틸리티, 테스트 룸은 하단 소형 링크
   · 첫 입력 시 타이틀 스팅(저음 브램 + 쉬머) */
'use strict';
/* ================= DOM 재구성 ================= */
{const st=document.createElement('style');st.textContent=`
#title{place-items:stretch;padding:0;background:none;overflow:hidden}
#title .card0{display:none}
#title .t-wrap{position:relative;width:100%;height:100%;display:grid;grid-template-columns:minmax(340px,520px) 1fr;grid-template-rows:auto 1fr auto;padding:clamp(18px,4vh,44px) clamp(20px,4vw,64px);gap:18px;box-sizing:border-box}
#title .t-shade{position:absolute;inset:0;pointer-events:none;background:linear-gradient(90deg,rgba(1,3,10,.86) 0%,rgba(1,3,10,.55) 34%,rgba(1,3,10,0) 62%),linear-gradient(0deg,rgba(1,3,10,.7),rgba(1,3,10,0) 30%)}
#title .t-lb{position:absolute;left:0;right:0;height:5.5vh;background:#000;pointer-events:none;z-index:1}#title .t-lb.t{top:0}#title .t-lb.b{bottom:0}
#title .t-corner{position:absolute;width:26px;height:26px;border:1px solid rgba(120,220,255,.45);pointer-events:none;z-index:2}
#title .t-corner.a{left:14px;top:calc(5.5vh + 10px);border-right:0;border-bottom:0}#title .t-corner.b{right:14px;top:calc(5.5vh + 10px);border-left:0;border-bottom:0}
#title .t-corner.c{left:14px;bottom:calc(5.5vh + 10px);border-right:0;border-top:0}#title .t-corner.d{right:14px;bottom:calc(5.5vh + 10px);border-left:0;border-top:0}
#title .t-scan{position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(0deg,rgba(255,255,255,.018) 0 1px,transparent 1px 3px);mix-blend-mode:overlay}
#title .t-sweep{position:absolute;left:0;right:0;height:120px;top:-120px;pointer-events:none;background:linear-gradient(180deg,transparent,rgba(120,220,255,.05),transparent);animation:tSweep 7s linear infinite}
@keyframes tSweep{to{top:110%}}
#title .t-top,#title .t-mid,#title .t-bot{position:relative;z-index:3;grid-column:1}
#title .t-top{padding-top:4.5vh}
#title .t-kicker{font:600 11px "Chakra Petch",monospace;letter-spacing:.42em;color:#6fd8ff;opacity:.85;display:flex;align-items:center;gap:10px}
#title .t-kicker::before{content:"";width:28px;height:1px;background:#6fd8ff}
#title h1.t-logo{margin:14px 0 0;line-height:.9;font-weight:400}
#title .t-od{display:block;font:500 clamp(15px,2.1vw,22px) "Chakra Petch",sans-serif;letter-spacing:.78em;color:#a9e9ff;margin-left:.2em}
#title .t-ar{display:block;margin-top:6px;font:700 clamp(58px,9.2vw,124px)/.9 "Chakra Petch","Black Han Sans",sans-serif;letter-spacing:.06em;
 background:linear-gradient(100deg,#dfe8f2 0%,#ffffff 38%,#9fb6cc 52%,#ffffff 60%,#cfdbe8 100%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;
 filter:drop-shadow(0 0 22px rgba(90,200,255,.28));animation:tShine 6.5s ease-in-out infinite}
@keyframes tShine{0%,55%{background-position:100% 0}80%,100%{background-position:-60% 0}}
#title .t-ko{margin-top:12px;font:500 clamp(13px,1.5vw,17px) "Noto Sans KR",sans-serif;letter-spacing:.62em;color:#d4e2f0}
#title .t-rule{display:flex;align-items:center;gap:12px;margin-top:16px;max-width:430px;font:600 10px "Chakra Petch",monospace;letter-spacing:.32em;color:#7d93ad}
#title .t-rule i{flex:1;height:1px;background:linear-gradient(90deg,rgba(125,147,173,.6),rgba(125,147,173,.1))}#title .t-rule i:last-child{background:linear-gradient(270deg,rgba(125,147,173,.6),rgba(125,147,173,.1))}
#title .t-mid{align-self:center;display:flex;flex-direction:column;gap:6px;max-width:440px}
#title .t-start{all:unset;box-sizing:border-box;cursor:pointer;position:relative;display:flex;align-items:center;gap:16px;height:66px;padding:0 22px;margin-bottom:12px;
 background:linear-gradient(90deg,rgba(70,220,255,.95),rgba(40,150,255,.92));color:#021018;clip-path:polygon(0 0,100% 0,100% calc(100% - 16px),calc(100% - 16px) 100%,0 100%);overflow:hidden;transition:filter .15s,transform .15s}
#title .t-start::after{content:"";position:absolute;top:0;bottom:0;width:60px;left:-80px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent);transform:skewX(-20deg);animation:tGlint 3.2s ease-in-out infinite}
@keyframes tGlint{0%,60%{left:-80px}100%{left:110%}}
#title .t-start:hover,#title .t-start:focus-visible{filter:brightness(1.12);transform:translateX(3px);outline:none}
#title .t-start .k{font:700 13px "Chakra Petch",monospace;letter-spacing:.32em;opacity:.75}
#title .t-start .l{font:800 26px "Noto Sans KR",sans-serif;letter-spacing:.08em}
#title .t-start .ar{margin-left:auto;font:700 26px "Chakra Petch",sans-serif;animation:tArr 1.2s ease-in-out infinite}
@keyframes tArr{50%{transform:translateX(5px)}}
#title .t-item{all:unset;box-sizing:border-box;cursor:pointer;position:relative;display:grid;grid-template-columns:34px 1fr auto;align-items:center;column-gap:10px;padding:11px 14px 11px 12px;border-left:2px solid transparent;transition:background .15s,border-color .15s,padding .15s}
#title .t-item em{font:600 12px "Chakra Petch",monospace;font-style:normal;color:#5d7591;letter-spacing:.08em}
#title .t-item .l{font:700 17px "Noto Sans KR",sans-serif;color:#e8f0f8}
#title .t-item .e{font:600 10px "Chakra Petch",monospace;letter-spacing:.24em;color:#5d7591}
#title .t-item small{grid-column:2/4;font:500 12px "Noto Sans KR",sans-serif;color:#7f93ab;margin-top:2px}
#title .t-item:hover,#title .t-item:focus-visible{background:linear-gradient(90deg,rgba(80,200,255,.14),rgba(80,200,255,0));border-left-color:#6fd8ff;padding-left:16px;outline:none}
#title .t-item:hover em,#title .t-item:focus-visible em{color:#6fd8ff}
#title .t-item[disabled]{opacity:.45;cursor:default}
#title .t-item .dot[hidden]{display:none}#title .t-item .dot{position:absolute;right:10px;top:8px;min-width:18px;height:18px;border-radius:9px;background:#ff4a6a;color:#fff;font:700 11px system-ui;display:grid;place-items:center;padding:0 5px}
#title .t-item.ad .l{color:#ffd27a}
#title .t-bot{display:flex;flex-direction:column;gap:12px;padding-bottom:4.5vh;max-width:520px}
#title .t-rec{display:grid;grid-template-columns:repeat(4,auto);justify-content:start;gap:4px 22px;padding:12px 16px;border:1px solid rgba(110,150,190,.22);background:rgba(4,10,24,.55);clip-path:polygon(0 0,calc(100% - 12px) 0,100% 12px,100% 100%,0 100%)}
#title .t-rec div{display:flex;flex-direction:column;gap:2px}#title .t-rec span{font:600 9.5px "Chakra Petch",monospace;letter-spacing:.24em;color:#5d7591}
#title .t-rec b{font:700 18px "Chakra Petch",sans-serif;color:#eaf3ff}#title .t-rec .g b{color:#ffd27a}#title .t-rec .v b{color:#d0a8ff}
#title .t-util{display:flex;gap:6px;flex-wrap:wrap;align-items:center}
#title .t-util .btn2{min-height:32px;padding:6px 12px;font:600 12px "Noto Sans KR",sans-serif;border-radius:0;background:rgba(6,12,28,.6);border:1px solid rgba(110,150,190,.25);color:#b9c9da}
#title .t-util .btn2:hover{border-color:#6fd8ff;color:#fff}
#title .t-util .dev{margin-left:auto;all:unset;cursor:pointer;font:600 10.5px "Chakra Petch",monospace;letter-spacing:.18em;color:#4f6580;padding:6px 4px}#title .t-util .dev:hover{color:#8fb0cc}
#title .t-hint{font:500 11px "Noto Sans KR",sans-serif;color:#5d7591;letter-spacing:.02em}
#title .t-hud{position:absolute;right:clamp(20px,4vw,64px);bottom:calc(5.5vh + 40px);z-index:3;text-align:right;font:600 10px "Chakra Petch",monospace;letter-spacing:.2em;color:#5d7591;line-height:1.8;pointer-events:none}
#title .t-hud b{color:#9fdcff;font-weight:600}
#title .t-ship{position:absolute;right:clamp(20px,4vw,64px);top:calc(5.5vh + 22px);z-index:3;text-align:right;pointer-events:none}
#title .t-ship .n{font:700 13px "Noto Sans KR",sans-serif;color:#dce8f4;letter-spacing:.1em}#title .t-ship .s{font:600 10px "Chakra Petch",monospace;letter-spacing:.26em;color:#6fd8ff;margin-top:3px}
#title .t-boot{position:absolute;inset:0;z-index:20;background:#000;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:8px;font:600 12px "Chakra Petch",monospace;letter-spacing:.3em;color:#6fd8ff;transition:opacity .9s;pointer-events:none}
#title .t-boot.off{opacity:0}
#title .t-boot .bar{width:220px;height:1px;background:rgba(111,216,255,.2);position:relative;overflow:hidden}#title .t-boot .bar i{position:absolute;inset:0;background:#6fd8ff;transform:translateX(-100%);animation:tBoot 1.1s ease-out forwards}
@keyframes tBoot{to{transform:none}}
#title .rv{opacity:0;transform:translateY(10px);animation:tIn .7s cubic-bezier(.2,.7,.2,1) forwards}
@keyframes tIn{to{opacity:1;transform:none}}
@media (max-width:760px){
 #title .t-wrap{grid-template-columns:1fr;padding:16px 18px;gap:0}
 #title .t-shade{background:linear-gradient(180deg,rgba(1,3,10,.75) 0%,rgba(1,3,10,.15) 30%,rgba(1,3,10,0) 45%,rgba(1,3,10,.6) 62%,rgba(1,3,10,.92) 100%)}
 #title .t-lb{height:3vh}#title .t-corner{display:none}
 #title .t-top{padding-top:calc(3vh + 30px);text-align:center}#title .t-kicker{justify-content:center}#title .t-kicker::before{display:none}
 #title .t-od{letter-spacing:.62em;margin-left:.6em}#title .t-ar{font-size:clamp(54px,17vw,84px)}#title .t-ko{letter-spacing:.5em;margin-left:.5em}#title .t-rule{margin:12px auto 0;max-width:300px}
 #title .t-mid{align-self:end;max-width:none;display:grid;grid-template-columns:1fr 1fr;gap:6px}
 #title .t-start{grid-column:1/3;height:60px;margin-bottom:4px}
 #title .t-item{grid-template-columns:24px 1fr;padding:10px 10px;background:rgba(4,10,24,.55);border:1px solid rgba(110,150,190,.18);border-left:2px solid rgba(111,216,255,.35)}
 #title .t-item .e{display:none}#title .t-item small{display:none}#title .t-item .l{font-size:15px}
 #title .t-bot{padding:10px 0 calc(3vh + 6px);gap:8px;max-width:none}
 #title .t-rec{grid-template-columns:repeat(4,1fr);gap:2px 8px;padding:9px 12px}#title .t-rec b{font-size:15px}
 #title .t-util{justify-content:center}#title .t-util .dev{margin-left:0}
 #title .t-hint,#title .t-hud,#title .t-ship{display:none}}
@media (max-height:820px) and (min-width:761px){#title .t-item small{display:none}#title .t-item{padding:8px 14px 8px 12px}#title .t-ar{font-size:clamp(52px,8vw,104px)}#title .t-top{padding-top:3.5vh}#title .t-start{height:58px;margin-bottom:8px}#title .t-bot{padding-bottom:5vh}}
@media (max-height:520px) and (min-width:761px){#title .t-ar{font-size:64px}#title .t-top{padding-top:2vh}#title .t-item small{display:none}#title .t-item{padding:7px 12px}}
`;document.head.appendChild(st);
 const T=$('title'),old=T.querySelector('.card0');
 const w=document.createElement('div');w.className='t-wrap';
 w.innerHTML=`<div class="t-shade"></div><div class="t-scan"></div><div class="t-sweep"></div><div class="t-lb t"></div><div class="t-lb b"></div>
 <i class="t-corner a"></i><i class="t-corner b"></i><i class="t-corner c"></i><i class="t-corner d"></i>
 <div class="t-top"><div class="t-kicker rv" style="animation-delay:.2s">ARMADA COMMAND · FLEET OPS</div>
  <h1 class="t-logo"><span class="t-od rv" style="animation-delay:.35s">OVERDRIVE</span><span class="t-ar rv" style="animation-delay:.5s">ARMADA</span></h1>
  <div class="t-ko rv" style="animation-delay:.7s">오버드라이브 아마다</div><div class="t-rule rv" style="animation-delay:.85s"><i></i><b>3D FLEET SHOOTER</b><i></i></div></div>
 <div class="t-mid" id="tMenu"></div>
 <div class="t-bot"><div class="t-rec rv" id="tRec" style="animation-delay:1.3s"></div><div class="t-util rv" id="tUtil" style="animation-delay:1.4s"></div><div class="t-hint rv" style="animation-delay:1.5s">이동 WASD · 방향키 · 드래그 &nbsp;|&nbsp; 자동 사격 &nbsp;|&nbsp; 폭탄 Space &nbsp;|&nbsp; 일시정지 P</div></div>
 <div class="t-ship rv" style="animation-delay:1.2s"><div class="n" id="tShipN"></div><div class="s" id="tShipS"></div></div>
 <div class="t-hud rv" style="animation-delay:1.4s">SECTOR <b>07-NEBULA</b><br>FLEET STATUS <b id="tFleetS">READY</b><br>T <b id="tClock">00:00:00</b></div>
 <div class="t-boot" id="tBoot"><div>ARMADA COMMAND LINK</div><div class="bar"><i></i></div><div style="opacity:.5;font-size:10px">ESTABLISHING CONNECTION</div></div>`;
 T.appendChild(w);
 const menu=$('tMenu'),util=$('tUtil'),rec=$('tRec');
 const play=$('btnPlay');play.className='t-start rv';play.style.animationDelay='.9s';play.innerHTML='<span class="k">START</span><span class="l">출격</span><span class="ar">›</span>';menu.appendChild(play);
 const items=[['btnHangar','02','격납고','HANGAR','기체 · 무기 · 영구 강화'],['btnMissions','03','작전 임무','DAILY OPS','매일 새 임무 3개'],['btnHelp','04','조작법','CONTROLS','키보드 · 터치 조작 안내'],['btnAdBox','05','보급 상자','SUPPLY','']];
 items.forEach(([id,no,l,e,sm],i)=>{const b=$(id);if(!b)return;const keep=[...b.querySelectorAll('[id]')];b.className='t-item rv'+(id==='btnAdBox'?' ad':'');b.style.animationDelay=(1+i*.08)+'s';
  b.innerHTML=`<em>${no}</em><span class="l">${l}</span><span class="e">${e}</span>`+(sm?`<small>${sm}</small>`:'');keep.forEach(k=>{if(k.id==='adBoxTxt'){const s=document.createElement('small');s.appendChild(k);b.appendChild(s);}else{k.classList.add('dot');b.appendChild(k);}});menu.appendChild(b);});
 const setB=$('btnSetT');
 const tr=$('tBest'),ts=$('tStage');rec.innerHTML='<div class="g"><span>CREDITS</span><b class="cr">0</b></div><div class="v"><span>CORES</span><b class="co">0</b></div><div><span>BEST SCORE</span><b id="tBestW"></b></div><div><span>BEST STAGE</span><b id="tStageW"></b></div>';
 rec.querySelector('#tBestW').appendChild(tr);rec.querySelector('#tStageW').appendChild(ts);
 ['btnSound','btnQuality'].forEach(id=>{const b=$(id);if(b)util.appendChild(b);});if(setB)util.appendChild(setB);
 const tb=$('btnTest');if(tb){tb.className='dev';tb.textContent='DEV · TEST ROOM';util.appendChild(tb);}
 old.remove();}
/* 부팅 시퀀스 */
setTimeout(()=>{const b=$('tBoot');if(b){b.classList.add('off');setTimeout(()=>b.remove(),1000);}},1300);
/* 기체명·시계 */
function tInfo(){const F=FRAMES[save.frame]||{};$('tShipN').textContent=(F.name||'기함')+' · 함급 4';$('tShipS').textContent='FLAGSHIP · '+(save.frame||'falcon').toUpperCase();
 const d=new Date();$('tClock').textContent=[d.getHours(),d.getMinutes(),d.getSeconds()].map(x=>String(x).padStart(2,'0')).join(':');$('tFleetS').textContent=save.up&&save.up.fleet?`${2+save.up.fleet} ESCORTS`:'READY';}
setInterval(()=>{if(state==='title')tInfo();},1000);tInfo();

/* ================= 시네마틱 배경 ================= */
const tFleet=new THREE.Group();scene.add(tFleet);tFleet.visible=false;const tEsc=[];
{const slots=[[-7.5,-1.3,7],[7.5,-1.3,7],[-14,-2.6,14],[14,-2.6,14]];slots.forEach((s,i)=>{const m=buildShip('falcon',3,true);m.position.set(...s);m.userData.s=s;m.userData.ph=i*1.3;tFleet.add(m);tEsc.push(m);});
 for(let k=0;k<2;k++){const c=capShip(k?0x5a6070:0x4a5262,k?0x60c0ff:0xffa040,k?44:58);bakeTree(c);c.scale.setScalar(2.2);c.position.set(k?-150:170,k?-30:24,k?-420:-560);c.rotation.y=k?.22:-.18;c.userData.cap=k;tFleet.add(c);}}
const SHOTS=[
 {p:[-16,2.6,6.5],l:[3,.5,-8],fov:42},     /* 측면 추적 */
 {p:[4.5,6.8,21],l:[-1,.5,-26],fov:50},     /* 후방 추격 */
 {p:[11,-2.6,-17],l:[-1.5,1,1],fov:42},     /* 전면 저각 */
 {p:[-25,11,29],l:[2,-1,-10],fov:48},       /* 편대 와이드 */
];
const TC={i:0,t:0,cur:{p:V3(),l:V3(),fov:48},init:false};
const ease=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
function titleCam(rd){const S=9;TC.t+=rd;const idx=Math.floor(TC.t/S)%SHOTS.length,nx=(idx+1)%SHOTS.length;const ph=(TC.t%S)/S;const k=ph<.82?0:ease((ph-.82)/.18);
 const A=SHOTS[idx],Bs=SHOTS[nx];const drift=ph*1.2;const g=P.grp.position;
 const px=A.p[0]+(Bs.p[0]-A.p[0])*k+drift*.6,py=A.p[1]+(Bs.p[1]-A.p[1])*k,pz=A.p[2]+(Bs.p[2]-A.p[2])*k-drift*.4;
 const lx=A.l[0]+(Bs.l[0]-A.l[0])*k,ly=A.l[1]+(Bs.l[1]-A.l[1])*k,lz=A.l[2]+(Bs.l[2]-A.l[2])*k;const fov=A.fov+(Bs.fov-A.fov)*k;
 const portrait=innerWidth<innerHeight;
 TC.cur.p.set(g.x+px,g.y+py,g.z+pz);const tl=_tv1.set(g.x+(portrait?0:lx),g.y+ly,g.z+lz);
 const fw=_tv2.copy(tl).sub(TC.cur.p);const dist=fw.length();fw.normalize();const rt=_tv3.crossVectors(fw,_up).normalize();
 if(portrait)tl.y-=dist*.07;else tl.addScaledVector(rt,-dist*.2);   /* 가로: 기함을 화면 오른쪽, 세로: 화면 중앙 위쪽 */
 TC.cur.l.copy(tl);TC.cur.fov=portrait?fov+20:fov;}
const _tv1=new THREE.Vector3(),_tv2=new THREE.Vector3(),_tv3=new THREE.Vector3(),_up=new THREE.Vector3(0,1,0);
let tLast=performance.now();
{const _rf=renderFrame;renderFrame=function(){const now=performance.now(),rd=Math.min(.1,(now-tLast)/1000);tLast=now;const on=state==='title'&&!run;tFleet.visible=on;if(!on)tSecDone=false;if(on){titleTick(rd);cam.position.copy(TC.cur.p);cam.lookAt(TC.cur.l);cam.fov=TC.cur.fov;cam.updateProjectionMatrix();}return _rf.apply(this,arguments);};}
let tSecDone=false;
function titleTick(rd){if(!tSecDone){tSecDone=true;try{applySector(SECTORS.nebula);}catch(e){}if(typeof megaRing!=='undefined')megaRing.visible=false;}
 P.x=Math.sin(clock*.35)*.6;P.y=1+Math.sin(clock*.5)*.35;P.grp.position.set(P.x,P.y,0);if(P.model){P.grp.rotation.z=Math.sin(clock*.6)*.12;P.grp.rotation.x=Math.sin(clock*.45)*.04;}
 tFleet.position.copy(P.grp.position);for(const m of tEsc){const s=m.userData.s,ph=m.userData.ph;m.position.set(s[0]+Math.sin(clock*.7+ph)*.35,s[1]+Math.sin(clock*.9+ph)*.25,s[2]+Math.sin(clock*.5+ph)*.4);m.rotation.z=Math.sin(clock*.7+ph)*.15;}
 for(const c of tFleet.children)if(c.userData.cap!==undefined){c.position.z+=rd*(c.userData.cap?6:4);if(c.position.z>-200)c.position.z-=420;}
 titleCam(rd);}
/* 섹터 앰비언스: 타이틀은 성운 */
/* ================= 타이틀 스팅 ================= */
let stingDone=false;
function titleSting(){if(stingDone||!AU.ctx||AU.muted)return;stingDone=true;const t=AU.ctx.currentTime+.05;
 for(const f of[36.7,55,73.4])vo('sawtooth',f,f*.98,3.2,.06,{at:t,atk:.06,lp:900,lp1:160,rev:.7,must:true});
 vo('sine',41,30,3.4,.3,{at:t,atk:.04,must:true});nz(3,.12,200,60,'lowpass',{at:t,rev:.9,must:true});
 [0,7,12,19].forEach((n,i)=>vo('sine',440*2**(n/12),440*2**(n/12),2.6,.025,{at:t+.5+i*.12,atk:.4,rev:.8,must:true}));}
for(const ev of['pointerdown','keydown'])addEventListener(ev,()=>{if(state==='title')setTimeout(titleSting,30);},{passive:true});
document.documentElement.classList.add('t20');
