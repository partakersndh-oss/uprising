/* v24.0 — 폭탄 화면 효과 · 대사 변주/짧은 통신 · 스토리 11~13장 · 구조 임무 SOS 연출 · 링 통과 보상 · 스테이지별 차단벽 · 후원 상품 */
'use strict';
const V24={vi:{},ring:{n:0,t:0}};
const v24Key=()=>{try{return Object.keys(SECTORS).find(k=>SECTORS[k]===sector)||'';}catch(e){return'';}};
const v24Fast=()=>{const k=v24Key();return k==='hyper'||k==='vortex'||k==='jet'||(typeof BOOST!=='undefined'&&BOOST.on);};
/* ================= 1. 폭탄 화면 효과 ================= */
(function(){const st=document.createElement('style');st.textContent=`
#bmW{position:fixed;inset:0;z-index:9;pointer-events:none;opacity:0}#bmF{position:fixed;inset:0;z-index:9;pointer-events:none;opacity:0;background:radial-gradient(circle at var(--x,50%) var(--y,60%),rgba(255,250,235,.95),rgba(255,190,110,.5) 30%,rgba(255,120,40,0) 70%)}
#rgC{position:fixed;left:50%;top:24%;z-index:8;pointer-events:none;transform:translate(-50%,0);text-align:center;font-family:"Chakra Petch","Noto Sans KR",sans-serif;opacity:0}
#rgC.on{animation:rgIn .9s ease both}@keyframes rgIn{0%{opacity:0;transform:translate(-50%,10px) scale(.6)}14%{opacity:1;transform:translate(-50%,0) scale(1.18)}26%{transform:translate(-50%,0) scale(1)}78%{opacity:1}100%{opacity:0;transform:translate(-50%,-14px) scale(1)}}
#rgC b{display:block;font-weight:800;font-size:clamp(26px,4vw,48px);letter-spacing:.08em;color:#ffd760;text-shadow:0 0 22px rgba(255,180,40,.9)}#rgC span{display:block;font:700 clamp(12px,1.4vw,17px) "Noto Sans KR",sans-serif;color:#fff2c8;margin-top:2px}
#rgC.pf b{color:#7ffff0;text-shadow:0 0 26px rgba(80,255,230,.95)}
body.cine:before,body.cine:after{content:"";position:fixed;left:0;right:0;height:8vh;background:#000;z-index:8;pointer-events:none;animation:cnIn .5s ease both}body.cine:before{top:0}body.cine:after{bottom:0;animation-name:cnIn2}
@keyframes cnIn{from{transform:translateY(-100%)}to{transform:none}}@keyframes cnIn2{from{transform:translateY(100%)}to{transform:none}}
#sosW{position:fixed;left:50%;top:11vh;z-index:9;pointer-events:none;transform:translateX(-50%);padding:10px 22px 12px;background:rgba(30,4,8,.78);border:1px solid rgba(255,80,90,.6);border-left:3px solid #ff5060;clip-path:polygon(0 0,calc(100% - 12px) 0,100% 12px,100% 100%,12px 100%,0 calc(100% - 12px));font-family:"Chakra Petch",ui-monospace,monospace;color:#ffd0d4;text-align:center;opacity:0;transition:opacity .35s}
#sosW.on{opacity:1}#sosW b{display:block;font-size:clamp(20px,2.6vw,32px);letter-spacing:.5em;color:#ff6070;text-shadow:0 0 16px rgba(255,60,80,.9);animation:sosB .9s steps(2) infinite}@keyframes sosB{50%{opacity:.35}}
#sosW i{font-style:normal;display:block;font-size:11px;letter-spacing:.3em;color:#ff9aa4;margin-top:2px}#sosW u{text-decoration:none;display:block;font:600 12.5px "Noto Sans KR",sans-serif;color:#ffe4e6;margin-top:5px;letter-spacing:.02em}
.vipB{margin:12px 0 4px;padding:12px 14px;border:1px solid rgba(255,215,96,.5);border-left:3px solid #ffd760;background:linear-gradient(100deg,rgba(60,40,6,.5),rgba(10,8,20,.6));clip-path:polygon(0 0,calc(100% - 12px) 0,100% 12px,100% 100%,12px 100%,0 calc(100% - 12px));font-family:"Noto Sans KR",sans-serif}
.vipB h4{margin:0;font:800 15px "Chakra Petch","Noto Sans KR",sans-serif;letter-spacing:.1em;color:#ffd760}.vipB p{margin:5px 0 0;font-size:12.5px;line-height:1.5;color:#e6dcc4}.vipB .bar{height:5px;background:rgba(255,255,255,.12);margin-top:8px}.vipB .bar b{display:block;height:100%;background:#ffd760;box-shadow:0 0 8px #ffd760}
#cmP.vip{box-shadow:none}#cmP.vip .pf img{border-color:#ffd760}`;document.head.appendChild(st);
 for(const id of['bmW','bmF','rgC','sosW']){const e=document.createElement('div');e.id=id;document.body.appendChild(e);}})();
{const _bm=bomb;bomb=function(){const can=state==='play'&&P.alive&&P.bombs>0;const r=_bm.apply(this,arguments);if(!can)return r;try{
   const v=new THREE.Vector3(P.x,P.y,0).project(cam),X=(v.x*.5+.5)*100,Y=(-v.y*.5+.5)*100;const F=$('bmF'),W=$('bmW');F.style.setProperty('--x',X+'%');F.style.setProperty('--y',Y+'%');
   /* 섬광 → 두 겹 충격파가 화면 끝까지 → 색 번짐과 큰 흔들림 */F.style.transition='none';F.style.opacity='.6';requestAnimationFrame(()=>{F.style.transition='opacity .5s ease-out';F.style.opacity='0';});
   const t0=performance.now();const step=()=>{const k=(performance.now()-t0)/700;if(k>=1){W.style.opacity='0';return;}const e=1-Math.pow(1-k,3),r1=e*135,r2=Math.max(0,e-.16)*135;
    W.style.opacity=String(1-k*k);W.style.background=`radial-gradient(circle at ${X}% ${Y}%,transparent ${Math.max(0,r1-7)}vmax,rgba(255,235,190,.55) ${Math.max(0,r1-1.6)}vmax,rgba(255,255,255,.95) ${r1}vmax,transparent ${r1+1.2}vmax),radial-gradient(circle at ${X}% ${Y}%,transparent ${Math.max(0,r2-4)}vmax,rgba(255,150,60,.5) ${r2}vmax,transparent ${r2+.8}vmax)`;requestAnimationFrame(step);};step();
   flashA=Math.max(flashA,.3);caKick=Math.max(caKick,.06);shake(1.7);if(typeof fovKick!=='undefined')fovKick=Math.max(fovKick,11);setTimeout(()=>{try{if(state==='play'){shake(.8);caKick=Math.max(caKick,.03);}}catch(e){}},230);
  }catch(e){}return r;};}
/* ================= 2. 대사 변주 + 빠른 스테이지의 짧은 통신 ================= */
const bn=()=>{try{return tr(boss.def.name);}catch(e){return'';}};
const idaJ=w=>{const t=String(w||'').replace(/[」』"')\]\s]+$/,'');const c=t.charCodeAt(t.length-1);const bat=c>=0xAC00&&c<=0xD7A3?(c-0xAC00)%28!==0:/[0-9LMNRlmnr]$/.test(t);return w+(bat?'이다':'다');};
const CMV={
 brief2:[()=>['raven','base',[`다음 구역은 ${idaJ(tr(sector.name))}. 숨은 골랐나? 전진한다.`,`Next zone: ${tr(sector.name)}. Caught your breath? We move.`]],()=>['raven','command',[`${tr(sector.name)} 진입. 여기서부터는 지도가 믿을 게 못 된다. 눈으로 확인하라.`,`Entering ${tr(sector.name)}. The charts are no use from here. Trust your eyes.`]],()=>['aria','focus',[`${tr(sector.name)}에 진입합니다. 항로 계산은 끝냈습니다. 조종사님은 비행만 하시면 됩니다.`,`Entering ${tr(sector.name)}. The course is plotted. All you need to do is fly, pilot.`]]],
 boss_in:[()=>['raven','command',[`${bn()} 포착. 물러설 곳은 없다. 여기서 끝낸다!`,`${bn()} sighted. There is nowhere to fall back to. We end it here!`]],()=>['raven','resolve',[`${idaJ(bn())}. 저 배에도 한때는 이름을 불러 줄 승무원이 있었겠지. 정확하게 멈춰 세워라.`,`That is ${bn()}. She had a crew to answer her roll call once. Stop her cleanly.`]],()=>['raven','anger',[`대형함 ${bn()} 접근! 전 함대, 흩어지지 마라. 내 신호에 맞춰 쏜다!`,`Capital ship ${bn()} inbound! All ships, stay tight. Fire on my mark!`]]],
 ph2:[()=>['aria','alert',['적함이 본색을 드러냅니다! 패턴이 달라져도 빈틈은 반드시 있습니다. 제가 찾겠습니다.','It is showing its true form! However the pattern changes, there is always a gap. I will find it.']],()=>['sera','alert',['동력 반응이 두 배로 뛰었어요! 지금부터가 진짜예요.','Its power reading just doubled! The real fight starts now.']]],
 core:[()=>['luna','joy',['포대가 다 날아갔어요! 코어가 훤히 보여요, 지금이에요!','The turrets are gone! The core\'s wide open — now!']],()=>['raven','command',['코어 노출. 전 화력 집중. 숨 쉴 틈을 주지 마라!','Core exposed. All fire on it. Give it no room to breathe!']]],
 low:[()=>['luna','worry',['실드가 깜빡거려요! 잠깐만 피해 다녀요, 제가 출력 끌어올릴게요!','Your shield is flickering! Just dodge for a bit — I\'m pushing power to it!']],()=>['aria','worry',['실드가 위험 수준입니다. 지금은 공격보다 회피입니다. 살아 계셔야 다음이 있습니다.','Shield at a dangerous level. Evasion over offense now. There is no next time unless you live.']],()=>['sera','alert',['피격 간격이 짧아지고 있어요. 호흡을 한 번 고르세요.','Your hits are coming closer together. Take one breath and reset.']]],
 wing:[()=>['aria','worry',['호위기가 연달아 떨어졌습니다. 남은 기체는 조종사님 뒤로 붙이겠습니다.','Escorts are dropping in a row. I will pull the rest in behind you.']],()=>['luna','worry',['호위 무인기가 또 떨어졌어요…! 남은 무인기라도 꼭 데리고 돌아와요!','Another escort drone is down...! Bring the rest of them home, please!']]],
 fork:[()=>['sera','doubt',['길이 갈라져요. 표지판을 믿을지 말지는… 통계상 반반이에요.','The road splits. Whether to trust the signs... statistically, fifty-fifty.']],()=>['aria','focus',['분기점입니다. 어느 쪽이든 제가 끝까지 안내하겠습니다.','A junction. Whichever you choose, I will guide you all the way.']]],
 mod:[()=>['luna','confident',['그 모듈, 제가 제일 아끼는 거예요. 잘 써 줘요!','That module\'s my favorite. Treat it well!']],()=>['luna','focus',['연결 끝! 배선이 좀 지저분한데, 성능은 진짜예요.','All hooked up! The wiring\'s messy, but the performance is real.']],()=>['sera','focus',['합리적인 선택이에요. 생존 확률이 3% 올랐어요.','A rational choice. Your survival odds just rose three percent.']]],
 fail:[()=>['aria','worry',['귀환 항로를 열었습니다. 무사히 돌아와 주셔서 다행입니다. 정말입니다.','Return course is open. I am glad you are coming back alive. Truly.']],()=>['luna','worry',['괜찮아요, 기체는 제가 고칠게요. 조종사님만 멀쩡하면 돼요!','It\'s okay, I\'ll fix the ship. As long as you\'re in one piece!']]]};
/* 빠른 스테이지용 한 줄 대화(성격이 드러나는 짧은 말) */
const TK_SHORT=[['luna','joy',['와아, 빠르다! 엔진 소리 최고!','Whoa, so fast! Listen to that engine!']],['aria','focus',['속도 양호합니다. 시선은 멀리 두세요.','Speed is good. Keep your eyes far ahead.']],['raven','base',['빠를수록 침착하라.','The faster you go, the calmer you stay.']],['sera','focus',['반응 시간 0.2초. 훌륭해요.','Reaction time 0.2 seconds. Excellent.']],
 ['luna','worry',['긁지 마요, 어제 칠했어요!','Don\'t scratch it — I painted that yesterday!']],['aria','smile',['좋습니다. 그대로 가세요.','Good. Hold that line.']],['raven','resolve',['멈추지 마라.','Do not stop.']],['sera','doubt',['이 속도면 생각보다 반사네요.','At this speed it is reflex, not thought.']],
 ['luna','confident',['제가 고친 엔진이에요, 믿어요!','I fixed that engine. Trust it!']],['aria','worry',['물 드실 시간은 없겠군요. 나중에 꼭 드세요.','No time for water, I see. Please drink later.']],['daniel','joy',['우와, 지나가는 거 봤어요! 화이팅!','Whoa, I saw you blast past! Go get \'em!']],['elena','smile',['무사히만 지나가요.','Just pass through safely.']]];
function v24Short(t){const s=cmT(t);const m=s.match(/^[^.!?…]*[.!?…]+/);return m&&m[0].length<s.length&&m[0].length>=6?m[0].trim():s;}
{const _say=cmSay;cmSay=function(id,who,text,o={}){try{const V=CMV[id];if(V&&!o.mission&&!o.crit){const n=V.length+1,i=(V24.vi[id]=((V24.vi[id]??rint(n))+1)%n);if(i>0){const a=V[i-1]();who=a[0];o=Object.assign({},o,{ex:a[1]});text=a[2];}}
   if(v24Fast()&&!o.mission&&!o.story&&!o.crit){const s=v24Short(text);if(s!==cmT(text)){text=s;o=Object.assign({},o,{dur:Math.min(o.dur||3,2.2)});}else o=Object.assign({},o,{dur:Math.min(o.dur||3,2.6)});}}catch(e){}
  return _say.call(this,id,who,text,o);};}
try{const _tn=tkNext;tkNext=function(){if(v24Fast()){const c=cmSave();c.ts=Array.isArray(c.ts)?c.ts:[];let pool=TK_SHORT.map((_,i)=>i).filter(i=>!c.ts.includes(i));if(!pool.length){c.ts=[];pool=TK_SHORT.map((_,i)=>i);}const i=pick(pool);c.ts.push(i);const l=TK_SHORT[i];cmSay('ts_'+i+'_'+Math.round(clock),l[0],l[2],{pri:2,dur:2.2,ex:l[1],cat:'talk',cd:1});return-1;}return _tn.apply(this,arguments);};window.__armada.tk.tkNext=tkNext;}catch(e){}
/* ================= 3. 스토리 11~13장 (사건의 지평선 · 기함 「등불」) ================= */
CM_FLAGS.push(
{k:'f11',t:['관문 앞에서','Before the Gate'],
 L:[['sera','alert',['사건의 지평선이에요. 관문은 저 불타는 원반 한가운데에 있어요. …이제는 계기 없이도 점호 소리가 들려요.','The event horizon. The Gate sits at the heart of that burning disk. ...I can hear the roll call now without instruments.']],
    ['raven','resolve',['31년 만이군. 전 함대, 내 뒤를 따르라.','Thirty-one years. All ships, on me.']]],
 g:['블랙홀의 강착 원반은 생각보다 조용했다. 빛이 휘어지는 가장자리에 관문이 떠 있었고, 그 앞에 배 한 척이 등을 보이고 서 있었다. 기함 「등불」. 31년 동안 한 번도 돌아보지 않은 배였다. 레이븐은 함교 창가에서 한참 동안 그 등을 바라봤다.',
    'The accretion disk was quieter than anyone expected. At the rim where light bends, the Gate hung open, and before it a single ship stood with her back to us. The flagship Lantern. For thirty-one years she had not once turned around. Raven watched that back from the bridge window for a long time.']},
{k:'f12',t:['등불','The Lantern'],
 L:[['raven','command',['기함 「등불」, 여기는 제7함대다. 교대하러 왔다. 포문을 닫아라.','Flagship Lantern, this is Seventh Fleet. We are here to relieve you. Close your gun ports.']],
    ['sera','focus',['응답이 와요. "교대 절차 — 기함을 정지시킬 것." …싸워서 멈춰 달라는 뜻이에요.','She answers. "Relief procedure — halt the flagship." ...She is asking us to stop her by force.']],
    ['aria','worry',['조종사님, 저 함선은 적이 아닙니다. 그래서 더 정확하게 쏴야 합니다. 부탁드립니다.','Pilot, that ship is not our enemy. That is why every shot must be exact. Please.']]],
 g:['「등불」은 스스로 멈출 수 없었다. 마지막 명령이 그것을 허락하지 않았기 때문이다. 대신 그녀는 교대 병력에게 절차를 알려 왔다. 나를 멈춰 세워라. 31년 전 제독이 직접 써 넣은 절차였다. 언젠가 누군가는 와 주리라 믿고서.',
    'Lantern could not stop herself. Her last order did not allow it. Instead she sent the relief force a procedure: halt me. The admiral had written it in by hand thirty-one years ago, trusting that someone would come one day.']},
{k:'f13',t:['교대 완료','Relieved'],
 L:[['sera','focus',['「등불」의 동력이 꺼져요. 마지막 전문이에요. "제1함대, 31년 근무 종료. 방어선을 인계한다."','Lantern is powering down. Her last message: "First Fleet. Thirty-one years of watch concluded. The line is yours."']],
    ['raven','resolve',['…인수했다. 수고했소, 제독.','...The line is received. Rest well, Admiral.']],
    ['luna','worry',['관문 저쪽에서 뭔가 움직여요. 이제 저걸 막는 게 우리 일이네요.','Something is moving on the far side of the Gate. So holding it back is our job now.']]],
 g:['「등불」의 항해등이 하나씩 꺼졌다. 4,012개의 이름을 부르던 목소리도 마지막 이름에서 멈췄다. 레이븐은 경례를 내리지 않았다. 관문 너머 어둠 속에서 31년 동안 막혀 있던 무언가가 처음으로 몸을 틀었다. 이제 방어선에는 우리가 서 있다. — 다음 장에서 계속',
    'Lantern\'s running lights went out one by one. The voice that had called 4,012 names stopped on the last. Raven did not lower his salute. In the dark beyond the Gate, something held back for thirty-one years shifted for the first time. The line is ours to hold now. — To be continued']});
for(const F of CM_FLAGS){if(!F.who){F.who=F.L[0][0];F.ex=F.L[0][1];F.x=F.L[0][2];}}
{const _st=cmStory;cmStory=function(ev){try{const f=cmSave().flags,k=v24Key();
   if(ev==='stage'&&k==='horizon'&&f.f10&&!f.f11)return void setTimeout(()=>{if(state==='play'&&!boss)cmFlag('f11');},9500);
   if(ev==='boss'&&boss&&boss.def.key==='lantern'&&f.f11&&!f.f12)return void setTimeout(()=>{if(boss)cmFlag('f12');},8500);
   if(ev==='bosskill'&&k==='horizon'&&f.f12&&!f.f13)return void cmFlag('f13');}catch(e){}return _st.apply(this,arguments);};}
/* ================= 4. 구조 임무: SOS 신호 연출 ================= */
function v24Sos(kind){try{const ko=cmKo(),W=$('sosW');const T={sos:[ko?'여객선 「아우로라」 · 승객 312명':'LINER AURORA · 312 PASSENGERS','121.5 MHz · MAYDAY'],escort:[ko?'수송선 「민들레」 · 의약품 수송':'TRANSPORT DANDELION · MEDICAL CARGO','243.0 MHz · ESCORT REQUEST'],pods:[ko?'탈출 포드 · 생존자 신호':'ESCAPE PODS · SURVIVOR BEACONS','406 MHz · BEACON']}[kind];if(!T)return;
  W.innerHTML=`<b>S O S</b><i>· · ·  — — —  · · ·　${T[1]}</i><u>${T[0]}</u>`;W.classList.add('on');document.body.classList.add('cine');try{slowmo(.5,.6);}catch(e){}
  if(AU.ctx&&!AU.muted){const t=AU.ctx.currentTime;[0,.14,.28,.5,.82,1.14,1.5,1.64,1.78].forEach((a,i)=>{try{vo('sine',880,880,i>2&&i<6?.26:.09,.05,{at:t+a,must:true});}catch(e){}});}
  setTimeout(()=>{W.classList.remove('on');document.body.classList.remove('cine');},4600);}catch(e){}}
{const _ms=msnStart;msnStart=function(type){const r=_ms.apply(this,arguments);if(type==='sos'||type==='escort'||type==='pods')v24Sos(type);return r;};}
{const _cw=clearWorld;clearWorld=function(){try{$('sosW').classList.remove('on');document.body.classList.remove('cine');$('rgC').classList.remove('on','pf');}catch(e){}return _cw.apply(this,arguments);};}
/* ================= 5. 링 통과: 연출과 보상 ================= */
{const _ur=updBoostRings;updBoostRings=function(d,spd){const was=boostRings.map(r=>!!r.hit);const r=_ur.apply(this,arguments);try{boostRings.forEach((R,i)=>{if(R.hit&&!was[i]&&R.on!==undefined){const n=run.ringC||1,p=R.g.position,C=$('rgC');
    /* 통과 순간: 고리가 터지며 불꽃, 시야 확대, 음이 한 단계씩 올라감 */for(let k=0;k<3;k++)ring(p.x,p.y,.5,2.6+k*1.6,k?0xffd760:0xffffff,.45+k*.12);flare(p.x,p.y,0,26,0xffd070,.35);for(let q=0;q<36;q++){const a=q/36*TAU;sparks.spawn(p.x+Math.cos(a)*3,p.y+Math.sin(a)*3,0,Math.cos(a)*14,Math.sin(a)*14,rnd(8,26),1.8,1.4,.5,.4,.6,1);}
    if(typeof fovKick!=='undefined')fovKick=Math.max(fovKick,5+Math.min(6,n));shake(.25);if(AU.ctx&&!AU.muted){const t=AU.ctx.currentTime,f=440*Math.pow(2,Math.min(n,12)/12*1.5);try{vo('triangle',f,f*1.5,.22,.09,{at:t,must:true});vo('sine',f*2,f*3,.3,.05,{at:t+.06,must:true});}catch(e){}}
    const cr=20*n;run.coins+=cr;let extra='';if(n%3===0){P.bombs=(P.bombs||0)+1;extra=cmKo()?' · 폭탄 +1':' · Bomb +1';}if(n%4===0){try{addWing(1);}catch(e){}extra+=cmKo()?' · 호위기 +1':' · Escort +1';}
    const pf=n%4===0;if(pf){run.cores=(run.cores||0)+1;extra+=cmKo()?' · 코어 +1':' · Core +1';}
    C.classList.remove('on','pf');C.innerHTML=`<b>${pf?(cmKo()?'퍼펙트 링':'PERFECT RINGS'):'RING'} ×${n}</b><span>${cmKo()?'점수':'Score'} +${(500*n).toLocaleString()} · ${cmKo()?'크레딧':'Credits'} +${cr} · ${cmKo()?'실드':'Shield'} +${5*n}${extra}</span>`;void C.offsetWidth;C.classList.add('on');if(pf)C.classList.add('pf');
    if(n===2)cmSay('ring2','luna',['연속 통과! 링마다 보상이 커져요, 놓치지 마요!','A chain! Every ring pays more — don\'t miss one!'],{pri:2,dur:2.4,ex:'joy',cat:'event',cd:60});}});}catch(e){}return r;};}
/* ================= 6. 스테이지별 차단벽(선택 게이트) 틀 ================= */
const GT_STYLE={rock:'rock',speed:'speed',planet:'storm',dark:'void',fort:'fort',bio:'bio',prism:'prism',neon:'neon',deep:'deep',wreck:'fort',space:'space'};
function v24Frame(){const k=v24Key(),st=k==='aurora'?'ice':k==='horizon'?'void':(GT_STYLE[(typeof CM_GRP!=='undefined'&&CM_GRP[k])||'space']||'space');const g=new THREE.Group(),A=(c,o)=>basicAdd(c,o??.85),X=[-10.4,0,10.4];
 const dark=new THREE.MeshStandardMaterial({color:0x2a2f3a,metalness:.7,roughness:.45}),post=(x,w,h,m)=>g.add(B(w,h,w,m,x,1,0));
 if(st==='fort'){for(const x of X){post(x,.9,6.4,dark);for(let i=0;i<4;i++)g.add(B(.94,.22,.94,A(0xffb020,.9),x,-1.4+i*1.6,0,0,0,.5));}g.add(B(21.6,.6,.9,dark,0,4.4,0));g.add(B(21.6,.6,.9,dark,0,-2.4,0));for(const s of[-1,1])g.add(B(9,.1,.1,A(0xff4030,.9),s*5.2,4.05,.5));}
 else if(st==='neon'){for(const x of X){g.add(B(.12,6.6,.12,A(0xff3ad0),x,1,0));g.add(B(.12,6.6,.12,A(0x30e8ff),x+.28,1,0));}g.add(B(21,.12,.12,A(0x30e8ff),0,4.4,0));g.add(B(21,.12,.12,A(0xff3ad0),0,-2.4,0));for(const s of[-1,1])for(let i=0;i<5;i++)g.add(B(.9,.12,.05,A(i%2?0xffd040:0x30e8ff,.8),s*5.2-2+i,4.8,0));}
 else if(st==='bio'){const m=new THREE.MeshStandardMaterial({color:0x2c6a4a,emissive:0x0e4a2a,emissiveIntensity:.8,roughness:.6,flatShading:true});for(const s of[-1,1]){const a=new THREE.Mesh(new THREE.TorusGeometry(5.2,.42,7,22,PI),m);a.position.set(s*5.2,-1.6,0);g.add(a);for(let i=0;i<5;i++){const t=i/4*PI;const b=glow(0x7dffb0,1.1,.8,true);b.position.set(s*5.2+Math.cos(t)*5.2,-1.6+Math.sin(t)*5.2,.4);g.add(b);}}}
 else if(st==='prism'||st==='ice'){const c=st==='ice'?0xbfeaff:0xd8a0ff,m=new THREE.MeshStandardMaterial({color:c,emissive:st==='ice'?0x2a7aa0:0x7030c0,emissiveIntensity:.8,roughness:.12,flatShading:true,transparent:true,opacity:.88});const cg=new THREE.ConeGeometry(1,1,5);
  for(const x of X)for(let i=0;i<3;i++){const s=new THREE.Mesh(cg,m);const h=rnd(4.5,7.5);s.scale.set(rnd(.5,.9),h,rnd(.5,.9));s.position.set(x+rnd(-.7,.7),-2.6+h/2,rnd(-.5,.5));s.rotation.z=rnd(-.22,.22);g.add(s);}}
 else if(st==='rock'){const m=new THREE.MeshStandardMaterial({color:0x6a5a4c,roughness:.95,flatShading:true});for(const x of X)for(let i=0;i<3;i++){const r=new THREE.Mesh(GEO.rock||GEO.oct,m);r.scale.set(rnd(.8,1.3),rnd(1.6,2.4),rnd(.8,1.3));r.position.set(x+rnd(-.4,.4),-1.2+i*2.3,0);r.rotation.set(rnd(0,3),rnd(0,3),rnd(0,3));g.add(r);}}
 else if(st==='speed'){for(const x of X)for(let i=0;i<6;i++){const ch=new THREE.Group();ch.add(B(.9,.14,.1,A(0x40e0ff),-.3,0,0,0,0,.7));ch.add(B(.9,.14,.1,A(0x40e0ff),.3,0,0,0,0,-.7));ch.position.set(x,-1.8+i*1.15,0);g.add(ch);}g.userData.pulse=1;}
 else if(st==='void'){for(const s of[-1,1]){const t=new THREE.Mesh(new THREE.TorusGeometry(5,.1,6,48),A(0xff8a30,.9));t.position.set(s*5.2,1,0);t.scale.y=.72;g.add(t);const t2=new THREE.Mesh(new THREE.TorusGeometry(5.5,.04,6,48),A(0xffd090,.6));t2.position.copy(t.position);t2.scale.y=.72;g.add(t2);}g.userData.spin=1;}
 else if(st==='deep'){const m=new THREE.MeshStandardMaterial({color:0x1c4a58,emissive:0x0a3040,roughness:.6,flatShading:true});for(const x of X){post(x,.7,6.6,m);for(let i=0;i<4;i++){const b=glow(0x40ffd0,.9,.8,true);b.position.set(x,-1.6+i*1.8,.5);g.add(b);}}}
 else if(st==='storm'){for(const x of X){g.add(B(.2,6.6,.2,A(0xb0f0ff,.8),x,1,0));const b=glow(0xb0f0ff,2.2,.5,true);b.position.set(x,4.4,0);g.add(b);}g.add(B(21,.08,.08,A(0xb0f0ff,.6),0,4.4,0));}
 else{for(const x of X)g.add(B(.16,6.4,.16,A(0x46e6ff,.7),x,1,0));}
 return g;}
{const _sg=spawnGate;spawnGate=function(){const n=gates.length;const r=_sg.apply(this,arguments);try{if(gates.length>n){const G=gates[gates.length-1];const f=v24Frame();f.position.z=-.3;G.g.add(f);G.fr=f;}}catch(e){}return r;};}
{const _ug=updateGates;updateGates=function(d,spd){const r=_ug.apply(this,arguments);for(const G of gates){const f=G.fr;if(!f)continue;if(f.userData.spin)f.children.forEach((c,i)=>c.rotation.z+=d*(i%2?-.8:.6));if(f.userData.pulse)f.children.forEach((c,i)=>c.visible=Math.sin(clock*9-i*.9)>-.3);}return r;};}
/* ================= 7. 후원 상품 · 후원 등급 ================= */
try{SHOP_PACKS.push({id:'cry22000',kind:'cry',n:17000,b:5000,price:110000,name:'크리스탈 함대 금고',tag:'대량'});
 SHOP_SPECIAL.push({id:'pass30',kind:'pass',price:9900,name:'함대 후원 패스 (30일)',desc:'30일 동안 매일 크리스탈 40개 · 크레딧 획득 +20%\n구매 즉시 크리스탈 300개',bonus:'30일 합계 크리스탈 1,500개',once:false},
  {id:'collector',kind:'collector',price:33000,name:'컬렉터 에디션',desc:'크리스탈 3,500 · 코어 20 · 크레딧 60,000\n칭호 「창립 함대원」 · 통신 창 금빛 테두리',bonus:'1회 한정',once:true},
  {id:'admiral',kind:'admiral',price:110000,name:'명예 제독 패키지',desc:'크리스탈 13,000 · 코어 60 · 크레딧 200,000\n칭호 「명예 제독」 · 매일 크리스탈 +30 (영구)',bonus:'1회 한정 · 최고 등급',once:true});}catch(e){}
const VIP=[[0,'일반 함대원',0,0],[10000,'후원 함대원',10,.05],[50000,'은빛 날개',25,.1],[150000,'금빛 날개',60,.15],[300000,'명예의 전당',150,.25]];
function vipTier(){const s=save.spent||0;let t=0;for(let i=0;i<VIP.length;i++)if(s>=VIP[i][0])t=i;return t;}
function vipApply(){try{if(V24.eco0===undefined)V24.eco0=ECO.gain;const now=Date.now(),pass=(save.passEnd||0)>now;ECO.gain=V24.eco0*(1+VIP[vipTier()][3]+(pass?.2:0));}catch(e){}}
function vipDaily(){try{const d=today();if(save.vipDay===d)return 0;const pass=(save.passEnd||0)>Date.now();const n=VIP[vipTier()][2]+(pass?40:0)+(save.buys&&save.buys.admiral?30:0);if(!n)return 0;save.vipDay=d;save.crystals=(save.crystals||0)+n;persist();toast((cmKo()?'오늘의 후원 보상 — 크리스탈 +':'Daily supporter reward — Crystals +')+n,true);return n;}catch(e){return 0;}}
try{const _gr=grant;grant=function(item){const r=_gr.apply(this,arguments);try{save.spent=(save.spent||0)+(item.price||0);
   if(item.kind==='pass'){save.passEnd=Math.max(Date.now(),save.passEnd||0)+30*864e5;save.crystals+=300;}
   else if(item.kind==='collector'){save.crystals+=3500;save.cores+=20;save.credits+=120000;save.title='창립 함대원';}
   else if(item.kind==='admiral'){save.crystals+=13000;save.cores+=60;save.credits+=400000;save.title='명예 제독';}
   vipApply();persist();try{updCry();refreshMeta();}catch(e){}}catch(e){}return r;};}catch(e){}
try{const _rs=renderShop;renderShop=function(){const r=_rs.apply(this,arguments);try{const w=document.querySelector('#shopP .wrap');if(w){const t=vipTier(),nx=VIP[t+1],s=save.spent||0,pass=(save.passEnd||0)>Date.now();const b=document.createElement('div');b.className='vipB';
    const sp=x=>`<span>${x}</span>`,ben=v=>sp(`매일 크리스탈 +${v[2]}`)+' · '+sp(`크레딧 획득 +${Math.round(v[3]*100)}%`);
    b.innerHTML=`<h4>${sp('후원 등급')} · ${sp(VIP[t][1])}${save.title?' · 「'+sp(save.title)+'」':''}</h4><p>${ben(VIP[t])}${pass?' · '+sp('후원 패스 '+Math.ceil((save.passEnd-Date.now())/864e5)+'일 남음'):''}<br>${nx?sp('다음 등급')+' 「'+sp(nx[1])+'」 · '+sp('₩'+(nx[0]-s).toLocaleString()+' 남음')+' · '+ben(nx):sp('최고 등급입니다. 후원에 감사드립니다.')}<br><span style="color:#b9ad90">모든 상품은 내용이 정해진 확정 상품입니다. 확률형 상품은 없습니다.</span></p>${nx?`<div class="bar"><b style="width:${Math.min(100,(s-VIP[t][0])/(nx[0]-VIP[t][0])*100)}%"></b></div>`:''}`;
    const hd=w.querySelector(':scope > .hd');(hd||w.firstChild).insertAdjacentElement('afterend',b);if(typeof i18nApply==='function'&&I18N.lang!=='ko')i18nApply(b);}}catch(e){}return r;};}catch(e){}
try{const _sw=showWin;showWin=function(it){if(it&&['pass','collector','admiral'].includes(it.kind)){const m=$('shopM');m.className='on win';m.querySelector('.bx').innerHTML=`<h3>${it.name}</h3><div class="ds">지급 완료 — 후원해 주셔서 감사합니다.</div><div class="bt"><button class="ok" type="button">확인</button></div>`;m.querySelector('.ok').onclick=()=>{m.className='';renderShop();};return;}return _sw.apply(this,arguments);};}catch(e){}
vipApply();setTimeout(()=>{try{vipDaily();}catch(e){}},4000);
{const _cs=cmShow;cmShow=function(m){const r=_cs.apply(this,arguments);try{CM.el.classList.toggle('vip',!!save.title);}catch(e){}return r;};}
window.__armada.v24=V24;
