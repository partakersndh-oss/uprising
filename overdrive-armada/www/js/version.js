/* 오버드라이브 아마다 — 개발 버전 표시 (수정할 때마다 갱신)
   이력: v8 무기·편대 · v9 난이도 · v10 밸런스·밝기·설정 · v11 보스 병기·보상 화면 · v12 회피 보스·탄막 원근감·신규 스테이지 · v13 사운드 · v14 탄환 크기·버전 표시 · v15 초광속 소용돌이·사운드 끊김 · v15.1 사운드 끊김 전수·최적화 · v16 메인 화면 리디자인 · v16.1 기획서 P0~P6·보스 부위 파괴 · v16.2 경로·빌드·임무·보스 부위 · v17.0 극한 항로·타나토스 · v17.1 기동 시네마틱 */
'use strict';
const GAME_VERSION={v:'v32.8',date:'2026-12-21',note:'안드로이드 앱(AAB) 빌드 · 구글 플레이 결제 연결'};
{const st=document.createElement('style');st.textContent=`#verTag{position:fixed;right:max(10px,env(safe-area-inset-right));bottom:max(6px,env(safe-area-inset-bottom));z-index:45;pointer-events:none;font:600 11px "Chakra Petch",monospace;letter-spacing:.08em;color:rgba(160,190,220,.55)}
body:not(.title-on) #verTag{display:none}#pause .ver,#setP .ver{margin-top:10px;font:600 11px "Chakra Petch",monospace;letter-spacing:.08em;color:#6f88a8;text-align:center}`;document.head.appendChild(st);
 const label=`DEV ${GAME_VERSION.v} · ${GAME_VERSION.date}`;
 const t=document.createElement('div');t.id='verTag';t.textContent=label;document.body.appendChild(t);
 const pm=document.querySelector('#pause .panel');if(pm)pm.insertAdjacentHTML('beforeend',`<div class="ver">${label}</div>`);
 const sp=document.querySelector('#setP .sp');if(sp)sp.insertAdjacentHTML('beforeend',`<div class="ver">${label}${window.I18N&&I18N.lang!=='ko'?'':' — '+GAME_VERSION.note}</div>`);
 document.title=`오버드라이브 아마다 ${GAME_VERSION.v}`;}
window.__armada.version=GAME_VERSION;
