/* v23.5 — 조종사 이름
   · 첫 출격 전에 이름(호출 부호)을 입력. 승무원이 「조종사님」 대신 「○○님」으로 부름(사령관은 「○○」)
   · 건너뛰면 지금처럼 「조종사」로 부름. 승무원 · 통신 화면의 「이름 변경」에서 언제든 바꿀 수 있음
   · 저장: save.pilot (최대 12자) */
'use strict';
function pnGet(){const n=save&&typeof save.pilot==='string'?save.pilot.trim():'';return n;}
/* 호칭만 바꿈: 직업을 뜻하는 「조종사」(예: 조종사 다니엘, 좋은 조종사다)는 그대로 둠 */
function cmName(s){const n=pnGet();if(!n||!s)return s;if(s.indexOf('조종사')<0&&!/pilot/i.test(s))return s;
 return s.replace(/조종사님/g,n+'님').replace(/조종사(?=[.,!?…](\s|$))/g,n)
  .replace(/\b[Tt]he pilot\b/g,n).replace(/(^|[.!?…—] |, )[Pp]ilot(?=[,.!?])/g,(m,a)=>a+n);}
(function(){const st=document.createElement('style');st.textContent=`
#pnM{position:fixed;inset:0;z-index:80;display:none;align-items:center;justify-content:center;background:rgba(2,5,14,.82);backdrop-filter:blur(4px);font-family:"Chakra Petch","Noto Sans KR",system-ui,sans-serif;padding:16px}
#pnM.on{display:flex}#pnM .bx{width:min(560px,100%);background:linear-gradient(150deg,rgba(8,18,42,.97),rgba(5,10,24,.97));border:1px solid rgba(37,191,255,.55);border-left:3px solid #25BFFF;padding:18px 20px 18px 16px;clip-path:polygon(0 0,calc(100% - 18px) 0,100% 18px,100% 100%,18px 100%,0 calc(100% - 18px));animation:pnIn .35s ease both}
@keyframes pnIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
#pnM .top{display:flex;gap:14px;align-items:flex-start}#pnM .top img{width:86px;height:104px;object-fit:cover;object-position:50% 18%;border:1px solid #25BFFF;flex:none;clip-path:polygon(0 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%)}
#pnM .tg{font:700 10px "Chakra Petch",sans-serif;letter-spacing:.28em;color:#25BFFF}#pnM .nm{font-weight:800;font-size:19px;color:#fff;letter-spacing:.07em;margin-top:2px}#pnM .nm small{font-size:11px;color:#25BFFF;margin-left:10px;letter-spacing:.12em}
#pnM .sp{margin-top:8px;padding:9px 12px;background:rgba(4,8,20,.62);border:1px solid rgba(255,255,255,.1);border-radius:2px 10px 10px 10px;font:600 14px/1.55 "Noto Sans KR",sans-serif;color:#eef4ff;word-break:keep-all}
#pnM label{display:block;margin:16px 0 6px;font:700 11px "Chakra Petch",sans-serif;letter-spacing:.24em;color:#8fb8dc}
#pnM input{width:100%;box-sizing:border-box;font:700 22px "Noto Sans KR","Chakra Petch",sans-serif;color:#fff;background:rgba(2,6,16,.8);border:1px solid rgba(37,191,255,.5);border-radius:8px;padding:10px 14px;outline:none;letter-spacing:.04em}#pnM input:focus{border-color:#7fe0ff;box-shadow:0 0 0 3px rgba(37,191,255,.2)}
#pnM .pv{min-height:1.5em;margin-top:8px;font:600 13px "Noto Sans KR",sans-serif;color:#9fc8e8}#pnM .pv b{color:#fff}
#pnM .bt{display:flex;gap:10px;justify-content:flex-end;margin-top:14px;flex-wrap:wrap}#pnM button{font:800 15px "Noto Sans KR","Chakra Petch",sans-serif;border-radius:10px;padding:10px 20px;cursor:pointer;border:1px solid rgba(120,170,220,.4);background:rgba(20,36,70,.6);color:#cfe4ff}
#pnM button.ok{background:linear-gradient(90deg,#1fb4ff,#4a7dff);border-color:#7fd0ff;color:#fff}#pnM button.ok:disabled{opacity:.45;cursor:default}
@media(max-height:480px){#pnM .top img{width:56px;height:68px}#pnM .sp{font-size:12.5px;padding:6px 10px}#pnM label{margin-top:8px}#pnM input{font-size:17px;padding:7px 12px}#pnM .bt{margin-top:8px}#pnM button{padding:7px 16px;font-size:13.5px}}`;document.head.appendChild(st);
 const m=document.createElement('div');m.id='pnM';m.innerHTML='<div class="bx"><div class="top"><img alt=""><div style="flex:1;min-width:0"><div class="tg"></div><div class="nm"></div><div class="sp"></div></div></div><label for="pnI"></label><input id="pnI" type="text" maxlength="12" autocomplete="off" spellcheck="false"><div class="pv"></div><div class="bt"><button type="button" class="sk"></button><button type="button" class="ok"></button></div></div>';document.body.appendChild(m);
 const I=m.querySelector('input');for(const ev of['keydown','keyup','keypress'])I.addEventListener(ev,e=>{e.stopPropagation();if(ev==='keydown'&&e.key==='Enter'){e.preventDefault();m.querySelector('.ok').click();}});
 m.addEventListener('pointerdown',e=>e.stopPropagation());
 I.addEventListener('input',()=>pnPrev());
 m.querySelector('.ok').addEventListener('click',()=>{const n=pnClean(I.value);if(!n)return;save.pilot=n;pnClose();});
 m.querySelector('.sk').addEventListener('click',()=>{if(save.pilot===undefined)save.pilot='';pnClose();});})();
const PNM={cb:null};
function pnClean(v){return String(v||'').replace(/[<>&"'`\\\n\r\t]/g,'').replace(/\s+/g,' ').trim().slice(0,12);}
function pnPrev(){const m=$('pnM'),n=pnClean(m.querySelector('input').value),ko=cmKo();m.querySelector('.ok').disabled=!n;
 m.querySelector('.pv').innerHTML=n?(ko?`아리아: “<b>${esc(n)}님</b>, 잘 부탁드립니다.” · 레이븐: “<b>${esc(n)}</b>, 출격하라.”`:`Aria: “A pleasure, <b>${esc(n)}</b>.” · Raven: “<b>${esc(n)}</b>, launch.”`):(ko?'비워 두고 건너뛰면 「조종사님」으로 부릅니다.':'Skip to be called simply “pilot”.');}
function pnOpen(cb){PNM.cb=cb||null;const m=$('pnM'),ko=cmKo(),C=CREW.aria,first=!pnGet();m.querySelector('img').src=cmPortrait('aria',first?'smile':'base');m.querySelector('.tg').textContent=ko?'신원 확인 · PILOT REGISTRY':'PILOT REGISTRY';
 m.querySelector('.nm').innerHTML=C.name+'<small>'+(ko?C.role[0]:C.role[1])+'</small>';
 m.querySelector('.sp').textContent=first?(ko?'출격 전에 하나만 확인하겠습니다. 앞으로 뭐라고 불러 드리면 될까요? 편하신 이름을 알려 주세요.':'One thing before launch. What should we call you? Any name you are comfortable with.'):(ko?'호출 이름을 바꾸시겠습니까? 새 이름을 알려 주시면 전 승무원에게 전달하겠습니다.':'Would you like to change your call name? Tell me the new one and I will inform the whole crew.');
 m.querySelector('label').textContent=ko?'조종사 이름 (최대 12자)':'PILOT NAME (UP TO 12 CHARACTERS)';m.querySelector('.sk').textContent=first?(ko?'건너뛰기':'Skip'):(ko?'취소':'Cancel');m.querySelector('.ok').textContent=ko?'확인':'Confirm';
 const I=m.querySelector('input');I.value=pnGet();I.placeholder=ko?'예: 대현':'e.g. Alex';pnPrev();m.classList.add('on');setTimeout(()=>{try{I.focus();I.select();}catch(e){}},60);}
function pnClose(){$('pnM').classList.remove('on');try{persist();}catch(e){}const cb=PNM.cb;PNM.cb=null;if(cb)try{cb();}catch(e){}}
/* 첫 출격 전에 이름 묻기: 출격 단추를 한 번 가로챔 */
(function(){const b=$('btnPlay');if(!b)return;b.addEventListener('click',e=>{if(save.pilot!==undefined||PNM.pass)return;if(navigator.webdriver&&!PNM.force)return;/* 자동 검사에서는 PNM.force를 켰을 때만 물음 */e.stopImmediatePropagation();e.preventDefault();pnOpen(()=>{PNM.pass=true;b.click();PNM.pass=false;});},true);})();
/* 이름을 정한 뒤 첫 브리핑에서 한 번 환영 */
{const _ss=startStage;startStage=function(){const r=_ss.apply(this,arguments);try{const n=pnGet(),c=cmSave();if(n&&run&&!run.test&&c.hello!==n){c.hello=n;setTimeout(()=>{if(state==='play')cmSay('hello_'+n,'aria',[`${n}님, 호출 이름을 전 승무원에게 전달했습니다. 오늘도 무사히 돌아와 주세요.`,`${n}, I have passed your call name to the whole crew. Come back safe today as well.`],{pri:4,dur:4,ex:'smile',cat:'info',cd:1});},6200);}}catch(e){}return r;};}
window.__armada.pn={pnOpen,pnGet,cmName};
