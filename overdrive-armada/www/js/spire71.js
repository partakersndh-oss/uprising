/* v20.8 — 결정 미궁·외계 행성 제노스: 솟아오르는 구조물
   · 앞쪽 바닥(또는 천장)에서 결정 첨탑 / 생체 기둥이 예고 빛과 함께 솟아오른다 → 사이로 빠져나가야 함
   · 패턴: 줄(틈 1~2곳) · 슬랄롬(좌우 엇갈림) · 위아래(바닥+천장) · 숲(무작위 다수)
   · 부딪히면 피해 + 유리 균열 + 튕김, 아슬아슬하게 스치면 보너스 */
'use strict';
const PF={list:[],t:6,seen:{},mats:null,crossK:0};
function pfMats(){if(PF.mats)return PF.mats;return PF.mats={
 cr:iriMat?iriMat(0xbfefff,{em:0x40d0ff,ei:1.5,ii:1.6,m:.35,r:.12}):glowM(0x80e0ff,1.5),cr2:iriMat?iriMat(0xd8b8ff,{em:0xb070ff,ei:1.6,ii:1.4,m:.4,r:.15}):glowM(0xb070ff,1.5),
 crCore:glowM(0xeaffff,3),bone:new THREE.MeshStandardMaterial({color:0x3a2a40,emissive:0x1a0a20,emissiveIntensity:.8,roughness:.6,metalness:.1}),
 vein:glowM(0x40ffc0,2.6),pulp:glowM(0xff50c0,2.4),warn:new THREE.MeshBasicMaterial({color:0xff4060,transparent:true,opacity:.0,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide})};}
const PF_FLOOR=-7.5,PF_CEIL=11;
function pfBuild(kind,h,r,down){const M=pfMats(),g=new THREE.Group(),inner=new THREE.Group();g.add(inner);
 if(kind==='crystal'){const n=2+Math.floor(Math.random()*3);for(let k=0;k<n;k++){const s=k===0?1:rnd(.45,.7),hh=h*(k===0?1:rnd(.45,.75));const c=new THREE.Mesh(GEO.oct,k%2?M.cr2:M.cr);c.scale.set(r*s,hh/2,r*s);c.position.set(k?rnd(-r,r)*.8:0,hh/2,k?rnd(-r,r)*.8:0);c.rotation.set(k?rnd(-.25,.25):0,rnd(0,PI),k?rnd(-.25,.25):0);inner.add(c);}
  const core=new THREE.Mesh(GEO.oct,M.crCore);core.scale.set(r*.25,h*.42,r*.25);core.position.y=h*.45;inner.add(core);const tip=glow(0x9ff4ff,2.4,.9,true);tip.position.y=h;inner.add(tip);g.userData.tip=tip;}
 else{inner.add(Cy(r*.55,r,h,M.bone,0,h/2,0,0,0,0,9));for(let k=0;k<4;k++){const y=h*(.2+k*.2);inner.add(mesh(GEO.torT,k%2?M.vein:M.bone,0,y,0,PI/2,0,0,[r*(.95-k*.1),r*(.95-k*.1),1.4]));}
  for(let k=0;k<5;k++){const a=k/5*TAU;const sp=mesh(GEO.cone,M.bone,Math.cos(a)*r*.7,h*rnd(.3,.85),Math.sin(a)*r*.7,0,0,Math.cos(a)*1.1,[.25,1.4,.25]);sp.rotation.x=Math.sin(a)*1.1;inner.add(sp);}
  const bulb=mesh(GEO.sph,M.pulp,0,h,0,0,0,0,[r*.7,r*.9,r*.7]);inner.add(bulb);const tip=glow(0xff60d0,2.6,.9,true);tip.position.y=h;inner.add(tip);g.userData.tip=tip;}
 if(down){inner.rotation.z=PI;}
 /* 바닥 예고 원 */const wr=new THREE.Mesh(new THREE.RingGeometry(r*.9,r*1.25,28),M.warn.clone());wr.rotation.x=-PI/2;g.add(wr);g.userData.wr=wr;g.userData.inner=inner;return g;}
function pfSpawn(x,z,h,r,down,kind){const g=pfBuild(kind,h,r,down);const base=down?PF_CEIL:PF_FLOOR;g.position.set(x,base,z);g.userData.inner.scale.y=.02;g.userData.wr.position.y=down?-.1:.1;scene.add(g);
 PF.list.push({g,x,r,h,down,kind,base,lim:down?base-h:base+h,grow:0,crossed:false});}
function pfWave(kind){const kd=sector===SECTORS.prism?'crystal':'bio';const pat=kind||pick(['row','row','slalom','updown','forest']);const z0=-175;const lv=Math.min(1.25,diff());
 const hFloor=()=>rnd(9,13.5),hCeil=()=>rnd(9,13);
 if(pat==='row'){const gaps=[rnd(-8,8)];if(Math.random()<.5)gaps.push(clamp(gaps[0]+(Math.random()<.5?-1:1)*rnd(6,9),-10,10));for(let x=-13;x<=13;x+=3.2){if(gaps.some(g=>Math.abs(x-g)<2.8))continue;pfSpawn(x+rnd(-.4,.4),z0+rnd(-3,3),hFloor(),rnd(1.3,1.8),false,kd);}}
 else if(pat==='slalom'){let s=Math.random()<.5?-1:1;for(let k=0;k<4;k++){const zz=z0-k*26;for(const x of[s*4,s*8,s*12])pfSpawn(x+rnd(-.6,.6),zz,hFloor(),rnd(1.4,1.9),false,kd);if(Math.random()<.5)pfSpawn(-s*rnd(1,3),zz,rnd(3,5),1.1,false,kd);s=-s;}}
 else if(pat==='updown'){for(let k=0;k<3;k++){const zz=z0-k*30;const low=Math.random()<.5;for(let x=-12;x<=12;x+=4)pfSpawn(x+rnd(-.5,.5),zz,low?rnd(7,9):rnd(5.5,7.5),rnd(1.4,1.8),!low,kd);}}
 else{const n=Math.round(10*lv);for(let k=0;k<n;k++){const x=rnd(-12,12);if(Math.abs(x-P.x)<2&&k<2)continue;pfSpawn(x,z0-rnd(0,60),Math.random()<.75?hFloor():hCeil(),rnd(1.2,1.8),Math.random()<.25,kd);}}
 if(!PF.seen[kd]){PF.seen[kd]=1;toast(kd==='crystal'?'결정 첨탑이 솟아오른다 — 사이로 빠져나가라!':'생체 기둥이 땅을 뚫고 솟는다 — 사이로 빠져나가라!',true);}
 SFX.farRumble?SFX.farRumble():SFX.thunder&&SFX.thunder(0);}
function pfHit(o,x,y,m){if(Math.abs(x-o.x)>o.r+m)return false;return o.down?y>o.lim-m:y<o.lim+m;}
function pfUpdate(d){if(!PF.list.length)return;const spd=42*(sector&&sector.spd||1)*(typeof boostMul==='number'?boostMul:1);
 for(let i=PF.list.length-1;i>=0;i--){const o=PF.list[i],g=o.g;const z0=g.position.z;g.position.z+=spd*d;const z=g.position.z;
  /* 다가오면서 솟아오름 */const k=clamp((z+165)/70,0,1);o.grow+=(k-o.grow)*Math.min(1,d*6);const e=o.grow<1?1-(1-o.grow)**3:1;g.userData.inner.scale.y=Math.max(.02,e);
  const wr=g.userData.wr;wr.material.opacity=o.grow<.98?.5+.5*Math.sin(clock*18):Math.max(0,wr.material.opacity-d*2);if(o.grow>.05&&o.grow<.95&&Math.random()<.5)(o.kind==='crystal'?sparks:smoke).spawn(o.x+rnd(-o.r,o.r),o.base,z,rnd(-3,3),o.down?-rnd(2,6):rnd(2,6),rnd(-1,1),o.kind==='crystal'?.6:.6,o.kind==='crystal'?1:.4,o.kind==='crystal'?1:.6,.5,.8,1);
  o.lim=o.down?o.base-o.h*e:o.base+o.h*e;if(g.userData.tip)g.userData.tip.material.opacity=.5+.4*Math.sin(clock*5+o.x);
  if(z0<0&&z>=0&&!o.crossed&&state==='play'){o.crossed=true;if(P.alive&&pfHit(o,P.x,P.y,.35)){const s0=P.shield;P.inv=0;hurt(18);crashFX&&crashFX(P.x,P.y,Math.max(8,s0-P.shield),o.kind==='crystal'?0x9fe8ff:0xff70c0);P.x+=P.x>o.x?2.2:-2.2;explode(P.x,P.y,0,1.2,o.kind==='crystal'?[.6,.9,1]:[1,.4,.8],0xffffff);shake(.5);}
   else if(P.alive&&pfHit(o,P.x,P.y,1.4)){PF.crossK+=1;addScore(250);if(PF.crossK%3===1)pop(P.x,P.y+1.2,0,'아슬아슬! +250','#ffd760');}
   for(let j=wing.length-1;j>=0;j--){const m=wing[j].m.position;if(pfHit(o,m.x,m.y,.1))removeWing(j);}}
  if(z>30){scene.remove(g);PF.list.splice(i,1);}}}
function pfClear(){for(const o of PF.list)scene.remove(o.g);PF.list.length=0;}
const PF_ON=()=>sector===SECTORS.prism||sector===SECTORS.xenos;
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);pfUpdate(d);if(!play||!PF_ON()||boss||mid||bossDelay>0)return;PF.t-=d;if(PF.t<=0){PF.t=rnd(8,11)/Math.min(1.25,diff());pfWave();}};}
{const _ss=startStage;startStage=function(){pfClear();PF.t=rnd(5,7);return _ss.apply(this,arguments);};}
{const _cw=clearWorld;clearWorld=function(){pfClear();return _cw.apply(this,arguments);};}
{const _se=startEvent;startEvent=function(k){if(k==='spires'){if(!boss&&!mid)pfWave();return;}return _se.apply(this,arguments);};}
window.__armada.pf={PF,pfWave};
