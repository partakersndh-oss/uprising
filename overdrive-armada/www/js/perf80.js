/* v21.2 — 렉·느려짐 개선 (메인 메뉴 포함)
   측정: 메인 메뉴는 그리기 호출 ≈450회로 실제 전투(≈110회)보다 많았고, 화면 비용의 절반이 블룸(빛 번짐) 후처리였다.
   ① 블룸을 ½ 해상도로 처리 — 빛 번짐 모양은 거의 같고 GPU 부담은 크게 감소
   ② 메뉴·일시정지·상점 등 전투가 아닐 때는 30fps로 그림 (전투 중은 그대로)
   ③ 메뉴 패널의 배경 흐림(backdrop-filter) 제거 — 3D 화면 위에서 매 프레임 다시 흐리게 하던 비용 제거, 대신 패널 배경을 조금 더 진하게
   ④ 자동 그래픽 조정 — 실제 프레임을 재서 4초 이상 느리면 한 단계씩 낮춤 (해상도 → 중 → 저), 직접 고르면 자동 조정 중지
   ⑤ 호위기 모델을 재질별로 합쳐 그리기 횟수 축소 (기체당 ≈22회 → ≈4회)
   ⑥ 숨겨진 오브젝트는 매 프레임 위치 계산에서 제외
   ⑦ 음악 내장 HTML: 음원 해독을 백그라운드 작업자(Worker)로 옮겨 메뉴에서 생기던 순간 멈춤 제거 */
'use strict';
const PF80={lv:0,manual:false,acc:0,n:0,slow:0,frameN:0,last:performance.now(),hist:[]};
/* ① 블룸 ½ 해상도 */
try{const _bs=bloom.setSize.bind(bloom);bloom.setSize=function(w,h){_bs(Math.max(64,Math.round(w*.5)),Math.max(64,Math.round(h*.5)));};resize();}catch(e){console.warn('pf80 bloom',e);}
/* ② 비전투 화면 30fps */
{const _rf=renderFrame;renderFrame=function(){PF80.frameN++;if(state!=='play'&&!(typeof TURN!=='undefined'&&TURN)&&(PF80.frameN&1))return;return _rf.apply(this,arguments);};}
/* ③ 배경 흐림 제거 (흐림이 걸린 규칙은 배경을 조금 더 진하게) */
function pf80Css(){const seen=pf80Css.seen||(pf80Css.seen=new Set());let add='';for(const ss of document.styleSheets){let rules;try{rules=ss.cssRules;}catch(e){continue;}if(!rules)continue;for(const r of rules){if(!r.style||seen.has(r))continue;const bf=r.style.backdropFilter||r.style.webkitBackdropFilter;if(!bf||bf==='none')continue;seen.add(r);
  const m=(r.style.backgroundColor||r.style.background||'').match(/rgba\((\d+),\s*(\d+),\s*(\d+),\s*([\d.]+)\)/);if(m&&+m[4]<.85)add+=`${r.selectorText}{background-color:rgba(${m[1]},${m[2]},${m[3]},${Math.min(.92,+m[4]+.14)})!important}`;}}
 if(add){const st=document.createElement('style');st.textContent=add;document.head.appendChild(st);}}
(function(){const st=document.createElement('style');st.id='pf80css';st.textContent='*{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}';try{pf80Css();}catch(e){}document.head.appendChild(st);setTimeout(()=>{try{pf80Css();}catch(e){}},3000);})();
/* ④ 자동 그래픽 조정 */
const PF80_STEPS=[()=>{},()=>{DPR=Math.min(window.devicePixelRatio||1,1);resize();},()=>applyPerf('mid',true),()=>applyPerf('low',true)];
{const _ap=applyPerf;applyPerf=function(k,quiet){if(!PF80.auto)PF80.manual=true;return _ap.apply(this,arguments);};}
function pf80Step(){if(PF80.manual||PF80.lv>=PF80_STEPS.length-1)return;
 /* 현재 사용자 설정보다 높은 단계는 건너뜀 */
 PF80.lv++;if(PF80.lv===2&&OPT.perf!=='high')PF80.lv=3;if(PF80.lv===3&&OPT.perf==='low'){PF80.lv=3;return;}
 PF80.auto=true;try{PF80_STEPS[PF80.lv]();}finally{PF80.auto=false;}
 const nm=['','해상도 조정','중','저'][PF80.lv];try{toast(tr('프레임 저하 감지 — 그래픽 자동 조정')+': '+tr(nm));}catch(e){}PF80.slow=0;PF80.hist.length=0;}
(function tick(now){requestAnimationFrame(tick);const dt=now-PF80.last;PF80.last=now;if(document.hidden||dt>250)return;
 const target=state==='play'?20.5:40;/* 메뉴는 30fps로 그리므로 기준 완화 */PF80.hist.push(dt);if(PF80.hist.length>60)PF80.hist.shift();
 if(PF80.hist.length>=60){const avg=PF80.hist.reduce((a,b)=>a+b,0)/60;if(avg>target){PF80.slow+=dt;if(PF80.slow>4000)pf80Step();}else PF80.slow=Math.max(0,PF80.slow-dt*2);}})(performance.now());
/* ⑤ 호위기 모델 병합 */
function pf80Bake(root){if(root.userData.pf80)return;root.userData.pf80=1;const keep=new Set();const U=root.userData;for(const v of Object.values(U)){const a=Array.isArray(v)?v:[v];for(const x of a){if(x&&x.isObject3D)x.traverse(c=>keep.add(c));else if(x&&typeof x==='object')for(const y of Object.values(x))if(y&&y.isObject3D)y.traverse(c=>keep.add(c));}}
 root.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(root.matrixWorld).invert(),mx=new THREE.Matrix4();const groups=new Map();
 root.traverse(c=>{if(c===root||!c.isMesh||keep.has(c)||Array.isArray(c.material)||c.isInstancedMesh||c.isSkinnedMesh)return;const m=c.material;if(!m||m.blending===THREE.AdditiveBlending||m.transparent||!c.visible)return;let p=c.parent,ok=true;while(p&&p!==root){if(!p.visible||keep.has(p)&&p!==root){ok=false;break;}p=p.parent;}if(!ok)return;
  const k=m.uuid;if(!groups.has(k))groups.set(k,{m,list:[]});groups.get(k).list.push(c);});
 for(const{m,list}of groups.values()){if(list.length<2)continue;const gs=[];for(const c of list){let g=c.geometry.index?c.geometry.toNonIndexed():c.geometry.clone();for(const a of Object.keys(g.attributes))if(a!=='position'&&a!=='normal'&&a!=='uv')g.deleteAttribute(a);if(!g.attributes.normal)g.computeVertexNormals();if(!g.attributes.uv)g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(g.attributes.position.count*2),2));
   mx.multiplyMatrices(inv,c.matrixWorld);g.applyMatrix4(mx);gs.push(g);}
  let merged=null;try{merged=THREE.BufferGeometryUtils.mergeBufferGeometries(gs,false);}catch(e){}if(!merged)continue;for(const c of list)c.parent.remove(c);const mm=new THREE.Mesh(merged,m);mm.castShadow=false;root.add(mm);}}
{const _aw=addWing;addWing=function(){const n0=wing.length;const r=_aw.apply(this,arguments);for(let i=n0;i<wing.length;i++){try{pf80Bake(wing[i].m);}catch(e){console.warn('wingBake',e);}}return r;};}
try{wing.forEach(w=>pf80Bake(w.m));}catch(e){}
/* ⑥ 숨겨진 최상위 오브젝트는 위치 계산 생략 */
scene.updateMatrixWorld=function(force){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||force){this.matrixWorld.copy(this.matrix);this.matrixWorldNeedsUpdate=false;force=true;}
 const ch=this.children;for(let i=0;i<ch.length;i++){const c=ch[i];if(c.visible||force&&c.matrixWorldNeedsUpdate)c.updateMatrixWorld(force);}};
/* ⑦ 음원 해독 Worker */
(function(){if(typeof musEmbIdle!=='function'||!document.querySelector('script[id^="mus_"]'))return;let W=null;try{W=new Worker(URL.createObjectURL(new Blob([`onmessage=e=>{const{n,s}=e.data;try{const b=atob(s);const u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);postMessage({n,u},[u.buffer]);}catch(x){postMessage({n,err:1});}}`],{type:'text/javascript'})));}catch(e){return;}
 const pend={};W.onmessage=e=>{const{n,u,err}=e.data;const done=pend[n];delete pend[n];if(!err&&String(MUSIC.found[n]).startsWith('emb:')){MUSIC.found[n]=URL.createObjectURL(new Blob([u],{type:'audio/mpeg'}));}if(done)done();};
 musEmbIdle=function(){const n=Object.keys(MUSIC.found).find(k=>String(MUSIC.found[k]).startsWith('emb:')&&!pend[k]);if(!n)return;const em=document.getElementById('mus_'+n);if(!em){delete MUSIC.found[n];return setTimeout(musEmbIdle,50);}
  const s=em.firstChild?em.firstChild.data:em.textContent;pend[n]=()=>{try{em.remove();}catch(e){}setTimeout(musEmbIdle,300);};W.postMessage({n,s:s.trim()});};})();
window.__armada.pf80=PF80;
