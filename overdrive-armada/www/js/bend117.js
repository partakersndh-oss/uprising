/* v26.2 — 급선회·급상승·급강하 때 주변 세계가 함께 돌아가는 연출
   지금까지: 기동할 때 별·하늘·속도선만 움직이고, 스테이지 구조물(빙탑·건물·포자탑·해초…)·운석·적은 그대로였음
   [급선회]  주변 전체가 선회 반대쪽으로 쓸려 나갔다가(가속) → 가장 빠른 순간에 화면이 번지며 전환 → 새 진행 방향의 풍경이 선회 쪽에서 쓸려 들어와 정면에 멈춤
            (영화의 '휩 팬' 전환. 흐르는 방향이 처음부터 끝까지 같아서 "그쪽으로 꺾었다"로 읽힘)
   [급상승]  기수를 들면 지평선·구조물이 화면 아래로 떨어지고 지면이 멀어짐 → 상승 유지 → 수평으로 돌아오며 풍경이 아래에서 다시 올라옴
   [급강하]  반대로 풍경이 위로 치솟고 지면이 가까워짐 → 당겨 올리며 수평 복귀
   · 당겨 올릴 때 화면 가장자리가 어두워지는 G-포스 표현(밀어 내릴 때는 옅은 붉은 기), 강하 중 미세한 떨림, 복귀 순간 충격
   · 플레이어 바로 앞(거리 14 안)은 움직이지 않음 → 피해야 할 탄·장애물의 실제 위치는 그대로
   · 화면에 그리는 순간에만 위치를 옮겼다가 되돌림 → 판정·이동 계산은 바뀌지 않음 */
'use strict';
const WBD={sx:0,sy:0,oy:0,act:false,roots:[],fx:null,mv:[],mt:[],S:.8,SP:.5,DZ:14,M:new THREE.Matrix4(),g:0,gv:0,last:0,shT:0};
(function(){const st=document.createElement('style');st.textContent='#wbG{position:fixed;inset:0;z-index:3;pointer-events:none;opacity:0;background:radial-gradient(ellipse at 50% 50%,rgba(0,0,0,0) 38%,rgba(0,0,0,.55) 78%,rgba(0,0,0,.9) 100%)}#wbG.neg{background:radial-gradient(ellipse at 50% 50%,rgba(60,0,0,0) 40%,rgba(120,10,10,.4) 82%,rgba(120,0,0,.7) 100%)}';document.head.appendChild(st);const d=document.createElement('div');d.id='wbG';document.body.appendChild(d);WBD.el=d;})();
/* 기동 진행도 → 세계 기울기 */
function wbTarget(){const T=typeof TURN!=='undefined'?TURN:null;let sx=0,sy=0,oy=0;
 if(T&&T.t>=T.warn&&state==='play'&&run){const k=T.k||0,dir=T.dir;
  if(T.kind==='left'||T.kind==='right'){if(k<.5){const u=k/.5;sx=-dir*WBD.S*u*u;}else{const u=(k-.5)/.5;sx=dir*WBD.S*(1-u)*(1-u);}
   if(Math.abs(k-.5)<.09&&typeof FX!=='undefined'&&FX.uBlur)FX.uBlur.value=Math.max(FX.uBlur.value,1-Math.abs(k-.5)/.09*.4);}
  else if(T.kind==='climb'||T.kind==='dive'){const p=typeof vPlat==='function'?vPlat(k):Math.sin(k*PI);sy=-dir*WBD.SP*p;oy=-dir*(dir>0?10:5)*p;}}
 if(WBD.off)sx=sy=oy=0;WBD.sx=sx;WBD.sy=sy;WBD.oy=oy;}
/* 스테이지 배경 묶음 찾기(기동이 시작될 때 한 번) */
function wbScan(){WBD.roots.length=0;const b=new THREE.Box3(),s=new THREE.Vector3();const skip=new Set([SKY,bgG,P.grp]);if(typeof boss!=='undefined'&&boss&&boss.g)skip.add(boss.g);if(typeof mid!=='undefined'&&mid&&mid.g)skip.add(mid.g);
 for(const o of scene.children){if(!o.visible||skip.has(o)||!(o.isGroup||o.type==='Object3D')||o.children.length<3)continue;try{b.setFromObject(o);if(b.isEmpty())continue;b.getSize(s);if(s.z>120||s.x>160)WBD.roots.push(o);}catch(e){}}
 if(!WBD.fx){WBD.fx=scene.children.filter(o=>o.isPoints&&o.material&&o.material.uniforms&&o.material.uniforms.uScale);if(typeof SM!=='undefined'&&SM.im)WBD.fx.push(SM.im);}}
function wbApply(){const sx=WBD.sx,sy=WBD.sy,oy=WBD.oy,M=WBD.M,mt=WBD.mt,mv=WBD.mv;mt.length=0;mv.length=0;
 /* 묶음: 통째로 기울이기 (x += sx·거리, y += sy·거리) */
 M.identity();M.elements[8]=-sx;M.elements[9]=-sy;const rootSet=WBD.rs||(WBD.rs=new Set());rootSet.clear();
 for(const o of WBD.roots){if(!o.visible||o.parent!==scene||!o.matrixAutoUpdate)continue;rootSet.add(o);o.updateMatrix();o.matrix.premultiply(M);o.matrix.elements[13]+=oy;mt.push(o,o.matrixAutoUpdate);o.matrixAutoUpdate=false;o.matrixWorldNeedsUpdate=true;}
 for(const o of WBD.fx){if(!o.visible||o.parent!==scene||!o.matrixAutoUpdate)continue;rootSet.add(o);o.updateMatrix();o.matrix.premultiply(M);mt.push(o,o.matrixAutoUpdate);o.matrixAutoUpdate=false;o.matrixWorldNeedsUpdate=true;}
 /* 낱개(적·운석·기둥·탄·아이템…): 위치만 옮기기 */
 const ex=WBD.ex||(WBD.ex=new Set());ex.clear();ex.add(SKY);ex.add(bgG);ex.add(P.grp);if(typeof scenery!=='undefined')for(const m of scenery)ex.add(m);if(typeof beams!=='undefined')for(const b of beams){ex.add(b.g);if(b.rays)for(const r of b.rays)ex.add(r);}
 const DZ=WBD.DZ,ch=scene.children;for(let i=0;i<ch.length;i++){const o=ch[i];if(!o.visible||o.isPoints||o.isLine||o.isInstancedMesh||o.isLight||o.isCamera||!o.matrixAutoUpdate||rootSet.has(o)||ex.has(o))continue;
  const dd=-o.position.z-DZ;if(dd<=0)continue;const dx=sx*dd,dy=sy*dd;o.position.x+=dx;o.position.y+=dy;mv.push(o,dx,dy);}}
function wbRestore(){const mv=WBD.mv,mt=WBD.mt;for(let i=0;i<mv.length;i+=3){const o=mv[i];o.position.x-=mv[i+1];o.position.y-=mv[i+2];}mv.length=0;/* 그린 뒤에는 원래 자리로 — 충돌·판정 계산이 기울어진 위치를 보지 않도록 */for(let i=0;i<mt.length;i+=2){const o=mt[i];o.matrixAutoUpdate=mt[i+1];o.updateMatrix();o.updateMatrixWorld(true);}mt.length=0;}
{const _rf=renderFrame;renderFrame=function(){let on=false;try{wbTarget();on=!!(WBD.sx||WBD.sy||WBD.oy);if(on&&!WBD.act)wbScan();WBD.act=on;if(on)wbApply();}catch(e){on=false;try{wbRestore();}catch(x){}if(typeof SF87!=='undefined')SF87.err.bend=(SF87.err.bend||0)+1;}
  try{return _rf.apply(this,arguments);}finally{if(on)try{wbRestore();}catch(e){}}};}
/* G-포스 · 떨림 */
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);const T=typeof TURN!=='undefined'?TURN:null;let g=0,neg=false;
  if(play&&T&&T.t>=T.warn&&(T.kind==='climb'||T.kind==='dive')&&d>0){const k=T.k||0,p=typeof vPlat==='function'?vPlat(k):Math.sin(k*PI),rate=(p-WBD.last)/Math.max(.004,d);WBD.last=p;
   /* 기수를 드는 방향의 변화 = 몸이 눌리는 G(어두워짐), 기수를 누르는 방향 = 뜨는 G(붉은 기) */const up=rate*T.dir;g=Math.min(1,Math.abs(up)*.3);neg=up<0;
   if(T.kind==='dive'&&p>.6){WBD.shT-=d;if(WBD.shT<=0){WBD.shT=.09;shake(.07+.05*Math.random());}}
   if(T.kind==='dive'&&k>.84&&!T._wbPull){T._wbPull=1;shake(.55);if(typeof fovKick!=='undefined')fovKick+=5;}
   if(T.kind==='climb'&&k>.03&&!T._wbPull){T._wbPull=1;if(typeof fovKick!=='undefined')fovKick+=4;}}
  else WBD.last=0;
  WBD.g+=(g-WBD.g)*Math.min(1,d*(g>WBD.g?9:3.5));const el=WBD.el;if(WBD.g>.01){el.style.opacity=(WBD.g*(neg?.4:.7)).toFixed(3);if(neg!==WBD.neg){WBD.neg=neg;el.classList.toggle('neg',neg);}}else if(WBD.gv){el.style.opacity='0';}WBD.gv=WBD.g>.01;};}
{const _cw=clearWorld;clearWorld=function(){WBD.sx=WBD.sy=WBD.oy=0;WBD.act=false;WBD.roots.length=0;WBD.g=0;if(WBD.el)WBD.el.style.opacity='0';return _cw.apply(this,arguments);};}
window.__armada&&(window.__armada.wbd=WBD);
