/* v21.6 — 모든 공격 경고를 '외곽선' 대신 '공격 동작'으로
   · 원형 경고(teleCircle): 고리·십자선 제거 → 바닥의 부드러운 빛 + 보스(또는 가장 가까운 포대)가 실제로 쏘아 올린 포탄이
     궤적을 그리며 날아와 경고가 끝나는 순간 정확히 떨어짐 (이미 미사일이 날아오는 공격은 중복 없음)
   · 사각 경고(teleZone): 테두리 선 제거 → 가장자리가 부드러운 빛 + 그 구역으로 떨어지는 포탄 여러 발
   · 직선 경고(teleLine): 가는 선 제거 → 발사 지점의 충전광 + 퍼진 열기(부드러운 빛줄기)
   · 레이저 예고(beamLine): 위아래 테두리 선 제거 → 보스 포구의 충전광이 커지며 부드러운 빛 띠가 차오름
   · 피격 시 무엇에 맞았는지 기체 옆에 공격 이름 표시 */
'use strict';
const T86={tex:null,soft:null,pend:[]};
function tlRad(){if(T86.tex)return T86.tex;const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,255,255,.95)');r.addColorStop(.5,'rgba(255,255,255,.45)');r.addColorStop(.85,'rgba(255,255,255,.12)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,128,128);return T86.tex=new THREE.CanvasTexture(c);}
function tlSoftRect(){if(T86.soft)return T86.soft;const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');const id=g.createImageData(128,128);
 for(let y=0;y<128;y++)for(let x=0;x<128;x++){const ex=Math.min(x,127-x)/24,ey=Math.min(y,127-y)/24;const a=Math.min(1,ex)*Math.min(1,ey);const k=(y*128+x)*4;id.data[k]=id.data[k+1]=id.data[k+2]=255;id.data[k+3]=Math.round(255*a*a);}g.putImageData(id,0,0);return T86.soft=new THREE.CanvasTexture(c);}
/* 포탄 발사 원점: 보스/중간보스의 포대 → 코어 */
function tlOrigin(x,y){const b=boss&&boss.st==='fight'?boss:(mid&&mid.st==='fight'?mid:null);if(!b)return null;let best=null,bd=1e9;
 for(const p of b.parts||[]){if(!p.alive||!p.wp)continue;if(p.kind!=='gun'&&p.kind!=='turret'&&p.kind!=='core')continue;const dd=(p.wp.x-x)**2+(p.wp.y-y)**2;if(dd<bd){bd=dd;best=p.wp;}}
 return (best||b.core&&b.core.wp||null);}
const TL_SHELL_G=new THREE.SphereGeometry(.32,10,8);
function tlShell(x,y,dur,col){if(dur<.35)return;const o=tlOrigin(x,y);if(!o)return;const from=o.clone();const g=new THREE.Group();const core=new THREE.Mesh(TL_SHELL_G,new THREE.MeshBasicMaterial({color:0xffffff,fog:false}));const gl=glow(col,2.2,1,true);g.add(core,gl);scene.add(g);
 const h=rnd(5,9),fl=.18;flare(from.x,from.y,from.z+1,5,col,.1);T86.pend.push({g,from,x,y,t:0,dur:dur,h,col,c:new THREE.Color(col)});}
/* arcMissile가 이미 날아오는 지점은 포탄 생략 */
T86.arcs=[];{const _am=arcMissile;arcMissile=function(from,tx,ty,dur){T86.arcs.push({x:tx,y:ty,t:clock});return _am.apply(this,arguments);};}
function tlHasArc(x,y){const now=clock;for(let i=T86.arcs.length-1;i>=0;i--){const a=T86.arcs[i];if(now-a.t>.2){T86.arcs.splice(i,1);continue;}if(Math.abs(a.x-x)<.6&&Math.abs(a.y-y)<.6)return true;}return false;}
/* ---------- 원형 경고 ---------- */
{const _tc=teleCircle;teleCircle=function(x,y,r,dur,onDone,track,color=0xff2050){const t=_tc.apply(this,arguments);try{
   t.m.children.forEach(c=>{c.visible=false;});const s=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:tlRad(),color,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));s.scale.setScalar(r*2.3);s.position.z=-.05;t.m.add(s);t.t86s=s;
   if(onDone&&!track&&!tlHasArc(x,y))tlShell(x,y,dur,color);}catch(e){}return t;};}
/* ---------- 사각 경고 ---------- */
{const _tz=teleZone;teleZone=function(x,y,w,h,dur,onDone,color=0xff2050){const t=_tz.apply(this,arguments);try{
   t.m.children.forEach(c=>{if(c.isLineSegments)c.visible=false;});t.fill.material.map=tlSoftRect();t.fill.material.needsUpdate=true;t.inner.material.map=tlSoftRect();t.inner.material.needsUpdate=true;t.fill.scale.set(1.15,1.15,1);
   if(onDone){const n=Math.max(1,Math.min(4,Math.round(w*h/9)));for(let k=0;k<n;k++)tlShell(x+rnd(-w*.35,w*.35),y+rnd(-h*.35,h*.35),dur,color);}}catch(e){}return t;};}
/* ---------- 직선 경고 ---------- */
{const _tl=teleLine;teleLine=function(a,b,dur,color=0xff3060,w=.05,onDone,track){const t=_tl.apply(this,arguments);try{t.m.material.opacity=0;t.m.visible=false;
   const haze=new THREE.Mesh(lineGeo,new THREE.MeshBasicMaterial({color,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));scene.add(haze);t.haze=haze;
   const ch=glow(color,1.4,1,true);ch.position.copy(t.a);scene.add(ch);t.ch=ch;}catch(e){}return t;};}
/* ---------- 매 프레임: 경고 연출 갱신 ---------- */
{const _ut=updateTeles;updateTeles=function(d){for(const t of teles){const k=Math.min(1,(t.t+d)/t.dur);
   if(t.t86s){t.t86s.material.opacity=(.18+.42*k)*(.8+.2*Math.sin(clock*(10+k*20)));t.t86s.scale.setScalar(t.r*(2.6-.5*k));}
   if(t.haze){placeLine(t.haze,t.a,t.b,.12+.32*k);t.haze.material.opacity=.05+.13*k;}
   if(t.ch){t.ch.position.copy(t.a);t.ch.scale.setScalar(1+k*4.5);t.ch.material.opacity=.4+.6*k;}}
  const before=teles.slice();_ut.apply(this,arguments);for(const t of before)if(!teles.includes(t)){if(t.haze)scene.remove(t.haze);if(t.ch){scene.remove(t.ch);if(t.type==='line')flare(t.a.x,t.a.y,t.a.z,4,0xffd0a0,.08);}}};}
{const _ct=clearTeles;clearTeles=function(){for(const t of teles){if(t.haze)scene.remove(t.haze);if(t.ch)scene.remove(t.ch);}return _ct.apply(this,arguments);};}
/* 포탄 비행 */
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);for(let i=T86.pend.length-1;i>=0;i--){const s=T86.pend[i];s.t+=d;const u=Math.min(1,s.t/s.dur);const x=s.from.x+(s.x-s.from.x)*u,y=s.from.y+(s.y-s.from.y)*u+Math.sin(u*PI)*s.h,z=s.from.z*(1-u);
   s.g.position.set(x,y,z);s.g.children[1].material.opacity=.8+.2*Math.sin(clock*40);if(Math.random()<.7)sparks.spawn(x,y,z,rnd(-1,1),rnd(-1,1),rnd(-2,0),s.c.r,s.c.g,s.c.b,.45,.4,1);
   if(u>=1){scene.remove(s.g);T86.pend.splice(i,1);}}
  if(!play&&state!=='play'&&T86.pend.length){for(const s of T86.pend)scene.remove(s.g);T86.pend.length=0;}};}
/* ---------- 레이저 예고 ---------- */
{const _bl=beamLine;beamLine=function(src,cx,cy,ang,o={}){const b=_bl.apply(this,arguments);try{b.edge1.visible=b.edge2.visible=false;b.strip.material.map=tlSoftRect();b.strip.material.needsUpdate=true;
   const ch=glow(o.color||0xff2f74,1.6,1,true);ch.position.copy(src);scene.add(ch);b.tlCh=ch;ch.userData.b=b;(T86.ch=T86.ch||[]).push(ch);}catch(e){}return b;};}
{const _ub=updateBeams;updateBeams=function(d){const before=beams.slice();_ub.apply(this,arguments);for(const b of before){if(!beams.includes(b)){if(b.tlCh)scene.remove(b.tlCh);continue;}
   if(b.st===0){b.core.material.opacity*=.25;b.strip.material.opacity=Math.min(.32,b.strip.material.opacity*1.8);if(b.tlCh){const k=Math.min(1,b.t/b.tt);b.tlCh.position.copy(b.src);b.tlCh.scale.setScalar(.9+k*1.5);b.tlCh.material.opacity=.3+.4*k;}}
   else if(b.tlCh){scene.remove(b.tlCh);b.tlCh=null;}}
  /* 충전 빛 잔류 방지: 광선이 다른 경로(폭탄·보스 격파·화면 정리)로 사라졌으면 빛도 제거 */
  if(T86.ch)for(let i=T86.ch.length-1;i>=0;i--){const c=T86.ch[i],b=c.userData.b;if(!b||!beams.includes(b)||b.st!==0||b.tlCh!==c){scene.remove(c);if(b&&b.tlCh===c)b.tlCh=null;T86.ch.splice(i,1);}}};}
/* ---------- 피격 원인 표시 ---------- */
{const _h=hurt;hurt=function(dmg){const can=P.inv<=0&&P.alive&&state==='play';const r=_h.apply(this,arguments);if(can){try{const src=boss&&boss.cur?boss:(mid&&mid.cur?mid:null);let nm=src?(WNAME[src.cur]||''):'';if(typeof ULT!=='undefined'&&ULT.on)nm=tr('필살기');
   if(nm)pop(P.x,P.y+1.5,0,'⟵ '+tr(nm),'#ff8a8a');}catch(e){}}return r;};}
window.__armada.tl=T86;
/* ---------- 피할 곳 보장: 회전 광선(spokes) ---------- */
{const _sp=PAT.spokes;PAT.spokes=function(b,d,ph){if(b.n===0){const D=diff();b.n=1;b.ct=0;const n=ph?3:2,a0=rnd(0,PI),dir=Math.random()<.5?-1:1,rot=dir*(ph?.3:.2)*Math.min(1.2,D);
   /* 회전 중심은 플레이어 반대편으로 비켜 세워 넓은 쪽 공간을 남김 */const cx=clamp((P.x>0?-1:1)*rnd(2.5,4.5),-4.5,4.5),cy=clamp(b.pose?b.pose.y+2.5:1.5,0,3);
   for(let k=0;k<n;k++)beamLine(b.core.wp,cx,cy,a0+k*PI/n,{tele:1.9,fire:3.2,w:.34,rot,rotTele:true,color:0xff5a2a});toast(tr('회전 광선 — 광선 사이 틈을 따라 도세요!'),true);SFX.charge(1.9,0,.08);return false;}
  return _sp.apply(this,arguments);};}
{const _cw86=clearWorld;clearWorld=function(){try{if(T86.ch){for(const c of T86.ch)scene.remove(c);T86.ch.length=0;}}catch(e){}return _cw86.apply(this,arguments);};}
