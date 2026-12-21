/* v25.8 — 오로라 빙하: 장애물에 눈 색을 섞어 다른 행성과 구분
   · 얼음 절벽·유빙·크레바스 벽·북극성 빙벽: 윗면에 쌓인 눈 + 옆면 눈 얼룩, 아래는 짙은 푸른 얼음
   · 배경 빙탑: 짙은 청록 얼음 몸체 + 밑동 눈 더미 + 흰 눈 줄무늬
   · 솟아오르는 구조물: 오로라에서는 분홍 생체 기둥 대신 '눈 덮인 빙주'
   · 얼음 평원 바닥: 흰 눈밭 얼룩
   · 선택 게이트(빙결 틀): 밑동에 눈 더미 */
const SNOW={c:[.93,.97,1],tint:null};
function snowRn(seed){let s=seed*53.71+.31;return()=>{s=Math.sin(s*12.9898+78.233)*43758.5453;return s-Math.floor(s);};}
/* 눈·얼음 색 섞기: t=높이(0~1), up=윗면 정도(0~1) */
function snowCol(t,up,r,tint){const ice=[.03+.18*t*t,.18+.36*t,.38+.42*t];if(tint){ice[0]*=tint[0];ice[1]*=tint[1];ice[2]*=tint[2];}
 const k=clamp(up*1.15+(t>.82?(t-.82)*2.2:0)+(r>.8&&t>.35?.75:0)+(Math.sin(t*19+r*1.4)>.9&&t>.25?.6:0),0,1),sh=.9+.1*r;
 return[ice[0]+(SNOW.c[0]*sh-ice[0])*k,ice[1]+(SNOW.c[1]*sh-ice[1])*k,ice[2]+(SNOW.c[2]-ice[2])*k];}
/* iceGeo 교체: 같은 모양(울퉁불퉁) + 눈 덮인 윗면 */
iceGeo=function(w,h,d,seed){const g=new THREE.BoxGeometry(w,h,d,5,6,3),p=g.attributes.position,n=g.attributes.normal,col=new Float32Array(p.count*3);let s=seed*97.13;const rn=()=>{s=Math.sin(s*12.9898+78.233)*43758.5453;return s-Math.floor(s);};const J={},R={};
 for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=[x.toFixed(2),y.toFixed(2),z.toFixed(2)].join();if(!J[k]){J[k]=[(rn()-.5)*w*.09,(y>h*.49?(rn()-.2)*h*.16:(rn()-.5)*h*.04),(rn()-.5)*d*.12];R[k]=rn();}const j=J[k];p.setXYZ(i,x+j[0],y+j[1],z+j[2]);
  const t=clamp((y+h/2)/h,0,1),up=n.getY(i)>.5?1:0,c=snowCol(t,up,R[k],SNOW.tint);col[i*3]=c[0];col[i*3+1]=c[1];col[i*3+2]=c[2];}
 g.setAttribute('color',new THREE.BufferAttribute(col,3));g.computeVertexNormals();return g;};
/* 크레바스 벽 · 북극성 빙벽: 벽 재질 색은 흰색으로, 푸른 기운은 정점 색에 */
try{ICE_WALL.color.setHex(0xffffff);ICE_WALL.emissive.setHex(0x04202f);ICE_WALL.emissiveIntensity=.45;}catch(e){}
try{ICE_MT.emissive.setHex(0x0a3a58);ICE_MT.emissiveIntensity=.55;ICE_MT.roughness=.35;}catch(e){}
{const _w=iceWall;iceWall=function(){SNOW.tint=[.75,.85,.9];try{return _w.apply(this,arguments);}finally{SNOW.tint=null;}};}
/* 눈 부분은 조명 색(오로라 분홍빛)에 물들지 않도록 스스로 은은하게 빛나게 */
function snowGlow(m){if(!m||m.userData.snowG)return;m.userData.snowG=1;const prev=m.onBeforeCompile;m.onBeforeCompile=function(sh,r){prev&&prev.call(this,sh,r);sh.fragmentShader=sh.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n#ifdef USE_COLOR\nfloat snowK=smoothstep(.55,.85,vColor.r);totalEmissiveRadiance=mix(totalEmissiveRadiance,vec3(.6,.68,.76),snowK);\n#endif');};m.customProgramCacheKey=()=>'snowG'+m.uuid;m.needsUpdate=true;}
try{snowGlow(ICE_MT);snowGlow(ICE_WALL);}catch(e){}
/* 이미 만들어진 빙하 절벽 다시 만들기 */
try{ICE.cl.forEach((c,i)=>{const g=c.m.geometry;g.computeBoundingBox();const b=g.boundingBox;const ng=iceGeo((b.max.x-b.min.x)/1.09,(b.max.y-b.min.y)/1.1,(b.max.z-b.min.z)/1.12,i+1);g.dispose();c.m.geometry=ng;});}catch(e){}
/* 유빙: 윗부분 눈, 아랫부분 푸른 얼음 */
try{const geo=ICE.bergs.geometry,p=geo.attributes.position,col=geo.attributes.color,rn=snowRn(7);for(let i=0;i<p.count;i++){const y=p.getY(i),t=clamp((y+1)/2,0,1);const c=snowCol(t*.85,y>.3?1:y>-.05?.35:0,rn(),null);col.setXYZ(i,c[0],c[1],c[2]);}col.needsUpdate=true;}catch(e){}
/* 배경 빙탑 */
try{(function(){const A=S101.au,geo=new THREE.ConeGeometry(1,1,6,5);geo.translate(0,.5,0);const p=geo.attributes.position,col=new Float32Array(p.count*3),rn=snowRn(3);
 for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.atan2(z,x),streak=Math.sin(a*3+y*7)>.72?1:0;const base=y<.14?1:y<.24?.45:0;const c=snowCol(.15+y*.7,Math.max(base,streak*.85),rn()*.7,[.85,1,1]);col[i*3]=c[0];col[i*3+1]=c[1];col[i*3+2]=c[2];}
 geo.setAttribute('color',new THREE.BufferAttribute(col,3));const old=A.im.geometry;A.im.geometry=geo;old.dispose();
 const m=A.im.material;m.vertexColors=true;m.color.setHex(0xffffff);m.emissive.setHex(0x1a5a7a);m.emissiveIntensity=.28;m.roughness=.4;m.needsUpdate=true;snowGlow(m);
 /* 밑동 눈 더미 */const mg=new THREE.IcosahedronGeometry(1,1);const mm=new THREE.MeshStandardMaterial({color:0xeaf6ff,emissive:0x8aa4b8,emissiveIntensity:.55,roughness:.85,flatShading:true});
 const mi=new THREE.InstancedMesh(mg,mm,A.S.length);mi.frustumCulled=false;A.g.add(mi);A.mound=mi;})();}catch(e){console.warn('snow spire',e);}
{const _au=auUpdate;auUpdate=function(d,spd){_au.apply(this,arguments);const A=S101.au;if(!A.on||!A.mound)return;const o=A.o;for(let i=0;i<A.S.length;i++){const s=A.S[i];o.position.set(s.x,-11.2,s.z);o.rotation.set(0,s.z*.013+i,0);o.scale.set(s.w*1.7,Math.min(s.h*.09,s.w*.55),s.w*1.5);o.updateMatrix();A.mound.setMatrixAt(i,o.matrix);}A.mound.instanceMatrix.needsUpdate=true;};}
/* 얼음 평원: 흰 눈밭 얼룩 */
try{const m=S101.au.fl.material;m.fragmentShader=m.fragmentShader.replace('float fogk=','float sn=smoothstep(.5,.72,n(p*.16+vec2(3.,9.)))*.85+smoothstep(.62,.8,n(p*.55+11.))*.35;c=mix(c,vec3(.72,.84,.92),clamp(sn,0.,.9)*(1.-cr));float fogk=');m.needsUpdate=true;}catch(e){}
/* 솟아오르는 구조물: 오로라에서는 눈 덮인 빙주 */
const SNOW_PF={ice:null,snow:null,core:null};
function snowPfMats(){if(SNOW_PF.ice)return SNOW_PF;SNOW_PF.ice=new THREE.MeshStandardMaterial({vertexColors:true,emissive:0x0c4a6a,emissiveIntensity:.5,roughness:.3,metalness:.05,flatShading:true});
 snowGlow(SNOW_PF.ice);SNOW_PF.snow=new THREE.MeshStandardMaterial({color:0xf2f9ff,emissive:0x8aa4b8,emissiveIntensity:.6,roughness:.9,flatShading:true});SNOW_PF.core=glowM?glowM(0x9ff0ff,2.2):SNOW_PF.snow;return SNOW_PF;}
function snowPillarGeo(seed){const g=new THREE.CylinderGeometry(.42,1,1,7,6),p=g.attributes.position,col=new Float32Array(p.count*3),rn=snowRn(seed),J={};
 for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=x.toFixed(2)+','+y.toFixed(2)+','+z.toFixed(2);if(!J[k])J[k]=[(rn()-.5)*.22,rn()];const j=J[k];const r=Math.hypot(x,z);if(r>.01){p.setX(i,x*(1+j[0]));p.setZ(i,z*(1+j[0]));}
  const t=y+.5,a=Math.atan2(z,x),streak=Math.sin(a*2+t*9+seed)>.78&&t>.3?.8:0;const c=snowCol(.2+t*.75,Math.max(t<.12?1:0,streak,j[1]>.86&&t>.2?.7:0),j[1],[.9,1,1.05]);col[i*3]=c[0];col[i*3+1]=c[1];col[i*3+2]=c[2];}
 g.translate(0,.5,0);g.setAttribute('color',new THREE.BufferAttribute(col,3));g.computeVertexNormals();return g;}
const SNOW_PG=[0,1,2,3].map(k=>snowPillarGeo(k*17+5));
function snowPfBuild(h,r,down){const M=snowPfMats(),PM=pfMats(),g=new THREE.Group(),inner=new THREE.Group();g.add(inner);
 const main=new THREE.Mesh(SNOW_PG[Math.floor(Math.random()*4)],M.ice);main.scale.set(r,h,r);main.rotation.y=rnd(0,TAU);inner.add(main);
 const n=1+Math.floor(Math.random()*2);for(let k=0;k<n;k++){const s=new THREE.Mesh(SNOW_PG[Math.floor(Math.random()*4)],M.ice);const a=rnd(0,TAU);s.scale.set(r*.45,h*rnd(.35,.6),r*.45);s.position.set(Math.cos(a)*r*.85,0,Math.sin(a)*r*.85);s.rotation.set(Math.sin(a)*.2,rnd(0,TAU),-Math.cos(a)*.2);inner.add(s);}
 /* 꼭대기 눈 모자(천장형은 밑동 쪽이 천장이므로 생략) */if(!down){const cap=mesh(GEO.sph,M.snow,0,h*.97,0,0,0,0,[r*.5,r*.32,r*.5]);inner.add(cap);}
 /* 밑동 눈 더미 */const md=mesh(GEO.sph,M.snow,0,0,0,0,0,0,[r*1.55,r*.5,r*1.4]);inner.add(md);
 const core=new THREE.Mesh(GEO.oct,M.core);core.scale.set(r*.16,h*.3,r*.16);core.position.y=h*.5;inner.add(core);
 const tip=glow(0xbff4ff,2.2,.8,true);tip.position.y=h;inner.add(tip);g.userData.tip=tip;
 if(down)inner.rotation.z=PI;
 const wr=new THREE.Mesh(new THREE.RingGeometry(r*.9,r*1.25,28),PM.warn.clone());wr.rotation.x=-PI/2;g.add(wr);g.userData.wr=wr;g.userData.inner=inner;return g;}
function snowOn(){return typeof S101!=='undefined'&&S101.au&&S101.au.on;}
{const _b=pfBuild;pfBuild=function(kind,h,r,down){if(snowOn())return snowPfBuild(h,r,down);return _b.apply(this,arguments);};}
/* 부딪힘·솟을 때 효과는 하늘색 결정 쪽으로 */
{const _s=pfSpawn;pfSpawn=function(x,z,h,r,down,kind){if(snowOn())kind='crystal';return _s.call(this,x,z,h,r,down,kind);};}
{const _pw=pfWave;pfWave=function(kind){if(!snowOn())return _pw.apply(this,arguments);const sb=PF.seen.bio;PF.seen.bio=1;const r=_pw.apply(this,arguments);PF.seen.bio=sb;
  if(!PF.seen.snow){PF.seen.snow=1;toast(tr('눈 덮인 빙주가 솟아오른다 — 사이로 빠져나가라!'),true);}return r;};}
/* 선택 게이트(빙결 틀): 밑동에 눈 */
if(typeof v24Frame==='function'){const _f=v24Frame;v24Frame=function(){const g=_f.apply(this,arguments);try{if(snowOn()&&g){const M=snowPfMats(),add=[];g.children.forEach(c=>{if(c.isMesh&&c.geometry&&c.geometry.type==='ConeGeometry')add.push(c);});
  const seen={};for(const c of add){const kx=Math.round(c.position.x/3);if(seen[kx])continue;seen[kx]=1;g.add(mesh(GEO.sph,M.snow,c.position.x,-2.6,0,0,0,0,[1.9,.55,1.4]));}}}catch(e){}return g;};}
