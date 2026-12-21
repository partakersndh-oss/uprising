/* v20.5 — 적 기체 다양화
   · 전투기 디자인 4종 추가(전진익·쌍동체·고리날개·델타) + 요격기 2종 — 같은 'fighter'/'interceptor' 행동에 외형만 무작위
   · 자폭 돌격선(rammer): 탄두를 깜빡이며 조준 → 내 쪽으로 돌진(살짝 유도). 쏴서 떨어뜨리면 폭발
   · 중장갑 방어기(bulwark): 앞쪽 방어막이 피해의 85%를 흡수, 방어막을 깨야 본체에 피해. 묵직한 산탄
   · 중폭격기(hbomber): 거대한 전익기. 내 높이 줄을 따라 좌↔우로 융단 폭격(낙하 원)
   · 미사일 전투기(missileer): 날개 아래 미사일이 보이고, 조준 경고 뒤 유도 미사일 발사 — 미사일은 쏴서 요격 가능 */
'use strict';
const E65={seen:{},lv:()=>Math.min(1.35,diff())};
const E65M={
 gun:hullMat(0x3a3f4c,TX_CAP,{m:.75,r:.42}),dark:hullMat(0x1f2229,TX_CAP,{m:.7,r:.5}),
 pal:[[0x5a2a3a,0xff3a6a],[0x2a3f5a,0x40c8ff],[0x4a3a22,0xffa030],[0x2f4a32,0x70ff90],[0x3e2a5a,0xb070ff],[0x55505a,0xff5050]],
 cache:{}};
/* 이 파일의 모델은 기수가 +z: Cz·planG 의 기본 방향(기수 -z)을 뒤집어 쓴다 */
const CZ6=(rt,rb,h,m,x,y,z,seg,t)=>Cz(rb,rt,h,m,x,y,z,seg,t),PG6=(pts,th,t)=>planG(pts.map(q=>[q[0],-q[1]]),th,t);
function e65Mat(i){return E65M.cache[i]||(E65M.cache[i]=bossMat(E65M.pal[i][0],E65M.pal[i][1]));}
function e65Eng(g,x,y,z,c,s){const e=glow(c,s);e.position.set(x,y,z);g.add(e);return e;}
function e65Note(k,t){if(E65.seen[k])return;E65.seen[k]=1;toast(t,true);}
/* ---------- 전투기 외형 변형 (기수 +z 방향) ---------- */
const E65F={
 swept(Mt){const g=E0();g.add(CZ6(.42,.12,3.4,Mt.H,0,0,0,10));g.add(CZ6(.22,.05,.9,Mt.G,0,.18,.9,8));
  g.add(mesh(PG6([[.25,.5],[2.3,1.25],[2.3,.9],[.3,-.4]],.08),Mt.D));g.add(mesh(PG6([[-.25,.5],[-2.3,1.25],[-2.3,.9],[-.3,-.4]],.08),Mt.D));
  g.add(mesh(PG6([[.2,1.4],[.9,1.75],[.9,1.6],[.2,1.15]],.05),Mt.H));g.add(mesh(PG6([[-.2,1.4],[-.9,1.75],[-.9,1.6],[-.2,1.15]],.05),Mt.H));
  for(const s of[-1,1]){g.add(B(.06,.5,.7,Mt.H,s*.35,.35,-1.3,0,0,s*.3));g.add(B(.08,.08,.5,Mt.G,s*2.3,0,1.05));}
  e65Eng(g,0,0,-1.85,0xff5a8a,1.8);g.userData.mz.push(V3(0,0,1.8));return g;},
 twin(Mt){const g=E0();g.add(CZ6(.45,.3,1.9,Mt.H,0,0,.5,10));g.add(mesh(GEO.sph,Mt.G,0,.25,1.1,0,0,0,[.22,.16,.4]));
  for(const s of[-1,1]){g.add(CZ6(.24,.16,3.4,Mt.D,s*1.3,0,-.3,8));g.add(B(1.3,.08,.7,Mt.D,s*.65,0,0));g.add(B(.06,.6,.6,Mt.H,s*1.3,.35,-1.7));e65Eng(g,s*1.3,0,-2.05,0xff4a7a,1.5);g.add(CZ6(.05,.05,.7,M.metal,s*1.3,-.15,1.55,6));}
  g.add(B(2.7,.07,.4,Mt.H,0,.6,-1.75));g.add(B(1.6,.06,.9,Mt.G,0,-.05,-.2));g.userData.mz.push(V3(0,-.1,1.6));return g;},
 ringw(Mt){const g=E0();g.add(CZ6(.35,.1,3,Mt.H,0,0,.2,10));const r=mesh(new THREE.TorusGeometry(1.35,.04,4,32),glowM(E65M.pal[0][1],1.6),0,0,-.45);g.add(r);
  const r2=mesh(new THREE.TorusGeometry(1.35,.12,6,28),Mt.D,0,0,-.6);g.add(r2);for(let k=0;k<4;k++){const a=k/4*TAU+PI/4;g.add(B(.08,1.2,.5,Mt.D,Math.cos(a)*.7,Math.sin(a)*.7,-.6,0,0,a-PI/2));}
  e65Eng(g,0,0,-1.4,0xc070ff,2);g.userData.spin.push(r);g.userData.mz.push(V3(0,0,1.7));return g;},
 delta(Mt){const g=E0();g.add(mesh(PG6([[0,1.9],[1.9,-1.1],[.6,-.9],[0,-1.2],[-.6,-.9],[-1.9,-1.1]],.22),Mt.H));g.add(CZ6(.32,.08,2.6,Mt.D,0,.15,.2,8));
  for(const s of[-1,1]){g.add(mesh(PG6([[0,.3],[0,-1],[.06,-1],[.06,.1]],.9),Mt.H,s*.9,.3,0,0,0,s*.25));g.add(B(.08,.06,.9,Mt.G,s*1.75,0,-.85));}
  g.add(mesh(GEO.sph,Mt.G,0,.32,.6,0,0,0,[.18,.12,.45]));e65Eng(g,0,0,-1.3,0xffa040,2.1);g.userData.mz.push(V3(0,0,1.9));return g;},
 dart(Mt){const g=E0();g.add(CZ6(.28,.05,2.6,Mt.H,0,0,0,6));for(let k=0;k<3;k++){const a=k/3*TAU+PI/2;g.add(mesh(PG6([[0,.4],[1.1,-1],[1.1,-1.2],[0,-1]],.05),Mt.D,0,0,0,0,0,0).rotateZ(a));}
  g.add(B(.05,.05,1,Mt.G,0,.22,.3));e65Eng(g,0,0,-1.4,0xff6a40,1.5);g.userData.mz.push(V3(0,0,1.4));return g;},
 hook(Mt){const g=E0();g.add(CZ6(.3,.14,2.2,Mt.H,0,0,0,8));for(const s of[-1,1]){g.add(mesh(PG6([[.2,.2],[1.6,.9],[1.9,.5],[1.4,-.9],[.2,-.6]].map(p=>[p[0]*s,p[1]]),.06),Mt.D));g.add(B(.07,.07,.6,Mt.G,s*1.75,0,.6));}
  e65Eng(g,0,0,-1.25,0x60e0ff,1.6);g.userData.mz.push(V3(0,0,1.2));return g;}
};
{const _fb=ENEMY.fighter.build,_ib=ENEMY.interceptor.build;
 ENEMY.fighter.build=function(){const r=Math.random();if(r<.28)return _fb.call(this);const k=pick(['swept','twin','ringw','delta']);const g=E65F[k](e65Mat(Math.floor(Math.random()*E65M.pal.length)));g.userData.v65=k;return g;};
 ENEMY.interceptor.build=function(){if(Math.random()<.4)return _ib.call(this);const k=pick(['dart','hook']);return E65F[k](e65Mat(Math.floor(Math.random()*E65M.pal.length)));};}

/* ---------- 자폭 돌격선 ---------- */
ENEMY.rammer={r:1.4,hp:4,score:380,xp:4,build(){const g=E0(),Mt=e65Mat(5);
 g.add(CZ6(.55,.2,2.6,Mt.D,0,0,-.2,8));const wh=mesh(GEO.cone||new THREE.ConeGeometry(1,1,8),glowM(0xff5020,3),0,0,1.55,PI/2,0,0,[.42,1.1,.42]);g.add(wh);
 for(let k=0;k<3;k++)g.add(B(.62,.05,.12,glowM(0xffb020,2.4),0,0,.5-k*.4,0,0,0));
 for(const s of[-1,1]){g.add(mesh(PG6([[0,.2],[1.15*s,-.9],[1.15*s,-1.25],[0,-1.1]],.05),Mt.H));g.add(B(.05,.55,.6,Mt.H,0,.35*s,-1.2));}
 const e=e65Eng(g,0,0,-1.65,0xff7a30,2.2);g.userData.wh=wh;g.userData.eng=e;g.userData.mz.push(V3(0,0,2.1));return g;}};
ENEMY.rammer.upd=(e,d)=>{const p=e.pos,u=e.m.userData;
 if(e.st===0){p.z+=62*d;e.m.rotation.z+=d*2;if(p.z>=e.hold){e.st=1;e.t=0;e65Note('rammer','자폭 돌격선 — 탄두가 깜빡이면 옆으로 피해라!');const dur=(1.05)/E65.lv();e.ct=dur;e.lockX=P.x;e.lockY=P.y;
   e.tl=teleLine(muzzleW(e,V3()),V3(P.x,P.y,0),dur,0xff8a20,.08,null,t=>{if(t.t<dur*.65){e.lockX+=(P.x-e.lockX)*.1;e.lockY+=(P.y-e.lockY)*.1;}t.a.copy(muzzleW(e,_v3));t.b.set(e.lockX,e.lockY,0);});SFX.charge&&SFX.charge(dur,p.x,.05);}}
 else if(e.st===1){e.ct-=d;const bl=Math.sin(e.t*(14+e.t*30))>0;u.wh.material.emissiveIntensity=bl?5:1.2;u.wh.scale.set(.42,1.1,.42).multiplyScalar(bl?1.15:1);p.x+=rnd(-.04,.04);e.m.lookAt(_v.set(e.lockX,e.lockY,0));if(SFX.mineBeep&&Math.random()<d*8)SFX.mineBeep(p.x);
  if(e.ct<=0){e.st=2;e.v=V3(e.lockX-p.x,e.lockY-p.y,-p.z).normalize().multiplyScalar(58);SFX.whoosh&&SFX.whoosh(p.x);}}
 else{if(p.z<-14){_v.set(P.x-p.x,P.y-p.y,-p.z).normalize().multiplyScalar(e.v.length());e.v.lerp(_v,Math.min(1,d*.9));}e.v.multiplyScalar(1+d*.5);p.addScaledVector(e.v,d);e.m.lookAt(_v.copy(p).add(e.v));u.wh.material.emissiveIntensity=5;
  fire.spawn(p.x,p.y,p.z,rnd(-2,2),rnd(-2,2),-e.v.z*.2,1.2,.45,.12,.35,1.1,0);if(Math.random()<.5)smoke.spawn(p.x,p.y,p.z,0,0,0,.5,.45,.45,.7,1.2,0);}};
ENEMY.rammer.onKill=e=>{const p=e.pos;explode(p.x,p.y,p.z,2,[1,.55,.2],0xff8030);ring(p.x,p.y,p.z,3,0xffa040,.5);
 for(const o of enemies){if(o===e||!o.alive||o.def.boss)continue;if(o.pos.distanceToSquared(p)<16)damageTarget(o,12,o.pos.x,o.pos.y,o.pos.z,true);}};

/* ---------- 중장갑 방어기 ---------- */
ENEMY.bulwark={r:3,hp:46,score:1500,xp:12,build(){const g=E0(),Mt=e65Mat(1),A=E65M.gun;
 g.add(B(3.4,1.8,4.6,Mt.D,0,0,-.4,0,0,0,3));g.add(B(2.2,1.1,3,Mt.H,0,1.2,-1,0,0,0,3));g.add(B(1,.6,1,Mt.H,0,2,-1.6));g.add(B(.9,.1,.05,Mt.G,0,2.1,-1.1));
 for(const s of[-1,1]){g.add(B(.8,2.2,5,A,s*2.1,0,-.4,0,0,s*.08,2));g.add(B(.06,1.6,4,Mt.G,s*2.52,0,-.4));e65Eng(g,s*1.2,0,-2.9,0x40c8ff,2.6);}
 const gen=new THREE.Group();gen.position.set(0,0,2);gen.add(Cy(.5,.6,.5,Mt.D,0,.9,0));gen.add(mesh(GEO.sph,glowM(0x60d8ff,3),0,1.25,0,0,0,0,.3));g.add(gen);
 const sh=new THREE.Mesh(new THREE.SphereGeometry(3.6,24,12,0,TAU,0,PI*.36),new THREE.MeshBasicMaterial({color:0x50c8ff,transparent:true,opacity:.22,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));
 sh.rotation.x=PI/2;sh.position.z=-.4;g.add(sh);const rim=mesh(new THREE.TorusGeometry(2.17,.06,6,40),glowM(0x80e0ff,3),0,0,2.5);g.add(rim);
 for(const x of[-1,0,1])g.add(CZ6(.16,.22,1.4,M.metal,x*.8,-.5,2.2,8));
 g.userData.sh=sh;g.userData.rim=rim;g.userData.gen=gen;g.userData.mz.push(V3(0,-.5,3));return g;}};
ENEMY.bulwark.upd=(e,d)=>{const p=e.pos,u=e.m.userData;if(e.sh===undefined){e.sh=e.max*.9;e.shMax=e.sh;}
 if(e.st===0){p.z+=16*d;if(p.z>=e.hold){e.st=1;e.t=0;e65Note('bulwark','중장갑 방어기 — 앞쪽 방어막부터 깨라!');}}
 else if(e.st===1){p.z+=.9*d;p.x=e.x0+Math.sin(e.t*.35)*2.2;if(e.wind<=0){e.fire-=d*E65.lv();if(e.fire<=0){e.fire=3;windup(e,.8,()=>{const w=muzzleW(e,V3());const n=bulletDens?Math.round(5*Math.min(1.3,bulletDens())):5;
   for(let k=0;k<n;k++){const a=(k-(n-1)/2)*.16;_v.set(e.lockX-w.x,e.lockY-w.y,-w.z).normalize();const vx=_v.x*Math.cos(a)-_v.z*Math.sin(a),vz=_v.x*Math.sin(a)+_v.z*Math.cos(a);fireEB(w.x,w.y,w.z,vx*14,_v.y*14,vz*14,'b');}SFX.eshot&&SFX.eshot(w.x);shake(.12);});}}if(e.t>24)e.st=2;}
 else p.z+=20*d;
 if(u.sh){const hit=Math.max(0,(e.shHit||0)-d*3);e.shHit=hit;u.sh.material.opacity=.16+hit*.5+.05*Math.sin(e.t*6);u.rim.material.emissiveIntensity=2+hit*4;}};
ENEMY.bulwark.onKill=e=>{const p=e.pos;for(let k=0;k<3;k++)explode(p.x+rnd(-2.5,2.5),p.y+rnd(-1,1),p.z+rnd(-2,2),2.2,[.5,.8,1],0x60c8ff);ring(p.x,p.y,p.z,4,0x80d8ff,.7);spawnDebris(p.x,p.y,p.z,12,2.6);shake(.5);dropPickup(p.x,p.y,p.z,pick(['S','P','B']));};
function e65ShieldBreak(e){const u=e.m.userData;if(!u.sh)return;const wp=u.sh.getWorldPosition(V3());u.sh.parent.remove(u.sh);u.rim.parent.remove(u.rim);u.sh=null;
 for(let k=0;k<40;k++){const a=rnd(0,TAU),r=rnd(0,4);sparks.spawn(wp.x+Math.cos(a)*r,wp.y+Math.sin(a)*r*.7,e.pos.z+3,Math.cos(a)*rnd(4,14),Math.sin(a)*rnd(4,14),rnd(4,14),.5,.85,1.6,.5,.9,1.4);}
 ring(e.pos.x,e.pos.y,e.pos.z+3,5,0x80e0ff,.6);flare(e.pos.x,e.pos.y,e.pos.z+3,14,0x9fe8ff);pop(e.pos.x,e.pos.y+2.5,e.pos.z,'방어막 붕괴!','#80e0ff',true);SFX.clank&&SFX.clank(e.pos.x);SFX.shieldBreak&&SFX.shieldBreak();}
{const _dt=damageTarget;damageTarget=function(t,dmg,x,y,z,quiet){if(t&&!t.kind&&t.type==='bulwark'&&t.alive&&t.sh>0){t.sh-=dmg;t.shHit=1;if(!quiet||Math.random()<.15)sparks.spawn(x,y,z,rnd(-4,4),rnd(-4,4),rnd(2,8),.5,.85,1.6,.3,.6,1);
   if(t.sh<=0){e65ShieldBreak(t);return _dt.call(this,t,-t.sh*.3,x,y,z,quiet);}return _dt.call(this,t,dmg*.15,x,y,z,true);}return _dt.apply(this,arguments);};}

/* ---------- 중폭격기 ---------- */
ENEMY.hbomber={r:3.4,hp:32,score:1300,xp:11,build(){const g=E0(),Mt=e65Mat(2);
 g.add(mesh(PG6([[0,2.6],[5.2,-.6],[5.2,-1.4],[3.4,-1],[1.6,-1.8],[0,-1.3],[-1.6,-1.8],[-3.4,-1],[-5.2,-1.4],[-5.2,-.6]],.5),Mt.H));
 g.add(CZ6(.9,.5,4,Mt.D,0,.3,.2,10));g.add(B(1.6,.12,.06,Mt.G,0,.75,1.4));g.add(B(1.4,.3,2.4,E65M.dark,0,-.35,0));
 const bay=[];for(let k=0;k<3;k++){const b=mesh(GEO.sph,glowM(0xffa030,2.4),(k-1)*.45,-.55,.3,0,0,0,[.16,.16,.42]);g.add(b);bay.push(b);}
 for(const x of[-3.6,-1.8,1.8,3.6]){g.add(CZ6(.3,.36,1.4,E65M.dark,x,0,-1.1,8));e65Eng(g,x,0,-1.9,0xff8a30,2);}
 for(const s of[-1,1]){g.add(B(.1,.1,1.1,Mt.G,s*5.15,0,-1));g.add(mesh(PG6([[0,.2],[0,-1],[.05,-1],[.05,0]],1.1),Mt.H,s*1.2,.6,-.6,0,0,s*.3));}
 g.userData.bay=bay;g.userData.mz.push(V3(0,-.6,0));return g;}};
const E65B=[];
ENEMY.hbomber.upd=(e,d)=>{const p=e.pos;
 if(e.st===0){p.z+=30*d;p.x+=(e.sx-p.x)*Math.min(1,d*1.5);if(p.z>=e.hold){e.st=1;e.t=0;e.k=0;e.bt=.3;e.ly=clamp(P.y,-2.5,5.5);e.dir=p.x<0?1:-1;e65Note('hbomber','중폭격기 — 폭격 줄에서 위아래로 벗어나라!');banner&&banner('융단 폭격','붉은 원이 줄지어 떨어진다 — 위아래로 회피','#ffa040');}}
 else if(e.st===1){p.x+=e.dir*7.2*d;p.z+=4*d;e.m.rotation.z=-e.dir*.12;e.bt-=d;const N=Math.round(7*Math.min(1.3,E65.lv()));
  if(e.bt<=0&&e.k<N&&Math.abs(p.x)<12){e.bt=.42/E65.lv();e.k++;const tx=clamp(p.x+e.dir*2,-11,11),ty=e.ly,dur=1.15/E65.lv();const b=e.m.userData.bay[e.k%3];
   const bomb=mesh(GEO.sph,glowM(0xffa030,3),p.x,p.y-.6,p.z,0,0,0,.45);scene.add(bomb);E65B.push({m:bomb,a:V3(p.x,p.y-.6,p.z),b:V3(tx,ty,0),t:0,T:dur});
   teleCircle(tx,ty,2.1,dur,t=>{impactAt(t.x,t.y,2.1,20);ring(t.x,t.y,0,3.4,0xffa040,.45,true);explode(t.x,t.y,0,1.4,[1,.55,.2],0xffa040);shake(.2);},null,0xff7020);}
  if(Math.abs(p.x)>13||e.t>9)e.st=2;}
 else{p.z+=26*d;p.y+=4*d;}};
ENEMY.hbomber.onKill=e=>{const p=e.pos;for(let k=0;k<4;k++)explode(p.x+rnd(-4,4),p.y+rnd(-1,1),p.z+rnd(-2,2),2.4,[1,.55,.25],0xff9040);ring(p.x,p.y,p.z,5,0xffb060,.8);spawnDebris(p.x,p.y,p.z,14,3);shake(.5);dropPickup(p.x,p.y,p.z,pick(['B','P','C']));};
function e65Bombs(d){for(let i=E65B.length-1;i>=0;i--){const b=E65B[i];b.t+=d;const k=Math.min(1,b.t/b.T);b.m.position.lerpVectors(b.a,b.b,k);b.m.position.y+=Math.sin(k*PI)*2;if(Math.random()<.6)smoke.spawn(b.m.position.x,b.m.position.y,b.m.position.z,0,0,0,.6,.5,.45,.6,.8,0);
  if(k>=1||state!=='play'){scene.remove(b.m);E65B.splice(i,1);}}}

/* ---------- 미사일 전투기 + 적 미사일 ---------- */
ENEMY.missileer={r:1.8,hp:10,score:560,xp:6,build(){const g=E0(),Mt=e65Mat(0);
 g.add(CZ6(.45,.15,3.6,Mt.H,0,0,0,10));g.add(mesh(GEO.sph,Mt.G,0,.3,.8,0,0,0,[.22,.16,.5]));
 g.add(mesh(PG6([[.3,.8],[2.6,-.6],[2.6,-1.1],[.3,-1]],.08),Mt.D));g.add(mesh(PG6([[-.3,.8],[-2.6,-.6],[-2.6,-1.1],[-.3,-1]],.08),Mt.D));
 const mis=[];for(const s of[-1,1])for(const x of[1.1,1.9]){g.add(B(.08,.3,.5,E65M.dark,s*x,-.22,-.4));const m=new THREE.Group();m.position.set(s*x,-.42,-.3);m.add(CZ6(.09,.06,1.3,hullMat(0xd8d8e0,TX_CAP,{m:.5,r:.4}),0,0,0,6));m.add(mesh(GEO.cone||new THREE.ConeGeometry(1,1,6),glowM(0xff4040,2.6),0,0,.75,PI/2,0,0,[.07,.22,.07]));g.add(m);mis.push(m);}
 for(const s of[-1,1]){g.add(B(.05,.5,.6,Mt.H,s*.4,.35,-1.5,0,0,s*.25));e65Eng(g,s*.3,0,-1.9,0xff4a6a,1.6);}
 g.userData.mis=mis;g.userData.mz.push(V3(0,-.4,1.2));return g;}};
ENEMY.missileer.upd=(e,d)=>{const p=e.pos,u=e.m.userData;
 if(e.st===0){p.z+=60*d;if(p.z>=e.hold){e.st=1;e.t=0;e.ml=1.2;}}
 else if(e.st===1){p.x=e.x0+Math.sin(e.t*1.1+e.ph)*4;p.y=e.y0+Math.sin(e.t*1.7+e.ph)*1.1;e.m.rotation.z=Math.cos(e.t*1.1+e.ph)*.45;
  e.ml-=d*E65.lv();if(e.ml<=0&&e.wind<=0){e.ml=rnd(3.6,4.4);const n=stage+(loop||0)*4>=3?4:2;e65Note('missileer','미사일 전투기 — 유도 미사일은 쏴서 떨어뜨릴 수 있다!');
   teleCircle(P.x,P.y,1.4,.75,null,t=>{t.x=P.x;t.y=P.y;},0xff4040);SFX.lock&&SFX.lock();
   windup(e,.75,()=>{let i=0;const iv=setInterval(()=>{if(!e.alive||state!=='play'||i>=n){clearInterval(iv);return;}const m=u.mis[i%u.mis.length];m.visible=false;const w=m.getWorldPosition(V3());const side=m.position.x>0?1:-1;
     const ms=addEnemy('emis',w.x,w.y,w.z+.5,{scale:1.2,hold:0});ms.hp=ms.max=1;ms.v=V3(side*rnd(8,13),rnd(3,7),12);ms.home=1.7;SFX.missile&&SFX.missile(w.x);i++;},130);
     setTimeout(()=>{for(const m of u.mis)m.visible=true;},2600);},false);}
  if(e.t>11)e.st=2;}
 else p.z+=55*d;};
ENEMY.emis={r:.9,hp:1,score:40,xp:0,build(){const g=E0();g.add(CZ6(.08,.13,1.3,hullMat(0xd8d8e0,TX_CAP,{m:.5,r:.4}),0,0,0,6));g.add(mesh(GEO.cone||new THREE.ConeGeometry(1,1,6),glowM(0xff4040,3),0,0,.75,PI/2,0,0,[.09,.26,.09]));
 for(let k=0;k<4;k++)g.add(B(.03,.36,.3,M.eDark||E65M.dark,0,0,-.5,0,0,k*PI/2).translateY(.14));const f=glow(0xffb060,1.4);f.position.z=-.75;g.add(f);g.userData.mz.push(V3(0,0,.8));return g;}};
ENEMY.emis.upd=(e,d)=>{const p=e.pos;if(!e.v)e.v=V3(0,0,30);if(e.t<e.home){const sp=Math.min(46,e.v.length()+d*30);_v.set(P.x-p.x,P.y-p.y,-p.z).normalize().multiplyScalar(sp);e.v.lerp(_v,Math.min(1,d*2.1));}
 p.addScaledVector(e.v,d);e.m.lookAt(_v.copy(p).add(e.v));if(Math.random()<.85)smoke.spawn(p.x,p.y,p.z-.3,0,0,0,.55,.55,.6,.55,.7,0);};

/* ---------- 편대 ---------- */
Object.assign(W,{
 rammers(){const n=3+Math.min(3,stage+(loop||0)*2);const cx=rnd(-6,6);for(let i=0;i<n;i++)addEnemy('rammer',clamp(cx+(i-(n-1)/2)*3.2,-10,10),rnd(-1.5,4.5),-215-i*12,{hold:rnd(-66,-50)-i*3});},
 bulwark(){addEnemy('bulwark',rnd(-3,3),rnd(.5,2.5),-235,{hold:-82,scale:1.3});for(let i=0;i<4;i++)addEnemy('fighter',rnd(-9,9),rnd(-2,5),-225-i*6,{hold:rnd(-62,-48)});},
 hbomber(){const sx=Math.random()<.5?-9:9;const b=addEnemy('hbomber',sx,rnd(4,6.5),-240,{hold:-78,scale:1.25});b.sx=sx;for(let i=0;i<3;i++)addEnemy('interceptor',rnd(-9,9),rnd(-2,5),-220-i*5,{hold:-52});},
 missileers(){const n=stage+(loop||0)*4>=3?3:2;for(let i=0;i<n;i++)addEnemy('missileer',-6+i*(12/(n-1||1)),rnd(0,4),-222-i*8,{hold:rnd(-64,-52),ph:i*1.7});},
 mixedStrike(){W.missileers();addEnemy('rammer',rnd(-8,8),rnd(0,4),-250,{hold:-60});addEnemy('rammer',rnd(-8,8),rnd(0,4),-262,{hold:-56});}
});
{const _wp=wavePool;wavePool=function(){const p=_wp.apply(this,arguments);const s=stage+(loop||0)*4;
  if(s>=1&&run&&run.st>12)p.push('rammers','missileers');if(s>=2)p.push('bulwark','hbomber','rammers');if(s>=3)p.push('missileers','mixedStrike','hbomber');return p;};}
{const _ue=updateEnemies;updateEnemies=function(d){const r=_ue.apply(this,arguments);e65Bombs(d);return r;};}
window.__armada.e65={E65F,E65B};
