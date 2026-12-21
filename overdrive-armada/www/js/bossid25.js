/* 오버드라이브 아마다 — v17.4 보스 개성화 + 중간 보스 강화
   [보스별 고유 공격] 여러 보스가 공유하던 레이저 격자(lattice / latticeH / deckLattice / prismLattice)를 걷어내고 보스마다 시그니처 패턴을 부여
   · 헬리오스(전함)      : 행진 포격(salvoWalk) — 폭격 구역이 반대편에서 플레이어 쪽으로 걸어옴
   · 네메시스(항모)      : 기총 소사(strafeRun) — 함재기가 화면을 가로로 훑는 탄열, 위아래로 피함
   · 카론(궤도 요새)     : 궤도 포위망(orbitalRing) — 플레이어를 둘러싼 원형 탄이 한 점으로 수렴
   · 오메가(기함)        : 심판의 십자(judgment) — 예측 위치에 십자 빔 2연속
   · 발키리(편대장기)    : 시저 교차(scissorDash) — 좌우에서 X자로 교차하는 니들
   · 스펙터(은닉기)      : 환영 사격(mirrorShots) — 엉뚱한 위치의 환영이 사격
   · 레비아탄(초거대함)  : 굴러오는 포격벽(rollingThunder) — 틈 하나만 남긴 포탄 벽이 옆으로 굴러옴
   · 아스트레아(채굴 요새): 코로나 고리(coronaRing) — 틈이 회전하는 방사 고리 3연속
   · 우로보로스          : 쌍나선 코일(coilSpiral)
   · 키메라              : 파편 폭풍(shardStorm) — 공중에서 터져 8방향으로 흩어지는 탄
   [보스별 무장 성향] 공용 무장(레일·중포·미사일) 비율을 보스마다 다르게 (전함=중포, 항모=미사일, 편대장기=레일 …)
   [중간 보스] HP +30%, 스테이지가 오를수록 공격 템포 · 지원 사격 · 호위기 · 미사일이 단계적으로 추가 (Lv 표시) */
'use strict';
const BID={};
const ok25=b=>b&&(b===boss||b===mid)&&b.st==='fight'&&!b.tf;
const zoneHit=(t,w,h,dmg)=>{if(P.alive&&Math.abs(P.x-t.x)<w/2&&Math.abs(P.y-t.y)<h/2)hurt(dmg);};
const Dk=()=>Math.min(1.25,diff());
Object.assign(PAT,{
 salvoWalk(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.ct=0;const dir=P.x<0?-1:1,sx=-dir*9.5,n=ph?7:6,y0=clamp(P.y,-2,4.5);toast('행진 포격 — 폭격선이 다가온다!',true);
   for(let k=0;k<n;k++)sched(k*.3/Dk(),()=>{if(!ok25(b))return;const x=clamp(sx+dir*k*3.3,-9.5,9.5),y=k%2?clamp(P.y,-2,4.5):y0;teleZone(x,y,3.6,3.4,.8/Dk(),t=>{explode(t.x,t.y,-.5,1.5,[1,.5,.2],0xff7a30);shake(.15);zoneHit(t,3.6,3.4,22);},0xff7a30);SFX.heavy&&SFX.heavy(x);});}
  return b.ct>2.9;},
 strafeRun(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.ct=0;const rows=ph?3:2,side=Math.random()<.5?-1:1;toast('기총 소사 — 위아래로 회피!',true);
   for(let r=0;r<rows;r++){const y=r===0?clamp(P.y,-3,5):clamp(P.y+(r%2?3.4:-3.4),-3,5.5);const at=r*.75/Dk();
    sched(at,()=>{if(!ok25(b))return;teleLine(V3(-side*16,y,0),V3(side*16,y,0),.55,0xffb040,.05);SFX.lockon&&SFX.lockon(.4);});
    sched(at+.55,()=>{if(!ok25(b))return;for(let k=0;k<9;k++)sched(k*.045,()=>fireEB(-side*18,y+rnd(-.25,.25),0,side*34,0,0,'b'));SFX.blaster&&SFX.blaster(-side*6);});}}
  return b.ct>(ph?2.9:2.2);},
 orbitalRing(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.ct=0;b.ox=P.x;b.oy=P.y;ring(P.x,P.y,-1,4.5,0x60c0ff,.9);flare(P.x,P.y,-1,10,0x60c0ff,.4);toast('궤도 포위망 — 원 밖으로 이탈!',true);SFX.charge&&SFX.charge(.8,0,.07);}
  if(b.n===1&&b.ct>.85/Dk()){b.n=2;const n=ph?16:12,R=9,z=-34,sp=30;for(let k=0;k<n;k++){const a=k/n*TAU,x=b.ox+Math.cos(a)*R,y=b.oy+Math.sin(a)*R*.7;_v.set(b.ox-x,b.oy-y,-z).normalize().multiplyScalar(sp);fireEB(x,y,z,_v.x,_v.y,_v.z,'v');}}
  if(ph&&b.n===2&&b.ct>1.5){b.n=3;b.ox=P.x;b.oy=P.y;ring(P.x,P.y,-1,4.5,0x60c0ff,.7);b.ct=.6;b.n=1;b.twice=(b.twice||0)+1;if(b.twice>1){b.twice=0;b.n=4;}}
  return b.ct>1.9&&b.n!==1;},
 judgment(b,d,ph){b.ct+=d;const D=Dk();const cross=()=>{const L=leadPoint(b.core.wp,40,.8);const tt=1.1/D;beamLine(b.core.wp,L.x,1,PI/2,{tele:tt,fire:.7,w:.6,color:0xffe080});beamLine(b.core.wp,0,L.y,0,{tele:tt,fire:.7,w:.6,color:0xffe080});SFX.charge&&SFX.charge(tt,0,.06);};
  if(b.n===0){b.n=1;b.ct=0;cross();toast('심판의 십자 — 교차점을 피하라',true);}
  if(b.n===1&&b.ct>.9/D){b.n=2;cross();}if(ph&&b.n===2&&b.ct>1.8/D){b.n=3;cross();}return b.ct>(ph?3.2:2.4)/D;},
 scissorDash(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.ct=0;b.k=0;toast('시저 교차 — X자 니들',true);}
  const waves=ph?4:3;if(b.n===1&&b.ct>b.k*.5/Dk()){if(b.k>=waves){b.n=2;}else{const k=b.k++;const L=leadPoint(V3(0,0,-40),56,.9);
   for(const s of[-1,1]){const m=V3(s*11,clamp(L.y+(k%2?3:-3),-3,6),-42);teleLine(m,V3(L.x,L.y,0),.32,0x9ff0ff,.04);sched(.32,()=>{if(!ok25(b))return;_v.set(L.x-m.x,L.y-m.y,-m.z).normalize().multiplyScalar(56);mkNeedle(m,_v);SFX.rail&&SFX.rail(m.x);});}}}
  return b.n===2&&b.ct>waves*.5+.6;},
 mirrorShots(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.ct=0;b.ms=[];const n=ph?4:3;for(let k=0;k<n;k++){const m=V3(clamp(P.x+rnd(-9,9),-11,11),clamp(P.y+rnd(-3,5),-3,7),-30-rnd(0,10));b.ms.push(m);flare(m.x,m.y,m.z,7,0xb080ff,.6);ring(m.x,m.y,m.z,1.6,0xb080ff,.6);}toast('환영 사격 — 사방에서!',true);SFX.charge&&SFX.charge(.6,0,.05);}
  if(b.n===1&&b.ct>.65/Dk()){b.n=2;b.ms.forEach((m,i)=>sched(i*.18,()=>{if(!ok25(b))return;aimAt(m,P.x,P.y,24,'v',3,1.6);flare(m.x,m.y,m.z,5,0xd0b0ff,.2);}));}
  return b.ct>1.8;},
 rollingThunder(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.ct=0;const dir=Math.random()<.5?1:-1,gap=clamp(P.x+rnd(-4,4),-8,8),cols=[];for(let x=-10;x<=10;x+=2.2)if(Math.abs(x-gap)>2.2)cols.push(x);if(dir<0)cols.reverse();
   toast('포격벽 — 틈을 찾아라',true);teleZone(gap,1,3.6,12,1.1,null,0x40ffc0);
   cols.forEach((x,i)=>sched(.5+i*.09/Dk(),()=>{if(!ok25(b))return;const m=V3(x*.6,b.core.wp.y,b.core.wp.z);for(const y of[-2.2,1,4.2]){_v.set(x-m.x,y-m.y,-m.z).normalize().multiplyScalar(22+stage*.5);fireEB(m.x,m.y,m.z,_v.x,_v.y,_v.z,'b');}if(i%3===0)SFX.heavy&&SFX.heavy(x);}));}
  return b.ct>2.6;},
 coronaRing(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.ct=0;b.k=0;b.ga=Math.atan2(P.y-b.core.wp.y,P.x-b.core.wp.x);flare(b.core.wp.x,b.core.wp.y,b.core.wp.z,18,0xffc060,.6);toast('코로나 고리 — 회전하는 틈으로',true);}
  const N=ph?4:3;if(b.k<N&&b.ct>b.k*.55/Dk()+.4){const w=b.core.wp,n=26;b.ga+=(ph?.7:.5)*(b.k%2?1:-1);for(let i=0;i<n;i++){const a=i/n*TAU;let da=Math.abs(((a-b.ga)%TAU+TAU)%TAU);da=Math.min(da,TAU-da);if(da<.42)continue;fireEB(w.x,w.y,w.z,Math.cos(a)*9,Math.sin(a)*7,15,'f');}ring(w.x,w.y,w.z+2,4,0xffc060,.5);b.k++;}
  return b.k>=N&&b.ct>N*.55+1;},
 coilSpiral(b,d,ph){b.ct+=d;b.tt=(b.tt||0)+d;if(b.n===0){b.n=1;b.ct=0;b.a=0;b.tt=0;toast('쌍나선 코일',true);}const w=b.core.wp;if(b.tt>.09/Dk()){b.tt=0;b.a+=.38;for(const s of[1,-1]){const a=b.a*s;fireEB(w.x,w.y,w.z,Math.cos(a)*7,Math.sin(a)*5.5,15,s>0?'e':'v');if(ph)fireEB(w.x,w.y,w.z,Math.cos(a+PI)*7,Math.sin(a+PI)*5.5,15,s>0?'e':'v');}}
  return b.ct>2.6;},
 shardStorm(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.ct=0;const n=ph?5:4;toast('파편 폭풍 — 터지기 전에 거리를 벌려라',true);for(let k=0;k<n;k++)sched(k*.22,()=>{if(!ok25(b))return;const w=b.core.wp,tx=clamp(P.x+rnd(-5,5),-9,9),ty=clamp(P.y+rnd(-2,3),-3,5.5);_v.set(tx-w.x,ty-w.y,-w.z*.55).normalize().multiplyScalar(17);fireEB(w.x,w.y,w.z,_v.x,_v.y,_v.z,'b',{burst:1.15+rnd(0,.25)});});}
  return b.ct>2.4;},
});
Object.assign(WNAME,{salvoWalk:'행진 포격',strafeRun:'기총 소사',orbitalRing:'궤도 포위망',judgment:'심판의 십자',scissorDash:'시저 교차',mirrorShots:'환영 사격',rollingThunder:'포격벽',coronaRing:'코로나 고리',coilSpiral:'쌍나선 코일',shardStorm:'파편 폭풍'});
/* ---------- 패턴 목록 재구성 (격자 계열 제거 · 시그니처 배치) ---------- */
const PL25={
 helios:['volley','salvoWalk','megaBeam','sweep','impact','salvoWalk','flak','megaBeam'],
 nemesis:['launch','strafeRun','zones','volley','launch','strafeRun','spiral'],
 charon:['spokes','orbitalRing','nova','spiral','orbitalRing','spokes','sweep'],
 omega:['rail','judgment','homing','spokes','curtain','judgment','sweep','spiral'],
 valkyrie:['volley','dash','scissorDash','needles','sweep','dash','fan','scissorDash'],
 specter:['phantom','mirrorShots','spokes','needles','phantom','curtain','mirrorShots','sweep'],
 leviathan:['volley','rollingThunder','megaBeam','launch2','barrage','rollingThunder','sweep'],
 astrea:['focus','coronaRing','spokes','solarWind','focus','coronaRing','sweep','volley'],
 /* 중간 보스 */
 gemini:['broadside','strafeRun','fan','sweep'],bastion:['broadside','barrage','flak','impact'],glacier:['shardStorm','burst','minefield','fan'],twin:['broadside','fan','scissorDash','burst'],
};
Object.assign(PATLIST,PL25);
/* 다형태 보스: 형태 전환 후 목록에도 반영 */
if(typeof PL_O!=='undefined'){PL_O[1]=['segVolley','coilSpiral','sweep','segVolley','spiral','coilSpiral'];PATLIST.ouroboros=PL_O[1].slice();}
if(typeof PL_C!=='undefined'){PL_C[2]=['armBeams','homing','shardStorm','dash','armBeams','spiral'];PL_C[3]=['pincer','splitDash','burst','pincer','shardStorm','splitDash','nova'];}
{const _sb=spawnBoss;spawnBoss=function(f){const r=_sb(f);const b=boss;if(b&&PL25[b.def.key])PATLIST[b.def.key]=PL25[b.def.key].slice();if(b&&b.def.key==='ouroboros'&&typeof PL_O!=='undefined')PATLIST.ouroboros=PL_O[1].slice();return r;};}
/* ---------- 보스별 무장 성향 ---------- */
const ARS_MIX={helios:[.2,.15,.65],nemesis:[.7,.1,.2],charon:[.25,.5,.25],omega:[.34,.33,.33],valkyrie:[.25,.75,0],specter:[.3,.7,0],leviathan:[.2,.1,.7],astrea:[.15,.45,.4],ouroboros:[.6,.25,.15],chimera:[.3,.3,.4]};
{for(const k in ARS_MIX){if(ARS_OVR[k])continue;const [m,r]=ARS_MIX[k];ARS_OVR[k]=function(b,camp,x){if(camp||x<m)wMissile(b,camp);else if(x<m+r){wRail(b);if(k==='specter')sched(.6,()=>{if(arsReady(boss))wRail(boss);});}else wHeavy(b);};}}
/* ---------- 중간 보스: HP +30% · 스테이지 단계 강화 ---------- */
const midLv=()=>Math.max(1,Math.min(9,stage+(loop||0)*3));
{const _sm=spawnMid;spawnMid=function(k){_sm(k);const b=mid;if(!b)return;const f=1.3*(1+.04*Math.max(0,midLv()-3));b.hp*=f;b.max*=f;if(b.core){b.core.hp*=f;b.core.max*=f;}
  b.lv=midLv();b.supT=4;b.escorted=false;const s=$('bosssub');if(s)s.textContent=`중간 보스 · 위협 Lv.${b.lv}`;};}
{const _rp=runPattern;runPattern=function(bb,d,ph,key){if(mid&&bb===mid){const base=Math.min(1.5,1.15+.05*(stage-1)),want=Math.min(1.75,1.12+.08*(midLv()-1))*(ph?1.08:1);d*=want/base;}return _rp(bb,d,ph,key);};}
function midSupport(d){const b=mid;if(!b||b.st!=='fight'||!b.core||!b.core.wp)return;const lv=b.lv||1;const ph=b.hp<b.max*.5;
 if(lv>=5&&ph&&!b.escorted){b.escorted=true;for(let k=0;k<4;k++)addEnemy('interceptor',rnd(-8,8),rnd(-2,5),-200-k*10,{hold:-40});feed('중간 보스 — 호위기 긴급 발진','#ff8a60');}
 if(lv<3)return;b.supT-=d*(ph?1.35:1);if(b.supT>0)return;b.supT=Math.max(2.6,6.2-lv*.35)+rnd(0,1);
 const m=b.core.wp.clone(),L=leadPoint(m,52,.9);teleLine(m,V3(L.x,L.y,0),.45,0x60e0ff,.04);
 for(let k=0;k<(lv>=6?3:2);k++)sched(.45+k*.13,()=>{if(!mid||mid!==b||b.st!=='fight')return;const L2=k?leadPoint(m,52,.9):L;_v.set(L2.x-m.x,L2.y-m.y,-m.z).normalize().multiplyScalar(52);mkNeedle(m,_v);SFX.rail&&SFX.rail(m.x);});
 if(lv>=7&&Math.random()<.45)for(let k=0;k<2;k++)sched(.9+k*.2,()=>{if(!mid||mid!==b)return;mkMissile(b.core.wp.clone(),k?1:-1,k);SFX.misLaunch&&SFX.misLaunch(0);});}
{const _um=updateMid;updateMid=function(d){_um(d);if(mid)midSupport(d);};}
window.__armada.BID=BID;
