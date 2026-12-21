/* v32.3 — 멈춤 방지 안전망
   전투 중 화면이 멈추거나 진행이 서 버리는 경우를 스스로 풀고, 무슨 일이 있었는지 기록을 남긴다.
   ① 매 프레임 갱신(update)에서 오류가 연달아 나면: 오류 내용을 기록하고, 단계적으로 원인이 될 만한 것(예고 표시·광선 벽·적 탄환 → 갈림길 벽·선회·이벤트 → 중간 보스)을 치워 진행을 되살린다
   ② 화면 그리기(render)에서 오류가 나도 다음 프레임이 계속 돌게 하고 기록한다
   ③ 일시정지 화면도 컷신도 없는데 게임이 '정지' 상태로 남아 있으면 1.5초 뒤 전투로 되돌린다
   ④ 갈림길 벽이 45초 넘게 남아 있거나, 선회 기동이 끝날 시간을 넘겨도 안 끝나면 정리한다
   ⑤ 체력이 0인데 사라지지 않는 중간 보스·보스를 처리한다
   ⑥ 그래픽 장치가 끊기면(WebGL context lost) 안내를 띄우고, 돌아오면 이어서 그린다
   기록은 일시정지 화면 아래에 작게 보인다(최근 3건) — 화면을 찍어 보내 주면 원인을 바로 찾을 수 있다 */
'use strict';
const GD={ue:0,re:0,msg:'',pz:0,fkT:0,zT:0,lost:false,log:[]};
try{GD.log=JSON.parse(localStorage.getItem('oa_diag')||'[]')||[];}catch(e){GD.log=[];}
(function(){const st=document.createElement('style');st.textContent=`
#gdTip{position:fixed;left:50%;top:calc(12vh + env(safe-area-inset-top));transform:translateX(-50%);z-index:70;pointer-events:none;display:none;max-width:86vw;padding:7px 12px;border-radius:9px;background:rgba(40,26,6,.9);border:1px solid rgba(255,200,110,.6);color:#ffe2ad;font:600 11px/1.4 "Noto Sans KR",ui-monospace,monospace;text-align:center}
#gdLog{margin-top:8px;font:500 9.5px/1.45 ui-monospace,monospace;color:#7f93ad;opacity:.85;word-break:break-all;text-align:center;max-width:100%}
#gdLost{position:fixed;inset:0;z-index:90;display:none;align-items:center;justify-content:center;background:rgba(2,4,10,.86);color:#e8f2ff;font:600 15px/1.6 "Noto Sans KR",sans-serif;text-align:center;padding:24px}
#gdLost button{display:block;margin:16px auto 0;padding:11px 22px;border-radius:10px;border:1px solid #5fd8ff;background:#0d2a40;color:#dff6ff;font:700 14px "Noto Sans KR",sans-serif}`;document.head.appendChild(st);
 const t=document.createElement('div');t.id='gdTip';document.body.appendChild(t);
 const l=document.createElement('div');l.id='gdLost';l.innerHTML='<div><span></span><button type="button"></button></div>';document.body.appendChild(l);
 l.querySelector('button').addEventListener('click',()=>{try{persist();}catch(e){}location.reload();});})();
const gdT=s=>{try{return typeof tr==='function'?tr(s):s;}catch(e){return s;}};
function gdNote(code,detail){try{const v=(typeof GAME_VERSION!=='undefined'&&GAME_VERSION.v)||'';const sk=typeof sector!=='undefined'&&sector?Object.keys(SECTORS).find(k=>SECTORS[k]===sector):'';
  const line=`${v} ${code} s${typeof stage!=='undefined'?stage:''}/${sk||''} ${String(detail||'').replace(/\s+/g,' ').slice(0,150)}`;GD.log.push(line);while(GD.log.length>6)GD.log.shift();try{localStorage.setItem('oa_diag',JSON.stringify(GD.log));}catch(e){}
  const el=document.getElementById('gdTip');el.textContent=gdT('자동 복구')+' · '+code;el.style.display='block';clearTimeout(GD.tipT);GD.tipT=setTimeout(()=>{el.style.display='none';},4200);try{console.warn('[guard]',line);}catch(e){}}catch(e){}}
const gdTry=f=>{try{f();}catch(e){}};
function gdHeal(step){
 if(step>=1){gdTry(()=>clearTeles());gdTry(()=>clearWalls());gdTry(()=>{bigBeams.forEach(x=>scene.remove(x.g));bigBeams.length=0;});gdTry(()=>clearEB(false));}
 if(step>=2){gdTry(()=>{if(FK.g){scene.remove(FK.g);FK.g=null;}if(FK.pl){scene.remove(FK.pl,FK.pr);FK.pl=FK.pr=null;}FK.lights.length=0;FK.on=false;FK.zz=null;});
  gdTry(()=>{TURN=null;MV.queue=[];MV.pend=null;document.getElementById('turnHud').classList.remove('on');});gdTry(()=>{if(run)run.event=null;});
  gdTry(()=>{for(const e of enemies){if(e&&e.alive&&!e.boss){e.alive=false;if(e.m)e.m.visible=false;}}});}
 if(step>=3){gdTry(()=>{if(mid)midDown();});gdTry(()=>{if(run&&run.msn){run.msn=null;const h=document.getElementById('m68');if(h)h.classList.remove('on');}});}}
/* ① 갱신 오류 */
{const _u=update;update=function(d,rd){try{const r=_u.apply(this,arguments);if(GD.ue){if(GD.ue>=20)gdNote('E0',gdT('진행 재개'));GD.ue=0;}return r;}
  catch(e){GD.ue++;GD.msg=String(e&&e.message||e);const where=(String(e&&e.stack||'').match(/js\/([a-z0-9_]+\.js):(\d+)/)||[])[0]||(String(e&&e.stack||'').split('\n')[1]||'').trim().slice(0,60);
   if(GD.ue===20){gdNote('E1',GD.msg+' @'+where);gdHeal(1);}else if(GD.ue===90){gdNote('E2',GD.msg+' @'+where);gdHeal(2);}else if(GD.ue===200){gdNote('E3',GD.msg+' @'+where);gdHeal(3);}
   else if(GD.ue>200&&GD.ue%300===0){gdNote('E9',GD.msg+' @'+where);}
   throw e;}};}
/* ② 그리기 오류 */
{const _r=renderFrame;renderFrame=function(){try{const r=_r.apply(this,arguments);GD.re=0;return r;}catch(e){GD.re++;if(GD.re===5||GD.re%600===0){const where=(String(e&&e.stack||'').match(/js\/([a-z0-9_]+\.js):(\d+)/)||[])[0]||'';gdNote('R1',String(e&&e.message||e)+' @'+where);if(GD.re===5)gdHeal(2);}}};}
/* ③④⑤ 감시 — 화면 갱신과 별개로 0.5초마다 */
setInterval(()=>{try{if(typeof run==='undefined'||!run)return;const now=performance.now();
  /* ③ 까닭 없는 정지 */
  if(state==='pause'){const shown=!document.getElementById('pause').hidden,cs=typeof CS!=='undefined'&&CS.on,ask=typeof TEO!=='undefined'&&TEO.asking,other=typeof SCREENS!=='undefined'&&SCREENS.some(s=>{const e=document.getElementById(s);return e&&!e.hidden;});
   if(!shown&&!cs&&!ask&&!other&&!document.hidden){GD.pz=GD.pz||now;if(now-GD.pz>1500){GD.pz=0;state='play';last=performance.now();try{AU.paused=false;}catch(e){}gdNote('P1',gdT('정지 해제'));}}else GD.pz=0;}else GD.pz=0;
  if(state!=='play'){GD.fkT=0;GD.zT=0;return;}
  /* ④ 갈림길 벽 · 선회 */
  if(typeof FK!=='undefined'&&FK.on&&FK.g){GD.fkT=GD.fkT||now;if(now-GD.fkT>45000){GD.fkT=0;gdNote('F1','z='+Math.round(FK.g.position.z));gdTry(()=>fkEnd());if(FK.on)gdHeal(2);}}else GD.fkT=0;
  if(typeof TURN!=='undefined'&&TURN&&TURN.t>(TURN.warn||2)+(TURN.dur||3)+4){gdNote('T1',TURN.kind+' t='+TURN.t.toFixed(1));gdTry(()=>{TURN=null;});}
  /* ⑤ 체력 0인데 남은 보스 */
  const z=(mid&&mid.st==='fight'&&mid.hp<=0)||(boss&&boss.st==='fight'&&boss.core&&boss.core.hp<=0);
  if(z){GD.zT=GD.zT||now;if(now-GD.zT>3000){GD.zT=0;if(mid&&mid.hp<=0){gdNote('M1',mid.key||'mid');gdTry(()=>midDown());}else{gdNote('B1',boss.def&&boss.def.key||'boss');gdTry(()=>bossDown());}}}else GD.zT=0;
 }catch(e){}},500);
/* ⑥ 그래픽 장치 끊김 */
gdTry(()=>{const cv=document.querySelector('canvas');
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();GD.lost=true;gdNote('G1','context lost');const l=document.getElementById('gdLost');l.querySelector('span').textContent=gdT('그래픽 장치 연결이 끊겼습니다. 잠시 기다려도 돌아오지 않으면 아래를 눌러 주세요.');l.querySelector('button').textContent=gdT('다시 불러오기');l.style.display='flex';if(state==='play')gdTry(()=>togglePause());});
 cv.addEventListener('webglcontextrestored',()=>{GD.lost=false;document.getElementById('gdLost').style.display='none';gdNote('G2','context restored');});});
/* 기록을 일시정지 화면에 */
{const _ss=showScreen;showScreen=function(id){const r=_ss.apply(this,arguments);try{if(id==='pause'){const p=document.getElementById('pause');let l=document.getElementById('gdLog');if(!l){l=document.createElement('div');l.id='gdLog';(p.querySelector('.panel,.box,.card')||p.firstElementChild||p).appendChild(l);}
   l.textContent=GD.log.length?GD.log.slice(-3).join(' | '):'';}}catch(e){}return r;};}
window.__armada&&(window.__armada.guard=GD);
