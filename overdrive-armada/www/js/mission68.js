/* v20.5 — 임무 시스템 2.0
   · 임무 8종: 정예 사냥 · 보급 회수 · 수송선 호위 · 위성 복구 + 새 4종
     - SOS 민간선 구조: 조난 통신(잡음·메이데이) → 해적에게 쫓기는 여객선 등장 → 끝까지 지켜라
     - 도주선 요격: 기밀을 실은 적 연락선이 도망친다. 좌우로 회피·가속·기뢰 투하, 체력은 내 화력에 맞춰 질김
     - 무피격 돌파: 정해진 시간 동안 한 대도 맞지 마라
     - 수송대 차단: 화면을 가로지르는 적 수송선 4척 중 3척 격파
   · 표시: 임무 발생 시 화면 위쪽 브리핑 카드(목표·제한시간·보수), 좌측 추적 패널(진행 막대·원형 타이머), 마지막 10초 붉은 경고
   · 보수: 임무별 점수·크레딧(+실드 회복·경험치) — 완료 카드에 표시
   · 스테이지 조절: 임무 중에는 스테이지 시계가 느려지고, 임무가 끝나기 전엔 보스가 오지 않음
   · 스테이지마다 임무 1개 + 시간이 남으면 두 번째 임무 */
'use strict';
const M68NEW=['sos','chase','nohit','convoy','jammer','pods'];
Object.assign(MSN,{jammer:{n:'재밍 탑 파괴',d:'통신을 방해하는 재밍 탑 3기를 부숴라'},pods:{n:'탈출 포드 회수',d:'떠내려오는 탈출 포드에 닿아 회수하라'},sos:{n:'SOS · 민간선 구조',d:'해적에게 쫓기는 여객선을 지켜라'},chase:{n:'도주선 요격',d:'도망치는 적 연락선을 격추하라'},nohit:{n:'무피격 돌파',d:'제한 시간 동안 한 대도 맞지 마라'},convoy:{n:'수송대 차단',d:'적 수송선을 격파하라'}});
const M68={last:null,tick:-1,rw:{hunt:[2500,60],supply:[2000,50],escort:[3000,70],sat:[2200,55],sos:[4200,120],chase:[3800,100],nohit:[3000,80],convoy:[3400,90],jammer:[3300,85],pods:[3000,80]},
 ic:{hunt:'◎',supply:'⬡',escort:'⛨',sat:'⌖',sos:'✚',chase:'➤',nohit:'◇',convoy:'▤',jammer:'⌁',pods:'✚'},lim:{hunt:45,supply:45,escort:30,sat:45,sos:36,chase:32,nohit:20,convoy:42,jammer:40,pods:38}};
function m68Rw(t){const r=M68.rw[t]||[2500,60],k=(stage||1)*(1+.5*(loop||0));return[Math.round(r[0]*k),Math.round(r[1]*k)];}
/* ---------- UI ---------- */
{const st=document.createElement('style');st.textContent=`#msnBox{display:none!important}
#m68{position:fixed;left:max(14px,env(safe-area-inset-left));top:112px;z-index:7;pointer-events:none;width:min(300px,62vw);opacity:0;transform:translateX(-12px);transition:opacity .35s,transform .35s;font-family:"Noto Sans KR",sans-serif}
#m68.on{opacity:1;transform:none}#m68 .bx{position:relative;padding:9px 62px 10px 12px;background:linear-gradient(100deg,rgba(6,14,30,.86),rgba(6,14,30,.55));border:1px solid rgba(120,170,220,.28);border-left:3px solid var(--c,#ffd040);clip-path:polygon(0 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%)}
#m68 .k{font:700 10px "Chakra Petch",monospace;letter-spacing:.22em;color:var(--c,#ffd040)}#m68 .t{font-weight:800;font-size:14px;color:#eef6ff;margin-top:2px;display:flex;gap:6px;align-items:center}#m68 .t i{font-style:normal;color:var(--c,#ffd040)}
#m68 .d{font-weight:600;font-size:11.5px;color:#a8bdd6;margin-top:3px;line-height:1.35}#m68 .bar{height:5px;margin-top:7px;background:rgba(255,255,255,.1);position:relative;overflow:hidden}#m68 .bar b{position:absolute;inset:0 auto 0 0;width:0;background:var(--c,#ffd040);box-shadow:0 0 8px var(--c,#ffd040);transition:width .25s}
#m68 .p{font:700 11px "Chakra Petch",monospace;color:#d8e6f5;margin-top:4px;letter-spacing:.04em}
#m68 .tm{position:absolute;right:8px;top:50%;width:48px;height:48px;margin-top:-24px}#m68 .tm svg{width:48px;height:48px;transform:rotate(-90deg)}#m68 .tm circle{fill:none;stroke-width:4}#m68 .tm .bg{stroke:rgba(255,255,255,.12)}#m68 .tm .fg{stroke:var(--tc,#5aff8a);stroke-linecap:round;transition:stroke-dashoffset .2s linear,stroke .3s}
#m68 .tm span{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:800 15px "Chakra Petch",monospace;color:var(--tc,#5aff8a)}#m68.hurry .tm{animation:m68p .5s ease-in-out infinite alternate}#m68.hurry .bx{box-shadow:0 0 0 1px rgba(255,70,90,.5),0 0 18px rgba(255,60,80,.35)}
@keyframes m68p{to{transform:scale(1.12)}}#m68.ok .bx{border-left-color:#5aff8a}#m68.ng .bx{border-left-color:#ff4a6a}
#m68i{position:fixed;left:50%;top:9%;z-index:30;pointer-events:none;transform:translateX(-50%);text-align:center;opacity:0;font-family:"Noto Sans KR",sans-serif;min-width:min(520px,90vw)}
#m68i.on{animation:m68in 3.6s ease forwards}@keyframes m68in{0%{opacity:0;transform:translate(-50%,-10px) scaleX(.6)}8%{opacity:1;transform:translate(-50%,0) scaleX(1)}85%{opacity:1}100%{opacity:0;transform:translate(-50%,-6px)}}
#m68i .ln{height:1px;background:linear-gradient(90deg,transparent,var(--c,#ffd040),transparent);margin:6px auto;width:100%}#m68i .k{font:700 11px "Chakra Petch",monospace;letter-spacing:.42em;color:var(--c,#ffd040)}
#m68i .t{font-weight:900;font-size:clamp(22px,3.4vw,34px);color:#fff;letter-spacing:.04em;text-shadow:0 0 18px var(--c,#ffd040);margin:2px 0}#m68i .d{font-weight:600;font-size:clamp(13px,1.6vw,16px);color:#d6e4f4}
#m68i .r{display:flex;gap:14px;justify-content:center;margin-top:8px;font:700 12px "Chakra Petch",monospace;color:#9fb2c8;letter-spacing:.06em}#m68i .r b{color:#ffd760}#m68i .r .lim b{color:#7ff6ff}
#m68i.res .t{font-size:clamp(20px,3vw,30px)}
#m68c{position:fixed;left:50%;bottom:22%;z-index:30;transform:translateX(-50%);pointer-events:none;width:min(460px,88vw);padding:10px 14px 12px 58px;background:rgba(18,6,8,.82);border:1px solid rgba(255,80,90,.5);opacity:0;transition:opacity .3s;font-family:"Noto Sans KR",sans-serif;clip-path:polygon(0 0,100% 0,100% calc(100% - 12px),calc(100% - 12px) 100%,0 100%)}
#m68c.on{opacity:1}#m68c .sg{position:absolute;left:12px;top:12px;width:34px;height:34px;border:2px solid #ff4a5a;display:flex;align-items:center;justify-content:center;font:800 10px "Chakra Petch",monospace;color:#ff6a78;animation:m68b .6s steps(2) infinite}
@keyframes m68b{50%{opacity:.25}}#m68c .h{font:700 10px "Chakra Petch",monospace;letter-spacing:.25em;color:#ff7a86}#m68c .x{font-weight:600;font-size:13.5px;color:#ffe8ea;line-height:1.5;min-height:40px;margin-top:3px}
#m68c .x::after{content:"▌";animation:m68b .5s steps(2) infinite;color:#ff7a86}
.m68tag{position:fixed;z-index:8;pointer-events:none;transform:translate(-50%,-100%);font:800 11px "Chakra Petch",monospace;letter-spacing:.12em;color:var(--c,#7ff6ff);text-shadow:0 0 6px rgba(0,0,0,.9);white-space:nowrap}
.m68tag i{display:block;margin:2px auto 0;width:44px;height:4px;background:rgba(255,255,255,.18)}.m68tag i b{display:block;height:100%;background:var(--c,#7ff6ff)}
@media(max-width:640px){#m68{top:92px}}`;document.head.appendChild(st);
 document.body.insertAdjacentHTML('beforeend',`<div id="m68"><div class="bx"><div class="k">MISSION</div><div class="t"><i></i><span></span></div><div class="d"></div><div class="bar"><b></b></div><div class="p"></div>
 <div class="tm"><svg viewBox="0 0 48 48"><circle class="bg" cx="24" cy="24" r="20"/><circle class="fg" cx="24" cy="24" r="20" stroke-dasharray="125.66" stroke-dashoffset="0"/></svg><span>0</span></div></div></div>
 <div id="m68i"><div class="k"></div><div class="ln"></div><div class="t"></div><div class="d"></div><div class="ln"></div><div class="r"></div></div>
 <div id="m68c"><div class="sg">SOS</div><div class="h">INCOMING TRANSMISSION · 조난 신호</div><div class="x"></div></div><div class="m68tag" id="m68tag"><span></span><i><b></b></i></div>`);}
const T68=s=>typeof tr==='function'&&typeof I18N!=='undefined'&&I18N.lang!=='ko'?tr(s):s;
const COL68={hunt:'#ffd040',supply:'#40e0ff',escort:'#7ff6ff',sat:'#5aff8a',sos:'#ff6a78',chase:'#ff9a40',nohit:'#c08aff',convoy:'#ffb060',jammer:'#ff5a5a',pods:'#5ff4ff'};
function m68Intro(k,t,d,c,r){const el=$('m68i');el.classList.remove('on','res');el.style.setProperty('--c',c);el.querySelector('.k').textContent=k;el.querySelector('.t').textContent=t;el.querySelector('.d').textContent=d;el.querySelector('.r').innerHTML=r||'';void el.offsetWidth;el.classList.add('on');}
function m68Brief(m){const T=MSN[m.type],[sc,cr]=m68Rw(m.type);m68Intro('◆ NEW MISSION ◆',M68.ic[m.type]+'  '+T68(T.n),T68(T.d),COL68[m.type],`<span class="lim">제한 시간 <b>${Math.round(m.lim)}초</b></span><span>보수 <b>크레딧 +${cr}</b></span><span>점수 <b>+${sc.toLocaleString()}</b></span>`);
 if(typeof I18N!=='undefined'&&I18N.lang!=='ko'&&typeof i18nApply==='function')i18nApply($('m68i'));}
/* 조난 통신 타자기 효과 */
function m68Comm(lines,done){const el=$('m68c'),x=el.querySelector('.x');el.classList.add('on');let li=0,ci=0;x.textContent='';x.dataset.nt=1;const L=lines.map(T68).map(s=>{try{return typeof trS==='function'?trS(s):s;}catch(e){return s;}});SFX.radio&&SFX.radio();
 const iv=setInterval(()=>{if(state!=='play'&&state!=='pause'){clearInterval(iv);el.classList.remove('on');return;}if(state==='pause')return;const s=L[li];if(!s){clearInterval(iv);setTimeout(()=>{el.classList.remove('on');done&&done();},500);return;}
  ci+=2;x.textContent=s.slice(0,ci);if(Math.random()<.25&&SFX.commBlip)SFX.commBlip();if(ci>=s.length+14){li++;ci=0;if(L[li])SFX.radio&&SFX.radio();}},45);}
msnHud=function(){const el=$('m68'),m=run&&run.msn;if(!m){el.classList.remove('on','ok','ng','hurry');return;}const T=MSN[m.type];el.style.setProperty('--c',COL68[m.type]||'#ffd040');el.classList.add('on');
 el.querySelector('.k').textContent=m.done?(m.ok?'MISSION COMPLETE':'MISSION FAILED'):'MISSION';el.querySelector('.t i').textContent=M68.ic[m.type]||'◆';el.querySelector('.t span').textContent=T.n;el.querySelector('.d').textContent=m.phase==='call'?T68('조난 신호 수신 중…'):T.d;
 let prog=0,txt='';if(m.type==='escort'||m.type==='sos'){prog=Math.max(0,m.hp)/100;txt=`${m.type==='sos'?T68('여객선'):T68('수송선')} ${T68('내구')} ${Math.max(0,Math.round(m.hp))}%`;}
 else if(m.type==='chase'){const e=m.tgt;prog=e&&e.alive?e.hp/e.max:0;txt=`${T68('도주선 내구')} ${Math.max(0,Math.round(prog*100))}%`;}
 else if(m.type==='nohit'){prog=Math.min(1,m.t/m.lim);txt=`${T68('무피격 유지')} ${Math.min(m.lim,m.t).toFixed(1)} / ${m.lim}s`;}
 else{prog=m.n/m.goal;txt=`${m.n} / ${m.goal}`;}
 el.querySelector('.bar b').style.width=(Math.max(0,Math.min(1,prog))*100)+'%';el.querySelector('.p').textContent=txt;
 const left=Math.max(0,m.lim-m.t),f=m.phase==='call'?1:left/m.lim;const tc=f>.5?'#5aff8a':f>.25?'#ffd040':'#ff4a6a';el.style.setProperty('--tc',tc);el.querySelector('.tm .fg').style.strokeDashoffset=(125.66*(1-f)).toFixed(1);
 el.querySelector('.tm span').textContent=m.phase==='call'?'··':Math.ceil(left);el.classList.toggle('hurry',!m.done&&m.phase!=='call'&&left<=10&&m.type!=='nohit'&&m.type!=='escort'&&m.type!=='sos');el.classList.toggle('ok',!!(m.done&&m.ok));el.classList.toggle('ng',!!(m.done&&!m.ok));};
/* ---------- 계획: 스테이지마다 1개 + 여유가 있으면 2번째 ---------- */
v162msnPlan=function(){if(!run)return;run.msn=null;run.msn2=null;run.msnPend=null;const k=Object.keys(SECTORS).find(x=>SECTORS[x]===sector);if(k==='hyper'||k==='vortex')return;
 /* 스테이지마다 나올 수도, 안 나올 수도 (약 60%) — 직전 스테이지에 임무가 없었으면 확률을 올림 */const p=run.msnSkip?.85:.6;if(Math.random()>p){run.msnSkip=(run.msnSkip||0)+1;return;}run.msnSkip=0;
 run.msnPend={type:m68Pick(),at:rnd(7,11)};if(Math.random()<.3)run.msn2={at:40};};
/* 최근에 나온 임무는 다시 나오지 않음 (최근 4개 기록, 저장됨) */
function m68Pick(){const all=['hunt','supply','escort','sat','sos','chase','nohit','convoy','jammer','pods'];const H=(save.msnHist=save.msnHist||[]);
 let pool=all.filter(t=>!H.slice(-4).includes(t));if(!pool.length)pool=all.filter(t=>t!==H[H.length-1]);const t=pick(pool);H.push(t);if(H.length>6)H.shift();M68.last=t;try{persist();}catch(e){}return t;}
/* ---------- 시작 ---------- */
{const _ms=msnStart;msnStart=function(type){if(M68NEW.includes(type)){const m={type,t:0,n:0,goal:type==='convoy'?3:type==='jammer'?3:type==='pods'?4:1,lim:M68.lim[type],spT:2,hp:100,ok:false,objs:[],esc:0};run.msn=m;
   if(type==='sos'){m.phase='call';m68Comm(['…지직… 메이데이, 메이데이… 여기는 민간 여객선 「아우로라」…','해적 편대에게 쫓기고 있다… 승객 312명… 엔진 출력 저하…','누구든… 이 신호를 들으면… 제발 응답 바란다…!'],()=>{if(run&&run.msn===m&&!m.done){m.phase=null;m.t=0;m68Liner(m);m68Brief(m);SFX.alarm&&SFX.alarm();}});}
   else{m68Brief(m);if(type==='chase')m68Courier(m);if(type==='jammer')m68Jammers(m);if(type==='pods'){m.sp=0;m.spT=.5;m.lost=0;}if(type==='nohit'){m.spT=1;m.grace=1.6;flash&&flash(.15);}}
   SFX.select&&SFX.select();msnHud();return;}
  const _bw=bwarn;bwarn=()=>{};try{_ms.apply(this,arguments);}finally{bwarn=_bw;}if(run.msn){run.msn.lim=M68.lim[type]||run.msn.lim;m68Brief(run.msn);msnHud();}};}
/* ---------- 민간 여객선 ---------- */
const M68M={hull:hullMat(0xdfe6ee,TX_CAP,{m:.45,r:.35}),stripe:glowM(0x40b8ff,2),win:glowM(0xfff2c0,2.2),dark:hullMat(0x5a6470,TX_CAP,{m:.7,r:.4})};
function m68Liner(m){const g=new THREE.Group(),i=new THREE.Group();g.add(i);
 i.add(Cz(1.3,.8,11,M68M.hull,0,0,0,16));i.add(Cz(.9,.2,2.6,M68M.hull,0,0,6.8,16));i.add(B(1.6,.5,6,M68M.hull,0,1.15,-.5));i.add(B(.9,.1,2.2,M68M.win,0,1.45,3.4));
 for(const s of[-1,1]){i.add(B(.06,.16,9,M68M.stripe,s*1.27,.1,-.3));for(let k=0;k<11;k++)i.add(B(.05,.18,.32,M68M.win,s*1.29,.45,-4.4+k*.85));
  i.add(mesh(planG([[0,1],[2.6,-1.2],[2.6,-2],[0,-2.2]].map(p=>[p[0]*s,p[1]]),.12),M68M.hull,0,-.3,-2.4));i.add(Cz(.45,.55,2.2,M68M.dark,s*2.2,-.3,-4.4,10));const e=glow(0x7fd8ff,2.4);e.position.set(s*2.2,-.3,-5.7);i.add(e);}
 i.add(Cz(.7,.8,1.2,M68M.dark,0,0,-6.1,12));const e=glow(0x9fe8ff,3.6);e.position.z=-6.9;i.add(e);
 const bl=glow(0xff3040,1.4,1,true);bl.position.set(0,1.6,-.5);i.add(bl);const bw=glow(0xffffff,1.2,1,true);bw.position.set(0,-1.3,0);i.add(bw);m.blink=[bl,bw];
 g.rotation.y=PI;g.scale.setScalar(1);g.position.set(-7,-3.4,26);scene.add(g);m.ship=g;m.sx=-7;
 const tg=$('m68tag');tg.style.setProperty('--c','#ff8a96');tg.querySelector('span').textContent=T68('✚ 보호 대상');tg.style.display='block';}
/* ---------- 도주선 ---------- */
ENEMY.courier={r:2,hp:60,score:2500,xp:20,build(){const g=E0(),Mt=bossMat(0x3a2a20,0xff9a40);
 g.add(Cz(.25,.75,4.4,Mt.H,0,0,0,10));g.add(B(1.2,.5,2.4,Mt.D,0,.45,-.6));g.add(mesh(GEO.sph,Mt.G,0,.55,.6,0,0,0,[.3,.2,.6]));
 for(const s of[-1,1]){g.add(mesh(planG([[0,.6],[2.2,-.9],[2.2,-1.5],[0,-1.4]].map(p=>[p[0]*s,-p[1]]),.08),Mt.D));g.add(Cz(.34,.4,1.8,Mt.D,s*1.25,0,-1.6,10));const e=glow(0xffa040,2.6);e.position.set(s*1.25,0,-2.6);g.add(e);}
 const pk=new THREE.Group();pk.add(B(.9,.7,1.1,glowM(0xffd040,1.6),0,-.65,-.2));g.add(pk);const sh=new THREE.Mesh(new THREE.SphereGeometry(2.8,18,12),new THREE.MeshBasicMaterial({color:0xffb060,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));g.add(sh);
 g.userData.sh=sh;g.userData.mz.push(V3(0,0,-2.4));return g;}};
ENEMY.courier.upd=(e,d)=>{const p=e.pos,u=e.m.userData;e.m.rotation.z+=((e.bank||0)-e.m.rotation.z)*Math.min(1,d*5);u.sh.material.opacity*=Math.pow(.02,d);
 if(e.st===0){p.z-=72*d;p.x+=(e.tx-p.x)*d;if(p.z<=-72){e.st=1;e.t=0;e.jt=.8;e.tx=p.x;e.ty=p.y;e.mt=2.5;e.al=0;}}
 else{e.jt-=d;const aligned=Math.abs(P.x-p.x)<2&&Math.abs(P.y-p.y)<1.6;e.al=aligned?e.al+d:0;
  if(e.jt<=0||e.al>.55){e.jt=rnd(.9,1.5);e.al=0;e.tx=clamp(p.x+(Math.random()<.5?-1:1)*rnd(4,8),-10,10);e.ty=clamp(rnd(-2,5.5),-2.5,6);e.bank=clamp((e.tx-p.x)*.12,-.9,.9);SFX.whoosh&&SFX.whoosh(p.x);for(let k=0;k<6;k++)sparks.spawn(p.x,p.y,p.z-2,rnd(-3,3),rnd(-3,3),-8,1.2,.6,.2,.3,.7,1);}
  p.x+=(e.tx-p.x)*Math.min(1,d*3.2);p.y+=(e.ty-p.y)*Math.min(1,d*2.6);
  const ez=e.esc?-260:(Math.sin(e.t*.5)>.6?-112:-74);p.z+=(ez-p.z)*Math.min(1,d*(e.esc?1.2:.8));
  e.mt-=d;if(e.mt<=0&&!e.esc){e.mt=rnd(2.4,3.4);const mm=addEnemy('mine',p.x,p.y,p.z+1.5,{scale:1.05});if(mm){mm.vz=22;}}
  if(!e.esc)fire.spawn(p.x,p.y,p.z-2.6,0,0,-12,1,.55,.2,.3,.8,0);}};
function m68Courier(m){const e=addEnemy('courier',clamp(P.x+rnd(-3,3),-8,8),clamp(P.y+2,-1,5),20,{from:'back',scale:1.3});if(!e)return;
 const want=Math.max(e.max,(window.__armada.sc65?window.__armada.sc65.dps:0)*7);e.hp=e.max=want;e.tx=rnd(-6,6);e.msn68=true;m.tgt=e;
 toast('적 연락선이 머리 위로 지나간다 — 놓치지 마라!',true);SFX.whoosh&&SFX.whoosh(0);
 const tg=$('m68tag');tg.style.setProperty('--c','#ffb060');tg.querySelector('span').textContent=T68('➤ 표적');tg.style.display='block';}
{const _dt=damageTarget;damageTarget=function(t,dmg){if(t&&t.type==='courier'&&t.alive){const u=t.m.userData;if(u.sh)u.sh.material.opacity=.35;}return _dt.apply(this,arguments);};}
/* ---------- 수송선 ---------- */
ENEMY.transport={r:3,hp:34,score:1400,xp:12,build(){const g=E0(),Mt=bossMat(0x4a4436,0xffb060);
 g.add(B(5.4,2,2.4,Mt.D,0,0,0,0,0,0,3));for(let k=0;k<3;k++){g.add(B(1.5,1.5,2.1,Mt.H,-1.8+k*1.8,1.6,0));g.add(B(1.3,.08,.05,Mt.G,-1.8+k*1.8,1.7,1.07));}
 g.add(B(1.6,1.2,2,Mt.H,3.2,.4,0));g.add(B(.9,.12,.05,glowM(0x9fe8ff,2),3.4,.7,1.02));for(const z of[-.8,.8]){const e=glow(0xffa050,2);e.position.set(-3.1,0,z);g.add(e);}
 g.userData.mz.push(V3(2,0,1.3));return g;}};
ENEMY.transport.upd=(e,d)=>{const p=e.pos;p.x+=e.dir*5*d;p.z+=(-96-p.z)*Math.min(1,d*.8);e.m.rotation.y=e.dir>0?0:PI;
 if(Math.abs(p.x)>30&&e.t>3){e.alive=false;scene.remove(e.m);if(run&&run.msn&&run.msn.type==='convoy'&&!run.msn.done){run.msn.esc++;feed(T68('수송선 이탈!'),'#ff8aa0');}}};
/* ---------- 진행 ---------- */
{const _ke=killEnemy;killEnemy=function(e,reward){const was=e&&e.alive;const r=_ke.apply(this,arguments);const m=run&&run.msn;
  if(was&&m&&!m.done){if(e.type==='courier'&&m.type==='chase'){m.n=1;const p=e.pos;for(let k=0;k<5;k++)explode(p.x+rnd(-2,2),p.y+rnd(-1,1),p.z+rnd(-2,2),2.2,[1,.6,.3],0xffa040);dropPickup(p.x,p.y,p.z,'P');dropPickup(p.x+1,p.y,p.z,'C');msnEnd(true);}
   else if(e.type==='transport'&&m.type==='convoy'){m.n++;feed(`${T68('수송선 격파')} ${m.n}/${m.goal}`,'#ffb060');dropPickup(e.pos.x,e.pos.y,e.pos.z,'C');}}return r;};}
{const _h=hurt;hurt=function(dmg){const s0=P.shield;const r=_h.apply(this,arguments);const m=run&&run.msn;if(m&&!m.done&&m.type==='nohit'&&m.t>(m.grace||0)&&P.shield<s0-.01){bwarn&&bwarn(T68('✖ 피격 — 무피격 돌파 실패'),'#ff4a6a');msnEnd(false);}return r;};}
function m68Tick(d){const m=run&&run.msn;const tg=$('m68tag');
 /* 두 번째 임무 */if(!m&&run&&run.msn2&&!boss&&!mid&&!bossDelay&&run.st>=run.msn2.at){const bt=(run.plan.find(e=>e.ev==='boss')||{t:99}).t;run.msn2=null;if(bt-run.st>22){run.msnPend={type:m68Pick(),at:1};}}
 if(!m||m.done){if(tg)tg.style.display='none';return;}
 /* 스테이지 시계 감속 + 보스 보류 */const nx=run.plan[run.pi];run.st-=d*.45;if(nx&&nx.ev==='boss'&&run.st>nx.t-1.5)run.st=nx.t-1.5;
 if(m.phase==='call'){m.t=0;msnHud();return;}
 const left=m.lim-m.t;const s=Math.ceil(left);if(left<=10&&s!==M68.tick&&!['nohit','escort','sos'].includes(m.type)){M68.tick=s;SFX.commBlip?SFX.commBlip():SFX.hit&&SFX.hit();}
 if(m.type==='sos'&&m.ship){const g=m.ship,pp=g.position;pp.z+=((m.t<3?-27:-27)-pp.z)*Math.min(1,d*.9);pp.x+=((-7+Math.sin(m.t*.35)*4)-pp.x)*Math.min(1,d*1.2);pp.y=-3.4+Math.sin(m.t*.7)*1;g.rotation.z=Math.sin(m.t*.35)*.08;
  for(const b of m.blink)b.material.opacity=Math.sin(clock*7+(b===m.blink[0]?0:3))>.4?1:.1;
  for(const b of ebs){if(!b.on)continue;const q=b.s.position;if(Math.abs(q.z-pp.z)<5&&Math.abs(q.x-pp.x)<3&&Math.abs(q.y-pp.y)<1.8){b.on=false;b.s.visible=false;m.hp-=3.2;sparks.spawn(q.x,q.y,q.z,0,3,0,1.6,.8,.4,.3,.6,1);if(Math.random()<.3)explode(q.x,q.y,q.z,.8,[1,.6,.3],0xffa060);}}
  m.spT-=d;if(m.spT<=0){m.spT=rnd(4.5,5.8);const n=2+Math.min(3,stage);for(let k=0;k<n;k++){const e=addEnemy(Math.random()<.35?'missileer':'fighter',clamp(pp.x+rnd(-6,10),-11,11),rnd(-1,5),-215-k*6,{hold:rnd(-62,-46)});if(e)e.raid=1;}feed(T68('해적 편대 접근 — 여객선을 노린다!'),'#ff8aa0');}
  if(Math.random()<d*1.6){const L=enemies.filter(x=>x.alive&&x.raid&&x.pos.z<-30&&x.pos.z>-95);if(L.length){const e=pick(L);aimAt(e.pos,pp.x,pp.y+.3,19,'e');}}
  if(m.hp<=0){explode(pp.x,pp.y,pp.z,4,[1,.5,.3],0xff6a40);msnEnd(false);return;}
  if(m.t>=m.lim){m.n=1;const sh=m.ship;m.ship=null;let k=0;const iv=setInterval(()=>{k++;sh.scale.z=.75*(1+k*.4);sh.position.z-=k*3;if(k>12){clearInterval(iv);scene.remove(sh);flare(sh.position.x,sh.position.y,sh.position.z,40,0x9fe8ff,.6);}},30);
   m68Comm(['여기는 「아우로라」… 편대장님, 정말 감사합니다!','승객 전원 무사합니다 — 이 은혜는 잊지 않겠습니다!'],null);msnEnd(true);return;}}
 if(m.type==='chase'){const e=m.tgt;if(!e||!e.alive){if(!m.done&&e&&!e.alive&&m.n<1){msnEnd(false);}return;}if(left<=0&&!e.esc){e.esc=true;feed(T68('도주선이 도약한다…'),'#ff8aa0');setTimeout(()=>{if(e.alive){e.alive=false;scene.remove(e.m);}if(run&&run.msn===m&&!m.done)msnEnd(false);},1200);}}
 if(m.type==='nohit'){m.spT-=d;if(m.spT<=0){m.spT=rnd(2.6,3.4);W[pick(['rammers','fighterV','missileers','intercept'])]();}if(m.t>=m.lim){m.n=1;msnEnd(true);return;}}
 if(m.type==='convoy'){m.spT-=d;if(m.spT<=0&&m.sp<4||m.sp===undefined){m.sp=(m.sp||0)+1;m.spT=5;const dir=m.sp%2?1:-1;const e=addEnemy('transport',-dir*29,rnd(-1,4.5),-120,{scale:1.25});if(e){e.dir=dir;const mk=glow(0xffb060,4,.8,true);mk.position.y=3.4;e.m.add(mk);}for(let k=0;k<2;k++)addEnemy('interceptor',-dir*24,rnd(-2,5),-110-k*5,{hold:-55});}
  if(m.n>=m.goal){msnEnd(true);return;}if(m.esc>4-m.goal){msnEnd(false);return;}}
 if(m.type==='jammer'){if(m.n>=m.goal){msnEnd(true);return;}m.spT-=d;if(m.spT<=0){m.spT=rnd(5,6.5);W[pick(['fighterV','intercept','missileers'])]();}}
 if(m.type==='pods'){m.spT-=d;if(m.spT<=0&&m.sp<5){m.sp++;m.spT=rnd(4.2,5.4);m68Pod(m);}
  for(let i=m.objs.length-1;i>=0;i--){const o=m.objs[i];if(o.k!=='pod')continue;const q=o.g.position;q.z+=(sector&&sector.spd||1)*13*d;q.x+=Math.sin(clock*.6+o.ph)*d*.8;o.g.rotation.x+=d*.7;o.g.rotation.z+=d*.4;o.bl.material.opacity=Math.sin(clock*8+o.ph)>0?1:.2;
   if(Math.abs(q.z)<2.4&&Math.abs(q.x-P.x)<2.4&&Math.abs(q.y-P.y)<2.2){m.n++;scene.remove(o.g);m.objs.splice(i,1);SFX.pick&&SFX.pick();ring(q.x,q.y,0,2.6,0x5ff4ff,.5);pop(q.x,q.y+1.2,0,`${T68('포드 회수')} ${m.n}/${m.goal}`,'#5ff4ff');continue;}
   if(q.z>6){m.lost++;scene.remove(o.g);m.objs.splice(i,1);feed(T68('탈출 포드를 놓쳤다!'),'#ff8aa0');}}
  if(m.n>=m.goal){msnEnd(true);return;}if(m.lost>5-m.goal){msnEnd(false);return;}}
 msnHud();}
const camera3=cam;
function m68Tag(){const m=run&&run.msn,tg=$('m68tag');if(!tg)return;let p=null;if(m&&!m.done){if(m.type==='sos'&&m.ship)p=m.ship.position;else if(m.type==='chase'&&m.tgt&&m.tgt.alive)p=m.tgt.pos;}
 if(!p||!camera3){tg.style.display='none';return;}_v.copy(p);_v.y+=m.type==='sos'?2.8:2.4;_v.project(camera3);if(_v.z>1){tg.style.display='none';return;}tg.style.display='block';tg.style.left=((_v.x*.5+.5)*innerWidth)+'px';tg.style.top=((-_v.y*.5+.5)*innerHeight)+'px';
 const f=m.type==='sos'?Math.max(0,m.hp)/100:m.tgt.hp/m.tgt.max;tg.querySelector('b').style.width=(f*100)+'%';}
{const _mt=msnTick;msnTick=function(d){const m0=run&&run.msn;if(m0&&M68NEW.includes(m0.type)){   if(!m0.done){if(m0.phase!=='call')m0.t+=d;m68Tick(d);if(run.msn&&!run.msn.done&&m0.t>=m0.lim&&['convoy','jammer','pods'].includes(m0.type))msnEnd(false);}else m68Tick(d);
   return;}
  /* 기존 임무: 보스가 오면 실패하던 규칙 대신 보스를 보류 */const r=_mt.apply(this,arguments);m68Tick(d);return r;};}
/* 완료 처리: 보수 표시 */
msnEnd=(function(_me){return function(ok){const m=run&&run.msn;if(!m||m.done)return;const [sc,cr]=m68Rw(m.type);
  if(m.type==='escort'||M68NEW.includes(m.type)){/* 공통 보수는 기존 함수가 2500·60 기준으로 줌 → 차액 지급 */}
  _me.call(this,ok);if(ok){const base=2500*(stage||1),bc=60*(stage||1);addScore(Math.max(0,sc-base));run.bonusCred=(run.bonusCred||0)+Math.max(0,cr-bc);run.coins+=Math.round(cr*.5);
   m68Intro('MISSION COMPLETE','✔  '+T68(MSN[m.type].n),T68('임무 성공 — 보수가 지급되었다'),'#5aff8a',`<span>크레딧 <b>+${cr}</b></span><span>즉시 지급 <b>+${Math.round(cr*.5)}</b></span><span>점수 <b>+${sc.toLocaleString()}</b></span><span>실드 <b>+25%</b></span>`);}
  else m68Intro('MISSION FAILED','✖  '+T68(MSN[m.type].n),T68('임무 실패 — 보수 없음'),'#ff4a6a','');
  const el=$('m68i');el.classList.add('res');if(m.tgt&&m.tgt.alive&&!ok){}$('m68tag').style.display='none';if(m.ship&&ok&&m.type==='sos'){}
  setTimeout(()=>{if(!run||!run.msn)msnHud();},3100);msnHud();};})(msnEnd);
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);if(play)m68Tag();};}
{const _cw=clearWorld;clearWorld=function(){const m=run&&run.msn;if(m&&m.ship){scene.remove(m.ship);m.ship=null;}$('m68c').classList.remove('on');$('m68tag').style.display='none';$('m68').classList.remove('on');return _cw.apply(this,arguments);};}
/* ---------- 재밍 탑 ---------- */
ENEMY.jammer={r:2.6,hp:26,score:1200,xp:10,build(){const g=E0(),Mt=bossMat(0x3a2a2e,0xff4a4a);
 g.add(Cy(.6,1.1,4.2,Mt.D,0,0,0,8));g.add(Cy(1.4,1.4,.4,Mt.H,0,-2.1,0,10));g.add(mesh(GEO.sph,Mt.G,0,2.4,0,0,0,0,.55));
 const dish=new THREE.Group();dish.position.y=1.6;dish.add(mesh(new THREE.SphereGeometry(1.3,14,8,0,TAU,0,PI*.32),Mt.H,0,0,0,-PI/2,0,0));dish.add(Cz(.04,.04,1.4,Mt.G,0,0,.7,6));g.add(dish);
 for(let k=0;k<3;k++){const a=k/3*TAU;g.add(B(.2,3,.2,Mt.D,Math.cos(a)*1.1,-.8,Math.sin(a)*1.1,0,0,0));}
 const rg=new THREE.Mesh(new THREE.TorusGeometry(1,.06,6,40),new THREE.MeshBasicMaterial({color:0xff4050,transparent:true,opacity:.6,blending:THREE.AdditiveBlending,depthWrite:false}));g.add(rg);
 g.userData.dish=dish;g.userData.rg=rg;return g;}};
ENEMY.jammer.upd=(e,d)=>{const p=e.pos,u=e.m.userData;if(e.st===0){p.z+=40*d;if(p.z>=e.hold){e.st=1;e.t=0;}}else{p.x=e.x0+Math.sin(e.t*.4+e.ph)*1.5;p.y=e.y0+Math.sin(e.t*.7+e.ph)*.6;if(!(run&&run.msn&&run.msn.type==='jammer'&&!run.msn.done))p.z+=30*d;}
 u.dish.rotation.y+=d*1.6;const k=(e.t*.8)%1;u.rg.scale.setScalar(1+k*6);u.rg.material.opacity=.6*(1-k);};
function m68Jammers(m){for(let i=0;i<3;i++){const e=addEnemy('jammer',-8+i*8+rnd(-1.5,1.5),rnd(.5,4.5),-230-i*10,{hold:-88-i*4,ph:i*2,scale:1.25});if(e){e.hp=e.max=Math.max(e.max,(window.__armada.sc65?window.__armada.sc65.dps:0)*2.2);e.msnT=1;}}
 toast('재밍 탑 3기 — 붉은 파동을 내뿜는 탑을 부숴라!',true);}
/* ---------- 탈출 포드 ---------- */
const POD68={hull:hullMat(0xe8ecf2,TX_CAP,{m:.4,r:.35}),win:glowM(0x7fe8ff,2.4)};
function m68Pod(m){const g=new THREE.Group();g.add(mesh(GEO.sph,POD68.hull,0,0,0,0,0,0,[.9,.9,1.2]));g.add(mesh(GEO.sph,POD68.win,0,.35,.55,0,0,0,[.4,.25,.35]));g.add(Cz(.35,.5,.6,POD68.hull,0,0,-1.1,10));
 const bl=glow(0xff4050,1.4,1,true);bl.position.set(0,.95,0);g.add(bl);const halo=glow(0x5ff4ff,4.5,.35,true);g.add(halo);g.position.set(rnd(-10,10),rnd(-2,5.5),-150);scene.add(g);m.objs.push({g,k:'pod',bl,ph:rnd(0,6)});}
{const _ke2=killEnemy;killEnemy=function(e){const was=e&&e.alive;const r=_ke2.apply(this,arguments);const m=run&&run.msn;if(was&&m&&!m.done&&m.type==='jammer'&&e.type==='jammer'){m.n++;feed(`${T68('재밍 탑 파괴')} ${m.n}/${m.goal}`,'#ff6a6a');shake(.3);}return r;};}
/* ---------- 목표 식별: 보호 / 파괴 / 회수 / 접근 유지 ---------- */
const MK68={protect:{c:'#5aff9a',t:'보호',i:'🛡'},destroy:{c:'#ff4a5a',t:'파괴',i:'✖'},collect:{c:'#5ff4ff',t:'회수',i:'◎'},hold:{c:'#ffd040',t:'접근 유지',i:'⌖'}};
const VB68={hunt:['destroy','정예 적기 (노란 표지)'],supply:['collect','보급 캡슐 — 닿으면 회수'],escort:['protect','아군 수송선'],sat:['hold','손상된 위성 — 가까이 머물러 복구'],sos:['protect','민간 여객선 「아우로라」'],chase:['destroy','적 연락선'],nohit:['survive','적 공격 전부'],convoy:['destroy','적 수송선'],jammer:['destroy','재밍 탑'],pods:['collect','탈출 포드 — 닿으면 회수']};
{const st=document.createElement('style');st.textContent=`#m68mk{position:fixed;inset:0;pointer-events:none;z-index:8}
.mk68{position:absolute;transform:translate(-50%,-50%);--c:#fff}.mk68 .br{position:absolute;left:50%;top:50%;width:var(--s,54px);height:var(--s,54px);transform:translate(-50%,-50%)}
.mk68 .br i{position:absolute;width:12px;height:12px;border:2.5px solid var(--c);filter:drop-shadow(0 0 4px var(--c))}.mk68 .br i:nth-child(1){left:0;top:0;border-right:0;border-bottom:0}.mk68 .br i:nth-child(2){right:0;top:0;border-left:0;border-bottom:0}.mk68 .br i:nth-child(3){left:0;bottom:0;border-right:0;border-top:0}.mk68 .br i:nth-child(4){right:0;bottom:0;border-left:0;border-top:0}
.mk68.destroy .br{animation:mk68s 2.4s linear infinite}.mk68.destroy .br::after{content:"";position:absolute;left:50%;top:50%;width:6px;height:6px;margin:-3px;border-radius:50%;background:var(--c);box-shadow:0 0 8px var(--c)}
@keyframes mk68s{to{transform:translate(-50%,-50%) rotate(360deg)}}.mk68.protect .br{border:2px solid var(--c);border-radius:50%;box-shadow:0 0 12px var(--c),inset 0 0 12px var(--c);animation:mk68p 1.4s ease-in-out infinite}.mk68.protect .br i{display:none}
@keyframes mk68p{50%{opacity:.55;transform:translate(-50%,-50%) scale(1.08)}}.mk68.collect .br{transform:translate(-50%,-50%) rotate(45deg)}.mk68.collect .br i{width:9px;height:9px}
.mk68 .lb{position:absolute;left:50%;bottom:calc(var(--s,54px)/2 + 6px);transform:translateX(-50%);white-space:nowrap;font:800 12.5px "Noto Sans KR",sans-serif;letter-spacing:.06em;color:#071018;background:var(--c);padding:1px 7px 2px;clip-path:polygon(6px 0,100% 0,calc(100% - 6px) 100%,0 100%)}
.mk68 .hp{position:absolute;left:50%;top:calc(var(--s,54px)/2 + 6px);transform:translateX(-50%);width:56px;height:4px;background:rgba(0,0,0,.6);outline:1px solid rgba(255,255,255,.25)}.mk68 .hp b{display:block;height:100%;background:var(--c)}
.mk68 .ds{position:absolute;left:50%;top:calc(var(--s,54px)/2 + 13px);transform:translateX(-50%);font:700 10px "Chakra Petch",monospace;color:var(--c);text-shadow:0 0 4px #000}
.mk68.edge .br,.mk68.edge .hp,.mk68.edge .ds{display:none}.mk68.edge .ar{display:block}.mk68 .ar{display:none;position:absolute;left:50%;top:50%;width:0;height:0;border:11px solid transparent;border-left:18px solid var(--c);transform:translate(-30%,-50%) rotate(var(--a,0deg));transform-origin:30% 50%;filter:drop-shadow(0 0 5px var(--c))}
.mk68.edge .lb{bottom:16px}
#m68 .vb{display:flex;gap:6px;align-items:center;margin-top:5px}#m68 .vb b{font:800 11px "Noto Sans KR",sans-serif;color:#071018;background:var(--vc,#ffd040);padding:1px 7px 2px;letter-spacing:.06em;clip-path:polygon(5px 0,100% 0,calc(100% - 5px) 100%,0 100%);white-space:nowrap}#m68 .vb span{font-weight:700;font-size:12px;color:#eef6ff}
#m68i .vb{display:inline-flex;gap:8px;align-items:center;margin-top:8px}#m68i .vb b{font:900 13px "Noto Sans KR",sans-serif;color:#071018;background:var(--vc,#ffd040);padding:2px 10px 3px;letter-spacing:.08em;clip-path:polygon(7px 0,100% 0,calc(100% - 7px) 100%,0 100%)}#m68i .vb span{font-weight:800;font-size:15px;color:#fff}`;document.head.appendChild(st);
 document.body.insertAdjacentHTML('beforeend','<div id="m68mk"></div>');$('m68').querySelector('.d').insertAdjacentHTML('afterend','<div class="vb"><b></b><span></span></div>');$('m68i').querySelector('.d').insertAdjacentHTML('afterend','<div class="vb"><b></b><span></span></div>');}
function vb68(el,type){const v=VB68[type];if(!v)return;const k=v[0],M=k==='survive'?{c:'#c08aff',t:'버텨라',i:'⏱'}:MK68[k];const box=el.querySelector('.vb');box.style.setProperty('--vc',M.c);box.querySelector('b').textContent=M.i+' '+T68(k==='survive'?'버텨라':M.t==='보호'?'지켜라':M.t==='파괴'?'파괴하라':M.t==='회수'?'회수하라':'접근 유지');box.querySelector('span').textContent=T68(v[1]);}
{const _mb=m68Brief;m68Brief=function(m){_mb(m);vb68($('m68i'),m.type);$('m68i').querySelector('.vb').style.display='inline-flex';};}
{const _mh=msnHud;msnHud=function(){_mh();const m=run&&run.msn;if(m)vb68($('m68'),m.type);};}
{const _mi=m68Intro;m68Intro=function(k){_mi.apply(this,arguments);const v=$('m68i').querySelector('.vb');if(v&&k!=='◆ NEW MISSION ◆')v.style.display='none';};}
const MK68P=[];function mk68El(i){let e=MK68P[i];if(!e){e=document.createElement('div');e.innerHTML='<div class="br"><i></i><i></i><i></i><i></i></div><div class="ar"></div><div class="lb"></div><div class="hp"><b></b></div><div class="ds"></div>';$('m68mk').appendChild(e);MK68P[i]=e;}return e;}
function mk68Targets(){const m=run&&run.msn,L=[];if(!m||m.done||m.phase==='call')return L;
 if(m.type==='escort'||m.type==='sos'){if(m.ship)L.push({p:m.ship.position,k:'protect',hp:Math.max(0,m.hp)/100,s:m.type==='sos'?110:80,dy:0});}
 else if(m.type==='chase'){if(m.tgt&&m.tgt.alive)L.push({p:m.tgt.pos,k:'destroy',hp:m.tgt.hp/m.tgt.max,s:70});}
 else if(m.type==='hunt'||m.type==='convoy'||m.type==='jammer'){const want=m.type==='hunt'?(e=>e.msn):m.type==='convoy'?(e=>e.type==='transport'):(e=>e.type==='jammer');for(const e of enemies)if(e.alive&&want(e))L.push({p:e.pos,k:'destroy',hp:e.hp/e.max,s:m.type==='hunt'?58:80});}
 else if(m.type==='supply'||m.type==='pods'){for(const o of m.objs)if(o.k==='cap'||o.k==='pod')L.push({p:o.g.position,k:'collect',s:46});}
 else if(m.type==='sat'){for(const o of m.objs)if(o.k==='sat')L.push({p:o.g.position,k:'hold',hp:o.prog/(o.hold||7),s:80});}
 return L;}
function mk68Draw(){const L=mk68Targets(),W=innerWidth,H=innerHeight;let i=0;for(const t of L.slice(0,8)){const e=mk68El(i++);const M=MK68[t.k];_v.copy(t.p);_v.project(cam);let x=(_v.x*.5+.5)*W,y=(-_v.y*.5+.5)*H;const behind=_v.z>1;const pad=34;
  let edge=behind||x<pad||x>W-pad||y<70||y>H-pad;if(behind){x=W-x;y=H-y;}
  if(edge){const cx=W/2,cy=H/2;let dx=x-cx,dy=y-cy;if(behind&&Math.abs(dx)<1&&Math.abs(dy)<1)dy=1;const k=Math.min((cx-pad)/Math.abs(dx||1e-3),(cy-pad-30)/Math.abs(dy||1e-3));x=cx+dx*k;y=cy+dy*k;e.style.setProperty('--a',Math.atan2(dy,dx)+'rad');}
  e.className='mk68 '+t.k+(edge?' edge':'');e.style.setProperty('--c',M.c);const dist=Math.max(0,-t.p.z);const sc=clamp(t.s*(40/Math.max(18,dist)),34,t.s*1.6);e.style.setProperty('--s',sc+'px');e.style.left=x+'px';e.style.top=y+'px';e.style.display='block';
  e.querySelector('.lb').textContent=M.i+' '+T68(M.t);const hp=e.querySelector('.hp');if(t.hp!==undefined){hp.style.display='';hp.firstChild.style.width=(clamp(t.hp,0,1)*100)+'%';}else hp.style.display='none';e.querySelector('.ds').textContent=dist>8?(dist*.12).toFixed(1)+' km':'';}
 for(;i<MK68P.length;i++)if(MK68P[i])MK68P[i].style.display='none';}
m68Tag=function(){const tg=$('m68tag');if(tg)tg.style.display='none';if(state==='play')mk68Draw();else for(const e of MK68P)if(e)e.style.display='none';};
{const _cw2=clearWorld;clearWorld=function(){for(const e of MK68P)if(e)e.style.display='none';return _cw2.apply(this,arguments);};}
window.__armada.m68={M68,m68Brief};
