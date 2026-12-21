/* 오버드라이브 아마다 — v9 난이도 곡선 + 보스별 고유 공격 성향
   · 보스 체력: 스테이지·회차가 오를수록 계속 증가
   · 탄환 수: 스테이지·회차에 비례해 보스 탄막 밀도 증가 (조준탄 갈래 수, 탄막 패턴 탄 수, 상시 탄막 갈래)
   · 보스마다 성향이 다른 시그니처 패턴: 탄막 지옥형 / 정밀 저격형 / 함포 일제형 / 기만 기뢰형 / 고속 돌격형
   · 일반 난이도 계수 상향, 실드 자동 회복 지연·감소 */
'use strict';
const _diff0=diff;diff=function(){return clamp(.6+.19*(stage-1)+.42*loop,.6,2.1);};
function bossProg(){return 1+.22*(stage-1)+.5*loop;}                 /* 체력 배율 */
function bulletDens(){return clamp(1+.14*(stage-1)+.35*loop,1,2.6);}   /* 탄환 밀도 배율 */
const _spawnBossD=spawnBoss;spawnBoss=function(f){_spawnBossD(f);const b=boss;if(!b)return;const k=bossProg();b.core.hp*=k;b.core.max*=k;b.parts.forEach(p=>{if(p.kind!=='core'){p.hp*=1+(k-1)*.7;p.max=p.hp;}});b.dens=bulletDens();};
/* 보스 전투 중 조준탄 갈래 증가 */
const _aimAtD=aimAt;aimAt=function(from,tx,ty,speed,kind,count=1,spacing=2.4,o){if(boss&&boss.st==='fight'&&!o){const dn=bulletDens();if(count>1)count=Math.round(count*dn);else if(dn>1.3&&Math.random()<(dn-1)*.6){count=3;spacing=2.8;}}return _aimAtD(from,tx,ty,speed,kind,count,spacing,o);};
/* 탄막 패턴 밀도 반영 (꽃잎·나선·벽) */
{const of=PAT.flower;PAT.flower=function(b,d,ph){return of(b,d*(boss&&boss.dens>1.4?1.15:1),ph);};}
/* ---------- 시그니처 패턴 ---------- */
const D2=()=>Math.min(1.3,diff()*.85+.2),DN=()=>bulletDens();
function lastEB(){return ebs[(ebI-1+ebs.length)%ebs.length];}
const delayed=[];
Object.assign(PAT,{
 /* 탄막 지옥: 역회전 3중 꽃잎 폭풍 */
 petalStorm(b,d,ph){b.ct+=d;b.sa=(b.sa||0)+d*1.6;if(b.n===0){b.n=1;b.k=0;toast('전 포대 회전 일제사격 — 포탄 사이 틈으로!',true);SFX.charge(.6,0,.06);}
  b.k+=d;if(b.k>=.32/D2()){b.k=0;const w=b.core.wp,n=Math.round(12*DN());for(let L=0;L<(ph?3:2);L++){const dir=L%2?-1:1,sp=1-L*.18;for(let i=0;i<n;i++){const a=i/n*TAU+b.sa*dir+L*.4;fireEB(w.x,w.y,w.z+2,Math.cos(a)*6.4*sp,Math.sin(a)*4.8*sp,12+L,L===1?'v':'e');}}SFX.eshot(0);}return b.ct>(ph?4.6:3.8);},
 /* 탄막 지옥: 사인파 커튼 */
 curtainWave(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.k=0;b.ph0=rnd(0,6);toast('현측 포열 파상 포격 — 빈 골을 따라 이동!',true);}b.k+=d;
  if(b.k>=.13/D2()){b.k=0;const w=b.core.wp,cols=Math.round(16*Math.min(1.5,DN()));const gap=Math.sin(b.ct*1.7+b.ph0)*7;for(let i=0;i<cols;i++){const x=-13+i*26/(cols-1);if(Math.abs(x-gap)<2.2)continue;const T=-w.z/14;fireEB(w.x,w.y,w.z+2,(x-w.x)/T,(clamp(P.y,-2,5)+Math.sin(x*.5+b.ct*3)*2.2-w.y)/T,14,'b');}}return b.ct>(ph?4.2:3.4);},
 /* 정밀 저격: 고속 조준 연사 스트림 */
 streamAim(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.k=0;b.cnt=0;teleLine(b.core.wp,V3(P.x,P.y,0),.7,0xff3a60,.06);SFX.lockon(1);}
  if(b.ct<.7)return false;b.k+=d;if(b.k>=.075/Math.min(1.4,D2())&&b.cnt<Math.round(26*DN())){b.k=0;b.cnt++;const w=b.core.wp;const lx=P.x+P.vx*.25,ly=P.y+P.vy*.25;_v.set(lx-w.x+rnd(-.5,.5),ly-w.y+rnd(-.4,.4),-w.z).normalize().multiplyScalar(30);fireEB(w.x,w.y,w.z+2,_v.x,_v.y,_v.z,'e');if(b.cnt%4===0)SFX.eshot(w.x);}
  return b.cnt>=Math.round(26*DN())&&b.ct>.7+2;},
 /* 함포 일제: 좌우 교차 부채 */
 broadFan(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.k=0;b.cnt=0;}b.k+=d;if(b.k>=.42/D2()&&b.cnt<(ph?7:5)){b.k=0;b.cnt++;const w=b.core.wp,s=b.cnt%2?-1:1,n=Math.round(9*DN());for(let i=0;i<n;i++){const a=-.9+i/(n-1)*1.8;const T=-w.z/15;const tx=s*9+Math.sin(a)*10,ty=1.5+Math.cos(a*2)*3.5;fireEB(w.x+s*4,w.y,w.z+2,(tx-w.x-s*4)/T,(ty-w.y)/T,15,'b');}SFX.eshot(s*5);shake(.1);}return b.cnt>=(ph?7:5)&&b.ct>.6;},
 /* 기만 기뢰: 공중에 멈췄다가 플레이어 쪽으로 가속 */
 mineDelay(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;const w=b.core.wp,n=Math.round(14*DN());for(let i=0;i<n;i++){const a=i/n*TAU;fireEB(w.x,w.y,w.z+2,Math.cos(a)*7,Math.sin(a)*5,16,'v');const e=lastEB();delayed.push({b:e,stop:.9+rnd(0,.25),go:1.6+i*.05,t:0,spd:15+DN()*3});}toast('지연 신관 포탄 — 멈춘 뒤 날아옵니다!',true);SFX.charge(.5,0,.05);}return b.ct>3.2;},
 /* 고속 돌격형: 교차 대각 비 */
 crossRain(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.k=0;}b.k+=d;if(b.k>=.16/D2()){b.k=0;const w=b.core.wp,s=Math.random()<.5?-1:1;for(let i=0;i<Math.round(3*DN());i++){const x0=s*rnd(10,14),y0=rnd(-3,7);const T=-w.z/17;fireEB(w.x,w.y,w.z+2,(x0-w.x)/T,(y0-w.y)/T,17,'e');const e=lastEB();e.v.x+=-s*rnd(2,5);}}return b.ct>(ph?3.4:2.8);},
});
function updDelayed(d){for(let i=delayed.length-1;i>=0;i--){const o=delayed[i];if(!o.b.on){delayed.splice(i,1);continue;}o.t+=d;if(o.t>=o.stop&&!o.st){o.st=1;o.b.v.multiplyScalar(.04);}if(o.t>=o.go&&o.st===1){o.st=2;const p=o.b.s.position;_v.set(P.x-p.x,P.y-p.y,-p.z).normalize().multiplyScalar(o.spd);o.b.v.copy(_v);}if(o.st===2)delayed.splice(i,1);}}
/* ---------- 보스별 성향 배정 ---------- */
const STYLE={
 helios:{tag:'함포 일제형',sig:['broadFan','rain','broadFan','curtainWave'],amb:1},
 nemesis:{tag:'물량 공세형',sig:['curtainWave','crossRain','flower','rain'],amb:1},
 charon:{tag:'탄막 지옥형',sig:['petalStorm','spiral2','petalStorm','flower','curtainWave'],amb:1.8},
 omega:{tag:'정밀 저격형',sig:['streamAim','streamAim','broadFan','mineDelay'],amb:.6,aimAmb:true},
 valkyrie:{tag:'고속 돌격형',sig:['crossRain','streamAim','crossRain'],amb:.8,aimAmb:true},
 specter:{tag:'기만 기뢰형',sig:['mineDelay','mineDelay','spiral2','crossRain'],amb:.9},
 leviathan:{tag:'함포 일제형',sig:['broadFan','curtainWave','broadFan','rain','petalStorm'],amb:1.2},
 astrea:{tag:'탄막 지옥형',sig:['petalStorm','flower','petalStorm','spiral2','curtainWave'],amb:1.9},
 ouroboros:{tag:'물량 공세형',sig:['curtainWave','crossRain','mineDelay'],amb:1.2},
 chimera:{tag:'복합 전술형',sig:['broadFan','petalStorm','streamAim','mineDelay'],amb:1.3}};
const DMK=['flower','spiral2','rain','petalStorm','curtainWave','streamAim','broadFan','mineDelay','crossRain'];
function weave(base,sig){const L=base.filter(x=>!DMK.includes(x)||x==='flower'&&false);const out=[];let si=0;L.forEach((p,i)=>{out.push(p);if(i%2===0)out.push(sig[si++%sig.length]);});return out;}
for(const[k,st]of Object.entries(STYLE)){if(PATLIST[k]&&!['ouroboros','chimera'].includes(k))PATLIST[k]=weave(PATLIST[k],st.sig);}
for(let f=1;f<=3;f++){PL_O[f]=weave(PL_O[f],STYLE.ouroboros.sig);PL_C[f]=weave(PL_C[f],STYLE.chimera.sig);}
PATLIST.ouroboros=PL_O[1].slice();PATLIST.chimera=PL_C[1].slice();
/* 보스 카드 부제에 성향 표기 */
for(const def of[...BOSSES,...Object.values(SPECIAL_BOSSES)]){const st=STYLE[def.key];if(st&&!def.sub.includes(st.tag))def.sub=st.tag+' · '+def.sub;}
/* 상시 탄막: 성향별 강도 + 밀도 */
function bossAmbient2(d){const b=boss;if(!b||b.st!=='fight'||b.tf||b.cloak||beams.length||!P.alive)return;const st=STYLE[b.def.key];if(!st)return;if(['petalStorm','curtainWave','streamAim','mineDelay','flower','spiral2','rain'].includes(b.cur))return;
 b.amb2=(b.amb2??2)-d;b.ambA2=(b.ambA2||0)+d*(st.amb>1.5?1.5:1);if(b.amb2>0)return;const w=b.core.wp,dn=bulletDens();
 if(st.aimAmb){b.amb2=.9/(Math.min(1.3,diff())*st.amb);aimAt(w,P.x,P.y,24,'e',dn>1.4?3:1,2.6,{});}
 else{b.amb2=.5/(Math.min(1.3,diff())*Math.max(.6,st.amb*.75));const arms=Math.round((b.core.hp<b.core.max*.5?4:3)*st.amb*Math.min(1.6,dn));for(let i=0;i<arms;i++){const a=b.ambA2+i*TAU/arms;fireEB(w.x,w.y,w.z+2,Math.cos(a)*5.4,Math.sin(a)*4,11.5,i%2?'v':'e');}}}
/* 기존 v7 상시 탄막은 성향 탄막으로 대체 */
bossAmbient=function(){};
const _extUpdateD=extUpdate;extUpdate=function(d,spd,play){_extUpdateD(d,spd,play);if(play){bossAmbient2(d);updDelayed(d);}};
window.__armada.diff11={STYLE,bossProg,bulletDens};
