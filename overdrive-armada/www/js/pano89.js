/* v21.9 — 관제 AI 판옵티콘 강화: '감시당하는' 느낌의 눈 + 전용 패턴
   · 안구 전체가 기체를 따라 회전, 동공이 조준 시 수축·탐색 시 확장, 기계식 눈꺼풀이 공격 직전 깜빡임
   · 시선: 눈에서 기체로 이어지는 가는 시선 광선(조준할수록 진해짐)
   · 스캔 레이저: 눈에서 스캔 선까지 빛의 부채꼴이 펼쳐지고, 눈동자가 스캔 선을 따라 훑음 + 화면 상단 스캔 진행 표시
   · 전용 패턴 ① 망막 스캔: 가로·세로 스캔이 동시에 교차 → 'TARGET LOCK' → 눈에서 나오는 추적 소각 광선이 기체를 쫓아옴(계속 움직여 따돌림)
   · 전용 패턴 ② 구역 봉쇄: 눈이 구역을 하나씩 노려본 뒤 그 구역을 레이저로 타격(시선이 향한 곳을 보고 피함), 2단계는 두 구역씩
   · 체력 1500→1900, 스캔 레이저 1단계부터 2연속(2단계 3연속) */
'use strict';
const PN={gz:new THREE.Vector3(),lock:0,pup:1,blink:0,hud:null};
PANOPTICON.hp=1900;PANOPTICON.sub='★ 전방위 감시망 · 도시 전체를 감시하는 거대 눈 · 망막 스캔 · 구역 봉쇄 · 데이터 폭우';
PL_PN1.length=0;PL_PN1.push('scanSweep','lockdown','dataRain','retinaScan','droneRelease','scanSweep','spokes','lockdown');
PL_PN2.length=0;PL_PN2.push('holoClone','retinaScan','dataRain','lockdown','scanSweep','latticeH','droneRelease','retinaScan','sweep');
WNAME.retinaScan='망막 스캔';WNAME.lockdown='구역 봉쇄';
function pnHud(txt,col){let e=PN.hud;if(!e){e=PN.hud=document.createElement('div');e.style.cssText='position:fixed;left:50%;top:17%;transform:translateX(-50%);z-index:6;pointer-events:none;font:700 13px "Chakra Petch",monospace;letter-spacing:.3em;padding:5px 14px;border-left:2px solid;border-right:2px solid;background:rgba(4,8,16,.45);opacity:0;transition:opacity .2s;white-space:nowrap';document.body.appendChild(e);}
 if(!txt){e.style.opacity=0;return;}e.textContent=txt;e.style.color=col;e.style.borderColor=col;e.style.opacity=1;}
/* 눈 부품 추가 */
function pnSetup(b){const u=b.g.userData;if(u.pn)return;u.pn=true;const lidM=hullMat(0x1c2030,TX_CAP,{m:.8,r:.35});const mk=(flip)=>{const g=new THREE.Group();const m=new THREE.Mesh(new THREE.SphereGeometry(2.86,28,12,0,TAU,0,PI/2),lidM);m.material.side=THREE.DoubleSide;if(flip)m.scale.y=-1;g.add(m);
   const rim=new THREE.Mesh(new THREE.TorusGeometry(2.86,.07,6,40),glowM(0xff3ad0,2.4));rim.rotation.x=PI/2;g.add(rim);g.position.copy(u.eye.position);u.i.add(g);return g;};
 u.lidT=mk(false);u.lidB=mk(true);u.pupil=u.eye.children[2];
 u.gaze=new THREE.Mesh(lineGeo,new THREE.MeshBasicMaterial({color:0xff2a6a,transparent:true,opacity:.1,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));scene.add(u.gaze);
 u.kb=new THREE.Mesh(lineGeo,new THREE.MeshBasicMaterial({color:0xff5aa0,transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));u.kb.visible=false;scene.add(u.kb);u.kbG=glow(0xff80b0,3,1,true);u.kbG.visible=false;scene.add(u.kbG);
 PN.gz.set(P.x,P.y,0);}
function pnDrop(b){const u=b&&b.g.userData;if(!u||!u.pn)return;scene.remove(u.gaze,u.kb,u.kbG);pnHud(null);for(const c of PN.cells||[]){scene.remove(c.m);c.bm&&scene.remove(c.bm);}PN.cells=[];}
/* 스캔 부채꼴 */
{const _sb=neScanBar;neScanBar=function(){const s=_sb.apply(this,arguments);try{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(9),3));s.fan=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:s.col,transparent:true,opacity:.1,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false}));s.fan.frustumCulled=false;scene.add(s.fan);}catch(e){}return s;};}
function pnScanPos(s){const k=clamp((s.t-.9)/s.dur,0,1);const lo=s.vert?-BX-1.5:BYL-1.2,hi=s.vert?BX+1.5:BYH+1.2;return{k,pos:s.vert?lo+(hi-lo)*k:hi-(hi-lo)*k,live:s.t>.9};}
/* 전용 패턴 */
Object.assign(PAT,{
 scanSweep(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.k=0;banner('스캔 레이저','빛줄기의 빈틈으로 빠져나가라','#ff70d0');SFX.charge&&SFX.charge(1,0,.06);PN.blink=.3;}
  const N=ph?3:2,gp=ph?1.45:1.7;if(b.k<N&&b.ct>b.k*gp){const vert=b.k%2===1;neScanBar(vert,vert?clamp(P.y+rnd(-2,2),BYL+1.5,BYH-1.5):clamp(P.x+rnd(-5,5),-8,8),vert?3.6:4.6,2.2/pnDk(),vert?0x30e8ff:0xff3ad0);b.k++;SFX.whoosh&&SFX.whoosh();}
  return b.ct>N*gp+3.2;},
 retinaScan(b,d,ph){b.ct+=d;const u=b.g.userData;if(b.n===0){b.n=1;b.st2=0;b.hc=0;PN.blink=.3;banner('망막 스캔','교차하는 스캔의 빈칸에 서라 — 이어서 추적 광선','#ff70d0');SFX.charge&&SFX.charge(1,0,.06);
   neScanBar(false,clamp(P.x+rnd(-3,3),-7,7),5,2.4/pnDk(),0xff3ad0);neScanBar(true,clamp(P.y+rnd(-1.5,1.5),BYL+2,BYH-2),4,2.4/pnDk(),0x30e8ff);}
  const T0=.9+2.4/pnDk()+.3,dur=ph?3.4:2.6;
  if(b.st2===0&&b.ct>T0){b.st2=1;b.kx=P.x+(P.x>0?-6:6);b.ky=BYH;PN.lock=1;PN.blink=.25;SFX.lockon&&SFX.lockon(.5);banner('TARGET LOCK','추적 소각 광선 — 멈추지 마라','#ff2a4a');}
  if(b.st2===1){const sp=(ph?8.2:7)*Math.min(1.15,pnDk());const dx=P.x-b.kx,dy=P.y-b.ky,L=Math.hypot(dx,dy)||1;const st=Math.min(L,sp*d);b.kx+=dx/L*st;b.ky+=dy/L*st;const w=b.core.wp;_v.set(b.kx,b.ky,0);
   u.kb.visible=u.kbG.visible=true;placeLine(u.kb,w,_v,.16+.05*Math.sin(clock*40));u.kbG.position.copy(_v);u.kbG.scale.setScalar(3+Math.sin(clock*30)*.6);PN.gz.copy(_v);
   for(let q=0;q<2;q++)sparks.spawn(b.kx,b.ky,0,rnd(-5,5),rnd(-2,6),rnd(-2,4),1,.4,.6,.5,.5,1);if(Math.random()<.5)fire.spawn(b.kx,b.ky,0,rnd(-1,1),2,0,1,.4,.5,.8,.5,1);
   b.hc-=d;if(L<1&&b.hc<=0&&P.alive){b.hc=.45;hurt(14);}
   if(b.ct>T0+dur){b.st2=2;u.kb.visible=u.kbG.visible=false;PN.lock=0;}}
  return b.st2===2&&b.ct>T0+dur+.5;},
 lockdown(b,d,ph){b.ct+=d;const u=b.g.userData;const cw=5.25,ym=(BYL+BYH)/2,ch=(BYH-BYL)/2;const N=ph?5:6,gp=(ph?.75:.62)/Math.min(1.2,pnDk());
  if(b.n===0){b.n=1;b.k=0;PN.cells=PN.cells||[];PN.blink=.3;banner('구역 봉쇄','눈이 노려보는 구역을 벗어나라','#ff70d0');}
  if(b.k<N&&b.ct>.4+b.k*gp){b.k++;const pc=clamp(Math.floor((P.x+10.5)/cw),0,3),pr=P.y>ym?1:0;const picks=[[pc,pr]];if(ph){let c2,r2;do{c2=Math.floor(Math.random()*4);r2=Math.random()<.5?1:0;}while(c2===pc&&r2===pr);picks.push([c2,r2]);}
   else if(Math.random()<.3){picks[0]=[clamp(pc+(Math.random()<.5?-1:1),0,3),pr];}
   for(const[c,r]of picks){const x=-10.5+cw*(c+.5),y=BYL+ch*(r+.5);const m=new THREE.Mesh(new THREE.PlaneGeometry(cw,ch),new THREE.MeshBasicMaterial({map:tlSoftRect(),color:0xff2a6a,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));m.position.set(x,y,-.3);scene.add(m);PN.cells.push({m,x,y,t:0,cw,ch,b});}
   SFX.lockon&&SFX.lockon(.2);}
  return b.k>=N&&b.ct>.4+N*gp+1.2;}
});
function pnCells(d){const C=PN.cells;if(!C||!C.length)return;const T=.78;for(let i=C.length-1;i>=0;i--){const c=C[i];c.t+=d;const k=Math.min(1,c.t/T);if(c.t<T){c.m.material.opacity=.1+.3*k*(.8+.2*Math.sin(clock*30));if(i===C.length-1||C.length<3)PN.gz.set(c.x,c.y,0);PN.lock=Math.max(PN.lock,k);}
  else if(!c.fired){c.fired=true;c.m.material.opacity=1;const w=boss&&boss.core?boss.core.wp:null;if(w){const bm=new THREE.Mesh(lineGeo,new THREE.MeshBasicMaterial({color:0xffb0d0,transparent:true,opacity:1,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));_v.set(c.x,c.y,0);placeLine(bm,w,_v,.5);scene.add(bm);c.bm=bm;}
   explode(c.x,c.y,0,1.4,[1,.4,.7],0xff3ad0);shake(.3);SFX.blaster&&SFX.blaster(c.x);if(P.alive&&Math.abs(P.x-c.x)<c.cw/2-.1&&Math.abs(P.y-c.y)<c.ch/2-.1)hurt(20);}
  else{const f=1-(c.t-T)/.3;c.m.material.opacity=Math.max(0,f);if(c.bm)c.bm.material.opacity=Math.max(0,f);if(f<=0){scene.remove(c.m);c.bm&&scene.remove(c.bm);C.splice(i,1);}}}}
/* 매 프레임: 눈 연출 */
{const _ub=updateBoss;updateBoss=function(d){const b=boss;const isP=b&&b.def&&b.def.key==='panopticon';_ub.apply(this,arguments);if(!isP)return;if(boss!==b){pnDrop(b);return;}pnSetup(b);const u=b.g.userData;
  /* 시선 목표: 스캔 중이면 스캔 선, 아니면 기체 */
  let tgt=null,scanK=-1;for(const s of NE_SCAN){const q=pnScanPos(s);const w=b.core.wp;const mn=s.vert?BYL-3:-s.L/2,mx=s.vert?BYH+3:s.L/2;const a=s.fan&&s.fan.geometry.attributes.position;
    if(a){if(s.vert)a.array.set([w.x,w.y,w.z,q.pos,mn,0,q.pos,mx,0]);else a.array.set([w.x,w.y,w.z,mn,q.pos,0,mx,q.pos,0]);a.needsUpdate=true;s.fan.material.opacity=q.live?.13+.04*Math.sin(clock*25):.05;}
    if(!tgt){tgt=s.vert?[q.pos,P.y+Math.sin(clock*7)*3]:[P.x+Math.sin(clock*7)*6,q.pos];scanK=q.live?q.k:0;}}
  if(tgt)PN.gz.set(tgt[0],tgt[1],0);else if(!(b.cur==='retinaScan'&&b.st2===1)&&!(PN.cells&&PN.cells.some(c=>c.t<.78))){PN.gz.x+=(P.x-PN.gz.x)*Math.min(1,d*5);PN.gz.y+=(P.y-PN.gz.y)*Math.min(1,d*5);PN.gz.z=0;}
  pnCells(d);
  const lp=u.i.worldToLocal(PN.gz.clone());const dz=Math.max(4,lp.z);const ry=clamp(Math.atan2(lp.x,dz)*2.3,-.75,.75),rx=clamp(-Math.atan2(lp.y,dz)*2.3,-.6,.6);u.eye.rotation.y+=(ry-u.eye.rotation.y)*Math.min(1,d*9);u.eye.rotation.x+=(rx-u.eye.rotation.x)*Math.min(1,d*9);
  u.iris.position.x=u.iris.position.y=0;u.irisR.position.x=u.irisR.position.y=0;
  /* 동공 */
  const want=PN.lock>.5?.5:scanK>=0?1.35:1;PN.pup+=(want-PN.pup)*Math.min(1,d*6);if(u.pupil)u.pupil.scale.setScalar(.62*PN.pup);u.irisR.rotation.z+=d*(1+PN.lock*5);
  /* 눈꺼풀 */
  PN.blink=Math.max(0,PN.blink-d);const cl=PN.blink>0?Math.sin(PN.blink/.3*PI):0;const open=b.form===2?1.05:.9;u.lidT.rotation.x=-open+cl*(open+.75)+rx*.4;u.lidB.rotation.x=open-cl*(open+.75)+rx*.4;
  if(Math.random()<d*.18)PN.blink=.22;
  /* 시선 광선 */
  placeLine(u.gaze,b.core.wp,PN.gz,.035+PN.lock*.05);u.gaze.material.opacity=.07+PN.lock*.3+(scanK>=0?.05:0);if(!(b.cur==='retinaScan'&&b.st2===1)&&!(PN.cells&&PN.cells.length))PN.lock=Math.max(0,PN.lock-d*2);
  /* 스캔 HUD */
  if(scanK>=0){const n=Math.round(scanK*10);pnHud('SCANNING '+'▮'.repeat(n)+'▯'.repeat(10-n)+' '+Math.round(scanK*100)+'%','#7ff6ff');}else if(PN.lock>.5)pnHud('◉ TARGET LOCK','#ff4a6a');else pnHud(null);
  if(b.cur!=='retinaScan'&&u.kb.visible){u.kb.visible=u.kbG.visible=false;}};}
/* 스캔 종료 시 부채꼴 제거 */
{const _su=neScanUpd;neScanUpd=function(d){const before=NE_SCAN.slice();_su.apply(this,arguments);for(const s of before)if(!NE_SCAN.includes(s)&&s.fan)scene.remove(s.fan);};}
{const _cw=clearWorld;clearWorld=function(){for(const s of NE_SCAN)if(s.fan)scene.remove(s.fan);if(boss)pnDrop(boss);pnHud(null);return _cw.apply(this,arguments);};}
function pnScanClear(){for(const s of NE_SCAN){scene.remove(s.g);if(s.fan)scene.remove(s.fan);try{s.a.material.dispose();s.b.material.dispose();if(s.fan){s.fan.geometry.dispose();s.fan.material.dispose();}}catch(e){}}NE_SCAN.length=0;}
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);{const pb=boss&&boss.def&&boss.def.key==='panopticon'&&!boss.dead&&boss.st!=='dying';if(!pb&&NE_SCAN.length)pnScanClear();}if(PN.hud&&PN.hud.style.opacity!=='0'&&!(boss&&boss.def&&boss.def.key==='panopticon')){pnHud(null);if(PN.last)pnDrop(PN.last);}if(boss&&boss.def&&boss.def.key==='panopticon')PN.last=boss;else if(PN.last){pnDrop(PN.last);PN.last=null;}};}
try{const _c=sfClearAttacks;sfClearAttacks=function(){for(const c of PN.cells||[]){scene.remove(c.m);c.bm&&scene.remove(c.bm);}PN.cells=[];PN.lock=0;if(boss&&boss.g.userData.kb){boss.g.userData.kb.visible=boss.g.userData.kbG.visible=false;}for(const s of NE_SCAN){scene.remove(s.g);s.fan&&scene.remove(s.fan);}NE_SCAN.length=0;return _c.apply(this,arguments);};}catch(e){}
window.__armada.pn=PN;
