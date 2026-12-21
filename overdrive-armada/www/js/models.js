/* 오버드라이브 아마다 — 모델: 플레이어 기체, 적, 중간보스, 보스 전함 */
'use strict';
const FRAMES={
 falcon:{name:'팔콘',role:'균형형',desc:'표준 실드 · 표준 기동 · 날개 미사일 탑재',spd:15,shield:100,hull:0xdfe5f0,dark:0x2b3246,accent:0x3fd8ff},
 lancer:{name:'랜서',role:'고기동형',desc:'빠른 기동 · 낮은 실드 · 전진익 고속 요격기',spd:18.5,shield:80,hull:0xf1f1f4,dark:0x3a1e2a,accent:0xff4468},
 titan:{name:'타이탄',role:'중장갑형',desc:'두꺼운 실드 · 느린 기동 · 쌍동체 중폭격기',spd:12.5,shield:140,hull:0x9aa2b2,dark:0x23252b,accent:0xffa23a},
};
const TIER_NAME=['인터셉터','프리깃','순양함','드레드노트'];
const shipMats={};
function smat(frame,wing){const k=frame+(wing?'w':'');if(shipMats[k])return shipMats[k];const F=FRAMES[frame];const acc=wing?0xffb43a:F.accent;
 return shipMats[k]={H:hullMat(wing?0xe8c070:F.hull,TX_SHIP,{em:acc,ei:1.8,m:.7,r:.32}),D:hullMat(wing?0x3a2c18:F.dark,TX_SHIP,{m:.7,r:.45}),T:glowM(acc,3.2),acc};}
function nozzle(g,x,y,z,r,acc){g.add(Cz(r*1.05,r*.82,r*1.7,M.metal,x,y,z,18));g.add(Cz(r*.7,r*.92,r*.5,M.black,x,y,z+r*.65,18));
 const d=mesh(GEO.disk,glowM(acc,4),x,y,z+r*.86,0,0,0,r*.72);g.add(d);
 const s=glow(acc,r*7);s.position.set(x,y,z+r*1.3);const c=glow(0xffffff,r*2.6);c.position.copy(s.position);g.add(s,c);g.userData.eng.push(s,c);g.userData.tr.push(V3(x,y,z+r*1.2));}
function wingPair(g,pts,thick,mat,x,y,z,rz=0){const L=pts.map(p=>[-p[0],p[1]]);g.add(mesh(planG(pts,thick),mat,x,y,z,0,0,rz));g.add(mesh(planG(L,thick),mat,-x,y,z,0,0,-rz));}
function finPair(g,prof,mat,x,y,z,rz){g.add(mesh(prismG(prof,.06,.02),mat,x,y,z,0,0,-rz));g.add(mesh(prismG(prof,.06,.02),mat,-x,y,z,0,0,rz));}
function navLights(g,x,y,z){const r=glow(0xff2030,.7,1,true),gr=glow(0x30ff70,.7,1,true);r.position.set(-x,y,z);gr.position.set(x,y,z);g.add(r,gr);g.userData.nav=[r,gr];}

function buildShip(frame,tier,wing=false){if(typeof SHIP_EXT!=='undefined'&&SHIP_EXT[frame])return SHIP_EXT[frame](tier,wing);
 const g=new THREE.Group(),{H,D,T,acc}=smat(frame,wing);g.userData={eng:[],tr:[],mis:[],mz:[],tier,frame};
 const L=frame==='lancer',Ti=frame==='titan';
 if(tier===1){
  const nose=L?3.3:Ti?2.2:2.7;
  g.add(mesh(prismG([[nose,.02],[nose-1.1,.2],[.6,.4],[-.6,.44],[-1.7,.32],[-1.95,.12],[-1.95,-.22],[-1.2,-.32],[.6,-.28],[nose-.9,-.12]],Ti?1.1:.78,.06),H));
  g.add(mesh(GEO.sph,M.glass,0,.44,-.6,0,0,0,[.25,.2,.8]));g.add(B(.05,.05,1.2,D,0,.62,-.55));
  for(const s of[-1,1]){g.add(B(.3,.34,1.1,D,s*(Ti?.66:.5),-.05,.15));g.add(B(.24,.26,.03,M.black,s*(Ti?.66:.5),-.05,-.41));}
  if(L)wingPair(g,[[0,.45],[2.3,1.0],[2.3,.62],[0,-1.05]],.09,H,.35,-.06,.4);
  else if(Ti)wingPair(g,[[0,.75],[2.7,.45],[2.7,-.25],[0,-.6]],.11,H,.5,-.08,.3);
  else wingPair(g,[[0,.9],[2.3,-.55],[2.3,-.95],[0,-.9]],.09,H,.35,-.06,.35);
  const tip=L?2.65:Ti?3.2:2.65,tz=L?-.4:Ti?.3:1.0;
  for(const s of[-1,1]){g.add(B(.08,.1,.5,T,s*tip,-.05,tz));g.add(Cz(.07,.07,.9,D,s*(tip*.55),-.22,tz*.5+.3));g.add(mesh(GEO.cone,M.eGlow,s*(tip*.55),-.22,tz*.5-.18,-PI/2,0,0,[.07,.18,.07]));}
  finPair(g,[[.5,0],[-.4,.78],[-.8,.78],[-.62,0]],H,.38,.3,1.35,.32);
  for(const s of[-1,1]){g.add(Cz(.04,.04,.75,M.metal,s*.28,-.14,-1.75));g.userData.mz.push(V3(s*.28,-.14,-2.1));}
  if(Ti){for(const s of[-1,1]){g.add(Cz(.24,.28,3,D,s*1.35,-.05,.5));nozzle(g,s*1.35,-.05,2.15,.26,acc);}}else nozzle(g,0,.03,2.15,.3,acc);
  navLights(g,tip+.05,-.02,tz);g.userData.mis=[[-1.3,-.22,.2],[1.3,-.22,.2]];g.scale.setScalar(.8);
 }else if(tier===2){
  const nose=L?4:Ti?2.8:3.4;
  g.add(mesh(prismG([[nose,.02],[nose-1.4,.24],[.8,.5],[-.8,.56],[-2.2,.42],[-2.5,.15],[-2.5,-.3],[-1.6,-.42],[.8,-.36],[nose-1.1,-.14]],Ti?1.3:.95,.08),H));
  g.add(mesh(GEO.sph,M.glass,0,.56,-.95,0,0,0,[.3,.24,1]));g.add(B(.5,.18,2.4,D,0,.62,.6));g.add(B(.12,.06,2.2,T,0,.72,.6));
  for(const s of[-1,1]){g.add(B(.38,.42,1.5,D,s*(Ti?.78:.62),-.06,.2));g.add(B(.3,.32,.03,M.black,s*(Ti?.78:.62),-.06,-.56));}
  if(L){wingPair(g,[[0,.5],[2.9,1.3],[2.9,.9],[0,-1.3]],.11,H,.45,-.06,.6);for(const s of[-1,1]){g.add(Cz(.07,.09,3.4,M.metal,s*1.7,-.2,-.2));g.userData.mz.push(V3(s*1.7,-.2,-1.9));}}
  else if(Ti){wingPair(g,[[0,.9],[3.2,.55],[3.2,-.3],[0,-.7]],.13,H,.6,-.08,.4);wingPair(g,[[0,.4],[1.1,.05],[1.1,-.2],[0,-.3]],.08,D,.5,.1,-1.3);}
  else{wingPair(g,[[0,1.2],[2.9,-.7],[2.9,-1.15],[0,-1.1]],.11,H,.45,-.06,.6);wingPair(g,[[0,.35],[1.0,-.1],[1.0,-.35],[0,-.4]],.07,H,.4,.08,-1.5);}
  const tip=L?3.35:Ti?3.8:3.35,tz=L?-.5:Ti?.25:1.35;
  for(const s of[-1,1]){g.add(Cz(.22,.22,1.9,D,s*1.45,-.08,.4));g.add(B(.08,.05,1.5,T,s*1.45,.15,.4));g.add(Cz(.05,.05,1.1,M.metal,s*1.45,-.08,-1.0));g.userData.mz.push(V3(s*1.45,-.08,-1.6));g.add(B(.09,.11,.6,T,s*tip,-.04,tz));}
  finPair(g,[[.6,0],[-.5,.95],[-1,.95],[-.8,0]],H,.45,.36,1.8,.3);
  for(const s of[-1,1])g.userData.mz.push(V3(s*.3,-.14,-2.4));
  if(Ti){for(const s of[-1,1]){g.add(Cz(.3,.34,3.6,D,s*1.6,-.05,.7));nozzle(g,s*1.6,-.05,2.6,.3,acc);}nozzle(g,0,0,2.6,.26,acc);}else{nozzle(g,.4,.02,2.65,.3,acc);nozzle(g,-.4,.02,2.65,.3,acc);}
  navLights(g,tip+.05,-.02,tz);g.userData.mis=[[-1.45,-.08,-.5],[1.45,-.08,-.5]];g.scale.setScalar(.82);
 }else if(tier===3){
  g.add(mesh(prismG([[3.6,.05],[2.2,.5],[.4,.75],[-2.6,.75],[-3.1,.4],[-3.1,-.4],[-2.4,-.6],[1.8,-.5]],1.7,.1),H));
  g.add(B(1.0,.55,3,D,0,.95,.3));g.add(B(.8,.14,.08,M.glass,0,1.1,-1.22));g.add(B(.12,.06,4.4,T,0,.79,-.2));
  g.add(Cy(.03,.03,1.2,M.metal,.25,1.75,.8));g.add(Cy(.02,.02,.8,M.metal,-.25,1.6,1.1));
  const span=L?3.4:Ti?3.9:3.6;
  if(L)wingPair(g,[[0,.6],[span,1.6],[span,1.15],[0,-1.6]],.13,H,.8,-.1,.9);
  else if(Ti)wingPair(g,[[0,1.1],[span,.6],[span,-.4],[0,-1]],.15,H,.85,-.1,.6);
  else wingPair(g,[[0,1.4],[span,-.9],[span,-1.4],[0,-1.4]],.13,H,.8,-.1,.9);
  for(const s of[-1,1]){g.add(B(.62,.5,2.6,D,s*1.25,.25,.1));g.add(B(.06,.06,2.4,T,s*1.57,.3,.1));
   for(const k of[-.15,.15]){g.add(Cz(.07,.07,.7,M.metal,s*1.25+k,.4,-1.35));g.add(mesh(GEO.cone,M.eGlow,s*1.25+k,.4,-1.75,-PI/2,0,0,[.07,.2,.07]));}
   g.add(B(.1,.12,.7,T,s*(span+.8),-.06,L?-.2:Ti?.4:1.6));g.userData.mz.push(V3(s*.5,-.2,-3.2),V3(s*1.25,.25,-1.3));}
  finPair(g,[[.8,0],[-.6,1.2],[-1.2,1.2],[-1,0]],H,.62,.6,2.2,.25);
  if(Ti){for(const s of[-1,1]){g.add(Cz(.36,.4,4.4,D,s*2,-.1,.8));nozzle(g,s*2,-.1,3.1,.34,acc);}}
  for(const x of[-.5,.5])for(const y of[-.2,.22])nozzle(g,x,y,3.15,.22,acc);
  navLights(g,span+.85,-.05,L?-.2:Ti?.4:1.6);g.userData.mis=[[-1.25,.4,-1.8],[1.25,.4,-1.8]];g.scale.setScalar(.82);
 }else{
  g.add(mesh(prismG([[4.6,.1],[3,.6],[1,.8],[-3,.8],[-3.6,.5],[-3.6,-.5],[-2.8,-.7],[2.6,-.6]],2.4,.12),H));
  g.add(mesh(prismG([[2.6,0],[1.6,.6],[-2.6,.6],[-2.8,0]],1.6,.08),D,0,.8,.3));
  g.add(B(.7,.9,1.1,H,0,1.75,1.3));g.add(B(.62,.16,.06,M.glass,0,2.0,.74));g.add(Cy(.03,.03,1.4,M.metal,.2,2.8,1.5));g.add(Cy(.03,.03,1,M.metal,-.2,2.6,1.6));
  for(const z of[-1.2,.1]){const t=new THREE.Group();t.position.set(0,1.45,z);t.add(Cy(.38,.45,.3,D,0,0,0,0,0,0,16));t.add(B(.7,.32,.8,H,0,.22,0));for(const bx of[-.14,.14])t.add(Cz(.06,.06,1.3,M.metal,bx,.24,-.9));g.add(t);}
  g.add(Cz(.35,.45,2.2,D,0,-.35,-3.6,18));for(let i=0;i<4;i++)g.add(mesh(GEO.torT,T,0,-.35,-2.8-i*.42,0,0,0,.44));g.userData.mega=V3(0,-.35,-4.8);
  const span=L?3.8:Ti?4.3:4;
  if(L)wingPair(g,[[0,.7],[span,1.9],[span,1.4],[0,-1.9]],.15,H,1.1,-.12,1.3);
  else if(Ti)wingPair(g,[[0,1.3],[span,.7],[span,-.5],[0,-1.2]],.17,H,1.1,-.12,1);
  else wingPair(g,[[0,1.6],[span,-1.1],[span,-1.6],[0,-1.6]],.15,H,1.1,-.12,1.3);
  for(const s of[-1,1]){g.add(B(.8,.6,3.4,D,s*1.6,.2,.4));g.add(B(.06,.08,3.2,T,s*2.02,.25,.4));for(const k of[-.2,0,.2]){g.add(Cz(.07,.07,.8,M.metal,s*1.6+k,.4,-1.5));g.add(mesh(GEO.cone,M.eGlow,s*1.6+k,.4,-1.95,-PI/2,0,0,[.07,.2,.07]));}
   g.add(B(.12,.14,.8,T,s*(span+1.1),-.1,L?-.2:Ti?.6:2));g.add(B(.05,.06,4.6,T,s*1.22,0,.2));g.userData.mz.push(V3(s*.6,-.2,-4.2),V3(s*1.6,.2,-1.6));}
  finPair(g,[[1,0],[-.8,1.5],[-1.5,1.5],[-1.2,0]],H,.85,.8,2.6,.22);
  g.add(B(2.4,1,.7,D,0,0,3.4));
  for(const x of[-.75,0,.75])for(const y of[-.22,.25])nozzle(g,x,y,3.85,.24,acc);
  if(Ti)for(const s of[-1,1]){g.add(Cz(.4,.45,5,D,s*2.3,-.1,1.2));nozzle(g,s*2.3,-.1,3.8,.38,acc);}
  const rg=mesh(GEO.torT,T,0,0,4.1,0,0,0,1.6);g.add(rg);g.userData.ring=rg;
  navLights(g,span+1.15,-.1,L?-.2:Ti?.6:2);g.userData.mis=[[-1.6,.4,-2],[1.6,.4,-2],[-1.4,.4,-2],[1.4,.4,-2]];g.scale.setScalar(.82);
 }
 return g;}

/* ---------- 적 (앞=+z, 플레이어를 향함) ---------- */
function flip(inner){const g=new THREE.Group();inner.rotation.y=PI;g.add(inner);g.userData=inner.userData;g.userData.inner=inner;return g;}
function E0(){const g=new THREE.Group();g.userData={mz:[],spin:[]};return g;}
const ENEMY={
 drone:{r:1.3,hp:2,score:100,xp:2,build(){const g=E0();g.add(mesh(GEO.oct,M.eHull,0,0,0,0,0,0,[.62,.62,.9]));const rot=new THREE.Group();for(let i=0;i<3;i++)rot.add(B(.14,.06,1.5,M.eArm,0,0,0,0,0,i*PI/3*2+PI/2));
  rot.children.forEach((b,i)=>{b.rotation.set(0,0,0);b.position.set(Math.cos(i*TAU/3)*.75,Math.sin(i*TAU/3)*.75,0);b.rotation.z=i*TAU/3;b.scale.set(1,1,1);});rot.add(mesh(GEO.torT,M.eGlow,0,0,0,0,0,0,.95));g.add(rot);g.userData.spin.push(rot);
  g.add(mesh(GEO.sph,M.eGlow,0,0,.55,0,0,0,.24));const s=glow(0xff2a6a,2.2);s.position.z=.6;g.add(s);return g;}},
 interceptor:{r:1.2,hp:2,score:120,xp:2,build(){const i=E0();i.add(mesh(prismG([[1.5,0],[.4,.16],[-.8,.14],[-1.05,0],[-.8,-.14],[.4,-.12]],.42,.04),M.eHull));
  wingPair(i,[[0,.2],[1.3,.75],[1.3,.5],[0,-.6]],.06,M.eArm,.15,0,.1);for(const s of[-1,1]){const w=glow(0xff3a8a,.8);w.position.set(s*1.45,0,-.6);i.add(w);}const e=glow(0xff4a9a,1.6);e.position.z=1.2;i.add(e);i.add(mesh(GEO.sph,M.eGlow,0,.14,-.3,0,0,0,[.12,.08,.25]));return flip(i);}},
 fighter:{r:1.5,hp:5,score:250,xp:5,build(){const i=E0();i.add(mesh(prismG([[2,0],[.8,.22],[-1,.28],[-1.5,.1],[-1.5,-.2],[-.6,-.26],[1,-.18]],.6,.05),M.eHull));
  wingPair(i,[[0,.9],[2,-.7],[2,-1],[0,-.9]],.08,M.eArm,.25,0,.4);for(const s of[-1,1]){i.add(B(.07,.1,1.1,M.eGlow,s*2.2,0,.9));i.add(Cz(.05,.05,.8,M.metal,s*.32,-.12,-1.6));}
  i.add(mesh(GEO.sph,M.eGlow,0,.28,-.4,0,0,0,[.18,.12,.4]));const e=glow(0xff3a8a,1.9);e.position.z=1.8;i.add(e);i.userData.mz.push(V3(0,-.1,-2.1));return flip(i);}},
 bomber:{r:2.4,hp:14,score:600,xp:8,build(){const i=E0();i.add(mesh(planG([[0,1.6],[3.2,-.5],[3.2,-1.1],[1.3,-.7],[0,-1.2],[-1.3,-.7],[-3.2,-1.1],[-3.2,-.5]],.4,3),M.eHull));
  i.add(mesh(prismG([[1.8,0],[.8,.5],[-1,.55],[-1.4,0]],1.1,.08),M.eDark,0,.2,-.2));i.add(B(1,.1,1.2,M.eOrange,0,-.26,0));for(const x of[-1.6,-.6,.6,1.6]){const e=glow(0xff6a20,1.5);e.position.set(x,0,1.2);i.add(e);}
  for(const s of[-1,1])i.add(B(.1,.12,.8,M.eGlow,s*3.15,0,-.8));i.userData.mz.push(V3(0,-.3,0));return flip(i);}},
 sniper:{r:1.3,hp:6,score:400,xp:6,build(){const i=E0();i.add(Cz(.32,.42,2.4,M.eHull,0,0,0,8));i.add(Cz(.08,.1,4.2,M.metal,0,0,-3.2,8));for(let k=0;k<3;k++)i.add(mesh(GEO.tor,M.eGlow,0,0,-1.6-k*.6,0,0,0,.2));
  finPair(i,[[.4,0],[-.6,.9],[-1,.9],[-.8,0]],M.eArm,.2,.2,.5,.6);const sc=glow(0xff2050,1.2,1,true);sc.position.z=-5.4;i.add(sc);i.userData.scope=sc;i.userData.mz.push(V3(0,0,-5.4));const e=glow(0xff4a8a,1.4);e.position.z=1.4;i.add(e);return flip(i);}},
 gunship:{r:2.6,hp:30,score:1200,xp:15,build(){const i=E0();i.add(mesh(prismG([[2.4,0],[1.4,.5],[-1.7,.55],[-1.9,.2],[-1.9,-.45],[1.4,-.45]],2.4,.1,3),M.eHull));i.add(B(1.2,.6,1.4,M.eDark,0,.75,.3));i.add(B(1,.1,.06,M.eGlow,0,.9,-.4));
  i.add(B(5,.14,1.3,M.eArm,0,0,.6));for(const s of[-1,1]){i.add(Cz(.28,.32,2.4,M.eDark,s*1.55,0,-.8,12));i.add(mesh(GEO.sph,M.eGlow,s*1.55,0,-2.05,0,0,0,.2));i.userData.mz.push(V3(s*1.55,0,-2.1));i.add(B(.12,.16,1.3,M.eGlow,s*2.5,0,.6));const e=glow(0xff3a6a,2.2);e.position.set(s*.7,0,2);i.add(e);}return flip(i);}},
 frigate:{r:2.8,hp:60,score:2000,xp:22,build(){const i=E0();i.add(mesh(prismG([[3.6,0],[2.4,.7],[-3,.8],[-3.3,.3],[-3.3,-.6],[2.4,-.6]],2.4,.12,3),M.eHull));
  i.add(B(1.2,.9,1.6,M.eDark,0,1.1,1));i.add(B(1,.12,.06,M.eGlow,0,1.3,.2));i.add(Cy(.03,.03,1.2,M.metal,.3,2,1.3));i.userData.tur=[];
  for(const z of[-1.6,.0]){const t=new THREE.Group();t.position.set(0,.95,z);t.add(Cy(.45,.55,.3,M.eDark));const h=new THREE.Group();h.position.y=.25;h.add(B(.8,.35,.9,M.eArm));for(const bx of[-.15,.15])h.add(Cz(.06,.06,1.2,M.metal,bx,.05,.8));t.add(h);i.add(t);i.userData.tur.push(h);}
  for(const s of[-1,1]){i.add(B(.4,1,4.6,M.eDark,s*1.35,0,0));i.add(B(.06,.08,4.4,M.eGlow,s*1.57,.2,0));const e=glow(0xff3a6a,2.4);e.position.set(s*.7,0,3.6);i.add(e);}i.userData.mz.push(V3(0,1.2,-2.6),V3(0,1.2,-1));return flip(i);}},
 kami:{r:1.2,hp:3,score:150,xp:3,build(){const g=E0();g.add(mesh(GEO.ico,M.eOrange,0,0,0,0,0,0,.72));const sp=[[1,0,0,0,0,-PI/2],[-1,0,0,0,0,PI/2],[0,1,0,0,0,0],[0,-1,0,PI,0,0],[0,0,1,PI/2,0,0],[0,0,-1,-PI/2,0,0]];
  for(const s of sp)g.add(mesh(GEO.cone,M.eDark,s[0]*.82,s[1]*.82,s[2]*.82,s[3],s[4],s[5],[.17,.75,.17]));g.add(glow(0xff7a20,3.2));return g;}},
 mine:{r:1,hp:4,score:80,xp:1,build(){const g=E0();g.add(mesh(GEO.ico1,M.eDark,0,0,0,0,0,0,.6));for(let k=0;k<8;k++){rndDir(_v);const c=mesh(GEO.cone,M.metal,_v.x*.6,_v.y*.6,_v.z*.6,0,0,0,[.08,.4,.08]);c.lookAt(_v.x*2,_v.y*2,_v.z*2);c.rotateX(PI/2);g.add(c);}
  const l=glow(0xff2040,1.6,1,true);g.add(l);g.userData.blink=l;return g;}},
 rock:{r:2.6,hp:16,score:150,xp:2,build(){const g=E0();const s=rnd(1.8,2.6);g.add(mesh(GEO.rock,M.rock,0,0,0,rnd(0,3),rnd(0,3),0,[s,s*rnd(.7,1),s*rnd(.8,1.1)]));g.userData.spin.push(g.children[0]);return g;}},
 rockgun:{r:2.6,hp:22,score:500,xp:6,build(){const g=E0();g.add(mesh(GEO.rock,M.rockHot,0,0,0,0,0,0,[2.2,1.8,2]));const t=new THREE.Group();t.position.set(0,1.4,.6);t.add(Cy(.4,.5,.4,M.eDark));t.add(Cz(.08,.08,1.4,M.metal,0,.1,.7));t.add(mesh(GEO.sph,M.eGlow,0,.1,1.4,0,0,0,.18));g.add(t);g.userData.mz.push(V3(0,1.5,2));return g;}},
};

/* ---------- 중간 보스 ---------- */
const MIDS={
 cruiser:{name:'강습 순양함 바실리스크',hp:260,build(){const g=new THREE.Group(),parts=[];
  g.add(mesh(prismG([[8,0],[6.5,1.1],[-6.5,1.3],[-8,.6],[-8,-.9],[6.5,-1.1]],3.4,.15,4),M.eHull,0,0,0,0,PI/2,0));
  g.add(B(9,1.2,2.4,M.eDark,0,1.6,-.3,0,0,0,4));g.add(B(3,1.2,1.8,M.eHull,-1,2.6,-.3,0,0,0,4));g.add(B(2.6,.15,.06,M.eGlow,-1,2.9,.6));
  for(let k=0;k<3;k++)g.add(Cy(.04,.04,1.6,M.metal,-1.6+k*.6,3.6,-.4));
  g.add(B(15,.12,.1,M.eGlow,0,-.3,1.75));for(const x of[-7.5,7.5]){const e=glow(0xff4a7a,3.4);e.position.set(x*1.07,0,0);g.add(e);}
  for(let k=0;k<6;k++){const t=new THREE.Group();t.position.set(-6.2+k*2.48,.4,1.7);t.add(B(1.1,.9,.6,M.eArm));for(const by of[-.18,.18])t.add(Cz(.09,.09,1.2,M.metal,0,by,.7));const ch=glow(0xff3060,1.4,0,true);ch.position.z=1.4;t.add(ch);t.userData={ch};g.add(t);
   parts.push({kind:'gun',obj:t,r:1.3,hp:40});}
  parts.push({kind:'core',obj:g.children[2],r:2.6,hp:1});return{g,parts};}},
 ace:{name:'에이스 편대장 레이스',hp:200,build(){const i=E0(),parts=[];i.add(mesh(prismG([[3.4,0],[1.6,.4],[-1.8,.5],[-2.6,.2],[-2.6,-.3],[-1,-.45],[2,-.3]],1.1,.08),M.eHull));
  wingPair(i,[[0,1.4],[3.6,-1.4],[3.6,-2],[1,-1.3],[0,-1.6]],.12,M.eArm,.4,0,.3);for(const s of[-1,1]){i.add(B(.1,.12,1.6,M.eViolet,s*3.9,0,1.8));i.add(Cz(.3,.36,2.4,M.eDark,s*1.3,0,.8));const e=glow(0xb04aff,2.6);e.position.set(s*1.3,0,2.2);i.add(e);}
  i.add(mesh(GEO.sph,M.eViolet,0,.45,-.8,0,0,0,[.28,.2,.7]));const g=flip(i);g.scale.setScalar(1.6);parts.push({kind:'core',obj:i,r:2.6,hp:1});return{g,parts};}},
 beamer:{name:'광선 포함 할로',hp:240,build(){const g=new THREE.Group(),parts=[];g.add(mesh(GEO.ico1,M.eHull,0,0,0,0,0,0,2.2));const eye=mesh(GEO.sph,M.eViolet,0,0,1.9,0,0,0,.9);g.add(eye);
  const rot=new THREE.Group();g.add(rot);for(let k=0;k<3;k++){const a=k*TAU/3,arm=new THREE.Group();arm.rotation.z=a;arm.add(B(5,.6,.8,M.eDark,3.4,0,0,0,0,0,3));arm.add(B(4.6,.08,.1,M.eViolet,3.4,0,.45));const em=mesh(GEO.sph,M.eViolet,6,0,.3,0,0,0,.5);arm.add(em);rot.add(arm);}
  g.add(mesh(GEO.torT,M.eViolet,0,0,.8,0,0,0,3));const gl=glow(0xb04aff,7);gl.position.z=2.6;g.add(gl);g.userData.rot=rot;parts.push({kind:'core',obj:eye,r:2.6,hp:1});return{g,parts};}},
};

/* ---------- 보스 전함 ---------- */
function bossMat(color,em){return{H:hullMat(color,TX_CAP,{em,ei:1.6,m:.7,r:.38}),D:hullMat(0x2a2a32,TX_CAP,{m:.7,r:.5}),G:glowM(em,3)};}
function turretT(Mt,barrels=3,size=1){const t=new THREE.Group(),y=new THREE.Group();t.add(Cy(1.1*size,1.3*size,.5*size,Mt.D,0,0,0,0,0,0,18));y.position.y=.5*size;y.add(B(2*size,.9*size,2.4*size,Mt.H,0,0,-.2*size));
 for(let k=0;k<barrels;k++){const x=(k-(barrels-1)/2)*.42*size;y.add(Cz(.13*size,.16*size,3.2*size,M.metal,x,.05,1.8*size,10));}const ch=glow(0xff4a30,2.2*size,0,true);ch.position.set(0,.05,3.6*size);y.add(ch);t.add(y);t.userData={yaw:y,ch};return t;}
const BOSSES=[
 {key:'helios',name:'헬리오스급 전함',sub:'주포 3연장 · 프로우 메가캐논',hp:900,build(){const Mt=bossMat(0x6a6e7c,0xffb060),g=new THREE.Group(),i=new THREE.Group(),parts=[];
  i.add(mesh(prismG([[22,0],[17,1.4],[-18,1.8],[-21,1.3],[-21,-1.6],[-14,-2.4],[15,-1.8]],8,.25,4),Mt.H));
  i.add(mesh(prismG([[16,0],[14,1.2],[-16,1.2],[-17,0]],5.4,.15,4),Mt.D,0,1.8,0));
  i.add(mesh(prismG([[6,0],[4.5,1.4],[-6,1.4],[-6.5,0]],3.6,.12,4),Mt.H,0,3,4));
  i.add(mesh(prismG([[2.6,0],[1.8,1.3],[-2.6,1.4],[-2.8,0]],2.4,.1,4),Mt.H,0,4.4,5));i.add(B(2.2,.22,.06,Mt.G,0,5.2,2.55));i.add(B(1.6,.18,.06,Mt.G,0,4.3,-2.1));
  for(let k=0;k<4;k++)i.add(Cy(.05,.05,2.4+k*.4,M.metal,-.8+k*.5,6.8+k*.2,5.5+k*.3));i.add(mesh(GEO.sph,Mt.D,0,6.1,6.2,0,0,0,.6));
  for(const s of[-1,1]){i.add(B(.7,2.2,32,Mt.D,s*4.15,0,0,0,0,0,4));i.add(B(.08,.1,30,Mt.G,s*4.52,.5,0));i.add(B(.08,.1,26,Mt.G,s*4.52,-.6,1));for(let z=-12;z<14;z+=3.5)i.add(B(.5,.6,1.6,Mt.H,s*4.6,-.1,z));}
  const tz=[-11,-6,7.5,12];tz.forEach((z,k)=>{const t=turretT(Mt,3,1);t.position.set(0,z<0?3:4.4+(k===3?0:0),z);if(z>0)t.position.y=k===2?4.4:3.1;i.add(t);parts.push({kind:'turret',obj:t,r:2.3,hp:110});});
  for(const s of[-1,1]){const f=turretT(Mt,2,.7);f.position.set(s*3.1,3,-1);i.add(f);parts.push({kind:'flak',obj:f,r:1.7,hp:70});}
  i.add(Cz(.55,.75,7.5,Mt.D,0,-1.2,-21,20));for(let k=0;k<5;k++)i.add(mesh(GEO.torT,Mt.G,0,-1.2,-18.2-k*1.15,0,0,0,.82));for(const s of[-1,1])i.add(mesh(prismG([[4,0],[0,.9],[-4,.9],[-4,-.3]],.5,.08,3),Mt.H,s*1.6,-1.4,-20.5,0,0,s*.5));const mc=glow(0xffc060,3,0,true);mc.position.set(0,-1.2,-24.8);i.add(mc);
  for(const x of[-2.8,0,2.8])for(const y of[-.6,1])i.add(Cz(1,.8,1.6,M.metal,x,y,21.5,16));for(const x of[-2.8,0,2.8])for(const y of[-.6,1]){const e=glow(0xffa040,4);e.position.set(x,y,22.6);i.add(e);}
  parts.push({kind:'core',obj:i.children[3],r:3,hp:1});i.rotation.y=PI;g.add(i);g.userData={mc,inner:i};return{g,parts,front:24.8};}},
 {key:'nemesis',name:'네메시스급 항공모함',sub:'함재기 사출 · 융단 폭격',hp:1000,build(){const Mt=bossMat(0x5a5468,0xff5070),g=new THREE.Group(),i=new THREE.Group(),parts=[];
  i.add(mesh(prismG([[15,0],[12,1.4],[-15,1.6],[-17,.6],[-17,-1.3],[12,-1.4]],6,.2,4),Mt.H));i.add(B(4,1,24,Mt.D,0,1.9,0,0,0,0,4));
  i.add(mesh(prismG([[3,0],[2,1.8],[-3,1.9],[-3.3,0]],1.8,.1,4),Mt.H,2.2,2.4,3));i.add(B(1.6,.2,.06,Mt.G,2.2,4,1.5));
  const core=mesh(GEO.sph,glowM(0xff3a7a,3),0,2.6,-4,0,0,0,1.3);i.add(core);i.add(mesh(GEO.torT,Mt.D,0,2.6,-4,PI/2,0,0,1.6));const cg=glow(0xff3a7a,7,1,true);cg.position.set(0,3,-4);i.add(cg);
  for(const s of[-1,1]){i.add(B(1.6,1,8,Mt.D,s*4.6,0,-2,0,0,0,4));const hg=new THREE.Group();hg.position.set(s*8.2,0,0);hg.add(B(5.4,3.6,24,Mt.H,0,0,0,0,0,0,4));hg.add(B(4,2.4,.6,M.black,0,0,-12));hg.add(B(3.6,.12,.1,Mt.G,0,-1.25,-12.3));hg.add(B(3.6,.12,.1,Mt.G,0,1.25,-12.3));
   for(let k=0;k<6;k++){const l=glow(k%2?0xffd080:0xff5070,.9);l.position.set(rnd(-1.2,1.2),rnd(-.6,.6),-11.8+k*.2);hg.add(l);}const inn=glow(0xffc090,4,.6,true);inn.position.set(0,0,-11.5);hg.add(inn);
   for(let z=-10;z<11;z+=2.5)hg.add(B(.14,.1,.8,Mt.G,0,1.85,z));for(const x of[-2.2,2.2])for(const z of[9,11]){hg.add(Cz(.9,.7,1.2,M.metal,x*.6,0,z+3,14));const e=glow(0xff5070,3);e.position.set(x*.6,0,z+3.8);hg.add(e);}
   i.add(hg);parts.push({kind:'hangar',obj:hg,r:3.2,hp:160,off:V3(0,0,-12)});
   for(const z of[-8,4]){const t=turretT(Mt,2,.7);t.position.set(s*8.2,1.8,z);i.add(t);parts.push({kind:'turret',obj:t,r:1.7,hp:70});}}
  parts.push({kind:'core',obj:core,r:2.6,hp:1});i.rotation.y=PI;g.add(i);g.userData={inner:i,cg};return{g,parts,front:15};}},
 {key:'charon',name:'카론급 궤도 요새',sub:'회전 고리 · 십자 레이저',hp:1100,build(){const Mt=bossMat(0x564a5c,0xff3060),g=new THREE.Group(),parts=[];
  g.add(mesh(GEO.ico1,Mt.H,0,0,0,0,0,0,3.4));for(let k=0;k<8;k++){const a=k*TAU/8;const p=B(2.4,1.2,1.6,Mt.D,Math.cos(a)*3.3,Math.sin(a)*3.3,.6,0,0,a,3);g.add(p);}
  const core=mesh(GEO.sph,glowM(0xff2060,3.2),0,0,3.1,0,0,0,1.5);g.add(core);const cg=glow(0xff2a6a,11,1,true);cg.position.z=4.2;g.add(cg);
  const r1=new THREE.Group(),r2=new THREE.Group();g.add(r1,r2);r1.add(mesh(GEO.torT,Mt.D,0,0,0,0,0,0,7));r2.add(mesh(GEO.torT,Mt.D,0,0,0,0,0,0,9.5));
  for(let k=0;k<16;k++){const a=k*TAU/16;r1.add(B(1.2,1.2,1.2,Mt.H,Math.cos(a)*7,Math.sin(a)*7,0,0,0,a));if(k%2){const l=glow(0xff3060,1.2);l.position.set(Math.cos(a)*7,Math.sin(a)*7,.8);r1.add(l);}}
  for(let k=0;k<12;k++){const a=k*TAU/12;const sp=mesh(GEO.pyr,Mt.D,Math.cos(a)*10.4,Math.sin(a)*10.4,0,0,0,a-PI/2,[.6,2.2,.5]);r2.add(sp);r2.add(B(1.4,1,1.2,Mt.H,Math.cos(a)*9.5,Math.sin(a)*9.5,0,0,0,a));}
  for(let k=0;k<4;k++){const a=k*TAU/4+PI/4,pod=new THREE.Group();pod.position.set(Math.cos(a)*5,Math.sin(a)*5,1.6);pod.add(B(1.8,1.8,1.6,Mt.H));pod.add(mesh(GEO.sph,glowM(0xff3060,3),0,0,1,0,0,0,.5));const ch=glow(0xff3060,2.4,0,true);ch.position.z=1.4;pod.add(ch);pod.userData={ch};g.add(pod);parts.push({kind:'turret',obj:pod,r:1.9,hp:110});}
  for(const x of[-4,0,4]){const e=glow(0xff4a8a,4);e.position.set(x,0,-3);g.add(e);}
  parts.push({kind:'core',obj:core,r:2.6,hp:1});g.userData={r1,r2,cg};g.scale.setScalar(1.25);return{g,parts,front:5};}},
 {key:'omega',name:'오메가급 기함',sub:'레일 주포 · 락온 미사일',hp:1250,build(){const Mt=bossMat(0x3e4252,0x50c8ff),g=new THREE.Group(),i=new THREE.Group(),parts=[];
  i.add(mesh(prismG([[8,0],[5,1.6],[-10,2],[-13,1],[-13,-1.4],[5,-1.6]],6,.2,4),Mt.H));i.add(mesh(prismG([[4,0],[3,1.4],[-6,1.5],[-7,0]],3,.12,4),Mt.D,0,1.8,-1));
  const br=B(2,.9,2.4,Mt.H,0,3.4,-2.4,0,0,0,3);i.add(br);i.add(B(1.8,.18,.06,glowM(0xff4060,3),0,3.6,-3.62));
  for(const s of[-1,1]){const pr=new THREE.Group();pr.position.set(s*4.4,0,6);pr.add(mesh(prismG([[10,0],[8,1],[-6,1.2],[-7,0],[-6,-1],[8,-.9]],1.8,.12,3),Mt.H));pr.add(B(.1,.12,14,Mt.G,s*-.95,.3,0));
   for(let k=0;k<4;k++)pr.add(mesh(GEO.tor,Mt.G,0,0,-9.5+k*.9,0,PI/2,0,1.1));const em=glow(0x60d0ff,2.8,0,true);em.position.set(-s*.9,0,-9.6);pr.add(em);pr.userData={em};i.add(pr);parts.push({kind:'prong',obj:pr,r:2.2,hp:160,off:V3(0,0,-8)});
   i.add(mesh(planG([[0,3],[11,-3],[11,-5],[3,-4],[0,-6]].map(p=>[s*p[0],p[1]]),.5,4),Mt.D,s*3,-.2,-4));
   const pod=new THREE.Group();pod.position.set(s*7.6,.6,-5);pod.add(B(2.2,1.4,4,Mt.H));for(let a=0;a<3;a++)for(let b=0;b<2;b++)pod.add(mesh(GEO.disk,glowM(0xff4060,2.5),-.5+a*.5,-.3+b*.6,-2.02,0,PI,0,.18));i.add(pod);parts.push({kind:'pod',obj:pod,r:2,hp:110,off:V3(0,0,-2)});
   for(const z of[-12]){i.add(Cz(1.1,.9,2,M.metal,s*2,0,z-1.5,16));const e=glow(0x60c8ff,5);e.position.set(s*2,0,z-2.8);i.add(e);}}
  const rail=glow(0x80e0ff,1,0,true);rail.position.set(0,0,-3);i.add(rail);
  parts.push({kind:'core',obj:br,r:2.6,hp:1});i.rotation.y=PI;g.add(i);g.userData={inner:i,rail};return{g,parts,front:16};}},
];

/* 배경 주력함 (함대 결전용) */
function capShip(color,em,len=30){const Mt=bossMat(color,em),g=new THREE.Group();g.add(mesh(prismG([[len/2,0],[len/2-4,1.6],[-len/2,2],[-len/2-2,0],[-len/2,-1.6],[len/2-4,-1.4]],6,.2,4),Mt.H));
 g.add(B(3.6,1.6,len*.6,Mt.D,0,2.2,-2,0,0,0,4));g.add(B(2,1.6,3,Mt.H,0,3.6,-len*.2,0,0,0,3));for(let k=0;k<4;k++){const t=turretT(Mt,3,.8);t.position.set(0,3,len*.3-k*5);t.rotation.y=PI;g.add(t);}
 for(const x of[-2,0,2]){const e=glow(em,4);e.position.set(x,0,len/2+2);g.add(e);}return g;}

/* ---------- 추가 중간보스 ---------- */
MIDS.gemini={name:'쌍둥이 요격함 제미니',hp:250,build(){const g=new THREE.Group(),parts=[];const Mt=bossMat(0x4a5068,0x40d0ff);
 for(const s of[-1,1]){const h=new THREE.Group();h.position.set(s*5.2,0,0);h.add(mesh(prismG([[3.4,0],[2,.7],[-2.6,.8],[-3,.2],[-3,-.5],[2,-.6]],2,.1,3),Mt.H,0,0,0,0,PI,0));
  h.add(B(1,.7,1.4,Mt.D,0,.9,-.4));h.add(B(.9,.1,.06,Mt.G,0,1.1,.3));for(const k of[-.5,.5]){h.add(Cz(.1,.1,1.4,M.metal,k,.2,1.8));}const ch=glow(0x40d0ff,1.6,0,true);ch.position.set(0,.2,2.6);h.add(ch);h.userData={ch};
  const e=glow(0x40c0ff,3);e.position.set(0,0,-3.4);h.add(e);g.add(h);parts.push({kind:'gun',obj:h,r:2.4,hp:120});}
 const teth=mesh(GEO.box,basicAdd(0x60e0ff,.5),0,0,0,0,0,0,[8,.12,.12]);g.add(teth);const core=mesh(GEO.sph,glowM(0x60e0ff,3),0,0,.5,0,0,0,.9);g.add(core);g.add(mesh(GEO.torT,Mt.G,0,0,.5,0,0,0,1.4));
 parts.push({kind:'core',obj:core,r:1.8,hp:1});g.userData.teth=teth;return{g,parts};}};
MIDS.arachne={name:'기뢰 부설함 아라크네',hp:280,build(){const g=new THREE.Group(),parts=[];const Mt=bossMat(0x4a3a30,0xffa030);
 g.add(mesh(GEO.ico1,Mt.H,0,0,0,0,0,0,[2.6,1.6,2.6]));const core=mesh(GEO.sph,glowM(0xffa030,3),0,.4,2,0,0,0,.8);g.add(core);
 const legs=new THREE.Group();g.add(legs);for(let k=0;k<6;k++){const a=k/6*TAU,l=new THREE.Group();l.rotation.z=a;l.add(B(4,.4,.5,Mt.D,2.8,0,0));l.add(B(3,.35,.45,Mt.H,5.2,-.8,.2,0,0,-.6));l.add(mesh(GEO.sph,Mt.G,6.3,-1.8,.3,0,0,0,.3));legs.add(l);}
 for(const s of[-1,1]){const bay=new THREE.Group();bay.position.set(s*2.6,-1,1);bay.add(B(1.4,1,1.4,Mt.D));bay.add(B(1,.1,.06,Mt.G,0,-.3,.72));const ch=glow(0xffa030,1.6,0,true);ch.position.z=.9;bay.add(ch);bay.userData={ch};g.add(bay);parts.push({kind:'gun',obj:bay,r:1.5,hp:90});}
 g.userData.rot=legs;parts.push({kind:'core',obj:core,r:2.2,hp:1});return{g,parts};}};
MIDS.hive={name:'드론 모선 하이브',hp:300,build(){const g=new THREE.Group(),parts=[];const Mt=bossMat(0x3a4a3a,0xb0ff40);
 g.add(Cy(3,3.6,2.4,Mt.H,0,0,0,PI/2,0,0,6,3));g.add(Cy(2,2,3.4,Mt.D,0,0,0,PI/2,0,0,6,3));const core=mesh(GEO.sph,glowM(0xb0ff40,3),0,0,1.9,0,0,0,1);g.add(core);
 for(let k=0;k<6;k++){const a=k/6*TAU;g.add(B(.3,.3,2.6,Mt.G,Math.cos(a)*3.3,Math.sin(a)*3.3,0));}
 for(const s of[-1,1]){const hg=new THREE.Group();hg.position.set(s*4.6,0,0);hg.add(B(2,2.4,3,Mt.H));hg.add(B(1.4,1.6,.2,M.black,0,0,1.55));const inn=glow(0xd0ff80,2.6,.7,true);inn.position.z=1.4;hg.add(inn);g.add(hg);parts.push({kind:'hangar',obj:hg,r:2,hp:110,off:V3(0,0,1.5)});}
 const rot=new THREE.Group();g.add(rot);for(let k=0;k<12;k++){const a=k/12*TAU;rot.add(mesh(GEO.oct,Mt.G,Math.cos(a)*4.2,Math.sin(a)*4.2,.6,0,0,0,.25));}g.userData.rot=rot;
 parts.push({kind:'core',obj:core,r:2,hp:1});return{g,parts};}};

/* ---------- 리더 기체 보스 ---------- */
function leaderFighter(Mt,acc,scale){const i=new THREE.Group();i.add(mesh(prismG([[4.2,0],[2.4,.45],[.2,.75],[-2.6,.7],[-3.4,.25],[-3.4,-.35],[-2,-.55],[2.4,-.35]],1.3,.1,3),Mt.H));
 i.add(mesh(GEO.sph,M.glass,0,.7,-.8,0,0,0,[.35,.28,1.1]));wingPair(i,[[0,1.6],[4.4,2.4],[4.4,1.8],[1.2,-1.4],[0,-1.8]],.14,Mt.H,.55,-.05,.4);wingPair(i,[[0,.6],[1.6,.2],[1.6,-.1],[0,-.3]],.08,Mt.D,.45,.15,-2.3);
 for(const s of[-1,1]){i.add(B(.1,.14,1.6,Mt.G,s*5,-.03,-1.6));i.add(Cz(.34,.4,3,Mt.D,s*1.1,0,1.2,14));const e=glow(acc,2.4);e.position.set(s*1.1,0,2.9);i.add(e);i.add(Cz(.07,.07,1.6,M.metal,s*2.6,-.15,-1.4));}
 finPair(i,[[.8,0],[-.6,1.3],[-1.2,1.3],[-1,0]],Mt.H,.55,.5,2,.35);const g=new THREE.Group();i.rotation.y=PI;g.add(i);g.scale.setScalar(scale);return g;}
const VALK={key:'valkyrie',name:'발키리 편대장기',sub:'정예 호위 편대 · 고속 돌격',hp:850,build(){const Mt=bossMat(0xd8dce8,0xb04aff),g=new THREE.Group(),parts=[];
 const lead=leaderFighter(Mt,0xc070ff,1);g.add(lead);const core=lead.children[0].children[1];
 const esc=[];for(let k=0;k<4;k++){const e=leaderFighter(bossMat(0x9aa0b0,0xb04aff),0xb04aff,.42);const ch=glow(0xc070ff,1.4,0,true);ch.position.set(0,0,3.6);e.add(ch);e.userData={ch,slot:k};g.add(e);esc.push(e);parts.push({kind:'escort',obj:e,r:1.6,hp:90});}
 parts.push({kind:'core',obj:lead,r:2.6,hp:1});g.userData={esc,lead};return{g,parts,front:5};}};
const SPEC={key:'specter',name:'스펙터 은닉 지휘기',sub:'광학 위장 · 분신 교란',hp:1000,build(){const Mt=bossMat(0x22262e,0x30f0d0),g=new THREE.Group(),parts=[];const i=new THREE.Group();
 i.add(mesh(planG([[0,4],[6.5,-2],[6.5,-3],[2.5,-2.2],[0,-3.4],[-2.5,-2.2],[-6.5,-3],[-6.5,-2]],.8,4),Mt.H));i.add(mesh(prismG([[3.8,0],[2,.9],[-2.4,1],[-3,0]],2.2,.1,3),Mt.D,0,.3,0));
 i.add(B(5,.08,.1,Mt.G,0,.45,1.4));i.add(B(.08,.08,6,Mt.G,0,1.05,0));const core=mesh(GEO.sph,glowM(0x30f0d0,3),0,1,-1.5,0,0,0,.7);i.add(core);
 for(const s of[-1,1]){const pod=new THREE.Group();pod.position.set(s*5,.1,-1);pod.add(B(1.2,.7,2.4,Mt.D));pod.add(mesh(GEO.sph,glowM(0x30f0d0,3),0,0,-1.25,0,0,0,.32));const ch=glow(0x30f0d0,1.6,0,true);ch.position.z=-1.6;pod.add(ch);pod.userData={ch};i.add(pod);parts.push({kind:'pod',obj:pod,r:1.6,hp:120});
  const e=glow(0x30f0d0,3.4);e.position.set(s*2,0,3);i.add(e);}
 i.rotation.y=PI;g.add(i);parts.push({kind:'core',obj:core,r:2.2,hp:1});g.userData={inner:i};return{g,parts,front:4};}};
BOSSES.splice(1,0,VALK);BOSSES.splice(4,0,SPEC);
