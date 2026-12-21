/* 오버드라이브 아마다 — v12
   · 날렵한 보스(발키리·스펙터·에이스·디오스쿠로이)가 플레이어 탄을 읽고 회피 기동 (측면 대시 + 뱅크 + 잔상)
   · 탄막 원근감: 거리별 크기·밝기 차등, 근접 위험탄 강조, 진행 방향 꼬리선, 기체 평면 도달 지점 표시(조준 링)
   · 신규 스테이지 2종
     - 생체 성운 '아비스 군락' (보스: 스킬라 생체 군체모함 — 포물선 산성탄·포자 폭발·촉수 채찍·유충 떼, 2단계 탈피)
     - 궤도 조선소 '아르고스 건조창' (보스: 아르고스급 초대형 우주항모 — 함재기 사출·수직 발사 미사일·측면 포열, 2단계 비상 출격) */
'use strict';
/* ================= 1. 회피 기동 ================= */
const AGILE={valkyrie:1,specter:1,ace:1,twin:1};
let evPopT=0;
const EV_GH=[];for(let i=0;i<10;i++){const s=glow(0xd0a0ff,4,0,true);s.visible=false;scene.add(s);EV_GH.push({s,t:0});}
function evGhost(p,c){const g=EV_GH.find(x=>x.t<=0);if(!g)return;g.s.position.copy(p);g.s.material.color.setHex(c);g.s.scale.setScalar(5);g.s.visible=true;g.t=.35;}
function threatAt(x,y,z,R){let n=0,sx=0;for(const b of pbs){if(!b.on)continue;const p=b.m.position;if(p.z<z-3||p.z>-2)continue;if(Math.abs(p.x-x)<R&&Math.abs(p.y-y)<R*.85){n++;sx+=p.x-x;}}
 if(typeof laserBeams!=='undefined'&&laserBeams[0]&&laserBeams[0].visible&&Math.abs(P.x-x)<R){n+=5;sx+=P.x-x;}return{n,sx};}
function evadeStep(o,d,active,col){const ev=o.ev||(o.ev={x:0,y:0,tx:0,ty:0,cd:1.4,dash:0,roll:0});ev.cd-=d;ev.dash=Math.max(0,ev.dash-d);
 if(active&&ev.cd<=0){const w=(o.core&&o.core.wp)||o.g.position;const R=((o.core&&o.core.r)||3)+2.4;const th=threatAt(w.x,w.y,w.z,R);
  if(th.n>=3){let dir=th.sx>0?-1:1;const base=o.g.position.x-ev.x;if(Math.abs(base+ev.x+dir*7)>11)dir=-dir;
   ev.tx=clamp(ev.x+dir*rnd(5,7.5),-8,8);ev.ty=clamp(ev.y+rnd(-2.2,2.2),-2.5,3);ev.dash=.42;ev.cd=Math.max(.8,2.3-.12*(stage-1)-.3*loop)+rnd(0,.6);
   SFX.whoosh&&SFX.whoosh(w.x);for(let k=0;k<3;k++)setTimeout(()=>{if(o.g.parent)evGhost(((o.core&&o.core.wp)||o.g.position).clone(),col);},k*90);
   for(let i=0;i<24;i++)sparks.spawn(w.x,w.y,w.z,-dir*rnd(6,16),rnd(-3,3),rnd(-3,3),.8,.6,1.4,.35,.5,2);
   if(clock-evPopT>6){evPopT=clock;pop(w.x,w.y+3,w.z,'회피 기동','#d8b0ff');}}}
 if(!active){ev.tx*=Math.max(0,1-d*1.5);ev.ty*=Math.max(0,1-d*1.5);}else if(ev.dash<=0){ev.tx*=1-d*.6;ev.ty*=1-d*.6;}
 const k=ev.dash>0?Math.min(1,d*11):Math.min(1,d*2.4);const dx=(ev.tx-ev.x)*k;ev.x+=dx;ev.y+=(ev.ty-ev.y)*k;
 const rt=clamp(-(ev.tx-ev.x)*.11,-.85,.85);ev.roll+=(rt-ev.roll)*Math.min(1,d*9);}
function evApply(o,sign){if(!o.ev)return;o.g.position.x+=sign*o.ev.x;o.g.position.y+=sign*o.ev.y;o.g.rotation.z+=sign*o.ev.roll;}
{const _ub=updateBoss;updateBoss=function(d){const b=boss;if(!b)return _ub(d);evApply(b,-1);_ub(d);if(boss!==b||!b.g.parent)return;
  const ag=!!AGILE[b.def.key]&&b.st==='fight'&&b.cur!=='dash'&&!b.tf&&!b.cloak;evadeStep(b,d,ag,b.def.key==='specter'?0x40ffd8:0xd0a0ff);evApply(b,1);updParts(b);};}
{const _um=updateMid;updateMid=function(d){const b=mid;if(!b)return _um(d);evApply(b,-1);_um(d);if(mid!==b||!b.g.parent)return;
  const ag=!!AGILE[b.key]&&b.st!=='enter'&&b.st!=='dying'&&b.cur!=='dash';evadeStep(b,d,ag,0xffb060);evApply(b,1);updParts(b);};}

/* ================= 2. 탄막 원근감 ================= */
const EB_VS=`attribute float aS;attribute float aB;uniform float uSize,uScale;varying float vB;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=uSize*aS*(uScale/max(.1,-mv.z));vB=aB;gl_Position=projectionMatrix*mv;}`;
const EB_FS=`uniform sampler2D map;varying float vB;void main(){vec4 t=texture2D(map,gl_PointCoord);gl_FragColor=vec4(t.rgb*vB,t.a*min(1.,vB));}`;
for(const k in EBP){const E=EBP[k],n=ebs.length;E.s=new Float32Array(n);E.b=new Float32Array(n);E.p.geometry.setAttribute('aS',new THREE.BufferAttribute(E.s,1));E.p.geometry.setAttribute('aB',new THREE.BufferAttribute(E.b,1));
 const om=E.p.material;E.p.material=new THREE.ShaderMaterial({uniforms:{map:{value:om.map||ebMat[k].map},uSize:{value:1},uScale:{value:1}},vertexShader:EB_VS,fragmentShader:EB_FS,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});om.dispose();}
function depthK(z){const t=clamp((z+100)/100,0,1);return t;}
ebBegin=function(){const tf=Math.tan(cam.fov*PI/360),H=R.domElement.height*.5;for(const k in EBP)EBP[k].n=0;
 for(const b of ebs){if(!b.on||!b.s.visible)continue;const k=b.s.material===ebMat[b.kind]?b.kind:null;const E=k&&EBP[k];if(!E)continue;const p=b.s.position;const t=depthK(p.z);
  let s=.58+.5*t*t,br=.22+.78*Math.pow(t,1.5);if(p.z>-24&&(p.x-P.x)**2+(p.y-P.y)**2<10){br=1.3;s*=1.06;}
  E.s[E.n]=s;E.b[E.n]=br;E.pos.setXYZ(E.n++,p.x,p.y,p.z);b.s.visible=false;_ebHidden.push(b.s);}
 for(const k in EBP){const E=EBP[k];E.p.visible=E.n>0;E.p.geometry.setDrawRange(0,E.n);if(E.n){E.pos.needsUpdate=true;E.p.geometry.attributes.aS.needsUpdate=true;E.p.geometry.attributes.aB.needsUpdate=true;}
  const u=E.p.material.uniforms;u.uSize.value=EB_SC[k]/tf*.68;u.uScale.value=H;}};
/* 꼬리선 */
const TR16N=ebs.length,tr16Pos=new Float32Array(TR16N*6),tr16Col=new Float32Array(TR16N*6);
const tr16Geo=new THREE.BufferGeometry();tr16Geo.setAttribute('position',new THREE.BufferAttribute(tr16Pos,3));tr16Geo.setAttribute('color',new THREE.BufferAttribute(tr16Col,3));
const tr16L=new THREE.LineSegments(tr16Geo,new THREE.LineBasicMaterial({vertexColors:true,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false}));tr16L.frustumCulled=false;scene.add(tr16L);
const KCOL={e:[1,.25,.5],b:[1,.4,.15],v:[.8,.3,1],f:[1,.25,.15]};
/* 기체 평면 도달 지점 표시 (조준 링) */
const RET_N=64,rtPos=new Float32Array(RET_N*3),rtS=new Float32Array(RET_N),rtA=new Float32Array(RET_N),rtC=new Float32Array(RET_N*3);
const retTex=canvasTex(128,128,(g,w,h)=>{g.strokeStyle='#fff';g.lineWidth=9;g.beginPath();g.arc(64,64,48,0,TAU);g.stroke();g.lineWidth=7;for(let k=0;k<4;k++){const a=k*PI/2;g.beginPath();g.moveTo(64+Math.cos(a)*30,64+Math.sin(a)*30);g.lineTo(64+Math.cos(a)*16,64+Math.sin(a)*16);g.stroke();}},false);
const rtGeo=new THREE.BufferGeometry();rtGeo.setAttribute('position',new THREE.BufferAttribute(rtPos,3));rtGeo.setAttribute('aS',new THREE.BufferAttribute(rtS,1));rtGeo.setAttribute('aA',new THREE.BufferAttribute(rtA,1));rtGeo.setAttribute('aC',new THREE.BufferAttribute(rtC,3));
const rtMat=new THREE.ShaderMaterial({uniforms:{map:{value:retTex},uScale:{value:1}},transparent:true,depthWrite:false,depthTest:false,blending:THREE.AdditiveBlending,
 vertexShader:`attribute float aS;attribute float aA;attribute vec3 aC;uniform float uScale;varying float vA;varying vec3 vC;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=aS*(uScale/max(.1,-mv.z));vA=aA;vC=aC;gl_Position=projectionMatrix*mv;}`,
 fragmentShader:`uniform sampler2D map;varying float vA;varying vec3 vC;void main(){float a=texture2D(map,gl_PointCoord).a;gl_FragColor=vec4(vC*a*vA,a*vA);}`});
const rtPts=new THREE.Points(rtGeo,rtMat);rtPts.frustumCulled=false;rtPts.renderOrder=5;scene.add(rtPts);
const _rtList=[];
function depthFX(){let n=0;const show=state==='play';_rtList.length=0;
 if(show)for(const b of ebs){if(!b.on)continue;const p=b.s.position,v=b.v;const t=depthK(p.z),br=(.18+.82*Math.pow(t,1.5))*(p.z>-24?1.2:1);const c=KCOL[b.kind]||KCOL.e;const L=.045+.035*t;
  const k=n*6;tr16Pos[k]=p.x;tr16Pos[k+1]=p.y;tr16Pos[k+2]=p.z;tr16Pos[k+3]=p.x-v.x*L;tr16Pos[k+4]=p.y-v.y*L;tr16Pos[k+5]=p.z-v.z*L;tr16Col[k]=c[0]*br;tr16Col[k+1]=c[1]*br;tr16Col[k+2]=c[2]*br;tr16Col[k+3]=tr16Col[k+4]=tr16Col[k+5]=0;n++;
  if(v.z>.5&&p.z<0){const tt=-p.z/v.z;if(tt<1.3){const ix=p.x+v.x*tt,iy=p.y+v.y*tt;const d2=(ix-P.x)**2+(iy-P.y)**2;if(d2<7)_rtList.push([tt,ix,iy,1,.32,.3,.55]);}}}
 tr16Geo.setDrawRange(0,n*2);if(n){tr16Geo.attributes.position.needsUpdate=true;tr16Geo.attributes.color.needsUpdate=true;}tr16L.visible=n>0;
 if(show&&typeof HV!=='undefined')for(const h of HV){const p=h.g.position,v=h.v;if(h.type==='mis'){if(p.z>-30)_rtList.push([clamp(-p.z/22,0,1),P.x,P.y,1,.15,.15,1]);continue;}
  if(v.z>.5&&p.z<0){const tt=-p.z/v.z;if(tt<1.6){const ix=p.x+v.x*tt,iy=p.y+v.y*tt;if((ix-P.x)**2+(iy-P.y)**2<16)_rtList.push(h.type==='shell'?[tt*.66,ix,iy,1,.55,.15,1.5]:h.type==='needle'?[tt,ix,iy,.4,.9,1,.5]:[tt*.8,ix,iy,.5,1,.6,.9]);}}}
 _rtList.sort((a,b)=>a[0]-b[0]);const m=Math.min(RET_N,_rtList.length);
 for(let i=0;i<m;i++){const[tt,x,y,r,g,bb,sz]=_rtList[i];rtPos[i*3]=x;rtPos[i*3+1]=y;rtPos[i*3+2]=.3;rtS[i]=(.95+Math.min(1.3,tt)*1.1)*sz*(1+(tt<.25?.15*Math.sin(clock*40):0));rtA[i]=.38+(1-Math.min(1,tt))*.62;rtC[i*3]=r;rtC[i*3+1]=g;rtC[i*3+2]=bb;}
 rtGeo.setDrawRange(0,m);rtPts.visible=m>0;if(m){for(const a of['position','aS','aA','aC'])rtGeo.attributes[a].needsUpdate=true;}
 rtMat.uniforms.uScale.value=R.domElement.height*.5/Math.tan(cam.fov*PI/360);}

/* ================= 3. 신규 섹터 ================= */
SECTORS.bio={name:'생체 성운',desc:'발광 생물이 떠다니는 살아있는 성운 · 포자 폭발 지대 · 섹터 보스: 스킬라',risk:3,reward:'경험치 ×1.3 · 코어 +1',spd:1.05,music:'mid',fog:0x03141a,bg:0x010507,neb:[0x20ffc0,0xff40c0,0x40a0ff],pl:[0x1a5a50,0xa0ffe0],dens:.0052,bossKey:'scylla'};
SECTORS.yard={name:'궤도 조선소',desc:'건조 중인 함대 사이 비계 숲 · 크레인과 자재 파편 · 섹터 보스: 아르고스 항모',risk:3,reward:'크레딧 ×1.4 · 코어 +1',spd:1.1,music:'stage',fog:0x0c0906,bg:0x040302,neb:[0xff9a40,0x406aff,0xffd080],pl:[0x6a5030,0xffe0b0],dens:.0046,bossKey:'argos'};
LAYOUT.bio={meteor:0,comet:0,andro:[-340,210,-1150]};
LAYOUT.yard={giant:[-470,-330,-900],sun:[480,250,-1300],sunC:0xffd8a8,meteor:0,comet:0};
if(typeof SECT_K!=='undefined'){SECT_K.bio=[.9,.72];SECT_K.yard=[.86,.6];}
if(typeof DUST_C!=='undefined'){DUST_C.bio=[.4,1,.8];DUST_C.yard=[1,.8,.55];}
var SCN_HIDE={bio:1,yard:1};

/* ---------- 생체 성운 배경 ---------- */
const BIO_FLESH=new THREE.MeshStandardMaterial({color:0x2a1a34,roughness:.5,metalness:.1,emissive:0x0a1a20,emissiveIntensity:.8});
const BIO_GL=[glowM(0x30ffc0,2.4),glowM(0xff40c0,2.4),glowM(0x60a0ff,2.2)];
function bioModule(){const g=new THREE.Group();for(const s of[-1,1])for(let c=0;c<2;c++){const cl=new THREE.Group();const up=Math.random()<.4;cl.position.set(s*rnd(17,34),up?rnd(12,20):rnd(-18,-8),rnd(-18,18));if(up)cl.rotation.z=PI;
  const n=3+Math.floor(rnd(0,3));for(let k=0;k<n;k++){const h=rnd(5,14),r=rnd(.5,1.3);const t=Cy(r*.45,r,h,BIO_FLESH,rnd(-2.5,2.5),h/2,rnd(-2.5,2.5),rnd(-.3,.3),0,rnd(-.3,.3),8);cl.add(t);
   const tip=mesh(GEO.sph,BIO_GL[k%3],t.position.x+Math.sin(t.rotation.z)*-h*.5,h,t.position.z,0,0,0,r*.7);cl.add(tip);}
  for(let k=0;k<3;k++)cl.add(mesh(GEO.sph,BIO_FLESH,rnd(-3,3),rnd(.5,2),rnd(-3,3),0,0,0,rnd(1,2.2)));g.add(cl);}return g;}
const bioG=new THREE.Group();scene.add(bioG);bioG.visible=false;const bioMods=[];for(let k=0;k<10;k++){const m=bioModule();m.position.z=40-k*40;bioG.add(m);bioMods.push(m);}
const jellies=[];{const bellG=new THREE.SphereGeometry(1,24,12,0,TAU,0,PI*.55);for(let k=0;k<6;k++){const j=new THREE.Group();const col=[0x40ffd0,0xff60d0,0x60b0ff][k%3];
  j.add(new THREE.Mesh(bellG,new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.22,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false})));
  const rim=mesh(GEO.tor,basicAdd(col,.7),0,.2,0,PI/2,0,0,1.02);j.add(rim);const core=glow(col,1.6,.8,true);core.position.y=.5;j.add(core);
  const tl=[];for(let t=0;t<7;t++){const gg=new THREE.BufferGeometry();gg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(12*3),3));const L=new THREE.Line(gg,new THREE.LineBasicMaterial({color:col,transparent:true,opacity:.45,blending:THREE.AdditiveBlending,fog:false}));L.frustumCulled=false;j.add(L);tl.push({L,a:t/7*TAU});}
  const sc=rnd(14,30);j.scale.setScalar(sc);j.position.set((k%2?1:-1)*rnd(70,170),rnd(-20,90),-rnd(260,620));j.userData={tl,ph:rnd(0,6),sp:rnd(.4,.9)};bioG.add(j);jellies.push(j);}}
const SPN=500,spPos=new Float32Array(SPN*3);for(let i=0;i<SPN;i++){spPos[i*3]=rnd(-70,70);spPos[i*3+1]=rnd(-40,50);spPos[i*3+2]=rnd(-400,20);}
const spGeo=new THREE.BufferGeometry();spGeo.setAttribute('position',new THREE.BufferAttribute(spPos,3));
const spores=new THREE.Points(spGeo,new THREE.PointsMaterial({size:.5,map:glowTex,color:0x7affd0,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,opacity:.8,fog:false}));spores.frustumCulled=false;bioG.add(spores);

/* ---------- 궤도 조선소 배경 ---------- */
const YM=hullMat(0x484c54,TX_CAP,{m:.75,r:.5}),YMy=new THREE.MeshStandardMaterial({color:0x9a7a20,metalness:.5,roughness:.5}),YL=glowM(0xffb050,2.2),YLb=glowM(0x60c0ff,2);
function yardModule(k){const g=new THREE.Group();for(const s of[-1,1]){const t=new THREE.Group();t.position.set(s*rnd(19,25),0,rnd(-12,12));const H=46,W=5;
  for(const cx of[-1,1])for(const cz of[-1,1])t.add(B(.5,H,.5,YM,cx*W/2,2,cz*W/2));
  for(let y=-18;y<=24;y+=7){t.add(B(W,.35,.35,YM,0,y,W/2));t.add(B(W,.35,.35,YM,0,y,-W/2));t.add(B(.35,.35,W,YM,W/2,y,0));t.add(B(.35,.35,W,YM,-W/2,y,0));}
  for(let y=-15;y<22;y+=7){t.add(B(.22,8.6,.22,YM,0,y,W/2,0,0,.78));t.add(B(.22,8.6,.22,YM,0,y,-W/2,0,0,-.78));}
  t.add(B(W+1,.3,W+1,YMy,0,25,0));t.add(B(.4,.12,W,YL,-s*W/2,10,0));t.add(B(.4,.12,W,YLb,-s*W/2,-4,0));
  const w1=glow(0xff3020,1.2);w1.position.set(0,25.6,0);t.add(w1);const w2=glow(0xfff0d0,2.6);w2.position.set(-s*W/2,14,0);t.add(w2);g.add(t);}
 if(k%2===0){const gt=new THREE.Group();gt.position.set(0,21,rnd(-10,10));gt.add(B(76,1.1,1.6,YMy,0,0,0));gt.add(B(76,.25,.25,YL,0,-.65,.8));const tr=new THREE.Group();tr.position.x=rnd(-20,20);tr.add(B(3,1.8,2.6,YM,0,-1.4,0));tr.add(B(.1,9,.1,M.metal,0,-6.3,0));tr.add(B(4,2.4,2.4,YM,0,-11.6,0));tr.add(B(4.1,.15,2.5,YL,0,-10.3,0));gt.add(tr);gt.userData.tr=tr;g.add(gt);g.userData.gt=gt;gt.userData.big=1;}
 if(k%3===1){const f=new THREE.Group();f.position.z=rnd(-8,8);f.add(B(66,1.6,2.2,YM,0,24,0));f.add(B(66,1.6,2.2,YM,0,-21,0));f.add(B(2.2,46,2.2,YM,-33,1.5,0));f.add(B(2.2,46,2.2,YM,33,1.5,0));
  f.add(B(60,.2,.3,YL,0,23.1,1.15));f.add(B(60,.2,.3,YL,0,-20.1,1.15));for(let i=0;i<8;i++){const l=glow(0xffc070,1.6);l.position.set(-28+i*8,23,1.4);f.add(l);}g.add(f);g.userData.fr=f;}
 return g;}
const yardG=new THREE.Group();scene.add(yardG);yardG.visible=false;const yardMods=[];for(let k=0;k<10;k++){const m=yardModule(k);m.position.z=40-k*40;yardG.add(m);yardMods.push(m);}
const yardHulls=[];{const ribG=new THREE.TorusGeometry(15,.6,6,24,PI);for(const s of[-1,1]){const h=new THREE.Group();h.add(B(3,3,220,YM,0,-1,0));for(let i=0;i<16;i++){const r=new THREE.Mesh(ribG,YM);r.position.z=-100+i*13;r.scale.set(1,1.15,1);h.add(r);if(i%3===0){const pl=B(30,10,10,hullMat(0x5a5e66,TX_CAP,{m:.7,r:.4,em:0xffa040,ei:.6}),0,7,-100+i*13+6);pl.scale.x=.98;h.add(pl);}}
  for(let i=0;i<6;i++){const l=glow(0xfff0c0,3);l.position.set(rnd(-14,14),rnd(4,16),rnd(-100,100));h.add(l);}h.position.set(s*78,-6,-260);h.rotation.y=s*.05;yardG.add(h);yardHulls.push(h);}}

/* ================= 4. 신규 보스 ================= */
/* ---------- 스킬라 생체 군체모함 ---------- */
const SCYLLA={key:'scylla',name:'스킬라 생체 군체모함',sub:'생체 탄막형 · 산성 포물탄 · 포자 폭발 · 촉수 채찍 · 유충 떼',hp:1250,special:'bio',build(){
 const flesh=new THREE.MeshStandardMaterial({color:0x4a2448,roughness:.42,metalness:.15,emissive:0x1a0620,emissiveIntensity:.8});
 const shell=hullMat(0x3a3448,TX_CAP,{m:.45,r:.35,em:0x30ffc0,ei:.8}),pink=glowM(0xff40c0,3.2),teal=glowM(0x40ffc0,2.6);
 const g=new THREE.Group(),parts=[];const body=new THREE.Group();g.add(body);
 body.add(mesh(GEO.sph,flesh,0,0,0,0,0,0,[5,3.8,6.4]));
 for(let k=0;k<5;k++)body.add(mesh(GEO.sph,shell,0,2.7-k*.15,3.6-k*2.1,0,0,0,[4.1-k*.35,1.15,2.1]));
 for(let k=0;k<6;k++){const f=1-Math.abs(k-2.5)*.08;body.add(mesh(GEO.torT,shell,0,0,3.9-k*1.55,0,0,0,[5.05*f,3.85*f,1.2]));}
 for(let k=0;k<14;k++){const a=k/14*TAU,z=rnd(-4,3);const s=glow(k%2?0x40ffc0:0xff60d0,.9);s.position.set(Math.cos(a)*4.7*Math.sqrt(1-(z/6.4)**2),Math.sin(a)*3.6*Math.sqrt(1-(z/6.4)**2),z);body.add(s);}
 const maw=new THREE.Group();maw.position.z=5.6;body.add(maw);maw.add(mesh(GEO.torT,shell,0,0,0,0,0,0,[2.4,2,2]));
 for(let k=0;k<10;k++){const a=k/10*TAU;maw.add(mesh(GEO.cone,shell,Math.cos(a)*2,Math.sin(a)*1.7,.3,0,0,a+PI/2,[.32,1.5,.32]));}
 const core=mesh(GEO.sph,pink,0,0,5.3,0,0,0,1.25);body.add(core);const mg=glow(0xff40c0,5,0,true);mg.position.z=6.4;body.add(mg);
 for(const s of[-1,1]){const e=glow(0x60ffd0,1.6);e.position.set(s*1.4,1.6,6.1);body.add(e);}
 const sacs=[];const SP=[[-4.5,1.9,-1.4],[4.5,1.9,-1.4],[-3.7,-2.6,-3.4],[3.7,-2.6,-3.4]];
 for(const [x,y,z] of SP){const sc=new THREE.Group();sc.position.set(x,y,z);sc.add(mesh(GEO.sph,new THREE.MeshStandardMaterial({color:0x60ff90,emissive:0x30ff80,emissiveIntensity:1.8,transparent:true,opacity:.82,roughness:.2}),0,0,0,0,0,0,[1.15,1.15,1.4]));
  sc.add(mesh(GEO.torT,shell,0,0,0,PI/2,0,0,1.15));const ch=glow(0x90ffb0,1.2,0,true);ch.position.z=1.2;sc.add(ch);sc.userData={ch};body.add(sc);sacs.push(sc);parts.push({kind:'sac',obj:sc,r:1.7,hp:110});}
 const hid=[];for(const [x,y,z] of [[0,3.9,-2],[0,-3.6,-1]]){const sc=new THREE.Group();sc.position.set(x,y,z);sc.add(mesh(GEO.sph,new THREE.MeshStandardMaterial({color:0xff70c0,emissive:0xff30a0,emissiveIntensity:2,transparent:true,opacity:.85,roughness:.2}),0,0,0,0,0,0,1.3));const ch=glow(0xff90d0,1.2,0,true);ch.position.z=1.3;sc.add(ch);sc.userData={ch};sc.visible=false;body.add(sc);hid.push(sc);}
 const tents=[];const TR=[[-3.2,-2.4,2.5,-.9,-.5],[3.2,-2.4,2.5,-.9,.5],[-4.2,0,1,-.2,-1],[4.2,0,1,-.2,1],[-2,-3.2,-1,-1.3,-.3],[2,-3.2,-1,-1.3,.3]];
 for(const [x,y,z,rx,ry] of TR){const root=new THREE.Group();root.position.set(x,y,z);root.rotation.set(rx,ry,0);body.add(root);let par=root,r0=.75;const segs=[];
  for(let i=0;i<8;i++){const sg=new THREE.Group();sg.position.z=i?1.25:0;const r1=r0*.84;sg.add(Cz(r1,r0,1.35,i%2?flesh:shell,0,0,.65,8));if(i%2===0)sg.add(mesh(GEO.sph,teal,0,r0*.8,.6,0,0,0,.14));par.add(sg);segs.push(sg);par=sg;r0=r1;}
  const tip=glow(0xff50d0,1.6,1,true);tip.position.z=1.5;par.add(tip);tents.push({root,segs,tip,ph:rnd(0,6)});}
 parts.push({kind:'core',obj:core,r:2.4,hp:1});g.userData={body,maw,core,mg,sacs,hid,tents};return{g,parts,front:6.5};}};

/* ---------- 아르고스급 초대형 우주항모 ---------- */
const ARGOS={key:'argos',name:'아르고스급 초대형 우주항모',sub:'항모 운용형 · 함재기 사출 · 수직 발사 미사일 · 측면 포열',hp:1400,special:'yard',build(){
 const Mt=bossMat(0x5a616c,0xffa040),Mx=bossMat(0x3a4250,0x40c0ff),g=new THREE.Group(),parts=[];const i=new THREE.Group();g.add(i);
 i.add(B(10,3.4,30,Mt.D,0,0,-1,0,0,0,6));i.add(B(8.6,2.2,7,Mt.D,0,-.5,16.5,.28,0,0,3));i.add(B(11,1,6,Mt.D,0,1.3,13,0,0,0,3));
 i.add(B(13,.7,34,Mt.H,0,2,-.5,0,0,0,8));i.add(B(6,.6,16,Mt.H,-8.4,2,4,0,.2,0,4));
 i.add(B(.22,.04,30,Mt.G,0,2.38,0));for(let z=-15;z<=15;z+=3){i.add(B(.25,.08,.25,Mt.G,6.3,2.42,z));i.add(B(.25,.08,.25,Mt.G,-6.3,2.42,z));}
 for(let z=-14;z<=14;z+=4)i.add(B(10.5,.5,.6,Mt.D,0,-1.9,z));for(const sx of[-1,1]){i.add(B(.1,.16,28,Mx.G,sx*5.06,1,-1));i.add(B(.1,.12,26,Mt.G,sx*5.06,-.9,-2));i.add(B(.12,.2,13,Mt.G,sx*6.55,2.05,-.5));}i.add(B(13.2,.12,.14,Mt.G,0,2.1,16.2));
 i.add(B(2.8,5.6,7.4,Mt.H,5.3,5.2,-5,0,0,0,3));i.add(B(2.9,.45,5.4,Mx.G,5.3,6.9,-4.6));i.add(B(2,2.4,3.8,Mt.H,5.3,9.1,-5.6));i.add(B(2.1,.3,2.6,Mx.G,5.3,9.6,-4.6));
 i.add(Cy(.12,.12,4.4,M.metal,5.3,12.4,-5.8));const radar=new THREE.Group();radar.position.set(5.3,10.8,-7.4);radar.add(B(2.6,.9,.15,M.metal,0,0,0));radar.add(B(.15,.6,.15,M.metal,0,-.6,0));i.add(radar);
 for(const s of[-1,1])for(const z of[-12,-6,0,6]){const w=glow(s<0?0xff3020:0x30ff60,.7);w.position.set(s*6.6,2.6,z);i.add(w);}
 const bays=[];for(const s of[-1,1]){const by=new THREE.Group();by.position.set(s*5.05,.3,6);by.add(B(.12,1.9,5.2,glowM(0xffb060,2.2),s*.02,0,0));by.add(B(.3,.3,5.6,Mt.H,s*.1,1.1,0));by.add(B(.3,.3,5.6,Mt.H,s*.1,-1.1,0));
  for(let k=0;k<3;k++)by.add(B(.08,1.8,.12,Mt.D,s*.12,0,-2+k*2));const ch=glow(0xffc080,2,0,true);ch.position.x=s*.6;by.add(ch);by.userData={ch};i.add(by);bays.push(by);parts.push({kind:'hangar',obj:by,r:2.3,hp:150});}
 const stern=[];for(const s of[-1,1]){const by=new THREE.Group();by.position.set(s*3.2,2.45,-11);by.add(B(3,.12,3.4,glowM(0xff5030,2.4),0,0,0));by.add(B(3.3,.3,.3,Mt.H,0,.1,1.8));by.add(B(3.3,.3,.3,Mt.H,0,.1,-1.8));const ch=glow(0xff7050,2,0,true);ch.position.y=.6;by.add(ch);by.userData={ch};by.visible=false;i.add(by);stern.push(by);}
 for(const [x,z] of[[-6.8,10],[6.8,10],[-6.8,-9],[6.8,-9]]){i.add(B(2.4,.8,2.4,Mt.D,x,1.8,z));const t=turretT(Mt,2,.7);t.position.set(x,2.3,z);i.add(t);parts.push({kind:'gun',obj:t,r:1.4,hp:85});}
 const vls=new THREE.Group();vls.position.set(-2.6,2.4,-6);vls.add(B(4.2,.5,4.2,Mx.H,0,0,0));for(let a=0;a<4;a++)for(let b2=0;b2<4;b2++)vls.add(B(.7,.1,.7,Mx.G,-1.5+a,.3,-1.5+b2));const vch=glow(0x60d0ff,2,0,true);vch.position.y=.8;vls.add(vch);vls.userData={ch:vch};i.add(vls);parts.push({kind:'pod',obj:vls,r:2,hp:130});
 for(const x of[-3.4,-1.15,1.15,3.4]){i.add(Cz(.9,1.2,2.4,M.metal,x,0,-16.6,14));const e=glow(0xffa050,3.6);e.position.set(x,0,-18);i.add(e);}
 const core=mesh(GEO.sph,glowM(0xffa040,3.4),0,3.6,-13.5,0,0,0,1.15);i.add(core);i.add(mesh(GEO.torT,Mt.G,0,3.6,-13.5,PI/2,0,0,1.6));
 const chev=[];const chG=planeG(1.8,.9);for(let k=0;k<9;k++){const c=mesh(chG,basicAdd(0x40e0ff,0),-1.2,2.43,14-k*2.6,-PI/2,0,0);i.add(c);chev.push(c);}
 parts.push({kind:'core',obj:core,r:2.4,hp:1});g.userData={i,radar,bays,stern,vls,chev};return{g,parts,front:19};}};
Object.assign(SPECIAL_BOSSES,{scylla:SCYLLA,argos:ARGOS});
Object.assign(POSE,{scylla:{s:2,y:1.5,yaw:0,front:-36},argos:{s:1.9,y:1.2,yaw:.38,front:-48}});
Object.assign(ENG,{scylla:'SCYLLA BIO-HIVE CARRIER',argos:'ARGOS-CLASS SUPERCARRIER'});
if(!window.__nobake)[SCYLLA,ARGOS].forEach(def=>{const ob=def.build;def.build=function(){const r=ob.call(def);bakeTree(r.g,r.parts.map(p=>p.obj),'B16_'+def.key);return r;};});
if(!window.__nobake){bioMods.forEach(m=>bakeTree(m,null,'BIOM'));yardMods.forEach((m,k)=>bakeTree(m,null,'YRDM'+(k%6)));yardHulls.forEach(h=>bakeTree(h));}

/* ---------- 신규 투사체 (산성 포물탄 · 포자 낭) — tune15 HV 체계 공유 ---------- */
const GLOB_M=glowMat(0x80ff60,1),GLOB_C=glowMat(0xeaffd0,1),SPORE_M=glowMat(0xff60d0,1);
function mkGlob(m,tx,ty){const g=new THREE.Group();const a=new THREE.Sprite(GLOB_M);a.scale.setScalar(1.5);const c=new THREE.Sprite(GLOB_C);c.scale.setScalar(.55);g.add(a,c);g.position.copy(m);
 const vz=15+stage*.5,T=-m.z/vz,G=9;const v=V3((tx-m.x)/T,(ty-m.y+.5*G*T*T)/T,vz);return hvAdd({type:'glob',g,v,life:8,dmg:16,r:1,G});}
function mkSpore(m,tx,ty,bz){const g=new THREE.Group();const a=new THREE.Sprite(SPORE_M);a.scale.setScalar(1.8);g.add(a);g.add(mesh(GEO.ico,new THREE.MeshStandardMaterial({color:0x803060,emissive:0xff40a0,emissiveIntensity:1.4,roughness:.4}),0,0,0,0,0,0,.5));g.position.copy(m);
 const sp=10+stage*.3;_v.set(tx-m.x,ty-m.y,-m.z).normalize().multiplyScalar(sp);return hvAdd({type:'spore',g,v:_v.clone(),life:9,dmg:14,r:1.1,bz,a});}
function bioProj(d){if(typeof HV==='undefined')return;for(let i=HV.length-1;i>=0;i--){const h=HV[i];
 if(h.type==='glob'){h.v.y-=h.G*d;if(Math.random()<.4)sparks.spawn(h.g.position.x,h.g.position.y,h.g.position.z,rnd(-1,1),-2,-3,.5,1,.4,.5,.5,1);}
 else if(h.type==='spore'){h.g.children[1].rotation.x+=d*2;h.g.children[1].rotation.y+=d*3;const s=1.8+Math.sin(clock*12+i)*.25;h.a.scale.setScalar(s);
  if(h.g.position.z>h.bz){const p=h.g.position,n=Math.round(10*(typeof bulletDens==='function'?Math.min(1.6,bulletDens()):1)),o=rnd(0,TAU);for(let k=0;k<n;k++){const a=o+k/n*TAU;fireEB(p.x,p.y,p.z,Math.cos(a)*6.5,Math.sin(a)*5,13,'v');}
   ring(p.x,p.y,p.z,1.4,0xff60d0,.4);for(let k=0;k<20;k++){rndDir(_v);sparks.spawn(p.x,p.y,p.z,_v.x*8,_v.y*8,_v.z*8,1,.4,.9,.5,.6,1.5);}SFX.boom&&SFX.boom(.6,p.x);hvKill(h);HV.splice(i,1);}}}}

/* ---------- 스킬라 패턴 ---------- */
const mawPos=b=>b.core.wp;
function tipPos(b,i){const t=b.g.userData.tents[i%b.g.userData.tents.length];return t.tip.getWorldPosition(V3());}
Object.assign(PAT,{
 acidArc(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.k=0;b.cnt=0;if(!b.sAA){b.sAA=1;toast('산성 포물탄 — 위로 솟았다 떨어집니다. 떨어지는 지점을 피하세요!',true);}SFX.charge(.5,0,.05);}
  b.k+=d;const N=Math.round((ph?12:8)*Math.min(1.6,bulletDens()));if(b.k>=.14&&b.cnt<N){b.k=0;b.cnt++;const m=tipPos(b,b.cnt);const L=leadPoint(m,16,.8);mkGlob(m,L.x+rnd(-2.5,2.5),L.y+rnd(-1.5,1.5));SFX.eshot(m.x);}return b.cnt>=N&&b.ct>2.2;},
 sporeBloom(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;const n=(ph?7:5)+Math.min(3,stage>>1);if(!b.sSB){b.sSB=1;toast('포자 낭 — 가까이 오면 사방으로 터집니다!',true);}for(let k=0;k<n;k++){const m=b.g.userData.sacs[k%4].getWorldPosition(V3());mkSpore(m,clamp(P.x+rnd(-8,8),-BX,BX),clamp(P.y+rnd(-4,4),BYL,BYH),-rnd(12,20));}ring(b.core.wp.x,b.core.wp.y,b.core.wp.z,3,0xff60d0,.5);SFX.charge(.6,0,.05);}return b.ct>2.6;},
 tentacleWhip(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.k=0;b.wi=Math.floor(rnd(0,6));b.wd=Math.random()<.5?-1:1;const m=tipPos(b,b.wi);teleLine(m,V3(-b.wd*12,P.y,0),.6,0xff50d0,.08);SFX.charge(.6,0,.06);}
  if(b.ct<.6)return false;b.k+=d;if(b.k>=.05){b.k=0;const T=(b.ct-.6)/1.5;const m=tipPos(b,b.wi);const tx=-b.wd*12+b.wd*24*T,ty=P.y+Math.sin(T*9)*2.2;_v.set(tx-m.x,ty-m.y,-m.z).normalize().multiplyScalar(24);fireEB(m.x,m.y,m.z,_v.x,_v.y,_v.z,'e');
   if(ph){const m2=tipPos(b,b.wi+3);_v.set(-tx-m2.x,ty-m2.y,-m2.z).normalize().multiplyScalar(24);fireEB(m2.x,m2.y,m2.z,_v.x,_v.y,_v.z,'e');}}return b.ct>2.1;},
 larvaSwarm(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;const w=b.core.wp;const n=(ph?6:4)+Math.min(4,stage>>1);for(let k=0;k<n;k++)addEnemy(k%2?'kami':'dart',w.x+rnd(-3,3),w.y+rnd(-2,2),w.z+3,{hold:rnd(-50,-38),scale:1.1});toast('유충 떼 방출!',true);for(let k=0;k<30;k++){rndDir(_v);sparks.spawn(w.x,w.y,w.z+3,_v.x*10,_v.y*10,Math.abs(_v.z)*10,.4,1,.6,.6,.7,1.5);}}return b.ct>1.4;},
 pulseRing(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.k=.5;b.cnt=0;}b.k+=d;if(b.k>=.55&&b.cnt<(ph?4:3)){b.k=0;b.cnt++;const w=b.core.wp,n=Math.round(30*Math.min(1.4,bulletDens()));const pa=Math.atan2((P.y-w.y)*1.2,P.x-w.x)+rnd(-.9,.9);
  for(let k=0;k<n;k++){const a=k/n*TAU;let da=Math.abs(((a-pa)%TAU+TAU)%TAU);da=Math.min(da,TAU-da);if(da<.42)continue;fireEB(w.x,w.y,w.z+2,Math.cos(a)*7.5,Math.sin(a)*5.6,14,'v');}ring(w.x,w.y,w.z+2,2.5,0xff60d0,.4);SFX.eshot(0);}return b.cnt>=(ph?4:3)&&b.k>.6;},
 whipStorm(b,d,ph){return PAT.tentacleWhip(b,d,true);},
});
/* ---------- 아르고스 패턴 ---------- */
Object.assign(PAT,{
 deckSalvo(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;const v=b.parts.find(p=>p.kind==='pod'&&p.alive);const src=v?v.wp:b.core.wp;const n=Math.min(10,4+stage+(ph?2:0));if(!b.sDS){b.sDS=1;toast('수직 발사 미사일 — 멈추지 말고 계속 움직이세요!',true);}
  for(let k=0;k<n;k++)sched(k*.12,()=>{if(!boss||boss!==b||b.st!=='fight')return;const h=mkMissile(src.clone().add(V3(rnd(-1.5,1.5),.5,rnd(-1.5,1.5))),k%2?1:-1,k);h.v.set(rnd(-4,4),rnd(16,22),rnd(-2,3));h.age=-.25;smoke.spawn(src.x,src.y,src.z,0,4,0,.6,.6,.65,1.2,1.6,.5,3,.4);if(k%2===0)SFX.misLaunch(src.x);});}return b.ct>2;},
 squadron(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;const hs=b.parts.filter(p=>p.alive&&p.kind==='hangar');const src=hs.length?hs:[b.core];toast('함재기 편대 발진!',true);
  for(const h of src){for(let k=0;k<(ph?3:2);k++){const e=addEnemy('fighter',h.wp.x,h.wp.y,h.wp.z+3,{hold:rnd(-52,-40),scale:1.25});if(e)e.vz=0;}flare(h.wp.x,h.wp.y,h.wp.z,12,0xffc080,.5);for(let k=0;k<16;k++)sparks.spawn(h.wp.x,h.wp.y,h.wp.z,rnd(-2,2),rnd(-1,1),rnd(8,18),1.6,1.2,.8,.4,.6,1);}
  if(typeof F!=='undefined'&&F.vSide)F.vSide(Math.random()<.5?-1:1,'interceptor');}return b.ct>1.6;},
});
Object.assign(PATLIST,{scylla:['acidArc','sporeBloom','tentacleWhip','larvaSwarm','pulseRing','acidArc','tentacleWhip'],argos:['squadron','flak','deckSalvo','broadside','launch','homing','deckSalvo','sweep']});
const PL_S2=['whipStorm','acidArc','sporeBloom','pulseRing','larvaSwarm','whipStorm','acidArc','sporeBloom'];
const PL_A2=['squadron','deckSalvo','launch','broadside','deckSalvo','squadron','flak','homing'];
if(typeof STYLE!=='undefined'){STYLE.scylla={tag:'생체 탄막형',sig:[],amb:.7};STYLE.argos={tag:'항모 운용형',sig:[],amb:.8};}
var ARS_OVR={scylla(b,camp,r){if(camp||r<.5){const n=4+Math.min(4,stage>>1);for(let k=0;k<n;k++)sched(k*.15,()=>{if(!boss||boss.st!=='fight')return;const m=tipPos(boss,k);mkGlob(m,P.x+rnd(-.6,.6),P.y+rnd(-.4,.4));});}else{const m=tipPos(b,0);for(let k=0;k<3;k++)mkSpore(b.g.userData.sacs[k].getWorldPosition(V3()),clamp(P.x+rnd(-5,5),-BX,BX),clamp(P.y+rnd(-3,3),BYL,BYH),-rnd(14,20));}}};

/* ---------- 보스 갱신·변신 ---------- */
function scyllaUpdate(b,d){const u=b.g.userData;const ph2=b.form===2;const sp=ph2?1.7:1;
 for(const t of u.tents){t.segs.forEach((s,i)=>{const w=clock*1.6*sp+t.ph+i*.55;s.rotation.x=Math.sin(w)*(.16+i*.02)*(b.cur==='tentacleWhip'||b.cur==='whipStorm'?1.8:1);s.rotation.y=Math.cos(w*.8)*.14;});t.tip.material.opacity=.6+.4*Math.sin(clock*10+t.ph);}
 u.body.scale.set(1+Math.sin(clock*2.4)*.025,1+Math.sin(clock*2.4+1)*.03,1);u.mg.material.opacity=b.cur?.55+.45*Math.sin(clock*18):.25;
 if(b.st!=='fight'||b.tf)return;
 if(b.form===1&&b.core.hp<b.core.max*.5){bossCine(b,{title:'탈피 — 광폭화',sub:'각질이 벗겨지며 촉수가 폭주한다 · 새로 돋은 포자 낭을 먼저 터뜨려라',dur:3.2,anim:k=>{u.body.rotation.z=Math.sin(k*30)*.08*(1-k);},onMid:()=>{b.form=2;u.hid.forEach(h=>h.visible=true);
  const p=u.body.getWorldPosition(V3());for(let i=0;i<80;i++){rndDir(_v);spawnDebris&&i%10===0&&spawnDebris(p.x,p.y,p.z,2,1.2);sparks.spawn(p.x+_v.x*8,p.y+_v.y*6,p.z+_v.z*8,_v.x*12,_v.y*12,_v.z*12,.5,1,.7,.7,1.2,1.5);}},
  done:()=>{PATLIST.scylla=PL_S2.slice();addBossParts(b,u.hid.map(h=>({kind:'sac',obj:h,r:1.8,hp:120})));reShield(b);}});}}
function argosUpdate(b,d){const u=b.g.userData;u.radar.rotation.y+=d*2.2;const red=b.form===2;
 u.chev.forEach((c,k)=>{const ph=((clock*(red?5:3)-k*.35)%3+3)%3;c.material.opacity=ph<.5?.9*(1-ph*2):0;c.material.color.setHex(red?0xff4030:0x40e0ff);});
 if(b.st!=='fight'||b.tf)return;
 if(b.form===1&&b.core.hp<b.core.max*.55){bossCine(b,{title:'비상 출격',sub:'전 격납고 개방 · 후방 엘리베이터를 파괴하라',dur:3.2,anim:k=>{},onMid:()=>{b.form=2;u.stern.forEach(s=>s.visible=true);flash(.3);},
  done:()=>{PATLIST.argos=PL_A2.slice();addBossParts(b,u.stern.map(s=>({kind:'hangar',obj:s,r:2.2,hp:140})));reShield(b);PAT.squadron(b,0,true);b.cur=null;}});}}
{const _sbX=spawnBoss;spawnBoss=function(f){const r=_sbX(f);const b=boss;if(b&&b.def.key==='scylla'){PATLIST.scylla=['acidArc','sporeBloom','tentacleWhip','larvaSwarm','pulseRing','acidArc','tentacleWhip'];b.form=1;}
 if(b&&b.def.key==='argos'){PATLIST.argos=['squadron','flak','deckSalvo','broadside','launch','homing','deckSalvo','sweep'];b.form=1;}return r;};}

/* ---------- 섹터 환경 갱신 ---------- */
{const _as=applySector;applySector=function(sc){_as(sc);const k=Object.keys(SECTORS).find(x=>SECTORS[x]===sc);bioG.visible=k==='bio';yardG.visible=k==='yard';if(k==='yard'){rimL.color.setHex(0xff9a40);}else if(k==='bio'){rimL.color.setHex(0x30ffc0);}else if(rimL.userData.t16){rimL.color.setHex(0xff3d9a);}rimL.userData.t16=k==='yard'||k==='bio';if(SCN_HIDE[k])scenery.forEach(m=>m.visible=false);};}
let envT=0;
function envUpdate(d,spd,play){envT+=d;
 if(bioG.visible){for(const m of bioMods){m.position.z+=spd*d;if(m.position.z>60)m.position.z-=400;}
  for(const j of jellies){const u=j.userData;const pu=1+Math.sin(clock*u.sp*3+u.ph)*.12;j.children[0].scale.set(pu,1/pu,pu);j.position.y+=d*u.sp*1.2;if(j.position.y>120)j.position.y=-40;
   for(const t of u.tl){const a=t.L.geometry.attributes.position;for(let i=0;i<12;i++){const s=i/11;a.setXYZ(i,Math.cos(t.a)*.8*(1-s*.3)+Math.sin(clock*1.6+i*.5+t.a)*.12*s,-s*2.6,Math.sin(t.a)*.8*(1-s*.3)+Math.cos(clock*1.3+i*.4)*.12*s);}a.needsUpdate=true;}}
  for(let i=0;i<SPN;i++){const k=i*3;spPos[k+2]+=spd*.55*d;spPos[k]+=Math.sin(clock*.7+i)*.02;spPos[k+1]+=d*.6;if(spPos[k+2]>20){spPos[k+2]=rnd(-400,-300);spPos[k]=rnd(-70,70);spPos[k+1]=rnd(-40,50);}}spGeo.attributes.position.needsUpdate=true;
  if(play&&!boss&&!mid&&run){run.bioT=(run.bioT??6)-d;if(run.bioT<=0){run.bioT=rnd(5,8)/Math.min(1.3,diff());const n=2+Math.min(3,stage>>1);for(let k=0;k<n;k++){const x=rnd(-12,12),y=rnd(-3,7);mkSpore(V3(x,y,-140-k*8),clamp(P.x+rnd(-7,7),-BX,BX),clamp(P.y+rnd(-4,4),BYL,BYH),-rnd(12,22));}if(!run.bioN){run.bioN=1;toast('포자 낭 지대 — 터지기 전에 거리를 두세요',true);}}}}
 if(yardG.visible){for(const m of yardMods){m.position.z+=spd*d;if(m.position.z>60)m.position.z-=400;const gt=m.userData.gt;if(gt){gt.userData.tr.position.x=Math.sin(clock*.4+m.id)*22;if(m.position.z<-150||m.position.z>40)gt.visible=!boss;}const fr=m.userData.fr;if(fr&&(m.position.z<-150||m.position.z>40))fr.visible=!boss;}
  for(const h of yardHulls){h.position.z+=spd*.25*d;if(h.position.z>40)h.position.z-=320;}
  if(Math.random()<d*5){const m=pick(yardMods);if(m.position.z<-30&&m.position.z>-300){const s=Math.random()<.5?-1:1,x=s*rnd(17,23),y=rnd(-12,20),z=m.position.z+rnd(-10,10);for(let k=0;k<26;k++)sparks.spawn(x,y,z,rnd(-4,4),rnd(-9,2),rnd(-3,3),1.6,1.1,.6,rnd(.4,.9),.35,1.2);flare(x,y,z,5,0xbfe8ff,.12);}}
  if(play&&!boss&&!mid&&run){run.ydT=(run.ydT??7)-d;if(run.ydT<=0){run.ydT=rnd(4.5,7.5)/Math.min(1.3,diff());const n=1+Math.min(3,stage>>1);for(let k=0;k<n;k++){const e=addEnemy('wreck',rnd(-11,11),rnd(-3,7),-170-k*14,{scale:rnd(1.1,1.7),amp:rnd(-2,2)});}if(!run.ydN){run.ydN=1;toast('자재 파편 낙하 — 큰 파편은 단단합니다',true);}}}}}

/* ================= 5. 테스트 룸 · 프레임 훅 ================= */
{const add=(id,v,t)=>{const s=$(id);if(s&&![...s.options].some(o=>o.value===v)){const o=document.createElement('option');o.value=v;o.textContent=t;s.appendChild(o);}};
 add('tSector','bio',SECTORS.bio.name);add('tSector','yard',SECTORS.yard.name);add('tBoss','scylla',SCYLLA.name);add('tBoss','argos',ARGOS.name);}
const _extUpdateX=extUpdate;extUpdate=function(d,spd,play){_extUpdateX(d,spd,play);const rd=Math.min(.1,d/Math.max(.05,timeScale));
 for(const g of EV_GH){if(g.t>0){g.t-=rd;g.s.material.opacity=Math.max(0,g.t/.35)*.55;if(g.t<=0)g.s.visible=false;}}
 const b=boss;if(b&&(b.def.key==='scylla'||b.def.key==='argos')){if(b.def.key==='scylla')scyllaUpdate(b,d);else argosUpdate(b,d);if(b.tf)updBossCine(b,rd);}
 if(play)bioProj(d);envUpdate(d,spd,play);depthFX();};
window.__armada.SCYLLA=SCYLLA;window.__armada.ARGOS=ARGOS;
