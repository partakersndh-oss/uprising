/* 오버드라이브 아마다 — v7 보스 디자인·항성 연출 업그레이드
   · 아스트레아 항성 채굴 요새 / 카론급 궤도 요새 전면 재설계 (트러스 골조·벌집 집광 반사경·거주 모듈·방열판·채굴 척추·항법등)
   · 헬리오스·네메시스·오메가·레비아탄 선체 표면 디테일(그리블) 자동 부착: 레이캐스트로 실제 표면을 찾아 장비·창문열·안테나·항법등 배치
   · 항성 코로나 섹터: 셰이더 기반 항성(쌀알 무늬·흑점·주연 감광), 코로나 스트리머, 플라즈마 홍염, 플레어 분출 + 플라즈마 장막 */
'use strict';
/* ================= 디테일 키트 ================= */
const srand=s=>()=>{s=(s*16807)%2147483647;return(s-1)/2147483646;};
const _ua=V3(),_ub=V3(),_uc=V3(),_ud=V3(),_uq=new THREE.Quaternion();
const GOLD_M=new THREE.MeshStandardMaterial({color:0xffe2a8,metalness:1,roughness:.14,emissive:0xff8a20,emissiveIntensity:.32});
const GLASS_M=new THREE.MeshStandardMaterial({color:0xfff0d0,metalness:.2,roughness:.02,emissive:0xffa030,emissiveIntensity:.55,transparent:true,opacity:.38,depthWrite:false});
const WIN_W=glowM(0xffe2a0,2.4),WIN_C=glowM(0x9ae8ff,2.4);
/* a→b 사이 막대 */
const ZAX=V3(0,0,1);function rod(par,a,b,t,mat){const L=a.distanceTo(b);if(L<1e-3)return;const m=mesh(GEO.box,mat);m.position.lerpVectors(a,b,.5);m.quaternion.setFromUnitVectors(ZAX,_ud.subVectors(b,a).normalize());m.scale.set(t,t,L);par.add(m);return m;}
/* 사각 트러스: a→b, 폭 w, 마디마다 대각 보강재 */
function truss(par,a,b,w,mat,t=.09){const dir=_ua.subVectors(b,a).normalize().clone();const up=Math.abs(dir.y)>.9?V3(1,0,0):V3(0,1,0);const s1=V3().crossVectors(dir,up).normalize().multiplyScalar(w/2),s2=V3().crossVectors(dir,s1).normalize().multiplyScalar(w/2);
 const cs=[V3().add(s1).add(s2),V3().add(s1).sub(s2),V3().sub(s1).sub(s2),V3().sub(s1).add(s2)];const L=a.distanceTo(b),n=Math.max(1,Math.round(L/(w*1.3)));
 const P=(k,c)=>V3().copy(a).addScaledVector(dir,L*k/n).add(cs[c]);
 for(let c=0;c<4;c++)rod(par,P(0,c),P(n,c),t,mat);
 for(let k=0;k<n;k++){for(let c=0;c<4;c++)rod(par,P(k,c),P(k+1,(c+1)%4),t*.7,mat);}
 for(let k=0;k<=n;k+=Math.max(1,Math.floor(n/3)))for(let c=0;c<4;c++)rod(par,P(k,c),P(k,(c+1)%4),t*.8,mat);}
/* 창문열 */
function windows(par,x,y,z,n,dx,dy,dz,mat=WIN_W,sz=.12){for(let i=0;i<n;i++)par.add(mesh(GEO.box,mat,x+dx*i,y+dy*i,z+dz*i,0,0,0,[sz*1.4,sz,sz*.6]));}
/* 항법등 */
function navLight(g,x,y,z,col,ph=0,size=1.4,owner=g){const l=glow(col,size,1,true);l.position.set(x,y,z);l.userData.ph=ph;g.add(l);(owner.userData.blink=owner.userData.blink||[]).push(l);return l;}
/* 접시 안테나 */
const DISH_G=cachedG('dishLathe',()=>{const pts=[];for(let i=0;i<=10;i++){const r=i/10;pts.push(new THREE.Vector2(r,r*r*.45));}const g=new THREE.LatheGeometry(pts,20);g.rotateX(-PI/2);return g;});
function dish(par,x,y,z,r,mat,rx=0,ry=0){const d=new THREE.Group();d.position.set(x,y,z);d.rotation.set(rx,ry,0);d.add(mesh(DISH_G,mat,0,0,0,0,0,0,[r,r,r]));d.add(Cz(.04*r,.04*r,r*.9,M.metal,0,0,r*.45,6));d.add(mesh(GEO.sph,glowM(0xffe0a0,2),0,0,r*.9,0,0,0,.08*r));par.add(d);return d;}
/* 육각 벌집 셀 */
const HEX_G=cachedG('hexCell',()=>{const g=new THREE.CylinderGeometry(.4,.4,.07,6);g.rotateX(PI/2);g.rotateZ(PI/6);return g;});
const HEXB_G=cachedG('hexBack',()=>{const g=new THREE.CylinderGeometry(2.35,2.15,.32,6);g.rotateX(PI/2);g.rotateZ(PI/6);return g;});
const HEXR_G=cachedG('hexRim',()=>{const g=new THREE.TorusGeometry(2.3,.09,4,6);g.rotateZ(PI/6);return g;});

/* ================= 아스트레아 항성 채굴 요새 (재설계) ================= */
ASTREA.sub='벌집 집광 반사경 6기 · 집속 태양광 · 채굴 척추';
ASTREA.build=function(){const Mt=bossMat(0x8c8476,0xffb040),Mk=bossMat(0x4a4640,0xff8a20),g=new THREE.Group(),parts=[];const R=srand(7);
 /* --- 중앙 태양로 --- */
 const core=mesh(GEO.sph,glowM(0xfff2c8,3.6),0,0,.9,0,0,0,1.55);g.add(core);
 g.add(mesh(GEO.sph,GLASS_M,0,0,.7,0,0,0,[2.7,2.7,1.45]));
 for(let k=0;k<12;k++){const a=k/12*TAU,p=new THREE.Group();p.position.set(Math.cos(a)*3.05,Math.sin(a)*3.05,.4);p.rotation.z=a-PI/2;p.add(B(1.25,1.9,.32,Mt.H,0,0,0,-.42,0,0,2));p.add(B(.9,.06,.05,Mt.G,0,.55,.17,-.42,0,0));g.add(p);}
 g.add(Cz(4.3,4.4,2.4,Mt.H,0,0,-.7,28,3));for(const z of[.55,-1.95])g.add(mesh(GEO.torT,Mk.D,0,0,z,0,0,0,4.4));
 for(let k=0;k<32;k++){const a=k/32*TAU;g.add(mesh(GEO.box,k%4?WIN_W:Mt.G,Math.cos(a)*4.42,Math.sin(a)*4.42,-.7,0,0,a,[.1,.32,.5]));}
 for(let k=0;k<8;k++){const a=k/8*TAU+PI/8,b=new THREE.Group();b.position.set(Math.cos(a)*4.7,Math.sin(a)*4.7,-.7);b.rotation.z=a;b.add(B(1.3,2.4,2.8,Mk.D,0,0,0,0,0,0,2));b.add(B(.9,1.8,.2,Mt.H,.66,0,0));b.add(B(.12,1.5,.12,Mt.G,.75,0,1.3));windows(b,.66,-.7,-1,4,0,.45,0,WIN_W,.1);g.add(b);}
 /* 후방 원자로 스택 + 방열판 */
 g.add(Cz(3.6,2.8,3,Mk.D,0,0,-3.6,24,2));g.add(Cz(2.8,2.1,2.6,Mt.H,0,0,-6.3,20,2));for(const z of[-2.4,-4.8,-5.4,-7.4])g.add(mesh(GEO.torT,Mt.G,0,0,z,0,0,0,z>-3?3.5:2.6));
 for(let k=0;k<4;k++){const a=k/4*TAU+PI/4,rf=new THREE.Group();rf.rotation.z=a;rf.position.z=-4.6;rf.add(B(4.6,.1,3.6,Mk.D,5.4,0,0,0,0,0,2));for(let i=0;i<5;i++)rf.add(B(4.3,.12,.07,Mt.G,5.4,0,-1.4+i*.7));rf.add(B(.5,.5,3.8,Mt.H,3,0,0));g.add(rf);}
 /* --- 회전 고리: 타원 트러스 + 거주 모듈 + 반사경 --- */
 const ring=new THREE.Group();g.add(ring);const rx=9.6,ry=5.8,RP=k=>V3(Math.cos(k/24*TAU)*rx,Math.sin(k/24*TAU)*ry,0);
 for(let k=0;k<24;k++)truss(ring,RP(k),RP(k+1),.85,Mk.D,.1);
 for(let k=0;k<24;k++){const a=k/24*TAU,p=RP(k);if(k%4===2)continue;if(k%2===0){const hm=new THREE.Group();hm.position.copy(p);hm.rotation.z=Math.atan2(Math.sin(a)*rx,Math.cos(a)*ry);hm.add(B(1.7,1.3,2.2,Mt.H,0,0,0,0,0,0,2));hm.add(B(1.9,.2,2.4,Mk.D,0,.75,0));windows(hm,-.6,0,1.12,5,.3,0,0,WIN_W,.11);hm.add(Cz(.35,.35,.8,Mk.D,0,-.9,0,8));ring.add(hm);}
  else ring.add(mesh(GEO.box,Mk.D,p.x,p.y,0,0,0,a,[.5,.5,1.3]));}
 /* 바퀴살 트러스 (고리↔태양로) */
 for(let k=0;k<6;k++){const a=k/6*TAU,p=RP(k*4);const a0=V3(Math.cos(a)*5.2,Math.sin(a)*5.2,-.7);truss(ring,a0,V3(p.x*.97,p.y*.97,-.2),.6,Mk.D,.08);}
 /* 벌집 집광 반사경 6기 */
 const hexPos=[];for(let q=-2;q<=2;q++)for(let r=-2;r<=2;r++){if(Math.abs(q+r)>2)continue;hexPos.push([.46*Math.sqrt(3)*(q+r/2),.46*1.5*r]);}
 for(let k=0;k<6;k++){const a=k/6*TAU+PI/6,p=RP(k*4+2),m=new THREE.Group();m.position.set(p.x,p.y,1.5);
  m.add(B(1.1,1.1,1.9,Mk.D,0,0,-.9,0,0,0,2));m.add(Cz(.55,.7,.6,Mt.H,0,0,-.1,10));for(const s of[-1,1])m.add(B(.24,.24,1.6,Mt.H,s*2.05,0,-.5));
  const dsh=new THREE.Group();dsh.rotation.set(-p.y*.012,p.x*.012,0);m.add(dsh);dsh.add(mesh(HEXB_G,Mk.D,0,0,-.12));dsh.add(mesh(HEXR_G,Mt.H,0,0,.06));
  for(const[x,y]of hexPos)dsh.add(mesh(HEX_G,GOLD_M,x,y,.1+(x*x+y*y)*.045));
  for(let i=0;i<3;i++){const sa=i/3*TAU+PI/2;rod(dsh,V3(Math.cos(sa)*2.1,Math.sin(sa)*2.1,.1),V3(0,0,2.1),.07,Mt.H);}
  dsh.add(mesh(GEO.oct,glowM(0xffe8a0,3),0,0,2.15,0,0,0,.3));dsh.add(Cz(.18,.26,.5,Mk.D,0,0,1.9,8));
  const ch=glow(0xffe080,3,0,true);ch.position.z=2.3;dsh.add(ch);m.userData={ch};ring.add(m);parts.push({kind:'mirror',obj:m,r:2.3,hp:110,off:V3(0,0,1)});}
 /* --- 후방 채굴 척추 --- */
 truss(g,V3(0,0,-7.5),V3(0,0,-27),1.4,Mk.D,.12);
 for(let i=0;i<3;i++){const z=-10-i*5.4;for(const[sx,sy]of[[1,1],[-1,1],[1,-1],[-1,-1]]){const cl=R();g.add(B(1.1,1.1,2.8,cl<.33?Mt.H:cl<.66?Mk.D:Mt.D,sx*1.35,sy*1.35,z,0,0,0,2));}g.add(mesh(GEO.torT,Mt.G,0,0,z-1.9,0,0,0,1.6));}
 for(const s of[-1,1]){g.add(mesh(GEO.sph,Mt.H,s*2.6,0,-21,0,0,0,1.5));g.add(mesh(GEO.torT,Mk.D,s*2.6,0,-21,0,PI/2,0,1.55));rod(g,V3(s*1.2,0,-21),V3(s*1.9,0,-21),.3,Mk.D);}
 g.add(B(3.4,3.4,3,Mk.D,0,0,-28.5,0,0,0,2));for(const[sx,sy]of[[1,1],[-1,1],[1,-1],[-1,-1]]){g.add(Cz(.7,.55,1.4,M.metal,sx*.9,sy*.9,-30.6,12));const e=glow(0xffa040,4.2);e.position.set(sx*.9,sy*.9,-31.6);g.add(e);}
 dish(g,0,5.2,-3.5,1.6,Mt.H,-.6,0);rod(g,V3(0,3.9,-3.5),V3(0,4.9,-3.5),.25,Mk.D);
 /* 항법등 */
 navLight(g,0,ry+.9,0,0xff3030,0);navLight(g,0,-ry-.9,0,0xff3030,.5);navLight(g,rx+.9,0,0,0x30ff60,.25);navLight(g,-rx-.9,0,0,0x30ff60,.75);navLight(g,0,0,-31,0xffffff,.4,2);
 const gl=glow(0xffd060,26,.6,true);gl.position.z=-4;g.add(gl);const mc=glow(0xffffff,2,0,true);mc.position.z=2.1;g.add(mc);
 parts.push({kind:'core',obj:core,r:3.2,hp:1});g.userData.ring=ring;g.userData.mc=mc;g.userData.gl=gl;return{g,parts,front:2.4};};

/* ================= 카론급 궤도 요새 (재설계) ================= */
{const CH=BOSSES.find(b=>b.key==='charon');CH.sub='이중 회전 고리 · 십자 레이저 · 방어탑 12기';
 CH.build=function(){const Mt=bossMat(0x5a4e62,0xff3060),Mk=bossMat(0x34303a,0xff4070),g=new THREE.Group(),parts=[];
  g.add(mesh(GEO.sph,Mt.H,0,0,0,0,0,0,3.2));for(const z of[-1.6,0,1.6])g.add(mesh(GEO.torT,Mk.D,0,0,z,0,0,0,z?2.75:3.25));
  for(let k=0;k<8;k++){const a=k*TAU/8,b=new THREE.Group();b.position.set(Math.cos(a)*3.4,Math.sin(a)*3.4,.4);b.rotation.z=a;b.add(B(1.4,2.4,1.9,Mk.D,0,0,0,0,0,0,2));b.add(B(.2,1.9,1.6,Mt.H,.75,0,0));windows(b,.8,-.8,.95,4,0,.5,0,WIN_C,.1);b.add(B(.1,.1,1.4,Mt.G,.86,0,0));g.add(b);}
  const core=mesh(GEO.sph,glowM(0xff2060,3.2),0,0,3.1,0,0,0,1.4);g.add(core);g.add(Cz(1.9,2.3,1.2,Mk.D,0,0,2.4,16));for(let k=0;k<10;k++){const a=k/10*TAU;g.add(B(.8,.3,.25,Mt.H,Math.cos(a)*1.85,Math.sin(a)*1.85,3.05,0,0,a+PI/2));}
  const cg=glow(0xff2a6a,11,1,true);cg.position.z=4.2;cg.userData.base=11;g.add(cg);
  const r1=new THREE.Group(),r2=new THREE.Group();g.add(r1,r2);
  r1.add(mesh(GEO.torT,Mk.D,0,0,0,0,0,0,7));r1.add(mesh(GEO.torT,Mt.H,0,0,.5,0,0,0,6.55));r1.add(mesh(GEO.torT,Mt.H,0,0,-.5,0,0,0,6.55));
  for(let k=0;k<16;k++){const a=k*TAU/16,h=new THREE.Group();h.position.set(Math.cos(a)*7,Math.sin(a)*7,0);h.rotation.z=a;h.add(B(1.3,1.5,1.8,Mt.H,0,0,0,0,0,0,2));h.add(B(1.5,.16,2,Mk.D,0,.8,0));windows(h,.66,-.5,.6,3,0,.5,0,WIN_C,.1);if(k%4===0)dish(h,.9,0,.4,.7,Mt.H,0,PI/2);r1.add(h);if(k%2)navLight(r1,Math.cos(a)*7.8,Math.sin(a)*7.8,.6,0xff3060,k*.13,1.1,g);}
  for(let k=0;k<8;k++){const a=k*TAU/8+PI/16;truss(r1,V3(Math.cos(a)*3.6,Math.sin(a)*3.6,0),V3(Math.cos(a)*6.3,Math.sin(a)*6.3,0),.5,Mk.D,.07);}
  r2.add(mesh(GEO.torT,Mk.D,0,0,0,0,0,0,9.5));for(let k=0;k<24;k++){const a=k*TAU/24;r2.add(B(2.3,.8,1.5,k%2?Mt.H:Mk.D,Math.cos(a)*9.5,Math.sin(a)*9.5,0,0,0,a+PI/2,2));}
  for(let k=0;k<12;k++){const a=k*TAU/12+PI/24,t=new THREE.Group();t.position.set(Math.cos(a)*10.4,Math.sin(a)*10.4,0);t.rotation.z=a-PI/2;t.add(Cz(.55,.7,.9,Mk.D,0,0,0,10));t.add(B(1,1.1,.9,Mt.H,0,.75,0));for(const s of[-1,1])t.add(B(.13,1.5,.13,M.metal,s*.22,1.6,0));t.add(mesh(GEO.sph,glowM(0xff3060,2.5),0,.75,.5,0,0,0,.14));r2.add(t);}
  for(let k=0;k<4;k++){const a=k*TAU/4+PI/4,pod=new THREE.Group();pod.position.set(Math.cos(a)*5,Math.sin(a)*5,1.6);pod.add(Cz(.9,1.1,1,Mk.D,0,0,-.4,12));pod.add(B(1.8,1.3,1.4,Mt.H,0,0,.3,0,0,0,2));for(const s of[-1,1])pod.add(Cz(.13,.16,1.7,M.metal,s*.38,0,1.4,8));pod.add(mesh(GEO.sph,glowM(0xff3060,3),0,.45,.95,0,0,0,.3));const ch=glow(0xff3060,2.4,0,true);ch.position.z=2.3;pod.add(ch);pod.userData={ch};g.add(pod);parts.push({kind:'turret',obj:pod,r:1.9,hp:110});}
  truss(g,V3(0,3,-1),V3(0,7.4,-2.4),.5,Mk.D,.07);dish(g,0,7.6,-2.4,1.4,Mt.H,-.9,0);navLight(g,0,8.8,-2.4,0xffffff,.2,1.6);
  for(const x of[-3.6,0,3.6]){g.add(Cz(1,.8,1.6,M.metal,x,0,-3.4,14));const e=glow(0xff4a8a,4);e.position.set(x,0,-4.4);g.add(e);}
  parts.push({kind:'core',obj:core,r:2.6,hp:1});g.userData.r1=r1;g.userData.r2=r2;g.userData.cg=cg;g.scale.setScalar(1.25);return{g,parts,front:5};};}

/* ================= 기존 전함급 보스 표면 디테일 (그리블) ================= */
function greeble(g,parts,seed,o={}){const R=srand(seed),Mt=bossMat(o.hull||0x50525c,o.em||0x60c8ff);g.updateMatrixWorld(true);const ex=new Set();
 const refRoots=[...parts.map(p=>p.obj),...Object.entries(g.userData||{}).filter(([k,v])=>k!=='inner'&&v&&v.isObject3D&&v!==g).map(e=>e[1])];refRoots.forEach(r=>r.traverse(x=>ex.add(x)));
 const hulls=[];g.traverse(m=>{if(!m.isMesh||ex.has(m))return;const mt=m.material;if(mt.isMeshBasicMaterial||mt.transparent||((mt.emissiveIntensity||0)>1.4&&!mt.map))return;hulls.push(m);});
 const box=new THREE.Box3();hulls.forEach(h=>box.expandByObject(h));const inv=new THREE.Matrix4().copy(g.matrixWorld).invert(),nm=new THREE.Matrix3().getNormalMatrix(inv);const rc=new THREE.Raycaster();
 const place=(orig,dir)=>{rc.set(orig,dir);const h=rc.intersectObjects(hulls,false)[0];if(!h||!h.face)return null;const n=h.face.normal.clone().transformDirection(h.object.matrixWorld);return{p:h.point.clone().applyMatrix4(inv),n:n.applyMatrix3(nm).normalize()};};
 const add=(m,hit,off=0)=>{m.position.copy(hit.p).addScaledVector(hit.n,off);m.quaternion.setFromUnitVectors(V3(0,1,0),hit.n);if(m.isGroup)m.userData.grb=1;g.add(m);return m;};
 const sx=box.max.x-box.min.x,sz=box.max.z-box.min.z,N=Math.round((o.dens||1)*Math.min(160,sx*sz*.55));
 for(let i=0;i<N;i++){const x=lerp(box.min.x,box.max.x,R()),z=lerp(box.min.z,box.max.z,R());const hit=place(V3(x,box.max.y+5,z).applyMatrix4(g.matrixWorld),V3(0,-1,0));if(!hit||hit.n.y<.75)continue;const r=R();
  if(r<.45){const k2=clamp(sx/14,.9,2.2),w=(.25+R()*.9)*k2,d=(.25+R()*1.4)*k2,h=(.12+R()*.4)*k2;const m=add(mesh(GEO.box,R()<.5?Mt.D:Mt.H,0,0,0,0,0,0,[w,h,d]),hit,h/2);m.rotateY(R()<.5?0:PI/2);}
  else if(r<.62){const m=add(new THREE.Group(),hit);m.add(Cz(.25,.3,.18,Mt.D,0,.09,0,8));m.children[0].rotation.x=0;m.add(mesh(GEO.box,Mt.G,0,.2,0,0,0,0,[.3,.04,.3]));}
  else if(r<.74){const h=.8+R()*1.6,m=add(new THREE.Group(),hit);m.add(mesh(GEO.box,M.metal,0,h/2,0,0,0,0,[.05,h,.05]));m.add(mesh(GEO.box,M.metal,0,h*.8,0,0,0,0,[.4,.04,.04]));if(R()<.5){const l=glow(R()<.5?0xff3030:0xffffff,.9,1,true);l.position.y=h+.05;l.userData.ph=R();m.add(l);(g.userData.blink=g.userData.blink||[]).push(l);}}
  else if(r<.86){const m=add(new THREE.Group(),hit);for(let k=0;k<4;k++)m.add(mesh(GEO.box,Mt.D,0,.06,-.45+k*.3,0,0,0,[.9,.12,.12]));}
  else{const m=add(mesh(GEO.box,o.win||WIN_C,0,0,0,0,0,0,[.5+R()*.8,.05,.14]),hit,.03);m.rotateY(R()<.5?0:PI/2);}}
 /* 측면 창문열 */
 for(let i=0;i<Math.round(N*.6);i++){const s=R()<.5?-1:1,y=lerp(box.min.y,box.max.y,.2+R()*.6),z=lerp(box.min.z,box.max.z,R());const hit=place(V3(s*(box.max.x+5),y,z).applyMatrix4(g.matrixWorld),V3(-s,0,0).transformDirection(g.matrixWorld));if(!hit||Math.abs(hit.n.x)<.7)continue;
  const n=3+Math.floor(R()*6);for(let k=0;k<n;k++){const m=mesh(GEO.box,o.win||WIN_C,0,0,0,0,0,0,[.04,.1,.18]);m.position.copy(hit.p).addScaledVector(hit.n,.02);m.position.z+=k*.32;g.add(m);}}
 /* 정면(플레이어 쪽) 패널·창문 격자 */
 const S=o.scale||clamp(sx/14,.9,2.2);for(let i=0;i<Math.round(N*.9);i++){const x=lerp(box.min.x,box.max.x,R()),y=lerp(box.min.y,box.max.y,R());const hit=place(V3(x,y,box.max.z+6).applyMatrix4(g.matrixWorld),V3(0,0,-1).transformDirection(g.matrixWorld));if(!hit||hit.n.z<.5)continue;const r=R();
  if(r<.4){const w=(.6+R()*1.6)*S,h=(.4+R()*1.2)*S;const m=add(mesh(GEO.box,R()<.5?Mt.D:Mt.H,0,0,0,0,0,0,[w,.12*S,h]),hit,.06*S);}
  else if(r<.7){const cols=3+Math.floor(R()*5),rows=1+Math.floor(R()*3);const m=add(new THREE.Group(),hit,.04);for(let a=0;a<cols;a++)for(let b=0;b<rows;b++)m.add(mesh(GEO.box,o.win||WIN_C,(a-cols/2)*.3*S,0,(b-rows/2)*.28*S,0,0,0,[.16*S,.04,.1*S]));}
  else if(r<.85){const m=add(new THREE.Group(),hit,.05);for(let k=0;k<5;k++)m.add(mesh(GEO.box,Mt.D,0,0,(-.5+k*.25)*S,0,0,0,[1.1*S,.1,.1*S]));}
  else{const m=add(mesh(GEO.box,Mt.G,0,0,0,0,0,0,[(1+R()*2)*S,.05,.08*S]),hit,.04);}}
 /* 그리블 묶음 평탄화(병합 효율) */
 g.updateMatrixWorld(true);for(const c of g.children.slice()){if(c.isGroup&&c.userData.grb){for(const k of c.children.slice())g.attach(k);g.remove(c);}}
 if(g.userData.blink&&g.userData.blink.length>10){const keep=g.userData.blink.slice(0,10);g.userData.blink.slice(10).forEach(l=>l.parent&&l.parent.remove(l));g.userData.blink=keep;}
 /* 외곽 항법등 */
 for(const[d,c]of[[V3(1,0,0),0x30ff60],[V3(-1,0,0),0xff3030]]){const hit=place(V3(d.x*(box.max.x+6),(box.min.y+box.max.y)/2,(box.min.z+box.max.z)/2).applyMatrix4(g.matrixWorld),d.clone().negate().transformDirection(g.matrixWorld));if(hit)navLight(g,hit.p.x+hit.n.x*.2,hit.p.y,hit.p.z,c,R(),1.6);}
 return g;}
const GREEBLE={helios:{seed:11,dens:1.8,scale:1.6,hull:0x5a5250,em:0xff8a40,win:WIN_W},nemesis:{seed:23,dens:2.4,scale:1.8,hull:0x4a5260},omega:{seed:37,dens:2,scale:1.5,hull:0x3e4252,em:0x50c8ff},leviathan:{seed:41,dens:.6,hull:0x4a4a52,win:WIN_W}};
for(const def of[...BOSSES,...Object.values(SPECIAL_BOSSES)]){const cfg=GREEBLE[def.key];if(!cfg)continue;const ob=def.build;def.build=function(){const r=ob.call(def);greeble(r.g,r.parts,cfg.seed,cfg);if(!window.__nobake)bakeTree(r.g,r.parts.map(p=>p.obj),'G_'+def.key);return r;};}
for(const def of[ASTREA,BOSSES.find(b=>b.key==='charon')]){const ob=def.build;def.build=function(){const r=ob.call(def);if(!window.__nobake)bakeTree(r.g,r.parts.map(p=>p.obj),'V7_'+def.key);return r;};}
/* 항법등 점멸 */
function blinkUpdate(g){const bl=g&&g.userData.blink;if(!bl)return;for(const l of bl){const k=(clock*.9+l.userData.ph)%1;l.material.opacity=k<.12?1:k<.2?.15:0;}}

/* ================= 항성 코로나: 셰이더 항성 ================= */
const NOISE_GLSL=`float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n3(p);p=p*2.03+vec3(1.7,9.2,3.1);a*=.5;}return v;}`;
const SUN_U={uT:{value:0},uFlare:{value:0}};
const sunMat=new THREE.ShaderMaterial({uniforms:SUN_U,fog:false,
 vertexShader:`varying vec3 vN,vP,vV;void main(){vP=position;vec4 w=modelMatrix*vec4(position,1.);vN=normalize(mat3(modelMatrix)*normal);vV=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
 fragmentShader:`uniform float uT,uFlare;varying vec3 vN,vP,vV;${NOISE_GLSL}
 void main(){vec3 n=normalize(vN);float mu=clamp(dot(n,normalize(vV)),0.,1.);vec3 p=normalize(vP);
  float t=uT*.04;float gran=fbm(p*9.+vec3(t,-t,t*.5));float cell=1.-abs(n3(p*42.+vec3(0.,t*3.,0.))*2.-1.);cell=pow(cell,4.);
  float act=fbm(p*3.2-vec3(t*.6));float spots=smoothstep(.66,.74,fbm(p*2.1+vec3(7.,3.,1.)));float pen=smoothstep(.6,.66,fbm(p*2.1+vec3(7.,3.,1.)));
  vec3 c=mix(vec3(1.,.32,.04),vec3(1.,.78,.32),gran);c+=vec3(1.,.7,.3)*cell*.35;c=mix(c,vec3(1.,.96,.78),smoothstep(.55,.8,act)*.8);
  c*=mix(1.,.55,pen);c*=mix(1.,.12,spots);
  float limb=pow(mu,.62);c*=.2+.9*limb;c+=vec3(1.,.3,.05)*pow(1.-mu,3.)*.6;
  c*=.82+uFlare*1.1;gl_FragColor=vec4(c,1.);}`});
const coronaMat=new THREE.ShaderMaterial({uniforms:{uT:SUN_U.uT,uFlare:SUN_U.uFlare},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false,
 vertexShader:`varying vec2 vUv;void main(){vUv=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`uniform float uT,uFlare;varying vec2 vUv;${NOISE_GLSL}
 void main(){float r=length(vUv)*2.;float a=atan(vUv.y,vUv.x);if(r<.985)discard;float d=r-1.;
  float str=fbm(vec3(cos(a)*3.,sin(a)*3.,uT*.05))*.8+fbm(vec3(a*7.,d*1.5-uT*.08,1.))*.6;
  float I=(exp(-d*3.2)*(.3+str*.8)+exp(-d*14.)*.9)*.7;I*=smoothstep(.985,1.01,r)*(1.+uFlare*1.2);
  vec3 c=mix(vec3(1.,.35,.06),vec3(1.,.85,.5),exp(-d*6.));gl_FragColor=vec4(c*I,I);}`});
const promMat=()=>new THREE.ShaderMaterial({uniforms:{uT:SUN_U.uT,uOp:{value:1},uSeed:{value:rnd(0,50)},uHot:{value:0}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,fog:false,
 vertexShader:`varying vec2 vUv;varying vec3 vN,vV;void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);vN=normalize(mat3(modelMatrix)*normal);vV=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
 fragmentShader:`uniform float uT,uOp,uSeed,uHot;varying vec2 vUv;varying vec3 vN,vV;${NOISE_GLSL}
 void main(){float f=fbm(vec3(vUv.x*9.-uT*.35,vUv.y*2.,uSeed));float f2=fbm(vec3(vUv.x*22.+uT*.5,vUv.y*5.,uSeed+4.));
  float edge=pow(abs(dot(normalize(vN),normalize(vV))),1.4);float ends=smoothstep(0.,.1,vUv.x)*smoothstep(1.,.9,vUv.x);
  float I=edge*(.25+f*1.1)*(.6+f2*.8)*uOp;vec3 c=mix(vec3(1.,.22,.04),vec3(1.,.72,.32),f+uHot*.4);
  float base=1.-smoothstep(0.,.18,min(vUv.x,1.-vUv.x));c+=vec3(1.,.9,.6)*base*.6;gl_FragColor=vec4(c*I*(1.6+uHot*2.),I*ends);}`});
{const ud=solarG.userData,body=ud.body,C=body.position.clone(),RS=420;solarG.children.forEach(c=>{if(c.isSprite)c.material.opacity*=.45;});if(body.material.map)body.material.map.dispose();body.material.dispose();body.material=sunMat;
 ud.arcs.forEach(a=>{solarG.remove(a);a.geometry.dispose();});ud.arcs=[];
 const cor=new THREE.Mesh(new THREE.PlaneGeometry(RS*4,RS*4),coronaMat);cor.position.copy(C).add(V3(0,0,30));solarG.add(cor);ud.corona=cor;
 const proms=[];for(let k=0;k<8;k++){const t=-1.5+k*(3/7)+rnd(-.12,.12),w=rnd(30,75),h=rnd(45,120),gs=[];
  for(let s=0;s<3;s++){const ws=w*(1+s*.12),hs=h*(1-s*.1),tw=rnd(-12,12);const curve=new THREE.CatmullRomCurve3(Array.from({length:9},(_,i)=>{const th=i/8*PI;return V3(Math.cos(th)*ws,Math.sin(th)*hs*(1+.15*Math.sin(th*3+s)),Math.sin(th*2)*tw);}));gs.push(new THREE.TubeGeometry(curve,40,rnd(3,6.5)*(1-s*.25),8,false));}
  const geo=THREE.BufferGeometryUtils.mergeBufferGeometries(gs);gs.forEach(x=>x.dispose());const m=new THREE.Mesh(geo,promMat());const g=new THREE.Group();g.position.set(C.x+Math.sin(t)*RS*.985,C.y+Math.cos(t)*RS*.985,C.z+10);g.rotation.z=-t;g.add(m);solarG.add(g);proms.push({g,m,ph:rnd(0,9),erupt:0});}
 ud.proms=proms;ud.C=C;}
/* 행성 배경 숨김(항성 섹터) */
const _applySectorV7=applySector;applySector=function(sc){_applySectorV7(sc);if(sc===SECTORS.solar)planet.visible=false;};
/* ---- 플레어 분출 + 플라즈마 장막 ---- */
const curtainMat=new THREE.ShaderMaterial({uniforms:{uT:SUN_U.uT,uI:{value:0},uDir:{value:1}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,fog:false,
 vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`uniform float uT,uI,uDir;varying vec2 vUv;${NOISE_GLSL}
 void main(){vec2 p=vUv;float x=(p.x-.5)*2.;float n=fbm(vec3(p.x*3.+uDir*uT*.9,p.y*2.2-uT*1.6,uT*.3));float n2=fbm(vec3(p.x*9.,p.y*7.-uT*3.,2.));
  float core=exp(-pow(x*4.5,2.));float body=exp(-pow(x*(1.4+n*1.6),2.))*pow(n,1.6)*1.6;float I=(core*.8+body)*(.45+n2*.9);
  I*=smoothstep(0.,.12,p.y)*smoothstep(1.,.82,p.y)*uI;vec3 c=mix(vec3(1.,.25,.03),vec3(1.,.8,.4),clamp(n+core*.6,0.,1.));c=mix(c,vec3(1.,.93,.75),core*.5);
  gl_FragColor=vec4(c*I*.85,I);}`});
const curtain=new THREE.Mesh(new THREE.PlaneGeometry(1,1),curtainMat);curtain.scale.set(8,17,1);curtain.visible=false;scene.add(curtain);let curBeam=null,curT=0;
const hazMat=new THREE.ShaderMaterial({uniforms:{uT:SUN_U.uT,uI:{value:0},uSide:{value:1}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false,
 vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`uniform float uT,uI,uSide;varying vec2 vUv;${NOISE_GLSL}
 void main(){float e=uSide>0.?vUv.x:1.-vUv.x;float n=fbm(vec3(vUv*vec2(4.,3.)+vec2(0.,-uT*.8),uT*.2));float g=pow(e,1.6)*(.35+.65*n);
  float pulse=.75+.25*sin(uT*9.);float a=g*uI*pulse*.55*smoothstep(0.,.15,vUv.y)*smoothstep(1.,.85,vUv.y);gl_FragColor=vec4(vec3(1.,.42,.08)*a,a);}`});
const hazard=new THREE.Mesh(new THREE.PlaneGeometry(13.5,15),hazMat);hazard.visible=false;scene.add(hazard);
solarFlare=function(){const side=P.x<0?-1:1,tt=1.8/Math.min(1.2,diff()),src=V3(side*40,30,-260);
 const b=beamLine(src,side*12.5,1,PI/2,{tele:tt,fire:1.3,w:.85,vx:-side*12.5/(1.3*.75),stopX:0,color:0xffb030,dmg:20});b.g.visible=false;b.solar=true;
 toast('태양 플레어 — 반대편으로!',true);SFX.charge(tt,side*8,.08);SFX.roar&&setTimeout(()=>{if(state==='play')SFX.roar();},tt*1000);
 hazard.position.set(side*6.75,1,-.7);hazMat.uniforms.uSide.value=side;hazard.visible=true;curBeam=b;curT=0;
 if(curBeam){curtainMat.uniforms.uDir.value=curBeam.vx<0?1:-1;}const ud=solarG.userData;const pr=pick(ud.proms);pr.erupt=2.6;SUN_U.uFlare.value=1;
 const p=pr.g.position;const fl=glow(0xffd080,160,1,true);fl.position.set(p.x,p.y,p.z+20);solarG.add(fl);let ft=0;const f=()=>{ft+=.05;fl.material.opacity=Math.max(0,1-ft/1.6);fl.scale.setScalar(160+ft*260);if(ft<1.6)setTimeout(f,50);else{solarG.remove(fl);fl.material.dispose();}};f();};
function updSolar(d){if(!solarG.visible){curtain.visible=false;return;}SUN_U.uT.value+=d;SUN_U.uFlare.value=Math.max(0,SUN_U.uFlare.value-d*.5);const ud=solarG.userData;
 ud.corona.lookAt(_ua.setFromMatrixPosition(cam.matrixWorld));
 for(const p of ud.proms){p.ph+=d;const e=p.erupt>0?(p.erupt-=d,1-p.erupt/2.6):0;const s=1+Math.sin(p.ph*.5)*.08+(p.erupt>0?Math.sin(Math.min(1,e)*PI)*1.6:0);p.g.scale.set(1+(s-1)*.4,s,1);p.m.material.uniforms.uHot.value=p.erupt>0?Math.sin(e*PI):0;p.m.material.uniforms.uOp.value=.75+.25*Math.sin(p.ph*1.3);}
 if(curBeam){curT+=d;const alive=beams.includes(curBeam);const b=curBeam;const tgt=alive?(b.st===1?1:.35+.15*Math.sin(curT*18)):0;curtainMat.uniforms.uI.value+=(tgt-curtainMat.uniforms.uI.value)*Math.min(1,d*(alive?8:4));curtain.visible=true;curtain.position.set(b.cx,1,-.6);
  if(alive&&b.st===1&&Math.random()<.9)for(let k=0;k<3;k++)fire.spawn(b.cx+rnd(-1.6,1.6),rnd(-6,8),rnd(-1,.5),rnd(-2,2),rnd(3,9),rnd(-1,1),1.6,.6,.15,.7,.8,0);
  hazMat.uniforms.uI.value+=((alive&&b.st===0?1:0)-hazMat.uniforms.uI.value)*Math.min(1,d*5);if(alive&&b.st===1){hazard.position.x=(b.cx+(b.cx>0?13.5:-13.5)/2*0+b.cx/2);hazard.scale.x=Math.max(.05,Math.abs(b.cx)/13.5);}
  if(!alive&&curtainMat.uniforms.uI.value<.02){curBeam=null;curtain.visible=false;hazard.visible=false;}}}
/* ---- 갱신 훅 ---- */
const _extUpdateV7=extUpdate;extUpdate=function(d,spd,play){_extUpdateV7(d,spd,play);updSolar(d);if(boss)blinkUpdate(boss.g);};
const _clearWorldV7=clearWorld;clearWorld=function(){_clearWorldV7();curBeam=null;curtain.visible=false;hazard.visible=false;curtainMat.uniforms.uI.value=0;};

/* ================= 획득 피드백 강화 (게이트·아이템·강화 카드) ================= */
{const st=document.createElement('style');st.textContent=`
#pkV{position:fixed;inset:0;pointer-events:none;z-index:5;opacity:0}
#pkV.on{animation:pkv .55s ease-out}
@keyframes pkv{0%{opacity:0}18%{opacity:1}100%{opacity:0}}
#pkT{position:fixed;left:50%;top:60%;transform:translate(-50%,-50%);pointer-events:none;z-index:7;text-align:center;opacity:0;white-space:nowrap}
#pkT.on{animation:pkt 1.1s cubic-bezier(.2,1.4,.4,1) forwards}
#pkT b{display:block;font:900 54px/1 system-ui,sans-serif;letter-spacing:1px}
#pkT small{display:block;margin-top:6px;font:700 15px/1 system-ui,sans-serif;letter-spacing:6px;color:#fff;opacity:.9}
@keyframes pkt{0%{opacity:0;transform:translate(-50%,-50%) scale(.4)}14%{opacity:1;transform:translate(-50%,-50%) scale(1.25)}28%{transform:translate(-50%,-50%) scale(1)}75%{opacity:1;transform:translate(-50%,-62%) scale(1)}100%{opacity:0;transform:translate(-50%,-80%) scale(.95)}}
.hpulse{animation:hpl .65s ease-out}
@keyframes hpl{0%{transform:scale(1);filter:none}22%{transform:scale(1.55);filter:drop-shadow(0 0 10px currentColor) brightness(1.8)}100%{transform:scale(1);filter:none}}`;document.head.appendChild(st);
 const v=document.createElement('div');v.id='pkV';document.body.appendChild(v);const t=document.createElement('div');t.id='pkT';t.innerHTML='<b></b><small></small>';document.body.appendChild(t);}
const auraS=glow(0x46e6ff,3,0,true);P.grp.add(auraS);let auraT=0,auraCol=0x46e6ff;const auraR=[];for(let i=0;i<3;i++){const r=mesh(GEO.tor,basicAdd(0x46e6ff,0));r.visible=false;scene.add(r);auraR.push({m:r,t:9});}
const hx=c=>'#'+c.toString(16).padStart(6,'0');
function hudPulse(id){const e=$(id);if(!e)return;e.classList.remove('hpulse');void e.offsetWidth;e.classList.add('hpulse');}
function vignette(c,s=.55){const v=$('pkV');v.style.background=`radial-gradient(ellipse at center,transparent 45%,${hx(c)}${Math.round(s*255).toString(16).padStart(2,'0')} 100%)`;v.classList.remove('on');void v.offsetWidth;v.classList.add('on');}
function bigText(a,b,c){const t=$('pkT');t.querySelector('b').textContent=a;t.querySelector('b').style.color=hx(c);t.querySelector('b').style.textShadow=`0 0 18px ${hx(c)},0 0 40px ${hx(c)}`;t.querySelector('small').textContent=b||'';t.classList.remove('on');void t.offsetWidth;t.classList.add('on');}
function absorbFX(c,power=1){auraCol=c;auraT=.55;auraS.material.color.setHex(c);const p=P.grp.position;
 auraR.forEach((r,i)=>{r.t=-i*.07;r.m.material.color.setHex(i===1?0xffffff:c);r.m.visible=true;r.m.position.copy(p);});
 flare(p.x,p.y,p.z,8+power*6,c,.35);for(let i=0;i<30+power*30;i++){rndDir(_v);sparks.spawn(p.x,p.y,p.z,_v.x*16*power,_v.y*16*power,_v.z*8,((c>>16)&255)/255*1.6,((c>>8)&255)/255*1.6,(c&255)/255*1.6,.5,.6,2);}
 for(let i=0;i<22;i++){const a=rnd(0,TAU),r=rnd(3,5);sparks.spawn(p.x+Math.cos(a)*r,p.y+Math.sin(a)*r,p.z,-Math.cos(a)*r*3.2,-Math.sin(a)*r*3.2,0,1.6,1.6,1.6,.45,.32,0);}}
function updAbsorb(rd){if(auraT>0){auraT-=rd;const k=1-auraT/.55;auraS.scale.setScalar(2+k*9);auraS.material.opacity=Math.max(0,(1-k))*.9;}else auraS.material.opacity=0;
 for(const r of auraR){if(r.t>=.6){r.m.visible=false;continue;}r.t+=rd;if(r.t<0)continue;const k=r.t/.6;r.m.position.copy(P.grp.position);r.m.scale.setScalar(1+k*7);r.m.material.opacity=(1-k)*(1-k)*.55;r.m.rotation.set(0,0,k*2);if(r.t>=.6)r.m.visible=false;}}
SFX.gain=function(good=true,lv=1){if(!AU.ctx)return;const t0=AU.ctx.currentTime;if(good){const ns=lv>1?[523,659,784,1047,1319]:[659,880,1175];ns.forEach((f,i)=>{vo('triangle',f,f,.32,.09,{at:t0+i*.055,must:true});vo('sine',f*2,f*2,.22,.035,{at:t0+i*.055});});
  nz(.5,.05,5000,9000,'highpass',{at:t0+.05});vo('sine',150,55,.3,.16,{must:true});}else{[440,330,220].forEach((f,i)=>vo('sawtooth',f,f*.9,.2,.06,{at:t0+i*.07,lp:1200,must:true}));nz(.3,.08,600,200,'bandpass',{q:3});}};
SFX.pick=function(c){if(!AU.ctx)return;const t0=AU.ctx.currentTime,f=c==='P'?880:c==='F'?784:c==='S'?988:c==='B'?622:1175;vo('triangle',f,f,.18,.08,{at:t0,must:true});vo('triangle',f*1.5,f*1.5,.22,.07,{at:t0+.06,must:true});vo('sine',f*3,f*3,.16,.025,{at:t0+.06});vo('sine',120,60,.15,.08);};
const GATE_C={add:0x46e6ff,mul:0xb070ff,pow:0x30e0ff,shd:0xdff0ff,xp:0x9aff6a,swap:0xffc847,sub:0xff9a40};const GATE_H={add:'fleet',mul:'fleet',pow:'wlv',shd:'shd',xp:'xp',swap:'wname',sub:'subs'};
const _applyGateV7=applyGate;applyGate=function(s){const good=gateGood(s);const[a,b]=gateLabel(s);_applyGateV7(s);const c=good?(GATE_C[s.t]||0x46e6ff):0xff2f74;
 if(good){const big=s.t==='mul'||s.t==='swap'||s.t==='sub';absorbFX(c,big?1.6:1.1);vignette(c,.5);bigText(a,b,c);SFX.gain(true,big?2:1);if(big){slowmo(.45,.18);shake(.25);}}
 else{vignette(0xff2f74,.6);bigText(a,b,0xff4a6a);SFX.gain(false);shake(.35);}hudPulse(GATE_H[s.t]||'fleet');};
const PICK_H={P:'wlv',F:'fleet',S:'shd',B:'bombs',C:'score'};
function pickFX(x,y,z,t){const c=PICK[t]?PICK[t].c:0xffffff;absorbFX(c,t==='C'?.5:.9);hudPulse(PICK_H[t]);if(t!=='C'){vignette(c,.32);SFX.pick(t);}}
function cardFX(c){if(state!=='play')return;absorbFX(0xffc847,1.6);vignette(0xffc847,.5);bigText(c.n||'강화 완료',c.d||'UPGRADE',0xffc847);SFX.gain(true,2);hudPulse('wlv');hudPulse('fleet');}
const _extUpdateV7b=extUpdate;extUpdate=function(d,spd,play){_extUpdateV7b(d,spd,play);updAbsorb(Math.min(.1,d/Math.max(.05,timeScale)));};

/* ================= 보스 강화: 체력 · 탄막 · 도장(색상) ================= */
const BOSS_HPF=1.6,MID_HPF=1.25;
const _spawnBossV7=spawnBoss;spawnBoss=function(f){_spawnBossV7(f);const b=boss;if(!b)return;b.core.hp*=BOSS_HPF;b.core.max*=BOSS_HPF;b.parts.forEach(p=>{if(p.kind!=='core'){p.hp*=BOSS_HPF*.8;p.max=p.hp;}});b.amb=1.5;b.ambA=0;};
const _spawnMidV7=spawnMid;spawnMid=function(k){_spawnMidV7(k);if(mid&&mid.core){mid.core.hp*=MID_HPF;mid.core.max*=MID_HPF;}if(mid&&mid.hp){mid.hp*=MID_HPF;mid.max=(mid.max||mid.hp)*MID_HPF;}};
/* 탄막 패턴 */
const aimV=(w,tx,ty,vz)=>{const T=Math.max(.6,-w.z/vz);return[(tx-w.x)/T,(ty-w.y)/T];};
Object.assign(PAT,{
 flower(b,d,ph){const D=Math.min(1.25,diff()+.15);b.ct+=d;if(b.n===0){b.n=1;b.ct=.5;ring(b.core.wp.x,b.core.wp.y,b.core.wp.z,3,0xff7ad0,.6);SFX.charge(.5,0,.05);}
  if(b.ct>=.5/D&&b.n<=(ph?5:4)){b.ct=0;const w=b.core.wp,n=ph?22:18,off=b.n*.21;for(let k=0;k<n;k++){const a=k/n*TAU+off,sp=k%2?1:1.18;fireEB(w.x,w.y,w.z+2,Math.cos(a)*6.2*sp,Math.sin(a)*4.6*sp,12.5,k%2?'v':'e');}SFX.eshot(0);b.n++;}return b.n>(ph?5:4)&&b.ct>.6;},
 spiral2(b,d,ph){const D=Math.min(1.25,diff()+.15);b.ct+=d;b.sa=(b.sa||0)+d*2.6;if(b.n===0){b.n=1;b.k=0;SFX.charge(.4,0,.05);}
  b.k+=d;if(b.k>=.085/D){b.k=0;const w=b.core.wp;for(let i=0;i<3;i++){const a1=b.sa+i*TAU/3,a2=-b.sa*1.3+i*TAU/3+.5;fireEB(w.x,w.y,w.z+2,Math.cos(a1)*5.6,Math.sin(a1)*4.2,13.5,'b');if(ph)fireEB(w.x,w.y,w.z+2,Math.cos(a2)*4.4,Math.sin(a2)*3.3,12,'v');}}return b.ct>(ph?3.2:2.6);},
 rain(b,d,ph){const D=Math.min(1.25,diff()+.15);b.ct+=d;if(b.n===0){b.n=1;b.gx=clamp(P.x,-8,8);b.ct=.7;toast('포열 탄막 — 틈을 따라 이동!',true);}
  if(b.ct>=.7/D&&b.n<=(ph?6:5)){b.ct=0;b.gx=clamp(b.gx+rnd(-3.2,3.2),-8.5,8.5);const w=b.core.wp;for(let x=-12.5;x<=12.5;x+=1.5){if(Math.abs(x-b.gx)<2.1)continue;for(const y of[-2.6,1,4.6]){const[vx,vy]=aimV(w,x,y+rnd(-.4,.4),13);fireEB(w.x,w.y,w.z+2,vx,vy,13,'e');}}SFX.eshot(0);b.n++;}return b.n>(ph?6:5)&&b.ct>.5;},
});
const DANMAKU=['flower','spiral2','rain'];
for(const k of Object.keys(PATLIST)){if(MIDS[k])continue;const L=PATLIST[k];if(!Array.isArray(L)||L.some(x=>DANMAKU.includes(x)))continue;L.splice(1,0,pick(DANMAKU));L.splice(Math.min(L.length,4),0,pick(DANMAKU));L.push(pick(DANMAKU));}
for(const L of[...PL_O.slice(1),...PL_C.slice(1)]){L.splice(1,0,pick(DANMAKU));L.splice(4,0,pick(DANMAKU));}
/* 상시 나선 탄막 (보스 전투 중, 광선 패턴 중에는 쉼) */
function bossAmbient(d){const b=boss;if(!b||b.st!=='fight'||b.tf||b.cloak||beams.length||DANMAKU.includes(b.cur)||!P.alive)return;const D=Math.min(1.25,diff()+.1);b.amb=(b.amb??1.5)-d;b.ambA=(b.ambA||0)+d*1.1;
 if(b.amb<=0){b.amb=.42/D;const w=b.core.wp,arms=b.core.hp<b.core.max*.5?4:3;for(let i=0;i<arms;i++){const a=b.ambA+i*TAU/arms;fireEB(w.x,w.y,w.z+2,Math.cos(a)*5.2,Math.sin(a)*3.9,11.5,'v');}}}
const _extUpdateV7c=extUpdate;extUpdate=function(d,spd,play){_extUpdateV7c(d,spd,play);if(play)bossAmbient(d);};
/* 보스 도장(리버리): 보스마다 고유 색 조합 + 회차(엘리트) 변형 */
const LIVERY={helios:[0x6a5a4e,0x2a2420,0xff8a30],nemesis:[0x46566e,0x1e2634,0x40e0ff],charon:[0x5e4a6a,0x241c2c,0xff3a8a],omega:[0x2e2e36,0x141418,0xffc040],valkyrie:[0xb8b4ae,0x3a2a2a,0xff3040],specter:[0x3a2e4e,0x14101e,0xb070ff],leviathan:[0x5a3a32,0x221614,0xffa040],astrea:[0x9a8462,0x3a3024,0xffc050],ouroboros:[0x3a4a5a,0x1a2028,0x40e8ff],chimera:[0x6a5850,0x261e1c,0xff4060]};
const ELITE=[[0x2a3a2e,0x101a12,0x60ff90],[0x4a1e22,0x1a0a0c,0xff5040],[0x26304e,0x0c1022,0x6aa0ff]];
const SHARED_M=new Set([...Object.values(M),GOLD_M,GLASS_M,WIN_W,WIN_C].filter(Boolean));
function applyLivery(g,key){let L=LIVERY[key];if(!L)return;if(loop>0)L=ELITE[(loop-1+key.length)%ELITE.length];const[hc,dc,ac]=L;const done=new Set(),cH=new THREE.Color(hc),cD=new THREE.Color(dc),cA=new THREE.Color(ac);
 g.traverse(m=>{if(!m.isMesh)return;const mt=m.material;if(!mt||done.has(mt)||SHARED_M.has(mt)||!mt.isMeshStandardMaterial||mt.transparent)return;done.add(mt);
  if((mt.emissiveIntensity||0)>1.8&&!mt.map){mt.color.copy(cA);mt.emissive.copy(cA);}else{const lum=mt.color.r*.3+mt.color.g*.59+mt.color.b*.11;mt.color.lerp(lum>.25?cH:cD,.75);if(mt.emissiveMap)mt.emissive.copy(cA);}});
 g.traverse(s=>{if(s.isSprite&&s.material&&!s.userData.ph&&s.material.opacity>.01&&s.scale.x<6){s.material=s.material.clone();s.material.color.lerp(cA,.6);}});}
for(const def of[...BOSSES,...Object.values(SPECIAL_BOSSES)]){const ob=def.build;def.build=function(){const r=ob.call(def);applyLivery(r.g,def.key);return r;};}
