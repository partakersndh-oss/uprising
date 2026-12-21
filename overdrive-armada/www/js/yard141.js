/* v28.6 — 궤도 조선소 강화 · 보스 「아르고스」를 건조 중인 전함으로
   ① 배경: 항로 양옆 건조 도크 3곳 — 완성된 함수(장갑·포탑·함교), 반쯤 덮인 중앙부, 뼈대만 있는 함미(늑골·종통재·노출된 반응로),
      비계 탑, 함체 위를 오가며 장갑판을 나르는 갠트리 크레인, 용접 불꽃, 작업 드론, 투광등
   ② 항로 위험물(부딪히면 피해): 크레인 지브(가로 팔) · 매달려 흔들리는 장갑판 · 엇갈린 이중 지브
      노랑·검정 경고 줄무늬와 끝단 경고등 — 지브는 위아래나 빈 쪽으로, 장갑판은 흔들리는 박자를 보고 피함
   ③ 보스 「아르고스급 미완성 전함」: 앞쪽 절반은 장갑이 끝났고 뒤쪽 절반은 늑골 뼈대 — 그 안에 노출된 반응로(코어)
      함체 위에서 크레인 2대가 장갑판을 덧대는 중(파괴 가능한 부위) — 크레인이 살아 있는 동안 보호막 유지
      용접 불꽃, 미완성 엔진(2개만 점화), 비계로 둘러싼 함교, 2단계는 「긴급 진수」 */
'use strict';
const YD={docks:[],haz:[],t:7,n:0,told:0};
const YDM={hull:hullMat(0x5c626c,TX_CAP,{m:.72,r:.42}),dark:hullMat(0x2c3038,TX_CAP,{m:.7,r:.55}),
 rib:hullMat(0x4a4e56,TX_CAP,{m:.75,r:.5,em:0xff9040,ei:.35}),
 yel:new THREE.MeshStandardMaterial({color:0xd9a21c,metalness:.45,roughness:.5,emissive:0x3a2600,emissiveIntensity:.6}),
 blk:new THREE.MeshStandardMaterial({color:0x18181c,metalness:.5,roughness:.6}),
 amb:glowM(0xffa030,2.6),cyan:glowM(0x60d0ff,2.4),core:glowM(0x70c8ff,3.2),plate:hullMat(0x6a707a,TX_CAP,{m:.7,r:.4,em:0xffa040,ei:.45})};
const YD_MT=bossMat(0x5c626c,0xffa040);
const ydRibG=new THREE.TorusGeometry(1,.07,5,20,PI);
/* 트러스(격자 보) — x축 방향 */
function ydTruss(L,h,d,mA,mB){const g=new THREE.Group();for(const y of[-h/2,h/2])for(const z of[-d/2,d/2])g.add(B(L,.18,.18,mA,0,y,z));
 const n=Math.max(2,Math.round(L/(h*1.15))),st=L/n,dl=Math.hypot(st,h),a=Math.atan2(h,st);
 for(let i=0;i<n;i++){const x=-L/2+st*(i+.5);for(const z of[-d/2,d/2])g.add(B(dl,.1,.1,mB,x,0,z,0,0,i%2?a:-a));g.add(B(.1,h,.1,mB,-L/2+st*i,0,d/2));g.add(B(.1,h,.1,mB,-L/2+st*i,0,-d/2));g.add(B(.1,.1,d,mB,-L/2+st*i,-h/2,0));}
 return g;}
/* 세로 격자 탑 */
function ydTower(H,W,m,lv){const g=new THREE.Group();for(const cx of[-1,1])for(const cz of[-1,1])g.add(B(.32,H,.32,m,cx*W/2,0,cz*W/2));
 for(let y=-H/2+1;y<H/2;y+=lv){g.add(B(W,.18,.18,m,0,y,W/2));g.add(B(W,.18,.18,m,0,y,-W/2));g.add(B(.18,.18,W,m,W/2,y,0));g.add(B(.18,.18,W,m,-W/2,y,0));
  const dl=Math.hypot(W,lv);g.add(B(.1,dl,.1,m,0,y+lv/2,W/2,0,0,Math.atan2(W,lv)));g.add(B(.1,dl,.1,m,0,y+lv/2,-W/2,0,0,-Math.atan2(W,lv)));}
 return g;}
/* 경고 줄무늬 띠 (x축) */
function ydStripe(L,y,z,h,d){const g=new THREE.Group(),n=Math.max(2,Math.round(L/1.1)),st=L/n;for(let i=0;i<n;i++)g.add(B(st*.98,h,d,i%2?YDM.blk:YDM.yel,-L/2+st*(i+.5),y,z));return g;}
/* 늑골 U자(아래로 열린 반원) */
function ydRib(r,h,y,z,m){return mesh(ydRibG,m,0,y,z,0,0,PI,[r,h,r]);}

/* ================= ① 건조 도크 ================= */
function ydDock(k){const g=new THREE.Group(),u={weld:[],dr:[],cr:null};
 /* 받침대 · 도크 바닥 */
 g.add(B(30,1.4,136,YDM.dark,0,-11,0));for(let z=-64;z<=64;z+=8)g.add(B(24,.7,1.2,YDM.yel,0,-10,z));
 for(const s of[-1,1]){g.add(B(1.2,1.2,136,YDM.amb,s*14.6,-10.2,0));for(let z=-60;z<=60;z+=15){g.add(B(3,6,1.4,YDM.dark,s*8.6,-7.4,z,0,0,s*.35));}}
 /* 용골 */
 g.add(B(2.6,2.4,124,YDM.hull,0,-7.2,0));
 /* 완성된 함수부 z 12..60 */
 g.add(B(15,9,46,YDM.hull,0,-2.6,35,0,0,0,6));g.add(B(16,.7,46,YDM.dark,0,2.2,35,0,0,0,6));
 g.add(B(15.2,3,46,hullMat(0x6a2a26,TX_CAP,{m:.6,r:.55}),0,-6.2,35,0,0,0,6));g.add(B(6,10,6,YDM.hull,0,13,20,0,0,0,3));g.add(B(6.2,.5,.3,YDM.cyan,0,15,23.1));g.add(B(6.2,.5,.3,YDM.cyan,0,12.6,23.1));
 for(let k=0;k<3;k++)g.add(Cy(.1,.1,4+k*2,M.metal,-1.6+k*1.6,19+k,19));
 for(const s of[-1,1]){g.add(B(9,8.4,18,YDM.hull,s*3.4,-2.8,62,0,-s*.42,0,4));for(let z=18;z<=54;z+=2.4)g.add(B(.12,.35,.9,YDM.cyan,s*7.62,.8,z));g.add(B(.2,.4,44,YDM.amb,s*7.6,-.2,35));g.add(B(.2,.3,44,YDM.cyan,s*7.6,-4.6,35));
  for(let z=16;z<=56;z+=5){g.add(B(.3,1.4,3.6,YDM.dark,s*7.65,-2.4,z));}}
 /* 함교 · 포탑 */
 g.add(B(6,6,9,YDM.hull,0,5.6,24,0,0,0,3));g.add(B(4.2,3,6,YDM.hull,0,10,22.5,0,0,0,3));g.add(B(4.4,.5,.3,YDM.cyan,0,10.4,25.6));g.add(Cy(.12,.12,5,M.metal,0,14,22));
 for(const z of[40,50]){const t=turretT(YD_MT,3,1.25);t.position.set(0,2.8,z);t.rotation.y=PI;g.add(t);}
 for(const s of[-1,1]){const t=turretT(YD_MT,2,.8);t.position.set(s*5.2,2.6,30);t.rotation.y=PI+s*.6;g.add(t);}
 /* 반쯤 덮인 중앙부 z -16..12 — 늑골 + 장갑판 띄엄띄엄 */
 for(let i=0;i<10;i++){const z=-16+i*3;g.add(ydRib(7.4,8.2,1.4,z,YDM.rib));if(i%3!==1){g.add(B(.5,7.6,2.8,YDM.plate,-7.2,-2.2,z+1.4));}if(i%2===0)g.add(B(.5,7.6,2.8,YDM.plate,7.2,-2.2,z+1.4));}
 /* 뼈대 함미 z -62..-16 — 늑골·종통재·노출된 반응로 */
 for(let i=0;i<16;i++)g.add(ydRib(7.4,8.2,1.4,-62+i*3,YDM.rib));
 for(let k=1;k<6;k++){const a=k/6*PI;g.add(B(.26,.26,78,YDM.rib,Math.cos(a)*7.3,1.4-Math.sin(a)*8.1,-23));}
 g.add(B(14.6,.3,.3,YDM.rib,0,1.4,-62));g.add(B(.3,.3,78,YDM.rib,7.3,1.4,-23));g.add(B(.3,.3,78,YDM.rib,-7.3,1.4,-23));
 const rc=mesh(GEO.sph,YDM.core,0,-2,-38,0,0,0,2.3);g.add(rc);g.add(mesh(GEO.torT,YDM.rib,0,-2,-38,0,0,0,3.2));g.add(mesh(GEO.torT,YDM.rib,0,-2,-38,PI/2,0,0,3.2));
 const rg=glow(0x70c8ff,11,.55,true);rg.position.set(0,-2,-38);g.add(rg);u.rg=rg;
 for(const z of[-60,-56])for(const s of[-1,1]){g.add(Cz(1.4,1.8,4,YDM.dark,s*3.2,-2,z-2,10));}
 /* 비계 탑 */
 for(const s of[-1,1])for(const z of[-52,-36,-20,-4,12]){const t=ydTower(24,2.6,YDM.yel,4);t.position.set(s*11,0,z);g.add(t);
  for(let y=-10;y<12;y+=4)g.add(B(4,.16,2.8,YDM.dark,s*9.2,y,z));g.add(B(.5,.5,.5,YDM.amb,s*9.6,10.6,z));}
 /* 투광등 */
 for(const z of[-30,34]){const l=glow(0xfff0d0,6,.7);l.position.set(0,18,z);g.add(l);}
 /* 갠트리 크레인 (움직임) */
 const cr=new THREE.Group();for(const s of[-1,1]){cr.add(B(1.2,32,1.2,YDM.yel,s*14,5,0));cr.add(B(3,1,3,YDM.dark,s*14,-10.6,0));}
 const bm=ydTruss(30,1.8,1.8,YDM.yel,YDM.yel);bm.position.y=20;cr.add(bm);cr.add(ydStripe(30,18.9,1,.3,.3));
 const tr=new THREE.Group();tr.position.y=19;tr.add(B(3.4,2,3,YDM.hull,0,0,0));tr.add(B(3.5,.3,3.1,YDM.amb,0,-1,0));
 const cb=B(.1,1,.1,M.metal,0,-5,0);tr.add(cb);const pl=new THREE.Group();pl.position.y=-10;pl.add(B(9,4.2,.6,YDM.plate,0,0,0));pl.add(B(9.2,.2,.7,YDM.amb,0,2.1,0));pl.add(B(1.4,1.4,1,YDM.dark,0,2.6,0));tr.add(pl);
 const bc=glow(0xff4020,1.6,1,true);bc.position.set(0,1.4,0);tr.add(bc);cr.add(tr);if(!window.__nobake)bakeTree(cr,[tr,cb,pl,bc],'YD141c_'+k);g.add(cr);u.cr={g:cr,tr,cb,pl,bc,ph:k*1.7};
 /* 용접 지점 · 작업 드론 */
 for(let i=0;i<4;i++){const z=rnd(-58,4),a=rnd(.15,.85)*PI,s=glow(0xcfeeff,1.4,1,true);s.position.set(Math.cos(a)*7.3,1.4-Math.sin(a)*8.1,z);g.add(s);u.weld.push({s,t:rnd(0,2)});}
 for(let i=0;i<3;i++){const d=new THREE.Group();const l=glow(i%2?0x60d0ff:0xffb040,1,1,true);d.add(l);g.add(d);u.dr.push({g:d,l,r:rnd(9,13),y:rnd(-4,10),z:rnd(-50,40),w:rnd(.3,.6)*(i%2?1:-1),p:rnd(0,TAU)});}
 g.userData=u;return g;}
const ydG=new THREE.Group();try{yardG.add(ydG);}catch(e){scene.add(ydG);}
for(let k=0;k<3;k++){const g=ydDock(k);const s=k%2?1:-1;g.position.set(s*58,-13,-120-k*170);g.rotation.y=s*.06;ydG.add(g);YD.docks.push(g);}
if(!window.__nobake)YD.docks.forEach((g,k)=>bakeTree(g,null,'YD141_'+k));
function ydDocksUpd(d,spd){for(const g of YD.docks){g.position.z+=spd*d;if(g.position.z>140)g.position.z-=510;const u=g.userData,near=g.position.z>-330&&g.position.z<120;
  const c=u.cr,t=clock+c.ph;c.g.position.z=Math.sin(t*.12)*34-8;c.tr.position.x=Math.sin(t*.37)*9;c.pl.rotation.z=Math.sin(t*1.1)*.08;c.pl.position.y=-10+Math.sin(t*.5)*2.4;
  c.cb.scale.y=Math.abs(c.pl.position.y)-.4;c.cb.position.y=c.pl.position.y/2;c.bc.material.opacity=(Math.sin(clock*6+c.ph)>0)?1:.15;
  if(u.rg)u.rg.material.opacity=.45+.15*Math.sin(clock*2.3+c.ph);
  for(const w of u.weld){w.t-=d;const on=w.t<.5;w.s.material.opacity=on?.6+Math.random()*.4:0;w.s.scale.setScalar(on?1+Math.random()*1.4:.1);if(w.t<=0)w.t=rnd(1.2,3.2);
   if(on&&near&&Math.random()<d*14){w.s.getWorldPosition(_v);for(let k=0;k<5;k++)sparks.spawn(_v.x,_v.y,_v.z,rnd(-3,3),rnd(-7,1),rnd(-3,3),1.6,1.2,.7,rnd(.3,.6),.3,1.2);}}
  for(const r of u.dr){const a=clock*r.w+r.p;r.g.position.set(Math.cos(a)*r.r,r.y+Math.sin(a*1.7)*1.2,r.z+Math.sin(a)*6);r.l.material.opacity=.6+.4*Math.sin(clock*9+r.p);}}}

/* ================= ② 항로 위험물: 크레인 ================= */
function ydBeacon(g,x,y,z){const b=glow(0xffa020,2.2,1,true);b.position.set(x,y,z);g.add(b);return b;}
/* 지브: 항로 밖 x=s*14.5에 탑, 높이 yj에서 xEnd까지 가로 팔 */
function ydJib(g,s,yj,xEnd,bc){const tx=s*14.5,H=yj+44;const tw=ydTower(H,2.4,YDM.yel,3);tw.position.set(tx,yj+2-H/2,0);g.add(tw);
 const L=Math.abs(tx-xEnd)+1,cx=(tx+xEnd)/2;const jb=ydTruss(L,1.6,1.6,YDM.yel,YDM.yel);jb.position.set(cx,yj,0);g.add(jb);g.add(ydStripe(L,yj-.86,0,.34,1.8));g.add(ydStripe(L,yj+.86,0,.26,1.8));
 g.add(B(L-1,.12,.12,YDM.amb,cx,yj-.9,.8));
 const cw=ydTruss(8,1.3,1.5,YDM.yel,YDM.yel);cw.position.set(tx+s*5,yj,0);g.add(cw);g.add(B(3,2.6,2.2,YDM.dark,tx+s*8,yj-.4,0));
 g.add(B(2.4,1.8,1.9,YDM.hull,tx-s*1.8,yj-1.4,0));g.add(B(1.6,.6,.1,YDM.cyan,tx-s*1.8,yj-1.2,.98));
 g.add(B(.3,4,.3,YDM.yel,tx,yj+3.6,0));g.add(B(.08,.08,Math.hypot(L,4),M.metal,cx,yj+2.2,0,0,0,s*Math.atan2(3.4,L)));
 /* 끝단 갈고리 */
 const hx=xEnd+s*1.4;g.add(B(1.2,.6,1.2,YDM.hull,hx,yj-.9,0));g.add(B(.06,1.6,.06,M.metal,hx,yj-1.9,0));g.add(B(.9,.7,.5,YDM.yel,hx,yj-2.9,0));
 bc.push(ydBeacon(g,xEnd,yj+.9,0),ydBeacon(g,xEnd,yj-.9,0));
 return[{x0:Math.min(tx,xEnd)-.2,x1:Math.max(tx,xEnd)+.2,y0:yj-.9,y1:yj+.9},{x0:hx-.6,x1:hx+.6,y0:yj-3.3,y1:yj-.6}];}
function ydMakeJib(){const g=new THREE.Group(),bc=[];const s=Math.random()<.5?-1:1,low=Math.random()<.5,yj=low?rnd(-2.2,-.6):rnd(2.8,4.4);
 const box=ydJib(g,s,yj,-s*rnd(1.5,4),bc);return{g,box,bc,kind:'jib',msg:low?'up':'down'};}
function ydMakeDouble(){const g=new THREE.Group(),bc=[];const s=Math.random()<.5?-1:1;
 const b1=ydJib(g,s,rnd(-2.6,-1.6),-s*3.2,bc);const b2=ydJib(g,-s,rnd(3.8,4.8),s*3.2,bc);return{g,box:b1.concat(b2),bc,kind:'double'};}
function ydMakeSwing(){const g=new THREE.Group(),bc=[];const ov=ydTruss(34,1.6,1.6,YDM.yel,YDM.yel);ov.position.y=13;g.add(ov);g.add(ydStripe(34,12.1,0,.26,1.7));
 for(const s of[-1,1]){const tw=ydTower(60,2.4,YDM.yel,3.4);tw.position.set(s*16.5,-16,0);g.add(tw);}
 const x0=rnd(-3,3),tr=new THREE.Group();tr.position.set(x0,12,0);tr.add(B(3,1.6,2.4,YDM.hull,0,0,0));tr.add(B(3.1,.25,2.5,YDM.amb,0,-.8,0));g.add(tr);
 const piv=new THREE.Group();piv.position.set(x0,11.2,0);g.add(piv);const yp=rnd(0,2.4),Lc=11.2-yp;
 const cb=B(.08,Lc-1.4,.08,M.metal,0,-(Lc-1.4)/2,0);piv.add(cb);const pl=new THREE.Group();pl.position.y=-Lc;piv.add(pl);
 pl.add(B(5,2.6,.7,YDM.plate,0,0,0));pl.add(ydStripe(5,1.4,0,.3,.8));pl.add(ydStripe(5,-1.4,0,.3,.8));pl.add(B(1.2,1,.9,YDM.dark,0,1.9,0));
 bc.push(ydBeacon(pl,-2.6,0,.5),ydBeacon(pl,2.6,0,.5));
 const A=rnd(.42,.58),w=rnd(1.9,2.4),ph=rnd(0,TAU);
 return{g,box:[],bc,kind:'swing',piv,pl,Lc,A,w,ph,x0};}
/* 미리 만들어 굽고 돌려씀 — 생성 순간 끊김·메모리 누수 방지 */
const YD_POOL={jib:[],swing:[],double:[]};
(function(){const mk=(k,f,n)=>{for(let i=0;i<n;i++){const h=f();h.kind=k;if(!window.__nobake)bakeTree(h.g,[h.bc,h.piv,h.pl].filter(Boolean),'YDH_'+k+i);YD_POOL[k].push(h);}};
 mk('jib',ydMakeJib,5);mk('swing',ydMakeSwing,3);mk('double',ydMakeDouble,2);})();
function ydTake(k){const L=YD_POOL[k],free=L.filter(h=>!YD.haz.includes(h));return free.length?pick(free):null;}
function ydSpawn(){const n=YD.n++%5;const k=n===1||n===4?'swing':n===3?'double':'jib';const h=ydTake(k);if(!h)return;
 if(k==='swing'){h.A=rnd(.42,.58);h.w=rnd(1.9,2.4);h.ph=rnd(0,TAU);}h.g.position.z=-240;h.hit=false;scene.add(h.g);YD.haz.push(h);
 if(!YD.told){YD.told=1;try{cmSay('yd_crane','luna',['크레인 팔이 항로까지 넘어와 있어요! 노란 줄무늬에 부딪히면 기체가 상해요 — 위아래 빈 곳으로 빠져요!','Crane arms are reaching into the lane! Hit the yellow stripes and the ship takes damage — slip through above or below!'],{pri:7,dur:4,ex:'alert',cat:'mission',cd:60});}catch(e){}}
 else if(h.kind==='swing'&&!YD.toldS){YD.toldS=1;try{cmSay('yd_swing','aria',['매달린 장갑판이 흔들립니다. 반대쪽으로 넘어가는 순간 옆을 지나가세요.','A hanging armor plate is swinging. Pass beside it as it swings to the far side.'],{pri:6,dur:3.6,ex:'focus',cd:60});}catch(e){}}}
function ydClear(){for(const h of YD.haz)scene.remove(h.g);YD.haz.length=0;}
function ydHit(h){hurt(16);try{SFX.clank&&SFX.clank(P.x);}catch(e){}shake(.6);for(let k=0;k<30;k++)sparks.spawn(P.x,P.y,0,rnd(-9,9),rnd(-6,9),rnd(-4,6),1.7,1.2,.5,rnd(.4,.8),.45,1.4);flare(P.x,P.y,0,10,0xffb040,.35);
 if(!YD.toldH){YD.toldH=1;try{cmSay('yd_hit','luna',['아야! 방금 크레인에 긁혔어요. 장갑 수리비는 제가 안 내요!','Ow! We just scraped a crane. I\'m not paying for that armor!'],{pri:6,dur:3.4,ex:'worry',cd:40});}catch(e){}}}
function ydHazUpd(d,spd,play){for(let i=YD.haz.length-1;i>=0;i--){const h=YD.haz[i];h.g.position.z+=spd*d;const z=h.g.position.z;
  for(const b of h.bc)b.material.opacity=(Math.sin(clock*9)>0)?1:.2;
  if(h.kind==='swing'){const a=Math.sin(clock*h.w+h.ph)*h.A;h.piv.rotation.z=a;const px=h.x0+Math.sin(a)*h.Lc,py=11.2-Math.cos(a)*h.Lc;h.pl.rotation.z=-a;h.box=[{x0:px-2.6,x1:px+2.6,y0:py-1.4,y1:py+1.4}];}
  if(play&&!h.hit&&P.alive&&Math.abs(z)<1.1){for(const b of h.box){if(P.x>b.x0-.55&&P.x<b.x1+.55&&P.y>b.y0-.45&&P.y<b.y1+.45){h.hit=true;ydHit(h);break;}}}
  if(z>30){scene.remove(h.g);YD.haz.splice(i,1);}}}
function ydCanSpawn(){return state==='play'&&run&&!run.test&&!boss&&!mid&&P.alive&&!(typeof CS!=='undefined'&&CS.on)&&!(typeof RA!=='undefined'&&RA.on&&RA.on.ph==='in');}
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);try{
  if(!yardG.visible){if(YD.haz.length)ydClear();return;}
  ydDocksUpd(d,spd);ydHazUpd(d,spd,play);
  if(play&&ydCanSpawn()){YD.t-=d;if(YD.t<=0){YD.t=rnd(5.5,8.5)/Math.min(1.25,typeof diff==='function'?diff():1);ydSpawn();}}
 }catch(e){console.warn('yd',e);}};}
{const _cw=clearWorld;clearWorld=function(){ydClear();YD.t=6;return _cw.apply(this,arguments);};}

/* ================= ③ 보스: 아르고스급 미완성 전함 ================= */
function argosBuild141(){const Mt=bossMat(0x5a616c,0xffa040),Mx=bossMat(0x3a4250,0x40c0ff),g=new THREE.Group(),parts=[];const i=new THREE.Group();g.add(i);
 const R=hullMat(0x4c5058,TX_CAP,{m:.75,r:.5,em:0xff9040,ei:.55}),Y=YDM.yel;
 /* 용골 · 완성된 앞쪽 절반 z 0..19 */
 i.add(B(3,2,37,Mt.D,0,-2.2,-.5));
 i.add(B(10,3.6,13,Mt.D,0,0,5.5,0,0,0,6));i.add(B(12.6,.7,13,Mt.H,0,2,5.5,0,0,0,6));
 /* 미완성 함수 — 테이퍼진 링 프레임 · 용골 척추 · 몇 장만 붙은 장갑 */
 for(let k=0;k<5;k++){const z=12.6+k*1.7,f=1-k*.17;i.add(mesh(GEO.torT,R,0,.3,z,0,0,0,[5.4*f,3*f,1.4]));if(k===1)i.add(B(4.4,.35,1.4,Mt.H,0,2.2*f+.5,z));if(k===2)i.add(B(.35,2.4,1.5,Mt.H,-4*f,.2,z));}
 i.add(B(.5,.5,10,R,0,-2,16));i.add(B(.3,.3,10,R,0,3.1,15.4,-.18,0,0));for(const sx of[-1,1]){i.add(B(.26,.26,10,R,sx*4.4,.3,15.6,0,-sx*.36,0));i.add(B(.2,.2,9.6,R,sx*2.8,2.3,15.4,-.12,-sx*.26,0));}
 i.add(mesh(GEO.cone,R,0,.3,21.4,PI/2,0,0,[.5,1.6,.5]));
 for(const sx of[-1,1]){i.add(B(.12,.18,12,Mt.G,sx*5.06,1,5.5));i.add(B(.12,.12,11,Mx.G,sx*5.06,-.9,5.5));i.add(B(.14,.2,10,Mt.G,sx*6.4,2.05,6));
  for(let z=1;z<=11;z+=3)i.add(B(.3,2.6,2.2,Mt.H,sx*5.15,-.1,z));}
 i.add(B(.22,.04,11,Mt.G,0,2.38,6));i.add(B(13.2,.12,.14,Mt.G,0,2.1,12));
 /* 함교 — 아직 비계에 둘러싸인 */
 i.add(B(2.8,5.2,6.4,Mt.H,4.8,5,3,0,0,0,3));i.add(B(2.9,.45,4.6,Mx.G,4.8,6.6,3.4));i.add(B(2,2.2,3.4,Mt.H,4.8,8.6,2.6));i.add(B(2.1,.3,2.4,Mx.G,4.8,9,3.5));
 for(const sx of[-1,1])for(const sz of[-1,1])i.add(B(.12,9,.12,Y,4.8+sx*1.9,6,3+sz*3.8));for(const y of[4,7,10])i.add(B(4,.1,.1,Y,4.8,y,-.8));
 i.add(Cy(.12,.12,4,M.metal,4.8,11.6,2.4));const radar=new THREE.Group();radar.position.set(4.8,10.4,1);radar.add(B(2.6,.9,.15,M.metal,0,0,0));radar.add(B(.15,.6,.15,M.metal,0,-.6,0));i.add(radar);
 for(const s of[-1,1])for(const z of[2,8,14]){const w=glow(s<0?0xff3020:0x30ff60,.7);w.position.set(s*6.5,2.6,z);i.add(w);}
 /* 뒤쪽 절반 z -18..0 — 늑골 뼈대 · 종통재 · 반쯤 붙은 장갑판 */
 for(let k=0;k<8;k++){const z=-.5-k*2.4;i.add(ydRib(5.4,4.6,2,z,R));if(k%3===0)i.add(B(.4,3.6,2.2,Mt.H,-5.1,-.4,z-1.1));if(k%4===1)i.add(B(.4,3.6,2.2,Mt.H,5.1,-.4,z-1.1));}
 for(let k=1;k<6;k++){const a=k/6*PI;i.add(B(.2,.2,18,R,Math.cos(a)*5.3,2-Math.sin(a)*4.5,-9.4));}
 i.add(B(.24,.24,18,R,5.3,2,-9.4));i.add(B(.24,.24,18,R,-5.3,2,-9.4));
 /* 비계 */
 for(const s of[-1,1])for(const z of[-16,-10,-4]){for(const cz of[-1,1])i.add(B(.14,10,.14,Y,s*7,1,z+cz*.9));for(const y of[-2,1,4])i.add(B(1.6,.12,2,Mt.D,s*6.6,y,z));const l=glow(0xffb050,.9);l.position.set(s*6.8,5.8,z);i.add(l);}
 /* 엔진 — 2개만 점화, 2개는 미완성 골조 */
 for(const [x,lit] of[[-3.4,0],[-1.15,1],[1.15,1],[3.4,0]]){if(lit){i.add(Cz(.9,1.2,2.4,M.metal,x,0,-18.6,14));const e=glow(0xffa050,3.6);e.position.set(x,0,-20);i.add(e);}
  else{i.add(mesh(GEO.torT,R,x,0,-18,0,0,0,1.1));i.add(mesh(GEO.torT,R,x,0,-19.6,0,0,0,1.1));for(let a=0;a<4;a++)i.add(B(.12,.12,1.8,R,x+Math.cos(a*PI/2)*1.05,Math.sin(a*PI/2)*1.05,-18.8));}}
 /* 노출된 반응로 = 코어 */
 const core=mesh(GEO.sph,glowM(0xffa040,3.4),0,3.6,-9.5,0,0,0,1.35);i.add(core);i.add(mesh(GEO.torT,Mt.G,0,3.6,-9.5,PI/2,0,0,1.9));i.add(mesh(GEO.torT,R,0,3.6,-9.5,0,0,0,2.2));i.add(mesh(GEO.torT,R,0,3.6,-9.5,0,PI/2,0,2.2));
 for(const s of[-1,1]){i.add(B(.3,4,.3,R,s*1.8,1.4,-9.5,0,0,s*.35));i.add(B(.3,4,.3,R,s*1.8,1.4,-8,0,0,s*.35));}const rgw=glow(0xffa040,6,.5);rgw.position.set(0,3.6,-9.5);i.add(rgw);
 /* 격납 도크(함재기) */
 const bays=[];for(const s of[-1,1]){const by=new THREE.Group();by.position.set(s*5.05,.3,6.5);by.add(B(.12,1.9,5.2,glowM(0xffb060,2.2),s*.02,0,0));by.add(B(.3,.3,5.6,Mt.H,s*.1,1.1,0));by.add(B(.3,.3,5.6,Mt.H,s*.1,-1.1,0));
  for(let k=0;k<3;k++)by.add(B(.08,1.8,.12,Mt.D,s*.12,0,-2+k*2));const ch=glow(0xffc080,2,0,true);ch.position.x=s*.6;by.add(ch);by.userData={ch};i.add(by);bays.push(by);parts.push({kind:'hangar',obj:by,r:2.3,hp:150});}
 /* 2단계 임시 사출대 (뼈대 위) */
 const stern=[];for(const s of[-1,1]){const by=new THREE.Group();by.position.set(s*3,2.6,-14);by.add(B(3,.14,3.4,glowM(0xff5030,2.4),0,0,0));by.add(B(3.3,.3,.3,Y,0,.1,1.8));by.add(B(3.3,.3,.3,Y,0,.1,-1.8));const ch=glow(0xff7050,2,0,true);ch.position.y=.6;by.add(ch);by.userData={ch};by.visible=false;i.add(by);stern.push(by);}
 /* 포탑 */
 for(const [x,z] of[[-3.4,10],[3.4,10],[-6.6,3],[6.6,3]]){i.add(B(2.4,.8,2.4,Mt.D,x,1.8,z));const t=turretT(Mt,2,.7);t.position.set(x,2.3,z);i.add(t);parts.push({kind:'gun',obj:t,r:1.4,hp:85});}
 /* 수직 발사기 */
 const vls=new THREE.Group();vls.position.set(-2.2,2.4,4);vls.add(B(4.2,.5,4.2,Mx.H,0,0,0));for(let a=0;a<4;a++)for(let b2=0;b2<4;b2++)vls.add(B(.7,.1,.7,Mx.G,-1.5+a,.3,-1.5+b2));const vch=glow(0x60d0ff,2,0,true);vch.position.y=.8;vls.add(vch);vls.userData={ch:vch};i.add(vls);parts.push({kind:'pod',obj:vls,r:2,hp:130});
 /* 건조 크레인 2대 — 함체를 가로질러 오가며 장갑판을 덧댐 (파괴 가능) */
 const cranes=[];for(let k=0;k<2;k++){const c=new THREE.Group();c.position.set(0,8,k?-8:15);
  for(const s of[-1,1]){c.add(B(.6,12.6,.6,Y,s*8.2,-6.1,0));c.add(B(1.6,.6,1.6,Mt.D,s*8.2,-12.4,0));c.add(ydStripe(.7,-2,.3,.1,.1));}
  const bm=ydTruss(17.4,1.2,1.2,Y,Y);c.add(bm);c.add(ydStripe(17,-.75,0,.2,1.3));
  const tr=new THREE.Group();tr.add(B(2,1.2,1.8,Mt.H,0,-.9,0));tr.add(B(2.1,.2,1.9,YDM.amb,0,-1.5,0));const cb=B(.08,1,.08,M.metal,0,-3,0);tr.add(cb);
  const pl=new THREE.Group();pl.position.y=-4.6;pl.add(B(3.6,2.2,.4,YDM.plate,0,0,0));pl.add(B(3.7,.16,.5,YDM.amb,0,1.1,0));tr.add(pl);
  const bc=glow(0xff4020,1.2,1,true);bc.position.y=.2;tr.add(bc);const wd=glow(0xcfeeff,1.6,0,true);wd.position.set(0,-6.4,0);tr.add(wd);c.add(tr);i.add(c);
  const cu={g:c,tr,cb,pl,bc,wd,ph:k*2.2,z0:c.position.z,a:k?3.2:1.6};c.userData={cu};cranes.push(cu);parts.push({kind:'crane',obj:c,r:3,hp:120});}
 /* 갑판 유도등 */
 const chev=[];const chG=planeG(1.8,.9);for(let k=0;k<5;k++){const c=mesh(chG,basicAdd(0x40e0ff,0),1.4,2.43,11-k*2.2,-PI/2,0,0);i.add(c);chev.push(c);}
 parts.push({kind:'core',obj:core,r:2.4,hp:1});g.userData={i,radar,bays,stern,vls,chev,cranes};return{g,parts,front:19};}
try{
 ARGOS.name='아르고스급 미완성 전함';ARGOS.sub='건조 중 긴급 출격 · 크레인 장갑 보강 · 함재기 사출 · 측면 포열';
 ARGOS.build=function(){const r=argosBuild141();if(!window.__nobake)bakeTree(r.g,r.parts.map(p=>p.obj),'B141_argos');return r;};
 ENG.argos='ARGOS-CLASS UNFINISHED BATTLESHIP';STYLE.argos&&(STYLE.argos.tag='건조 중 전함');
 SECTORS.yard.desc='건조 중인 전함이 늘어선 도크 · 항로를 가로지르는 크레인(충돌 시 피해) · 자재 파편 · 섹터 보스: 아르고스급 미완성 전함';
 if(typeof I18N!=='undefined'&&I18N.map){I18N.map.set('아르고스급 미완성 전함','Argos-class Unfinished Battleship');I18N.map.set('건조 중 긴급 출격 · 크레인 장갑 보강 · 함재기 사출 · 측면 포열','Emergency launch mid-build · Crane armor refits · Fighter launch · Broadside batteries');}
}catch(e){console.warn('yd boss',e);}
/* 크레인 움직임 · 용접 불꽃 */
{const _au=argosUpdate;argosUpdate=function(b,d){_au(b,d);const u=b.g.userData;if(!u.cranes)return;const red=b.form===2;
  for(const c of u.cranes){const t=clock+c.ph;c.g.position.z=c.z0+Math.sin(t*.45)*c.a;c.tr.position.x=Math.sin(t*(red?1.4:.8))*5.6;c.pl.position.y=-4.6+Math.sin(t*.9)*1;c.cb.scale.y=Math.abs(c.pl.position.y)-.9;c.cb.position.y=c.pl.position.y/2-.6;c.pl.rotation.z=Math.sin(t*1.6)*.1;
   c.bc.material.opacity=Math.sin(clock*7+c.ph)>0?1:.2;const wz=(Math.sin(t*3.1)+Math.sin(t*5.3))>.6;c.wd.material.opacity=wz?.7+Math.random()*.3:0;
   if(wz&&b.parts.some(p=>p.obj===c.g&&p.alive)&&Math.random()<d*18){c.wd.getWorldPosition(_v);for(let k=0;k<4;k++)sparks.spawn(_v.x,_v.y,_v.z,rnd(-4,4),rnd(-9,0),rnd(-3,3),1.6,1.2,.7,rnd(.35,.7),.3,1.2);}}};}
/* 등장 안내 · 2단계 연출 이름 */
{const _sb=spawnBoss;spawnBoss=function(f){const r=_sb.apply(this,arguments);const b=boss;if(b&&b.def.key==='argos'){
  setTimeout(()=>{if(boss===b&&state==='play')try{cmSay('yd_boss','aria',['건조 중인 전함입니다. 크레인 두 대가 장갑을 덧대는 동안엔 보호막이 유지돼요. 크레인부터 부수세요!','A battleship still under construction. While its two cranes keep plating it, the shield holds. Take out the cranes first!'],{pri:8,dur:4.4,ex:'alert',cat:'mission',cd:5});}catch(e){}},3200);}return r;};}
{const _bc=bossCine;bossCine=function(b,o){if(b&&b.def&&b.def.key==='argos'&&o&&o.title==='비상 출격'){o.title='긴급 진수';o.sub='미완성 함체로 강제 출항 · 뼈대 위 임시 사출대를 파괴하라';
  const om=o.onMid;o.onMid=function(){try{om&&om();}catch(e){}try{const u=b.g.userData;for(const c of u.cranes){c.g.getWorldPosition(_v);for(let k=0;k<30;k++)sparks.spawn(_v.x+rnd(-8,8),_v.y,_v.z,rnd(-5,5),rnd(-12,2),rnd(-4,4),1.7,1.1,.5,rnd(.4,.9),.5,1.5);}}catch(e){}};}
  return _bc.apply(this,arguments);};}
