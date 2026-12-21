/* v26.9 — 그래픽 메모리 누수 수정
   일부 적(해파리·고리 날개 등)은 나타날 때마다 새 도형을 만들고, 격추·이탈해도 그 도형을 그래픽 카드에서 내리지 않았음
   → 적을 만드는 동안 새로 생긴 도형을 그 적의 몫으로 기록해 두었다가, 적이 장면에서 빠질 때 함께 정리
   (여러 적이 같이 쓰는 공용 도형과 합친 도형 캐시는 건드리지 않음) */
'use strict';
const LK={col:null,freed:0};
{const P=THREE.BufferGeometry.prototype,sa=P.setAttribute;P.setAttribute=function(){if(LK.col&&!this.__fresh){this.__fresh=1;LK.col.push(this);if(window.__LKDBG)this.__st=(new Error().stack||'').split('\n').slice(2,9).map(l=>l.replace(/.*\/js\//,'').trim()).filter(l=>!/three/.test(l)).slice(0,4).join(' < ');}return sa.apply(this,arguments);};}
/* 공용 도형 캐시(GC)에 들어가는 도형은 처음 만든 적의 몫이 아님 */
if(typeof GC!=='undefined'&&GC instanceof Map){const _set=GC.set.bind(GC);GC.set=function(k,g){if(g&&g.isBufferGeometry){g.__shared=1;g.__fresh=0;}return _set(k,g);};for(const g of GC.values())if(g&&g.isBufferGeometry)g.__shared=1;}
if(typeof ENEMY!=='undefined')for(const t of Object.keys(ENEMY)){const D=ENEMY[t];if(!D||typeof D.build!=='function')continue;const _b=D.build;
 D.build=function(){const prev=LK.col,mine=[];LK.col=mine;let g;try{g=_b.apply(this,arguments);}finally{LK.col=prev;if(prev)prev.push(...mine);}
  if(g&&mine.length){const own=mine.filter(x=>!x.__shared);if(own.length)g.__own=own;}return g;};}
{const _r=scene.remove;scene.remove=function(){const r=_r.apply(this,arguments);for(const o of arguments){if(o&&o.__own&&!o.parent){for(const geo of o.__own)if(!geo.__shared){geo.dispose();geo.__dead=1;LK.freed++;}o.__own=null;}}return r;};}
window.__armada&&(window.__armada.lk=LK);
