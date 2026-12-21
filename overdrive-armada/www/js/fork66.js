/* v20.5 — 스테이지 중간 급선회 강화 + 좌우 갈림길
   [연속 급선회] 좌 → 우 → 좌 를 짧은 예고(0.8초)로 연달아 꺾는다 (일반 선회보다 빠르고 격렬)
   [갈림길] 거대한 분리벽이 통로를 둘로 가른다 — 고른 쪽에 따라 전혀 다른 구간
     · 왼쪽 「자원 협곡」: 청록 오로라 · 결정 운석 지대, 보급품(화력·실드·호위기·폭탄)이 쏟아짐
     · 오른쪽 「포대 회랑」: 붉은 경광등 · 적 편대 밀집, 빠져나오면 크레딧 ×2 보너스
     · 분리벽에 닿으면 피해 + 튕겨남, 벽을 지나면 고른 쪽으로 급선회하며 합류 */
'use strict';
const FK={on:false,g:null,lights:[],side:0,acc:0,hitT:0,spawnT:0,stage:0,zz:null,mats:null};
const FK_LEN=170,FK_W=1.6;
function fkMats(){if(FK.mats)return FK.mats;const mk=(txt,col)=>{const c=document.createElement('canvas');c.width=512;c.height=128;const g=c.getContext('2d');g.fillStyle='rgba(6,10,18,.82)';g.fillRect(0,0,512,128);g.strokeStyle=col;g.lineWidth=6;g.strokeRect(6,6,500,116);
  g.fillStyle=col;g.font='700 52px "Chakra Petch",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(typeof tr==='function'&&I18N.lang!=='ko'?tr(txt):txt,256,66);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;
  return new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,fog:false,toneMapped:false,side:THREE.DoubleSide});};
 return FK.mats={wall:hullMat(0x2a2f3a,TX_CAP,{m:.8,r:.45}),L:glowM(0x40f0ff,3.2),R:glowM(0xff3040,3.2),signL:mk('◀ 자원 협곡','#5ff4ff'),signR:mk('포대 회랑 ▶','#ff5a60'),
  curL:new THREE.MeshBasicMaterial({color:0x30e0ff,transparent:true,opacity:.17,blending:THREE.AdditiveBlending,depthWrite:false,fog:false,side:THREE.DoubleSide}),
  curR:new THREE.MeshBasicMaterial({color:0xff2840,transparent:true,opacity:.17,blending:THREE.AdditiveBlending,depthWrite:false,fog:false,side:THREE.DoubleSide})};}
function fkBuild(){const Mt=fkMats(),g=new THREE.Group();g.position.z=-200;
 /* 분리벽 본체(앞 끝이 z=0, 뒤로 FK_LEN) + 뱃머리 모양 칼날 */
 g.add(B(FK_W*2,26,FK_LEN,Mt.wall,0,2,-FK_LEN/2,0,0,0,4));const bow=mesh(new THREE.ConeGeometry(FK_W*1.4,5,4),Mt.wall,0,2,2.4,PI/2,PI/4,0,[1,1,1]);bow.scale.set(1,1,5.2);g.add(bow);
 for(const s of[-1,1]){const m=s<0?Mt.L:Mt.R;for(const y of[-3,1.5,6])g.add(B(.12,.18,FK_LEN,m,s*(FK_W+.07),y,-FK_LEN/2));
  for(let z=-8;z>-FK_LEN;z-=16){g.add(B(.3,26,1.2,Mt.wall,s*(FK_W+.15),2,z));const l=glow(s<0?0x40f0ff:0xff3040,2.2,.9,true);l.position.set(s*(FK_W+.4),8,z);g.add(l);FK.lights.push(l);}
  const cur=new THREE.Mesh(new THREE.PlaneGeometry(FK_LEN,22),s<0?Mt.curL:Mt.curR);cur.rotation.y=PI/2;cur.position.set(s*(FK_W+.3),2,-FK_LEN/2);g.add(cur);
  const sg=new THREE.Mesh(new THREE.PlaneGeometry(9,2.25),s<0?Mt.signL:Mt.signR);sg.position.set(s*5,9.6,1);g.add(sg);g.add(B(.25,3,.25,Mt.wall,s*5,11.6,1));}
 g.add(B(12,.4,.4,Mt.wall,0,10.8,1));const bc=glow(0xffffff,4,1,true);bc.position.set(0,10.6,1.4);g.add(bc);FK.lights.push(bc);
 /* 양쪽 색 조명 — 기체에 비치는 색이 달라진다 */
 const pl=new THREE.PointLight(0x40e8ff,0,26,1.6),pr=new THREE.PointLight(0xff3848,0,26,1.6);scene.add(pl,pr);FK.pl=pl;FK.pr=pr;
 scene.add(g);return g;}
function fkStart(){if(FK.on)return;FK.on=true;FK.g=fkBuild();FK.side=0;FK.acc=0;FK.hitT=0;FK.spawnT=0;FK.stage=0;FK.lastLane=0;
 banner('갈림길','◀ 자원 협곡 (보급품)   ·   포대 회랑 (크레딧 ×2) ▶','#9fe8ff');SFX.alarm&&SFX.alarm();toast('통로가 둘로 갈라진다 — 한쪽을 골라라!',true);}
function fkEnd(){const side=FK.acc<0?-1:1;if(FK.g){scene.remove(FK.g);FK.g=null;}FK.lights.length=0;if(FK.pl){scene.remove(FK.pl,FK.pr);FK.pl=FK.pr=null;}FK.on=false;
 if(run){if(side>0){const c=Math.round(30*(1+(loop||0)*.5)*(1+.15*((stage||1)-1)));run.coins+=c;pop(P.x,P.y+1.5,0,`포대 회랑 돌파 · 크레딧 +${c}`,'#ffd760',true);}else pop(P.x,P.y+1.5,0,'자원 협곡 통과','#5ff4ff',true);
  setTimeout(()=>{if(state==='play'&&!TURN&&!boss&&!mid)startTurn(side<0?'left':'right');},250);}}
function fkUpdate(d){const g=FK.g;if(!g)return;const spd=42*(sector&&sector.spd||1)*(typeof boostMul==='number'?boostMul:1);g.position.z+=spd*d;const zf=g.position.z,zb=zf-FK_LEN;
 const span=zf>-2&&zb<2;if(span){FK.acc+=Math.sign(P.x||.01)*d;}
 for(const l of FK.lights)l.material.opacity=.45+.55*Math.max(0,Math.sin(clock*6+l.position.z*.2));
 const near=zf>-60&&zb<20;const k=near?1:0;const side=P.x<0?-1:1;FK.pl.position.set(-6,4,2);FK.pr.position.set(6,4,2);FK.pl.intensity+=((side<0?1.9:.4)*k-FK.pl.intensity)*Math.min(1,d*3);FK.pr.intensity+=((side>0?1.9:.4)*k-FK.pr.intensity)*Math.min(1,d*3);
 /* 벽 충돌 */FK.hitT-=d;if(span&&P.alive&&Math.abs(P.x)<FK_W+.9&&FK.hitT<=0){FK.hitT=.6;const s0=P.shield;P.inv=0;hurt(16);crashFX&&crashFX(P.x,P.y,Math.max(8,s0-P.shield),0x9fb0c8);P.x=(P.x<0?-1:1)*(FK_W+2.6);explode(P.x,P.y,0,1,[1,.8,.6],0xffffff);shake(.6);}
 for(let j=wing.length-1;j>=0;j--){const m=wing[j].m.position;if(span&&Math.abs(m.x)<FK_W*.8&&Math.abs(m.z)<3){removeWing(j);}}
 /* 구간 내용 */
 if(zf>-150&&zb<-30){FK.spawnT-=d;if(FK.spawnT<=0){FK.spawnT=.55;FK.stage++;const n=FK.stage;
   /* 왼쪽: 결정 운석 + 보급품 */
   if(n%2===0)addEnemy(Math.random()<.2?'rockgun':'rock',rnd(-11,-3.5),rnd(-3,5.5),-200,{amp:rnd(-.6,.6),scale:rnd(1,1.4)});
   if(n%3===0)dropPickup(rnd(-10,-4),rnd(-2,5),-70,pick(['C','C','P','S','F','B','C']));
   for(let q=0;q<4;q++)sparks.spawn(rnd(-12,-2),rnd(-4,8),rnd(-40,-5),0,rnd(-1,1),rnd(10,20),.25,.9,1,.6,1.2,1);
   /* 오른쪽: 적 편대 */
   if(n%3===1){const t=pick(['rammer','fighter','missileer','fighter','interceptor']);const c=t==='missileer'?1:3;for(let q=0;q<c;q++)addEnemy(t,rnd(3.5,11),rnd(-2,5),-215-q*6,{hold:rnd(-62,-46)});}
   for(let q=0;q<3;q++)fire.spawn(rnd(2.5,12),rnd(-4,8),rnd(-40,-5),0,0,rnd(10,20),1,.25,.2,.4,1,0);}}
 /* 오른쪽 적은 벽을 넘지 않게 */for(const e of enemies){if(!e.alive)continue;if(span&&e.pos.z<-4&&e.pos.z>zb&&Math.abs(e.pos.x)<FK_W+1.2)e.pos.x=(e.pos.x<0?-1:1)*(FK_W+1.2);}
 if(zb>24)fkEnd();}
/* ---------- 연속 급선회 ---------- */
function zzStart(){const L=typeof heading!=='undefined'&&heading>.3?'left':typeof heading!=='undefined'&&heading<-.3?'right':pick(['left','right']);const R=L==='left'?'right':'left';
 FK.zz={q:[L,R,L,R].slice(0,3+(stage+(loop||0)*4>=3?1:0)),wait:.6};banner('연속 급선회','좌우로 급격하게 방향 전환 — 꽉 잡아라','#ffd760');}
function zzUpdate(d){const z=FK.zz;if(!z)return;if(boss||mid){FK.zz=null;return;}if(TURN)return;z.wait-=d;if(z.wait>0)return;if(!z.q.length){FK.zz=null;return;}
 startTurn(z.q[0],{chain:1});if(TURN){z.q.shift();TURN.warn=.8;TURN.dur=1.75;z.wait=.05;}}
/* ---------- 이벤트 연결 ---------- */
{const _se=startEvent;startEvent=function(kind){if(kind==='fork'||kind==='zigzag'){if(boss||mid||FK.on||(kind==='fork'&&run.event)){run.plan.splice(run.pi,0,{t:run.st+4,ev:kind});return;}
  if(kind==='fork')fkStart();else zzStart();return;}return _se.apply(this,arguments);};}
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);if(state!=='play'){return;}if(FK.on)fkUpdate(d);if(FK.zz)zzUpdate(d);};}
{const _ss=startStage;startStage=function(){if(FK.g){scene.remove(FK.g);FK.g=null;}if(FK.pl){scene.remove(FK.pl,FK.pr);FK.pl=FK.pr=null;}FK.lights.length=0;FK.on=false;FK.zz=null;return _ss.apply(this,arguments);};}
{const _mp=makePlan;makePlan=function(sc){const p=_mp(sc);if(sc===SECTORS.hyper||sc===SECTORS.behemoth)return p;const bt=(p.find(e=>e.ev==='boss')||{t:99}).t;
  if(bt-16>40)p.push({t:Math.min(45,bt-16),ev:'fork'});p.push({t:19,ev:'zigzag'});p.sort((a,b)=>a.t-b.t);return p;};}
window.__armada.fork={FK,fkStart,zzStart};
