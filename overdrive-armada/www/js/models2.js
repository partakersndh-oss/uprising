/* 오버드라이브 아마다 — 확장 모델: 팬텀·아틀라스 기체, 신규 적, 바스티온·프리즘 중간보스, 레비아탄·아스트레아 보스, 거함 갑판 */
'use strict';
/* ---------- 신규 기체 ---------- */
FRAMES.phantom={name:'팬텀',role:'은밀 기습형',desc:'Shift·회피 버튼으로 순간 이동 회피(무적 0.4초) · 스텔스 전익기',spd:17,shield:90,hull:0x2a2f3a,dark:0x12151c,accent:0x30f0d0};
FRAMES.atlas={name:'아틀라스',role:'모함형',desc:'호위기 +4로 시작 · 최대 26기 · 호위기 화력 1.5배 · 느린 기동',spd:12.5,shield:125,hull:0xb8a888,dark:0x3a3024,accent:0xffa020};
FRAME_COST.phantom=3;FRAME_COST.atlas=5;
const SHIP_EXT={};
SHIP_EXT.phantom=function(tier,wing){const g=new THREE.Group(),{H,D,T,acc}=smat('phantom',wing);g.userData={eng:[],tr:[],mis:[],mz:[],tier,frame:'phantom'};
 const sp=1+(tier-1)*.32,saw=[];const span=2.6*sp,ch=2.2*sp;
 const pts=[[0,ch*1.15],[span,-ch*.35],[span*.86,-ch*.6],[span*.6,-ch*.35],[span*.38,-ch*.62],[0,-ch*.32],[-span*.38,-ch*.62],[-span*.6,-ch*.35],[-span*.86,-ch*.6],[-span,-ch*.35]];
 g.add(mesh(planG(pts,.18*sp,3),H));g.add(mesh(prismG([[ch*1.1,0],[ch*.4,.38*sp],[-ch*.5,.32*sp],[-ch*.6,0]],.9*sp,.06),D,0,.08,0));
 g.add(mesh(planG([[0,.5],[.35,-.2],[0,-.05],[-.35,-.2]].map(p=>[p[0]*sp,p[1]*sp]),.06,1),M.glass,0,.42*sp,-ch*.35));
 for(const s of[-1,1]){g.add(B(span*.9,.04,.08,T,s*span*.45,.12*sp,-ch*.05,0,s*-.42,0));if(tier>=2)finPair(g,[[.5*sp,0],[-.3*sp,.8*sp],[-.7*sp,.8*sp],[-.5*sp,0]],H,.55*sp,.15*sp,ch*.3,.5);
  if(tier>=3){g.add(B(.5*sp,.22*sp,1.4*sp,D,s*span*.42,-.15*sp,0));g.userData.mz.push(V3(s*span*.42,-.15*sp,-.8*sp));}}
 const ne=tier>=4?4:tier>=2?2:1;for(let k=0;k<ne;k++){const x=ne===1?0:(k/(ne-1)-.5)*span*.5;g.add(B(.5*sp,.12*sp,.3,M.black,x,.05,-ch*.32+.1));const d=mesh(GEO.box,glowM(acc,4),x,.05,-ch*.32+.26,0,0,0,[.42*sp,.06*sp,.02]);g.add(d);
  const s=glow(acc,1.6*sp);s.position.set(x,.05,-ch*.32+.5);g.add(s);g.userData.eng.push(s);g.userData.tr.push(V3(x,.05,-ch*.32+.4));}
 g.children.forEach(c=>{if(c.position.z===-ch*.32+.1||c.position.z===-ch*.32+.26)c.position.z*=-1;});g.userData.tr.forEach(v=>v.z*=-1);g.userData.eng.forEach(s=>s.position.z*=-1);
 if(tier>=4){const rg=mesh(GEO.torT,T,0,.1,ch*.55,PI/2,0,0,1.1);g.add(rg);g.userData.ring=rg;}
 g.userData.mz.push(V3(.3,0,-ch),V3(-.3,0,-ch));g.userData.mis=[[-span*.4,-.1,-.4],[span*.4,-.1,-.4],[-span*.25,-.1,-.6],[span*.25,-.1,-.6]];navLights(g,span,.05,-ch*.35);g.scale.setScalar(.85);return g;};
SHIP_EXT.atlas=function(tier,wing){const g=new THREE.Group(),{H,D,T,acc}=smat('atlas',wing);g.userData={eng:[],tr:[],mis:[],mz:[],tier,frame:'atlas'};
 const sp=1+(tier-1)*.3;g.add(mesh(prismG([[2.6*sp,0],[1.6*sp,.6*sp],[-2.2*sp,.7*sp],[-2.6*sp,.3*sp],[-2.6*sp,-.5*sp],[1.6*sp,-.5*sp]],1.5*sp,.1,2),H));
 g.add(B(1*sp,.6*sp,1.4*sp,D,0,.75*sp,.4*sp));g.add(B(.8*sp,.14,.06,M.glass,0,.9*sp,-.3*sp));
 const pods=tier>=3?2:1;for(let r=0;r<pods;r++)for(const s of[-1,1]){const x=s*(1.9+r*1.3)*sp,y=r?.5*sp:-.1;g.add(Cz(.5*sp,.55*sp,3.4*sp,D,x,y,.2,14));g.add(B(.08,.1,3*sp,T,x,y+.52*sp,.2));
  g.add(B((1.2+r*1.3)*sp,.18,.7*sp,H,s*(1+r*.65)*sp,y,.3));const bay=mesh(GEO.box,glowM(0xffd090,2.5),x,y,-1.5*sp,0,0,0,[.6*sp,.4*sp,.05]);g.add(bay);nozzle(g,x,y,1.95*sp,.36*sp,acc);g.userData.mz.push(V3(x,y,-1.7*sp));}
 if(tier>=2)for(const s of[-1,1])g.add(mesh(planG([[0,.6],[1.2,.2],[1.2,-.2],[0,-.4]].map(p=>[s*p[0]*sp,p[1]*sp]),.1,2),H,s*.7*sp,.6*sp,1.2*sp));
 if(tier>=4){g.add(B(3*sp,.1,4*sp,D,0,1.1*sp,.2*sp));for(let k=0;k<6;k++){const l=glow(0xffd080,.5);l.position.set(k%2?-.9*sp:.9*sp,1.2*sp,-1.6*sp+Math.floor(k/2)*1.4*sp);g.add(l);}const rg=mesh(GEO.torT,T,0,0,2.6*sp,0,0,0,1.2*sp);g.add(rg);g.userData.ring=rg;}
 g.userData.mis=[[-1.9*sp,-.1,-1.6],[1.9*sp,-.1,-1.6],[-1.9*sp,.4,-1.6],[1.9*sp,.4,-1.6]];navLights(g,(1.9+(pods-1)*1.3)*sp+.6,-.1,0);g.scale.setScalar(.6);return g;};

/* ---------- 신규 적 ---------- */
ENEMY.hullgun={r:1.7,hp:12,score:350,xp:4,build(){const g=E0(),Mt=bossMat(0x5a5e6a,0xffb060);g.add(Cy(1.2,1.5,1.2,Mt.D,0,0,0,0,0,0,12));const y=new THREE.Group();y.position.y=.9;y.add(B(1.6,.8,1.8,Mt.H));for(const x of[-.3,.3])y.add(Cz(.1,.12,2.2,M.metal,x,.1,1.4,8));g.add(y);g.userData.tur=[y];g.userData.mz.push(V3(0,1,2.6));return g;}};
ENEMY.splitter={r:1.4,hp:8,score:300,xp:4,build(){const g=E0();g.add(mesh(GEO.oct,glowM(0xff9a20,1.6),0,0,0,0,0,0,[.9,1.3,.9]));for(let k=0;k<3;k++){const a=k*TAU/3;g.add(mesh(GEO.oct,M.eDark,Math.cos(a)*.9,Math.sin(a)*.9,0,0,0,a,[.35,.6,.35]));}g.add(glow(0xffa030,3));g.userData.spin.push(g);return g;}};
ENEMY.shard={r:.8,hp:1,score:60,xp:1,build(){const g=E0();g.add(mesh(GEO.oct,glowM(0xffc040,2.4),0,0,0,0,0,0,[.35,.55,.35]));g.add(glow(0xffb040,1.6));return g;}};
ENEMY.shieldDrone={r:1.3,hp:6,score:450,xp:5,build(){const g=E0();g.add(mesh(GEO.ico1,M.eDark,0,0,0,0,0,0,.6));const r=mesh(GEO.torT,glowM(0x40b0ff,3),0,0,0,0,0,0,1.1);g.add(r);g.add(mesh(GEO.sph,glowM(0x60d0ff,3),0,0,.5,0,0,0,.25));g.add(glow(0x40b0ff,3));g.userData.spin.push(r);return g;}};

/* ---------- 신규 중간보스 ---------- */
MIDS.bastion={name:'방공 요새 모듈 바스티온',hp:320,sector:'dread',build(){const g=new THREE.Group(),parts=[],Mt=bossMat(0x5a5e6a,0xffb060);
 g.add(B(12,4,6,Mt.H,0,-2,0,0,0,0,4));g.add(B(8,3,4.5,Mt.D,0,1.4,-.5,0,0,0,4));g.add(B(4,2.4,3,Mt.H,0,4,-1,0,0,0,3));g.add(B(3.6,.2,.06,Mt.G,0,4.6,.52));const core=mesh(GEO.sph,glowM(0xffb060,3),0,4,1,0,0,0,.8);g.add(core);
 for(let k=0;k<4;k++){const t=turretT(Mt,2,.75);t.position.set(-4.5+k*3,1,2.4);g.add(t);parts.push({kind:'gun',obj:t,r:1.5,hp:70});}
 for(const s of[-1,1]){g.add(B(1.6,1.6,2.4,Mt.D,s*6.8,0,0));for(let k=0;k<4;k++)g.add(mesh(GEO.disk,glowM(0xff6030,2.4),s*6.8+(k%2-.5)*.6,(Math.floor(k/2)-.5)*.6,1.22,0,0,0,.2));}
 for(let k=0;k<10;k++){const l=glow(k%2?0xffd080:0xff6040,.7);l.position.set(rnd(-6,6),rnd(-3.5,0),3.05);g.add(l);}parts.push({kind:'core',obj:core,r:2,hp:1});return{g,parts};}};
MIDS.prism={name:'굴절 결정체 프리즘',hp:300,sector:'solar',build(){const g=new THREE.Group(),parts=[];const cm=new THREE.MeshStandardMaterial({color:0xfff0d0,emissive:0xffa040,emissiveIntensity:1.4,metalness:.2,roughness:.05,transparent:true,opacity:.92});
 const core=mesh(GEO.oct,cm,0,0,0,0,0,0,[2.2,3.4,2.2]);g.add(core);g.add(mesh(GEO.oct,glowM(0xffffff,3),0,0,0,0,0,0,[.8,1.2,.8]));const rot=new THREE.Group();g.add(rot);
 [0xff5050,0x50ff80,0x5080ff].forEach((c,k)=>{const a=k*TAU/3,s=new THREE.Group();s.position.set(Math.cos(a)*5,Math.sin(a)*3.2,0);s.add(mesh(GEO.oct,glowM(c,2.2),0,0,0,0,0,0,[.8,1.3,.8]));const ch=glow(c,1.8,0,true);ch.position.z=1;s.add(ch);s.userData={ch};rot.add(s);parts.push({kind:'gun',obj:s,r:1.4,hp:70});});
 g.add(glow(0xffd080,10,.5));g.userData.rot=rot;parts.push({kind:'core',obj:core,r:2.6,hp:1});return{g,parts};}};

/* ---------- 레비아탄급 초거대 전함 (플레이어가 갑판 위를 비행) ---------- */
const LEVI={key:'leviathan',name:'레비아탄급 초거대 전함',sub:'전장 2.4km · 갑판 포대 · 함수 축포',hp:1150,special:'dread',build(){const Mt=bossMat(0x5c606c,0xffb060),Mw=bossMat(0x3e424c,0xffd090),g=new THREE.Group(),i=new THREE.Group(),parts=[];
 i.add(mesh(prismG([[44,-3],[34,0],[-200,0],[-212,-5],[-212,-16],[-150,-20],[24,-15],[40,-7]],46,.4,6),Mt.H));
 for(const s of[-1,1]){i.add(B(4,9,190,Mw.H,s*21,4.5,95,0,0,0,6));i.add(B(.1,.2,186,Mt.G,s*18.9,7.6,95));i.add(B(.1,.2,186,Mt.G,s*18.9,2.6,95));
  for(let z=0;z>-190;z-=24){i.add(B(6,13,8,Mw.D,s*21,6.5,8-z,0,0,0,4));const l=glow(0xff4050,1.4);l.position.set(s*20.5,13.4,8-z);i.add(l);i.add(Cy(.15,.15,6,M.metal,s*21,16,8-z));}}
 for(let z=30;z>-195;z-=5)for(let k=0;k<3;k++){const w=rnd(1.5,5),h=rnd(.3,1.6),d=rnd(1.5,4);i.add(B(+w.toFixed(1),+h.toFixed(1),+d.toFixed(1),Math.random()<.5?Mt.D:Mw.H,rnd(-17,17),h/2,-z+rnd(-2,2)));}
 for(let z=20;z>-180;z-=10)for(const s of[-1,1]){const l=glow(0xffc070,.9);l.position.set(s*16.5,.2,-z);i.add(l);}
 const br=new THREE.Group();br.position.set(0,0,118);br.add(B(18,9,22,Mt.H,0,4.5,0,0,0,0,4));br.add(B(13,8,15,Mw.H,0,13,2,0,0,0,4));br.add(B(9,6,9,Mt.H,0,20,3,0,0,0,3));
 br.add(B(8.6,.5,.1,Mt.G,0,21,-1.6));br.add(B(12.4,.4,.1,Mt.G,0,15,-5.6));for(let k=0;k<5;k++)br.add(Cy(.12,.12,7+k*1.5,M.metal,-3+k*1.5,27+k*.7,4));i.add(br);
 const core=mesh(GEO.sph,glowM(0xff5030,3.2),0,12,106.5,0,0,0,2);i.add(core);i.add(mesh(GEO.torT,Mt.G,0,12,106.4,0,0,0,2.6));
 [[8,20],[-8,20],[8,-2],[-8,-2]].forEach(([x,z])=>{i.add(Cy(2.6,3.2,4,Mw.D,x,2,-z,0,0,0,16));const t=turretT(Mt,3,1.9);t.position.set(x,4,-z);t.rotation.y=PI;i.add(t);parts.push({kind:'turret',obj:t,r:3,hp:150});});
 for(const s of[-1,1]){const f=turretT(Mt,2,.9);i.add(Cy(1.3,1.6,4,Mw.D,s*10,2,32));f.position.set(s*10,4,32);f.rotation.y=PI;i.add(f);parts.push({kind:'flak',obj:f,r:2.5,hp:90});}
 for(const s of[-1,1]){const d=new THREE.Group();d.position.set(s*7,5,60);d.add(Cy(3,3.4,1.6,Mw.D));d.add(Cy(1,1.2,5,Mw.D,0,-3,0));d.add(mesh(GEO.sph,new THREE.MeshStandardMaterial({color:0x2060ff,emissive:0x3080ff,emissiveIntensity:1.8,transparent:true,opacity:.8}),0,1,0,0,0,0,[2.6,2.6,2.6]));const ch=glow(0x60a0ff,4,0,true);ch.position.y=3.2;d.add(ch);d.userData={ch};i.add(d);parts.push({kind:'dome',obj:d,r:3,hp:140});}
 i.add(Cz(1.6,2.2,16,Mw.D,0,-8,-36,20));for(let k=0;k<6;k++)i.add(mesh(GEO.torT,Mt.G,0,-8,-30-k*2.2,0,0,0,2.3));const mc=glow(0xffc060,3,0,true);mc.position.set(0,-8,-45);i.add(mc);
 for(const x of[-14,-7,0,7,14])for(const y of[-12,-4]){const e=glow(0xffa040,7);e.position.set(x,y,214);i.add(e);}
 parts.push({kind:'core',obj:core,r:3.4,hp:1});i.rotation.y=PI;g.add(i);g.userData={inner:i,mc};return{g,parts,front:44};}};
/* ---------- 아스트레아 항성 채굴 요새 ---------- */
const ASTREA={key:'astrea',name:'아스트레아 항성 채굴 요새',sub:'반사경 6기 · 집속 태양광',hp:1300,special:'solar',build(){const Mt=bossMat(0x8a8070,0xffc040),g=new THREE.Group(),parts=[];
 const lens=mesh(GEO.sph,new THREE.MeshStandardMaterial({color:0xfff4d0,emissive:0xffb030,emissiveIntensity:2.2,metalness:.1,roughness:.05}),0,0,0,0,0,0,[3,3,1.2]);g.add(lens);g.add(mesh(GEO.torT,Mt.H,0,0,0,0,0,0,3.6));g.add(mesh(GEO.torT,Mt.G,0,0,.4,0,0,0,4.4));
 const ring=new THREE.Group();g.add(ring);const rx=9.5,ry=5.6;for(let k=0;k<24;k++){const a=k/24*TAU;ring.add(B(2.4,.8,.9,Mt.H,Math.cos(a)*rx,Math.sin(a)*ry,0,0,0,Math.atan2(Math.sin(a)*rx,Math.cos(a)*ry)+PI/2,3));}
 for(let k=0;k<6;k++){const a=k/6*TAU+PI/6,m=new THREE.Group();m.position.set(Math.cos(a)*rx,Math.sin(a)*ry,1.2);m.add(B(.5,.5,1.4,Mt.D,0,0,-.6));const pan=mesh(new THREE.CircleGeometry(1.8,6),new THREE.MeshStandardMaterial({color:0xffffff,metalness:1,roughness:.02,emissive:0xffa030,emissiveIntensity:.6,side:THREE.DoubleSide}),0,0,.2);m.add(pan);
  const ch=glow(0xffe080,3,0,true);ch.position.z=.6;m.add(ch);m.userData={ch};ring.add(m);parts.push({kind:'mirror',obj:m,r:2.2,hp:110});}
 for(let k=0;k<3;k++){const s=mesh(GEO.box,Mt.D,0,0,-3-k*2,0,0,k*PI/3,[24,.6,.6]);g.add(s);}const gl=glow(0xffd060,26,.6,true);gl.position.z=-4;g.add(gl);
 const mc=glow(0xffffff,2,0,true);mc.position.z=1.6;g.add(mc);parts.push({kind:'core',obj:lens,r:3.2,hp:1});g.userData={ring,mc,gl};return{g,parts,front:2};}};
const SPECIAL_BOSSES={leviathan:LEVI,astrea:ASTREA};

/* ---------- 거함 갑판 모듈 (거함 강습 스테이지 배경) ---------- */
function deckModule(){const Mt=bossMat(0x565a66,0xffb060),Mw=bossMat(0x3a3e48,0xffd090),g=new THREE.Group();g.add(B(62,2,40,Mt.H,0,-11,0,0,0,0,6));
 for(const s of[-1,1]){g.add(B(4,8,40,Mw.H,s*22,-6,0,0,0,0,5));g.add(B(.1,.2,40,Mt.G,s*19.9,-3.5,0));if(Math.random()<.5){const h=rnd(10,22);g.add(B(7,h,8,Mw.D,s*23,-10+h/2,rnd(-14,14),0,0,0,4));const l=glow(0xff4050,1.2);l.position.set(s*22.5,-9.6+h,0);g.add(l);}}
 for(let k=0;k<26;k++){const w=rnd(1.5,6),h=rnd(.3,1.8),d=rnd(1.5,5);g.add(B(+w.toFixed(1),+h.toFixed(1),+d.toFixed(1),Math.random()<.5?Mt.D:Mw.H,rnd(-18,18),-10+h/2,rnd(-19,19)));}
 for(let z=-18;z<20;z+=9)for(const s of[-1,1]){const l=glow(0xffc070,.8);l.position.set(s*17,-9.8,z);g.add(l);}
 if(Math.random()<.4){g.add(B(30,.15,.6,glowM(0xffb040,2.6),0,-9.9,rnd(-15,15)));}return g;}
