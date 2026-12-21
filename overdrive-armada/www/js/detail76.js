/* v20.9 — 행성·우주 오브젝트 디테일 업그레이드
   ① 암석·소행성·운석: 다층 노이즈 표면 + 충돌구(움푹한 바닥·솟은 테두리) + 정점 색(틈새 음영·광물 줄무늬·먼지)
      4가지 형태 변형을 돌려 써서 같은 모양 반복을 줄임
   ② 결정: 팔각 덩어리 → 육각 기둥 결정 다발(뾰족한 끝·밑동 어둡고 끝으로 갈수록 밝게) — 공명 결정·결정 첨탑·결정 미궁 배경
   ③ 제노스 포자탑: 원통+공 → 비틀린 늑골 줄기와 뿌리, 주름진 갓·아가미·늘어진 발광 촉수
   ④ 제노스 원경 보행 생물: 공·막대 → 겹친 갑각판, 3마디 다리와 발톱, 등 가시, 발광 눈 무리
   ⑤ 거대 지렁이: 마디마다 등 가시와 갑각 고리 */
'use strict';
const DT={};
/* 정점 색·UV를 유지하며 기하 합치기 */
function dtMerge(list){let n=0;const L=list.map(it=>{let g=it.g.index?it.g.toNonIndexed():it.g;if(!g.attributes.normal)g.computeVertexNormals();n+=g.attributes.position.count;return Object.assign({},it,{g});});
 const P=new Float32Array(n*3),N=new Float32Array(n*3),C=new Float32Array(n*3),U=new Float32Array(n*2);let o=0;const a=new THREE.Color(),b=new THREE.Color(),t=new THREE.Color();
 for(const it of L){const g=it.g,p=g.attributes.position,nm=g.attributes.normal,uv=g.attributes.uv,cc=g.attributes.color;a.setHex(it.c1??0xffffff).convertSRGBToLinear();b.setHex(it.c2??it.c1??0xffffff).convertSRGBToLinear();
  for(let i=0;i<p.count;i++){const j=o+i;P[j*3]=p.getX(i);P[j*3+1]=p.getY(i);P[j*3+2]=p.getZ(i);N[j*3]=nm.getX(i);N[j*3+1]=nm.getY(i);N[j*3+2]=nm.getZ(i);if(uv){U[j*2]=uv.getX(i);U[j*2+1]=uv.getY(i);}
   if(cc){C[j*3]=cc.getX(i);C[j*3+1]=cc.getY(i);C[j*3+2]=cc.getZ(i);}else{const k=it.y1!==undefined?Math.min(1,Math.max(0,(p.getY(i)-it.y0)/((it.y1-it.y0)||1))):0;t.copy(a).lerp(b,k);C[j*3]=t.r;C[j*3+1]=t.g;C[j*3+2]=t.b;}}o+=p.count;}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(N,3));g.setAttribute('color',new THREE.BufferAttribute(C,3));g.setAttribute('uv',new THREE.BufferAttribute(U,2));g.computeBoundingSphere();g.computeBoundingBox();return g;}
/* 값 노이즈 */
function dtHash(x,y,z){const s=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return s-Math.floor(s);}
function dtNoise(x,y,z){const X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z),fx=x-X,fy=y-Y,fz=z-Z;const u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy),w=fz*fz*(3-2*fz);
 const L=(a,b,t)=>a+(b-a)*t;const h=(i,j,k)=>dtHash(X+i,Y+j,Z+k);
 return L(L(L(h(0,0,0),h(1,0,0),u),L(h(0,1,0),h(1,1,0),u),v),L(L(h(0,0,1),h(1,0,1),u),L(h(0,1,1),h(1,1,1),u),v),w);}
function dtFbm(x,y,z,o=4){let s=0,a=.5,f=1;for(let i=0;i<o;i++){s+=a*dtNoise(x*f,y*f,z*f);f*=2.03;a*=.5;}return s;}
/* ① 암석 */
function dtRock(seed,det=3){const g=new THREE.IcosahedronGeometry(1,det);const p=g.attributes.position,n=p.count;const col=new Float32Array(n*3);
 const cr=[];const nc=3+Math.floor(dtHash(seed,1,2)*4);for(let k=0;k<nc;k++){const v=new THREE.Vector3(dtHash(seed,k,1)-.5,dtHash(seed,k,2)-.5,dtHash(seed,k,3)-.5).normalize();cr.push([v,.25+dtHash(seed,k,4)*.35,.08+dtHash(seed,k,5)*.1]);}
 const sq=[.75+dtHash(seed,7,1)*.5,.65+dtHash(seed,7,2)*.45,.75+dtHash(seed,7,3)*.5];const mineral=dtHash(seed,9,9);const v=new THREE.Vector3();
 for(let i=0;i<n;i++){v.fromBufferAttribute(p,i).normalize();const o=seed*7.3;let h=(dtFbm(v.x*1.6+o,v.y*1.6,v.z*1.6,3)-.5)*.55+(dtFbm(v.x*5+o,v.y*5,v.z*5,3)-.5)*.16;let crat=0;
  for(const[c,r,dp]of cr){const d=Math.acos(Math.min(1,Math.max(-1,v.dot(c))))/r;if(d<1.35){if(d<1){h-=dp*(1-d*d);crat=Math.max(crat,1-d);}else h+=dp*.55*Math.sin((d-1)/.35*PI);}}
  const R=1+h;p.setXYZ(i,v.x*R*sq[0],v.y*R*sq[1],v.z*R*sq[2]);
  const sp=dtNoise(v.x*14+o,v.y*14,v.z*14),vein=Math.abs(dtFbm(v.x*3+o,v.y*3+5,v.z*3,3)-.5)<.03?1:0;
  let l=.58+h*1.7-crat*.42+(sp-.5)*.3;l=Math.max(.25,Math.min(1.25,l));let r=l,gg=l*.94,b=l*.88;
  if(vein){if(mineral<.5){r=1.4;gg=.75;b=.35;}else{r=.4;gg=1.2;b=1.3;}}else if(sp>.86){r*=1.25;gg*=1.15;b*=1.05;}
  col[i*3]=r;col[i*3+1]=gg;col[i*3+2]=b;}
 g.setAttribute('color',new THREE.BufferAttribute(col,3));g.computeVertexNormals();g.computeBoundingSphere();return g;}
DT.rocks=[11,23,37,51].map(s=>dtRock(s));
{const src=DT.rocks[0];for(const k of['position','normal','color','uv'])if(src.attributes[k])GEO.rock.setAttribute(k,src.attributes[k]);GEO.rock.setIndex(null);GEO.rock.computeBoundingSphere();GEO.rock.computeBoundingBox&&GEO.rock.computeBoundingBox();DT.rocks[0]=GEO.rock;}
function dtRockMat(m){if(m&&m.isMaterial&&!m.vertexColors){m.vertexColors=true;m.needsUpdate=true;}}
[M.rock,M.rockHot].forEach(dtRockMat);try{ROCK_M.forEach(dtRockMat);}catch(e){}
scene.traverse(o=>{if(o.isMesh&&o.geometry===GEO.rock){dtRockMat(o.material);o.geometry=pick(DT.rocks);}});
{const ob=ENEMY.rock.build;ENEMY.rock.build=function(){const g=ob.apply(this,arguments);g.traverse(o=>{if(o.isMesh&&o.geometry===GEO.rock)o.geometry=pick(DT.rocks);});return g;};}
{const ob=ENEMY.rockgun.build;ENEMY.rockgun.build=function(){const g=ob.apply(this,arguments);g.traverse(o=>{if(o.isMesh&&o.geometry===GEO.rock)o.geometry=pick(DT.rocks);});return g;};}
if(typeof spawnRock==='function'){const _sr=spawnRock;spawnRock=function(){const e=_sr.apply(this,arguments);try{e.m.traverse(o=>{if(o.isMesh&&DT.rocks.includes(o.geometry))dtRockMat(o.material);});}catch(x){}return e;};}
/* ② 결정 다발 (y −1…1, 반지름 ≈1) */
function dtShard(r,h,lean,ry,x,z){const body=new THREE.CylinderGeometry(r,r*.82,h*.72,6,3);body.translate(0,h*.36,0);{const p=body.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i);p.setX(i,p.getX(i)*(1+Math.sin(y*9+x*3)*.04));}}
 const tip=new THREE.ConeGeometry(r,h*.28,6,1);tip.translate(0,h*.72+h*.14,0);const base=new THREE.ConeGeometry(r*.82,h*.08,6,1);base.rotateX(PI);base.translate(0,-h*.04,0);
 const out=[];for(const g of[base,body,tip]){g.rotateZ(lean);g.rotateY(ry);g.translate(x,0,z);out.push(g);}return out;}
function dtCluster(seed,n){const parts=[];const H=2;let s=seed;const R=()=>{s=(s*9301+49297)%233280;return s/233280;};
 parts.push(...dtShard(.42,H,0,R()*PI,0,0));
 for(let k=0;k<n;k++){const a=k/n*TAU+R()*.6,d=.25+R()*.35;const h=H*(.35+R()*.4);parts.push(...dtShard(.14+R()*.16,h,(.25+R()*.45),-a+PI/2,Math.cos(a)*d,Math.sin(a)*d));}
 const items=parts.map(g=>({g,c1:0x3a5a8a,c2:0xffffff,y0:-.1,y1:H*.95}));const g=dtMerge(items);g.translate(0,-1,0);g.computeBoundingBox();g.computeBoundingSphere();return g;}
DT.cry=[dtCluster(3,5),dtCluster(17,6),dtCluster(29,4)];
{const ob=ENEMY.crystal.build;ENEMY.crystal.build=function(){const g=ob.apply(this,arguments);g.traverse(o=>{if(o.isMesh&&o.geometry===GEO.oct&&o.material&&o.material.vertexColors!==undefined&&!o.userData.dtSkip){o.geometry=pick(DT.cry);o.scale.multiply(new THREE.Vector3(1.15,.95,1.15));if(!o.material.vertexColors){o.material.vertexColors=true;o.material.needsUpdate=true;}}});return g;};}
[typeof M.cr!=='undefined'&&M.cr,M.cr2].forEach(m=>{if(m&&m.isMaterial&&!m.vertexColors){m.vertexColors=true;m.needsUpdate=true;}});
if(typeof pfBuild==='function'){const _pb=pfBuild;pfBuild=function(kind){const g=_pb.apply(this,arguments);if(kind==='crystal')g.traverse(o=>{if(o.isMesh&&o.geometry===GEO.oct&&(o.material===M.cr||o.material===M.cr2))o.geometry=pick(DT.cry);});return g;};}
try{prSp.geometry=dtCluster(41,5);prM.vertexColors=true;prM.opacity=.72;prM.needsUpdate=true;}catch(e){}
/* ③ 제노스 포자탑 */
function dtStalk(){const items=[];const pts=[];for(let k=0;k<=12;k++){const y=-.5+k/12;const r=.5+(1-k/12)**2.2*1.7;pts.push(new THREE.Vector2(r,y));}
 const lat=new THREE.LatheGeometry(pts,16);{const p=lat.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);const a=Math.atan2(z,x)+y*2.2;const rib=1+Math.max(0,Math.cos(a*7))*.12;const r=Math.hypot(x,z)*rib;p.setXYZ(i,Math.cos(a-y*2.2)*r,y,Math.sin(a-y*2.2)*r);}}
 items.push({g:lat,c1:0x1a2424,c2:0x3a5a52,y0:-.5,y1:.5});
 for(let k=0;k<5;k++){const a=k/5*TAU;const rt=new THREE.ConeGeometry(.35,1.1,5);rt.rotateZ(PI/2.3);rt.translate(-.5,0,0);rt.scale(1,.25,1);rt.rotateY(a);rt.translate(Math.cos(a)*1.6,-.47,-Math.sin(a)*1.6);items.push({g:rt,c1:0x1a2222});}
 for(let k=0;k<7;k++){const y=-.25+k*.1,a=k*2.4;const pod=new THREE.SphereGeometry(.22,7,5);pod.scale(1,.35,1);const rr=.5+(1-(y+.5))**2.2*1.7;pod.translate(Math.cos(a)*rr*.9,y,Math.sin(a)*rr*.9);items.push({g:pod,c1:0x40ffd0});}
 return dtMerge(items);}
function dtCap(){const items=[];const pts=[];for(let k=0;k<=14;k++){const t=k/14;pts.push(new THREE.Vector2(Math.sin(t*PI*.5)*1.15,Math.cos(t*PI*.5)*.9-.05));}pts.push(new THREE.Vector2(1.05,-.2),new THREE.Vector2(.3,-.12));
 const cap=new THREE.LatheGeometry(pts,28);{const p=cap.attributes.position;const c=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);const a=Math.atan2(z,x),r=Math.hypot(x,z);
   const fr=y<.1?1+Math.sin(a*11)*.06:1;p.setXYZ(i,x*fr,y+(r>.95?Math.sin(a*11)*.07:0),z*fr);const spot=dtNoise(x*4,y*4,z*4)>.72&&y>.2;const under=y<-.05;const l=under?.35:spot?1.25:.8+y*.2;c[i*3]=l;c[i*3+1]=l;c[i*3+2]=l;}cap.setAttribute('color',new THREE.BufferAttribute(c,3));}
 items.push({g:cap});
 for(let k=0;k<18;k++){const a=k/18*TAU,L=.5+dtHash(k,3,1)*.9;const t=new THREE.CylinderGeometry(.03,.012,L,4);t.translate(Math.cos(a)*.9,-.15-L/2,Math.sin(a)*.9);items.push({g:t,c1:0xffffff,c2:0x9a9a9a,y0:-.15-L,y1:-.15});
  const b=new THREE.SphereGeometry(.06,5,4);b.translate(Math.cos(a)*.9,-.15-L,Math.sin(a)*.9);items.push({g:b,c1:0xffffff});}
 return dtMerge(items);}
try{xnStalk.geometry=dtStalk();xnStalk.material=new THREE.MeshStandardMaterial({vertexColors:true,emissive:0x0a2420,emissiveIntensity:.6,roughness:.5,metalness:.15,flatShading:true});
 xnCap.geometry=dtCap();xnCap.material.vertexColors=true;xnCap.material.needsUpdate=true;xnCap.material.side=THREE.DoubleSide;}catch(e){console.warn('xn flora',e);}
/* ④ 원경 보행 생물 재구성 */
try{(function(){const W=xnWalker;while(W.children.length)W.remove(W.children[0]);const FL=XN_FLESH,SH=new THREE.MeshStandardMaterial({color:0x26302e,emissive:0x0a1a18,emissiveIntensity:.8,roughness:.45,metalness:.25,flatShading:true});
 const plate=(sx,sy,sz,x,y,z,rx)=>{const m=mesh(GEO.sph,SH,x,y,z,rx||0,0,0,[sx,sy,sz]);W.add(m);return m;};
 W.add(mesh(GEO.sph,FL,0,-2,0,0,0,0,[22,11,38]));for(let k=0;k<6;k++)plate(20-k*.9,7.5,9,0,5.5-k*.2,-22+k*8.5,-.18);
 for(let k=0;k<7;k++){const sp=new THREE.Mesh(GEO.cone,XN_MAG);sp.scale.set(1.2,7-Math.abs(k-3)*1.2,1.2);sp.position.set(0,12.5-Math.abs(k-3)*.5,-20+k*6.5);sp.rotation.x=-.35;W.add(sp);}
 const head=new THREE.Group();head.position.set(0,4,26);W.add(head);head.add(mesh(GEO.sph,SH,0,0,0,0,0,0,[11,8,13]));head.add(mesh(GEO.sph,FL,0,-3,6,0,0,0,[8,4,8]));
 for(const s of[-1,1]){const md=B(1.6,1.6,10,SH,s*4,-4,12,0,s*.35,0);head.add(md);for(let k=0;k<3;k++)head.add(mesh(GEO.sph,XN_MAG,s*(3+k*1.6),3+k*.8,10-k*1.5,0,0,0,1.1-k*.2));}
 const legs=[];for(let k=0;k<6;k++){const s=k%2?1:-1;const L=new THREE.Group();L.position.set(s*18,-2,-22+(k>>1)*22);
  const up=B(4.2,34,4.2,SH,s*13.5,9,0,0,0,-s*.98);const kn=mesh(GEO.sph,SH,s*27,18,0,0,0,0,3.4);const lo=B(3.2,42,3.2,FL,s*30,-3,0,0,0,s*.14);const ft=B(2.2,9,2.2,SH,s*35,-27,0,0,0,-s*.6);
  const sp=mesh(GEO.sph,XN_MAG,s*27,21,0,0,0,0,1.2);L.add(up,kn,lo,ft,sp);L.userData={ph:k*1.1,s};W.add(L);legs.push(L);}
 for(let k=0;k<8;k++){const t=B(.5,14+k%3*4,.5,XN_VEIN,rnd(-12,12),-12-k%3*2,rnd(-25,25),0,0,rnd(-.2,.2));W.add(t);}
 W.userData.legs=legs;})();}catch(e){console.warn('walker',e);}
/* ⑤ 거대 지렁이 등 가시 */
if(typeof xnWorm==='function'){const _w=xnWorm;const spG=new THREE.ConeGeometry(.22,1,5);spG.translate(0,.5,0);const rgG=new THREE.TorusGeometry(1.12,.12,5,14);
 xnWorm=function(){const n=XN.worms.length;const r=_w.apply(this,arguments);const w=XN.worms[XN.worms.length-1];if(w&&XN.worms.length>n){w.segs.forEach((s,i)=>{if(i<2)return;
  if(i%2===0)for(let q=-1;q<=1;q++){const c=new THREE.Mesh(spG,XN_SHELL);c.position.set(Math.sin(q*.6)*1.05,Math.cos(q*.6)*1.05,0);c.rotation.z=-q*.6;c.scale.set(1,q?.7:1.1,1);s.add(c);}
  else{const rg=new THREE.Mesh(rgG,XN_SHELL);s.add(rg);}});}return r;};}
window.__armada.dt=DT;
