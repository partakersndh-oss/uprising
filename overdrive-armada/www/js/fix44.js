/* 오버드라이브 아마다 v18.8 — 앱을 벗어났다 돌아오면 3D 화면이 검게 나오던 문제 수정
   원인 후보 ① 백그라운드 전환 중 창 크기가 0으로 보고됨 → 카메라·렌더 버퍼가 0/NaN이 되어 계속 검은 화면
          ② 모바일 브라우저가 3D 그래픽(WebGL)을 해제한 뒤 복구하지 않음
   대책: 크기 0 무시 + 복귀 시 재조정, 매 초 화면 상태 점검, 그래픽 해제 시 일시정지 → 복구 실패 시 자동 재시작 */
'use strict';
{const _rs=resize;resize=function(){const w=innerWidth,h=innerHeight;if(w<16||h<16){setTimeout(()=>resize(),300);return;}return _rs.apply(this,arguments);};
 removeEventListener('resize',_rs);addEventListener('resize',()=>resize());}
const GLW={lost:false,lostAt:0,reloadT:null};
function glHeal(){try{if(R.getContext().isContextLost())return;const c=R.domElement,w=innerWidth,h=innerHeight;if(w<16||h<16)return;
 const sz=R.getSize(new THREE.Vector2());const bad=!isFinite(cam.aspect)||!cam.aspect||cam.projectionMatrix.elements.some(v=>!isFinite(v))||!c.width||!c.height||Math.abs(sz.x-w)>2||Math.abs(sz.y-h)>2;
 if(bad)resize();}catch(e){}}
function glWake(){[60,400,1200].forEach(t=>setTimeout(glHeal,t));if(GLW.lost)armReload();}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)glWake();});addEventListener('pageshow',glWake);addEventListener('focus',glWake);addEventListener('orientationchange',glWake);
setInterval(()=>{if(!document.hidden)glHeal();},1000);
function armReload(){clearTimeout(GLW.reloadT);GLW.reloadT=setTimeout(()=>{if(!GLW.lost||document.hidden)return;try{if(typeof persist==='function')persist();sessionStorage.setItem('oa_glreload','1');}catch(e){}location.reload();},3000);}
R.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();GLW.lost=true;GLW.lostAt=Date.now();if(state==='play'&&typeof togglePause==='function')togglePause();if(!document.hidden)armReload();},false);
R.domElement.addEventListener('webglcontextrestored',()=>{GLW.lost=false;clearTimeout(GLW.reloadT);setTimeout(()=>{resize();glHeal();},50);},false);
try{if(sessionStorage.getItem('oa_glreload')){sessionStorage.removeItem('oa_glreload');setTimeout(()=>toast('그래픽이 초기화되어 게임을 다시 불러왔어요'),1500);}}catch(e){}
window.__armada.glw={GLW,glHeal,glWake};
