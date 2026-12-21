/* v26.1 — 시그니처 공격이 매 프레임 다시 발사되던 오류 수정 (피할 곳이 없던 원인)
   원인: 시그니처 실행부가 "시작 표시(b.n)가 0이면 진행 기록(b.sq)을 지운다"로 되어 있는데,
         일부 시그니처는 시작 표시를 세우지 않아서 기록이 매 프레임 지워졌다.
         → "정해진 시각에 한 번" 쏘도록 만든 공격이 그 시각 이후 매 프레임 반복 발사됨.
         → 예: 보레아스 「번개 격자」는 번갈아 비워 두는 줄이 전부 동시에 번개로 덮임.
   해당: 보스 3종(보레아스·헤르메스·우로보로스), 중간 보스 9종(순양함·에이스·광선포함·아라크네·하이브·바스티온·프리즘·글레이셔·레전드)
   수정: 진행 기록은 시그니처가 시작될 때 한 번만 지움 (시작 표시와 무관하게 동작) */
'use strict';
/* 개별 수정 */
/* 요새 방벽: 탄막 벽의 빈 구멍이 화면 아무 데나 생겨서, 다음 구멍까지 갈 시간이 없을 수 있었음 → 첫 구멍은 플레이어 근처, 다음 구멍은 직전 구멍에서 닿을 수 있는 거리 안 */
if(typeof MSIG!=='undefined'&&MSIG.bastion)MSIG.bastion.run=function(b,d,ph){const N=ph?4:3;for(let k=0;k<N;k++)sgAt(b,.3+k*1.05,()=>{let hx,hy;if(b._hx===undefined||k===0){hx=clamp(P.x+rnd(-3,3),-8,8);hy=clamp(P.y+rnd(-1.5,1.5),BYL+1.5,BYH-1.5);}else{hx=clamp(b._hx+rnd(-4.2,4.2),-8,8);hy=clamp(b._hy+rnd(-2,2),BYL+1.5,BYH-1.5);}b._hx=hx;b._hy=hy;
   for(let x=-11;x<=11;x+=1.25)for(let y=BYL;y<=BYH;y+=1.3){if(Math.abs(x-hx)<1.9&&Math.abs(y-hy)<1.5)continue;sgB(x,y,-30,0,0,15,'b',3);}
   const m=sgTmp(sgRingMesh(1.8,0x60ff90,.7,.08),2.1);m.position.set(hx,hy,-30);m.userData.v=15;});for(const[o]of SG.tmp)if(o.userData.v)o.position.z+=o.userData.v*d;return b.ct>.3+N*1.05+2.3;};
/* 쌍둥이 소용돌이 2단계: 나선 3갈래가 양쪽에서 겹쳐 빈 곳이 거의 없었음 → 2갈래 유지, 대신 더 빠르게 */
if(typeof MSIG!=='undefined'&&MSIG.twin)MSIG.twin.run=function(b,d,ph){if(b.n===0){b.n=1;b.tt=0;b.a=0;}b.tt+=d;if(b.ct>.3&&b.ct<4.3&&b.tt>.11){b.tt=0;b.a+=ph?.38:.33;const v=ph?5:4.2;for(const s of[-1,1]){const x=s*7,y=1.2;for(let i=0;i<2;i++){const a=s*b.a+i*PI;sgB(x,y,0,Math.cos(a)*v,Math.sin(a)*v,0,s>0?'e':'v',3);}}}return b.ct>4.8;};
function sgWrap116(s){return function(b,d,ph){if(!b._sgOn||b._sgK!==s||b.ct<(b._sgLast||0)){b.sq={};b._sgOn=1;b._sgK=s;}b.ct+=d;const r=s.run(b,d,ph);b._sgLast=b.ct;if(r)b._sgOn=0;return r;};}
if(!window.__nosgfix){if(typeof SIG!=='undefined')for(const[k,s]of Object.entries(SIG))PAT['sig_'+k]=sgWrap116(s);if(typeof MSIG!=='undefined')for(const[k,s]of Object.entries(MSIG))PAT['msig_'+k]=sgWrap116(s);}
/* 공격 패턴 시간 가속 상한
   원인: 스테이지·회차가 오를수록 "패턴 진행 시간"이 여러 겹으로 빨라져(1스테이지 1.5배 → 8스테이지 2.7배 → 2회차 3.6배 이상)
         광선의 예고·발사 시간(빨라지지 않음)보다 다음 발사가 먼저 와서, 번갈아 비워 두는 줄이 동시에 막혔다.
   수정: 패턴 내부 진행 속도는 최대 2배까지만. (패턴과 패턴 사이 쉬는 시간, 탄 속도·밀도는 기존대로 계속 어려워짐) */
const RP116={d:0,cap:2,pc:{sig_argos:1.3,msig_bastion:1.3,sig_boreas:1.6,msig_beamer:1.6,sig_polaris:1.6}};
{const _rp=runPattern;runPattern=function(bb,d,ph,key){RP116.d=d;try{return _rp.apply(this,arguments);}finally{RP116.d=0;}};}
if(!window.__nosgfix)for(const k of Object.keys(PAT)){const f=PAT[k];if(typeof f!=='function')continue;const cp=RP116.pc[k]||RP116.cap;PAT[k]=function(b,d,ph){const m=RP116.d*cp;if(RP116.d>0&&d>m)d=m;return f.call(this,b,d,ph);};}
