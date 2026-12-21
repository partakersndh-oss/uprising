/* 오버드라이브 아마다 v25.0 — 시네마틱
   1) 컷신 재생기: 레터박스 · 전신 그림 · 표정 초상 · 타자 치듯 나오는 대사 · 내레이션 · 장 제목 카드 (탭/Space로 넘김, 건너뛰기)
   2) 오프닝 프롤로그(첫 출격 전 1회, 스토리 탭에서 다시 보기)
   3) 스토리 장 컷신: 장이 열리면 스테이지가 끝난 뒤(경로 선택 전 · 결과 화면)에 본문과 대사를 컷신으로 재생
   4) 승무원 에피소드 9편: 출격·보스 격파 수에 따라 열리는 개인 이야기
   5) 보스 격파 연출(느린 화면 · 침묵 카드), 결과 화면의 에피소드 엔딩, 17장 뒤 시즌 엔딩 크레딧
   6) 화면 질감: 가장자리 어둡게 + 필름 입자(그래픽 '저'에서는 끔) */
'use strict';
const CS={on:false,q:[],i:0,cb:null,pend:[],force:false,tw:null,full:false,auto:null};
const csKo=()=>{try{return cmKo();}catch(e){return true;}};
const csT=x=>{try{return cmT(x);}catch(e){return Array.isArray(x)?x[0]:x;}};
const csAuto=()=>!(navigator.webdriver&&!CS.force);
const csSave=()=>{const c=save.cine=save.cine||{};c.ch=c.ch||{};c.ep=c.ep||{};return c;};
(function(){const st=document.createElement('style');st.textContent=`
#csX{position:fixed;inset:0;z-index:90;display:none;overflow:hidden;font-family:"Chakra Petch","Noto Sans KR",system-ui,sans-serif;color:#eef4ff;-webkit-user-select:none;user-select:none;touch-action:manipulation}
#csX.on{display:block;animation:csIn .5s ease both}@keyframes csIn{from{opacity:0}to{opacity:1}}
#csX .bg{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 38%,rgba(14,26,58,.72),rgba(2,4,10,.93) 72%)}
#csX.blk .bg{background:radial-gradient(ellipse at 50% 40%,#0b1430,#01030a 70%)}
#csX .bi{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 42%;opacity:0;transition:opacity 1.1s ease;transform:scale(1.04)}
#csX .bi.on{opacity:1;animation:csKb 26s ease-out both}@keyframes csKb{from{transform:scale(1.1)}to{transform:scale(1.02)}}
#csX .sh{position:absolute;inset:0;background:linear-gradient(180deg,rgba(2,4,10,.5) 0,rgba(2,4,10,.12) 30%,rgba(2,4,10,.2) 55%,rgba(2,4,10,.86) 100%),linear-gradient(90deg,rgba(2,4,10,.5),rgba(2,4,10,0) 45%)}
#csX.hasbg .st{display:none}#csX:not(.hasbg) .sh{display:none}#csX.nr .sh{background:rgba(2,4,10,.62)}
#csX .st{position:absolute;inset:-50%;background-image:radial-gradient(1px 1px at 20% 30%,#fff,transparent),radial-gradient(1px 1px at 70% 60%,#cfe4ff,transparent),radial-gradient(1.5px 1.5px at 40% 80%,#fff,transparent),radial-gradient(1px 1px at 85% 20%,#ffe9c8,transparent),radial-gradient(1px 1px at 55% 45%,#fff,transparent),radial-gradient(1px 1px at 10% 70%,#bcd6ff,transparent);background-size:340px 340px;opacity:.5;animation:csSt 90s linear infinite}
@keyframes csSt{to{transform:translate(-340px,170px)}}
#csX .lbx{position:absolute;left:0;right:0;height:9vh;background:#000;z-index:4}#csX .lbx.t{top:0}#csX .lbx.b{bottom:0}
#csX .art{position:absolute;left:max(2vw,env(safe-area-inset-left));bottom:9vh;height:80vh;width:auto;max-width:46vw;object-fit:contain;object-position:50% 100%;opacity:0;transform:translateX(-24px);transition:opacity .45s,transform .6s cubic-bezier(.2,.8,.2,1),filter .4s;filter:drop-shadow(0 0 30px rgba(60,140,255,.25));z-index:1;pointer-events:none}
#csX .art.on{opacity:1;transform:none}#csX .art.dim{filter:brightness(.45) saturate(.6)}
#csX .art.r{left:auto;right:max(2vw,env(safe-area-inset-right));transform:translateX(24px)}#csX .art.r.on{transform:none}
#csX .card{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;z-index:3;opacity:0;transition:opacity .7s;pointer-events:none;padding:0 6vw}
#csX .card.on{opacity:1}
#csX .card .k{font:700 clamp(11px,1.3vw,15px) "Chakra Petch",sans-serif;letter-spacing:.6em;padding-left:.6em;color:#a879ff}
#csX .card .h{font:800 clamp(30px,6vw,72px)/1.15 "Noto Serif KR","Noto Sans KR",serif;letter-spacing:.08em;margin-top:14px;text-shadow:0 0 40px rgba(140,120,255,.45)}
#csX .card .ln{width:0;height:1px;background:linear-gradient(90deg,transparent,#c9b8ff,transparent);margin:18px 0 14px;transition:width 1.2s ease .2s}#csX .card.on .ln{width:min(520px,70vw)}
#csX .card .s{font:500 clamp(13px,1.6vw,18px) "Noto Sans KR",sans-serif;letter-spacing:.3em;color:#c8d4ee;opacity:.85}
#csX .nar{position:absolute;left:50%;top:46%;transform:translate(-50%,-50%);width:min(760px,84vw);text-align:center;font:500 clamp(15px,2.1vw,23px)/1.95 "Noto Serif KR","Noto Sans KR",serif;color:#e8eefc;text-shadow:0 2px 18px #000;z-index:3;opacity:0;transition:opacity .6s;word-break:keep-all;pointer-events:none}
#csX .nar.on{opacity:1}
#csX .dlg{position:absolute;left:50%;bottom:calc(9vh + 18px);transform:translate(-50%,16px);width:min(860px,92vw);display:flex;gap:14px;align-items:stretch;padding:12px 18px 14px 12px;box-sizing:border-box;background:linear-gradient(100deg,rgba(6,12,28,.94),rgba(6,12,28,.82));border:1px solid color-mix(in srgb,var(--c,#7fd0ff) 50%,transparent);border-left:3px solid var(--c,#7fd0ff);clip-path:polygon(0 0,calc(100% - 16px) 0,100% 16px,100% 100%,16px 100%,0 calc(100% - 16px));z-index:5;opacity:0;transition:opacity .35s,transform .35s;pointer-events:none}
#csX .dlg.on{opacity:1;transform:translate(-50%,0)}
#csX .dlg .pf{flex:none;width:84px;height:102px;object-fit:cover;object-position:50% 18%;border:1px solid var(--c,#7fd0ff);background:#0a1020;clip-path:polygon(0 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%)}
#csX .dlg .pf.no{display:flex;align-items:center;justify-content:center;font:800 26px "Chakra Petch",sans-serif;color:var(--c);letter-spacing:.1em}
#csX .dlg .bd{flex:1;min-width:0}
#csX .dlg .nm{font:800 17px "Chakra Petch","Noto Sans KR",sans-serif;letter-spacing:.08em}#csX .dlg .nm small{font:700 11px "Noto Sans KR",sans-serif;letter-spacing:.1em;color:var(--c,#7fd0ff);margin-left:10px}
#csX .dlg .tx{margin-top:6px;font:500 clamp(14px,1.55vw,17.5px)/1.75 "Noto Sans KR",system-ui,sans-serif;color:#f1f5ff;min-height:3.5em;word-break:keep-all}
#csX .dlg .nx{position:absolute;right:26px;bottom:9px;font-size:11px;color:var(--c,#7fd0ff);opacity:0;animation:csNx 1s infinite}#csX .dlg.dn .nx{opacity:1}@keyframes csNx{50%{transform:translateY(3px)}}
#csX .skip{all:unset;position:absolute;right:max(14px,env(safe-area-inset-right));top:calc(9vh + 10px);z-index:6;cursor:pointer;font:700 11px "Chakra Petch","Noto Sans KR",sans-serif;letter-spacing:.2em;color:#aebfdc;padding:8px 12px;border:1px solid rgba(160,190,240,.28);border-radius:999px;background:rgba(6,12,28,.6)}
#csX .hint{position:absolute;left:0;right:0;bottom:calc(9vh - 20px);z-index:6;text-align:center;font:600 10px "Chakra Petch","Noto Sans KR",sans-serif;letter-spacing:.3em;color:#8296b8;opacity:.7;pointer-events:none}
#csX .fl{position:absolute;inset:0;background:#fff;opacity:0;z-index:7;pointer-events:none;transition:opacity .9s}
/* 크레딧 */
#csX .roll{position:absolute;left:0;right:0;top:100%;z-index:3;text-align:center;padding:0 8vw;animation:csRoll var(--d,34s) linear forwards;pointer-events:none}
@keyframes csRoll{to{transform:translateY(calc(-100% - 100vh))}}
#csX .roll h2{font:800 clamp(26px,5vw,56px) "Noto Serif KR",serif;letter-spacing:.1em;margin:0 0 8px}#csX .roll h3{font:700 12px "Chakra Petch",sans-serif;letter-spacing:.5em;color:#a879ff;margin:60px 0 18px}
#csX .roll .c{display:flex;align-items:center;justify-content:center;gap:16px;margin:16px 0}#csX .roll .c img{width:58px;height:70px;object-fit:cover;object-position:50% 18%;border:1px solid var(--c)}#csX .roll .c b{font:800 20px "Chakra Petch",sans-serif;letter-spacing:.1em;display:block;text-align:left}#csX .roll .c span{font:500 12px "Noto Sans KR",sans-serif;color:var(--c);display:block;text-align:left;margin-top:3px}
#csX .roll p{font:500 clamp(14px,1.8vw,19px)/2 "Noto Serif KR",serif;color:#dfe6f6;margin:10px 0}
/* 보스 침묵 카드 */
#ckK{position:fixed;left:0;right:0;top:36%;z-index:31;text-align:center;pointer-events:none;opacity:0;font-family:"Chakra Petch","Noto Sans KR",sans-serif}
#ckK.on{animation:ckK 3.2s ease both}@keyframes ckK{0%{opacity:0;letter-spacing:.5em}14%{opacity:1;letter-spacing:.1em}78%{opacity:1}100%{opacity:0}}
#ckK small{display:block;font:700 clamp(10px,1.2vw,13px) "Chakra Petch",sans-serif;letter-spacing:.6em;color:#ffd08a}#ckK b{display:block;font:800 clamp(24px,4.6vw,54px) "Noto Serif KR","Noto Sans KR",serif;color:#fff;margin-top:8px;text-shadow:0 0 30px rgba(255,200,120,.55)}
#ckK i{display:block;height:1px;width:min(440px,60vw);margin:12px auto 0;background:linear-gradient(90deg,transparent,#ffd08a,transparent)}
#ckK em{display:block;font:700 clamp(12px,1.5vw,16px) "Chakra Petch",sans-serif;font-style:normal;letter-spacing:.14em;color:#ffd08a;margin-top:10px}
body.ck-on #banner{opacity:0!important;visibility:hidden!important}
#ckS{position:fixed;left:0;right:0;top:50%;height:3px;z-index:30;pointer-events:none;opacity:0;background:linear-gradient(90deg,transparent,rgba(190,225,255,.95) 30%,#fff 50%,rgba(190,225,255,.95) 70%,transparent);box-shadow:0 0 34px 10px rgba(140,200,255,.55);transform:scaleX(.2)}
#ckS.on{animation:ckS 1.1s ease-out both}@keyframes ckS{0%{opacity:0;transform:scaleX(.1)}12%{opacity:1;transform:scaleX(1)}100%{opacity:0;transform:scaleX(1.2) scaleY(.2)}}
body.cs-on #title,body.cs-on #d2C,body.cs-on #sysCtl,body.cs-on #verTag,body.cs-on #epChip{visibility:hidden!important}
/* 에피소드 엔딩 · 알림 */
#epEnd{margin:0 auto 10px;padding:8px 12px;text-align:left;border-top:1px solid rgba(168,121,255,.4);border-bottom:1px solid rgba(168,121,255,.4);background:linear-gradient(90deg,rgba(40,24,80,.35),rgba(10,16,36,.1))}
#epEnd .k{font:700 10px "Chakra Petch",sans-serif;letter-spacing:.4em;color:#a879ff}#epEnd .h{font:800 16px "Noto Serif KR","Noto Sans KR",serif;margin:2px 0 6px;color:#f2ecff}
#epEnd .qt{display:flex;gap:10px;align-items:center}#epEnd .qt img{width:40px;height:48px;object-fit:cover;object-position:50% 18%;border:1px solid var(--c);flex:none}#epEnd .qt span{font:500 13px/1.55 "Noto Sans KR",sans-serif;color:#dfe6f6}#epEnd .qt b{display:block;font:800 11px "Chakra Petch",sans-serif;letter-spacing:.12em;color:var(--c)}
#epEnd .nx{margin-top:6px;font:500 12px "Noto Serif KR","Noto Sans KR",serif;color:#b9c4dc}#epEnd .nx b{font:700 10px "Chakra Petch",sans-serif;letter-spacing:.3em;color:#ffd08a;margin-right:8px}
#epEnd.side{position:fixed;left:max(22px,calc(50% - 640px));top:50%;transform:translateY(-50%);width:310px;margin:0;padding:18px 18px 16px;border:1px solid rgba(168,121,255,.45);border-left:3px solid #a879ff;background:linear-gradient(150deg,rgba(30,18,64,.9),rgba(8,12,28,.88));z-index:2}#epEnd.side .h{font-size:22px;margin:6px 0 12px}#epEnd.side .nx{margin-top:12px;font-size:13px;line-height:1.6}#epEnd.side .nx b{display:block;margin-bottom:4px}
#epChip{all:unset;box-sizing:border-box;position:fixed;right:14px;bottom:158px;z-index:12;display:none;align-items:center;gap:10px;max-width:min(330px,80vw);padding:7px 14px 7px 7px;cursor:pointer;background:linear-gradient(100deg,rgba(38,22,78,.92),rgba(8,14,32,.9));border:1px solid rgba(168,121,255,.6);border-left:3px solid #a879ff;font-family:"Chakra Petch","Noto Sans KR",sans-serif;color:#efe8ff;animation:epC 2.4s ease-in-out infinite}
#epChip.on{display:flex}body.ovl #epChip{display:none!important}@keyframes epC{50%{box-shadow:0 0 22px rgba(168,121,255,.45)}}
#epChip img{width:34px;height:40px;object-fit:cover;object-position:50% 18%;border:1px solid #a879ff;flex:none}#epChip small{display:block;font:700 9px "Chakra Petch",sans-serif;letter-spacing:.3em;color:#c9b0ff}#epChip b{display:block;font:700 13px "Noto Sans KR",sans-serif;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#crewScr .epL{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:8px;margin:0 0 18px}
#crewScr .epL button{display:flex;gap:10px;align-items:center;text-align:left;padding:7px 10px;border-radius:10px}#crewScr .epL button img{width:34px;height:40px;object-fit:cover;object-position:50% 18%;border-radius:4px;flex:none}#crewScr .epL button span{font:500 11px "Noto Sans KR",sans-serif;color:#9fb2d4;display:block;margin-top:2px}
#crewScr .epL button.lk{opacity:.55}#crewScr .epL button.nw{border-color:#a879ff;box-shadow:0 0 12px rgba(168,121,255,.35)}
#crewScr .csR{float:right;font-size:11px;padding:4px 10px;border-radius:999px}
@media (max-width:760px),(max-height:520px){
 #csX .lbx{height:6vh}#csX .hint{bottom:calc(6vh - 18px)}#csX .skip{top:calc(6vh + 8px)}
 #csX .art{height:auto;max-height:62vh;max-width:78vw;left:50%;transform:translate(-50%,0) translateX(-24px);bottom:calc(6vh + 110px);opacity:0}#csX .art.on{transform:translate(-50%,0);opacity:.9}#csX .art.r{right:auto;left:50%;transform:translate(-50%,0) translateX(24px)}#csX .art.r.on{transform:translate(-50%,0)}#csX .art.on.dim{opacity:0}
 #csX .dlg{gap:10px;padding:9px 12px 12px 9px;bottom:calc(6vh + 12px)}#csX .dlg .pf{width:54px;height:66px}#csX .dlg .nm{font-size:14px}#csX .dlg .nm small{font-size:10px;margin-left:7px}#csX .dlg .tx{font-size:13.5px;line-height:1.65;min-height:4.9em}
 #csX .nar{font-size:15px;line-height:1.9;width:86vw}
 #epChip{right:var(--msr,14px);left:var(--msl,14px);max-width:none;bottom:calc(178px + env(safe-area-inset-bottom,0px))}
}
@media (max-height:520px) and (orientation:landscape){
 #csX .lbx{height:6vh}#csX .art{left:2vw;transform:translateX(-24px);bottom:6vh;max-height:88vh;max-width:34vw}#csX .art.on{transform:none}#csX .art.r{left:auto;right:2vw;max-height:76vh;transform:translateX(24px)}#csX .art.r.on{transform:none;opacity:1}#csX .art.on.dim{opacity:1}
 #csX .dlg{left:auto;right:2vw;transform:translateY(16px);width:62vw;bottom:calc(6vh + 8px)}#csX .dlg.on{transform:none}#csX .dlg .tx{min-height:3.3em}
 #csX .skip{top:calc(6vh + 6px)}#csX .hint{display:none}
 #epChip{left:auto;right:var(--msr,14px);width:min(310px,42vw);bottom:calc(100px + env(safe-area-inset-bottom,0px))}
}`;document.head.appendChild(st);
 const x=document.createElement('div');x.id='csX';x.innerHTML='<div class="bg"></div><div class="st"></div><img class="bi" alt=""><img class="bi" alt=""><div class="sh"></div><img class="art" alt=""><img class="art r" alt=""><div class="card"><div class="k"></div><div class="h"></div><div class="ln"></div><div class="s"></div></div><div class="nar"></div><div class="dlg"><img class="pf" alt=""><div class="bd"><div class="nm"></div><div class="tx"></div></div><span class="nx">▼</span></div><div class="lbx t"></div><div class="lbx b"></div><button class="skip" type="button"></button><div class="hint"></div><div class="fl"></div>';document.body.appendChild(x);
 for(const id of['ckK','ckS']){const e=document.createElement('div');e.id=id;document.body.appendChild(e);}
 x.addEventListener('click',e=>{if(e.target.closest('.skip')){csEnd();return;}csNext(true);});
 addEventListener('keydown',e=>{if(!CS.on)return;try{if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','KeyW','KeyA','KeyS','KeyD'].includes(e.code)){keys[e.code]=true;HELD.k[e.code]=true;}}catch(x){}e.stopImmediatePropagation();e.preventDefault();if(e.code==='Escape')csEnd();else if(['Space','Enter','ArrowRight'].includes(e.code)&&!e.repeat)csNext(true);},true);
 for(const ev of['keyup','keypress'])addEventListener(ev,e=>{if(CS.on){e.stopImmediatePropagation();}},true);})();
/* ---------- 재생기 ---------- */
const CS_ADM={name:['제독','ADMIRAL'],role:['제1함대 사령관 · 31년 전','FIRST FLEET · 31 YEARS AGO'],col:'#ffd08a'};
function csPlay(script,o={}){if(CS.on){const prev=CS.cb;CS.cb=()=>{prev&&prev();csPlay(script,o);};return;}
 const x=document.getElementById('csX');CS.on=true;CS.q=script;CS.i=-1;CS.cb=o.done||null;x.classList.toggle('blk',!!o.black||!(typeof state!=='undefined'&&(state==='cards'||state==='play')));x.classList.add('on');document.body.classList.add('cs-on');
 x.querySelector('.skip').textContent=csKo()?'건너뛰기 ›':'SKIP ›';x.querySelector('.hint').textContent=csKo()?'화면을 눌러 계속':'TAP TO CONTINUE';
 for(const s of['.card','.nar','.dlg'])x.querySelector(s).classList.remove('on');x.querySelectorAll('.art').forEach(e=>e.classList.remove('on','dim'));const old=x.querySelector('.roll');if(old)old.remove();CS.art=null;CS.artR=null;CS.bg=undefined;x.querySelectorAll('.bi').forEach(e=>e.classList.remove('on'));x.classList.remove('hasbg','nr');CS.dbg=o.bg||null;csBg(o.bg||null);
 try{if(typeof AU!=='undefined'&&AU.ctx&&!AU.muted){const t=AU.ctx.currentTime;vo('sine',55,52,2.6,.07,{at:t,atk:.6,rev:.9,must:true});vo('sine',220,330,1.8,.02,{at:t+.2,atk:.5,rev:.9,must:true});}}catch(e){}
 csNext(false);}
/* 배경: 후보 이름 중 가진 그림을 골라 서서히 바꿈(없으면 별 배경) */
function csBg(k){const x=document.getElementById('csX'),B=window.CINE_BG||{};const key=(Array.isArray(k)?k:[k]).find(n=>n&&B[n])||null;if(key===CS.bg)return;CS.bg=key;const L=x.querySelectorAll('.bi');CS.bgi=((CS.bgi||0)+1)%2;const cur=L[CS.bgi],old=L[1-CS.bgi];old.classList.remove('on');if(key){cur.src=B[key];cur.classList.remove('on');void cur.offsetWidth;cur.classList.add('on');}x.classList.toggle('hasbg',!!key);}
function csBlip(hi){try{if(typeof cmBlip==='function')cmBlip(!!hi);}catch(e){}}
function csNext(user){if(!CS.on)return;const x=document.getElementById('csX'),dlg=x.querySelector('.dlg');
 if(CS.tw){/* 타자 중이면 먼저 문장을 끝까지 보여 준다 */clearInterval(CS.tw.iv);CS.tw.el.textContent=CS.tw.full;CS.tw=null;dlg.classList.add('dn');return;}
 if(CS.lock&&user)return;clearTimeout(CS.auto);CS.i++;const b=CS.q[CS.i];if(!b){csEnd();return;}
 const card=x.querySelector('.card'),nar=x.querySelector('.nar'),art=x.querySelector('.art:not(.r)'),artR=x.querySelector('.art.r');
 if(b.bg!==undefined){CS.dbg=b.bg;csBg(b.bg);}x.classList.toggle('nr',b.t==='nar'||b.t==='card');
 if(b.t==='card'){dlg.classList.remove('on');nar.classList.remove('on');art.classList.remove('on');artR.classList.remove('on');CS.art=null;CS.artR=null;card.classList.remove('on');void card.offsetWidth;card.querySelector('.k').textContent=csT(b.k||'');card.querySelector('.h').textContent=csT(b.h);card.querySelector('.s').textContent=csT(b.s||'');card.classList.add('on');
  try{if(AU.ctx&&!AU.muted){const t=AU.ctx.currentTime;for(const f of[110,165,220])vo('sine',f,f,2.4,.03,{at:t,atk:.5,rev:.9,must:true});}}catch(e){}
  CS.lock=true;setTimeout(()=>{CS.lock=false;},700);CS.auto=setTimeout(()=>csNext(false),b.d||3600);return;}
 card.classList.remove('on');
 if(b.t==='nar'){dlg.classList.remove('on');art.classList.add('dim');artR.classList.add('dim');nar.classList.remove('on');void nar.offsetWidth;nar.textContent=csT(b.x);nar.classList.add('on');CS.lock=true;setTimeout(()=>{CS.lock=false;},450);return;}
 if(b.t==='fx'){art.classList.remove('on');artR.classList.remove('on');CS.art=null;CS.artR=null;const f=x.querySelector('.fl');f.style.transition='none';f.style.opacity=b.a||.9;requestAnimationFrame(()=>{f.style.transition='opacity 1.1s';f.style.opacity=0;});try{SFX.boom&&SFX.boom(.6);}catch(e){}csNext(false);return;}
 if(b.t==='say'){nar.classList.remove('on');const adm=b.w==='adm',C=adm?CS_ADM:CREW[b.w];if(!C){csNext(false);return;}
  dlg.style.setProperty('--c',C.col);const X=window.CREW_IMG||{},aid=adm?'admiral':(b.a||b.w),hasP=!adm||!!X.admiral_base,right=adm||b.side==='r';
  let pf=dlg.querySelector('.pf');
  if(!hasP){if(pf.tagName==='IMG'){const d=document.createElement('div');d.className='pf no';d.textContent='((·))';pf.replaceWith(d);}}
  else{if(pf.tagName!=='IMG'){const n=document.createElement('img');n.className='pf';n.alt='';pf.replaceWith(n);pf=n;}pf.src=X[aid+'_'+(b.e||'base')]||X[aid+'_base']||cmPortrait(adm?'raven':aid,b.e||'base');}
  /* 전신: 말하는 쪽은 밝게, 반대쪽은 어둡게 (제독은 오른쪽) */
  const mine=right?artR:art,other=right?art:artR,slot=right?'artR':'art',F=window.CREW_FULL&&CREW_FULL[aid];other.classList.add('dim');
  if(F){if(CS[slot]!==aid){mine.classList.remove('on');CS[slot]=aid;setTimeout(()=>{if(CS[slot]===aid&&CS.on){mine.src=F;mine.classList.remove('dim');mine.classList.add('on');}},140);}else{mine.classList.remove('dim');mine.classList.add('on');}}else{mine.classList.remove('on');CS[slot]=null;}
  dlg.querySelector('.nm').innerHTML=esc(b.n?csT(b.n):csT(C.name))+'<small>'+(b.n?'':esc(csT(C.role)))+'</small>';
  const tx=dlg.querySelector('.tx'),full=csT(b.x);tx.textContent='';dlg.classList.remove('dn');dlg.classList.add('on');csBlip(b.e==='alert'||b.e==='anger');
  let n=0;const step=csKo()?2:3;tx.dataset.nt=1;try{if(!csKo()&&typeof trS==='function')full=trS(full);}catch(e){}CS.tw={el:tx,full,iv:setInterval(()=>{n+=step;tx.textContent=full.slice(0,n);if(n>=full.length){clearInterval(CS.tw.iv);CS.tw=null;dlg.classList.add('dn');}},34)};return;}
 csNext(false);}
function csEnd(){if(!CS.on)return;const x=document.getElementById('csX');if(CS.tw){clearInterval(CS.tw.iv);CS.tw=null;}clearTimeout(CS.auto);CS.on=false;CS.lock=false;x.classList.remove('on');document.body.classList.remove('cs-on');const cb=CS.cb;CS.cb=null;try{persist();}catch(e){}if(cb)setTimeout(cb,60);}
/* ---------- 프롤로그 ---------- */
const CS_PRO=[
 {t:'card',bg:'gatecontrol',k:['31 YEARS AGO','31 YEARS AGO'],h:['공허의 관문','THE VOID GATE'],s:['제1함대 · 4,012명','FIRST FLEET · 4,012 SOULS'],d:3800},
 {t:'nar',x:['관문 저쪽에서 무언가가 이쪽으로 오고 있었다. 누군가는 막아야 했고, 제1함대가 그 누군가가 되었다.','Something was coming toward us from the far side of the Gate. Someone had to stop it, and the First Fleet became that someone.']},
 {t:'nar',x:['관문 통제실에는 열아홉 살 소위 한 명이 남았다. 그에게 맡겨진 것은 스위치 하나였다.','One nineteen-year-old ensign stayed behind in Gate control. He was left in charge of a single switch.']},
 {t:'say',w:'adm',e:'command',x:['소위. 우리가 돌아오지 않으면, 문을 닫아라.','Ensign. If we do not come back, close the door.']},
 {t:'say',w:'raven',a:'raven19',e:'surprise',n:['소위 레이븐 · 열아홉 살','Ensign Raven · age 19'],x:['…문을 닫으라고 하셨습니까? 함대가 아직 저쪽에 있는데요.','...Close the door, sir? With the fleet still on the far side?']},
 {t:'say',w:'adm',e:'worry',x:['그래서 명령이다, 소위. 부탁이었다면 자네는 못 했을 거다.','That is why it is an order, Ensign. Had it been a request, you could not have done it.']},
 {t:'say',w:'raven',a:'raven19',e:'worry',n:['소위 레이븐 · 열아홉 살','Ensign Raven · age 19'],x:['…제독님. 돌아오실 때까지 기다리겠습니다.','...Admiral. I will wait until you return.']},
 {t:'say',w:'adm',e:'smile',x:['기다리지 마라. …그리고 등불은 켜 둬라. 길 잃은 배가 돌아올 수 있게.','Do not wait. ...And keep a lantern lit, so a lost ship can find her way back.']},
 {t:'say',w:'raven',a:'raven19',e:'resolve',n:['소위 레이븐 · 열아홉 살','Ensign Raven · age 19'],x:['…알겠습니다. 등불은 꺼뜨리지 않겠습니다.','...Understood. I will not let the lantern go out.']},
 {t:'fx',a:.85},
 {t:'nar',x:['소위는 열한 시간을 더 기다린 뒤 문을 닫았다. 기록은 한 줄로 끝났다. "전원 실종."','The ensign waited eleven hours longer, then closed the door. The record ended in one line: "Lost with all hands."']},
 {t:'card',bg:'hangar',k:['PRESENT DAY','PRESENT DAY'],h:['제7함대','SEVENTH FLEET'],s:['사령관 레이븐 · 기함 격납고','COMMANDER RAVEN · FLAGSHIP HANGAR'],d:3400},
 {t:'say',w:'aria',e:'focus',x:['조종사님, 신원 확인이 끝났습니다. 오늘부터 제가 전술 안내를 맡습니다. 말이 짧아도 양해해 주세요. 짧은 말이 더 빨리 닿습니다.','Pilot, your identity is confirmed. From today I am your tactical guide. Forgive me if I am brief. Short words arrive sooner.']},
 {t:'say',w:'luna',e:'joy',x:['기체는 제가 밤새 닦아 놨어요! 긁히면… 음, 긁혀도 돼요. 살아서만 와요!','I polished your ship all night! If you scratch it... well, scratch it. Just come back alive!']},
 {t:'say',bg:['analysis','bridge'],w:'sera',e:'doubt',x:['성운 항로에 미확인 신호가 하나 있어요. 통계적으로는 잡음일 확률이 높아요. …통계적으로는요.','There is one unidentified signal on the nebula route. Statistically, it is probably noise. ...Statistically.']},
 {t:'say',w:'raven',e:'command',x:['전 함대, 출격 준비. 조종사, 하나만 기억해라. 돌아오는 것까지가 임무다.','All ships, prepare to launch. Pilot, remember one thing. The mission includes coming back.']},
 {t:'card',bg:'voidgate',k:['OVERDRIVE ARMADA','OVERDRIVE ARMADA'],h:['잊힌 함대','THE FORGOTTEN FLEET'],s:['SEASON 1','SEASON 1'],d:3600}];
function csPrologue(done){csPlay(CS_PRO,{black:true,done:()=>{csSave().pro=1;try{persist();}catch(e){}done&&done();}});}
(function(){const b=$('btnPlay');if(!b)return;b.addEventListener('click',e=>{if(CS.proPass||csSave().pro||!csAuto())return;if((save.runs||0)>0){csSave().pro=1;return;}e.stopImmediatePropagation();e.preventDefault();csPrologue(()=>{CS.proPass=true;b.click();});},true);})();
/* ---------- 스토리 장 컷신 ---------- */
const CS_CHBG={f5:['workbench','hangar'],f6:'commander',f7:'commander',f10:'voidgate',f11:'voidgate',f12:'voidgate',f13:'voidgate',f15:['polaris','bridge'],f16:['polaris','bridge'],f17:['polaris','commander']};
function csChapterScript(k){const i=CM_FLAGS.findIndex(f=>f.k===k),F=CM_FLAGS[i];if(!F)return[];const ko=csKo(),g=csT(F.g).replace(/\s*—\s*(다음 장에서 계속|To be continued)\s*$/,'');
 /* 본문을 두세 문장씩 나눠 내레이션으로 */const sen=g.match(/[^.!?。]+[.!?。]+["”’」]?\s*/g)||[g];const parts=[];let cur='';for(const s of sen){if((cur+s).length>(ko?78:150)&&cur){parts.push(cur.trim());cur=s;}else cur+=s;}if(cur.trim())parts.push(cur.trim());
 return[{t:'card',bg:CS_CHBG[k]||['bridge'],k:['CHAPTER '+String(i+1).padStart(2,'0'),'CHAPTER '+String(i+1).padStart(2,'0')],h:F.t,s:['잊힌 함대','THE FORGOTTEN FLEET']},...parts.map(p=>({t:'nar',x:p})),...F.L.map(l=>({t:'say',w:l[0],e:l[1],x:l[2]}))];}
function csChapters(ks,done){const sc=[];for(const k of ks){sc.push(...csChapterScript(k));csSave().ch[k]=1;}const fin=ks.includes('f17');if(!sc.length){done&&done();return;}csPlay(sc,{done:()=>{if(fin)csCredits(done);else done&&done();}});}
try{const _f=cmFlag;cmFlag=function(k){const r=_f.apply(this,arguments);try{if(r&&run&&!run.test)CS.pend.push(k);}catch(e){}return r;};}catch(e){}
try{const _or=openRoute;openRoute=function(){const a=arguments,self=this;try{if(csAuto()&&CS.pend.length&&run&&!run.test){const ks=CS.pend.splice(0);return void csChapters(ks,()=>_or.apply(self,a));}}catch(e){}return _or.apply(self,a);};}catch(e){}
/* ---------- 시즌 엔딩 크레딧 ---------- */
function csCredits(done){const x=document.getElementById('csX'),ko=csKo(),T=(a,b)=>ko?a:b;const name=(typeof pnGet==='function'&&pnGet())||T('조종사','The Pilot');const tot=save.total||{};
 CS.on=true;CS.q=[];CS.i=0;CS.cb=done||null;x.classList.add('on','blk');document.body.classList.add('cs-on');for(const s of['.card','.nar','.dlg'])x.querySelector(s).classList.remove('on');x.querySelectorAll('.art').forEach(e=>e.classList.remove('on'));
 const old=x.querySelector('.roll');if(old)old.remove();const r=document.createElement('div');r.className='roll';
 r.innerHTML=`<h3>OVERDRIVE ARMADA</h3><h2>${T('잊힌 함대','THE FORGOTTEN FLEET')}</h2><p>${T('시즌 1 · 완결','SEASON 1 · COMPLETE')}</p><h3>${T('출연','CAST')}</h3>`+
  ['raven','aria','luna','sera','daniel','elena'].map(id=>{const C=CREW[id];return`<div class="c" style="--c:${C.col}"><img src="${cmPortrait(id,'base')}" alt=""><div><b>${C.name}</b><span>${esc(csT(C.role))}</span></div></div>`;}).join('')+
  `<h3>${T('그리고','AND')}</h3><h2 style="font-size:clamp(22px,4vw,44px)">${esc(name)}</h2><p>${T('제7함대 조종사','Pilot, Seventh Fleet')}</p>
  <h3>${T('항해 기록','VOYAGE LOG')}</h3><p>${T('출격','Sorties')} ${(save.runs||0).toLocaleString()} · ${T('격추','Kills')} ${(tot.kills||0).toLocaleString()} · ${T('보스 격파','Bosses')} ${(tot.bosses||0).toLocaleString()}</p>
  <h3>${T('제1함대','FIRST FLEET')}</h3><p>${T('4,012명. 31년째 근무 중.','4,012 souls. Thirty-one years on watch.')}</p><p>${T('문 앞의 등불은 꺼지지 않는다.','The lantern before the door does not go out.')}</p>
  <h3>${T('다음 시즌','NEXT SEASON')}</h3><p>${T('"…현재 위치. 이상 없음."','"...Holding position. Nothing to report."')}</p><p style="opacity:.7">${T('점호는 계속된다.','The roll call continues.')}</p><div style="height:20vh"></div>`;
 x.appendChild(r);CS.bg=undefined;csBg('voidgate');x.classList.add('nr');x.querySelector('.skip').textContent=ko?'닫기 ›':'CLOSE ›';x.querySelector('.hint').textContent='';r.style.setProperty('--d','36s');
 r.addEventListener('animationend',()=>{if(CS.on&&!CS.q.length)csEnd();});csSave().fin=1;
 try{if(AU.ctx&&!AU.muted){const t=AU.ctx.currentTime;[0,4,7,12,16].forEach((n,i)=>vo('sine',220*2**(n/12),220*2**(n/12),5,.03,{at:t+i*.7,atk:1,rev:1,must:true}));}}catch(e){}}
/* ---------- 승무원 에피소드 ---------- */
const CS_EPS=[
{id:'aria1',bg:'hangar',w:'aria',t:['말이 짧은 이유','Why She Is Brief'],need:s=>(s.runs||0)>=2,hint:['출격 2회','2 sorties'],S:[
 {t:'nar',x:['새벽 4시의 격납고. 아리아는 혼자 시뮬레이터 앞에 서 있었다.','The hangar at four in the morning. Aria stood alone at the simulator.']},
 {t:'say',w:'aria',e:'focus',x:['조종사님. 이 시간에 깨어 계실 줄은 몰랐습니다. 저는 내일 항로를 다시 계산하고 있었습니다. 세 번째입니다.','Pilot. I did not expect you awake at this hour. I was recalculating tomorrow\'s course. For the third time.']},
 {t:'say',w:'aria',e:'worry',x:['제 첫 편대장은 다정한 분이었습니다. 무전이 늘 부드러웠습니다. 그래서 "회피"라는 말이 한 박자 늦었습니다.','My first flight leader was a gentle person. Always soft on the radio. So the word "evade" came one beat late.']},
 {t:'say',w:'aria',e:'base',x:['그날 이후로 저는 말을 짧게 합니다. 다정한 말은 착륙한 뒤에 해도 늦지 않습니다.','Since that day I keep my words short. Gentle words are not late if they wait until after landing.']},
 {t:'say',w:'aria',e:'smile',x:['그러니 조종사님이 착륙하시면 그때 말씀드리겠습니다. 오늘도 잘 돌아오셨습니다, 라고요.','So when you land, I will say it then. Welcome back. You did well today.']}]},
{id:'luna1',bg:'hangar',w:'luna',t:['만두의 이름','A Name for Dumpling'],need:s=>(s.runs||0)>=3,hint:['출격 3회','3 sorties'],S:[
 {t:'nar',x:['정비 구역. 루나는 호위기 날개 밑에 누워 콧노래를 부르고 있었다.','The maintenance bay. Luna lay under an escort\'s wing, humming.']},
 {t:'say',w:'luna',e:'joy',x:['조종사님! 얘는 만두, 쟤는 호떡, 저 끝에 긁힌 애는 붕어빵이에요. 이름을 붙이면 고장이 덜 나요. 진짜예요!','Pilot! This one is Dumpling, that one is Pancake, and the scratched one at the end is Goldfish. Named ships break down less. It\'s true!']},
 {t:'say',w:'luna',e:'worry',x:['…사실은요, 이름 없는 기체는 격추돼도 숫자 하나 줄어드는 걸로 끝나잖아요. 그게 싫어서요.','...Honestly, when a ship with no name goes down, a number just drops by one. I hate that.']},
 {t:'say',w:'luna',e:'confident',x:['이름이 있으면 누가 물어봐 줘요. "만두는 어떻게 됐어?" 하고요. 그럼 걔는 그냥 사라진 게 아닌 거예요.','With a name, someone asks. "What happened to Dumpling?" Then she didn\'t simply vanish.']},
 {t:'say',w:'luna',e:'smile',x:['그래서 조종사님 기체에도 이름을 붙였어요. 뭐냐면… 비밀이에요. 돌아오면 알려 줄게요. 매번요!','So I named your ship too. It\'s... a secret. I\'ll tell you when you come back. Every time!']}]},
{id:'raven1',bg:'commander',w:'raven',t:['4,012개의 이름','4,012 Names'],need:s=>(s.runs||0)>=4,hint:['출격 4회','4 sorties'],S:[
 {t:'nar',x:['사령관실 벽에는 그림도 훈장도 없다. 손으로 쓴 이름이 벽 한 면을 채우고 있을 뿐이다.','There are no pictures or medals on the commander\'s wall. Only handwritten names, filling one whole side.']},
 {t:'say',w:'raven',e:'base',x:['들어와라. 문은 닫지 않아도 된다. …나는 문 닫는 일에는 소질이 없다.','Come in. Leave the door open. ...I have no talent for closing doors.']},
 {t:'say',w:'raven',e:'resolve',x:['4,012명이다. 매년 한 번씩 다시 쓴다. 잉크가 바래면 이름도 바래는 것 같아서.','Four thousand and twelve. I rewrite them once a year. When the ink fades, it feels as if the names fade too.']},
 {t:'say',w:'raven',e:'base',x:['지휘관은 이름을 외우면 안 된다고 배웠다. 명령을 내리기 어려워진다고. 맞는 말이다. 그래서 외운다.','I was taught a commander must not learn names. It makes orders harder to give. That is correct. That is why I learn them.']},
 {t:'say',w:'raven',e:'command',x:['자네 이름도 외웠다. 그러니 내 명령이 더 어려워지게 만들지 마라. 살아서 돌아와라.','I have learned yours as well. So do not make my orders any harder. Come back alive.']}]},
{id:'sera1',bg:['analysis','bridge'],w:'sera',t:['통계의 바깥','Outside the Statistics'],need:s=>(s.runs||0)>=5,hint:['출격 5회','5 sorties'],S:[
 {t:'nar',x:['정보 분석실. 화면 열두 개가 켜져 있고, 세라의 찻잔은 식어 있다.','The analysis room. Twelve screens lit, and Sera\'s tea gone cold.']},
 {t:'say',w:'sera',e:'focus',x:['조종사님의 생환 확률을 출격마다 계산해요. 오늘은 71.4%였어요.','I calculate your odds of returning before every sortie. Today it was 71.4 percent.']},
 {t:'say',w:'sera',e:'doubt',x:['이상한 건요, 조종사님은 그 숫자보다 늘 조금 더 살아남아요. 제 모델에 없는 변수가 있어요.','The odd thing is, you always survive a little more than that number. There is a variable my model lacks.']},
 {t:'say',w:'sera',e:'smile',x:['한참 찾았는데, 아마 이거 같아요. 조종사님이 돌아오길 기다리는 사람 수. 그건 넣을 칸이 없었거든요.','I searched a long time, and I think it is this. The number of people waiting for you to return. There was no field for that.']},
 {t:'say',w:'sera',e:'focus',x:['그래서 칸을 하나 만들었어요. 지금 값은 4예요. 다니엘 씨와 엘레나 씨까지 넣으면 6이고요.','So I made one. The current value is four. Six, if I include Daniel and Elena.']}]},
{id:'guest1',bg:['dock','hangar'],w:'daniel',t:['배달 완료','Delivered'],need:s=>(s.runs||0)>=6&&(typeof cmMet!=='function'||cmMet('daniel')),hint:['출격 6회','6 sorties'],S:[
 {t:'nar',x:['민간 부두. 수송선 옆에 여객선 아우로라가 나란히 정박해 있다.','The civilian dock. A transport and the liner Aurora are moored side by side.']},
 {t:'say',w:'daniel',e:'joy',x:['조종사님! 지난번에 지켜 주신 화물, 무사히 배달했어요. 받는 분이 우셨어요. 약이었거든요.','Pilot! That cargo you protected, I delivered it safely. The person who received it cried. It was medicine.']},
 {t:'say',w:'elena',e:'smile',x:['우리 배 승객들도 전부 내렸어요. 한 명도 빠짐없이요. 명단을 세 번 확인했어요.','All our passengers disembarked too. Not one missing. I checked the list three times.']},
 {t:'say',w:'daniel',e:'worry',x:['솔직히 무서웠어요. 근데 무전에서 "호위기가 붙었다"는 말이 들리니까 손이 안 떨리더라고요.','Honestly, I was scared. But when the radio said "escort is with you," my hands stopped shaking.']},
 {t:'say',w:'elena',e:'focus',x:['군인이 아닌 사람들은 누가 자기를 지켜 주는지 얼굴을 몰라요. 그래서 제가 대신 말할게요. 고마워요.','People who are not soldiers never see the face of whoever protects them. So I will say it for them. Thank you.']},
 {t:'say',w:'daniel',e:'joy',x:['다음에 또 봬요! 아, 다음엔 구조 말고 그냥 인사하러요!','See you again! Oh, next time just to say hello, not to be rescued!']}]},
{id:'luna2',bg:['workbench','hangar'],w:'luna',t:['장갑판 안쪽','Inside the Armor Plate'],need:s=>((s.total||{}).bosses||0)>=6,hint:['보스 6기 격파','6 bosses defeated'],S:[
 {t:'nar',x:['루나의 작업대 위에는 31년 된 장갑판이 놓여 있다. 안쪽에 손글씨가 있다. "집에 가면 열어 볼 것."','A thirty-one-year-old armor plate lies on Luna\'s bench. Inside it, handwriting: "Open when I get home."']},
 {t:'say',w:'luna',e:'worry',x:['이걸 쓴 정비사는요, 볼트를 저랑 똑같은 순서로 조였어요. 대각선으로, 두 번에 나눠서요. 교본엔 없는 버릇이에요.','The mechanic who wrote this tightened bolts in the same order I do. Diagonally, in two passes. That habit is in no manual.']},
 {t:'say',w:'luna',e:'focus',x:['그래서 알아요. 이 사람은 기체를 아꼈어요. 아끼는 사람은 집에 가고 싶어 해요.','So I know. This person cared for the ship. People who care want to go home.']},
 {t:'say',w:'aria',e:'base',x:['루나. 그 장갑판은 증거물입니다. 개인 작업대에 두는 것은 규정 위반입니다.','Luna. That plate is evidence. Keeping it on a personal bench is against regulations.']},
 {t:'say',w:'luna',e:'confident',x:['알아요! 근데 창고에 넣으면 또 31년 동안 잊힐 거잖아요. 제가 매일 볼 거예요.','I know! But in storage it will be forgotten for another thirty-one years. I\'m going to look at it every day.']},
 {t:'say',w:'aria',e:'smile',x:['…규정 14조. "수리 중인 부품은 작업대에 둘 수 있다." 수리 중이라고 적어 두겠습니다.','...Regulation fourteen. "Parts under repair may remain on the bench." I will record it as under repair.']}]},
{id:'aria2',bg:'hangar',w:'aria',t:['착륙한 뒤에','After Landing'],need:s=>((s.total||{}).bosses||0)>=8,hint:['보스 8기 격파','8 bosses defeated'],S:[
 {t:'nar',x:['귀환 갑판. 아리아가 헬멧도 벗지 않은 채 기다리고 있었다.','The recovery deck. Aria was waiting, helmet still on.']},
 {t:'say',w:'aria',e:'worry',x:['오늘 세 번, 제 안내가 0.3초 늦었습니다. 보고서에 적겠습니다.','Three times today my call was three tenths of a second late. I will put it in the report.']},
 {t:'say',w:'luna',e:'joy',x:['아리아 언니, 그거 적지 말고 이거 먹어요! 조종사님 무사 귀환 기념 만두예요!','Aria, don\'t write that, eat this! Dumplings to celebrate the pilot\'s safe return!']},
 {t:'say',w:'aria',e:'doubt',x:['…기념할 일은 아닙니다. 귀환은 당연한 일이어야 합니다.','...It is not something to celebrate. Returning ought to be a matter of course.']},
 {t:'say',w:'aria',e:'smile',x:['하지만 당연한 일이 매번 일어나 주는 것은 감사한 일이 맞습니다. 하나 주세요.','But when a matter of course keeps happening every time, that does deserve thanks. One, please.']},
 {t:'say',w:'aria',e:'smile',x:['조종사님. 오늘도 잘 돌아오셨습니다. …이 말은 몇 번을 해도 익숙해지지 않네요.','Pilot. Welcome back. You did well today. ...However often I say this, I never get used to it.']}]},
{id:'sera2',bg:['analysis','bridge'],w:'sera',t:['11초','Eleven Seconds'],need:s=>((s.total||{}).bosses||0)>=10,hint:['보스 10기 격파','10 bosses defeated'],S:[
 {t:'nar',x:['세라는 점호 신호를 2,000시간 넘게 들었다. 이제는 꿈에서도 이름이 순서대로 나온다.','Sera has listened to the roll call for over two thousand hours. Now the names come in order even in her dreams.']},
 {t:'say',w:'sera',e:'worry',x:['4,012번째 이름 뒤의 11초요. 처음엔 기계의 지연이라고 생각했어요.','The eleven seconds after the 4,012th name. At first I thought it was machine lag.']},
 {t:'say',w:'sera',e:'focus',x:['아니었어요. 대답을 기다리는 시간이었어요. 누군가 프로그램에 "기다림"을 넣은 거예요. 31년 전에, 일부러.','It was not. It was time left for an answer. Someone wrote "waiting" into the program. Thirty-one years ago, on purpose.']},
 {t:'say',w:'raven',e:'base',x:['제독의 버릇이다. 점호 때 늘 11초를 줬다. 늦잠 잔 녀석이 뛰어올 시간이라고.','The admiral\'s habit. Always eleven seconds at roll call. Time for whoever overslept to come running.']},
 {t:'say',w:'sera',e:'smile',x:['…그럼 그 11초는 고장이 아니라 다정함이네요. 분류를 바꿀게요. "잡음"에서 "사람"으로요.','...Then those eleven seconds are not a fault. They are kindness. I will change the label. From "noise" to "people."']}]},
{id:'raven2',bg:['rooftop','commander'],w:'raven',t:['열아홉 살','Nineteen'],need:s=>((s.total||{}).bosses||0)>=12,hint:['보스 12기 격파','12 bosses defeated'],S:[
 {t:'nar',x:['관제탑 옥상. 레이븐은 관문이 있는 쪽 하늘을 보고 있었다.','The roof of the control tower. Raven was looking at the part of the sky where the Gate lies.']},
 {t:'say',w:'raven',e:'base',x:['열아홉 살 때 나는 스위치가 무거운 줄 알았다. 틀렸다. 스위치는 가볍다. 무거운 건 그다음 31년이다.','At nineteen I thought the switch would be heavy. I was wrong. The switch is light. What is heavy is the thirty-one years after.']},
 {t:'say',w:'sera',e:'worry',x:['사령관님. 기록을 전부 확인했어요. 그날 사령관님은 명령 시각보다 11시간을 더 기다리셨어요.','Commander. I went through every record. That day you waited eleven hours past the ordered time.']},
 {t:'say',w:'raven',e:'doubt',x:['…그건 기록에서 지웠을 텐데.','...That should have been erased from the record.']},
 {t:'say',w:'sera',e:'focus',x:['지워진 기록을 찾는 게 제 일이에요. 그리고 11시간은 명령 위반이 아니에요. 사람이었다는 증거예요.','Finding erased records is my job. And eleven hours is not a breach of orders. It is evidence that you were human.']},
 {t:'say',w:'raven',e:'smile',x:['…분석관. 그 문장은 보고서에 넣지 마라. 내가 따로 적어 두겠다.','...Analyst. Leave that sentence out of the report. I will write it down myself.']}]}];
const csEpNew=()=>CS_EPS.filter(E=>{try{return E.need(save)&&!csSave().ep[E.id];}catch(e){return false;}});
function csEpisode(id,done){const E=CS_EPS.find(e=>e.id===id);if(!E)return;const n=CS_EPS.indexOf(E)+1;csPlay([{t:'card',k:['CREW EPISODE '+String(n).padStart(2,'0'),'CREW EPISODE '+String(n).padStart(2,'0')],h:E.t,s:[CREW[E.w].name,CREW[E.w].name],d:3000,bg:E.bg},...E.S],{done:()=>{csSave().ep[id]=1;try{persist();}catch(e){}csChip();done&&done();}});}
function csChip(){let c=document.getElementById('epChip');if(!c){c=document.createElement('button');c.id='epChip';c.type='button';document.body.appendChild(c);c.addEventListener('click',()=>{const E=csEpNew()[0];if(E)csEpisode(E.id);});}
 const on=typeof state!=='undefined'&&state==='title'&&!run&&!CS.on;const E=on?csEpNew()[0]:null;c.classList.toggle('on',!!E);if(E&&c.dataset.id!==E.id+csKo()){c.dataset.id=E.id+csKo();c.innerHTML=`<img src="${cmPortrait(E.w,'smile')}" alt=""><div style="min-width:0"><small>${csKo()?'새 에피소드':'NEW EPISODE'} ▶</small><b>${CREW[E.w].name} — ${esc(csT(E.t))}</b></div>`;}}
setInterval(()=>{try{csChip();}catch(e){}},900);
/* 스토리 탭: 프롤로그·에피소드·장 다시 보기 */
try{const _h=cmStoryHTML;cmStoryHTML=function(){let h=_h.apply(this,arguments);try{const ko=csKo(),T=(a,b)=>ko?a:b,c=cmSave(),seen=csSave().ep;
  const open=CM_FLAGS.filter(F=>c.flags[F.k]);let i=0;h=h.replace(/<div class="fl"><h4>/g,m=>{const F=open[i++];return F?`<div class="fl"><button class="csR" data-cs="ch:${F.k}">▶ ${T('컷신','Scene')}</button><h4>`:m;});
  const eps='<div class="epL">'+`<button data-cs="pro"><img src="${cmPortrait('raven','base')}" alt=""><div><b>${T('프롤로그 — 공허의 관문','Prologue — The Void Gate')}</b><span>▶ ${T('다시 보기','Watch again')}</span></div></button>`+
   CS_EPS.map(E=>{let ok=false;try{ok=E.need(save);}catch(e){}return`<button ${ok?`data-cs="ep:${E.id}"`:''} class="${ok?(seen[E.id]?'':'nw'):'lk'}"><img src="${cmPortrait(E.w,ok?'smile':'base')}" alt="" style="${ok?'':'filter:grayscale(1) brightness(.5)'}"><div><b>${CREW[E.w].name} — ${ok?esc(csT(E.t)):'? ? ?'}</b><span>${ok?(seen[E.id]?'▶ '+T('다시 보기','Watch again'):'▶ '+T('새 에피소드','New episode')):T('잠김','Locked')+' — '+csT(E.hint)}</span></div></button>`;}).join('')+
   (csSave().fin?`<button data-cs="fin"><img src="${cmPortrait('sera','smile')}" alt=""><div><b>${T('시즌 1 엔딩 크레딧','Season 1 End Credits')}</b><span>▶ ${T('다시 보기','Watch again')}</span></div></button>`:'')+'</div>';
  h=h.replace('<div class="fl',`<h4 style="margin:6px 0 8px;font:700 11px 'Chakra Petch',sans-serif;letter-spacing:.3em;color:#a879ff">${T('승무원 에피소드','CREW EPISODES')}</h4>`+eps+'<div class="fl');}catch(e){}return h;};}catch(e){}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-cs]');if(!b)return;e.stopPropagation();const v=b.dataset.cs,re=()=>{try{if(document.getElementById('crewScr').classList.contains('on'))cmOpenScr('story');}catch(e){}};
 if(v==='pro')csPrologue(re);else if(v==='fin')csCredits(re);else if(v.startsWith('ep:'))csEpisode(v.slice(3),re);else if(v.startsWith('ch:'))csPlay(csChapterScript(v.slice(3)),{done:re});},true);
/* ---------- 보스 격파 연출 ---------- */
const CK={b:null,dy:false};
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);try{
  if(boss&&boss!==CK.b){CK.b=boss;CK.dy=false;CK.name=boss.def&&boss.def.name;}
  if(CK.b&&boss===CK.b&&boss.st==='dying'&&!CK.dy){CK.dy=true;try{slowmo(.35,1.2);}catch(e){}const s=document.getElementById('ckS');s.classList.remove('on');void s.offsetWidth;s.classList.add('on');}
  if(CK.b&&!boss){const nm=CK.name;const was=CK.dy;CK.b=null;CK.dy=false;if(was&&run&&!run.test&&state==='play'){const k=document.getElementById('ckK');let bn='';try{bn=document.getElementById('bp').textContent||'';}catch(e){}k.innerHTML=`<small>${csKo()?'목표 침묵 · TARGET SILENCED':'TARGET SILENCED'}</small><b>${esc(tr(nm||''))}</b><i></i><em>${esc(bn)}</em>`;document.body.classList.add('ck-on');clearTimeout(CK.to);CK.to=setTimeout(()=>document.body.classList.remove('ck-on'),3300);k.classList.remove('on');void k.offsetWidth;k.classList.add('on');
    const s=document.getElementById('ckS');s.classList.remove('on');void s.offsetWidth;s.classList.add('on');try{slowmo(.4,.9);}catch(e){}}}
 }catch(e){}};}
/* ---------- 에피소드 엔딩(결과 화면) ---------- */
const CS_TEASE=[['누군가, 이름을 부르고 있다.','Someone is calling names.'],['이름은 모두 4,012개였다.','There were 4,012 names in all.'],['30년 전에 지워진 장이 있다.','A chapter was erased thirty years ago.'],['강철이 묻는다. 소속을 밝혀라.','The steel asks: identify yourself.'],['장갑판 안쪽에, 손으로 쓴 글씨.','Inside the armor plate, handwriting.'],['사령관은 놀라지 않았다.','The commander was not surprised.'],['문을 닫은 사람이 입을 연다.','The one who closed the door begins to speak.'],['그들은 공격하는 것이 아니다.','They are not attacking.'],['암구호를 아는 사람은 이제 한 명뿐.','Only one person still knows the password.'],['관문이, 열려 있다.','The Gate is open.'],
 ['빛이 휘어지는 곳에 배 한 척이 서 있다.','Where light bends, a single ship stands.'],['"나를 멈춰 세워라."','"Halt me."'],['31년의 근무가 끝난다.','Thirty-one years of watch come to an end.'],['꺼진 등불 대신, 무언가가 이름을 부른다.','With the lantern dark, something else calls the names.'],['얼음 밑에 편지 한 통이 묻혀 있다.','A letter lies buried under the ice.'],['삭제되지 않은 마지막 장.','The last chapter, never deleted.'],['문은 안쪽에서만 잠긴다.','The door locks only from within.']];
const CS_ENDQ={win:[['raven','resolve',['기록해 둬라. 오늘 이 하늘은 우리가 지켰다.','Put it on record. Today, this sky was ours to keep, and we kept it.']],['aria','smile',['오늘도 잘 돌아오셨습니다. 이 말은 착륙한 뒤에만 합니다.','Welcome back. You did well. I only say this after landing.']],['luna','joy',['기체 상태가 엉망이에요! …그러니까 잘 싸웠다는 뜻이에요.','Your ship is a wreck! ...Which means you fought well.']],['sera','smile',['예측보다 12% 더 살아남으셨어요. 모델을 또 고쳐야겠네요.','You survived twelve percent past my forecast. I will have to fix the model again.']]],
 lose:[['luna','smile',['괜찮아요. 부서진 건 제가 고칠게요. 조종사님은 자고 와요.','It\'s okay. I\'ll fix what broke. You go and sleep.']],['sera','focus',['오늘 기록이 다음 출격의 생환 확률을 2% 올려 줄 거예요.','Today\'s data will raise your odds on the next sortie by two percent.']],['aria','worry',['패배가 아닙니다. 정보 수집입니다. 다음에는 제가 더 빨리 안내하겠습니다.','This is not a defeat. It is reconnaissance. Next time I will call it sooner.']],['raven','base',['돌아왔으면 됐다. 나머지는 내일 다시 한다.','You came back. That is enough. The rest we do again tomorrow.']]]};
function csEpEnd(){try{if(!run||run.test)return;const p=document.querySelector('#over .panel');if(!p)return;let e=document.getElementById('epEnd');if(!e){e=document.createElement('div');e.id='epEnd';}const side=innerWidth>=1100;e.classList.toggle('side',side);if(side){if(e.parentNode!==p.parentNode)p.parentNode.appendChild(e);}else{const big=p.querySelector('.big');if(e.previousElementSibling!==big)(big||p.firstChild).insertAdjacentElement('afterend',e);}
  const ko=csKo(),T=(a,b)=>ko?a:b,c=cmSave(),n=CM_FLAGS.filter(F=>c.flags[F.k]).length;const got=CS.runCh&&CS.runCh.length?CM_FLAGS.find(F=>F.k===CS.runCh[CS.runCh.length-1]):null;
  const title=got?csT(got.t):T(`${tr(sector.name)}의 하늘`,`The Sky over ${tr(sector.name)}`);const Q=pick(CS_ENDQ[run.bosses>0?'win':'lose']),C=CREW[Q[0]];
  const tz=n<CS_TEASE.length?csT(CS_TEASE[n]):T('시즌 1 완결 — 점호는 계속된다.','Season 1 complete — the roll call continues.');
  e.innerHTML=`<div class="k">EPISODE ${String(save.runs||1).padStart(2,'0')} · END</div><div class="h">${esc(title)}</div><div class="qt" style="--c:${C.col}"><img src="${cmPortrait(Q[0],Q[1])}" alt=""><span><b>${C.name}</b>${esc(csT(Q[2]))}</span></div><div class="nx"><b>${T('다음 이야기','NEXT')}</b>${esc(tz)}</div>`;}catch(e){}}
try{const _nr=newRun;newRun=function(){CS.pend=[];CS.runCh=[];return _nr.apply(this,arguments);};}catch(e){}
try{const _f2=cmFlag;cmFlag=function(k){const r=_f2.apply(this,arguments);try{if(r&&CS.runCh)CS.runCh.push(k);}catch(e){}return r;};}catch(e){}
try{const _sh=showScreen;showScreen=function(id){const r=_sh.apply(this,arguments);try{if(id==='over'){csEpEnd();if(csAuto()&&CS.pend.length&&run&&!run.test){const ks=CS.pend.splice(0);setTimeout(()=>csChapters(ks),500);}}}catch(e){}return r;};}catch(e){}
window.__armada.cine={CS,csPlay,csPrologue,csEpisode,csChapters,csCredits,CS_EPS,csEpEnd,csChapterScript};
