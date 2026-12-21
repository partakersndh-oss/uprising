/* v24.3 — 모바일 안쪽 화면 정리 (격납고 · 작전 임무 · 상점 · 승무원 · 도감 · 조작법 · 보급 상자 · 설정)
   · 안쪽 화면이 열리면 메인 메뉴(상단 아이콘 · 탭 바 · 출격 · 로고)를 숨겨 겹침과 잘못 눌림을 막음
   · 격납고 · 작전 임무: 화면 전체를 쓰는 불투명 패널, 노치·홈 바 여백 반영, 버튼 크기 축소
   · 가로 화면: 안내 캐릭터 한 줄, 격납고는 제목·탭을 한 줄로 올려 기체 모습과 능력치가 보이게
   · 조작법 · 보급 상자 · 설정: 화면 높이를 넘으면 안에서 스크롤, 확인 버튼이 잘리지 않게
   · 승무원: 탭은 한 줄 가로 스크롤, 닫기는 오른쪽 위 ✕, 초상화는 2열
   PC 화면은 그대로. */
'use strict';
(function(){
 const q=s=>document.querySelector(s);
 function ovUpd(){try{const st=typeof state!=='undefined'?state:'';const on=st!=='play'&&(['hangar','missions','ad'].includes(st)||q('#shopP.on')||q('#cdx.on')||q('#crewScr.on')||q('#setP.on')||q('#helpCard.modal.on')||q('#pnM.on'));document.body.classList.toggle('ovl',!!on);}catch(e){}}
 setInterval(ovUpd,120);addEventListener('click',()=>setTimeout(ovUpd,0),true);
 const st=document.createElement('style');st.textContent=`
@media (max-width:760px),(max-height:520px){
 /* 안쪽 화면이 열리면 메인 메뉴 숨김 */
 body.ovl #tMenu,body.ovl #d2C,body.ovl #title .t-top,body.ovl #title .t-bot,body.ovl #sysCtl,body.ovl #title #langBtn,body.ovl #title #tCry,body.ovl #verTag{opacity:0!important;visibility:hidden!important;pointer-events:none!important}
 #hangar,#missions,#ad{background:rgba(2,5,12,.72)!important}
 /* 안내 캐릭터 */
 .hostBar .sp{min-height:0!important}
 /* 격납고 · 작전 임무: 전체 화면 */
 #hangar,#missions{padding:0!important;align-items:stretch!important;justify-content:stretch!important}
 #hangar .panel,#missions .panel{width:100vw!important;max-width:none!important;height:100vh!important;height:100dvh!important;margin:0!important;border:0!important;border-radius:0!important;box-shadow:none!important;transform:none!important;left:auto!important;box-sizing:border-box!important;
  padding:calc(var(--mst) + 4px) var(--msr) calc(10px + var(--msb)) var(--msl)!important;background:linear-gradient(180deg,rgba(7,12,26,.97),rgba(4,8,18,.985))!important;display:flex!important;flex-direction:column!important;overflow:hidden!important}
 #hangar .foot,#missions .foot{margin-top:8px!important;flex:none}
 #hangar .foot .btn2,#missions .foot .btn2,#missions .panel>.btn2{height:44px!important;min-height:0!important;padding:0 18px!important;font-size:14px!important;border-radius:12px!important}
 #btnHangarPlay{height:44px!important;min-height:0!important;padding:0 26px!important;font-size:16px!important;border-radius:12px!important;letter-spacing:.2em}
 #hangar .tabs .tab{padding:8px 0!important;font-size:14px!important;border-radius:10px!important}
 #hangar .wallet .chip{padding:4px 9px!important;font-size:12px!important}
 #hangar .hgInfo .hgAct{position:sticky;bottom:0;z-index:1;padding-top:6px;background:linear-gradient(0deg,rgba(5,9,20,.98) 70%,rgba(5,9,20,0))}
 #hangar .hgAct button{padding:10px!important;font-size:14px!important}
 /* 작전 임무 */
 #missions h2.t{font-size:20px!important;margin:2px 0 0!important;line-height:1.2}
 #missions .lbl{font-size:11.5px!important;margin:2px 0 8px!important;opacity:.75}
 #missions #msList{flex:1 1 auto!important;min-height:0!important;max-height:none!important;overflow-y:auto!important;-webkit-overflow-scrolling:touch}
 #missions #msList .item{padding:10px 12px!important;margin-bottom:7px!important;border-radius:12px!important}
 #missions #msList .item .mini{height:34px!important;min-height:0!important;padding:0 12px!important;font-size:12.5px!important;min-width:76px}
 #missions .d2x{flex:none;font-size:11.5px!important;line-height:1.55!important;padding:8px 12px!important;margin:8px 0 0!important;border-radius:10px!important}
 /* 보급 상자 */
 #ad{padding:0 12px!important;overflow-y:auto!important}
 #ad .panel{width:min(440px,100%)!important;box-sizing:border-box!important;margin:calc(var(--mst) + 8px) auto calc(12px + var(--msb))!important;background:linear-gradient(180deg,rgba(7,12,26,.97),rgba(4,8,18,.985))!important}
 #ad .adbox{height:clamp(110px,26vh,220px)!important;min-height:0!important}
 #ad #adCount{font-size:clamp(34px,9vh,64px)!important;line-height:1!important}
 #adBtn{height:46px!important;min-height:0!important;padding:0 28px!important;font-size:15px!important;border-radius:12px!important}
 /* 조작법 */
 #helpCard.modal{width:calc(100vw - 24px)!important;max-width:520px!important;box-sizing:border-box!important;max-height:calc(100vh - 24px)!important;max-height:calc(100dvh - 24px)!important;overflow-y:auto!important;padding:14px 16px!important;background:linear-gradient(180deg,rgba(7,12,26,.98),rgba(4,8,18,.99))!important}
 #helpCard h3{font-size:16px!important;letter-spacing:.3em!important}
 #helpCard .sub{font-size:11px!important;margin-bottom:8px!important}
 #helpCard .row{gap:10px!important;padding:7px 0!important}
 #helpCard .k{min-width:84px!important;flex:none}
 #helpCard kbd{font:600 11.5px/1.2 "Noto Sans KR",system-ui,sans-serif!important;padding:5px 9px!important;border-radius:7px!important;background:rgba(120,180,255,.1)!important;border:1px solid rgba(120,180,255,.3)!important;border-bottom-width:1px!important;color:#d6eaff!important;box-shadow:none!important}
 #helpCard kbd.w{min-width:0!important}
 #helpCard .k{justify-content:flex-start!important}
 #helpCard .d{flex:1;text-align:left!important;margin:0!important;font-size:13px!important}#helpCard .d small{font-size:11px!important}
 #helpCard .tip{font-size:11px!important}
 #helpCard .close{margin-top:10px!important}#helpCard .close button{height:42px!important;min-height:0!important;min-width:132px!important;padding:0 24px!important;font-size:15px!important;border-radius:12px!important}
 /* 설정 */
 #setP .sp{max-height:calc(100vh - 20px);max-height:calc(100dvh - 20px);overflow-y:auto;box-sizing:border-box;padding:16px 18px 14px!important}
 #setP h3{font-size:17px!important;margin-bottom:6px!important}
 #setP .row{margin:9px 0!important}
 #setP button{min-height:0!important}
 #setP .ver{font:500 9.5px/1.5 "Chakra Petch","Noto Sans KR",sans-serif!important;letter-spacing:.04em!important;opacity:.45;margin-top:10px!important}
 /* 승무원 */
 #crewScr .w{padding:calc(var(--mst) + 6px) var(--msr) calc(30px + var(--msb)) var(--msl)!important}
 #crewScr h2{font-size:17px!important;margin:4px 0 10px!important;padding-right:48px}
 #crewScr .tabs{position:sticky;top:0;z-index:2;flex-wrap:nowrap!important;overflow-x:auto;gap:6px!important;margin:0 calc(var(--msr) * -1) 10px calc(var(--msl) * -1)!important;padding:6px var(--msr) 8px var(--msl);background:linear-gradient(180deg,rgba(3,6,14,.98) 70%,rgba(3,6,14,0));scrollbar-width:none}
 #crewScr .tabs::-webkit-scrollbar{display:none}
 #crewScr .tabs button{flex:none;white-space:nowrap;font-size:12px!important;padding:7px 12px!important;border-radius:999px!important}
 #crewScr .tabs button[data-a=tog],#crewScr .tabs button[data-a=name]{background:transparent!important;border-color:rgba(120,170,230,.25)!important;color:#9fb6d6!important}
 #crewScr .tabs button[data-a=x]{position:fixed;top:calc(var(--mst) + 2px);right:var(--msr);z-index:3;width:36px;height:36px;padding:0!important;border-radius:50%!important;font-size:0!important;display:flex;align-items:center;justify-content:center;background:rgba(10,20,40,.85)!important}
 #crewScr .tabs button[data-a=x]::after{content:"✕";font-size:15px;color:#cfe6ff}
 #crewScr .cards{grid-template-columns:repeat(auto-fill,minmax(150px,1fr))!important;gap:10px!important}
 #crewScr .cd{padding:8px!important;border-radius:12px!important}
 #crewScr .cd .p{aspect-ratio:1/1!important;object-fit:cover;object-position:50% 16%}
 #crewScr .cd h3{font-size:15px!important;margin-top:7px!important}#crewScr .cd h3 small{display:block;margin:2px 0 0!important;font-size:10px!important}
 #crewScr .cd p{font-size:11.5px!important;line-height:1.5!important}
 #crewScr .cd q{font-size:11.5px!important}
 #crewScr .cd .exs{display:grid!important;grid-template-columns:repeat(6,minmax(0,1fr));gap:3px!important}#crewScr .cd .exs img{width:100%!important;height:auto!important;aspect-ratio:1/1;object-fit:cover}
}
/* 작은 세로 화면(높이 720 이하): 안내 캐릭터를 줄여 본문 공간 확보 */
@media (max-width:760px) and (max-height:720px) and (orientation:portrait){
 .hostBar{padding:5px 8px 5px 5px!important;margin-bottom:8px!important}
 .hostBar .pf{width:42px!important;height:48px!important}
 .hostBar .tg{display:none!important}
 .hostBar .nm{font-size:13px!important}
 .hostBar .sp{font-size:11.5px!important;padding:4px 8px!important;margin-top:3px!important}
 #hangar .hgShow{grid-template-rows:minmax(120px,34%) 1fr!important}
}
/* 가로 화면 */
@media (max-height:520px) and (orientation:landscape){
 .hostBar{padding:4px 10px 4px 5px!important;margin-bottom:6px!important;gap:9px!important}
 .hostBar .pf{width:34px!important;height:38px!important}
 .hostBar .bd{flex-direction:row!important;align-items:center!important;gap:10px!important}
 .hostBar .tg,.hostBar .nm small{display:none!important}
 .hostBar .nm{font-size:13px!important;margin:0!important;white-space:nowrap}
 .hostBar .sp{flex:1;margin:0!important;font-size:11.5px!important;line-height:1.4!important;padding:4px 9px!important}
 .hostBar .sp:before{display:none}
 /* 격납고: 제목+재화 | 탭 을 한 줄로 */
 #hangar .panel{display:grid!important;grid-template-columns:auto minmax(0,1fr);grid-template-rows:auto auto minmax(0,1fr) auto;column-gap:14px;row-gap:6px}
 #hangar .panel>.hostBar{grid-column:1/-1;grid-row:1}
 #hangar .panel>.row{grid-column:1;grid-row:2;margin:0!important;align-self:center}
 #hangar .panel>.tabs{grid-column:2;grid-row:2;margin:0!important;align-self:center}
 #hangar .panel>#hgBody{grid-column:1/-1;grid-row:3;min-height:0!important;height:auto!important}
 #hangar .panel>.foot{grid-column:1/-1;grid-row:4;margin:0!important}
 #hangar h2.t{font-size:17px!important}
 #hangar .tabs .tab{padding:6px 0!important;font-size:13px!important}
 #hangar .hgShow{grid-template-columns:1.1fr 1fr!important;grid-template-rows:minmax(0,1fr)!important;gap:12px!important}
 #hangar .hgStrip{flex:none}
 #hangar .hgStrip{padding-bottom:2px!important}
 #hangar .hgStrip .hgTh{width:72px!important;min-width:72px!important;padding:3px 3px 4px!important;font-size:10px!important}
 #hangar .hgStrip .hgTh *{font-size:10px!important;line-height:1.25!important}
 #hangar .hgInfo h3{font-size:17px!important}
 #hangar .hgInfo .rl{margin:1px 0 4px!important;font-size:11px!important}
 #hangar .hgInfo p{font-size:11.5px!important;margin:0 0 4px!important;line-height:1.4!important}
 #hangar .hgInfo .ab{font-size:11px!important;margin:0 0 4px!important}
 #hangar .hgSt{gap:2px!important;margin:0 0 5px!important}
 #hangar .hgSt div{font-size:11px!important}
 #hangar .hgAct button{padding:8px!important;font-size:13px!important}
 #helpCard.modal{display:grid!important;grid-template-columns:1fr 1fr;column-gap:22px;max-width:780px!important;align-content:start}
 #helpCard.modal>*:not(.row){grid-column:1/-1}
 #helpCard .row{padding:5px 0!important}
 #hangar .foot .btn2,#btnHangarPlay{height:38px!important}
 #missions h2.t{font-size:17px!important}
 #missions .foot .btn2,#missions .panel>.btn2{height:38px!important}
 #ad .hostBar{display:none!important}
 #ad .adbox{height:96px!important}
 #adBtn{height:40px!important}
 #helpCard .hostBar{display:none!important}
 #crewScr .cd .exs{display:none!important}
}`;document.head.appendChild(st);})();
