/* v26.0 — PC·태블릿 메인화면 재디자인 (폰 화면은 mobile106 그대로)
   · 위쪽 바: 시스템 아이콘 · 언어 / 크레딧 · 코어 · 크리스탈
   · 왼쪽: 로고 → 지휘관 카드(이름·최고 점수·최고 스테이지·출격 횟수) → 출격 버튼 → 메뉴 타일 8개(2열)
   · 메뉴가 화면 아래로 잘리던 문제 해결(높이에 맞춰 줄어듦) · 언어 버튼과 기함 이름 겹침 해결 */
'use strict';
(function(){const T=$('title'),menu=$('tMenu');if(!T||!menu)return;
 const DQ='@media (min-width:761px) and (min-height:521px)';
 const st=document.createElement('style');st.textContent=`
#hmRes,#hmPilot,#title #tMenu #btnSetH{display:none}
@media (max-width:760px),(max-height:520px){#title #tMenu #btnSetH{display:none!important}}
${DQ}{
 #title .t-wrap{height:100vh!important;min-height:0!important;grid-template-rows:auto minmax(0,1fr) auto!important;grid-template-columns:minmax(360px,min(calc(540px * var(--hz,1)),42vw)) 1fr!important;padding:calc(46px + clamp(8px,2.4vh,30px)) clamp(28px,4vw,72px) calc(30px + clamp(6px,1.8vh,22px))!important;gap:clamp(8px,1.8vh,20px)!important;overflow:hidden}
 #title .t-shade{background:linear-gradient(90deg,rgba(2,5,14,.93) 0%,rgba(2,5,14,.74) 30%,rgba(2,5,14,.2) 52%,rgba(2,5,14,0) 66%),linear-gradient(0deg,rgba(2,5,14,.78),rgba(2,5,14,0) 26%),linear-gradient(180deg,rgba(2,5,14,.6),rgba(2,5,14,0) 16%)!important}
 #title .t-lb{height:46px!important;background:linear-gradient(180deg,rgba(2,5,12,.96),rgba(2,5,12,.78))!important}#title .t-lb.t{border-bottom:1px solid rgba(120,200,255,.14)}#title .t-lb.b{height:30px!important;border-top:1px solid rgba(120,200,255,.1)}
 #title .t-corner{display:none!important}#title .t-hud{display:none!important}
 #title .t-top{padding-top:0!important}
 #title .t-kicker{font-size:10.5px!important;letter-spacing:.46em!important}
 #title h1.t-logo{margin-top:clamp(6px,1.4vh,14px)!important}
 #title .t-od{font-size:clamp(13px,2.1vh,21px)!important;letter-spacing:.8em!important}
 #title .t-ar{font-size:clamp(50px,11.5vh,116px)!important;margin-top:clamp(2px,.6vh,6px)!important;letter-spacing:.05em!important}
 #title .t-ko{margin-top:clamp(4px,1vh,12px)!important;font-size:clamp(12px,1.75vh,16px)!important}
 #title .t-rule{display:none!important}
 /* 지휘관 카드 */
 #hmPilot{display:flex;align-items:center;gap:14px;margin-top:clamp(8px,1.8vh,18px);padding:clamp(7px,1.2vh,11px) 16px clamp(7px,1.2vh,11px) 12px;max-width:520px;box-sizing:border-box;border:1px solid rgba(130,190,255,.2);border-left:2px solid #6fd8ff;background:linear-gradient(100deg,rgba(18,40,74,.72),rgba(8,14,32,.5));clip-path:polygon(0 0,calc(100% - 14px) 0,100% 14px,100% 100%,0 100%)}
 #hmPilot .av{flex:none;width:clamp(34px,5.4vh,44px);height:clamp(34px,5.4vh,44px);display:grid;place-items:center;font:800 clamp(15px,2.4vh,19px) "Chakra Petch","Noto Sans KR",sans-serif;color:#061224;background:linear-gradient(135deg,#8feaff,#5aa8ff 55%,#9a7cff);clip-path:polygon(25% 3%,75% 3%,100% 50%,75% 97%,25% 97%,0 50%)}
 #hmPilot .nm{flex:1;min-width:0}#hmPilot .nm span{display:block;font:600 9px "Chakra Petch",monospace;letter-spacing:.3em;color:#6fd8ff}
 #hmPilot .nm b{display:block;margin-top:2px;font:700 clamp(14px,2.2vh,17px) "Noto Sans KR",sans-serif;color:#f1f7ff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
 #hmPilot .st{display:flex;gap:clamp(12px,1.6vw,22px)}#hmPilot .st div{text-align:right}#hmPilot .st span{display:block;font:600 8.5px "Chakra Petch",monospace;letter-spacing:.2em;color:#6b84a4;white-space:nowrap}
 #hmPilot .st b{display:block;margin-top:2px;font:700 clamp(14px,2.2vh,17px) "Chakra Petch",sans-serif;color:#eaf3ff;white-space:nowrap}#hmPilot .st .hi b{color:#8feaff}
 /* 메뉴 */
 #title #tMenu{display:grid!important;grid-template-columns:1fr 1fr!important;gap:clamp(5px,1vh,9px) 9px!important;max-width:520px!important;align-self:center!important;align-content:center}
 #title #tMenu #btnPlay{grid-column:1/3!important;order:0;height:clamp(52px,8.6vh,74px)!important;margin:0 0 clamp(2px,.8vh,8px)!important;padding:0 26px!important;color:#04121f;
  background:linear-gradient(100deg,#9af0ff 0%,#4fc4ff 42%,#3f8dff 100%)!important;clip-path:polygon(0 0,calc(100% - 20px) 0,100% 20px,100% 100%,20px 100%,0 calc(100% - 20px))!important;box-shadow:none!important;filter:drop-shadow(0 6px 22px rgba(70,170,255,.45))}
 #title #tMenu #btnPlay .k{font-size:12px!important;letter-spacing:.4em!important;opacity:.7!important}#title #tMenu #btnPlay .l{font-size:clamp(22px,3.6vh,30px)!important;letter-spacing:.3em!important}
 #title #tMenu #btnPlay .ar{font-size:clamp(24px,3.6vh,32px)!important}
 #title #tMenu #btnPlay:hover,#title #tMenu #btnPlay:focus-visible{filter:drop-shadow(0 8px 28px rgba(90,190,255,.7)) brightness(1.08)!important;transform:translateY(-1px)!important}
 #title #tMenu .t-item{display:grid!important;grid-template-columns:clamp(26px,4vh,32px) minmax(0,1fr)!important;grid-template-areas:"ic l" "ic e"!important;column-gap:12px!important;row-gap:1px!important;align-items:center!important;align-content:center!important;height:clamp(44px,7.3vh,62px)!important;padding:0 14px 0 14px!important;
  border:1px solid rgba(125,180,245,.17)!important;border-left:1px solid rgba(125,180,245,.17)!important;background:linear-gradient(135deg,rgba(20,38,70,.66),rgba(7,13,30,.66))!important;clip-path:polygon(0 0,calc(100% - 11px) 0,100% 11px,100% 100%,0 100%);transition:background .16s,border-color .16s,transform .16s!important;overflow:hidden}
 #title #tMenu .t-item::before{content:"";position:absolute;left:0;top:22%;bottom:22%;width:2px;background:#6fd8ff;opacity:.55;transition:top .16s,bottom .16s,opacity .16s}
 #title #tMenu .t-item:hover,#title #tMenu .t-item:focus-visible{background:linear-gradient(135deg,rgba(40,90,150,.72),rgba(12,26,56,.72))!important;border-color:rgba(140,220,255,.6)!important;padding-left:14px!important;transform:translateY(-1px)}
 #title #tMenu .t-item:hover::before,#title #tMenu .t-item:focus-visible::before{top:0;bottom:0;opacity:1}
 #title #tMenu .t-item em{display:none!important}#title #tMenu .t-item small{display:none!important}#title #tMenu .t-item .ml{display:none!important}
 #title #tMenu .t-item .ic,#title #tMenu .t-item .mi{grid-area:ic!important;display:block!important;width:clamp(22px,3.5vh,28px)!important;height:clamp(22px,3.5vh,28px)!important;color:#8fe2ff;justify-self:center;opacity:.95}
 #title #tMenu .t-item .l{grid-area:l!important;justify-self:start!important;text-align:left!important;font:700 clamp(14px,2.15vh,16.5px) "Noto Sans KR",sans-serif!important;color:#eef5ff!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;align-self:end!important;-webkit-text-fill-color:currentColor}
 #title #tMenu .t-item .e,#title #tMenu .t-item .s{grid-area:e!important;justify-self:start!important;font:600 clamp(8px,1.25vh,9.5px) "Chakra Petch",monospace!important;letter-spacing:.26em!important;color:#6884a6!important;white-space:nowrap;align-self:start!important;margin:0!important}
 #title #tMenu .t-item .dot{right:9px!important;top:50%!important;transform:translateY(-50%)}
 #title #tMenu #btnAdBox .l{color:#ffd88a!important}#title #tMenu #btnAdBox .ic{color:#ffd27a}#title #tMenu #btnAdBox::before{background:#ffd27a}
 #title #tMenu #btnShop{background:linear-gradient(135deg,rgba(66,40,128,.7),rgba(12,14,40,.7))!important;border-color:rgba(190,160,255,.34)!important}#title #tMenu #btnShop .ic{color:#cdb6ff}#title #tMenu #btnShop::before{background:#c4a2ff}
 #title #tMenu #btnShop .l{background:linear-gradient(90deg,#d8faff,#d9c4ff,#ffe6ae)!important;-webkit-background-clip:text!important;background-clip:text!important;color:transparent!important;-webkit-text-fill-color:transparent}
 #title #tMenu #btnHangar{order:1}#title #tMenu #btnMissions{order:2}#title #tMenu #btnCrew{order:3}#title #tMenu #btnShop{order:4}#title #tMenu #btnCodex{order:5}#title #tMenu #btnAdBox{order:6}#title #tMenu #btnHelp{order:7}#title #tMenu #btnSetH{order:8}
 /* 아래 */
 #title .t-bot{padding-bottom:0!important;gap:0!important;max-width:520px!important;flex-direction:row!important;align-items:center!important}
 #title #tRec{display:none!important}#title #tUtil{order:2;margin-left:auto}#title #tUtil .btn2{display:none!important}#title #tUtil .dev{margin:0!important;padding:2px 0!important;font-size:9.5px!important}
 #title .t-hint{font-size:10.5px!important;color:#566d8a!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
 #title .t-top,#title #tMenu,#title .t-bot{zoom:var(--hz,1)}#title .t-ship{zoom:var(--hz2,1)}body.title-on #d2C,body.title-on #epChip{zoom:var(--hz2,1)}
 #title .t-hint{flex:1;min-width:0}#title #tUtil{flex:none;flex-wrap:nowrap!important}#title #tUtil .dev{white-space:nowrap}
 /* 위쪽 바 */
 body.title-on #sysCtl{top:7px!important;left:14px!important;right:auto!important;flex-direction:row!important;align-items:center!important;gap:7px!important}
 body.title-on #sysCtl button{width:32px!important;height:32px!important;font-size:14px!important;border-color:rgba(130,200,255,.28)!important;background:rgba(10,22,44,.7)!important}
 #title #langBtn{top:7px!important;left:138px!important;right:auto!important;height:32px!important;padding:0 12px!important;border-radius:16px!important;font-size:12.5px!important;border-color:rgba(130,200,255,.28)!important;background:rgba(10,22,44,.7)!important}
 #title #tCry{top:7px!important;right:14px!important;height:32px;box-sizing:border-box;padding:0 6px 0 11px!important;border-radius:16px!important}
 #hmRes{display:flex;position:absolute;top:7px;right:140px;z-index:5;gap:8px}
 #hmRes .ch{display:flex;align-items:center;gap:7px;height:32px;box-sizing:border-box;padding:0 12px 0 9px;border:1px solid rgba(130,200,255,.22);border-radius:16px;background:rgba(10,22,44,.7);font:700 13.5px "Chakra Petch",sans-serif;color:#eef6ff}
 #hmRes .ch svg{width:17px;height:17px}#hmRes .ch.g b{color:#ffdc8f}#hmRes .ch.v b{color:#dcc2ff}#hmRes .ch small{font:600 8.5px "Chakra Petch",monospace;letter-spacing:.18em;color:#6b84a4;margin-left:2px}
 /* 기함 표시 */
 #title .t-ship{top:60px!important;right:clamp(20px,2.4vw,36px)!important;text-align:right;padding:8px 14px 9px;border-right:2px solid #6fd8ff;background:linear-gradient(270deg,rgba(18,40,74,.6),rgba(8,14,32,0))}
 #title .t-ship .n{font-size:15px!important}
 #verTag{bottom:8px!important}
}
@media (min-width:761px) and (min-height:521px) and (max-height:640px){#title .t-kicker{display:none!important}#title .t-ko{display:none!important}#hmPilot .st div:nth-child(3){display:none}}
@media (max-width:1100px) and (min-width:761px) and (min-height:521px){#hmRes .ch small{display:none}#hmPilot .st div:nth-child(3){display:none}}`;
 document.head.appendChild(st);
 /* 자원 표시(위쪽 바) */
 const res=document.createElement('div');res.id='hmRes';res.innerHTML=`<div class="ch g" title="Credits"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#ffcf6a" stroke="#fff0c4" stroke-width="1.4"/><circle cx="12" cy="12" r="5.4" fill="none" stroke="#b9801c" stroke-width="1.4"/></svg><b class="cr">0</b><small>CR</small></div><div class="ch v" title="Cores"><svg viewBox="0 0 24 24"><path d="M12 2.5l8.2 4.75v9.5L12 21.5l-8.2-4.75v-9.5z" fill="#b48cff" stroke="#eadcff" stroke-width="1.3"/><path d="M12 7.5l4 2.3v4.4l-4 2.3-4-2.3V9.8z" fill="#f2e9ff"/></svg><b class="co">0</b><small>CORE</small></div>`;T.appendChild(res);
 /* 지휘관 카드 */
 const top=T.querySelector('.t-top');const pc=document.createElement('div');pc.id='hmPilot';pc.className='rv';pc.style.animationDelay='.7s';
 pc.innerHTML='<i class="av"></i><div class="nm"><span>COMMANDER</span><b id="hmName"></b></div><div class="st"><div class="hi"><span>BEST SCORE</span><b id="hmBest">0</b></div><div><span>BEST STAGE</span><b id="hmStage">0</b></div><div><span>SORTIES</span><b id="hmRuns">0</b></div></div>';if(top)top.appendChild(pc);
 /* 설정 타일 */
 const sb=document.createElement('button');sb.type='button';sb.id='btnSetH';sb.className='t-item rv';sb.style.animationDelay='1.5s';
 sb.innerHTML='<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.1"/><path d="M12 3v2.4M12 18.6V21M3 12h2.4M18.6 12H21M5.6 5.6l1.7 1.7M16.7 16.7l1.7 1.7M5.6 18.4l1.7-1.7M16.7 7.3l1.7-1.7"/></svg><span class="l">설정</span><span class="e">SETTINGS</span>';
 menu.appendChild(sb);sb.addEventListener('click',()=>{const b=$('btnSetT');if(b)b.click();});
 const DSK=matchMedia('(min-width:761px) and (min-height:521px)');
 function scale(){const hz=DSK.matches?Math.max(1,Math.min(1.8,innerHeight/800,innerWidth/1400)):1;document.documentElement.style.setProperty('--hz',hz.toFixed(3));document.documentElement.style.setProperty('--hz2',(1+(hz-1)*.6).toFixed(3));}
 scale();addEventListener('resize',scale);
 function place(){const c=$('tCry');if(c&&DSK.matches)res.style.right=(14+c.offsetWidth+8)+'px';}
 function fill(){try{const n=(save.pilot||'').trim()||'COMMANDER';$('hmName').textContent=n;pc.querySelector('.av').textContent=n.slice(0,1).toUpperCase();
   $('hmBest').textContent=(save.best||0).toLocaleString();$('hmStage').textContent=save.bestStage||0;$('hmRuns').textContent=(save.runs||0).toLocaleString();
   if(typeof refreshMeta==='function')refreshMeta();if(typeof updCry==='function')updCry();place();}catch(e){}}
 window.hmFill=fill;fill();setTimeout(fill,600);addEventListener('resize',place);
 if(typeof showTitle==='function'){const _s=showTitle;showTitle=function(){const r=_s.apply(this,arguments);fill();return r;};}
 if(typeof persist==='function'){const _p=persist;let q=0;persist=function(){const r=_p.apply(this,arguments);if(!q){q=1;setTimeout(()=>{q=0;if(typeof state!=='undefined'&&state==='title')fill();},60);}return r;};}
})();
