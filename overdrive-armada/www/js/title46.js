/* 오버드라이브 아마다 v18.9 — 메인 화면 편대 비행
   · 기함 위치를 한 경로(titlePath)로 통일 → 이전의 급격한 기수 꺾임 제거
   · 편대 전체가 완만한 S자 선회 · 호위기는 기함 궤적을 시간차로 따라가며 함께 뱅크
   · 8자 교차·고도 단차를 섞은 편대 기동이 약 40초 주기로 이어짐 */
'use strict';
function titlePath(t){return{x:Math.sin(t*.23)*2.4+Math.sin(t*.61)*.35,y:1+Math.sin(t*.31)*.55+Math.sin(t*.83)*.12};}
const TPd=(t)=>{const a=titlePath(t-.05),b=titlePath(t+.05);return{vx:(b.x-a.x)*10,vy:(b.y-a.y)*10};};
/* 호위 슬롯: 쐐기 편대 (좌우 대칭, 뒤로 갈수록 시간차 증가) */
const TSLOT=[[-6.2,-1.0,6,.55],[6.2,-1.0,6,.55],[-12.4,-2.0,12,1.1],[12.4,-2.0,12,1.1]];
tEsc.forEach((m,i)=>{m.userData.slot=TSLOT[i]||TSLOT[0];m.userData.r={x:0,z:0};});
const TL={r:{x:0,z:0}};
titleTick=function(rd){if(!tSecDone){tSecDone=true;try{applySector(SECTORS.nebula);}catch(e){}if(typeof megaRing!=='undefined')megaRing.visible=false;}
 const t=clock,q=titlePath(t),v=TPd(t);P.x=q.x;P.y=q.y;P.grp.position.set(q.x,q.y,0);P.grp.rotation.set(0,0,0);
 const f=Math.min(1,rd*3);
 if(P.model){const tz=clamp(-v.vx*.42,-.42,.42),tx=clamp(v.vy*.35,-.14,.14);TL.r.z+=(tz-TL.r.z)*f;TL.r.x+=(tx-TL.r.x)*f;P.model.rotation.set(TL.r.x,-TL.r.z*.18,TL.r.z);}
 tFleet.position.set(0,0,0);
 const breath=Math.sin(t*.16);   /* 편대 간격이 천천히 넓어졌다 좁아짐 */
 for(const m of tEsc){const s=m.userData.slot,dl=s[3],qd=titlePath(t-dl),vd=TPd(t-dl);const sp=1+breath*.12;
  m.position.set(qd.x+s[0]*sp,qd.y+s[1]+Math.sin(t*.9+s[0])*.08,s[2]);
  const r=m.userData.r,tz=clamp(-vd.vx*.42,-.42,.42),tx=clamp(vd.vy*.35,-.14,.14);r.z+=(tz-r.z)*f;r.x+=(tx-r.x)*f;m.rotation.set(r.x,-r.z*.18,r.z);}
 for(const c of tFleet.children)if(c.userData.cap!==undefined){c.position.z+=rd*(c.userData.cap?6:4);if(c.position.z>-200)c.position.z-=420;}
 titleCam(rd);};
window.__armada.titlePath=titlePath;
