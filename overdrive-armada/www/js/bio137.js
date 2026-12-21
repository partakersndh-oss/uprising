/* v27.6 — 생체성운 구조물 재디자인
   이전: 둥근 덩어리 + 원기둥 + 끝의 공이 따로따로 떠 있어(뜨문뜨문) 어색하고, 형태가 민망하게 보일 수 있었음
   지금: 위아래로 이어진 「살아 있는 기둥 숲」
   · 바닥부터 천장까지 이어진 긴 기둥 + 위에서 내려온 종유석형 · 아래에서 솟은 석순형(길이 제각각)
   · 이웃 기둥끼리 살아 있는 힘줄(가는 덩굴)로 비스듬히 연결
   · 기둥마다 척추 마디처럼 돋은 고리, 표면에 박힌 작은 발광 폴립(끝에 큰 공 없음)
   · 색: 기둥마다 위→아래 그라데이션이 다름(청록·보라 / 자홍·주황 / 남색·하늘 / 연두·청록 / 진홍·분홍)
   · 꿈틀거림·심장 박동 발광은 기존 생체성운 셰이더 그대로, 모양별 5종 미리 만들어 10개 구간이 돌려 씀 */
'use strict';
const BIO7={tpl:[],mat:null,gmat:null};
const BIO7_PAL=[[0x0f6a6a,0x7a3ab8],[0xb02a7a,0xff8a3a],[0x14306a,0x40c8ff],[0x5aa020,0x10806a],[0x8a1030,0xff7ab0],[0x3a2a8a,0x30e0c0]];
function bio7Curve(x0,z0,ya,yb,wob,ph){const pts=[];const n=6;for(let k=0;k<=n;k++){const t=k/n,y=ya+(yb-ya)*t;pts.push(new THREE.Vector3(x0+Math.sin(t*3.1+ph)*wob,y,z0+Math.cos(t*2.7+ph)*wob*.8));}return new THREE.CatmullRomCurve3(pts);}
function bio7Tube(curve,r0,r1,seg,rad){const g=new THREE.TubeGeometry(curve,seg,1,rad,false),p=g.attributes.position;
 /* 반지름을 길이 방향으로 바꿈(굵은 뿌리 → 가는 끝, 가운데 살짝 잘록) */
 const N=seg+1;for(let i=0;i<N;i++){const t=i/seg,c=curve.getPoint(t),r=(r0+(r1-r0)*t)*(1-.18*Math.sin(t*PI*3)**2);for(let j=0;j<=rad;j++){const k=i*(rad+1)+j;const x=p.getX(k),y=p.getY(k),z=p.getZ(k);p.setXYZ(k,c.x+(x-c.x)*r,c.y+(y-c.y)*r,c.z+(z-c.z)*r);}}
 g.computeVertexNormals();return g;}
function bio7Build(){const body=[],glw=[];const pillars=[];
 for(const s of[-1,1]){const n=4+Math.floor(Math.random()*3);
  for(let k=0;k<n;k++){const x=s*rnd(15,34),z=rnd(-18,18),kind=k===0||Math.random()<.4?'full':Math.random()<.5?'top':'bot';const pal=pick(BIO7_PAL);
   let ya,yb,r0,r1;if(kind==='full'){ya=-24;yb=28;r0=rnd(1.4,2.4);r1=rnd(1.1,1.9);}else if(kind==='top'){ya=28;yb=rnd(2,14);r0=rnd(1.6,2.6);r1=rnd(.2,.5);}else{ya=-24;yb=rnd(-8,4);r0=rnd(1.8,2.8);r1=rnd(.25,.6);}
   const cv=bio7Curve(x,z,ya,yb,rnd(.8,2.2),rnd(0,6));const tb=bio7Tube(cv,r0,r1,26,8);body.push([tb,pal[0],pal[1],Math.min(ya,yb),Math.max(ya,yb)]);pillars.push({cv,pal,r0,r1,kind});
   /* 척추 마디 고리 */
   const rings=kind==='full'?7:4;for(let q=1;q<rings;q++){const t=q/rings,c=cv.getPoint(t),tan=cv.getTangent(t),r=(r0+(r1-r0)*t)*1.18;const tor=new THREE.TorusGeometry(r,r*.16,5,14);
    tor.applyMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,0,1),tan)));tor.translate(c.x,c.y,c.z);body.push([tor,pal[1],pal[0],-24,28]);}
   /* 표면에 박힌 발광 폴립 */
   const pc=pick([0x40ffd0,0xff70d0,0x80c0ff,0xffd060]);for(let q=0;q<9;q++){const t=rnd(.08,.95),c=cv.getPoint(t),a=rnd(0,TAU),r=(r0+(r1-r0)*t)*.92;const sp=new THREE.SphereGeometry(rnd(.14,.3),6,4);sp.translate(c.x+Math.cos(a)*r,c.y,c.z+Math.sin(a)*r);glw.push([sp,pc]);}
   /* 종유석 끝: 가는 발광 실 */
   if(kind!=='full'){const c=cv.getPoint(1);for(let q=0;q<3;q++){const L=rnd(1.5,3.5),cy=new THREE.CylinderGeometry(.03,.06,L,4);cy.translate(c.x+rnd(-.3,.3),c.y+(kind==='top'?-L/2:L/2),c.z+rnd(-.3,.3));glw.push([cy,pc,0x203040,c.y-L,c.y+L]);}}}
  }
 /* 이웃 기둥끼리 힘줄로 연결 */
 for(let i=0;i<pillars.length;i++)for(let j=i+1;j<pillars.length;j++){const A=pillars[i],B=pillars[j];const a=A.cv.getPoint(rnd(.25,.75)),b=B.cv.getPoint(rnd(.25,.75));const dist=a.distanceTo(b);if(dist<4||dist>16||Math.sign(a.x)!==Math.sign(b.x))continue;if(Math.random()<.35)continue;
  const mid=a.clone().lerp(b,.5);mid.y-=rnd(1,3);const cv=new THREE.QuadraticBezierCurve3(a,mid,b);const tb=new THREE.TubeGeometry(cv,12,rnd(.18,.34),6,false);body.push([tb,A.pal[1],B.pal[0],Math.min(a.y,b.y)-3,Math.max(a.y,b.y)]);}
 return[kpMerge(body),kpMerge(glw)];}
function bio7Apply(){if(typeof bioMods==='undefined'||typeof kpMerge!=='function')return;
 const base=new THREE.MeshStandardMaterial({color:0x9c9ca8,vertexColors:true,roughness:.42,metalness:.12,emissive:0x0a1018,emissiveIntensity:.8});
 BIO7.mat=typeof bio5Mat==='function'?bio5Mat(base):base;BIO7.gmat=new THREE.MeshBasicMaterial({vertexColors:true,toneMapped:false});
 for(let k=0;k<5;k++)BIO7.tpl.push(bio7Build());
 bioMods.forEach((m,i)=>{while(m.children.length)m.remove(m.children[0]);const T=BIO7.tpl[i%5];const a=new THREE.Mesh(T[0],BIO7.mat),b=new THREE.Mesh(T[1],BIO7.gmat);a.frustumCulled=b.frustumCulled=false;m.add(a,b);m.rotation.y=i%2?PI:0;});}
try{bio7Apply();}catch(e){console.warn('bio7',e);}
window.__armada&&(window.__armada.bio7=BIO7);
