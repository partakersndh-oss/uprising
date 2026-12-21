/* v27.1 — 사선 회피 기동 (하이퍼 회랑 · 네온 메갈로폴리스)
   · 하이퍼 회랑: 새 관문 「사선 슬릿」 (45° 기울어진 좁은 틈, 좌·우 두 종류). 좁은 틈이 있는 관문(사선·가로·세로·회전 슬릿)에
     가까이 가서 틈 안에 있으면 기체가 틈 각도에 맞춰 자연스럽게 기울어짐 — 사선은 45°, 세로 틈은 90°(나이프 에지)
   · 네온 메갈로폴리스: 새 협곡 패턴 「사선 협곡」 — 기울어진 초고층 구조물 사이 사선 틈 3개가 연달아 나옴 (각도가 바뀜)
     빌딩 모서리에 바짝 붙어 스쳐 지나가면 45° 기울여 스침
   · 판정(맞는 범위)은 틈 모양 그대로, 기울기는 연출 — 기울기는 빠르게 들어가고 부드럽게 풀림 + 날개 끝 비행운 + 시야 확장 */
'use strict';
const BK={k:0,ang:0,b:0,fx:0,fxd:false,cur:null,obs:[],told:{}};
/* ---------- 하이퍼 회랑: 사선 슬릿 관문 ---------- */
try{PT_KINDS.diagL={n:2,ang:[PI/4,PI/4+PI],r:2.45,w:9};PT_KINDS.diagR={n:2,ang:[-PI/4,PI*.75],r:2.45,w:9};}catch(e){}
{const _so=spawnObstacle;spawnObstacle=function(){const n0=obstacles.length;const r=_so.apply(this,arguments);const o=obstacles[obstacles.length-1];
  if(obstacles.length>n0&&o&&(o.kind==='diagL'||o.kind==='diagR')){o.gx=clamp(o.gx,-4,4);o.gy=clamp(o.gy,.2,2.8);o.hub.position.set(o.gx,o.gy,0);
   if(!BK.told.diag){BK.told.diag=1;toast(cmKo()?'사선 관문 — 틈에 맞춰 기체를 기울여라!':'Slanted gate — bank into the gap!',true);}}return r;};}
/* ---------- 네온 메갈로폴리스: 사선 협곡 ---------- */
function bkSlant(o){const g=new THREE.Group(),piv=new THREE.Group();piv.position.set(o.gx,o.gy,0);piv.rotation.z=o.a;g.add(piv);const mat=pick(NEM.tower).clone(),nm=pick(CT_NEON),dp=5,hw=o.hw;mat.transparent=true;
 for(const s of[-1,1]){const b=new THREE.Mesh(GEO.box,mat);b.scale.set(80,46,dp);b.position.set(0,s*(hw+23),0);piv.add(b);
  for(const zz of[dp/2+.12,-dp/2-.12]){const e=new THREE.Mesh(GEO.box,nm);e.scale.set(80,.32,.3);e.position.set(0,s*hw,zz);piv.add(e);}
  const st=new THREE.Mesh(GEO.box,NEM.neonC);st.scale.set(80,.12,.25);st.position.set(0,s*(hw+3.5),dp/2+.12);piv.add(st);
  for(const x of[-9,-3,3,9]){const bl=glow(0xff3040,1.5,1,true);bl.position.set(x,s*(hw+.6),dp/2+.5);piv.add(bl);(g.userData.bl=g.userData.bl||[]).push(bl);}}
 const chev=glow(0x30e8ff,6,.5,true);chev.scale.set(14,1.2,1);chev.position.set(0,0,dp/2+.4);piv.add(chev);g.userData.chev=chev;
 g.position.z=o.z;scene.add(g);BK.obs.push({g,mat,a:o.a,gx:o.gx,gy:o.gy,hw,dp,hit:false,done:false,minM:9});}
try{CT_PAT.diagonal=function(){let a=(Math.random()<.5?1:-1)*rnd(.68,.86),gx=clamp(P.x,-4,4),gy=clamp(P.y,0,3);
  for(let k=0;k<3;k++){bkSlant({gx,gy,a,hw:2.55,z:-250-k*78});a=-a*rnd(.9,1.1);gx=clamp(gx+rnd(-3,3),-4.5,4.5);gy=clamp(gy+rnd(-1.2,1.2),-.5,3.5);}
  return '사선 협곡 — 기울어진 틈에 맞춰 기체를 눕혀라';};}catch(e){}
{const _cs=ctSkyline;ctSkyline=function(){if(BK.obs.length)return;return _cs.apply(this,arguments);};}
function bkPerp(o,x,y){return -Math.sin(o.a)*(x-o.gx)+Math.cos(o.a)*(y-o.gy);}
function bkObsUpd(d){const f=ctF();for(let i=BK.obs.length-1;i>=0;i--){const o=BK.obs[i];o.g.position.z+=f*d;const z=o.g.position.z,bl=o.g.userData.bl;o.g.visible=z+o.dp/2<cam.position.z-1;{const k=clamp((z+26)/17,0,1);o.mat.opacity=1-.84*k;o.mat.depthWrite=k<.3;}
  if(bl){const on=Math.sin(clock*9)>0;for(const b of bl)b.material.opacity=on?1:.15;}o.g.userData.chev.material.opacity=z<-20?.35+.3*Math.sin(clock*8):.15;
  if(Math.abs(z)<o.dp/2+.6&&P.alive){const m=o.hw-Math.abs(bkPerp(o,P.x,P.y))-.55;if(m<o.minM)o.minM=m;
   if(m<0&&CT.hitT<=0){CT.hitT=.7;o.hit=true;const s0=P.shield;P.inv=0;hurt(20);try{crashFX(P.x,P.y,Math.max(8,s0-P.shield),0x30e8ff);}catch(e){}shake(.9);SFX.boom&&SFX.boom(3,P.x,0);
    const pp=bkPerp(o,P.x,P.y),back=(Math.abs(pp)-(o.hw-1.2))*Math.sign(pp);P.x=clamp(P.x+Math.sin(o.a)*back,-BX,BX);P.y=clamp(P.y-Math.cos(o.a)*back,BYL,BYH);}
   for(let j=wing.length-1;j>=0;j--){const p=wing[j].m.position;if(Math.abs(p.z-z)<o.dp/2&&Math.abs(bkPerp(o,p.x,p.y))>o.hw&&Math.random()<d*6){explode(p.x,p.y,p.z,1,[.4,.9,1.2],0x30e8ff);removeWing(j);}}}
  if(!o.done&&z>o.dp/2+.6){o.done=true;if(!o.hit&&P.alive){run.score+=400;pop(P.x,P.y+2.2,0,(cmKo()?'사선 통과 ':'Slant pass ')+'+400','#30e8ff',true);}}
  if(z>46){scene.remove(o.g);o.mat.dispose();BK.obs.splice(i,1);}}}
function bkClear(){for(const o of BK.obs){scene.remove(o.g);o.mat.dispose();}BK.obs.length=0;}
{const _cw=clearWorld;clearWorld=function(){bkClear();return _cw.apply(this,arguments);};}
/* ---------- 기울기 제어 ---------- */
function bkWrap(a){a=((a%PI)+PI)%PI;if(a>PI/2)a-=PI;return a;}
function bkTarget(){let best=null,bz=1e9;
 if(typeof obstacles!=='undefined')for(const o of obstacles){if(!o.K||o.K.laser||o.K.n!==2||!o.hub)continue;const z=o.g.position.z;if(z<-34||z>5)continue;
  const ax=bkWrap(o.bl[0].a+o.hub.rotation.z);if(Math.abs(ax)<.3||o.r>3.9)continue;if(ptClear(o,P.x,P.y,0)<-.4)continue;if(Math.abs(z)<bz){bz=Math.abs(z);best={ang:ax,id:o};}}
 for(const o of BK.obs){const z=o.g.position.z;if(z<-34||z>7)continue;if(Math.abs(bkPerp(o,P.x,P.y))>o.hw+.4)continue;if(Math.abs(z)<bz){bz=Math.abs(z);best={ang:bkWrap(o.a),id:o};}}
 if(!best&&typeof CT!=='undefined'&&NE.on&&!(typeof KN!=='undefined'&&KN.k>.05))for(const o of CT.obs){if(o.kind!=='pillar')continue;const z=o.g.position.z;if(z<-16||z>o.dp/2+1)continue;
  const right=o.x0>P.x,gap=right?o.x0-P.x:P.x-o.x1;if(gap>.4&&gap<3&&P.y>o.y0&&P.y<o.y1&&Math.abs(P.vx)<9){best={ang:(right?1:-1)*.52,id:o,soft:1};break;}}
 return best;}
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);if(typeof NE!=='undefined'&&NE.on&&play)bkObsUpd(d);else if(BK.obs.length&&!(typeof NE!=='undefined'&&NE.on))bkClear();
  const md=P.model;if(!md)return;const t=(play&&P.alive)?bkTarget():null;
  BK.b+=(clamp(-P.vx*.045,-.8,.8)-BK.b)*Math.min(1,d*8);
  if(t){if(BK.cur!==t.id){BK.cur=t.id;BK.fxd=false;}BK.ang+=(t.ang-BK.ang)*Math.min(1,d*(BK.k<.1?30:(t.soft?4:7)));}
  BK.k+=((t?(t.soft?.85:1):0)-BK.k)*Math.min(1,d*(t?(t.soft?4:8.5):3.5));if(!t&&BK.k<.003){BK.k=0;BK.cur=null;return;}if(typeof TURN!=='undefined'&&TURN&&TURN.t>=TURN.warn&&!t){BK.k*=.9;}
  const e=BK.k*BK.k*(3-2*BK.k);md.rotation.z=BK.b*(1-e)+BK.ang*e;
  if(t&&BK.k>.55){if(!BK.fxd){BK.fxd=true;try{SFX.nearPass&&SFX.nearPass(P.x);}catch(x){}if(typeof fovKick!=='undefined')fovKick=Math.max(fovKick,Math.abs(t.ang)>1.2?4:3);}
   BK.fx-=d;if(BK.fx<=0){BK.fx=.028;const ca=Math.cos(BK.ang),sa=Math.sin(BK.ang);for(const s of[-1,1])sparks.spawn(P.x+ca*1.5*s,P.y+sa*1.5*s,.4,rnd(-.6,.6),rnd(-.6,.6),26,.5,1.6,1.9,.28,.35,1);}}};}
window.__armada&&(window.__armada.bk=BK);
