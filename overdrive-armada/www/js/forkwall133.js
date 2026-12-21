/* v27.5 — 갈림길 분리벽을 통과할 수 없게
   이전: 한 번 부딪힌 뒤 0.6초 동안은 벽이 없는 것과 같아서 빠져나갈 수 있었고, 벽 가운데를 넘은 상태에서 부딪히면 오히려 반대쪽으로 밀려났음
   지금: 벽 구간에 들어설 때 있던 쪽을 기억하고, 벽 옆을 지나는 동안에는 절대 가운데를 넘지 못함
         벽 쪽으로 밀고 들어가면 매번 원래 쪽으로 튕겨 나옴(부드러운 반동 + 불꽃 + 흔들림 + 충돌음), 피해는 1초에 한 번만 */
'use strict';
const FW={lane:0,bv:0,dmgT:0,fxT:0};
{const _fu=fkUpdate;fkUpdate=function(d){const g=FK.g;
  if(g&&P.alive&&state==='play'){const zf=g.position.z+(42*(sector&&sector.spd||1)*(typeof boostMul==='number'?boostMul:1))*d,zb=zf-FK_LEN,span=zf>-2.5&&zb<2.5,lim=FK_W+.95;
   FW.dmgT-=d;FW.fxT-=d;
   if(!span){if(Math.abs(P.x)>.3)FW.lane=Math.sign(P.x);FW.bv=0;}
   else{if(!FW.lane)FW.lane=Math.sign(P.x||.01);const L=FW.lane;
    if(FW.bv){P.x+=FW.bv*d;FW.bv*=Math.pow(.004,d);if(Math.abs(FW.bv)<.4)FW.bv=0;}
    if(L*P.x<lim){/* 벽 쪽으로 파고듦 → 원래 쪽 벽면에 붙이고 튕겨냄 */const deep=lim-L*P.x;P.x=L*lim;
     if(FW.fxT<=0){FW.fxT=.22;FW.bv=L*clamp(24+deep*6,24,36);shake(.35);for(let k=0;k<16;k++)sparks.spawn(L*FK_W,P.y+rnd(-.6,.6),rnd(-1,1),L*rnd(4,12),rnd(-5,5),rnd(-2,6),1.8,1.4,.9,.3,.45,1);
      ring(L*(FK_W+.2),P.y,0,1.2,0xfff0d0,.3);try{SFX.boom&&SFX.boom(.8,P.x,0);}catch(e){}if(P.grp)P.grp.rotation.z+=-L*.5;}
     if(FW.dmgT<=0){FW.dmgT=1;const s0=P.shield;P.inv=0;hurt(10);try{crashFX&&crashFX(P.x,P.y,Math.max(6,s0-P.shield),0x9fb0c8);}catch(e){}if(!FW.told){FW.told=1;toast(cmKo()?'분리벽은 통과할 수 없다 — 한쪽을 골랐으면 끝까지!':'The divider can\'t be crossed — commit to your side!',true);}}}
    P.x=clamp(P.x,-BX,BX);}}
  return _fu.apply(this,arguments);};}
{const _fe=fkEnd;fkEnd=function(){FW.lane=0;FW.bv=0;return _fe.apply(this,arguments);};}
window.__armada&&(window.__armada.fw=FW);
