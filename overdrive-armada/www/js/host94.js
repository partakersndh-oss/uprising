/* v23.2 — 메뉴 화면 안내 캐릭터
   · 격납고=LUNA · 작전 임무=RAVEN · 조작법=ARIA · 보급 상자=DANIEL · 전투 도감=SERA · 상점=ELENA
   · 각 화면 맨 위에 초상 + 이름 + 상황에 맞는 한마디(타자기 효과). 초상은 통신과 같은 그림(교체 가능)
   · window.CREW_FULL['luna']='data:image/png;…' 처럼 전신 그림이 있으면 넓은 화면에서 화면 옆에 전신 컷으로 표시 */
'use strict';
const HS={open:{},iv:0};
const hsN=n=>Number(n||0).toLocaleString();
const HOSTS={
 hangar:{who:'luna',vis:()=>!$('hangar').hidden,box:()=>document.querySelector('#hangar .panel'),pre:1,tag:['격납고 · HANGAR','HANGAR'],
  L:()=>hsHangarHello()},
 missions:{who:'raven',vis:()=>!$('missions').hidden,box:()=>document.querySelector('#missions .panel'),pre:1,tag:['작전 임무 · DAILY OPS','DAILY OPS'],
  L:()=>{const ms=save.ms||[],rd=ms.filter(m=>m.done&&!m.claimed).length,left=ms.filter(m=>!m.done).length,st=(save.d2&&save.d2.streak)||0;
   if(rd)return[['command',[`완료한 임무가 ${rd}건 있다. 보상을 수령하라.`,`${rd} mission${rd>1?'s':''} complete. Claim your reward.`]]];
   if(!left)return[['smile',['오늘 임무는 전부 끝났다. 훌륭했다, 조종사. 내일 다시 보자.','All of today\'s missions are done. Well flown, pilot. See you tomorrow.']]];
   return[['base',[`오늘 남은 임무는 ${left}건이다.`+(st>1?` 연속 출격 ${st}일째, 흐름을 끊지 마라.`:' 하루 한 번의 출격이 함대를 만든다.'),`${left} mission${left>1?'s':''} left today.`+(st>1?` Day ${st} of your streak — keep it alive.`:' One sortie a day builds a fleet.')]]];}},
 help:{who:'aria',vis:()=>{const c=$('helpCard');return c&&c.classList.contains('on')&&c.classList.contains('modal');},box:()=>$('helpCard'),pre:1,tag:['조작법 · CONTROLS','CONTROLS'],
  L:()=>[['focus',['조작은 단순합니다. 사격은 자동이니 회피에만 집중하세요.','The controls are simple. Firing is automatic, so put everything into dodging.']],
   ['base',['폭탄은 탄막에 갇혔을 때 쓰는 탈출구입니다. 아끼다 격추되지 마세요.','A bomb is your way out when the bullets close in. Don\'t die holding one.']]]},
 ad:{who:'daniel',vis:()=>!$('ad').hidden,box:()=>document.querySelector('#ad .panel'),pre:1,tag:['보급 · SUPPLY','SUPPLY'],
  L:()=>[['smile',['보급품 배달 왔어요! 잠깐만 기다리면 바로 넘겨 드릴게요.','Supply delivery! Hang on a moment and it\'s all yours.']],
   ['joy',['수송선 「민들레」, 오늘도 무사 도착! 짐 내리는 중이니 조금만요.','Transport Dandelion, safe again! Unloading now — just a moment.']]]},
 cdx:{who:'sera',vis:()=>{const c=$('cdx');return c&&c.classList.contains('on');},box:()=>document.querySelector('#cdx .wrap'),after:'.hd',tag:['전투 도감 · CODEX','CODEX'],
  L:()=>[['focus',['지금까지 기록한 자료예요. 적을 알수록 피할 길이 보여요.','Everything we\'ve recorded so far. The better you know them, the clearer the way through.']],
   ['smile',['비어 있는 칸은 직접 만나야 채워져요. 다음 출격이 기대되네요.','The empty entries only fill in when you meet them yourself. I look forward to your next sortie.']],
   ['doubt',['보스 항목은 꼭 읽어 보세요. 시그니처 공격에는 늘 빈틈이 적혀 있어요.','Do read the boss entries. Every signature attack has its gap written down.']]]},
 shop:{who:'elena',vis:()=>{const c=$('shopP');return c&&c.classList.contains('on');},box:()=>document.querySelector('#shopP .wrap'),after:'.hd',tag:['상점 · STORE','STORE'],
  L:()=>[['smile',['어서 오세요, 함대 매점이에요. 필요한 것만 천천히 골라 가세요.','Welcome to the fleet store. Take your time and pick only what you need.']],
   ['focus',['무리해서 사지 않아도 돼요. 출격만으로도 충분히 강해질 수 있어요.','You don\'t have to buy anything. Flying sorties alone will make you strong enough.']]]}};
(function(){const st=document.createElement('style');st.textContent=`
.hostBar{--c:#7fd0ff;position:relative;display:flex;align-items:stretch;gap:14px;margin:0 0 16px;padding:10px 16px 10px 10px;text-align:left;background:linear-gradient(100deg,color-mix(in srgb,var(--c) 20%,rgba(6,12,28,.92)),rgba(6,12,28,.72) 55%,rgba(6,12,28,.35));border:1px solid color-mix(in srgb,var(--c) 45%,transparent);border-left:3px solid var(--c);clip-path:polygon(0 0,calc(100% - 14px) 0,100% 14px,100% 100%,14px 100%,0 calc(100% - 14px));font-family:"Chakra Petch","Noto Sans KR",system-ui,sans-serif;overflow:hidden}
.hostBar:before{content:"";position:absolute;right:-30px;top:-40px;width:220px;height:220px;border-radius:50%;background:radial-gradient(circle,color-mix(in srgb,var(--c) 26%,transparent),transparent 65%);pointer-events:none}
.hostBar .pf{flex:none;width:84px;height:102px;position:relative}.hostBar .pf img{width:100%;height:100%;object-fit:cover;object-position:50% 18%;border:1px solid var(--c);clip-path:polygon(0 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%);display:block;background:#0a1020}
.hostBar .bd{min-width:0;flex:1;display:flex;flex-direction:column;justify-content:center;position:relative}
.hostBar .tg{font:700 10px "Chakra Petch",sans-serif;letter-spacing:.28em;color:var(--c);opacity:.9}
.hostBar .nm{font-weight:800;font-size:19px;letter-spacing:.07em;color:#fff;margin-top:2px;line-height:1.15}.hostBar .nm small{font-weight:700;font-size:11px;letter-spacing:.12em;color:var(--c);margin-left:10px}
.hostBar .sp{position:relative;margin-top:7px;padding:8px 12px;background:rgba(4,8,20,.62);border:1px solid rgba(255,255,255,.1);border-radius:2px 10px 10px 10px;font:600 14px/1.5 "Noto Sans KR",system-ui,sans-serif;color:#eef4ff;word-break:keep-all;min-height:2.6em}
.hostBar .sp:before{content:"";position:absolute;left:-7px;top:10px;border:6px solid transparent;border-right-color:rgba(255,255,255,.14);border-left:0}
.hostBar .sp i{font-style:normal;opacity:.6;animation:hsB 1s steps(2) infinite}@keyframes hsB{50%{opacity:0}}
.hostBar.in{animation:hsIn .45s ease both}@keyframes hsIn{from{opacity:0;transform:translateX(-14px)}to{opacity:1;transform:none}}
#helpCard .hostBar{margin-bottom:12px}#cdx .hostBar,#shopP .hostBar{margin-top:10px}
@media(max-width:640px),(max-height:480px){.hostBar{gap:9px;padding:7px 10px 7px 7px;margin-bottom:10px}.hostBar .pf{width:52px;height:63px}.hostBar .nm{font-size:15px}.hostBar .sp{font-size:12px;padding:5px 9px;margin-top:4px}.hostBar .tg{font-size:8.5px}}
#hostFull{position:fixed;bottom:0;left:max(calc(75vw + 200px),calc(100vw - 21vh));z-index:63;height:min(92vh,1040px);pointer-events:none;opacity:0;transition:opacity .45s;display:none;translate:-50% 0;filter:drop-shadow(0 0 26px rgba(0,0,0,.75)) drop-shadow(0 0 18px color-mix(in srgb,var(--c,#7fd0ff) 35%,transparent));-webkit-mask-image:linear-gradient(180deg,#000 88%,transparent 100%);mask-image:linear-gradient(180deg,#000 88%,transparent 100%)}
#hostFull.on{opacity:1;animation:hsFl 5s ease-in-out infinite alternate,hsFi .5s ease both}@keyframes hsFl{from{transform:translateY(0)}to{transform:translateY(-8px)}}@keyframes hsFi{from{opacity:0;margin-left:36px}to{opacity:1;margin-left:0}}
@media(min-width:1500px) and (min-height:600px){#hostFull{display:block}}`;document.head.appendChild(st);
 const f=document.createElement('img');f.id='hostFull';f.alt='';document.body.appendChild(f);})();
function hsType(el,txt){clearInterval(el._iv);try{if(typeof trS==='function')txt=trS(txt);}catch(e){}el.dataset.nt=1;let i=0;el.textContent='';el._iv=setInterval(()=>{i+=2;el.textContent=txt.slice(0,i);if(i>=txt.length){clearInterval(el._iv);}},22);}
function hsSync(){let full=null;for(const k in HOSTS){const H=HOSTS[k];let v=false;try{v=!!H.vis();}catch(e){}
  if(!v){if(HS.open[k]){HS.open[k]=null;}continue;}
  const box=H.box();if(!box)continue;const C=CREW[H.who];let S=HS.open[k],fresh=false;if(!S){const L=H.L();S=HS.open[k]={l:L[Math.floor(Math.random()*L.length)],snap:hsSnap()};fresh=true;}else{const n=hsSnap(),r=hsReact(k,S.snap,n);S.snap=n;if(r){S.l=r;fresh=true;}}
  if(window.CREW_FULL&&window.CREW_FULL[H.who]){full=window.CREW_FULL[H.who];HS.fc=C.col;}
  let bar=box.querySelector(':scope > .hostBar');if(bar&&!fresh)continue;if(bar)bar.remove();
  bar=document.createElement('div');bar.className='hostBar'+(fresh?' in':'');bar.style.setProperty('--c',C.col);
  bar.innerHTML=`<div class="pf"><img src="${cmPortrait(H.who,S.l[0])}" alt=""></div><div class="bd"><div class="tg">${cmT(H.tag)}</div><div class="nm">${C.name}<small>${cmT(C.role)}</small></div><div class="sp"></div></div>`;
  const ref=H.after?box.querySelector(':scope > '+H.after):null;if(ref)ref.insertAdjacentElement('afterend',bar);else box.insertBefore(bar,box.firstChild);
  const sp=bar.querySelector('.sp'),txt=cmT(S.l[1]);if(fresh)hsType(sp,txt);else sp.textContent=txt;}
 const f=$('hostFull');if(f){if(full){if(f.getAttribute('src')!==full){f.classList.remove('on');f.src=full;f.style.setProperty('--c',HS.fc);void f.offsetWidth;}f.classList.add('on');}else f.classList.remove('on');}}
/* ---------- 강화·구매에 따른 반응 ---------- */
const hsL=x=>Array.isArray(x)?x.slice():Object.keys(x||{}).filter(k=>x[k]);
function hsSnap(){return{cr:save.credits,cry:save.crystals||0,up:Object.assign({},save.up),cup:Object.assign({},save.cup||{}),fr:hsL(save.frames),wp:hsL(save.weapons),f:save.frame,w:save.weapon,buys:JSON.stringify(save.buys||{})+(save.adFree?1:0),cl:(save.ms||[]).filter(m=>m.claimed).length};}
const hsFn=k=>{try{return tr(FRAMES[k].name);}catch(e){return k;}},hsWn=k=>{try{return tr(WEAPONS[k].name);}catch(e){return k;}};
function hsCheapest(){let best=null;try{for(const u of UPG){const l=save.up[u.k]||0;if(l>=u.max)continue;const c=u.c(l);if(!best||c<best.c)best={u,c,l};}}catch(e){}return best;}
function hsHangarHello(){const b=hsCheapest(),fn=hsFn(save.frame),cr=save.credits;
 if(!b)return[['confident',[`더 강화할 데가 없어요. 「${fn}」, 제 최고 걸작이에요! 이제 조종만 잘하면 돼요.`,`Nothing left to upgrade. ${fn} is my masterpiece! Now it\'s all down to flying.`]]];
 const n=tr(b.u.n);if(b.c<=cr)return[['joy',[`어서 와요! 지금 크레딧이면 「${n}」 강화가 바로 돼요. 한 번 올려 볼래요?`,`Welcome back! You can afford ${n} right now. Want to bump it up?`]],
  ['confident',[`오늘 기함은 「${fn}」이네요. 점검은 끝냈어요. 크레딧도 넉넉하니 손볼 곳을 골라 봐요!`,`Flying ${fn} today, I see. Checkup\'s done, and you have credits to spare — pick something to tune!`]]];
 return[['focus',[`크레딧이 조금 모자라네요. ${hsN(b.c-cr)}만 더 모으면 「${n}」을 올릴 수 있어요. 한 판만 더 다녀와요!`,`A little short on credits. ${hsN(b.c-cr)} more and we can raise ${n}. One more sortie!`]],
  ['smile',[`「${fn}」 점검 끝! 지금은 살 수 있는 강화가 없지만, 기체 상태는 제가 책임질게요.`,`${fn} is all checked. Nothing affordable right now, but I\'ll keep her in top shape.`]]];}
const HS_UP={shield:['실드 발생기 출력을 올렸어요! 한두 대는 더 버텨요. 그렇다고 맞아도 된다는 말은 아니에요!','Shield generator boosted! It\'ll take another hit or two. That is NOT permission to get hit!'],
 power:['주포 출력 올렸어요! 쏠 때 조종간에 오는 진동부터 달라질 거예요.','Main gun output raised! You\'ll feel it in the stick the moment you fire.'],
 fleet:['시작 호위기를 한 대 더 준비했어요. 이름도 벌써 지어 놨어요!','One more escort ready for launch. I\'ve already named it!'],
 bomb:['폭탄 한 발 더 실었어요. 아끼다 격추되면 제가 울 거예요!','One more bomb loaded. If you die hoarding them, I\'m going to cry!'],
 magnet:['수집 자석 범위를 넓혔어요. 이제 아이템이 알아서 따라올 거예요.','Widened the collection magnet. Items will come to you now.'],
 xp:['전투 데이터 장치 개량 끝! 세라 씨가 제일 좋아하겠네요.','Combat data unit upgraded! Sera\'s going to love this.'],
 credit:['전리품 분석기를 손봤어요. 같은 전투로 더 많이 벌 수 있어요!','Tuned the salvage analyzer. Same fight, more credits!'],
 revive:['비상 재건 장치를 달았어요. 쓸 일이 없는 게 제일 좋지만요.','Emergency rebuild unit installed. Best if we never need it, though.']};
const HS_FR={phantom:['순간 이동할 때 속이 좀 울렁거릴 수 있어요. 저는 세 번 토했어요!','The blink might turn your stomach a bit. I threw up three times!'],atlas:['호위기 격납 칸이 엄청 넓어요. 제 공구함도 몰래 하나 넣어 놨어요.','Her escort bays are huge. I snuck one of my toolboxes in there.'],
 titan:['장갑이 두꺼워서 닦는 데만 반나절 걸렸어요. 든든하죠?','Armor so thick it took me half a day just to polish. Solid, right?'],lancer:['엄청 빨라요! 시운전하다 격납고 문을 스칠 뻔했어요.','She\'s FAST! I nearly clipped the hangar door on the test run.'],
 seraph:['빛의 날개가 켜질 때 격납고가 다 환해져요. 볼 때마다 넋을 놓아요.','When the wings of light switch on, the whole hangar glows. I stare every time.'],nox:['적 탄을 스치면 힘이 난대요. 그래도 일부러 스치지는 말아요, 무섭잖아요!','She feeds on grazing bullets. Please don\'t graze on purpose though — that\'s scary!']};
function hsReact(k,a,b){try{const ko=cmKo();
  if(k==='missions'){if(b.cl>a.cl){const left=(save.ms||[]).filter(m=>m.done&&!m.claimed).length,all=(save.ms||[]).every(m=>m.claimed);return all?['smile',['오늘 임무는 전부 끝났다. 잘했다, 조종사. 내일 다시 보자.','Every mission for today is done. Well done, pilot. See you tomorrow.']]:left?['command',[`보상 수령 확인. 아직 ${left}건이 남았다. 마저 받아라.`,`Reward confirmed. ${left} more waiting. Claim them.`]]:['base',['보상 수령 확인. 남은 임무도 기대하겠다.','Reward confirmed. I expect the same from the rest.']];}return null;}
  if(k!=='hangar'&&k!=='shop'&&k!=='cdx')return null;const luna=k!=='shop';
  /* 새 기체 */const nf=b.fr.find(x=>!a.fr.includes(x));if(nf){const n=hsFn(nf),x=HS_FR[nf];return luna?['joy',[`「${n}」 인수 완료! `+(x?x[0]:'시운전은 제가 먼저 해 봤어요. …아주 조금만요.'),`${n} is ours! `+(x?x[1]:'I took her for a test spin first. ...Just a tiny one.')]]:['joy',[`「${n}」 구매 감사합니다. 루나 씨가 벌써 격납고에서 닦고 있을 거예요.`,`Thank you for choosing ${n}. Luna is probably polishing her in the hangar already.`]];}
  /* 새 무기 */const nw=b.wp.find(x=>!a.wp.includes(x));if(nw){const n=hsWn(nw);return luna?['confident',[`「${n}」 장착 준비 끝! 시험 사격하다 격납고 벽에 구멍을 냈어요. 사령관님한테는 비밀이에요.`,`${n} is ready to mount! I put a hole in the hangar wall test-firing it. Don\'t tell the Commander.`]]:['smile',[`「${n}」, 좋은 무기를 고르셨어요. 다치지 않게 쓰세요.`,`${n} — a fine choice. Use it without getting hurt.`]];}
  /* 강화 */for(const key in b.up){const l=b.up[key]||0;if(l>(a.up[key]||0)){const u=UPG.find(z=>z.k===key);if(!u)break;const n=tr(u.n),mx=l>=u.max,x=HS_UP[key];
    if(mx)return['joy',[`「${n}」 최대 단계 달성! 이건 이제 더 손댈 데가 없어요. 완벽해요!`,`${n} is maxed out! Nothing left to improve here. Perfect!`]];
    return['joy',[`「${n}」 Lv ${l} 완료! `+(x?x[0]:'다음 출격에서 바로 느껴질 거예요.'),`${n} Lv ${l} done! `+(x?x[1]:'You\'ll feel it on your very next sortie.')]];}}
  for(const key in b.cup){if((b.cup[key]||0)>(a.cup[key]||0)){let n=key;try{n=tr(CUPG.find(z=>z.k===key).n);}catch(e){}return['surprise',[`크리스탈 강화 「${n}」 완료! 귀한 재료라 숨도 참고 달았어요.`,`Crystal upgrade ${n} done! The material\'s so precious I held my breath installing it.`]];}}
  /* 기체·무기 교체 */if(b.f!==a.f)return luna?['smile',[`오늘은 「${hsFn(b.f)}」으로 나가요? 좋아요, 엔진 예열해 둘게요.`,`Taking ${hsFn(b.f)} out today? Great, I\'ll warm up her engines.`]]:null;
  if(b.w!==a.w)return luna?['focus',[`주무기를 「${hsWn(b.w)}」으로 바꿨어요. 조준 보정도 다시 맞춰 놨어요.`,`Swapped the main weapon to ${hsWn(b.w)}. I re-zeroed the sights too.`]]:null;
  /* 상점 */if(k==='shop'){if(b.cry>a.cry)return['joy',['크리스탈이 도착했어요. 고맙습니다. 꼭 필요한 곳에 쓰세요.','Your crystals have arrived. Thank you. Spend them where they matter.']];if(b.buys!==a.buys||b.cr>a.cr)return['smile',['구매 감사합니다. 바로 격납고로 보내 둘게요.','Thank you for your purchase. I\'ll send it straight to the hangar.']];}
  return null;}catch(e){return null;}}
/* 강화·구매를 다음 출격의 첫 통신에 반영 */
function hsNote(a,b){try{const c=cmSave();const nf=b.fr.find(x=>!a.fr.includes(x)),nw=b.wp.find(x=>!a.wp.includes(x));if(nf||b.f!==a.f)c.nt={t:'f',k:nf||b.f};else if(nw||b.w!==a.w)c.nt={t:'w',k:nw||b.w};else for(const key in b.up)if((b.up[key]||0)>(a.up[key]||0)){c.nt={t:'u',k:key,l:b.up[key]};break;}}catch(e){}}
{const _hr=hsReact;hsReact=function(k,a,b){const r=_hr(k,a,b);if(r&&k!=='missions')hsNote(a,b);return r;};}
{const _ss=startStage;startStage=function(){const r=_ss.apply(this,arguments);try{const c=cmSave(),N=c.nt;if(N&&run&&!run.test&&(stage||1)===1&&!(loop>0)){c.nt=null;setTimeout(()=>{if(state!=='play')return;
   if(N.t==='f')cmSay('nt_f','aria',[`「${hsFn(N.k)}」의 첫 출격입니다. 조종 감각이 다를 수 있으니 처음 1분은 조심해 주세요. 제가 옆에서 보겠습니다.`,`This is your first sortie in ${hsFn(N.k)}. She may handle differently, so please be careful for the first minute. I will be watching.`],{pri:4,dur:4.6,ex:'focus',cat:'info',cd:1});
   else if(N.t==='w')cmSay('nt_w','luna',[`새로 단 「${hsWn(N.k)}」, 실전은 처음이죠? 마음껏 쏴 봐요! 고장 나면 제가 고칠게요!`,`First real fight with the new ${hsWn(N.k)}, right? Fire away! If it breaks, I\'ll fix it!`],{pri:4,dur:4.2,ex:'joy',cat:'info',cd:1});
   else{let n=N.k;try{n=tr(UPG.find(z=>z.k===N.k).n);}catch(e){}cmSay('nt_u','luna',[`지난번에 올린 「${n}」, 오늘 실전에서 확인해 봐요! 느낌이 다르면 꼭 말해 줘요.`,`That ${n} upgrade from last time — try it for real today! Tell me if it feels different.`],{pri:4,dur:4.2,ex:'confident',cat:'info',cd:1});}},11500);}}catch(e){}return r;};}
/* 전투 중에는 전신 컷과 안내 상태를 반드시 치움(출격 단추로 바로 넘어가도 남지 않게) */
function hsHide(){const f=$('hostFull');if(f&&f.classList.contains('on'))f.classList.remove('on');for(const k in HS.open)HS.open[k]=null;}
setInterval(()=>{try{if(typeof state!=='undefined'&&(state==='play'||state==='pause')){hsHide();return;}hsSync();}catch(e){}},250);
{const _ss=startStage;startStage=function(){try{hsHide();}catch(e){}return _ss.apply(this,arguments);};}
window.__armada.hs={HS,HOSTS,hsSync};
