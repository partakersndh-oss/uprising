/* v27.6 — 아비스 앵글러: 「유혹의 빛」 때 입을 크게 벌림 + 디자인 강화
   ① 유혹의 빛: 미끼가 달아오르는 동안 아래턱이 크게 떨어지고(약 50°) 위턱 이빨이 들리며, 목구멍 안쪽이 붉게 타오르고
      주변 입자가 입 속으로 빨려 들어감 → 끝나면 턱을 「딱」 닫음(흔들림·소리)
   ② 디자인:
      · 몸통: 매끈한 공 → 울퉁불퉁한 피부(능선·혹), 등을 따라 가시 능선 9개, 옆줄을 따라 이어지는 발광 띠
      · 입: 안쪽 어두운 목구멍 + 안쪽 이빨 한 줄 더 + 혀 · 침처럼 늘어진 발광 실
      · 눈: 동공과 빛무리 · 가슴지느러미: 뼈대(살) 5개씩 · 미끼: 바깥 막 + 늘어진 발광 실 5가닥
   · 판정(맞는 부위)은 그대로 */
'use strict';
const AN6={};
{const _b=ANGLER.build;ANGLER.build=function(){const R=_b.apply(this,arguments);try{an6Deco(R.g);}catch(e){console.warn('an6',e);}return R;};}
function an6Deco(g){const u=g.userData,i=u.i;
 const skin=new THREE.MeshStandardMaterial({color:0x1c4a58,emissive:0x0a3040,emissiveIntensity:1,roughness:.55,metalness:.2,flatShading:true});
 const dark=new THREE.MeshBasicMaterial({color:0x030608}),tooth=new THREE.MeshStandardMaterial({color:0xe8f4f0,emissive:0x406060,emissiveIntensity:.6,roughness:.3});
 const glowV=new THREE.MeshBasicMaterial({vertexColors:true,toneMapped:false});
 /* 몸통 피부: 기존 공을 울퉁불퉁하게 */
 const body=i.children.find(c=>c.isMesh&&c.geometry&&c.geometry.type==='IcosahedronGeometry'&&c.scale.x>6);
 if(body){const gg=new THREE.IcosahedronGeometry(1,3),p=gg.attributes.position;for(let k=0;k<p.count;k++){const x=p.getX(k),y=p.getY(k),z=p.getZ(k);const f=1+.07*Math.sin(x*9+z*5)+.05*Math.sin(y*11+x*3)+(y>.35?.06*Math.abs(Math.sin(z*14)):0);p.setXYZ(k,x*f,y*f,z*f);}gg.computeVertexNormals();body.geometry=gg;}
 /* 등 가시 능선 */
 for(let k=0;k<9;k++){const t=k/8,z=3-t*9.5,y=4.6-Math.pow(Math.abs(t-.3),1.4)*2.6;const sp=mesh(GEO.cone,skin,0,y,z,-.5-t*.4,0,0,[.38,1.6+Math.sin(t*PI)*1.6,.38]);i.add(sp);}
 /* 옆줄 발광 띠 + 발광점 (합친 기하 1개) */
 const parts=[];for(const s of[-1,1]){const pts=[];for(let k=0;k<=8;k++){const t=k/8;pts.push(new THREE.Vector3(s*(6.1-Math.pow(t-.35,2)*3.4),.6-t*1.4+Math.sin(t*7)*.25,3.4-t*9.6));}
  const tb=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),40,.1,5,false);parts.push([tb,0x40e8ff,0x80ffe0,-2,2]);
  for(let k=0;k<12;k++){const t=k/11,pp=new THREE.CatmullRomCurve3(pts).getPoint(t);const sp=new THREE.SphereGeometry(.16,6,4);sp.translate(pp.x+s*.05,pp.y-.7,pp.z);parts.push([sp,0x60c8ff]);}}
 /* 미끼에서 늘어진 실 · 입가 발광 실 */
 for(let k=0;k<6;k++){const x=(k-2.5)*1.3;const c=new THREE.CylinderGeometry(.03,.06,1.8+Math.random()*1.2,4);c.translate(x,-1.7,6.1);parts.push([c,0x80ffe0,0x204040,-3.4,-1]);}
 if(typeof kpMerge==='function'){const gm=kpMerge(parts);i.add(new THREE.Mesh(gm,glowV));}
 /* 입 안: 어두운 목구멍 · 혀 · 안쪽 이빨 */
 const throat=mesh(GEO.sph,dark,0,-.5,3.4,0,0,0,[3.4,1.9,1.6]);i.add(throat);
 const throatG=glow(0xff3a20,7,0,true);throatG.position.set(0,-.9,5.6);i.add(throatG);u.throatG=throatG;
 const tongue=mesh(GEO.sph,new THREE.MeshStandardMaterial({color:0x6a1a2a,emissive:0x3a0610,roughness:.5}),0,-.8,2.4,0,0,0,[1.6,.45,2.4]);u.jawL.add(tongue);tongue.position.set(0,.9,2.2);
 for(let k=0;k<7;k++){const a=-1+k*.33;u.jawL.add(mesh(GEO.cone,tooth,Math.sin(a)*3.6,1.1,1.6+Math.cos(a)*2.4,0,0,0,[.22,1.1+Math.random()*.6,.22]));u.jawU.add(mesh(GEO.cone,tooth,Math.sin(a)*3.4,-.4,-1.2+Math.cos(a)*.9,PI,0,0,[.2,1+Math.random()*.5,.2]));}
 /* 눈: 동공 + 빛무리 */
 for(const s of[-1,1]){const pu=mesh(GEO.sph,dark,s*3.62,2.25,4.86,0,0,0,[.2,.36,.12]);i.add(pu);const h=glow(0x90ffe0,2.4,.55,true);h.position.set(s*3.4,2.2,4.6);i.add(h);}
 /* 가슴지느러미 뼈대 */
 for(const s of[-1,1])for(let k=0;k<5;k++){const a=-.5+k*.32;const r=new THREE.Mesh(new THREE.CylinderGeometry(.06,.12,5.4,4),skin);r.position.set(s*(4.4+Math.cos(a)*2.6),-1.4+Math.sin(a)*1.8,-1.2);r.rotation.z=s*(PI/2-a)*.9;i.add(r);}
 /* 미끼: 바깥 막 + 실 */
 const shell=mesh(GEO.sph,new THREE.MeshBasicMaterial({color:0x90fff0,transparent:true,opacity:.18,blending:THREE.AdditiveBlending,depthWrite:false}),0,0,0,0,0,0,1.6);u.bulb.add(shell);u.shell=shell;
 for(let k=0;k<5;k++){const a=k/5*TAU;const f=mesh(GEO.cone,glowM(0xc0fff0,2.6),Math.cos(a)*.5,-1.3,Math.sin(a)*.5,PI,0,0,[.05,1.6+k*.2,.05]);u.bulb.add(f);}
 const cl=new Map();g.traverse(o=>{if(!(o.isMesh||o.isSprite)||!o.material||Array.isArray(o.material))return;let c=cl.get(o.material);if(!c){c=o.material.clone();c.fog=false;if(c.isMeshStandardMaterial&&c.color){const h=c.color.getHex();if(h===0x1c4a58){c.color.setHex(0x0a1c24);c.emissive.setHex(0x031218);}else if(h===0x2a4a50){c.color.setHex(0x14242a);c.emissive.setHex(0x040c10);}}cl.set(o.material,c);}o.material=c;});
 u.throatG.material.color.setHex(0xff5020);
 u.an6=true;u.jawU0=u.jawU.position.y;}
/* ---------- ① 유혹의 빛: 입 벌리기 ---------- */
{const _lp=PAT.lurePull;PAT.lurePull=function(b,d,ph){const r=_lp.apply(this,arguments);const u=b.g.userData;u.lureOpen=b.ct<4.1?Math.min(1,b.ct/.7):0;if(r)u.lureOpen=0;return r;};}
{const _ub=updateBoss;updateBoss=function(d){const b=boss,k=b&&b.def&&b.def.key;_ub.apply(this,arguments);if(!b||boss!==b||k!=='angler'||!b.g)return;const u=b.g.userData;if(!u.an6)return;
  const lo=u.lureOpen||0;u.lo=(u.lo||0)+(lo-(u.lo||0))*Math.min(1,d*(lo>u.lo?3.2:9));
  if(u.lo>.01){u.jawL.rotation.x=Math.max(u.jawL.rotation.x,.88*u.lo);u.jawU.position.y=u.jawU0+1.3*u.lo;u.jawU.rotation.x=-.22*u.lo;}else{u.jawU.position.y+=(u.jawU0-u.jawU.position.y)*Math.min(1,d*8);u.jawU.rotation.x*=Math.pow(.02,d);}
  if(u.wasOpen&&lo===0&&u.lo<.6&&!u.snapped){u.snapped=true;shake(.6);try{SFX.boom&&SFX.boom(.7);SFX.roar&&SFX.roar();}catch(e){}}if(lo>.5){u.wasOpen=true;u.snapped=false;}else if(u.lo<.05)u.wasOpen=false;
  u.throatG.material.opacity=.15+.75*u.lo*(.75+.25*Math.sin(clock*12));u.throatG.scale.setScalar(6+5*u.lo);if(u.shell){u.shell.material.opacity=.12+.2*(u.lureHot||0)+.05*Math.sin(clock*6);u.shell.scale.setScalar(1.6+.25*Math.sin(clock*4));}
  /* 입 속으로 빨려 들어가는 입자 */
  if(u.lo>.4&&Math.random()<.8){const w=u.throatG.getWorldPosition(V3());const a=rnd(0,TAU),r=rnd(6,12);sparks.spawn(w.x+Math.cos(a)*r,w.y+Math.sin(a)*r*.7,w.z+rnd(2,8),-Math.cos(a)*r*1.4,-Math.sin(a)*r,-6,.9,1,.95,.3,.6,1);}};}
window.__armada&&(window.__armada.an6=AN6);
