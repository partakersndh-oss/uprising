/* v25.6 — 휴대폰 세로 화면 플레이 중 위쪽 겹침 정리
   · 오른쪽 버튼: 플레이 중에는 일시정지 · 설정만(전체화면 · 소리는 설정 안에 있음), 크기 축소
   · 통신 창: 오른쪽 버튼 열 앞까지 넓혀 줄 수를 줄임
   · SOS 창 · 임무 시작/완료 카드: 통신 창과 겹치지 않게 화면 가운데로
   · 알림 문구(항해 기록 갱신 등): 임무 표시와 겹치지 않게 아래쪽 가운데로 */
'use strict';
(function(){
 setInterval(()=>{try{document.body.classList.toggle('in-play',typeof state!=='undefined'&&state==='play'&&!!run);}catch(e){}},150);
 const st=document.createElement('style');st.textContent=`
#sosW{top:max(30vh,calc(var(--cmh,0px) + 126px))}
@media (max-width:760px) and (orientation:portrait){
 body.in-play #fsBtn,body.in-play #muteBtn,body.in-play #volBox{display:none!important}
 body.in-play #sysCtl{top:144px!important;gap:6px!important}
 body.in-play #sysCtl button,body.in-play #pauseBtn{width:38px!important;height:38px!important;font-size:15px!important}
 body.in-play #pauseBtn{top:98px!important}
 #cmP,#cmP.msn{width:calc(100vw - max(14px,env(safe-area-inset-left)) - 62px)!important;max-width:none!important}
 body.cm-on #d2G{opacity:0!important}
 #d2G{right:62px!important;max-width:calc(100vw - 90px)}
 body:has(#sosW.on) #m68,body:has(#m68i.on) #m68{opacity:0!important}
 #sosW{top:max(40%,calc(var(--cmh,0px) + 108px))!important;max-width:84vw;box-sizing:border-box;padding:8px 16px 10px!important;text-align:center}
 #sosW b{font-size:22px!important;letter-spacing:.42em!important}#sosW i{font-size:10px!important;letter-spacing:.2em!important}#sosW u{font-size:12px!important}
 #m68i{top:max(36%,calc(var(--cmh,0px) + 104px))!important;min-width:0!important;width:92vw;padding:10px 0 12px;background:radial-gradient(ellipse at 50% 50%,rgba(3,8,18,.78),rgba(3,8,18,0) 72%)}
 #m68i .t{font-size:22px!important;line-height:1.25}#m68i .d{font-size:13px!important}
 #m68i .r{flex-wrap:wrap!important;gap:6px 12px!important;padding:0 10px}#m68i .r>*{white-space:nowrap}
 #toast,#toast.on,#toast.show{left:50%!important;right:auto!important;top:auto!important;bottom:calc(150px + env(safe-area-inset-bottom,0px))!important;transform:translateX(-50%)!important;text-align:center!important;max-width:86vw!important;font-size:12.5px!important}
}
@media (max-height:520px) and (orientation:landscape){
 #sosW{left:auto!important;right:calc(66px + env(safe-area-inset-right,0px))!important;transform:none!important;top:92px!important;max-width:min(300px,36vw);box-sizing:border-box;padding:7px 14px 9px!important}
 #sosW b{font-size:20px!important;letter-spacing:.4em!important}#sosW u{font-size:11.5px!important}
 #m68i{top:auto!important;bottom:18%!important;min-width:0!important;width:min(560px,70vw);background:radial-gradient(ellipse at 50% 50%,rgba(3,8,18,.75),rgba(3,8,18,0) 72%)}
 #m68i .t{font-size:20px!important}#m68i .r{flex-wrap:wrap!important;gap:4px 12px!important}#m68i .r>*{white-space:nowrap}
 #toast,#toast.show{top:58%!important}
}`;document.head.appendChild(st);})();
