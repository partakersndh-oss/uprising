/* v20.7 — 다국어 화면 검증 후 레이아웃 보정 (한국어 외 언어에만 적용)
   · 상점 모서리 리본(한정·인기·최고 가치)이 잘리던 문제 → 길이에 맞는 배지로
   · 격납고 업그레이드 '다음:' 설명이 말줄임으로 잘리던 문제 → 두 줄까지 줄바꿈
   · 무기·기체 이름이 카드 폭을 넘던 문제 → 글자 크기 자동 축소·줄바꿈
   · 도감 탭이 화면 밖으로 밀리던 문제 → 작은 화면에서 탭 간격·글자 축소
   · 항로 카드 상단 태그가 위험도 표시와 겹치던 문제 → 줄 나눔 정렬
   · 모바일 임무 패널: 긴 언어에서 좁아지지 않게 폭 확대·설명 글자 축소 */
'use strict';
if(I18N.lang!=='ko'){const st=document.createElement('style');st.textContent=`
#shopP .tag,.tag{transform:none!important;top:8px!important;right:8px!important;padding:2px 8px!important;border-radius:4px;font-size:10px!important;letter-spacing:.02em!important;max-width:60%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;box-shadow:0 0 10px rgba(255,74,122,.5)}
.hgU span{white-space:normal!important;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;line-height:1.3}
.hgU b{font-size:13px}
.hgTh b{white-space:normal!important;font-size:10.5px!important;line-height:1.15;min-height:2.3em;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow-wrap:anywhere}
#cdx .tabs{flex-wrap:nowrap;scrollbar-width:none}#cdx .tabs>*{flex:0 0 auto}
@media(max-width:520px){#cdx .tabs>*{padding:6px 10px!important;font-size:12px!important}}
.route .tp{display:flex;justify-content:space-between;align-items:flex-start;gap:8px}.route .tp em{max-width:60%;white-space:normal;line-height:1.2}.route .tp i{flex:0 0 auto;text-align:right}
@media(max-width:640px){#m68{width:min(330px,74vw)}#m68 .d{font-size:10.5px}#m68 .t{font-size:13px}#m68 .vb span{font-size:11px}#m68i .t{font-size:clamp(18px,5.4vw,26px)}#m68i .r{flex-wrap:wrap;gap:4px 12px}}
#m68 .t span,#m68 .vb span{overflow-wrap:anywhere}
.callout>*{max-width:min(320px,calc(100vw - 24px));white-space:normal!important}
`;document.head.appendChild(st);}
/* 모든 언어 공통: 좁은 화면 보정 */
{const st=document.createElement('style');st.textContent=`@media(max-width:640px){#bcard small{letter-spacing:.14em;white-space:normal;padding:0 10px}#bcard p,#bcard b,#bcard h2{padding:0 12px;overflow-wrap:anywhere}}
#hud .lbl{white-space:nowrap;font-size:min(1em,2.6vw)}html:not([lang=ko]) #hud .lbl{letter-spacing:0;font-size:9.5px}
html:not([lang=ko]) #tname{font-size:clamp(11px,3.2vw,14px)!important}`;document.head.appendChild(st);}
/* 튜토리얼 말풍선이 화면 가장자리 밖으로 나가지 않게 */
(function clampCallouts(){const W=innerWidth,H=innerHeight;for(const c of document.querySelectorAll('.callout')){const box=c.firstElementChild||c;c.style.marginLeft='0px';const r=box.getBoundingClientRect();if(!r.width)continue;let dx=0;if(r.left<8)dx=8-r.left;else if(r.right>W-8)dx=W-8-r.right;if(dx)c.style.marginLeft=dx+'px';let dy=0;if(r.top<8)dy=8-r.top;if(dy)c.style.marginTop=dy+'px';}requestAnimationFrame(clampCallouts);})();
