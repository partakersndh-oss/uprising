/* v24.2 — 모바일 메인 메뉴 재설계
   · 상단 바: 설정·전체화면·소리·언어(아이콘) / 크리스탈
   · 로고 축소 → 기록 한 줄(크레딧·코어·최고 점수·최고 스테이지)
   · 하단: 일일 출격 한 줄 카드 → 출격 버튼 → 탭 바(격납고·임무·승무원·상점·도감·보급·조작법)
   · 가로 화면: 로고·기록·출격은 왼쪽, 기함은 오른쪽, 탭 바는 아래 한 줄
   큰 화면(PC)은 그대로. 버튼을 옮기지 않고 모양만 바꾸므로 기능은 동일. */
'use strict';
(function(){
 const SHORT={btnHangar:'격납고',btnMissions:'임무',btnCrew:'승무원',btnShop:'상점',btnCodex:'도감',btnAdBox:'보급',btnHelp:'조작법'};
 const add=()=>{for(const id in SHORT){const b=document.getElementById(id);if(!b||b.querySelector('.ml'))continue;const s=document.createElement('span');s.className='ml';s.textContent=SHORT[id];b.appendChild(s);
   if(!b.querySelector('svg')){b.insertAdjacentHTML('afterbegin','<svg class="mi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 13v-1.5a7.5 7.5 0 0 1 15 0V13"/><rect x="3" y="12.5" width="4" height="6" rx="1.6"/><rect x="17" y="12.5" width="4" height="6" rx="1.6"/><path d="M19 18.5c0 1.8-2.2 2.6-5 2.6"/></svg>');}}
  const p=document.getElementById('btnPlay');if(p&&!p.querySelector('.cv')){const c=document.createElement('span');c.className='cv';c.innerHTML='<i></i><i></i><i></i>';p.appendChild(c);}};
 add();setTimeout(add,600);setTimeout(add,2500);
 const st=document.createElement('style');st.textContent=`
#title .t-item .ml,#title .t-item .mi,#btnPlay .cv{display:none}
@media (max-width:760px),(max-height:520px){
 :root{--mst:max(8px,env(safe-area-inset-top));--msb:env(safe-area-inset-bottom,0px);--msl:max(16px,env(safe-area-inset-left));--msr:max(16px,env(safe-area-inset-right))}
 #title .t-scan,#title .t-lb,#title .t-hud,#title .t-sweep,#title .t-rule,#title .t-boot,#title .t-corner,#title .t-kicker,#title .t-hint,#title .t-ship{display:none!important}
 #title .t-wrap{display:flex!important;flex-direction:column!important;align-items:stretch!important;justify-content:flex-start!important;padding:0!important;min-height:100%!important}
 #title .t-shade{background:linear-gradient(180deg,rgba(3,6,14,.72) 0,rgba(3,6,14,.12) 30%,rgba(3,6,14,0) 52%,rgba(3,6,14,.55) 78%,rgba(3,6,14,.9) 100%)!important}
 /* 상단 바 */
 body.title-on #sysCtl{top:var(--mst)!important;left:var(--msl)!important;gap:8px!important}
 body.title-on #sysCtl button,#title #langBtn{width:34px!important;height:34px!important;border-radius:11px!important;border:1px solid rgba(150,205,255,.2)!important;background:rgba(8,16,32,.8)!important;color:#cfe6ff!important;font-size:14px!important;box-shadow:none!important}
 #title #langBtn{position:fixed!important;top:var(--mst)!important;left:calc(var(--msl) + 126px)!important;right:auto!important;padding:0!important;justify-content:center!important;gap:0!important}
 #title #langBtn span{display:none!important}
 #title #tCry{position:fixed!important;top:var(--mst)!important;right:var(--msr)!important;height:34px!important;box-sizing:border-box;border-radius:11px!important;border:1px solid rgba(150,205,255,.2)!important;background:rgba(8,16,32,.8)!important;box-shadow:none!important;padding:0 6px 0 10px!important;display:flex;align-items:center;gap:7px}
 #title #tCry .cryN{font:700 14px "Chakra Petch",sans-serif!important}#title #tCry .pl{width:20px!important;height:20px!important;border-radius:7px!important;font-size:13px!important;line-height:20px!important}
 body.title-on #verTag{top:calc(var(--mst) + 40px)!important;bottom:auto!important;right:var(--msr)!important;font-size:8px!important;opacity:.32!important;letter-spacing:.14em!important}
 /* 로고 */
 #title .t-top{order:1;margin:calc(var(--mst) + 62px) 20px 0!important;padding:0!important;height:auto!important;min-height:0!important;text-align:center!important;flex:none!important}
 #title .t-logo{margin:0!important}
 #title .t-od{display:block!important;font-size:11px!important;letter-spacing:.7em!important;padding-left:.7em!important;color:#8fd8ff!important;opacity:.9}
 #title .t-ar{display:block!important;font-size:clamp(38px,12.5vw,54px)!important;line-height:1.02!important;letter-spacing:.03em!important;margin-top:4px!important;text-shadow:0 0 28px rgba(90,170,255,.35)!important}
 #title .t-ko{font-size:9.5px!important;letter-spacing:.55em!important;padding-left:.55em!important;margin-top:7px!important;opacity:.6!important}
 /* 기록 한 줄 */
 #title .t-bot{order:2;position:static!important;margin:16px 20px 0!important;padding:0!important;width:auto!important;flex:none!important}
 #title #tRec{display:grid!important;grid-template-columns:repeat(4,1fr)!important;gap:0!important;padding:9px 0!important;margin:0!important;border:0!important;border-radius:0!important;clip-path:none!important;box-shadow:none!important;background:linear-gradient(90deg,rgba(10,22,44,0),rgba(10,22,44,.5) 20%,rgba(10,22,44,.5) 80%,rgba(10,22,44,0))!important;border-top:1px solid rgba(150,205,255,.16)!important;border-bottom:1px solid rgba(150,205,255,.16)!important}
 #title #tRec>div{text-align:center!important;padding:0 4px!important;border:0!important;border-left:1px solid rgba(150,205,255,.12)!important;min-width:0}#title #tRec>div:first-child{border-left:0!important}
 #title #tRec span{display:block!important;font:600 7.5px "Chakra Petch",sans-serif!important;letter-spacing:.2em!important;color:#7d97ba!important;white-space:nowrap}
 #title #tRec b{display:block!important;font:700 14px "Chakra Petch",sans-serif!important;margin-top:3px!important;white-space:nowrap}
 #title #tUtil{display:flex!important;justify-content:center!important;margin:4px 0 0!important;padding:0!important;gap:0!important}
 #title #tUtil>.btn2{display:none!important}
 #title #btnTest{all:unset!important;font:600 8px "Chakra Petch",sans-serif!important;letter-spacing:.3em!important;color:#9fb4d6!important;opacity:.38!important;padding:7px 12px!important}
 /* 하단: 출격 + 탭 바 */
 #title #tMenu{order:3;position:fixed!important;left:0!important;right:0!important;bottom:0!important;top:auto!important;width:auto!important;max-width:none!important;margin:0!important;padding:0!important;display:grid!important;grid-template-columns:repeat(7,minmax(0,1fr))!important;gap:0!important;z-index:6;transform:none!important}
 #title #btnPlay{grid-column:1/-1!important;position:relative!important;margin:0 var(--msr) 12px var(--msl)!important;width:auto!important;height:54px!important;min-height:0!important;padding:0 20px!important;display:flex!important;align-items:center!important;justify-content:center!important;gap:12px!important;border:0!important;border-radius:0!important;
  clip-path:polygon(0 0,calc(100% - 14px) 0,100% 14px,100% 100%,14px 100%,0 calc(100% - 14px))!important;background:linear-gradient(100deg,#4be0ff 0,#34b4ff 45%,#3b86ff 100%)!important;box-shadow:none!important;filter:drop-shadow(0 0 14px rgba(60,170,255,.45));color:#03142c!important;overflow:hidden}
 #title #btnPlay::before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(255,255,255,.38),rgba(255,255,255,0) 46%);pointer-events:none}
 #title #btnPlay::after{content:"";position:absolute;top:0;bottom:0;width:44%;left:-60%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.4),transparent);animation:mbSh 3.6s ease-in-out infinite;pointer-events:none}
 @keyframes mbSh{0%,55%{left:-60%}100%{left:130%}}
 #title #btnPlay .k{position:absolute!important;left:18px;font:700 9px "Chakra Petch",sans-serif!important;letter-spacing:.34em!important;color:rgba(3,20,44,.62)!important;margin:0!important}
 #title #btnPlay .l{font:800 21px "Noto Sans KR",sans-serif!important;letter-spacing:.3em!important;padding-left:.3em!important;color:#03142c!important;margin:0!important}
 #title #btnPlay .ar{display:none!important}
 #title #btnPlay .cv{display:flex!important;position:absolute;right:18px;gap:3px}
 #title #btnPlay .cv i{width:7px;height:7px;border-right:2px solid #03142c;border-top:2px solid #03142c;transform:rotate(45deg);opacity:.25;animation:mbCv 1.2s infinite}#title #btnPlay .cv i:nth-child(2){animation-delay:.15s}#title #btnPlay .cv i:nth-child(3){animation-delay:.3s}
 @keyframes mbCv{0%,100%{opacity:.2}40%{opacity:.9}}
 #title #btnPlay:active{filter:drop-shadow(0 0 6px rgba(60,170,255,.4)) brightness(.92);transform:translateY(1px)!important}
 #title #tMenu .t-item{position:relative!important;display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:4px!important;width:auto!important;height:auto!important;min-height:0!important;min-width:0!important;margin:0!important;padding:9px 0 calc(8px + var(--msb))!important;border:0!important;border-top:1px solid rgba(150,205,255,.16)!important;border-radius:0!important;clip-path:none!important;box-shadow:none!important;background:rgba(4,9,20,.95)!important;color:#93a9c8!important;text-align:center!important;transform:none!important}
 #title #tMenu .t-item::before,#title #tMenu .t-item::after{display:none!important}
 #title #tMenu .t-item>.l,#title #tMenu .t-item>.s,#title #tMenu .t-item>.e,#title #tMenu .t-item>em,#title #tMenu .t-item>small{display:none!important}
 #title #tMenu .t-item svg{display:block!important;width:21px!important;height:21px!important;margin:0!important;color:inherit!important;stroke:currentColor;opacity:.95;filter:none!important}
 #title #tMenu .t-item .ml{display:block!important;font:600 9.5px "Noto Sans KR",system-ui,sans-serif!important;letter-spacing:0!important;color:inherit!important;white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis;line-height:1.2}
 #title #tMenu .t-item:active{background:rgba(18,36,66,.95)!important;color:#e6f3ff!important}
 #title #tMenu .t-item.shop{color:#c9a8ff!important}#title #tMenu .t-item.ad{color:#ffcf7a!important}
 #title #tMenu .t-item .dot{position:absolute!important;top:7px!important;left:calc(50% + 8px)!important;right:auto!important;margin:0!important}
 #title #tMenu #btnPlay{order:0!important}#title #tMenu #btnHangar{order:1!important}#title #tMenu #btnMissions{order:2!important}#title #tMenu #btnCrew{order:3!important}#title #tMenu #btnShop{order:4!important}#title #tMenu #btnCodex{order:5!important}#title #tMenu #btnAdBox{order:6!important}#title #tMenu #btnHelp{order:7!important}
 /* 일일 출격: 한 줄 카드 */
 #d2C{z-index:11!important;left:var(--msl)!important;right:var(--msr)!important;width:auto!important;bottom:calc(132px + var(--msb))!important;padding:8px 12px!important;border-radius:10px!important;border:1px solid rgba(150,205,255,.18)!important;background:rgba(6,12,26,.86)!important;}
 #d2C.on{display:flex!important;align-items:center;justify-content:space-between;gap:12px}
 #d2C h5,#d2C .wk{display:none!important}#d2C .r{margin:0!important;font-size:11px!important;gap:8px!important;white-space:nowrap}
 #d2C .dots i{width:9px!important;height:9px!important;border-radius:2.5px!important}
}
@media (max-height:520px) and (orientation:landscape){
 #title .t-top{margin:calc(var(--mst) + 44px) 0 0 calc(var(--msl) + 8px)!important;text-align:left!important;width:46vw!important}
 #title .t-od{font-size:10px!important;padding-left:0!important;text-align:left!important}
 #title .t-ar{font-size:clamp(30px,11vh,42px)!important;text-align:left!important}
 #title .t-ko{display:none!important}
 #title .t-bot{margin:10px 0 0 calc(var(--msl) + 8px)!important;width:min(330px,44vw)!important}
 #title #tRec{background:linear-gradient(90deg,rgba(10,22,44,.5),rgba(10,22,44,.5) 70%,rgba(10,22,44,0))!important}
 #title #tUtil{justify-content:flex-start!important}
 #title #btnPlay{grid-column:1/-1!important;justify-self:start!important;width:min(330px,44vw)!important;height:46px!important;margin:0 0 10px calc(var(--msl) + 8px)!important}
 #title #btnPlay .l{font-size:18px!important}
 #title #tMenu .t-item{flex-direction:row!important;gap:7px!important;padding:11px 0 calc(10px + var(--msb))!important}
 #title #tMenu .t-item svg{width:18px!important;height:18px!important}
 #title #tMenu .t-item .ml{font-size:10.5px!important}
 #d2C{left:auto!important;width:min(310px,42vw)!important;bottom:calc(54px + var(--msb))!important}
}`;document.head.appendChild(st);
 /* 세로 화면: 기함이 로고와 출격 버튼 사이 빈 자리 가운데에 오도록 시선을 기함 쪽으로 당김 */
 try{const _tc=titleCam,v=new THREE.Vector3();titleCam=function(rd){const r=_tc.apply(this,arguments);try{if(innerWidth<innerHeight&&innerWidth<=760){const g=P.grp.position,d=TC.cur.p.distanceTo(g);v.set(g.x,g.y+d*.045,g.z);TC.cur.l.lerp(v,.82);}}catch(e){}return r;};}catch(e){}
})();
