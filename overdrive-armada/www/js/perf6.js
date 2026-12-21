/* 오버드라이브 아마다 — v6.1 최적화 패스
   1) 원경 함선·궤도 고리 완전 평탄화 병합(계층 무시, 재질별 1회 그리기)
   2) 반복 메시 자동 인스턴싱(아군 탄환·배경 암석·파편): 같은 지오메트리+재질을 한 번에 그림
   3) 적 탄환 스프라이트 → 종류별 Points 4개로 일괄 그리기 */
'use strict';
const _m4=new THREE.Matrix4(),_m4b=new THREE.Matrix4();
function flatBake(root,o={}){root.updateMatrixWorld(true);_m4.copy(root.matrixWorld).invert();const groups=new Map(),sprites=[];
 const vis=x=>{while(x&&x!==root){if(!x.visible)return false;x=x.parent;}return true;};
 root.traverse(c=>{if(c===root||!vis(c))return;if(c.isMesh&&!Array.isArray(c.material)){const k=c.material.uuid;if(!groups.has(k))groups.set(k,{m:c.material,list:[]});groups.get(k).list.push({g:c.geometry,mx:_m4b.multiplyMatrices(_m4,c.matrixWorld).clone()});}
  else if(c.isSprite&&c.material.opacity>.01&&!o.dropSprites)sprites.push({s:c,mx:_m4b.multiplyMatrices(_m4,c.matrixWorld).clone()});});
 for(const c of root.children.slice())root.remove(c);
 for(const{m,list}of groups.values()){const gs=list.map(({g,mx})=>{let x=g.index?g.toNonIndexed():g.clone();x.applyMatrix4(mx);for(const k of Object.keys(x.attributes))if(k!=='position'&&k!=='normal'&&k!=='uv')x.deleteAttribute(k);if(!x.attributes.uv)x.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(x.attributes.position.count*2),2));return x;});
  const geo=THREE.BufferGeometryUtils.mergeBufferGeometries(gs,false);gs.forEach(g=>g.dispose());if(geo)root.add(new THREE.Mesh(geo,m));}
 for(const{s,mx}of sprites){const p=V3(),q=new THREE.Quaternion(),sc=V3();mx.decompose(p,q,sc);s.position.copy(p);s.scale.set(sc.x,sc.y,1);s.rotation.set(0,0,0);root.add(s);}
 return root;}
function spritesToPoints(root,size){const sp=[];root.traverse(c=>{if(c.isSprite)sp.push(c);});if(!sp.length)return;root.updateMatrixWorld(true);_m4.copy(root.matrixWorld).invert();
 const pos=new Float32Array(sp.length*3),col=new Float32Array(sp.length*3);sp.forEach((s,i)=>{_v.setFromMatrixPosition(s.matrixWorld).applyMatrix4(_m4);pos.set([_v.x,_v.y,_v.z],i*3);const c=s.material.color;col.set([c.r,c.g,c.b],i*3);s.parent.remove(s);});
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('color',new THREE.BufferAttribute(col,3));
 const pts=new THREE.Points(g,new THREE.PointsMaterial({size,map:glowTex,vertexColors:true,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,fog:false}));pts.frustumCulled=false;root.add(pts);}
if(!window.__nobake){fleetShips.forEach(s=>flatBake(s));warCaps.forEach(s=>flatBake(s));wrecks.children.forEach(s=>flatBake(s));spritesToPoints(megaRing,26*1.6);flatBake(megaRing);}

/* ---- 자동 인스턴싱 ---- */
const INST=new Map();const instCand=()=>{const a=[];for(const b of pbs)if(b.on)a.push(b.m);for(const m of scenery)a.push(m);for(const d of debris)if(d.m.visible)a.push(d.m);return a;};
const _instHidden=[];const _ig=new Map();
function instBegin(){_ig.clear();for(const m of instCand()){if(!m.visible||m.parent!==scene)continue;const k=m.geometry.uuid+m.material.uuid;let g=_ig.get(k);if(!g){g=[];_ig.set(k,g);}g.push(m);}
 for(const v of INST.values())v.im.visible=false;
 for(const[k,list]of _ig){if(list.length<3)continue;let v=INST.get(k);if(!v||v.cap<list.length){if(v){scene.remove(v.im);v.im.dispose&&v.im.dispose();}const cap=Math.max(64,list.length*2);const im=new THREE.InstancedMesh(list[0].geometry,list[0].material,cap);im.frustumCulled=false;im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);scene.add(im);v={im,cap};INST.set(k,v);}
  const im=v.im;for(let i=0;i<list.length;i++){const m=list[i];m.updateMatrix();im.setMatrixAt(i,m.matrix);m.visible=false;_instHidden.push(m);}im.count=list.length;im.instanceMatrix.needsUpdate=true;im.visible=true;}}
function instEnd(){for(const m of _instHidden)m.visible=true;_instHidden.length=0;}

/* ---- 적 탄환 Points 일괄 ---- */
const EBP={};for(const k in ebTex){const n=ebs.length,g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n*3),3));g.setDrawRange(0,0);
 const p=new THREE.Points(g,new THREE.PointsMaterial({map:ebTex[k],size:2,sizeAttenuation:true,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,fog:false}));p.frustumCulled=false;p.visible=false;scene.add(p);EBP[k]={p,pos:g.attributes.position,n:0};}
const EB_SC={e:1.55,b:1.9,v:1.55,f:2.6};const _ebHidden=[];
function ebBegin(){const tf=Math.tan(cam.fov*PI/360);for(const k in EBP)EBP[k].n=0;
 for(const b of ebs){if(!b.on||!b.s.visible)continue;const k=b.s.material===ebMat[b.kind]?b.kind:null;const E=k&&EBP[k];if(!E)continue;const p=b.s.position;E.pos.setXYZ(E.n++,p.x,p.y,p.z);b.s.visible=false;_ebHidden.push(b.s);}
 for(const k in EBP){const E=EBP[k];E.p.visible=E.n>0;E.p.geometry.setDrawRange(0,E.n);if(E.n)E.pos.needsUpdate=true;E.p.material.size=EB_SC[k]/tf*.92;}}
function ebEnd(){for(const s of _ebHidden)s.visible=true;_ebHidden.length=0;}

const _renderFrameP=renderFrame;renderFrame=function(){let ok=true;try{instBegin();ebBegin();}catch(e){ok=false;console.warn('batch fail',e);}try{_renderFrameP();}finally{if(ok){instEnd();ebEnd();}}};
window.__armada.perfInfo=()=>({inst:[...INST.values()].filter(v=>v.im.visible).map(v=>v.im.count),eb:Object.fromEntries(Object.entries(EBP).map(([k,v])=>[k,v.n]))});
