/* v23.7 — 마천루 협곡 「좁은 틈」: 틈에 위치를 맞추면 기체가 90도로 서서(나이프 에지) 통과
   · 두 빌딩 사이 틈 안쪽에 기체가 들어와 있으면, 빌딩에 닿기 직전부터 기체가 옆으로 서고 지나간 뒤 다시 수평으로 돌아옴
   · 세운 채로 부딪히지 않고 통과하면 「칼날 통과」 보너스 +400점
   · 판정(충돌 범위)은 기존과 같음 — 연출만 추가 */
'use strict';
const KN={k:0,dir:1,b:0,pair:null,fx:0};
function knObs(){return(typeof CT!=='undefined'?CT.obs:[]).concat(typeof ICE!=='undefined'?ICE.obs:[]);}
function knPairs(){const L=[];const O=knObs();if(!O.length)return L;for(let i=0;i<O.length;i++){const a=O[i];if(a.kind!=='pillar'||a.x0>-20)continue;for(let j=0;j<O.length;j++){const b=O[j];if(b===a||b.kind!=='pillar'||b.x1<20)continue;
   if(Math.abs(a.g.position.z-b.g.position.z)<1&&b.x0-a.x1>2&&b.x0-a.x1<9){L.push({a,b,z:a.g.position.z,gl:a.x1,gr:b.x0});break;}}}return L;}
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);const md=P.model;if(!md)return;let want=0,cur=null;
  if(play&&P.alive&&knObs().length){const L=knPairs();let best=null;for(const p of L)if(p.z>-30&&p.z<8&&(!best||Math.abs(p.z)<Math.abs(best.z)))best=p;
   if(best){const gc=(best.gl+best.gr)/2,hw=(best.gr-best.gl)/2;if(Math.abs(P.x-gc)<hw-.7){want=1;cur=best;if(KN.pair!==best.a){KN.pair=best.a;KN.dir=P.x>=gc?-1:1;KN.done=false;KN.fxd=false;}}
    /* 통과 완료 보너스 */}
   for(const p of L){if(p.a.kn===undefined)p.a.kn=0;if(cur===p&&KN.k>.6)p.a.kn=1;}
   for(const o of knObs()){if(o.kn===1&&!o.knDone&&o.g.position.z>o.dp/2+.6){o.knDone=true;if(!o.hit){run.score+=400;pop(P.x,P.y+2.3,0,(cmKo()?'칼날 통과 ':'Knife-edge pass ')+'+400','#30e8ff',true);}}}}
  KN.k+=((want?1:0)-KN.k)*Math.min(1,d*(want?9:5.5));if(KN.k<.002&&!want){KN.k=0;return;}
  /* 평소 기울기(좌우 이동에 따른 기울기)를 따로 추적해 두었다가 섞음 */KN.b+=(clamp(-P.vx*.045,-.8,.8)-KN.b)*Math.min(1,d*8);
  const e=KN.k*KN.k*(3-2*KN.k);md.rotation.z=KN.b*(1-e)+KN.dir*(PI/2)*e;
  if(want&&KN.k>.55){if(!KN.fxd){KN.fxd=true;try{SFX.nearPass&&SFX.nearPass(P.x);}catch(x){}if(typeof fovKick!=='undefined')fovKick=Math.max(fovKick,4);}
   KN.fx-=d;if(KN.fx<=0){KN.fx=.03;for(const s of[-1,1])sparks.spawn(P.x,P.y+s*1.5,.4,rnd(-1,1),s*rnd(1,3),26,.5,1.6,1.9,.3,.35,1);}}};}
/* 안내 문구 보강 */
try{const _c=CT_PAT.canyon;CT_PAT.canyon=function(){_c.apply(this,arguments);return '좁은 틈 — 틈에 맞추면 기체가 세로로 서서 통과한다';};}catch(e){}
window.__armada.kn=KN;
/* ---------- 급선회(좌·우): 실제 전투기처럼 — 먼저 기체를 눕히고(롤 인) → 90도로 선 채 기수를 당겨 돌고 → 다시 수평으로 세운 뒤 살짝 흔들리며 자리를 잡음 ----------
   · 예고 끝 무렵 0.42초: 반대쪽으로 아주 살짝 기울었다가(조종간 예비 동작) 선회 방향으로 55%까지 먼저 눕힘 — 기수가 돌기 전에 기울기가 앞섬
   · 선회 구간: 앞 16%에서 90도(약 87도)까지 마저 눕히고, 76%까지 유지하며 기수를 당김(받음각), 마지막 24%에서 롤 아웃
   · 끝난 뒤에는 기존 스프링이 살짝 넘쳤다가 수평으로 돌아오며 자리를 잡음. 선회 속도·방향·카메라는 기존 그대로 */
{const _mvT=mvTarget;const ss=x=>{x=clamp(x,0,1);return x*x*(3-2*x);};
 mvTarget=function(T){if(T&&state==='play'&&(T.kind==='left'||T.kind==='right')){const d=T.dir,B=1.52;
   if(T.t<T.warn){if(T.chain)return[MV.rx*.6,MV.ry*.6,MV.rz*.6];const s=ss((T.t-(T.warn-.42))/.42),pre=clamp((T.t-(T.warn-.95))/.5,0,1),anti=Math.sin(pre*PI)*(1-s)*.13;return[0,d*.04*s,-d*B*.55*s+d*anti];}
   const k=T.k||0,plat=Math.min(.55+.45*ss(k/.16),ss((1-k)/.24)),pull=Math.pow(Math.sin(Math.min(1,k/.92)*PI),.6);return[.2*plat*pull,-d*.3*plat,-d*B*plat];}
  return _mvT(T);};}
