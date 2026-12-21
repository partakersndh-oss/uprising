/* 오버드라이브 아마다 — 조작법 안내
   · 출격 시작 시 조작 카드 자동 표시(처음 3회는 크게·멈춤 없이 7초, 이후 작은 카드 4초)
   · 타이틀·일시정지 메뉴에 "조작법" 버튼 · 키보드/터치 환경에 맞춰 내용 전환 */
'use strict';
{const st=document.createElement('style');st.textContent=`
#helpCard{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%) scale(.96);z-index:30;pointer-events:none;opacity:0;transition:opacity .35s,transform .35s;min-width:min(520px,92vw);
 background:linear-gradient(180deg,rgba(8,16,30,.9),rgba(6,10,20,.92));border:1px solid rgba(110,220,255,.35);border-radius:16px;padding:20px 24px 16px;box-shadow:0 0 40px rgba(40,160,255,.25),inset 0 0 30px rgba(40,160,255,.08);color:#dff4ff;font-family:system-ui,"Noto Sans KR",sans-serif}
#helpCard.on{opacity:1;transform:translate(-50%,-50%) scale(1)}#helpCard.modal.on{pointer-events:auto}
#helpCard.mini{top:auto;bottom:16vh;transform:translate(-50%,0);min-width:0;padding:10px 16px}#helpCard.mini.on{transform:translate(-50%,0)}
#helpCard h3{margin:0 0 4px;font:800 18px/1.2 system-ui,sans-serif;letter-spacing:4px;color:#7ff6ff;text-align:center}
#helpCard .sub{text-align:center;font-size:12px;color:#8fb8cc;margin-bottom:14px;letter-spacing:1px}
#helpCard .row{display:flex;align-items:center;gap:12px;padding:6px 0;border-top:1px solid rgba(255,255,255,.06)}
#helpCard .row:first-of-type{border-top:0}
#helpCard .k{display:flex;gap:4px;min-width:150px;justify-content:flex-end;flex-wrap:wrap}
#helpCard kbd{display:inline-block;min-width:26px;padding:4px 8px;border-radius:6px;background:linear-gradient(180deg,#24384c,#132232);border:1px solid #4a7a9a;border-bottom-width:3px;font:700 13px/1 system-ui,sans-serif;color:#fff;text-align:center}
#helpCard kbd.w{min-width:90px}
#helpCard .d{font-size:14px;line-height:1.35}#helpCard .d small{display:block;color:#8fb8cc;font-size:12px}
#helpCard .tip{margin-top:12px;text-align:center;font-size:12px;color:#ffd890}
#helpCard .close{margin-top:14px;text-align:center}#helpCard .close button{pointer-events:auto}
#helpCard .bar{height:3px;margin-top:12px;background:rgba(255,255,255,.1);border-radius:2px;overflow:hidden}#helpCard .bar i{display:block;height:100%;background:#46e6ff;width:100%}
#helpCard.mini .row{border:0;padding:2px 0}#helpCard.mini .sub,#helpCard.mini .tip,#helpCard.mini h3{display:none}#helpCard.mini .mrow{display:flex;gap:14px;align-items:center;font-size:13px;flex-wrap:wrap;justify-content:center}`;document.head.appendChild(st);
 const c=document.createElement('div');c.id='helpCard';document.body.appendChild(c);}
const isTouch=()=>matchMedia('(pointer:coarse)').matches||('ontouchstart'in window&&!matchMedia('(pointer:fine)').matches);
function helpHTML(mode){const t=isTouch(),ph=P.frame==='phantom';
 const rows=t?[
  ['<kbd class="w">드래그</kbd>','기체 이동','화면 아무 곳이나 끌면 따라 움직임 · 사격은 자동'],
  ['<kbd class="w">폭탄 버튼</kbd>','폭탄','적 탄막·장애물 제거 + 화면 전체 공격 + 잠시 무적'],
  ['<kbd class="w">회피 버튼</kbd>','순간이동 회피'+(ph?'':' (팬텀 기체)'),'짧은 무적 순간이동'],
  ['<kbd class="w">Ⅱ 버튼</kbd>','일시정지','']]:[
  ['<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd><span style="opacity:.5;padding:0 2px">/</span><kbd>↑</kbd><kbd>←</kbd><kbd>↓</kbd><kbd>→</kbd>','기체 이동','사격은 자동 · 마우스 드래그로도 이동 가능'],
  ['<kbd class="w">Space</kbd><kbd>B</kbd>','폭탄','적 탄막·장애물 제거 + 화면 전체 공격 + 1.2초 무적'],
  ['<kbd class="w">Shift</kbd><kbd>X</kbd>','순간이동 회피'+(ph?'':' <small style="display:inline;color:#8fb8cc">(팬텀 기체 전용)</small>'),'짧은 무적 순간이동 · 재사용 대기 2.4초'],
  ['<kbd>P</kbd><kbd>Esc</kbd>','일시정지',''],['<kbd>M</kbd>','소리 켜기/끄기','']];
 if(mode==='mini')return`<div class="mrow">${t?'<span><kbd>드래그</kbd> 이동</span><span><kbd>폭탄 버튼</kbd> 폭탄</span>':'<span><kbd>WASD</kbd>/<kbd>방향키</kbd> 이동</span><span><kbd>Space</kbd> 폭탄</span>'+(ph?'<span><kbd>Shift</kbd> 회피</span>':'')+'<span><kbd>P</kbd> 일시정지</span>'}</div><div class="bar"><i></i></div>`;
 return`<h3>조작법</h3><div class="sub">${t?'터치 조작':'키보드 조작'} · 사격은 자동입니다</div>${rows.map(r=>`<div class="row"><div class="k">${r[0]}</div><div class="d">${r[1]}${r[2]?`<small>${r[2]}</small>`:''}</div></div>`).join('')}
 <div class="tip">게이트는 기체를 좌우로 옮겨 원하는 쪽으로 통과 · 바뀌는 게이트는 타이밍을 맞추세요</div>${mode==='modal'?'<div class="close"><button class="btn" id="helpClose" type="button">확인</button></div>':'<div class="bar"><i></i></div>'}`;}
let helpT=0,helpDur=0,helpModalPrev=null;
function showHelp(mode='auto'){const c=$('helpCard');const m=mode==='auto'?((save.helpN||0)<3?'big':'mini'):mode;c.className='';c.innerHTML=helpHTML(m);if(m==='mini')c.classList.add('mini');if(m==='modal')c.classList.add('modal');c.style.pointerEvents='';void c.offsetWidth;c.classList.add('on');
 if(m==='modal'){helpDur=0;$('helpClose').onclick=hideHelp;}else{helpDur=helpT=m==='mini'?4.5:6.5;}}
function hideHelp(){const c=$('helpCard');c.classList.remove('on','modal');c.style.pointerEvents='none';helpDur=0;}
let helpLast=performance.now();(function tick(){requestAnimationFrame(tick);const now=performance.now(),dt=Math.min(.25,(now-helpLast)/1000);helpLast=now;if(helpDur>0){helpT-=dt;const b=document.querySelector('#helpCard .bar i');if(b)b.style.width=Math.max(0,helpT/helpDur*100)+'%';if(helpT<=0||state!=='play')hideHelp();}})();
/* 출격 시작 시 자동 표시 */
const _newRunH=newRun;newRun=function(){_newRunH();setTimeout(()=>{if(state==='play'&&!(run&&run.test&&save.helpN>=3)){showHelp('auto');save.helpN=(save.helpN||0)+1;persist&&persist();}},900);};
/* 키 입력 시 큰 카드는 2초 뒤 축소 */
addEventListener('keydown',e=>{if($('helpCard').classList.contains('modal')&&['Escape','Enter','Space'].includes(e.code)){e.preventDefault();hideHelp();return;}if(helpDur>0&&!$('helpCard').classList.contains('mini')&&(['Space','KeyB','KeyP','Escape'].includes(e.code)||(helpDur-helpT>2.5&&/^(Key[WASD]|Arrow)/.test(e.code))))hideHelp();});
/* 메뉴 버튼 */
$('btnTest').insertAdjacentHTML('beforebegin','<button class="btn2" id="btnHelp" type="button">조작법 <small>키보드·터치 조작 안내</small></button>');
$('btnHelp').addEventListener('click',()=>{SFX.click&&SFX.click();showHelp('modal');});
$('btnResume').insertAdjacentHTML('afterend','<button class="btn2" id="btnHelpP" type="button">조작법 보기</button>');
$('btnHelpP').addEventListener('click',()=>{SFX.click&&SFX.click();showHelp('modal');});
const _showScreenH=showScreen;showScreen=function(n){const c=$('helpCard');if(c.classList.contains('modal')&&n!=='pause'&&n!=='title')hideHelp();return _showScreenH(n);};
window.__armada.showHelp=showHelp;
