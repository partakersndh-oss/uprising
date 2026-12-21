/* v21.4 — 네메시스급 항공모함: '무엇에 맞았는지' 보이는 공격 연출
   외곽선 경고 대신, 공격을 하는 주체(함재기·폭격기·포대·강하 포드)가 실제로 날아와 공격하는 모습을 보여 준다.
   · 기총 소사: 함재기가 격납고에서 사출 → 선회해 줄을 맞춤(전조등이 그 줄을 비춤) → 화면을 가로지르며 기수 기총 연사
   · 융단 폭격: 폭격기가 갑판에서 이륙 → 머리 위로 날아와 폭탄창 개방 → 폭탄이 실제로 떨어져 목표 지역에서 폭발
       목표 지역은 외곽선이 아니라 폭격기 탐조등이 비추는 부드러운 빛으로 표시
   · 섬멸 포격(필살기): 폭격 비행단 편대가 화면 위를 덮고 폭탄 비 — 안전 구역만 탐조등이 비추지 않는 '빈 하늘'
   · 일제 사격: 조준선 대신 포탑 충전광 → 포구 화염·반동
   · 군단 강하(시그니처): 붉은 원 대신 화염을 끌며 떨어지는 강하 포드 */
'use strict';
const NM={mv:[],tex:null};
const nmOn=()=>boss&&boss.def&&boss.def.key==='nemesis';
function nmTex(){if(NM.tex)return NM.tex;const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');const gr=g.createRadialGradient(64,64,0,64,64,64);
 gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.45,'rgba(255,255,255,.55)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);return NM.tex=new THREE.CanvasTexture(c);}
/* 부드러운 탐조등 빛(외곽선 없음) */
function nmLight(x,y,w,h,col,life){const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:nmTex(),color:col,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));
 m.position.set(x,y,-.3);m.scale.set(w*1.35,h*1.35,1);scene.add(m);NM.mv.push({o:m,t:0,dur:life,fn:(o,t,u)=>{o.material.opacity=Math.min(1,t*3)*(u<.85?1:(1-u)/.15)*(.32+.1*Math.sin(clock*9));}});return m;}
/* 움직이는 물체 관리 */
function nmMove(o,dur,fn,end){scene.add(o);NM.mv.push({o,t:0,dur,fn,end});}
function nmFace(o,vx,vy,vz,bank=0){const h=Math.hypot(vx,vz)||1e-4;o.rotation.set(0,0,0);o.rotation.order='YXZ';o.rotation.y=Math.atan2(vx,vz);o.rotation.x=-Math.atan2(vy,h);o.rotation.z=bank;}
const nmBez=(a,b,c,t)=>{const u=1-t;return u*u*a+2*u*t*b+t*t*c;};
function nmCraft(kind){let g;try{g=ENEMY[kind].build();}catch(e){g=new THREE.Group();g.add(mesh(GEO.box,M.dark||new THREE.MeshStandardMaterial({color:0x334}),0,0,0,0,0,0,[2,.4,1.4]));}
 const s=kind==='hbomber'?1.25:1.15;g.scale.multiplyScalar(s);const e=glow(0xffa060,2.2,1,true);e.position.set(0,0,-1.6);g.add(e);g.userData.eng=e;return g;}
function nmBomb(){const g=new THREE.Group();const m=new THREE.MeshStandardMaterial({color:0x2a2e36,metalness:.7,roughness:.35});g.add(mesh(GEO.cyl||new THREE.CylinderGeometry(1,1,1,8),m,0,0,0,PI/2,0,0,[.17,.9,.17]));
 g.add(mesh(GEO.cone,m,0,0,.55,PI/2,0,0,[.17,.3,.17]));for(let k=0;k<4;k++){const f=mesh(GEO.box,m,0,0,-.45,0,0,k*PI/2,[.02,.28,.22]);g.add(f);}
 const l=glow(0xff3020,.9,1,true);l.position.set(0,0,-.5);g.add(l);g.userData.l=l;return g;}
function nmBoom(x,y,big){explode(x,y,-.2,big?1.6:1.2,[1,.45,.2],0xff6a30);ring(x,y,-.2,big?3.2:2.2,0xffa050,.45);if(Math.random()<.5)SFX.boom&&SFX.boom(big?3:2,x,0);}
/* 폭탄 하나: 폭격기 위치 → 목표(x,y,0), T초 뒤 착탄 */
function nmDrop(from,tx,ty,T,onHit){const b=nmBomb();const sx=from.x,sy=from.y,sz=from.z;nmMove(b,T,(o,t,u)=>{const x=sx+(tx-sx)*u,y=sy+(ty-sy)*u+Math.sin(u*PI)*.8*(1-u),z=sz*(1-u)*(1-u);o.position.set(x,y,z);
   const vx=tx-sx,vy=(ty-sy)-2.5*u,vz=-2*sz*(1-u);nmFace(o,vx,vy,vz+.001,t*4);o.userData.l.material.opacity=Math.sin(clock*30)>0?1:.25;if(Math.random()<.4)smoke&&smoke.spawn&&smoke.spawn(x,y,z,0,0,0,.4,.4,.45,.5,.5,1);},
  ()=>{onHit&&onHit(tx,ty);});}
/* 폭격기 비행: 항모 → 목표 상공 통과 */
function nmBomberRun(tx,ty,dir,T,dropFn){const g=nmCraft('hbomber');const c=boss&&boss.core?boss.core.wp.clone():V3(0,4,-80);const A=V3(c.x,c.y+2,c.z+4),B=V3(tx-dir*10,ty+9,-38),C=V3(tx+dir*16,ty+7,-6);let dropped=false;SFX.whoosh&&SFX.whoosh();flare(c.x,c.y,c.z,8,0xffc090);
 nmMove(g,T,(o,t,u)=>{const x=nmBez(A.x,B.x,C.x,u),y=nmBez(A.y,B.y,C.y,u),z=nmBez(A.z,B.z,C.z,u);const u2=Math.min(1,u+.02);const nx=nmBez(A.x,B.x,C.x,u2),ny=nmBez(A.y,B.y,C.y,u2),nz=nmBez(A.z,B.z,C.z,u2);
   o.position.set(x,y,z);nmFace(o,nx-x,ny-y,nz-z,-dir*.35*Math.sin(u*PI));o.userData.eng.material.opacity=.7+.3*Math.sin(clock*40);if(!dropped&&u>.5){dropped=true;dropFn(o.position.clone());}});}
/* ---------- 융단 폭격 (zones) ---------- */
function nmZones(b,d,ph){if(b.n===0){b.n=1;b.ct=0;const n=diff()<.8?2:ph?4:3;b.zs=[];for(let k=0;k<n;k++){const x=clamp(k?rnd(-8,8):P.x,-8,8),y=clamp(k?rnd(-2,4):P.y,-2,4.5);b.zs.push({x,y});
   nmLight(x,y,6,5,0xff5a30,2.4);const dir=x<0?1:-1;
   setTimeout(()=>{if(boss!==b)return;nmBomberRun(x,y,dir,1.5,pos=>{let first=true;for(let q=0;q<6;q++){const bx=x+rnd(-2.6,2.6),by=y+rnd(-2.1,2.1);setTimeout(()=>{if(boss!==b)return;nmDrop(pos,bx,by,.55,(hx,hy)=>{nmBoom(hx,hy,q===0);
       if(first){first=false;if(P.alive&&Math.abs(P.x-x)<3.1&&Math.abs(P.y-y)<2.6)hurt(28);}});},q*45);}});},k*160);}
  toast(tr('융단 폭격 — 폭격기가 비추는 곳을 벗어나라!'),true);SFX.alarm&&SFX.alarm();}
 b.ct+=d;return b.ct>2.6;}
/* ---------- 기총 소사 (strafeRun) ---------- */
function nmStrafe(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.ct=0;const rows=ph?3:2,side=Math.random()<.5?-1:1;toast(tr('함재기 기총 소사 — 전조등이 비추는 줄을 피하라!'),true);
  for(let r=0;r<rows;r++){const y=r===0?clamp(P.y,-3,5):clamp(P.y+(r%2?3.4:-3.4),-3,5.5),at=r*.75/Dk(),dir=side;
   sched(at,()=>{if(boss!==b)return;const g=nmCraft('interceptor');const c=b.core.wp.clone(),hg=(b.parts||[]).find(p=>p.alive&&p.kind==='hangar');const S=hg?hg.wp.clone():c;flare(S.x,S.y,S.z,8,0xffc090);SFX.whoosh&&SFX.whoosh();
     const head=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:nmTex(),color:0xffd090,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));head.scale.set(34,1.6,1);head.position.set(0,y,-.25);scene.add(head);
     const A=V3(S.x,S.y,S.z),B=V3(-dir*22,y+4,-30),C=V3(-dir*15,y,-1.5);const Tin=.85,Tx=1.15;let fireT=0;
     nmMove(g,Tin+Tx,(o,t)=>{if(t<Tin){const u=t/Tin,x=nmBez(A.x,B.x,C.x,u),yy=nmBez(A.y,B.y,C.y,u),z=nmBez(A.z,B.z,C.z,u),u2=Math.min(1,u+.03);o.position.set(x,yy,z);nmFace(o,nmBez(A.x,B.x,C.x,u2)-x,nmBez(A.y,B.y,C.y,u2)-yy,nmBez(A.z,B.z,C.z,u2)-z,dir*.9*(1-u));head.material.opacity=u*.35;}
       else{const u=(t-Tin)/Tx;const x=-dir*15+dir*31*u;o.position.set(x,y+Math.sin(u*PI)*.25,-1.5+u*1.5);nmFace(o,dir,0,0,dir*.08*Math.sin(t*20));head.material.opacity=.35*(1-u);
        fireT-=1/60;if(fireT<=0&&u<.92){fireT=.045;fireEB(x+dir*1.4,y+rnd(-.25,.25),0,dir*34,0,0,'b');flare(x+dir*1.5,y,0,2.4,0xffd080,.06);if(Math.random()<.3)SFX.blaster&&SFX.blaster(x);}}
       o.userData.eng.material.opacity=.8+.2*Math.sin(clock*50);},()=>scene.remove(head));});}}
 return b.ct>(ph?3.3:2.6);}
/* ---------- 섬멸 포격 (필살기) ---------- */
function nmUlt(src){const D=2.6;ULT.on={kind:'annihilate',src,t:0};src.atk=Math.max(src.atk||0,D+1.2);ultUI('annihilate',D);
 const pw=4.6,ph=3.8,px=clamp(rnd(-BX+pw/2+1,BX-pw/2-1)+(Math.abs(P.x)<3?(P.x<0?5:-5):0),-BX+pw/2,BX-pw/2),py=clamp(rnd(BYL+ph/2+.5,BYH-ph/2-.5),BYL+ph/2,BYH-ph/2);
 /* 폭격 구역 전체를 붉은 탐조등으로, 안전 구역만 어둡게 남김 */
 const X0=-BX-1.5,X1=BX+1.5,Y0=BYL-1.5,Y1=BYH+1.5;[[X0,Y0,px-pw/2,Y1],[px+pw/2,Y0,X1,Y1],[px-pw/2,Y0,px+pw/2,py-ph/2],[px-pw/2,py+ph/2,px+pw/2,Y1]].forEach(([a,b2,c,d2])=>{if(c-a>.2&&d2-b2>.2){const m=new THREE.Mesh(new THREE.PlaneGeometry(c-a,d2-b2),new THREE.MeshBasicMaterial({color:0xff3a1a,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));m.position.set((a+c)/2,(b2+d2)/2,-.35);scene.add(m);NM.mv.push({o:m,t:0,dur:D+.3,fn:(o,t,u)=>{o.material.opacity=Math.min(.07,t*.1)*(1+.25*Math.sin(clock*8));}});}});
 const safe=nmLight(px,py,pw*.9,ph*.9,0x60ffd0,D+.3);
 /* 편대 비행 + 폭탄 비 (모두 D초에 착탄) */
 const N=5;for(let i=0;i<N;i++){const lane=-BX+1+i*(2*BX-2)/(N-1);const g=nmCraft('hbomber');const z0=-120-i*6,y0=BYH+8;
  nmMove(g,D+1,(o,t,u)=>{o.position.set(lane+Math.sin(t*1.3+i)*.6,y0-u*1.5,z0+(14-z0)*u);nmFace(o,0,-.08,1,Math.sin(t*2+i)*.1);o.userData.eng.material.opacity=.8;});}
 for(let k=0;k<26;k++){let x,y,g=0;do{x=rnd(-BX,BX);y=rnd(BYL,BYH);}while(Math.abs(x-px)<pw/2+.4&&Math.abs(y-py)<ph/2+.4&&g++<20);const T=rnd(1,1.7);const from=V3(x+rnd(-2,2),BYH+8,-60);
  setTimeout(()=>{if(state!=='play')return;nmDrop(from,x,y,T,(hx,hy)=>nmBoom(hx,hy,k%4===0));},(D-T)*1000);}
 SFX.whoosh&&SFX.whoosh();
 sched(D,()=>{ultEnd();const ok=Math.abs(P.x-px)<pw/2&&Math.abs(P.y-py)<ph/2;flash(.35);shake(1.1);SFX.boom&&SFX.boom(6,0,0);if(!ok)ultHurt();else pop(P.x,P.y+1.6,0,tr('필살기 회피!'),'#7fffc0');});}
{const _su=startUlt;startUlt=function(src,kind){if(src===boss&&nmOn()&&kind==='annihilate'&&!ULT.on&&state==='play')return nmUlt(src);return _su.apply(this,arguments);};}
/* ---------- 패턴 교체 (네메시스만) ---------- */
{const _z=PAT.zones;PAT.zones=function(b,d,ph){return b===boss&&nmOn()?nmZones(b,d,ph):_z.apply(this,arguments);};}
if(PAT.strafeRun){const _s=PAT.strafeRun;PAT.strafeRun=function(b,d,ph){return b===boss&&nmOn()?nmStrafe(b,d,ph):_s.apply(this,arguments);};}
/* 일제 사격: 조준선 없이 포탑 충전 → 포구 화염·반동 */
{const _v=PAT.volley;PAT.volley=function(b,d,ph){if(!(b===boss&&nmOn()))return _v.apply(this,arguments);let r;if(b.n===0){const tl=teleLine;teleLine=function(){};try{r=_v.apply(this,arguments);}finally{teleLine=tl;}}else r=_v.apply(this,arguments);
  if(r===true){try{gunsOf(b).forEach(p=>{flare(p.wp.x,p.wp.y,p.wp.z+1,6,0xffb060,.12);sparks.spawn(p.wp.x,p.wp.y,p.wp.z+1,rnd(-3,3),rnd(-2,3),rnd(4,10),1,.7,.3,.5,.5,1);const o=p.obj;if(o){const z0=o.position.z;o.position.z=z0-.6;setTimeout(()=>{o.position.z=z0;},140);}});shake(.25);}catch(e){}}return r;};}
/* 군단 강하: 화염 꼬리를 단 강하 포드가 실제로 떨어짐 */
try{const S=SIG.nemesis,_run=S.run;S.run=function(b,d,ph){const tc=teleCircle;teleCircle=function(x,y,r,dur,onDone,track,col){const pod=nmPodMesh();const from=V3(x+rnd(-3,3),BYH+10,-45);nmLight(x,y,r*2,r*2,0xff6a30,dur);
   nmMove(pod,dur,(o,t,u)=>{const e=u*u;o.position.set(from.x+(x-from.x)*e,from.y+(y-from.y)*e,from.z*(1-e));nmFace(o,x-from.x,y-from.y,-from.z,t*3);fire&&fire.spawn&&Math.random()<.7&&fire.spawn(o.position.x,o.position.y,o.position.z,0,1.5,-3,1,.5,.2,.6,.35,1);},()=>{onDone&&onDone({x,y});});};
  try{return _run.apply(this,arguments);}finally{teleCircle=tc;}};}catch(e){}
function nmPodMesh(){const g=new THREE.Group();const m=new THREE.MeshStandardMaterial({color:0x5a4a3e,metalness:.6,roughness:.4,emissive:0x401000,emissiveIntensity:.6});g.add(mesh(GEO.sph,m,0,0,0,0,0,0,[.55,.55,.9]));g.add(mesh(GEO.cone,m,0,0,-.9,-PI/2,0,0,[.5,.8,.5]));const f=glow(0xff7030,2.6,1,true);f.position.z=-1.3;g.add(f);g.scale.setScalar(1.2);return g;}
/* ---------- 매 프레임 ---------- */
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);for(let i=NM.mv.length-1;i>=0;i--){const m=NM.mv[i];m.t+=d;const u=Math.min(1,m.t/m.dur);try{m.fn(m.o,m.t,u);}catch(e){}if(u>=1){scene.remove(m.o);NM.mv.splice(i,1);try{m.end&&m.end();}catch(e){}}}
  if(!play&&state!=='play'&&NM.mv.length&&!boss){for(const m of NM.mv)scene.remove(m.o);NM.mv.length=0;}};}
{const _cw=clearWorld;clearWorld=function(){for(const m of NM.mv)scene.remove(m.o);NM.mv.length=0;return _cw.apply(this,arguments);};}
window.__armada.nm=NM;
