/* 오버드라이브 아마다 v18.9 — 크리스탈 기체 외관 재설계
   위로 솟던 날개판·머리 위 후광(곤충처럼 보임) 제거 →
   · 세라프: 날개 끝에서 뒤로 뻗는 수평 '성광 칼날' · 엔진 뒤 황금 에너지 고리 · 기체 아래 성광 라인 · 수평 궤도 결정
   · 녹스: 전진익 형태의 수평 '공허 칼날' · 엔진 뒤 역회전 이중 고리 · 척추의 보랏빛 결정 · 공허 입자 */
'use strict';
function bladeGeo(len,root,sweep){const s=new THREE.Shape();s.moveTo(0,root*.5);s.lineTo(len*.55,root*.12-sweep*.45);s.lineTo(len,-sweep);s.lineTo(len*.42,-root*.5-sweep*.25);s.lineTo(0,-root*.5);s.closePath();
 const g=new THREE.ShapeGeometry(s);g.rotateX(-PI/2);const p=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<p.count;i++)uv.setXY(i,Math.min(1,p.getX(i)/len),.5);uv.needsUpdate=true;return g;}
function bladeTex(c0,c1){return canvasTex(256,8,(g,w,h)=>{const gr=g.createLinearGradient(0,0,w,0);gr.addColorStop(0,c0);gr.addColorStop(.6,c1);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,w,h);});}
const BM=(c0,c1)=>new THREE.MeshBasicMaterial({map:bladeTex(c0,c1),blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,side:THREE.DoubleSide,fog:false});
const BLM={sO:BM('#ffd890','#80e8ff'),sI:BM('#ffffff','#ffe6b0'),nO:BM('#b45cff','#40e0ff'),nI:BM('#e8d0ff','#9a70ff')};
function ringNodes(R,n,col,sz){const g=new THREE.Group();for(let k=0;k<n;k++){const a=k/n*TAU,m=new THREE.Mesh(new THREE.OctahedronGeometry(sz),basicAdd(col,1));m.position.set(Math.cos(a)*R,Math.sin(a)*R,0);m.scale.set(1,1,1.8);g.add(m);}return g;}
premDecor=function(g,f,t,w){const s=1/g.scale.x;const box=meshBox(g);const W=(box.max.x-box.min.x)*s/2,Lz=(box.max.z-box.min.z)*s,zc=(box.max.z+box.min.z)/2*s,top=box.max.y*s,bot=box.min.y*s,tail=box.max.z*s;
 const px={f,t,w,blades:[],orbs:[],rings:[],ph:Math.random()*9,W,zc,top,tail};g.userData.prem=px;const big=!w&&t>=3;
 if(f==='seraph'){
  for(const sd of[-1,1]){const grp=new THREE.Group();grp.position.set(sd*W*.86,bot*.2,zc+Lz*.12);grp.scale.x=sd;
   const outer=new THREE.Mesh(bladeGeo(W*(w?.8:1.05),Lz*.2,Lz*.34),BLM.sO);const inner=new THREE.Mesh(bladeGeo(W*(w?.65:.9),Lz*.06,Lz*.3),BLM.sI);inner.position.y=.02;grp.add(outer,inner);
   g.add(grp);px.blades.push(grp);}
  const ring=new THREE.Group();ring.add(new THREE.Mesh(new THREE.TorusGeometry(1,.05,6,64),basicAdd(0xffc870,.5)));ring.add(new THREE.Mesh(new THREE.TorusGeometry(.8,.015,4,64),basicAdd(0xfff0d0,.3)));ring.add(ringNodes(1,6,0xffe0a0,.07));
  ring.scale.setScalar(W*(w?.26:.32));ring.position.set(0,(top+bot)*.45,tail+Lz*.06);g.add(ring);px.rings.push({o:ring,sp:.7});
  const keel=new THREE.Mesh(new THREE.PlaneGeometry(W*.12,Lz*.9),basicAdd(0xffe6b0,.55));keel.rotation.x=-PI/2;keel.position.set(0,bot-.02,zc);g.add(keel);
  if(big){for(let k=0;k<3;k++){const o=new THREE.Mesh(new THREE.OctahedronGeometry(.13),iriMat(0xffffff,{em:0xbff6ff,ei:2.4,ii:1.6}));o.scale.set(.7,1.6,.7);g.add(o);px.orbs.push(o);}}
  if(!w){const au=glow(0xffe8b0,W*2,.16,true);au.position.set(0,0,zc);g.add(au);px.aura=au;}
 }else{
  for(const sd of[-1,1]){const grp=new THREE.Group();grp.position.set(sd*W*.8,bot*.15,zc-Lz*.08);grp.scale.x=sd;grp.rotation.y=sd*-.35;
   const outer=new THREE.Mesh(bladeGeo(W*(w?.75:1),Lz*.16,-Lz*.22),BLM.nO);const inner=new THREE.Mesh(bladeGeo(W*(w?.6:.85),Lz*.05,-Lz*.2),BLM.nI);inner.position.y=.02;grp.add(outer,inner);
   g.add(grp);px.blades.push(grp);}
  const r1=new THREE.Mesh(new THREE.TorusGeometry(1,.05,5,56),basicAdd(0xb45cff,.9)),r2=new THREE.Mesh(new THREE.TorusGeometry(1.25,.025,4,56,PI*1.4),basicAdd(0x60e8ff,.8));
  const rg=new THREE.Group();rg.add(r1,r2);rg.scale.setScalar(W*(w?.3:.36));rg.position.set(0,(top+bot)*.45,tail+Lz*.05);g.add(rg);px.rings.push({o:r1,sp:1.6},{o:r2,sp:-2.4});
  const gem=new THREE.Mesh(new THREE.OctahedronGeometry(1),glowM(0xc070ff,3.4));gem.scale.set(.32,.22,.9).multiplyScalar(W*(w?.22:.26));gem.position.set(0,top*.92,zc+Lz*.05);g.add(gem);px.gem=gem;
  if(big){for(let k=0;k<3;k++){const o=glow(0xc070ff,.55,1,true);g.add(o);px.orbs.push(o);}}
  if(!w){const au=glow(0x7a30ff,W*2.1,.14,true);au.position.set(0,0,zc);g.add(au);px.aura=au;}}
 PREMV.push(g);if(PREMV.length>60){for(let i=PREMV.length-1;i>=0;i--)if(!PREMV[i].parent)PREMV.splice(i,1);}};
animPrem=function(d){IRI.t.value+=d;for(let i=PREMV.length-1;i>=0;i--){const g=PREMV[i];if(!g.parent){if(PREMV.length>30)PREMV.splice(i,1);continue;}const x=g.userData.prem;if(!x||!x.rings)continue;x.ph+=d;const t=x.ph;
 for(const r of x.rings)r.o.rotation.z+=d*r.sp;
 x.blades.forEach((b,k)=>{const s=1+Math.sin(t*3.2+k*1.7)*.05;b.scale.z=s;});
 if(x.f==='seraph')x.orbs.forEach((o,k)=>{const a=t*1.3+k*TAU/3;o.position.set(Math.cos(a)*x.W*1.25,x.top*.25+Math.sin(t*2+k)*.08,x.zc+Math.sin(a)*x.W*.95);o.rotation.y+=d*3;});
 else{x.orbs.forEach((o,k)=>{const a=-t*1.9+k*TAU/3;o.position.set(Math.cos(a)*x.W*1.05,x.top*.2,x.zc+Math.sin(a)*x.W*.85);o.scale.setScalar(.5+.2*Math.sin(t*6+k));});if(x.gem)x.gem.rotation.z=Math.sin(t*2)*.2;}
 if(x.aura)x.aura.material.opacity=(x.f==='seraph'?.13:.11)+.05*Math.sin(t*2.5);}};
/* 이미 만들어진 썸네일 캐시 폐기 (새 외관으로 다시 렌더) */
for(const k of['seraph','nox'])for(const p of['fr:','frHD:','fr:'+k+':L'])delete THUMB.cache[p.length>6?p:p+k];
window.__armada.prem46={bladeGeo};
