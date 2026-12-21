/* 오버드라이브 아마다 — v17.8 충돌 체감 강화
   [문제] 고속 스테이지에서 암석이 한 프레임에 수 유닛씩 이동 → 판정 구간(z≈0)을 건너뛰어 충돌이 누락되거나,
          직전 피격의 무적 시간 중이면 피해 없이 밀려나기만 해서 '부딪혀도 아무 일 없는' 느낌
   [해결] · 연속(스윕) 충돌 판정: 이전 프레임과 현재 프레임 사이에 z=0을 지나갔는지 검사
          · 암석·잔해·차단벽 충돌은 무적 시간을 무시하고 반드시 피해 (대상별 1회)
          · 고속 섹터(속도 ×2.4 이상)는 충돌 피해 ×1.25
          · 충돌 반응: 히트스톱 0.12초, 속도 비례 흔들림, 기체 요동, 붉은 가장자리 펄스(화면 전체 번쩍임 대신),
            화면 균열 오버레이, 파편·불꽃·연기, 묵직한 충돌음(저역 쿵 + 금속 긁힘 + 유리 균열), '충돌 −N' 표시 */
'use strict';
const CR={t:0};
{const st=document.createElement('style');st.textContent=`#crash{position:fixed;inset:0;pointer-events:none;z-index:4;opacity:0}
#crash svg{position:absolute;width:62vmin;height:62vmin;filter:drop-shadow(0 0 3px rgba(180,230,255,.6))}
#crash .rim{position:absolute;inset:0;box-shadow:inset 0 0 80px 24px rgba(255,40,60,.42)}
#crash.on{animation:crashFade 1.5s ease-out forwards}@keyframes crashFade{0%{opacity:1}15%{opacity:.95}100%{opacity:0}}`;document.head.appendChild(st);
 const c=document.createElement('div');c.id='crash';c.innerHTML='<div class="rim"></div><svg viewBox="-50 -50 100 100"></svg>';document.body.appendChild(c);}
function crackSVG(){let s='';const n=9+Math.floor(Math.random()*4);for(let i=0;i<n;i++){let a=i/n*TAU+rnd(-.2,.2),x=0,y=0,p=`M0 0`;const L=rnd(28,48);for(let k=0;k<5;k++){const r=L/5;a+=rnd(-.35,.35);x+=Math.cos(a)*r;y+=Math.sin(a)*r;p+=` L${x.toFixed(1)} ${y.toFixed(1)}`;
  if(Math.random()<.35){const b=a+rnd(-.9,.9);s+=`<path d="M${x.toFixed(1)} ${y.toFixed(1)} l${(Math.cos(b)*r*1.2).toFixed(1)} ${(Math.sin(b)*r*1.2).toFixed(1)}" stroke="rgba(220,245,255,.55)" stroke-width=".5" fill="none"/>`;}}
  s+=`<path d="${p}" stroke="rgba(235,250,255,.85)" stroke-width="${rnd(.5,1.1).toFixed(2)}" fill="none"/>`;}
 for(let r=6;r<26;r+=rnd(6,9)){s+=`<circle r="${r.toFixed(1)}" stroke="rgba(220,245,255,.35)" stroke-width=".4" fill="none" stroke-dasharray="${rnd(3,8).toFixed(1)} ${rnd(4,9).toFixed(1)}"/>`;}
 return s+'<circle r="2.4" fill="rgba(255,255,255,.7)"/>';}
function crashFX(x,y,dmg,col=0xa08070){const spdK=clamp((sector&&sector.spd||1)/2,0.7,2);
 slowmo(.12,.12);shake(clamp(.9+dmg/40,1,1.8)*spdK);if(typeof wob!=='undefined'){wob=1;wobT=0;}if(typeof hitRed!=='undefined')hitRed=1;if(typeof fovKick!=='undefined')fovKick-=5*spdK;
 explode(x,y,.2,1.5,[1,.55,.3],0xff7a40);spawnDebris(x,y,0,16,2.6);for(let i=0;i<26;i++){rndDir(_v);sparks.spawn(x,y,0,_v.x*22,_v.y*22,Math.abs(_v.z)*8+6,1.6,1.1,.6,.4,.6,3);}
 for(let i=0;i<10;i++)smoke.spawn(x+rnd(-1,1),y+rnd(-1,1),0,rnd(-3,3),rnd(-2,3),rnd(4,10),.45,.42,.4,1.1,.6,.5,2.4,.4);
 ring(x,y,0,2.2,0xffb080,.45);
 const c=$('crash');const sv=c.querySelector('svg');sv.innerHTML=crackSVG();const sx=50+clamp(P.x/BX,-1,1)*18+rnd(-6,6),sy=62-clamp(P.y/BYH,-1,1)*10+rnd(-5,5);sv.style.left=`calc(${sx}% - 31vmin)`;sv.style.top=`calc(${sy}% - 31vmin)`;sv.style.transform=`rotate(${rnd(0,360)}deg)`;
 c.classList.remove('on');void c.offsetWidth;c.classList.add('on');
 pop(P.x,P.y+1.9,0,'충돌! −'+Math.round(dmg),'#ff6a6a',true);
 if(AU.ctx){const t=AU.ctx.currentTime,pn=clamp(x/12,-1,1);vo('sine',72,28,.55,.22,{must:true,pan:pn});nz(.45,.14,900,120,'lowpass',{must:true,pan:pn,rev:.3});nz(.5,.05,3200,900,'bandpass',{q:4,must:true,at:t+.03,pan:pn});
  for(let k=0;k<3;k++)nz(.06,.03,6000,4000,'bandpass',{q:6,must:true,at:t+.04+k*.05});vo('triangle',1900,700,.25,.02,{must:true,at:t+.05});}}
function crashHurt(dmg,x,y){if(!P.alive||state!=='play')return 0;const fast=(sector&&sector.spd||1)>=2.4;dmg=Math.round(dmg*(fast?1.25:1));const s0=P.shield;P.inv=0;hurt(dmg);const lost=s0-P.shield;crashFX(x,y,lost||dmg);return lost;}
/* 암석·잔해: 무적 시간 무시 + 연출 */
{const _rs=rockSolid;rockSolid=function(e){if(!(e.type==='rock'||e.type==='rockgun'||e.type==='wreck')||e.r<2.1)return _rs(e);
  const fresh=!((e.hitCD||0)>0)&&!e.crashed;const s0=P.shield;if(fresh&&state==='play')P.inv=0;const r=_rs(e);
  if(fresh){e.crashed=1;let lost=s0-P.shield;if(lost>0&&(sector&&sector.spd||1)>=2.4&&P.alive){P.inv=0;const s1=P.shield;hurt(Math.round(lost*.25));lost+=s1-P.shield;}const p=e.pos;crashFX((P.x+p.x)/2,(P.y+p.y)/2,lost||Math.round(18+e.r*4));}return r;};}
/* 스윕 판정: 프레임 사이에 판정 구간을 건너뛴 암석·적을 잡아냄 */
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);if(!play||state!=='play'||!P.alive)return;
  for(const e of enemies){if(!e.alive||!e.pos)continue;const z=e.pos.z,pz=e._pz;e._pz=z;if(pz===undefined)continue;const band=e.r+.8;
   if(pz<-band&&z>band){const R=e.r*.7+.6;if((e.pos.x-P.x)**2+(e.pos.y-P.y)**2<R*R){
     if(e.type==='rock'||e.type==='rockgun'||e.type==='wreck'){if(e.r>=2.1){if(!e.crashed){e.crashed=1;crashHurt(Math.round(18+e.r*4),(P.x+e.pos.x)/2,(P.y+e.pos.y)/2);}}else{crashHurt(14,P.x,P.y);killEnemy(e,true);}}
     else if(!e.boss&&!e.friendly)rockSolid(e);}}}};}
/* 차단벽: 무적 무시 + 연출 + 피해 22→28 */
{const _uo=updateObstacles;updateObstacles=function(d,spd){let crossing=false;for(const o of obstacles){const z=o.g.position.z;if(z<0&&z+spd*d>=0)crossing=true;}
  const s0=P.shield;if(crossing&&P.alive)P.inv=0;_uo(d,spd);if(P.alive&&P.shield<s0&&crossing){const extra=Math.round(6*((sector&&sector.spd||1)>=2.4?1.5:1));P.inv=0;hurt(extra);crashFX(P.x,P.y,s0-P.shield,0xff3050);}};}
window.__armada.crash={crashFX,crashHurt};
/* ===== v17.9 충돌 확장: 적 기체 · 보스/중간 보스 몸체 · 돌진 · 회랑 벽 ===== */
const BIG_E={frigate:1,gunship:1,juggernaut:1,cruiser:1,hullgun:1,carrier:1,seraph:1};
/* 적 기체 충돌: 소형은 격파 + 피해, 대형은 단단히 튕겨나며 큰 피해 (무적 무시, 대상별 1회) */
{const _rs2=rockSolid;rockSolid=function(e){if(e.type==='rock'||e.type==='rockgun'||e.type==='wreck')return _rs2(e);
  if(state!=='play'||!P.alive)return _rs2(e);const p=e.pos;let nx=P.x-p.x,ny=P.y-p.y;let L=Math.hypot(nx,ny)||1;nx/=L;ny/=L;
  const big=!!BIG_E[e.type]||(e.def&&e.def.hp>=14)||e.elite;
  if(big){const R=e.r*.7+.62;P.x=clamp(p.x+nx*R,-BX,BX);P.y=clamp(p.y+ny*R,BYL,BYH);KV.set(nx*22,ny*19,0);if((e.hitCD||0)>0)return true;e.hitCD=.8;
   crashHurt(e.type==='juggernaut'||e.type==='frigate'?38:30,(P.x+p.x)/2,(P.y+p.y)/2);damageTarget(e,Math.max(6,(e.def&&e.def.hp||10)*.35*hpMul()),p.x,p.y,p.z);return true;}
  crashHurt(e.type==='ram'?28:20,(P.x+p.x)/2,(P.y+p.y)/2);KV.set(nx*14,ny*12,0);killEnemy(e,true);return true;};}
/* 보스 · 중간 보스 몸체(부위) 충돌 */
let bodyCD=0;
function bodyCheck(b,d){if(!b||!b.parts||b.st==='enter'||b.st==='dead'||b.st==='leave'||!P.alive||state!=='play')return;
 for(const p of b.parts){if(!p.alive||!p.wp)continue;const w=p.wp,r=(p.r||2)*1.05;if(Math.abs(w.z)>r+1)continue;const dx=P.x-w.x,dy=P.y-w.y,dd=Math.hypot(dx,dy);if(dd>r*.85+.6)continue;
  const nx=dd>.01?dx/dd:(P.x>=0?1:-1),ny=dd>.01?dy/dd:.3;P.x=clamp(w.x+nx*(r*.85+.7),-BX,BX);P.y=clamp(w.y+ny*(r*.85+.7),BYL,BYH);KV.set(nx*26,ny*22,0);
  if(bodyCD>0)return;bodyCD=1.1;crashHurt(b===boss?40:32,(P.x+w.x)/2,(P.y+w.y)/2);pop(P.x,P.y+2.6,0,b===boss?'보스 충돌':'중간 보스 충돌','#ff8a60');return;}}
/* 보스 돌진(런지): 무적 무시 + 충돌 연출 */
if(typeof updLunges==='function'){const _ul=updLunges;updLunges=function(b,d){let near=false;if(b&&b.lunges)for(const L of b.lunges){if(L.hit||L.t<0||L.t>L.dur+.1)continue;const w=L.obj.getWorldPosition(_v3);if(Math.abs(w.z)<3&&Math.hypot(P.x-w.x,P.y-w.y)<L.hitR)near=true;}
  const s0=P.shield;if(near&&P.alive)P.inv=0;const r=_ul(b,d);if(near&&P.shield<s0)crashFX(P.x,P.y,s0-P.shield,0xff5040);return r;};}
/* 회랑 벽 충돌: 터널형 섹터에서 빠르게 벽(화면 경계)에 박으면 */
const TUNNEL_S=()=>sector&&(sector===SECTORS.hyper||sector===SECTORS.vortex||sector===SECTORS.canyon||(SECTORS.colossus&&sector===SECTORS.colossus)||(SECTORS.jet&&sector===SECTORS.jet));
let wallCD=0,pvx=0,pvy=0,wasX=false,wasY=false;
function wallScrape(sx,sy,v){if(wallCD>0)return;wallCD=1.3;const x=sx?Math.sign(P.x)*BX:P.x,y=sy?(P.y>0?BYH:BYL):P.y;
 const dmg=Math.round(clamp(v*.55,8,16));crashHurt(dmg,x,y);KV.set(sx?-Math.sign(P.x)*24:0,sy?-(P.y>0?1:-1)*20:0,0);
 for(let i=0;i<30;i++)sparks.spawn(x,y,0,(sx?-Math.sign(P.x):rnd(-1,1))*rnd(4,14),(sy?-(P.y>0?1:-1):rnd(-1,1))*rnd(4,14),rnd(10,30),1.6,1.1,.6,.35,.6,2);
 pop(P.x,P.y+2.6,0,'벽 충돌','#ffb080');}
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);const rd=Math.min(.1,d/Math.max(.05,timeScale));bodyCD-=rd;wallCD-=rd;
  if(!play||state!=='play'||!P.alive){pvx=pvy=0;return;}
  bodyCheck(boss,rd);bodyCheck(mid,rd);
  if(TUNNEL_S()&&!(typeof TURN!=='undefined'&&TURN)){const atX=Math.abs(P.x)>=BX-.02,atY=P.y>=BYH-.02||P.y<=BYL+.02;
   if(atX&&!wasX&&Math.abs(pvx)>9&&Math.sign(pvx)===Math.sign(P.x))wallScrape(true,false,Math.abs(pvx));
   else if(atY&&!wasY&&Math.abs(pvy)>9&&Math.sign(pvy)===(P.y>0?1:-1))wallScrape(false,true,Math.abs(pvy));wasX=atX;wasY=atY;}
  pvx=P.vx||0;pvy=P.vy||0;};}
window.__armada.crash.bodyCheck=bodyCheck;window.__armada.crash.wallScrape=wallScrape;
