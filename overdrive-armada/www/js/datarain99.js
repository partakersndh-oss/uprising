/* v23.7 — 판옵티콘 「데이터 폭우」 연출: 컴퓨터 속에서 기계어가 쏟아지는 느낌
   · 떨어지는 탄마다 기계어 바이트 줄(16진수 — 실제 명령 코드 값들)이 꼬리처럼 붙어 내려옴. 맨 아래 밝은 글자가 탄의 위치
   · 뒤쪽 먼 배경에도 흐린 코드 비가 내림(충돌 없음, 화면을 가리지 않게 어둡게)
   · 화면 오른쪽에 작은 단말 창: 실행 중인 프로세스와 16진 덤프가 흘러감
   · 판정·탄 속도·안전한 열 규칙은 그대로 */
'use strict';
const DR={on:false,t:0,pool:[],live:[],bg:[],mats:[],dim:[],snd:0};
const DR_BYTES=['90','C3','E8','EB','FF','00','0F','8B','89','48','4C','CD','80','F4','CC','31','C0','B8','BB','5D','55','E9','74','75','7E','3C','A1','FE','01','10','11','AA','F3','A4','6A','68','83','EC','C9','CF'];
function drTex(col,head){const c=document.createElement('canvas');c.width=64;c.height=512;const g=c.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.font='bold 34px "Chakra Petch",ui-monospace,Menlo,Consolas,monospace';
 for(let i=0;i<8;i++){const k=i/7;/* i=7이 맨 아래(머리) */g.globalAlpha=.12+.88*k*k;g.fillStyle=i===7?head:col;g.shadowColor=col;g.shadowBlur=i===7?14:6;g.fillText(pick(DR_BYTES),32,32+i*64);}
 const t=new THREE.CanvasTexture(c);t.minFilter=THREE.LinearFilter;return t;}
function drInit(){if(DR.mats.length)return;const cols=[['#40f0ff','#ffffff'],['#40f0ff','#ffffff'],['#7dff9a','#f0fff4'],['#ff5ad8','#ffe8fa']];
 for(let i=0;i<12;i++){const c=cols[i%cols.length],tx=drTex(c[0],c[1]);DR.mats.push(new THREE.SpriteMaterial({map:tx,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));
  DR.dim.push(new THREE.SpriteMaterial({map:tx,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.3,fog:false}));}
 const st=document.createElement('style');st.textContent=`#drT{position:fixed;right:max(70px,env(safe-area-inset-right));top:300px;z-index:6;pointer-events:none;width:230px;padding:8px 10px;background:rgba(2,10,14,.62);border:1px solid rgba(64,240,255,.4);border-left:3px solid #40f0ff;font:600 11px/1.45 ui-monospace,Menlo,Consolas,monospace;color:#7ff6ff;opacity:0;transition:opacity .3s;clip-path:polygon(0 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%);white-space:pre;overflow:hidden}
#drT.on{opacity:.92}#drT b{display:block;color:#fff;font-size:10px;letter-spacing:.14em;margin-bottom:3px}#drT i{font-style:normal;color:#ff5ad8}
#drS{position:fixed;inset:0;z-index:5;pointer-events:none;opacity:0;transition:opacity .4s;background:repeating-linear-gradient(0deg,rgba(64,240,255,.05) 0 1px,transparent 1px 4px)}#drS.on{opacity:1}
@media(max-height:480px),(max-width:900px){#drT{display:none}}`;document.head.appendChild(st);
 const t=document.createElement('div');t.id='drT';document.body.appendChild(t);const s=document.createElement('div');s.id='drS';document.body.appendChild(s);}
function drSprite(){let s=DR.pool.pop();if(!s){s=new THREE.Sprite(DR.mats[0]);s.center.set(.5,.0625);/* 기준점 = 맨 아래 글자 */scene.add(s);}s.visible=true;return s;}
function drStart(b){drInit();DR.on=true;DR.t=0;DR.boss=b;$('drT').classList.add('on');$('drS').classList.add('on');DR.hex=[];DR.adr=0x7F3A00;DR.end=0;
 for(let i=DR.bg.length;i<54;i++){const s=drSprite();s.material=DR.dim[i%DR.dim.length];const sc=rnd(.7,1.5);s.scale.set(.8*sc,6.4*sc,1);s.position.set(rnd(-30,30),rnd(-6,26),rnd(-75,-14));DR.bg.push({s,v:rnd(9,22),m:i});}}
function drStop(){DR.on=false;$('drT')&&$('drT').classList.remove('on');$('drS')&&$('drS').classList.remove('on');}
function drClear(){drStop();for(const o of DR.live){o.s.visible=false;DR.pool.push(o.s);}DR.live.length=0;for(const o of DR.bg){o.s.visible=false;DR.pool.push(o.s);}DR.bg.length=0;}
{const _p=PAT.dataRain;PAT.dataRain=function(b,d,ph){const first=b.n===0;const was=new Set();if(!first)for(const e of ebs)if(e.on)was.add(e);
  const _bn=banner;if(first)banner=function(t,s,c){return _bn.call(this,t,tr('기계어가 쏟아진다 — 비어 있는 열로 피하라'),c);};let r;try{r=_p.apply(this,arguments);}finally{banner=_bn;}
  try{if(first)drStart(b);else for(const e of ebs)if(e.on&&!was.has(e)){const s=drSprite();s.material=DR.mats[rint(DR.mats.length)];s.scale.set(.95,7.6,1);DR.live.push({s,e,f:0});e.s.scale.set(.7,.7,1);}
   if(r)DR.end=clock+1.6;}catch(x){}return r;};}
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);if(!DR.on&&!DR.live.length&&!DR.bg.length)return;if(!play&&state!=='pause'){drClear();return;}if(!play)return;DR.t+=d;
  /* 탄에 붙은 기계어 줄 */for(let i=DR.live.length-1;i>=0;i--){const o=DR.live[i],e=o.e;if(!e.on||e.kind!=='e'&&!e.on){o.s.visible=false;DR.pool.push(o.s);DR.live.splice(i,1);continue;}const p=e.s.position;if(!e.on||p.y<BYL-6){o.s.visible=false;DR.pool.push(o.s);DR.live.splice(i,1);continue;}
   o.s.position.set(p.x,p.y-.35,p.z+.01);o.f-=d;if(o.f<=0){o.f=rnd(.07,.14);o.s.material=DR.mats[rint(DR.mats.length)];}}
  /* 배경 코드 비 */for(let i=DR.bg.length-1;i>=0;i--){const o=DR.bg[i];o.s.position.y-=o.v*d;if(o.s.position.y<-16){if(DR.on){o.s.position.y=rnd(18,30);o.s.position.x=rnd(-30,30);o.s.material=DR.dim[rint(DR.dim.length)];}else{o.s.visible=false;DR.pool.push(o.s);DR.bg.splice(i,1);}}}
  if(DR.on){const act=boss&&boss===DR.boss&&boss.cur==='dataRain';if((DR.t>1&&!act)||(DR.end&&clock>DR.end)){drStop();DR.end=0;}}
  if(DR.on){
   /* 단말 창 */DR.ht=(DR.ht||0)-d;if(DR.ht<=0){DR.ht=.09;let ln=(DR.adr+=8).toString(16).toUpperCase().padStart(8,'0')+'  ';for(let k=0;k<6;k++)ln+=pick(DR_BYTES)+' ';DR.hex.push(ln);if(DR.hex.length>6)DR.hex.shift();
     $('drT').innerHTML='<b>PANOPTICON://core/purge.exe</b><i>&gt; OVERWRITE SECTOR '+String(Math.floor(DR.t*37)%256).padStart(3,'0')+' …</i>\n'+DR.hex.join('\n');}
   DR.snd-=d;if(DR.snd<=0&&AU.ctx&&!AU.muted){DR.snd=rnd(.05,.12);try{vo('square',rnd(900,3200),rnd(900,3200),.025,.012,{lp:5000});}catch(x){}}}};}
{const _cw=clearWorld;clearWorld=function(){try{drClear();}catch(e){}return _cw.apply(this,arguments);};}
window.__armada.dr=DR;
