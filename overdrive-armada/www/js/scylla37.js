/* 오버드라이브 아마다 — v18.2 스킬라(생체 모함) 실제 촉수 공격
   · 몸체의 촉수 뿌리에서 거대한 살아있는 촉수가 실제로 뻗어 나와 플레이어 평면까지 내리꽂힘
   · 예고 없음: 경고선·경고 원 없이 0.1~0.15초 촉수 끝 발광만 보이고 즉시 공격 (빠른 반응 요구)
   · 촉수 관통(tentStrike): 3~5개 촉수가 예측 위치로 연속 내리꽂힘 (피해 26)
   · 촉수 채찍(tentSweep): 화면 한쪽에 꽂힌 뒤 가로로 휩쓸고 지나감 → 위아래로 회피 (피해 30)
   · 협공 포획(tentGrab, 2단계): 양쪽 촉수가 플레이어 위치로 집게처럼 조여듦 (피해 24)
   · 촉수: 마디 16개 · 흡반 · 맥동하는 생체 발광 혈관 · 끝 섬광, 베지어 곡선으로 휘며 움직임 */
'use strict';
const TN_G=new THREE.CylinderGeometry(.85,1.15,1,10,1);TN_G.rotateX(PI/2);
const TN_S=new THREE.SphereGeometry(.32,8,6);
const TN_M=new THREE.MeshStandardMaterial({color:0x6e2050,roughness:.55,metalness:.1,emissive:0x3a0830,emissiveIntensity:.9});
const TN_V=new THREE.MeshBasicMaterial({color:0xff60d0,transparent:true,opacity:.85,blending:THREE.AdditiveBlending,fog:false});
const TENTS=[];const TN_SEG=16;
const _tnA=V3(),_tnB=V3(),_tnC=V3(),_tnD=V3(),_tnE=V3();
function mkTent(){const g=new THREE.Group();const segs=[];for(let i=0;i<TN_SEG;i++){const s=new THREE.Mesh(TN_G,TN_M);const k=1-i/TN_SEG*.8;s.userData.k=k;s.scale.set(k,k,1);g.add(s);
  if(i%2===0){const su=new THREE.Mesh(TN_S,TN_V);su.position.set(0,-.9*k,0);su.scale.setScalar(k);s.add(su);}segs.push(s);}
 const tip=glow(0xff70e0,2.4,1,true);g.add(tip);scene.add(g);return{g,segs,tip};}
function tentBez(t,a,c,b,out){const u=1-t;return out.set(u*u*a.x+2*u*t*c.x+t*t*b.x,u*u*a.y+2*u*t*c.y+t*t*b.y,u*u*a.z+2*u*t*c.z+t*t*b.z);}
function spawnTent(b,rootIdx,opt){const u=b.g.userData;if(!u.tents)return null;const tr=u.tents[rootIdx%u.tents.length];const T=mkTent();
 const o=Object.assign({b,tr,T,t:0,flash:.12,ext:.16,hold:.35,ret:.3,tx:P.x,ty:P.y,dmg:26,r:1.4,hit:false,sweep:null,curl:rnd(-1,1)},opt);TENTS.push(o);
 tr.tip.material.opacity=1;if(AU.ctx){vo('sawtooth',90,40,.25,.05,{lp:500,rev:.3});nz(.2,.05,1200,300,'bandpass',{q:2});}return o;}
function updTents(d){for(let i=TENTS.length-1;i>=0;i--){const o=TENTS[i];o.t+=d;const b=o.b,alive=b&&b===boss&&b.g.parent;
  const t1=o.flash,t2=t1+o.ext,t3=t2+o.hold+(o.sweep?o.sweep.dur:0),t4=t3+o.ret;
  if(!alive||o.t>t4){scene.remove(o.T.g);TENTS.splice(i,1);continue;}
  o.tr.root.getWorldPosition(_tnA);
  let e=0;if(o.t<t1)e=0;else if(o.t<t2){const k=(o.t-t1)/o.ext;e=1-Math.pow(1-k,3);}else if(o.t<t3)e=1;else e=1-(o.t-t3)/o.ret;
  let tx=o.tx,ty=o.ty;if(o.sweep&&o.t>=t2&&o.t<t3){const k=Math.min(1,(o.t-t2-o.hold*.3)/o.sweep.dur);if(k>0){tx=o.sweep.x0+(o.sweep.x1-o.sweep.x0)*k;ty=o.sweep.y0+(o.sweep.y1-o.sweep.y0)*k;}}
  if(o.grab&&o.t>=t2&&o.t<t3){const k=Math.min(1,(o.t-t2)/(o.hold+.1));tx=o.gx0+(o.tx-o.gx0)*k;}
  _tnB.set(tx,ty,.2);_tnD.copy(_tnA).lerp(_tnB,Math.max(.001,e));
  _tnC.copy(_tnA).add(_tnD).multiplyScalar(.5);_tnC.x+=o.curl*6*e+Math.sin(clock*7+i)*1.2;_tnC.y+=6*e;
  for(let s=0;s<TN_SEG;s++){const seg=o.T.segs[s];const t0=s/TN_SEG,tt=(s+1)/TN_SEG;tentBez(t0,_tnA,_tnC,_tnD,_tnE);tentBez(tt,_tnA,_tnC,_tnD,_tnB);const len=_tnE.distanceTo(_tnB);
   seg.position.copy(_tnE).add(_tnB).multiplyScalar(.5);seg.lookAt(_tnB);const k=seg.userData.k*(1+.08*Math.sin(clock*9-s*.7));seg.scale.set(k,k,len*1.25);seg.visible=e>.02;}
  o.T.tip.position.copy(_tnD);o.T.tip.material.opacity=.6+.4*Math.sin(clock*30);o.T.tip.visible=e>.02;
  TN_V.opacity=.6+.3*Math.sin(clock*6);
  /* 판정 */
  if(state==='play'&&P.alive&&!o.hit&&e>.9){if(!o.sweep&&!o.grab&&!o.struck){o.struck=1;explode(tx,ty,0,1.2,[1,.4,.8],0xff60d0);shake(.4);for(let k=0;k<14;k++){rndDir(_tnE);sparks.spawn(tx,ty,0,_tnE.x*12,_tnE.y*12,_tnE.z*6,1.4,.4,1.2,.35,.5,1.5);}
     if(Math.hypot(P.x-tx,P.y-ty)<o.r){o.hit=true;hurt(o.dmg);pop(P.x,P.y+1.8,0,'촉수 관통!','#ff70d0');}}
   else if(o.sweep||o.grab){for(let s=TN_SEG-5;s<TN_SEG;s++){const p=o.T.segs[s].position;if(Math.abs(p.z)<2.2&&Math.hypot(P.x-p.x,P.y-p.y)<o.r){o.hit=true;hurt(o.dmg);shake(.6);pop(P.x,P.y+1.8,0,o.grab?'촉수 포획!':'촉수 채찍!','#ff70d0');break;}}}}}}
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);updTents(Math.min(.1,d/Math.max(.05,timeScale)));};}
{const _cw=clearWorld;clearWorld=function(){_cw();TENTS.forEach(o=>scene.remove(o.T.g));TENTS.length=0;};}
Object.assign(PAT,{
 tentStrike(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.ct=0;b.k=0;b.cnt=ph?5:4;}
  if(b.k<b.cnt&&b.ct>b.k*(ph?.28:.36)){const lead=[.9,0,1.5,.4,1.1][b.k%5];const L=leadPoint(V3(0,0,-30),26,lead);spawnTent(b,b.k*2+1,{tx:clamp(L.x+rnd(-.6,.6),-BX,BX),ty:clamp(L.y+rnd(-.4,.4),BYL,BYH),flash:.12,ext:.15,hold:.3,ret:.35,dmg:26,r:1.45});b.k++;}
  return b.k>=b.cnt&&b.ct>b.cnt*.36+.9;},
 tentSweep(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.ct=0;const n=ph?2:1;for(let k=0;k<n;k++){const side=k===0?(Math.random()<.5?-1:1):-1*(b.sws||1);b.sws=side;const y=k===0?clamp(P.y+rnd(-.3,.3),BYL,BYH):clamp(P.y+(Math.random()<.5?2.6:-2.6),BYL,BYH);
    sched(k*.45,()=>{if(boss!==b)return;spawnTent(b,k?2:3,{tx:side*(BX+1),ty:y,flash:.12,ext:.18,hold:.12,ret:.4,dmg:30,r:1.3,sweep:{x0:side*(BX+1),x1:-side*(BX+1),y0:y,y1:y+rnd(-.6,.6),dur:.55/Math.min(1.3,diff())}});});}}
  return b.ct>(ph?2.4:1.9);},
 tentGrab(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.ct=0;const tx=P.x,ty=P.y;for(const s of[-1,1])spawnTent(b,s<0?2:3,{tx,ty,gx0:clamp(tx+s*7,-BX-1,BX+1),grab:true,flash:.14,ext:.16,hold:.45,ret:.4,dmg:24,r:1.25});}
  return b.ct>1.6;},
});
Object.assign(WNAME,{tentStrike:'촉수 관통',tentSweep:'촉수 채찍',tentGrab:'협공 포획'});
const SCY1=['tentStrike','acidArc','tentSweep','sporeBloom','tentStrike','larvaSwarm','tentSweep','pulseRing'],SCY2=['tentStrike','tentGrab','tentSweep','acidArc','tentStrike','sporeBloom','tentGrab','tentSweep','pulseRing'];
{const _sb=spawnBoss;spawnBoss=function(f){const r=_sb(f);if(boss&&boss.def.key==='scylla')PATLIST.scylla=SCY1.slice();return r;};}
{const _ub=updateBoss;updateBoss=function(d){_ub(d);const b=boss;if(b&&b.def.key==='scylla'&&b.form>=2&&PATLIST.scylla.indexOf('tentGrab')<0)PATLIST.scylla=SCY2.slice();};}
window.__armada.TENTS=TENTS;
