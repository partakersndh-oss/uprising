/* v20.2 — 군체 모신 티아맷 공격 패턴 확장
   · 돌진(charge): 몸을 뒤로 젖혔다가 붉은 원으로 입을 벌리고 돌진 → 복귀 (2단계: 2연속)
   · 가시 포격(spineBarrage): 등 가시를 쏘아 올려 착탄 원이 좌↔우로 행진
   · 날개 베기(wingSlash, 2단계): 날개를 치켜들었다가 사선 칼날 광선 3연타 + X자 마무리
   · 날개 돌풍(wingGale, 2단계): 날갯짓 바람이 기체를 한쪽으로 밀어내며 깃털 탄이 쏟아짐 */
'use strict';
const TM={home(b){return{x:0,y:b.pose?b.pose.y:2.2,z:b.zEnd};},ez:t=>t*t*(3-2*t)};
Object.assign(PAT,{
 charge(b,d,ph){b.ct+=d;b.chgT=clock;const u=b.g.userData,H=TM.home(b),p=b.g.position,T1=1.45/Math.min(1.25,diff()),T2=T1+.34,T3=T2+.3,T4=T3+.95;
  if(b.n===0){b.n=1;b.ct=0;b.k=0;b.hitc=0;b.tx=clamp(P.x,-8,8);b.ty=clamp(P.y,-2.5,5);teleCircle(b.tx,b.ty,3.7,T2,null,null,0xff3070);banner('돌진','붉은 원 밖으로 — 입을 벌리고 덮쳐 온다','#ff70d0');SFX.roar();SFX.riser&&SFX.riser();}
  const t=b.ct;
  if(t<T1){const e=TM.ez(t/T1);p.z=H.z-11*e;p.y=H.y+1.5*e;p.x=H.x+(b.tx-H.x)*.25*e+Math.sin(clock*38)*.12*e;b.g.rotation.x=-.16*e;u.maw.scale.setScalar(1+.7*e);}
  else if(t<T2){const e=((t-T1)/(T2-T1))**2;p.z=H.z-11+(-13-(H.z-11))*e;p.x=H.x+(b.tx-H.x)*(.25+.75*e);p.y=H.y+1.5+((b.ty+1.6)-(H.y+1.5))*e;b.g.rotation.x=-.16+.3*e;
   if(Math.random()<.7)sparks.spawn(p.x+rnd(-8,8),p.y+rnd(-5,5),p.z+8,rnd(-3,3),rnd(-3,3),-30,.9,.4,.8,.5,1.6,1);}
  else{if(!b.hitc){b.hitc=1;impactAt(b.tx,b.ty,3.7,30);shake(1.3);ring(b.tx,b.ty,0,8,0xff50c0,.6,true);explode(b.tx,b.ty,-2,2.4,[1,.3,.7],0xff50c0);SFX.megaBoom?SFX.megaBoom():SFX.thunder&&SFX.thunder(b.tx);
     if(ph){const n=Math.round(14*Math.min(1.3,bulletDens()));for(let i=0;i<n;i++){const a=i/n*TAU;fireEB(b.tx+Math.cos(a)*4,b.ty+Math.sin(a)*3,-16,Math.cos(a)*6,Math.sin(a)*4.5,13,'f');}}}
   if(t>T3){const e=TM.ez(Math.min(1,(t-T3)/(T4-T3)));p.z=-13+(H.z+13)*e;p.x=b.tx+(H.x-b.tx)*e;p.y=(b.ty+1.6)+(H.y-(b.ty+1.6))*e;b.g.rotation.x=.14*(1-e);u.maw.scale.setScalar(1.7-.7*e);}}
  if(t>T4+.15){if(ph&&b.k<1){b.k++;b.ct=0;b.hitc=0;b.tx=clamp(P.x,-8,8);b.ty=clamp(P.y,-2.5,5);teleCircle(b.tx,b.ty,3.7,T2,null,null,0xff3070);SFX.roar();return false;}
   p.set(H.x,H.y,H.z);b.g.rotation.x=0;return true;}
  return false;},
 spineBarrage(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.ct=0;b.k=0;b.dir=Math.random()<.5?1:-1;b.ly=clamp(P.y,BYL+1.5,BYH-1.5);b.n2=ph?14:7;toast('가시 포격 — 착탄 원이 행진한다!',true);SFX.charge(1,0,.06);
   const w=b.core.wp;for(let i=0;i<26;i++)sparks.spawn(w.x+rnd(-8,8),w.y+6,w.z-4,rnd(-4,4),rnd(18,34),rnd(-2,6),1,.5,.9,.5,1.5,1.2);}
  if(b.k<b.n2&&b.ct>.35+b.k*.2){const k=b.k++,pass=Math.floor(k/7),i=k%7,dir=pass%2?-b.dir:b.dir;const x=dir*(-10.2+i*3.4),y=clamp(b.ly+(pass?(b.ly>1?-2.6:2.6):0)+Math.sin(i*1.3)*1.1,BYL,BYH);
   teleCircle(x,y,1.85,1/Math.min(1.3,diff()),t=>{impactAt(t.x,t.y,1.85,22);ring(t.x,t.y,0,3,0xff50c0,.4,true);for(let q=0;q<6;q++)sparks.spawn(t.x,t.y,0,rnd(-7,7),rnd(-7,7),rnd(-3,3),1,.4,.8,.4,1.2,1);shake(.25);},null,0xff50c0);}
  return b.k>=b.n2&&b.ct>.35+b.n2*.2+1.5;},
 wingSlash(b,d,ph){b.ct+=d;b.flapT=clock;const u=b.g.userData,N=4;if(b.n===0){b.n=1;b.ct=0;b.k=0;banner('날개 베기','칼날 광선 — 사선을 벗어나라','#c070ff');SFX.charge(1.4,0,.08);}
  const tele=.95/Math.min(1.3,diff());b.flapS=b.k%2?1:-1;b.flapA=clamp((b.ct-b.k*1.05)/.5,0,1);
  if(b.k<N&&b.ct>b.k*1.05){const k=b.k++,last=k===N-1,sides=last?[-1,1]:[k%2?1:-1];for(const s of sides){const w=u.wings[s<0?0:1].getWorldPosition(V3());w.x+=s*10;w.y+=4;
    beamLine(w,clamp(P.x+(last?0:rnd(-1,1)),-9,9),clamp(P.y,BYL+1,BYH-1),s*(last?.62:rnd(.3,.5)),{tele,fire:.4,w:.7,color:0xc060ff,dmg:22});}SFX.whoosh&&SFX.whoosh();}
  return b.ct>N*1.05+tele+.7;},
 wingGale(b,d,ph){b.ct+=d;b.flapT=clock;b.tt=(b.tt||0)+d;if(b.n===0){b.n=1;b.ct=0;b.tt=0;b.dir=P.x>0?-1:1;b.flapS=0;banner(b.dir>0?'날개 돌풍 →':'← 날개 돌풍','바람을 거슬러 버텨라 — 깃털 탄 주의','#c070ff');SFX.braam&&SFX.braam();}
  b.flapA=.5+.5*Math.sin(clock*9);const on=b.ct>.7&&b.ct<4.2;
  if(on&&P.alive){P.x=clamp(P.x+b.dir*5.2*d,-BX,BX);if(Math.random()<.5)sparks.spawn(-b.dir*14,rnd(-4,7),rnd(-30,4),b.dir*rnd(40,60),0,rnd(4,10),.8,.7,1,.35,.5,1);
   if(b.tt>.15/Math.min(1.3,bulletDens())){b.tt=0;fireEB(clamp(P.x-b.dir*rnd(-2,9),-13,13),rnd(BYL,BYH),-46,b.dir*rnd(1.5,4),0,17,'f');}}
  return b.ct>4.9;},
});
Object.assign(WNAME,{charge:'돌진',spineBarrage:'가시 포격',wingSlash:'날개 베기',wingGale:'날개 돌풍'});
PL_T1.length=0;PL_T1.push('tentStrike','charge','acidArc','quake','spineBarrage','sporeBloom','tentSweep','roar','charge','larvaSwarm','acidArc');
PL_T2.length=0;PL_T2.push('wingSlash','tentGrab','charge','headBeams','wingGale','acidRain','spineBarrage','quake','wingSlash','tentStrike','roar','charge','sporeBloom','headBeams','tentSweep');
PATLIST.tiamat=PL_T1.slice();
if(typeof STYLE!=='undefined'&&STYLE.tiamat)STYLE.tiamat.sig=['charge','wingSlash'];
{const _ub=updateBoss;updateBoss=function(d){const b=boss,k=b&&b.def&&b.def.key;_ub.apply(this,arguments);if(!b||boss!==b||k!=='tiamat')return;const u=b.g.userData;
  /* 돌진이 끊겼을 때 제자리 복귀 */
  if(b.st==='fight'&&!(clock-(b.chgT||-9)<.12)){const H=TM.home(b),p=b.g.position,q=Math.min(1,d*3);p.x+=(H.x-p.x)*q;p.y+=(H.y-p.y)*q;p.z+=(H.z-p.z)*q;b.g.rotation.x+=(0-b.g.rotation.x)*q;}
  /* 날개 공격 중 날갯짓 */
  if(b.form===2&&clock-(b.flapT||-9)<.12){u.wings.forEach((w,i)=>{const s=i?1:-1;const act=b.flapS===0||b.flapS===s;if(act){w.rotation.z=-s*(.75*(b.flapA||0));w.rotation.y=s*.5*(b.flapA||0);}});}
  else u.wings.forEach(w=>{w.rotation.y*=.9;});};}
