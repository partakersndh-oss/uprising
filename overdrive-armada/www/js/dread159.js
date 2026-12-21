/* v31.7 — 거함 강습 재설계 · 함교 분리 보스 · 위성 복구 임무 정리
   [갑판]  긴 길처럼 보이던 갑판을 전함의 갑판으로: 장갑대가 비스듬히 내려가는 현측, 활주 표시, 주포탑(조종사를 따라 선회),
          함교 구조물(단이 물러나는 지휘탑 · 마스트 · 회전 레이더 · 연돌), 격납고(문이 열려 있고 실제로 전투기가 출격), 대공 포좌 · 수직 발사관
          멀리 함수 쪽에 거대한 함교가 보임(목적지)
   [기울기] 급강하·급상승·선회 때 갑판이 기체의 진행 방향을 따라 함께 기울어짐(전에는 갑판이 평평해서 기체만 처박히는 것처럼 보였음)
   [보스]  레비아탄: 1단계는 거함 자체와 교전 → 코어 절반에서 연쇄 폭발과 함께 함교 모듈이 선체를 버리고 떠오름 → 2단계는 분리된 함교와 교전
   [임무]  위성 복구는 열린 우주 구역에서만 등장. 위성을 실제 통신 위성처럼(금박 단열재 본체 · 태양전지 날개 · 접시 안테나 · 급전 혼 · 추력기) */
'use strict';
const D9={mods:[],anim:[],hang:[],hgT:5,far:null,roll:0,pit:0};
const d9T=(k,e)=>{if(cmKo())return k;try{return window.trS?window.trS(e):e;}catch(x){return e;}};
/* ================= 갑판 모듈 ================= */
(function(){try{
 const Mt=bossMat(0x565a66,0xffb060),Mw=bossMat(0x3a3e48,0xffd090),Mk=hullMat(0x0a0b0e,TX_CAP,{m:.3,r:.9});
 const GY=glowM(0xffd060,1.5),GB=glowM(0x60c8ff,1.8),GW=glowM(0xffb060,1.25),GR=glowM(0xff4040,2.2);
 function base(g){g.add(B(62,2,40,Mt.H,0,-11,0,0,0,0,6));
  for(const s of[-1,1]){g.add(B(9,16,40,Mw.H,s*34.6,-19.4,0,0,0,s*.3,5));g.add(B(7,12,40,Mw.D,s*39,-30,0,0,0,s*.12,4));g.add(B(.7,.9,40,Mw.D,s*30.7,-9.6,0));g.add(B(.14,.14,40,Mt.G,s*30.1,-9.9,0));
   g.add(B(.12,.05,40,GY,s*9.5,-9.96,0));for(const z of[-12,0,12]){g.add(B(2.4,.5,3,Mw.D,s*29,-9.8,z));const l=glow(0xffc070,.7);l.position.set(s*27.4,-9.7,z+5);g.add(l);}}
  for(let z=-16;z<=16;z+=8)g.add(B(.5,.05,4,GY,0,-9.96,z));
  for(let k=0;k<9;k++){const w=rnd(1.5,4.5),h=rnd(.25,.9),d=rnd(1.5,4),sx=Math.random()<.5?-1:1;g.add(B(+w.toFixed(1),+h.toFixed(1),+d.toFixed(1),Math.random()<.5?Mt.D:Mw.H,sx*rnd(11.5,14.5),-10+h/2,rnd(-18,18)));}}
 /* 주포탑: 바벳 + 포탑 + 3연장 포신. 조종사를 따라 선회 */
 function turret(g,s){const x=s*20;g.add(Cy(5.4,6,2.4,Mw.D,x,-8.8,0,0,0,0,20));g.add(Cy(4.6,5.4,.5,Mt.H,x,-7.4,0,0,0,0,20));
  const h=new THREE.Group();h.position.set(x,-6.2,0);h.add(B(8.4,2.8,8.6,Mt.H,0,.4,-.6,0,0,0,3));h.add(B(8.4,2.2,3,Mt.H,0,.1,4.6,.42,0,0,2));h.add(B(5,1,3,Mw.D,0,2.2,-2.6));h.add(B(9.6,.7,1.1,Mw.D,0,2,-3.6));
  for(const bx of[-2.5,0,2.5]){h.add(Cz(.5,.42,11,M.metal,bx,.6,10.4,10));h.add(Cz(.7,.7,2.2,Mw.D,bx,.6,5.6,10));const mz=glow(0xffb060,1.2,0,true);mz.position.set(bx,.6,16);h.add(mz);(h.userData.mz=h.userData.mz||[]).push(mz);}
  h.add(B(8.6,.1,.1,Mt.G,0,-.9,3.6));g.add(h);D9.anim.push({k:'tur',o:h,t:rnd(2,6)});
  /* 상단 포탑(조금 작음) */const x2=s*19;g.add(Cy(3.4,3.8,4.6,Mw.D,x2,-7.7,-13,0,0,0,18));const h2=new THREE.Group();h2.position.set(x2,-4.2,-13);h2.add(B(5.6,2,5.8,Mt.H,0,.3,-.3,0,0,0,2));for(const bx of[-1.3,1.3])h2.add(Cz(.34,.3,7.5,M.metal,bx,.4,6.8,8));g.add(h2);D9.anim.push({k:'tur',o:h2,t:9e9});}
 /* 함교 구조물: 단이 뒤로 물러나는 지휘탑 · 마스트 · 레이더 · 연돌 */
 function island(g,s){const x=s*24;g.add(B(12,8,22,Mw.H,x,-6,0,0,0,0,4));g.add(B(9.5,7,15,Mt.H,x,1.5,1.5,0,0,0,3));g.add(B(7,6,10,Mw.H,x,8,2.5,0,0,0,3));g.add(B(5,3.4,6.5,Mt.H,x,12.7,3,0,0,0,2));
  g.add(B(.14,.6,8.6,GW,x-s*3.55,9,2.5));g.add(B(.14,.5,5.4,GW,x-s*2.55,13,3));g.add(B(.14,.35,13,Mt.G,x-s*4.8,2.6,1.5));g.add(B(5.2,.5,.14,GW,x,13,6.3));
  g.add(B(13,.4,5,Mw.D,x-s*1.2,4.6,9.5));g.add(B(9.4,.35,4,Mw.D,x-s*1,11.2,8));
  g.add(Cy(.22,.3,11,M.metal,x,20,3));g.add(B(6,.16,.16,M.metal,x,22,3));g.add(B(3.4,.14,.14,M.metal,x,18.6,3));const nl=glow(0xff4050,1.3);nl.position.set(x,25.7,3);g.add(nl);
  const rd=new THREE.Group();rd.position.set(x,16.6,-1.5);rd.add(Cy(.25,.3,2.2,Mw.D,0,-1.1,0));rd.add(B(4.6,1.8,.22,Mt.H,0,.6,0));rd.add(B(4.6,.12,.5,Mt.G,0,-.3,.2));g.add(rd);D9.anim.push({k:'rad',o:rd,v:1.5});
  const dm=mesh(GEO.sph,hullMat(0xd8dce4,TX_CAP,{m:.2,r:.5}),x+s*1.5,15.6,6,0,0,0,1.15);g.add(dm);
  g.add(Cy(2,2.7,10,Mw.D,x,2.5,-9.5,-.16,0,0,14));g.add(Cy(2.15,2.15,.7,Mt.H,x,7.6,-10.3,-.16,0,0,14));const fg=glow(0xff8030,4.2,.55,true);fg.position.set(x,8.6,-10.5);g.add(fg);D9.anim.push({k:'fun',o:fg});
  for(const z of[-6,6]){const t=turretT(Mt,2,.8);t.position.set(x-s*7.5,-9.6,z);g.add(t);}}
 /* 격납고: 열린 문 · 경고 줄무늬 · 사출 궤도 · 대기 중인 기체 */
 function hangar(g,s){const x=s*24.5;g.add(B(13,7.5,24,Mw.H,x,-6.2,0,0,0,0,4));g.add(B(13.6,.6,24.6,Mt.H,x,-2.2,0,0,0,0,3));g.add(B(.3,5.2,15,Mk,x-s*6.4,-7.2,0));g.add(B(.2,4.6,14,GW,x-s*6.2,-7.4,0));
  g.add(B(.34,.5,15.6,GY,x-s*6.6,-4.5,0));for(const z of[-7.9,7.9])g.add(B(.5,5.6,.5,GY,x-s*6.6,-7.2,z));
  for(const z of[-3.2,3.2]){g.add(B(11,.08,.22,GB,x-s*12.2,-9.93,z));g.add(B(11,.05,1.5,Mk,x-s*12.2,-9.97,z));}
  for(let k=0;k<4;k++)g.add(B(.9,.05,.9,GY,x-s*(8.5+k*2.4),-9.95,0,0,PI/4,0));
  const dl=glow(0xffb060,9,.42,true);dl.position.set(x-s*7.5,-7.4,0);g.add(dl);D9.anim.push({k:'hgl',o:dl});
  try{const f=ENEMY.dart.build();f.scale.setScalar(1.1);f.position.set(x-s*9.5,-9.1,3.2);f.rotation.y=s*PI/2;g.add(f);}catch(e){}
  for(const z of[-10,10]){const l=glow(0xff4050,1.1);l.position.set(x-s*6.6,-2,z);g.add(l);}
  g.userData.hangar={x:x-s*8,s};}
 /* 대공 포좌 · 수직 발사관 */
 function aa(g,s){for(const[ax,az]of[[-18,-12],[18,-4],[-21,6],[21,14],[-16,15],[16,-15]]){g.add(Cy(1.7,1.9,.8,Mw.D,ax,-9.6,az,0,0,0,14));const t=turretT(Mt,2,.75);t.position.set(ax,-9.2,az);g.add(t);D9.anim.push({k:'tur',o:t,t:9e9,y:1});}
  const vx=s*24.5;g.add(B(9,.5,13,Mw.D,vx,-9.75,0));for(let i=0;i<3;i++)for(let j=0;j<5;j++){g.add(B(1.9,.12,1.9,Mt.H,vx-2.6+i*2.6,-9.45,-5.2+j*2.6));g.add(B(1.9,.05,.1,Mt.G,vx-2.6+i*2.6,-9.38,-5.2+j*2.6+.95));}
  g.add(B(6,3,5,Mw.H,-s*25,-8.5,-10));g.add(B(.12,.4,3.6,GW,-s*25+s*3.05,-8.2,-10));const cr=new THREE.Group();cr.position.set(-s*25,-7,8);cr.add(Cy(.5,.6,7,Mw.D,0,3.5,0));cr.add(B(.5,.5,9,Mw.D,0,6.6,3.6));g.add(cr);}
 const KINDS=[['turret',-1],['hangar',1],['aa',1],['island',1],['turret',1],['hangar',-1],['aa',-1],['island',-1],['turret',-1]];
 const F={turret,island,hangar,aa};
 decks.forEach((old,i)=>{const z=old.position.z;deckG.remove(old);const g=new THREE.Group();const[k,s]=KINDS[i%KINDS.length];base(g);F[k](g,s);g.position.z=z;g.userData.kind=k;if(!window.__nobake)bakeTree(g);deckG.add(g);decks[i]=g;D9.mods.push(g);if(g.userData.hangar)D9.hang.push(g);});
 /* 멀리 보이는 함교(목적지) */
 const far=new THREE.Group();far.position.set(0,-10,-330);far.add(B(40,22,26,Mw.H,0,11,0,0,0,0,5));far.add(B(30,18,20,Mt.H,0,31,2,0,0,0,4));far.add(B(20,14,14,Mw.H,0,47,3,0,0,0,3));far.add(B(13,8,9,Mt.H,0,58,4,0,0,0,2));
 far.add(B(20.4,1.2,.3,GW,0,48,10.2));far.add(B(13.4,1,.3,GW,0,59,8.7));far.add(B(30.4,.8,.3,Mt.G,0,33,12.2));far.add(Cy(.6,.8,26,M.metal,0,75,4));far.add(B(16,.4,.4,M.metal,0,80,4));
 for(const s of[-1,1]){far.add(B(10,30,16,Mw.D,s*26,15,-4,0,0,0,3));const l=glow(0xff4050,3);l.position.set(s*26,31,-4);far.add(l);}
 const core=glow(0xff5030,16,.7,true);core.position.set(0,34,14);far.add(core);if(!window.__nobake)bakeTree(far);deckG.add(far);D9.far=far;D9.farCore=core;
}catch(e){console.warn('d9 deck',e);}})();
/* ---------- 갑판 애니메이션 · 격납고 출격 ---------- */
const _d9v=new THREE.Vector3();
function d9Tick(d,play){if(!deckG.visible)return;const lev=boss&&boss.def.key==='leviathan';if(D9.far){D9.far.visible=!boss;if(D9.farCore)D9.farCore.material.opacity=.5+.25*Math.sin(clock*2.2);}
 for(const a of D9.anim){const o=a.o;if(a.k==='rad')o.rotation.y+=d*a.v;else if(a.k==='fun')o.material.opacity=.4+.2*Math.sin(clock*7+o.position.z);else if(a.k==='hgl')o.material.opacity=.3+.14*Math.sin(clock*3);
  else if(a.k==='tur'){o.getWorldPosition(_d9v);if(_d9v.z>20||_d9v.z<-230)continue;const ty=Math.atan2(P.x-_d9v.x,-_d9v.z);let dy=ty-o.rotation.y;o.rotation.y+=dy*Math.min(1,d*1.6);
   if(a.t<1e8&&play&&!lev){a.t-=d;if(a.t<=0&&_d9v.z<-60&&_d9v.z>-200){a.t=rnd(5.5,9);for(const m of o.userData.mz||[]){m.material.opacity=1;}a.fl=.22;try{flare(_d9v.x,_d9v.y+1,_d9v.z+10,26,0xffb060,.22);SFX.boom&&SFX.boom(_d9v.x*.3);}catch(e){}
     /* 주포 일제사: 예고선 뒤 착탄 */try{const tx=clamp(P.x+rnd(-3,3),-11,11),ty2=clamp(P.y+rnd(-1.5,1.5),-3,6);teleZone(tx,ty2,3.2,3.2,1.25,()=>{explode(tx,ty2,0,1.6,[1,.6,.25],0xffa050);if(Math.hypot(P.x-tx,P.y-ty2)<2.3)hurt(14);},0xffa040);}catch(e){}}}
   if(a.fl>0){a.fl-=d;if(a.fl<=0)for(const m of o.userData.mz||[])m.material.opacity=0;}}}
 if(play&&!boss&&!mid&&sector===SECTORS.dread){D9.hgT-=d;if(D9.hgT<=0){D9.hgT=rnd(6,9)/Math.min(1.2,diff());let best=null;for(const g of D9.hang){const z=g.position.z;if(z<-70&&z>-170&&(!best||z>best.position.z))best=g;}
   if(best){const h=best.userData.hangar,z=best.position.z;try{flare(h.x,-7,z,22,0xffc070,.35);for(let i=0;i<2;i++)addEnemy('dart',h.x-h.s*(2+i*2.5),-6.5+i,z-4-i*5,{});SFX.whoosh&&SFX.whoosh();}catch(e){}}}}}
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex.apply(this,arguments);try{d9Tick(d,play);d9Boss(d,play);}catch(e){console.warn('d9',e);}};}
{const _as=applySector;applySector=function(sc){const r=_as.apply(this,arguments);try{D9.hgT=6;D9.mods.forEach((m,i)=>{m.position.z=40-i*40;});}catch(e){}return r;};}

/* ================= 기동 때 갑판이 함께 기울기 =================
   급강하: 갑판 앞쪽이 내려가 기체가 갑판을 따라 내려가는 것으로 보임 / 급상승: 앞쪽이 올라감 / 선회: 선회 쪽으로 갑판이 기움 */
if(typeof wbTarget==='function'){const _wt=wbTarget;wbTarget=function(){_wt.apply(this,arguments);try{if(sector===SECTORS.dread&&deckG.visible){WBD.sy=-WBD.sy*.85;WBD.oy=0;}}catch(e){}};}
{const _rf=renderFrame;renderFrame=function(){let on=false,r0=0;const mv=[];try{if(deckG.visible&&sector===SECTORS.dread&&state==='play'){const T=typeof TURN!=='undefined'?TURN:null;let tg=0;
    if(T&&T.t>=T.warn&&(T.kind==='left'||T.kind==='right')){const k=T.k||0;tg=-T.dir*.26*Math.sin(Math.PI*k);}
    D9.roll+=(tg-D9.roll)*.12;if(Math.abs(D9.roll)>.002){on=true;r0=deckG.rotation.z;deckG.rotation.z=r0+D9.roll;const tn=Math.tan(D9.roll);
     for(const e of enemies){if(!e.alive||!e.m||e.pos.y>-6)continue;const dy=e.m.position.x*tn;e.m.position.y+=dy;e.m.rotation.z+=D9.roll;mv.push(e.m,dy);}}}}catch(e){on=false;}
  try{return _rf.apply(this,arguments);}finally{if(on){deckG.rotation.z=r0;for(let i=0;i<mv.length;i+=2){mv[i].position.y-=mv[i+1];mv[i].rotation.z-=D9.roll;}}}};}

/* ================= 레비아탄: 함교 분리 ================= */
function d9Boss(d,play){const b=boss;if(!b||b.def.key!=='leviathan')return;const u=b.g.userData,i=u.inner;if(!i)return;
 if(b.ph2&&!b.sep&&b.st==='fight')d9Sep(b);const S=b.sep;if(!S)return;S.t+=d;const w=b.g.position;
 if(S.hull){const h=S.hull,k=S.t;h.position.y=-(k*k*1.5);h.rotation.z=S.sd*Math.min(.5,k*.05);h.rotation.x=-Math.min(.22,k*.025);
  S.ex-=d;if(S.ex<=0&&k<9){S.ex=rnd(.07,.16);try{const ez=w.z-rnd(10,200);explode(w.x+rnd(-18,18),w.y+h.position.y+rnd(0,6),ez,rnd(1.6,3.4),[1,.5,.22],0xff7040);if(Math.random()<.3)spawnDebris(w.x+rnd(-14,14),w.y+h.position.y+3,ez,5,3);}catch(e){}}
  if(S.pi<S.parts.length&&k>.35+S.pi*.3){const p=S.parts[S.pi++];try{if(p.alive)partDown(p);}catch(e){}}
  if(k>9.5){i.remove(h);S.hull=null;}}
 /* 함교: 떠오르고, 선체 없이 좌우로 크게 움직임 */
 const r=Math.min(1,S.t/3.2),e=1-(1-r)*(1-r);b.pose.y=S.y0+(S.y1-S.y0)*e;S.br.position.y=e*2;S.br.scale.setScalar(1+.25*e);try{b.core.obj.position.z=106.5-3.4*e;b.core.obj.position.y=12+3*e;}catch(x){}
 i.position.z=S.dz*(1-(1-Math.min(1,S.t/4.5))**2);if(S.t>3)i.position.x=Math.sin((S.t-3)*.8)*4.2*Math.min(1,(S.t-3)/2);
 for(const g of S.thr){g.material.opacity=.55+.35*Math.sin(clock*18+g.position.x);}
 if(play&&Math.random()<d*26){S.br.getWorldPosition(_d9v);sparks.spawn(_d9v.x+rnd(-7,7),_d9v.y-1,_d9v.z+rnd(-8,8),rnd(-3,3),rnd(-12,-4),rnd(-3,3),2,.9,.3,rnd(.4,.9),rnd(.4,.8),1.4);
  if(Math.random()<.3)smoke.spawn(_d9v.x+rnd(-6,6),_d9v.y-1,_d9v.z+rnd(-6,6),rnd(-1,1),rnd(-5,-2),rnd(-1,1),.1,.08,.08,rnd(1,1.6),rnd(1.6,2.6),1,5,.5);}
 b.decoT=1e9;}
function d9Sep(b){const u=b.g.userData,i=u.inner;let br=null;for(const c of i.children)if(c.isGroup&&Math.abs(c.position.z-118)<1&&Math.abs(c.position.x)<.01)br=c;if(!br){b.sep={t:0,thr:[],parts:[],br:i,y0:b.pose.y,y1:b.pose.y,pi:0,ex:0};return;}
 const keep=new Set([br,b.core.obj,u.mc]);for(const c of i.children)if(c.isMesh&&c.geometry===GEO.torT&&Math.abs(c.position.z-106.4)<.5)keep.add(c);
 const hull=new THREE.Group();for(const c of[...i.children])if(!keep.has(c))hull.add(c);i.add(hull);
 /* 함교를 독립 함선처럼: 용골 · 측면 포드 · 추력기 */
 const Mt=bossMat(0x5c606c,0xffb060),Mw=bossMat(0x3e424c,0xffd090),thr=[];
 br.add(B(14,3,26,Mw.D,0,-1.4,0,0,0,0,3));br.add(B(6,4,18,Mw.H,0,-4.4,-1,0,0,0,2));
 for(const s of[-1,1]){br.add(B(5,5,16,Mt.H,s*11.5,3,-2,0,0,s*.25,2));br.add(B(9,1,10,Mw.H,s*15,1.4,-4,0,0,s*.5));for(const z of[-8,4])br.add(Cz(.5,.4,6,M.metal,s*11.5,3.4,z+6,8));
  for(const z of[-6,6]){const g=glow(0x80d0ff,7,.8,true);g.position.set(s*6,-6.5,z);br.add(g);thr.push(g);br.add(Cy(1.3,1.9,2.4,Mw.D,s*6,-5.4,z,0,0,0,12));}}
 const eg=glow(0xff5030,22,.5,true);eg.position.set(0,12,-12);br.add(eg);thr.push(eg);
 if(u.mc){u.mc.position.set(0,7,104);}
 const parts=b.parts.filter(p=>p.kind!=='core'&&p.alive);
 b.pose=Object.assign({},b.pose); b.sep={t:0,hull,br,thr,parts,pi:0,ex:0,sd:Math.random()<.5?-1:1,y0:b.pose.y,y1:b.pose.y+5,dz:Math.max(0,-62-b.core.wp.z)};
 try{banner(d9T('함교 분리','BRIDGE SEPARATION'),d9T('레비아탄의 함교가 선체를 버리고 떠오른다','The Leviathan\'s bridge casts off its hull and rises'),'#ff7040');flash(.8);shake(1.6);slowmo(.4,1.6);SFX.boom&&SFX.boom(0);SFX.alarm&&SFX.alarm();
  const w=b.core.wp;for(let k=0;k<5;k++)ring(w.x,w.y-6,w.z,5+k*3,k%2?0xffffff:0xff7040,.7+k*.2);if(typeof clearEB==='function')clearEB(true);b.atk=Math.max(b.atk||0,4.5);b.cur=null;
  setTimeout(()=>{try{if(boss===b)cmSay('d9_sep','raven',[ '함교가 선체를 버렸다. 저게 레비아탄의 진짜 몸이다. 놓치지 마라.','The bridge has cast off its hull. That is the real Leviathan. Do not lose it.'],{pri:8,dur:4.6,ex:'command',cat:'boss',cd:1});}catch(e){}},1800);}catch(e){}}

/* ================= 위성 복구 임무 ================= */
/* 열린 우주에서만: 물속 · 행성 표면 · 갑판 위 · 생체 구역에는 인공위성이 있을 수 없다 */
const SAT_OK={nebula:1,asteroid:1,fleet:1,orbit:1,wreck:1,void:1,warfront:1,yard:1,horizon:1};
const satHere=()=>{try{const k=Object.keys(SECTORS).find(x=>SECTORS[x]===sector);return !!SAT_OK[k];}catch(e){return true;}};
if(typeof m68Pick==='function'){const _mp=m68Pick;m68Pick=function(){let t=_mp.apply(this,arguments);for(let n=0;n<8&&t==='sat'&&!satHere();n++)t=_mp.apply(this,arguments);if(t==='sat'&&!satHere())t='hunt';return t;};}
{const _ms=msnStart;msnStart=function(type){if(type==='sat'&&!satHere())type='hunt';return _ms.call(this,type);};}
let SATM=null;
function satModel(){if(!SATM){const cell=canvasTex(128,128,(g,w,h)=>{g.fillStyle='#0a1638';g.fillRect(0,0,w,h);for(let y=0;y<4;y++)for(let x=0;x<4;x++){const gr=g.createLinearGradient(x*32,y*32,x*32+32,y*32+32);gr.addColorStop(0,'#16306e');gr.addColorStop(1,'#0c1c48');g.fillStyle=gr;g.fillRect(x*32+1.5,y*32+1.5,29,29);}
   g.strokeStyle='rgba(190,205,230,.75)';g.lineWidth=1;for(let k=0;k<=4;k++){g.beginPath();g.moveTo(k*32,0);g.lineTo(k*32,h);g.moveTo(0,k*32);g.lineTo(w,k*32);g.stroke();}g.strokeStyle='rgba(220,230,255,.35)';for(let k=0;k<8;k++){g.beginPath();g.moveTo(0,k*16+8);g.lineTo(w,k*16+8);g.stroke();}});
  const foil=canvasTex(128,128,(g,w,h)=>{g.fillStyle='#b8842a';g.fillRect(0,0,w,h);for(let i=0;i<260;i++){g.fillStyle=`rgba(${200+rint(55)},${150+rint(80)},${40+rint(60)},${rnd(.15,.5)})`;const x=rnd(0,w),y=rnd(0,h);g.beginPath();g.moveTo(x,y);g.lineTo(x+rnd(-14,14),y+rnd(-14,14));g.lineTo(x+rnd(-14,14),y+rnd(-14,14));g.closePath();g.fill();}});
  SATM={gold:new THREE.MeshStandardMaterial({map:foil,color:0xffd27a,metalness:.95,roughness:.34,emissive:0x5a3a08,emissiveIntensity:.5}),
   cell:new THREE.MeshStandardMaterial({map:cell,color:0xffffff,metalness:.6,roughness:.25,emissive:0x1a3aa0,emissiveIntensity:.55}),
   back:new THREE.MeshStandardMaterial({color:0x8a8f98,metalness:.6,roughness:.5}),white:new THREE.MeshStandardMaterial({color:0xf2f4f6,metalness:.15,roughness:.45,emissive:0x8090a0,emissiveIntensity:.18,side:THREE.DoubleSide}),
   dark:new THREE.MeshStandardMaterial({color:0x23262c,metalness:.7,roughness:.5}),metal:new THREE.MeshStandardMaterial({color:0xb8bec8,metalness:.9,roughness:.3})};
  const pts=[];for(let k=0;k<=10;k++){const r=k/10;pts.push(new THREE.Vector2(r,r*r*.34));}SATM.dish=new THREE.LatheGeometry(pts,28);SATM.box=new THREE.BoxGeometry(1,1,1);SATM.cyl=new THREE.CylinderGeometry(1,1,1,10);SATM.cone=new THREE.CylinderGeometry(.35,1,1,12,1,true);}
 const S=SATM,g=new THREE.Group(),bx=(m,w,h,d,x,y,z,rx=0,ry=0,rz=0)=>{const o=new THREE.Mesh(S.box,m);o.scale.set(w,h,d);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);g.add(o);return o;},
  cy=(m,r,l,x,y,z,rx=0,ry=0,rz=0,r2)=>{const o=new THREE.Mesh(S.cyl,m);o.scale.set(r,l,r2||r);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);g.add(o);return o;};
 /* 본체(버스): 금박 단열재 · 흰 방열판 · 탑재부 */
 bx(S.gold,1.5,1.6,2.1,0,0,0);bx(S.white,1.2,.06,1.7,0,.83,0);bx(S.white,1.2,.06,1.7,0,-.83,0);bx(S.dark,1.1,1.1,.5,0,0,-1.25);bx(S.metal,.5,.5,.25,.3,.3,-1.6);bx(S.metal,.3,.3,.3,-.35,-.3,-1.6);
 /* 태양전지 날개: 요크 + 패널 3장씩 */
 for(const s of[-1,1]){cy(S.metal,.05,1.1,s*1.3,0,0,0,0,PI/2);cy(S.metal,.035,.9,s*1.55,0,.32,PI/2-.5,0,PI/2);cy(S.metal,.035,.9,s*1.55,0,-.32,PI/2+.5,0,PI/2);
  for(let k=0;k<3;k++){const px=s*(2.75+k*1.72);bx(S.cell,1.62,.05,1.75,px,.03,0);bx(S.back,1.62,.04,1.75,px,-.02,0);bx(S.metal,.05,.09,1.8,px+s*.84,0,0);}}
 /* 고이득 접시 안테나 + 급전 혼 + 지지대 */
 const d1=new THREE.Mesh(S.dish,S.white);d1.scale.setScalar(1.15);d1.position.set(0,1.25,-.2);g.add(d1);cy(S.metal,.07,.5,0,1.02,-.2);
 for(let k=0;k<3;k++){const a=k/3*TAU;cy(S.metal,.02,1.05,Math.cos(a)*.55,1.72,-.2+Math.sin(a)*.55,Math.sin(a)*.52,0,-Math.cos(a)*.52);}
 const horn=new THREE.Mesh(S.cone,S.metal);horn.scale.set(.16,.28,.16);horn.position.set(0,2.16,-.2);horn.rotation.x=PI;g.add(horn);
 const d2=new THREE.Mesh(S.dish,S.white);d2.scale.setScalar(.55);d2.position.set(.45,-1.05,.5);d2.rotation.x=PI;g.add(d2);cy(S.metal,.04,.3,.45,-.95,.5);
 /* 무지향 안테나 · 별 추적기 · 추력기 · 주 엔진 */
 cy(S.metal,.02,1.6,-.55,.9,.9,.5,0,.2);cy(S.metal,.02,1.3,.55,.9,.9,.6,0,-.25);cy(S.dark,.13,.4,-.5,.3,-1.5,PI/2);cy(S.dark,.13,.4,.5,-.3,-1.5,PI/2);
 for(const[x,y]of[[-.6,.65],[.6,.65],[-.6,-.65],[.6,-.65]]){const t=new THREE.Mesh(S.cone,S.dark);t.scale.set(.12,.2,.12);t.position.set(x,y,1.12);t.rotation.x=-PI/2;g.add(t);}
 const en=new THREE.Mesh(S.cone,S.dark);en.scale.set(.42,.6,.42);en.position.set(0,0,1.35);en.rotation.x=-PI/2;g.add(en);
 const l1=glow(0xff4040,.7,.9,true);l1.position.set(.76,.82,1.05);g.add(l1);const l2=glow(0x40ff80,.6,.9,true);l2.position.set(-.76,.82,1.05);g.add(l2);g.userData.blink=[l1,l2];
 g.rotation.set(1.0,.3,0);g.scale.setScalar(.85);const wrap=new THREE.Group();wrap.add(g);wrap.userData.sat=g;return wrap;}
window.__armada.dread159={D9,satModel,SAT_OK};
