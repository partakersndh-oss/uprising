/* v20.5 — 중간보스 디테일 강화 (모든 중간보스 공통 + 기본 3종 전용)
   · 항법등(좌 적색·우 녹색 점멸) · 상부 백색 섬광등 · 선체 상면 발광 패널 라인 · 안테나 마스트 · 측면 소형 포대
   · 후방 엔진 화염(맥동) · 하부 스캔 링 · 전용: 바실리스크 함교 레이더/측면 장갑, 레이스 날개 끝 베이퍼·조종석, 할로 회전 링 장식 */
'use strict';
const MD69={dark:hullMat(0x262a33,TX_CAP,{m:.8,r:.45}),metal:hullMat(0x6a7280,TX_CAP,{m:.9,r:.3}),red:glowM(0xff2a3a,3),grn:glowM(0x30ff7a,3),wht:glowM(0xffffff,4)};
function md69Col(g){let c=null;g.traverse(o=>{const m=o.material;if(!c&&m&&m.emissive&&m.emissiveIntensity>=2&&!m.transparent)c=m.emissive.getHex();});return c||0xff4a7a;}
function md69Detail(b){const g=b.g;if(!g||g.userData.d69)return;g.userData.d69=1;const pos=g.position.clone(),rot=g.rotation.clone();g.position.set(0,0,0);g.rotation.set(0,0,0);g.updateMatrixWorld(true);
 const bx=new THREE.Box3().setFromObject(g);g.position.copy(pos);g.rotation.copy(rot);const s=g.scale.x||1,mn=bx.min.clone().divideScalar(s),mx=bx.max.clone().divideScalar(s),sz=mx.clone().sub(mn),c=mn.clone().add(mx).multiplyScalar(.5);
 const col=md69Col(g),acc=glowM(col,2.6),D=[],B6=(w,h,d,m,x,y,z)=>{const o=B(w,h,d,m,x,y,z);g.add(o);return o;};const L=Math.max(sz.x,sz.z),wide=sz.x>=sz.z;
 /* 항법등 · 섬광등 */
 const nl=glow(0xff3040,2.2,1,true);nl.position.set(mn.x-.2,c.y,c.z);g.add(nl);const nr=glow(0x30ff80,2.2,1,true);nr.position.set(mx.x+.2,c.y,c.z);g.add(nr);
 const sb=glow(0xffffff,2.6,1,true);sb.position.set(c.x,mx.y+.5,c.z);g.add(sb);D.push({o:nl,k:'nav',ph:0},{o:nr,k:'nav',ph:PI},{o:sb,k:'strobe'});
 B6(.18,.18,.18,MD69.red,mn.x-.05,c.y,c.z);B6(.18,.18,.18,MD69.grn,mx.x+.05,c.y,c.z);
 /* 선체 표면 조명: 위·앞에서 광선을 쏴서 실제 표면에 붙임 */
 g.position.set(0,0,0);g.rotation.set(0,0,0);g.updateMatrixWorld(true);const rc=new THREE.Raycaster(),meshes=[];g.traverse(o=>{if(o.isMesh&&o.material&&!o.material.transparent)meshes.push(o);});
 const hitAt=(x,y,z,dx,dy,dz)=>{rc.set(V3(x*s,y*s,z*s),V3(dx,dy,dz));const h=rc.intersectObjects(meshes,false)[0];return h?h.point.divideScalar(s):null;};
 let topY=mx.y;const NX=wide?9:5,NZ=wide?5:9;for(let i=0;i<NX;i++)for(let j=0;j<NZ;j++){if((i+j)%2)continue;const x=mn.x+sz.x*(.08+.84*i/(NX-1)),z=mn.z+sz.z*(.08+.84*j/(NZ-1));const h=hitAt(x,mx.y+3,z,0,-1,0);if(h){const o=B(.32,.05,.32,(i+j)%4?acc:MD69.wht,h.x,h.y+.03,h.z);g.add(o);if(j===Math.floor(NZ/2))topY=Math.max(topY,h.y);}}
 for(let i=0;i<11;i++){const x=mn.x+sz.x*(.06+.88*i/10);for(const yk of[.3,.62]){const y=mn.y+sz.y*yk;const h=hitAt(x,y,mx.z+4,0,0,-1);if(h)g.add(B(.42,.07,.05,yk<.5?acc:MD69.wht,h.x,h.y,h.z+.03));}}
 g.position.copy(pos);g.rotation.copy(rot);
 /* 안테나 */
 for(let k=0;k<3;k++){const ax=c.x+(wide?(k-1)*sz.x*.18:(k-1)*.35),az=c.z+(wide?-.1*sz.z:(k-1)*sz.z*.12),h=.8+k*.35;g.add(Cy(.03,.05,h,MD69.metal,ax,mx.y+h/2,az));const tl=glow(k===1?0xffffff:col,.8,1,true);tl.position.set(ax,mx.y+h,az);g.add(tl);D.push({o:tl,k:'tip',ph:k*1.7});}
 /* 측면 소형 포대 */
 for(const sd of[-1,1])for(let k=0;k<2;k++){const t=new THREE.Group();const tz=c.z+(k-.5)*sz.z*.45,tx=sd>0?mx.x-.1:mn.x+.1;t.position.set(tx,c.y+sz.y*.15,tz);t.add(B(.5,.35,.5,MD69.dark));t.add(Cz(.05,.05,.9,MD69.metal,sd*.12,.05,.45,6));t.add(Cz(.05,.05,.9,MD69.metal,-sd*.05,.05,.45,6));g.add(t);D.push({o:t,k:'tur',ph:k+sd});}
 /* 후방 엔진 화염 */
 const ez=mn.z-.1;const n=L>8?3:2;for(let k=0;k<n;k++){const ex=c.x+(k-(n-1)/2)*Math.min(2.2,sz.x*.28);const pl=new THREE.Mesh(new THREE.ConeGeometry(.45,2.6,10,1,true),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));
  pl.rotation.x=-PI/2;pl.position.set(ex,c.y,ez-1.2);g.add(pl);const core=glow(0xffffff,1.4,.9,true);core.position.set(ex,c.y,ez-.2);g.add(core);g.add(Cz(.55,.6,.7,MD69.dark,ex,c.y,ez+.2,12));D.push({o:pl,k:'plume',ph:k*2});}
 /* 하부 스캔 링 */
 const rg=new THREE.Mesh(new THREE.TorusGeometry(Math.max(sz.x,sz.z)*.42,.05,6,48),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.35,blending:THREE.AdditiveBlending,depthWrite:false}));rg.rotation.x=PI/2;rg.position.set(c.x,mn.y-.4,c.z);g.add(rg);D.push({o:rg,k:'ring'});
 /* 전용 디테일 */
 if(b.key==='cruiser'){const rd=new THREE.Group();rd.position.set(-1,3.8,-.4);rd.add(Cy(.06,.08,.6,MD69.metal,0,-.3,0));rd.add(B(1.6,.08,.5,MD69.metal,0,0,0));rd.add(B(.12,.12,.12,MD69.red,.8,0,0));g.add(rd);D.push({o:rd,k:'radar'});
  for(const sd of[-1,1])for(let k=0;k<5;k++)B6(2.6,.9,.12,MD69.dark,-5.2+k*2.6,-.4,sd*1.85);}
 if(b.key==='ace'){const inner=g.userData.inner||g;for(const sd of[-1,1]){const v=glow(0xb04aff,1.2,.8,true);v.position.set(sd*3.7,0,-1.6);inner.add(v);D.push({o:v,k:'tip',ph:sd});inner.add(B(.06,.5,1.2,MD69.metal,sd*1.1,.5,1.2));}
  inner.add(mesh(GEO.sph,glowM(0xd0a0ff,3.4),0,.62,-.8,0,0,0,[.22,.14,.5]));}
 if(b.key==='beamer'){for(let k=0;k<12;k++){const a=k/12*TAU;const o=B(.3,.3,.6,MD69.dark,Math.cos(a)*3.1,Math.sin(a)*3.1,.9);g.add(o);if(k%3===0){const l=glow(col,1,.9,true);l.position.set(Math.cos(a)*3.1,Math.sin(a)*3.1,1.3);g.add(l);D.push({o:l,k:'tip',ph:k});}}}
 b.d69=D;}
function md69Tick(d){const b=mid;if(!b||!b.d69)return;for(const x of b.d69){const o=x.o;switch(x.k){
 case'nav':o.material.opacity=Math.sin(clock*3+x.ph)>0?1:.15;break;case'strobe':o.material.opacity=(clock*1.3%1)<.08?1:0;break;case'tip':o.material.opacity=.4+.6*Math.max(0,Math.sin(clock*4+x.ph));break;
 case'tur':o.rotation.y=Math.sin(clock*.8+x.ph)*.6;break;case'plume':o.material.opacity=.4+.25*Math.random();o.scale.set(1,.85+Math.random()*.35,1);break;case'ring':o.scale.setScalar(1+.06*Math.sin(clock*2));o.material.opacity=.2+.18*Math.sin(clock*3);break;case'radar':o.rotation.y+=d*2.2;break;}}}
{const _sm=spawnMid;spawnMid=function(k){_sm.apply(this,arguments);try{if(mid)md69Detail(mid);}catch(e){console.warn('md69',e);}};}
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);if(play)md69Tick(d);};}
