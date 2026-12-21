/* 오버드라이브 아마다 — v18.2 극한 항로 '사건의 지평선' 난이도 대폭 강화
   [문제] 업그레이드 없이도 무피해로 보스까지 도달 → 극한 항로답지 않음
   · 적 편대 출현 빈도 약 2배, 정예화 확률 35% → 약 75%, 적 HP 1.55배 → 2.2배
   · 적 사격 속도 약 +85%, 일반 적탄 속도 +20%
   · '사선 탄막' 위험 요소: 5.5~7.5초마다 화면 양끝에서 예측 조준 부채꼴 탄막 (틈 하나)
   · '정예 강습' : 8~11초마다 정예 돌격 편대(다트·요격기)가 플레이어 위치로 돌진
   · 중력 급류 · 플라즈마 분출 · 조석 고리 · 잔해 주기 단축 (약 1.6배 빈도)
   · 중간 보스: HP ×2.2, 공격 템포 ×1.5, 위협 Lv +4 (지원 사격·호위기·미사일 즉시 개방), 필살기 2회, 중탄 사격
   · 보스: 공격 템포 ×1.2 추가 */
'use strict';
const IN_ABYSS=()=>sector===SECTORS.abyss&&run&&state==='play';
{const _ae=addEnemy;addEnemy=function(type,x,y,z,o={}){const ab=IN_ABYSS()&&type!=='rock'&&type!=='wreck';if(ab&&!o.elite&&!o.nopop&&Math.random()<.62)o=Object.assign({},o,{elite:true});const e=_ae(type,x,y,z,o);if(e&&ab){e.hp*=1.42;if(e.max!==undefined)e.max*=1.42;e.ab36=1;}return e;};}
{const _fe=fireEB;fireEB=function(x,y,z,vx,vy,vz,k,o){if(IN_ABYSS()&&!boss){vx*=1.2;vy*=1.2;vz*=1.2;}return _fe.call(this,x,y,z,vx,vy,vz,k,o);};}
const AB36={fan:5,raid:7};
function abFan(){const side=Math.random()<.5?-1:1;const ox=side*15,oy=rnd(-2,7),oz=-46;const L=leadPoint(V3(ox,oy,oz),28,.8);const base=Math.atan2(L.y-oy,L.x-ox),gap=rnd(-.25,.25);
 teleLine(V3(ox,oy,oz),V3(L.x,L.y,0),.5,0xff4060,.04);flare(ox,oy,oz,10,0xff4060,.4);
 sched(.5,()=>{if(!IN_ABYSS())return;const n=15;for(let i=0;i<n;i++){const a=base+(i-(n-1)/2)*.075;if(Math.abs(a-base-gap)<.07)continue;const sp=26;_v.set(Math.cos(a),Math.sin(a),0);const dz=-oz/(Math.abs(L.x-ox)/sp+.6);fireEB(ox,oy,oz,_v.x*sp,_v.y*sp,dz,'b');}SFX.blaster&&SFX.blaster(ox);});}
function abRaid(){bwarn('⚠ 정예 강습 편대','#ff5060');for(let k=0;k<4;k++){const t=k%2?'dart':'interceptor';addEnemy(ENEMY[t]?t:'dart',clamp(P.x+rnd(-7,7),-9,9),clamp(P.y+rnd(-3,4),-3,6),-180-k*12,{elite:true});}}
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);if(!play||!IN_ABYSS())return;
  if(run.waveT>0&&!boss&&!mid&&enemies.length<46)run.waveT-=d*.95;
  for(const e of enemies)if(e.alive&&e.ab36&&typeof e.fire==='number'&&e.wind<=0)e.fire-=d*.6;
  const h=run.xh;if(h){h.grav-=d*.55;h.jet-=d*.65;h.ring-=d*.6;h.deb-=d*.6;}
  if(!boss){AB36.fan-=d;if(AB36.fan<=0){AB36.fan=rnd(5.5,7.5);abFan();}if(!mid&&enemies.length<50){AB36.raid-=d;if(AB36.raid<=0){AB36.raid=rnd(8,11);abRaid();}}}};}
{const _ss=startStage;startStage=function(sc){const r=_ss.apply(this,arguments);AB36.fan=5;AB36.raid=7;return r;};}
/* 중간 보스 강화 */
{const _sm=spawnMid;spawnMid=function(k){_sm(k);const b=mid;if(b&&IN_ABYSS()&&b.key!=='legend'){b.hp*=2.2;b.max*=2.2;b.lv=(b.lv||1)+4;b.ultN=-1;b.lanceT=3;const s=$('bosssub');if(s)s.textContent=`극한 중간 보스 · 위협 Lv.${b.lv}`;b.parts.forEach(p=>{if(p.kind!=='core'){p.hp*=1.6;p.max*=1.6;}});}};}
{const _rp=runPattern;runPattern=function(bb,d,ph,key){if(IN_ABYSS()){if(mid&&bb===mid)d*=1.5;else if(boss&&bb===boss)d*=1.2;}return _rp(bb,d,ph,key);};}
window.__armada.AB36=AB36;
