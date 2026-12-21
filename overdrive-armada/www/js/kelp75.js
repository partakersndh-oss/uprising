/* v20.8 — 심해 행성 탈라사 해저 식생 재디자인 (단순한 초록 막대 → 풍성한 해저 숲)
   · 거대 다시마: 휘어진 줄기 + 주름진 잎 수십 장(밑동 짙은 녹색 → 끝 호박색) + 금빛 공기주머니
   · 발광 관벌레 군락: 가는 관 여러 개 끝에 보라·청록 발광 촉수
   · 부채 산호: 평면으로 갈라지는 분홍·주황 가지
   · 말미잘 덤불: 둥근 몸통과 끝이 빛나는 촉수
   · 바닥 바위와 작은 산호 무더기
   · 흔들림은 셰이더에서 처리(식물 하나 = 메시 2개) → 디테일은 늘고 그리기 부담은 줄임 */
'use strict';
const KP={u:{uTime:{value:0}},tpl:{},mats:null};
function kpSway(m){m.onBeforeCompile=sh=>{sh.uniforms.uTime=KP.u.uTime;sh.vertexShader='uniform float uTime;\n'+sh.vertexShader.replace('#include <begin_vertex>',
 `#include <begin_vertex>
 float kh=max(position.y,0.0);vec2 kw=modelMatrix[3].xz*.13;float ka=kh*kh*.0042;
 transformed.x+=sin(uTime*1.05+kw.x+kh*.28)*ka+sin(uTime*2.3+kh*.9)*kh*.012;transformed.z+=cos(uTime*.85+kw.y+kh*.24)*ka*.8;`);};m.customProgramCacheKey=()=>'kpSway';return m;}
function kpMats(){if(KP.mats)return KP.mats;return KP.mats={
 body:kpSway(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.62,metalness:.05,side:THREE.DoubleSide,emissive:0x06221e,emissiveIntensity:.7})),
 glow:kpSway(new THREE.MeshBasicMaterial({vertexColors:true,toneMapped:false}))};}
/* 여러 기하를 하나로 합치기(정점 색 포함) */
function kpMerge(list){let n=0;const parts=list.map(([g,c1,c2,y0,y1])=>{g=g.index?g.toNonIndexed():g;if(!g.attributes.normal)g.computeVertexNormals();n+=g.attributes.position.count;return[g,c1,c2,y0,y1];});
 const P=new Float32Array(n*3),N=new Float32Array(n*3),C=new Float32Array(n*3);let o=0;const a=new THREE.Color(),b=new THREE.Color(),t=new THREE.Color();
 for(const[g,c1,c2,y0,y1]of parts){const p=g.attributes.position,nm=g.attributes.normal;a.setHex(c1);b.setHex(c2??c1);for(let i=0;i<p.count;i++){P[(o+i)*3]=p.getX(i);P[(o+i)*3+1]=p.getY(i);P[(o+i)*3+2]=p.getZ(i);N[(o+i)*3]=nm.getX(i);N[(o+i)*3+1]=nm.getY(i);N[(o+i)*3+2]=nm.getZ(i);
   const k=y1!==undefined?Math.min(1,Math.max(0,(p.getY(i)-y0)/(y1-y0||1))):0;t.copy(a).lerp(b,k);C[(o+i)*3]=t.r;C[(o+i)*3+1]=t.g;C[(o+i)*3+2]=t.b;}o+=p.count;}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(N,3));g.setAttribute('color',new THREE.BufferAttribute(C,3));g.computeBoundingSphere();return g;}
const kpV=(x,y,z)=>new THREE.Vector3(x,y,z);
function kpLeaf(L,w){const s=new THREE.Shape();s.moveTo(0,0);s.bezierCurveTo(w,L*.18,w*.95,L*.68,0,L);s.bezierCurveTo(-w*.95,L*.68,-w,L*.18,0,0);const g=new THREE.ShapeGeometry(s,10);const p=g.attributes.position;
 for(let i=0;i<p.count;i++){const y=p.getY(i),x=p.getX(i);p.setZ(i,Math.sin(y*5.5+x*3)*.07*(y/L)+x*x*.25);}g.computeVertexNormals();return g;}
/* ① 거대 다시마 */
function kpKelp(){const H=rnd(13,20),body=[],glw=[];const pts=[];for(let k=0;k<=6;k++)pts.push(kpV(Math.sin(k*1.1)*.6*(k/6),H*k/6,Math.cos(k*.9)*.4*(k/6)));const cv=new THREE.CatmullRomCurve3(pts);
 const tube=new THREE.TubeGeometry(cv,40,.16,6,false);{const p=tube.attributes.position;for(let i=0;i<p.count;i++){const k=1-p.getY(i)/H*.55;}}body.push([tube,0x24361a,0x6a6a24,0,H]);
 const tint=pick([[0x1c4a22,0xc8a040],[0x183c28,0x9ac050],[0x2a3a18,0xe0902a]]);const n=Math.round(H*2.2);
 for(let k=0;k<n;k++){const t=.08+.9*k/n,p=cv.getPoint(t),L=rnd(1.4,2.6)*(1-t*.35),w=rnd(.35,.6);const lf=kpLeaf(L,w);lf.rotateZ(-rnd(.6,1.2));lf.rotateY(k*2.399+rnd(-.3,.3));lf.translate(p.x,p.y,p.z);
  body.push([lf,tint[0],tint[1],p.y,p.y+L*.9]);if(k%2===0){const gb=new THREE.SphereGeometry(.17,7,5);gb.translate(p.x+Math.cos(k*2.399)*.22,p.y+.05,p.z-Math.sin(k*2.399)*.22);body.push([gb,0xd8a030]);}}
 for(let k=0;k<6;k++){const r=new THREE.ConeGeometry(.12,1.4,5);r.rotateZ(PI/2.4);r.rotateY(k*1.05);r.translate(Math.cos(k*1.05)*.5,.25,-Math.sin(k*1.05)*.5);body.push([r,0x2a2a16]);}
 const tip=new THREE.SphereGeometry(.28,10,8);const tp=cv.getPoint(1);tip.translate(tp.x,tp.y+.2,tp.z);glw.push([tip,0xffe090]);
 for(let k=0;k<4;k++){const s=new THREE.SphereGeometry(.09,6,4);const p=cv.getPoint(.3+k*.17);s.translate(p.x+.25,p.y,p.z);glw.push([s,0x80ffd8]);}
 return[kpMerge(body),kpMerge(glw)];}
/* ② 발광 관벌레 군락 */
function kpWorms(){const body=[],glw=[];const n=7+Math.floor(Math.random()*6);const col=pick([[0xb070ff,0xf0d0ff],[0x30e0ff,0xd0ffff],[0xff5a9a,0xffd0e0]]);
 for(let k=0;k<n;k++){const a=rnd(0,TAU),r=rnd(0,1.4),h=rnd(2.5,6.5),x=Math.cos(a)*r,z=Math.sin(a)*r;const lean=rnd(-.25,.25);
  const pts=[kpV(x,0,z),kpV(x+lean*h*.3,h*.5,z),kpV(x+lean*h*.6,h,z+lean*.5)];const tb=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),12,rnd(.1,.16),6,false);body.push([tb,0xd8d0c0,0x9a8a7a,0,h]);
  const top=pts[2];const cr=new THREE.TorusGeometry(.17,.05,5,10);cr.rotateX(PI/2);cr.translate(top.x,top.y,top.z);body.push([cr,0x6a5a50]);
  for(let q=0;q<9;q++){const aa=q/9*TAU;const f=new THREE.ConeGeometry(.05,rnd(.6,1),4);f.translate(0,.4,0);f.rotateZ(rnd(.5,1));f.rotateY(aa);f.translate(top.x,top.y,top.z);glw.push([f,col[0],col[1],top.y,top.y+.8]);}}
 for(let k=0;k<5;k++){const rk=new THREE.DodecahedronGeometry(rnd(.5,1.1),0);rk.translate(rnd(-1.5,1.5),.2,rnd(-1.5,1.5));body.push([rk,0x1c3440,0x2a4a58,0,1]);}
 return[kpMerge(body),kpMerge(glw)];}
/* ③ 부채 산호 — v27.5: 평평한 반원판을 없애고 입체 바위 + 그물 가지로 */
function kpRock(r,sq){const g=new THREE.IcosahedronGeometry(r,2),p=g.attributes.position;const h=(x,y,z)=>{const s=Math.sin(x*12.9898+y*78.233+z*37.719)*43758.5453;return s-Math.floor(s);};
 for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);const f=1+(h(Math.round(x*40),Math.round(y*40),Math.round(z*40))-.5)*.34+Math.sin(x*2.3/r+z*1.7/r)*.12;p.setXYZ(i,x*f,Math.max(y*f*sq,-r*.18),z*f);}
 g.computeVertexNormals();return g;}
function kpFan(){const body=[],glw=[],tips=[];const col=pick([[0xff6a5a,0xffc0a0],[0xff4a9a,0xffb0d8],[0xffa040,0xffe0a0]]);const H=rnd(4,7);
 /* 바위 받침: 울퉁불퉁한 큰 바위 + 작은 돌 */
 const R=H*.24;const rk=kpRock(R,.72);rk.translate(0,R*.35,0);body.push([rk,0x1a2e38,0x3a5866,-R*.2,R*1.1]);
 for(let k=0;k<3;k++){const r2=R*rnd(.35,.55),a=k*2.1+rnd(-.4,.4);const s2=kpRock(r2,.8);s2.translate(Math.cos(a)*R*1.05,r2*.25,Math.sin(a)*R*.9);body.push([s2,0x162630,0x2e4a56,0,r2]);}
 const y0=R*.85;
 const br=(x,y,z,ang,len,d,tw)=>{const x2=x+Math.sin(ang)*len,y2=y+Math.cos(ang)*len,z2=z+tw*len;const dx=x2-x,dy=y2-y,dz=z2-z,L=Math.hypot(dx,dy,dz);
  const c=new THREE.CylinderGeometry(.04+.05*(4-d)/4,.06+.06*(4-d)/4,L,6);c.translate(0,L/2,0);const q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(dx/L,dy/L,dz/L));c.applyMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(q));c.translate(x,y,z);body.push([c,col[0],col[1],y0,y0+H]);
  const jt=new THREE.SphereGeometry(.07+.05*(4-d)/4,6,4);jt.translate(x2,y2,z2);body.push([jt,col[0],col[1],y0,y0+H]);
  if(d<4){const n=d<2?3:2;for(let k=0;k<n;k++)br(x2,y2,z2,ang+rnd(-.5,.5)+(k-(n-1)/2)*.35,len*rnd(.6,.8),d+1,tw*.6+rnd(-.22,.22));}
  else{tips.push([x2,y2,z2]);const s=new THREE.SphereGeometry(.08,6,4);s.translate(x2,y2,z2);glw.push([s,col[1]]);}
  if(d>=2)tips.push([x2,y2,z2,1]);};
 br(0,y0,0,0,H*.32,0,0);
 /* 그물: 가까운 가지 끝끼리 가는 가지로 이어 부채 산호 특유의 격자 */
 const T=tips.slice().sort((a,b)=>Math.atan2(a[0],a[1]-y0)-Math.atan2(b[0],b[1]-y0));
 for(let i=0;i<T.length;i++)for(let j=i+1;j<Math.min(T.length,i+4);j++){const A=T[i],B=T[j],dx=B[0]-A[0],dy=B[1]-A[1],dz=B[2]-A[2],L=Math.hypot(dx,dy,dz);if(L<.25||L>H*.2)continue;
   const c=new THREE.CylinderGeometry(.022,.022,L,4);c.translate(0,L/2,0);c.applyMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(dx/L,dy/L,dz/L))));c.translate(A[0],A[1],A[2]);body.push([c,col[0],col[1],y0,y0+H]);}
 return[kpMerge(body),kpMerge(glw)];}
/* ④ 말미잘 덤불 */
function kpAnem(){const body=[],glw=[];const col=pick([[0x40ffd0,0x2a8a7a],[0xffd040,0x8a6a2a],[0xc070ff,0x5a3a8a]]);const n=2+Math.floor(Math.random()*3);
 for(let k=0;k<n;k++){const x=rnd(-1.6,1.6),z=rnd(-1.6,1.6),R=rnd(.6,1.1),h=rnd(.8,1.6);const st=new THREE.CylinderGeometry(R*.8,R,h,10);st.translate(x,h/2,z);body.push([st,col[1],0x3a2a3a,0,h]);
  for(let q=0;q<22;q++){const a=q/22*TAU,rr=R*rnd(.3,.85),L=rnd(.8,1.6);const t=new THREE.ConeGeometry(.07,L,4);t.translate(0,L/2,0);t.rotateZ(rnd(.2,.9)*(rr/R));t.rotateY(a);t.translate(x+Math.cos(a)*rr*.4,h,z-Math.sin(a)*rr*.4);glw.push([t,col[1],col[0],h,h+L]);}}
 for(let k=0;k<4;k++){const rk=new THREE.DodecahedronGeometry(rnd(.6,1.3),0);rk.translate(rnd(-2,2),.2,rnd(-2,2));body.push([rk,0x183040,0x24404c,0,1]);}
 return[kpMerge(body),kpMerge(glw)];}
/* 템플릿 미리 생성 → 식물마다 공유 */
function kpBuildTpl(){if(KP.tpl.ok)return;KP.tpl={kelp:[0,1,2,3,4].map(kpKelp),worms:[0,1,2].map(kpWorms),fan:[0,1,2].map(kpFan),anem:[0,1,2].map(kpAnem),ok:true};}
function kpReplace(){if(typeof DP==='undefined'||!DP.kelp)return;kpBuildTpl();const M=kpMats();for(const K of DP.kelp)DP.g.remove(K.g);DP.kelp.length=0;
 for(let k=0;k<44;k++){const kind=k%11<5?'kelp':k%11<7?'worms':k%11<9?'fan':'anem';const T=pick(KP.tpl[kind]);const g=new THREE.Group();g.add(new THREE.Mesh(T[0],M.body),new THREE.Mesh(T[1],M.glow));
  if(kind!=='kelp'&&Math.random()<.6){const T2=pick(KP.tpl[kind==='fan'?'anem':'worms']);const g2=new THREE.Group();g2.add(new THREE.Mesh(T2[0],M.body),new THREE.Mesh(T2[1],M.glow));g2.position.set(rnd(-3,3),0,rnd(-3,3));g2.scale.setScalar(.7);g.add(g2);}
  DP.g.add(g);const K={g,segs:[],ph:rnd(0,6),kind};dpKelp(K,-490+k*11.2);if(kind==='kelp')g.scale.setScalar(rnd(1.5,2.2));else g.scale.setScalar(rnd(1.8,2.6));g.position.x=Math.sign(g.position.x)*rnd(kind==='kelp'?13:11,kind==='kelp'?36:26);DP.kelp.push(K);}}
kpReplace();
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);KP.u.uTime.value=clock;};}
window.__armada.kp=KP;
