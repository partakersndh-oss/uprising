/* v25.9 — 최적화: 적 전투기 모델 합치기
   측정: 적이 많은 구간은 그리기 호출의 절반 이상이 적 기체(1대당 부품 15~25개를 따로 그림)였다.
   → 흔한 적(전투기·요격기·다트·드론 등)은 같은 재질의 움직이지 않는 부품을 한 덩어리로 합쳐 그림.
   · 같은 모양은 한 번만 합치고 계속 재사용(출현할 때마다 다시 만들지 않음)
   · 회전 부품·포구 등 움직이는 부품, 빛나는(가산) 부품, 반투명 부품은 그대로 둠
   · 모양이 매번 달라지는 종류는 자동으로 제외(메모리 증가 방지) */
'use strict';
const EB={cache:new Map(),miss:{},off:{},hit:0,made:0,types:['fighter','interceptor','dart','drone','gunship','bomber','sniper','frigate','rammer','missileer','bulwark','hbomber']};
function ebBake(type,root){if(EB.off[type]||!root||root.userData.eb)return;root.userData.eb=1;const keep=new Set(),U=root.userData;
 for(const v of Object.values(U)){const a=Array.isArray(v)?v:[v];for(const x of a){if(x&&x.isObject3D)x.traverse(c=>keep.add(c));else if(x&&typeof x==='object'&&!x.isVector3)for(const y of Object.values(x))if(y&&y.isObject3D)y.traverse(c=>keep.add(c));}}
 root.updateMatrixWorld(true);const groups=new Map();
 root.traverse(c=>{if(c===root||!c.isMesh||keep.has(c)||Array.isArray(c.material)||c.isInstancedMesh||c.isSkinnedMesh||c.children.length)return;const m=c.material;if(!m||m.blending===THREE.AdditiveBlending||m.transparent||!c.visible||c.userData&&Object.keys(c.userData).length)return;
  let p=c.parent;while(p&&p!==root){if(!p.visible||keep.has(p)||(p.userData&&Object.keys(p.userData).length))return;p=p.parent;}
  let G=groups.get(m.uuid);if(!G)groups.set(m.uuid,G={m,list:[]});G.list.push(c);});
 for(const G of groups.values()){const list=G.list;if(list.length<2)continue;let key=type+'|'+G.m.uuid;for(const c of list){const e=c.matrixWorld.elements;key+='|'+c.geometry.uuid.slice(0,8);for(let i=0;i<15;i++)if(i!==3&&i!==7&&i!==11)key+=','+Math.round(e[i]*500);}
  const fresh=list.some(c=>c.geometry.__fresh&&!c.geometry.__shared);let merged=fresh?undefined:EB.cache.get(key);
  if(merged===undefined){if(!fresh&&(EB.miss[type]=(EB.miss[type]||0)+1)>400){EB.off[type]=1;return;}const gs=[];
   for(const c of list){let g=c.geometry.index?c.geometry.toNonIndexed():c.geometry.clone();for(const a of Object.keys(g.attributes))if(a!=='position'&&a!=='normal'&&a!=='uv')g.deleteAttribute(a);g.morphAttributes={};if(!g.attributes.normal)g.computeVertexNormals();if(!g.attributes.uv)g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(g.attributes.position.count*2),2));
    g.applyMatrix4(c.matrixWorld);if(c.matrixWorld.determinant()<0){/* 좌우 대칭 부품: 면 방향 바로잡기 */for(const a of Object.values(g.attributes)){const A=a.array,n=a.itemSize;for(let i=0;i+3*n<=A.length;i+=3*n)for(let k=0;k<n;k++){const t=A[i+n+k];A[i+n+k]=A[i+2*n+k];A[i+2*n+k]=t;}}}gs.push(g);}
   try{merged=THREE.BufferGeometryUtils.mergeBufferGeometries(gs,false);}catch(e){merged=null;}for(const g of gs)g.dispose();if(!fresh){EB.cache.set(key,merged||null);if(merged)merged.__shared=1;}if(merged)EB.made++;}else EB.hit++;
  if(!merged)continue;for(const c of list)c.parent.remove(c);const mm=new THREE.Mesh(merged,G.m);mm.castShadow=false;root.add(mm);}}
if(typeof ENEMY!=='undefined'&&THREE.BufferGeometryUtils&&THREE.BufferGeometryUtils.mergeBufferGeometries){for(const t of EB.types){const D=ENEMY[t];if(!D||!D.build)continue;const _b=D.build;D.build=function(){const g=_b.apply(this,arguments);try{ebBake(t,g);}catch(e){EB.off[t]=1;}return g;};}}
window.__armada&&(window.__armada.eb=EB);
/* 네온 도시: 보이지 않는 옥상판(카메라보다 높은 건물)과 먼 건물의 안테나는 그리지 않음 */
if(typeof NE!=='undefined'&&NE.towers){let nt=0;const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);if(!NE.on)return;nt-=d;if(nt>0)return;nt=.2;const cy=(typeof cam!=='undefined'?cam.position.y:4)+2;
  for(const T of NE.towers){const z=T.g.position.z;T.roof.visible=(-30+T.h)<cy+14&&z>-260;T.ant.visible=z>-190;}};}
