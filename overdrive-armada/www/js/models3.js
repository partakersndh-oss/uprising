/* 오버드라이브 아마다 — v6 모델: 신규 적 4종(고속 다트·중장갑 저거너트·충각선 램·탄막함 세라프), 신규 중간보스 2종, 변신·분리 보스 2종(우로보로스·키메라), 협곡 지형 */
'use strict';
/* ---------- 신규 적 ---------- */
ENEMY.dart={r:.9,hp:2,score:220,xp:2,build(){const g=E0(),Mt=bossMat(0x3a4250,0x40f0ff);
 g.add(Cz(.08,.32,3.2,Mt.H,0,0,0,8));g.add(mesh(planG([[0,1.4],[1.5,-.9],[.4,-.5],[0,-1.1],[-.4,-.5],[-1.5,-.9]],.08,1),Mt.D,0,0,0,0,PI,0));
 for(const s of[-1,1])g.add(B(.05,.5,.9,Mt.G,s*1.2,.15,-.5));g.add(mesh(GEO.box,glowM(0x40f0ff,3),0,.12,.2,0,0,0,[.12,.1,1.6]));
 const e=glow(0x60f8ff,2.6);e.position.z=-1.8;g.add(e);g.userData.mz.push(V3(0,0,1.7));return g;}};
ENEMY.juggernaut={r:3.1,hp:70,score:1600,xp:14,build(){const g=E0(),Mt=bossMat(0x5a4a44,0xff7030),A=hullMat(0x7a6a60,TX_CAP,{m:.8,r:.35});
 g.add(B(4.2,2.2,6.4,Mt.D,0,0,0,0,0,0,3));g.add(B(3,1.4,4.2,Mt.H,0,1.5,-.6,0,0,0,3));g.add(B(1.6,1,1.6,Mt.H,0,2.6,-1.4));g.add(B(1.3,.12,.05,Mt.G,0,2.7,-.58));
 const armor=[];for(const s of[-1,1])for(let k=0;k<3;k++){const a=new THREE.Group();a.position.set(s*2.4,.2,1.8-k*2.2);a.add(B(.5,2.4,2,A,0,0,0,0,0,s*.12,2));a.add(B(.08,1.6,.08,Mt.G,s*.27,0,0));g.add(a);armor.push(a);}
 const fr=new THREE.Group();fr.position.z=3.4;fr.add(B(3.8,2.4,.6,A,0,.2,0,0,0,0,2));for(const x of[-1.1,0,1.1])fr.add(Cz(.22,.28,1.4,M.metal,x,-.3,.6,10));g.add(fr);armor.push(fr);
 for(const x of[-1.4,0,1.4]){const e=glow(0xff8040,2.4);e.position.set(x,0,-3.5);g.add(e);}
 const ch=glow(0xff6020,2,0,true);ch.position.set(0,-.3,4.3);g.add(ch);g.userData.armor=armor;g.userData.mz.push(V3(0,-.3,4.4));return g;}};
ENEMY.ram={r:1.7,hp:9,score:520,xp:5,build(){const g=E0(),Mt=bossMat(0x6a3030,0xff3030);
 g.add(mesh(prismG([[1.8,0],[1,.7],[-1.6,.8],[-2,0],[-1.6,-.8],[1,-.7]],1.6,.12,2),Mt.H,0,0,0,0,PI,0));g.add(B(1.8,.5,2,Mt.D,0,.75,-.6));
 const dr=new THREE.Group();dr.position.z=1.9;dr.add(Cz(0,.75,2.6,M.metal,0,0,1.1,10));for(let k=0;k<3;k++)dr.add(mesh(GEO.box,glowM(0xff5030,2.6),Math.cos(k*2.1)*.4,Math.sin(k*2.1)*.4,.9,0,0,k*2.1,[.06,.06,2]));g.add(dr);g.userData.spin.push(dr);
 for(const s of[-1,1]){g.add(B(.12,1.1,1.4,Mt.D,s*1.05,0,-.4,0,0,s*.3));const e=glow(0xff5030,2.2);e.position.set(s*.6,0,-2.3);g.add(e);}g.userData.mz.push(V3(0,0,3.6));return g;}};
ENEMY.seraph={r:2.2,hp:26,score:900,xp:9,build(){const g=E0(),Mt=bossMat(0x483a5a,0xd060ff);
 g.add(mesh(GEO.ico1,Mt.H,0,0,0,0,0,0,1.1));g.add(mesh(GEO.sph,glowM(0xe080ff,3),0,0,.9,0,0,0,.45));const rot=new THREE.Group();g.add(rot);
 for(let k=0;k<6;k++){const a=k/6*TAU,p=new THREE.Group();p.position.set(Math.cos(a)*2.1,Math.sin(a)*2.1,0);p.rotation.z=a;p.add(B(1.4,.3,.5,Mt.D,-.3,0,0));p.add(mesh(GEO.oct,glowM(k%2?0xff60d0:0xb070ff,2.8),.5,0,0,0,0,0,[.35,.25,.25]));rot.add(p);}
 rot.add(mesh(GEO.torT,Mt.G,0,0,0,0,0,0,1.6));g.add(glow(0xc060ff,5,.5));g.userData.spin.push(rot);g.userData.mz.push(V3(0,0,1.2));return g;}};

/* ---------- 신규 중간보스 ---------- */
MIDS.glacier={name:'빙결 쇄빙 포함 글레이셔',hp:330,sector:'canyon',build(){const g=new THREE.Group(),parts=[],Mt=bossMat(0x8a9aa8,0x60e0ff);const ice=new THREE.MeshStandardMaterial({color:0xc8f0ff,emissive:0x40b0ff,emissiveIntensity:.9,metalness:.1,roughness:.08,transparent:true,opacity:.88,flatShading:true});
 g.add(B(9,2.6,7,Mt.H,0,-1,0,0,0,0,3));g.add(B(6,2,5,Mt.D,0,1.2,-.5,0,0,0,3));for(let k=0;k<9;k++){const h=rnd(1.5,4);g.add(mesh(GEO.oct,ice,rnd(-4,4),1+h/2,rnd(-3,2),rnd(-.3,.3),rnd(0,3),rnd(-.3,.3),[rnd(.5,1),h,rnd(.5,1)]));}
 const core=mesh(GEO.ico1,glowM(0x80f0ff,3),0,1.2,2.6,0,0,0,1.1);g.add(core);g.add(mesh(GEO.torT,Mt.G,0,1.2,2.5,0,0,0,1.6));
 for(const s of[-1,1])for(const y of[-1,1.6]){const t=turretT(Mt,2,.7);t.position.set(s*3.6,y,3);t.rotation.y=0;g.add(t);parts.push({kind:'gun',obj:t,r:1.4,hp:60});}
 g.add(glow(0x80e0ff,12,.35));parts.push({kind:'core',obj:core,r:2,hp:1});return{g,parts};}};
MIDS.twin={name:'분리 쌍둥이 구축함 디오스쿠로이',hp:340,sector:'warfront',build(){const g=new THREE.Group(),parts=[],Mt=bossMat(0x6a5a50,0xffa030);const halves=[];
 for(const s of[-1,1]){const h=new THREE.Group();h.position.x=s*2.6;h.add(mesh(prismG([[3.5,0],[2.4,1],[-3.5,1.2],[-4,0],[-3.5,-1],[2.4,-.9]],2.6,.15,3),Mt.H,0,0,0,0,PI,0));h.add(B(1.6,1,3.4,Mt.D,s*.4,1.3,-.6));
  const t=turretT(Mt,3,.8);t.position.set(s*.2,1.6,1.8);h.add(t);parts.push({kind:'gun',obj:t,r:1.5,hp:75});const e=glow(0xffa040,3);e.position.set(0,0,-4.2);h.add(e);g.add(h);halves.push(h);}
 const core=mesh(GEO.sph,glowM(0xffb040,3),0,0,1,0,0,0,1);g.add(core);const teth=mesh(GEO.box,basicAdd(0xffc060,.8),0,0,1,0,0,0,[5,.12,.12]);g.add(teth);g.userData.halves=halves;g.userData.teth2=teth;
 parts.push({kind:'core',obj:core,r:1.8,hp:1});return{g,parts};}};

/* ---------- 우로보로스 분열 전함 (분리 → 재합체 고리 변신) ---------- */
const OUROBOROS={key:'ouroboros',name:'우로보로스 분열 전함',sub:'7분절 사행 전함 · 분리 군체 · 재합체 고리',hp:1050,special:'canyon',build(){const Mt=bossMat(0x3e4654,0x40e8ff),Mx=bossMat(0x2c323c,0xa060ff),g=new THREE.Group(),parts=[];
 const head=new THREE.Group();g.add(head);
 head.add(mesh(prismG([[5,0],[2.5,1.8],[-3,2.2],[-4.5,1],[-4.5,-1],[-3,-2],[2.5,-1.6]],4.6,.3,3),Mt.H,0,0,0,0,PI,0));head.add(B(2.8,1.2,5,Mt.D,0,2,-1));
 for(const s of[-1,1]){const h=new THREE.Group();h.position.set(s*1.8,2.2,-1.5);h.add(Cz(.05,.45,4.5,Mx.H,0,0,0,8));h.rotation.set(-.5,s*.35,0);head.add(h);head.add(B(.12,.12,4,Mt.G,s*2.35,.4,.6));}
 const jawU=new THREE.Group(),jawL=new THREE.Group();jawU.position.set(0,.6,2.2);jawL.position.set(0,-.6,2.2);
 jawU.add(mesh(prismG([[3,0],[0,.6],[0,-.2]],3.4,.1,2),Mx.H,0,.2,0,0,PI,0));jawL.add(mesh(prismG([[3,0],[0,.2],[0,-.6]],3.4,.1,2),Mx.H,0,-.2,0,0,PI,0));
 for(const x of[-1.2,-.4,.4,1.2]){jawU.add(Cz(0,.12,.7,M.metal,x,-.15,2.4,6));jawL.add(Cz(0,.12,.7,M.metal,x,.15,2.4,6));}head.add(jawU,jawL);
 const core=mesh(GEO.sph,glowM(0x60f0ff,3.4),0,0,3.2,0,0,0,1.2);head.add(core);head.add(mesh(GEO.torT,Mt.G,0,0,3.1,0,0,0,1.6));
 for(const s of[-1,1]){const e=glow(0x40e8ff,2.2);e.position.set(s*1.2,1.1,3.6);head.add(e);}
 const mc=glow(0x80ffff,3,0,true);mc.position.z=4.4;head.add(mc);
 const segs=[];for(let k=0;k<7;k++){const s=new THREE.Group(),sc=1-k*.05;s.scale.setScalar(sc);
  s.add(Cz(2,2.2,3,Mt.H,0,0,0,8,2));s.add(mesh(GEO.torT,Mt.G,0,0,1.5,0,0,0,2.05));s.add(mesh(GEO.torT,Mx.G,0,0,-1.5,0,0,0,1.9));
  for(let f=0;f<4;f++){const a=f*PI/2+PI/4;s.add(B(.25,1.6,2.4,Mx.H,Math.cos(a)*2.2,Math.sin(a)*2.2,0,0,0,a+PI/2));}
  const t=turretT(Mt,2,.75);t.position.set(0,1.9,.5);s.add(t);const ch=t.userData.ch;s.userData={ch,yaw:t.userData.yaw};
  const e=glow(0xa060ff,3.4);e.position.z=-1.9;s.add(e);g.add(s);segs.push(s);parts.push({kind:'seg',obj:s,r:2.6,hp:95});}
 const lk=new THREE.BufferGeometry();lk.setAttribute('position',new THREE.BufferAttribute(new Float32Array(9*3),3));const link=new THREE.Line(lk,new THREE.LineBasicMaterial({color:0x60e0ff,blending:THREE.AdditiveBlending,transparent:true,opacity:0,fog:false}));link.frustumCulled=false;g.add(link);
 parts.push({kind:'core',obj:core,r:2.2,hp:1});g.userData={head,jawU,jawL,segs,mc,link};return{g,parts,front:6};}};

/* ---------- 키메라 변신 요새 (요새 → 강습 → 분리) ---------- */
const CHIMERA={key:'chimera',name:'키메라 변신 요새',sub:'요새 → 강습 형태 → 3기 분리',hp:1350,special:'warfront',build(){const Mt=bossMat(0x6a6058,0xff4060),Ma=hullMat(0x8a7a6a,TX_CAP,{m:.8,r:.32,em:0xff3050,ei:1}),g=new THREE.Group(),parts=[];
 const center=new THREE.Group();g.add(center);
 center.add(mesh(GEO.ico1,Mt.D,0,0,0,0,0,0,3.2));const core=mesh(GEO.sph,glowM(0xff3060,3.4),0,0,1.6,0,0,0,1.6);center.add(core);
 const iris=new THREE.Group();iris.position.z=2.2;for(let k=0;k<8;k++){const a=k/8*TAU;iris.add(B(1.2,.3,.2,Mt.H,Math.cos(a)*1.9,Math.sin(a)*1.9,0,0,0,a+PI/2));}center.add(iris);
 center.add(mesh(GEO.torT,Mt.G,0,0,1.9,0,0,0,2.6));const mc=glow(0xff6080,3,0,true);mc.position.z=3.2;center.add(mc);
 /* 상하 장갑 꽃잎 (중앙 유닛) */
 const mkPetal=(w,h)=>{const p=new THREE.Group(),pl=new THREE.Group();p.add(pl);pl.add(B(w,h,.9,Ma,0,h/2,0,0,0,0,3));pl.add(B(w*.8,.1,.06,Mt.G,0,h*.7,.48));pl.add(B(w*.8,.1,.06,Mt.G,0,h*.7,-.48));pl.add(B(w*.5,h*.6,.5,Mt.D,0,h*.4,.6));pl.rotation.x=1.25;p.userData.pl=pl;return p;};
 const petals=[];for(const s of[1,-1]){const p=mkPetal(6.4,3.6);p.position.set(0,s*1.6,1.5);if(s<0)p.rotation.z=PI;center.add(p);petals.push(p);const t=turretT(Mt,2,.75);t.position.set(1.6,2.2,-.5);t.rotation.x=-PI/2;p.userData.pl.add(t);parts.push({kind:'gun',obj:t,r:1.4,hp:80});}
 /* 좌우 날개 유닛 (분리 가능) */
 const wings=[];for(const s of[-1,1]){const w=new THREE.Group();w.position.x=s*1.6;g.add(w);
  const p=mkPetal(3.6,4.4);p.position.set(0,0,1.5);p.rotation.z=-s*PI/2;w.add(p);petals.push(p);const t=turretT(Mt,2,.75);t.position.set(0,2.6,-.5);t.rotation.x=-PI/2;p.userData.pl.add(t);parts.push({kind:'gun',obj:t,r:1.4,hp:80});
  const body=new THREE.Group();body.position.x=s*2.6;w.add(body);body.add(mesh(prismG([[2.5,0],[1,1.4],[-3,1.4],[-3.5,0],[-3,-1.4],[1,-1.4]],2.4,.2,3),Mt.H,0,0,-1,0,PI,0));
  const fin=new THREE.Group();fin.position.set(s*1,0,-1);fin.add(mesh(planG([[0,1.2],[s*6,-.6],[s*6,-1.4],[s*.4,-1.2]],.18,2),Ma,0,0,0));fin.scale.set(.05,1,1);body.add(fin);
  const arm=new THREE.Group();arm.position.set(s*1.2,-.6,.4);arm.add(B(1.2,1.2,5,Mt.D,0,0,1.4));arm.add(Cz(.45,.6,4,M.metal,0,0,4.6,12));for(let r=0;r<3;r++)arm.add(mesh(GEO.torT,Mt.G,0,0,3.4+r*.9,0,0,0,.75));
  const ach=glow(0xff4060,3,0,true);ach.position.z=6.8;arm.add(ach);arm.userData={ch:ach};arm.scale.set(1,1,.05);arm.visible=false;body.add(arm);
  const wc=mesh(GEO.sph,glowM(0xffb040,3),s*.2,1.5,-.6,0,0,0,.8);body.add(wc);wc.visible=false;
  for(const y of[-.7,.7]){const e=glow(0xff5070,2.6);e.position.set(0,y,-4.6);body.add(e);}w.userData={body,fin,arm,wc,s};wings.push(w);}
 for(const z of[-3.5])for(const x of[-1,1]){const e=glow(0xff4060,4);e.position.set(x,0,z);center.add(e);}
 parts.push({kind:'core',obj:core,r:2.6,hp:1});g.userData={center,petals,wings,iris,mc};return{g,parts,front:3.6};}};
Object.assign(SPECIAL_BOSSES,{ouroboros:OUROBOROS,chimera:CHIMERA});

/* ---------- 협곡 지형 모듈 ---------- */
const ICE_M=new THREE.MeshStandardMaterial({color:0x34506a,roughness:.45,metalness:0,envMapIntensity:.5,flatShading:true,emissive:0x082440,emissiveIntensity:.5});
const ICE_D=new THREE.MeshStandardMaterial({color:0x0b1520,roughness:.6,metalness:0,flatShading:true});const ICE_F=new THREE.MeshStandardMaterial({color:0x020509,roughness:.95,metalness:0,envMapIntensity:.15});
const ICE_G=new THREE.MeshStandardMaterial({color:0xa0f0ff,emissive:0x40d0ff,emissiveIntensity:1.6,transparent:true,opacity:.75,flatShading:true});
function canyonModule(){const g=new THREE.Group();g.add(B(90,2,40,ICE_F,0,-13,0));for(let k=0;k<3;k++)g.add(B(rnd(.3,.8),.06,rnd(10,30),ICE_G,rnd(-20,20),-11.95,rnd(-12,12)));
 for(const s of[-1,1]){for(let k=0;k<7;k++){const h=rnd(14,34),w=rnd(5,10);g.add(mesh(GEO.ico,k%3?ICE_D:ICE_M,s*rnd(28,35),-12+h*.4,rnd(-20,20),rnd(-.4,.4),rnd(0,3),rnd(-.3,.3),[w,h*.6,rnd(4,8)]));}
  for(let k=0;k<3;k++)g.add(mesh(GEO.oct,ICE_G,s*rnd(23,25),rnd(-10,4),rnd(-18,18),rnd(-.5,.5),rnd(0,3),s*rnd(.2,.6),[rnd(.4,.9),rnd(2,5),rnd(.4,.9)]));
  if(Math.random()<.35){g.add(mesh(GEO.ico,ICE_M,s*rnd(16,22),rnd(18,26),rnd(-15,15),0,0,0,[rnd(3,6),rnd(5,9),rnd(3,6)]));}}
 for(let k=0;k<8;k++)g.add(mesh(GEO.ico,ICE_F,rnd(-22,22),-11.5,rnd(-19,19),0,rnd(0,3),0,[rnd(1,3),rnd(.5,2),rnd(1,3)]));
 for(const s of[-1,1]){const l=glow(0x60d8ff,3,.7);l.position.set(s*23.5,rnd(-8,2),rnd(-15,15));g.add(l);}return g;}
