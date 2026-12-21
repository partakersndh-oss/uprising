/* v19.1 — 음악 파일 플레이어
   · music/ 폴더의 bgm1~bgm5 (mp3·m4a·ogg·wav) 를 찾아 재생, 없으면 기존 절차적 음악 유지
   · bgm1~bgm5 = 전투 로테이션(타이틀은 title 파일, 없으면 bgm1), boss1·boss2 = 보스 전용(중간보스·전설 에이스 포함, 번갈아)
   · 두 개의 오디오 채널로 크로스페이드, 곡이 끝나기 전에 다음 전투곡으로 자연스럽게 넘어감
   · 일시정지·광고 때 음량을 낮추고, 음소거·음량·음악 음량 설정을 따름 */
'use strict';
/* 곡별 메타: out=끝에서 페이드아웃이 시작되는 초(측정값), g=음량 보정(-12.8 LUFS 기준) */
const MUS_META={bgm1:{out:4.65,g:.91},bgm2:{out:5.55,g:.95},bgm3:{out:5.73,g:1},bgm4:{out:7.25,g:.93},bgm5:{out:7.45,g:.99},boss1:{out:7.77,g:.94},boss2:{out:3.98,g:.85},boss3:{out:3.3,g:.98},boss4:{out:3.7,g:.93},boss5:{out:3.8,g:.93},boss6:{out:3.3,g:.94}};
/* v20.3: 특수 보스 전용곡 — 티아맷(제노스)=boss3, 함교 요새(베헤모스)=boss4 */
/* v29.6: 이시르(외계인) 보스의 노래 — 파일이 있으면 그 보스전에서 우선 재생, 없으면 기존 전용곡/로테이션 */
const MUS_SONG={tiamat:'song_mother',scylla:'song_mother',angler:'song_deep',crysalis:'song_splitter',astrea:'song_splitter',kronos:'song_counter',hermes:'song_fallen',thanatos:'song_singer'};
function musOwn(bk){const s=MUS_SONG[bk];if(s&&MUSIC.found[s])return s;return MUS_BOSSFOR[bk];}
const MUS_BOSSFOR={tiamat:'boss3',bridge:'boss4',thanatos:'boss5',kronos:'boss5',hermes:'boss6',boreas:'boss6'};
const MUS_BASE=.8,MUS_XF=3.5;
const MUSIC={dir:'music/',exts:['.mp3','.m4a','.ogg','.wav'],
 cats:{title:['title'],play:['bgm1','bgm2','bgm3','bgm4','bgm5'],boss:['boss1','boss2','boss3','boss4','boss5','boss6','song_mother','song_deep','song_splitter','song_counter','song_fallen','song_singer']},
 found:{},ready:false,active:false,cat:null,cur:null,ch:[],playIdx:-1,lastPlay:null,fadeT:null,pendingPlay:false};
(function(){
 const mk=()=>{const a=new Audio();a.preload='auto';a.volume=0;a._v=0;a._to=0;a._rate=0;return a;};
 MUSIC.ch=[mk(),mk()];
 /* 파일 찾기: 이름마다 확장자를 순서대로 시도 */
 /* 음악 내장 HTML: <script type="application/octet-stream" id="mus_이름">base64</script> 가 있으면 그걸 사용 */
 const probe=(name,i=0)=>new Promise(res=>{const em=!i&&document.getElementById('mus_'+name);if(em&&em.textContent.length>1000)return res('emb:'+name);if(i>=MUSIC.exts.length)return res(null);const a=new Audio();a.preload='metadata';
  const done=ok=>{a.onloadedmetadata=a.onerror=null;clearTimeout(tm);ok?res(MUSIC.dir+name+MUSIC.exts[i]):probe(name,i+1).then(res);};
  const tm=setTimeout(()=>done(false),4000);a.onloadedmetadata=()=>done(isFinite(a.duration)&&a.duration>1);a.onerror=()=>done(false);a.src=MUSIC.dir+name+MUSIC.exts[i];});
 const names=[...new Set(Object.values(MUSIC.cats).flat())];
 Promise.all(names.map(n=>probe(n).then(u=>{if(u)MUSIC.found[n]=u;}))).then(()=>{MUSIC.ready=true;setTimeout(musEmbIdle,1500);MUSIC.active=Object.keys(MUSIC.found).length>0;
  if(MUSIC.active){musSilenceSynth(true);musSwitch(MUSIC.want||'title',true);}});
})();
function musListFor(cat){const f=MUSIC.found,L=MUSIC.cats[cat].filter(n=>f[n]);if(L.length)return L;
 /* 해당 분류 곡이 없으면 다른 곡으로 대체 */
 const alt={title:['play','boss'],play:['boss','title'],boss:['play','title']}[cat];for(const c of alt){const M=MUSIC.cats[c].filter(n=>f[n]);if(M.length)return M;}return[];}
function musSilenceSynth(on){MUSIC.silence=on;if(AU.mus&&AU.ctx)AU.mus.gain.setTargetAtTime(on?0:.36,AU.ctx.currentTime,.4);}
function musTarget(){if(AU.muted)return 0;const k=(save.musVol??70)/100;let v=AU.vol*k;if(AU.paused)v*=.3;return Math.min(1,v);}
function musPick(cat){const L=musListFor(cat);if(!L.length)return null;
 if(cat==='play'||L.length>1&&MUSIC.cats[cat]===MUSIC.cats.play){/* 전투곡: 순서대로 돌되 직전 곡은 피함 */
  if(MUSIC.playIdx<0)MUSIC.playIdx=Math.floor(Math.random()*L.length);else MUSIC.playIdx=(MUSIC.playIdx+1)%L.length;
  let n=L[MUSIC.playIdx%L.length];if(L.length>1&&n===MUSIC.lastPlay){MUSIC.playIdx=(MUSIC.playIdx+1)%L.length;n=L[MUSIC.playIdx];}MUSIC.lastPlay=n;return n;}
 if(cat==='boss'){const ded=Object.values(MUS_BOSSFOR).concat(Object.values(MUS_SONG));try{const bk=(typeof boss!=='undefined'&&boss&&boss.def&&boss.def.key)||(typeof sector!=='undefined'&&sector&&sector.bossKey);const own=musOwn(bk);
   if(own&&MUSIC.found[own]&&(typeof mid==='undefined'||!mid)&&((typeof boss!=='undefined'&&boss)||(typeof bossDelay!=='undefined'&&bossDelay>0)))return own;}catch(e){}
  const G=L.filter(n=>!ded.includes(n)),Q=G.length?G:L;if(Q.length>1){MUSIC.bossIdx=((MUSIC.bossIdx??-1)+1)%Q.length;return Q[MUSIC.bossIdx];}return Q[0];}
 return L[0];}
/* v20.7: 내장 음악은 시작 시 한꺼번에 풀지 않고, 처음 쓸 때(또는 한가할 때 백그라운드로) 하나씩 해제 → 시작 속도·메모리 절약 */
function musEmbSync(name){const em=document.getElementById('mus_'+name);if(!em)return null;try{const bin=atob(em.textContent.trim()),u=new Uint8Array(bin.length);for(let q=0;q<bin.length;q++)u[q]=bin.charCodeAt(q);em.textContent='';em.remove();return URL.createObjectURL(new Blob([u],{type:'audio/mpeg'}));}catch(e){return null;}}
function musEmbIdle(){const n=Object.keys(MUSIC.found).find(k=>String(MUSIC.found[k]).startsWith('emb:'));if(!n)return;const em=document.getElementById('mus_'+n);if(!em){delete MUSIC.found[n];return setTimeout(musEmbIdle,50);}
 fetch('data:audio/mpeg;base64,'+em.textContent.trim()).then(r=>r.blob()).then(b=>{if(String(MUSIC.found[n]).startsWith('emb:')){MUSIC.found[n]=URL.createObjectURL(b);em.textContent='';em.remove();}}).catch(()=>{const u=musEmbSync(n);if(u)MUSIC.found[n]=u;}).finally(()=>setTimeout(musEmbIdle,400));}
function musStart(name,fade){let url=MUSIC.found[name];if(!url)return;if(String(url).startsWith('emb:')){url=musEmbSync(name);if(!url){delete MUSIC.found[name];return;}MUSIC.found[name]=url;}const [a,b]=MUSIC.ch;
 const old=a._on?a:b._on?b:null,nw=old===a?b:a;
 if(old){old._on=false;old._to=0;old._rate=1/Math.max(.3,fade);}
 nw.src=url;nw.currentTime=0;nw._on=true;nw._name=name;nw._v=0;nw.volume=0;nw._to=1;nw._rate=1/Math.max(.3,fade);
 const p=nw.play();if(p&&p.catch)p.catch(()=>{MUSIC.pendingPlay=true;});MUSIC.cur=name;}
function musSwitch(cat,first){MUSIC.want=cat;if(!MUSIC.active)return;if(MUSIC.cat===cat&&!first){/* 이미 보스곡이 나오는 중이라도 특수 보스 전용곡으로 교체 */let own=null;try{own=cat==='boss'&&typeof boss!=='undefined'&&boss&&boss.def&&musOwn(boss.def.key);}catch(e){}
  if(!(own&&MUSIC.found[own]&&!MUSIC.ch.some(c=>c._on&&c._name===own)))return;}const prev=MUSIC.cat;MUSIC.cat=cat;
 const name=musPick(cat);if(!name)return;
 /* 같은 곡이 이어지면 그대로 둠(예: 대체 곡이 하나뿐일 때) */
 if(name===MUSIC.cur&&MUSIC.ch.some(c=>c._on&&!c.paused))return;
 const fade=cat==='boss'?1.2:prev==='boss'?2.2:2.8;musStart(name,first?1.5:fade);}
/* 곡 끝나기 전 다음 곡으로 크로스페이드 */
function musNext(){if(!MUSIC.active||!MUSIC.cat)return;const name=musPick(MUSIC.cat);if(name)musStart(name,MUS_XF);}
setInterval(()=>{if(!MUSIC.active)return;if(MUSIC.silence&&AU.mus&&AU.mus.gain.value>.01)musSilenceSynth(true);
 const T=musTarget(),dt=.05;
 for(const c of MUSIC.ch){if(c._rate){c._v+=(c._to>c._v?1:-1)*c._rate*dt;if(c._to===1&&c._v>=1){c._v=1;c._rate=0;}if(c._to===0&&c._v<=0){c._v=0;c._rate=0;c.pause();}}
  const v=Math.max(0,Math.min(1,c._v*T*MUS_BASE*((MUS_META[c._name]||{}).g||1)));if(Math.abs(c.volume-v)>.002)c.volume=v;
  if(c._on&&!c.paused&&isFinite(c.duration)&&c.duration-c.currentTime<((MUS_META[c._name]||{}).out||3.2)+1&&!c._handoff){c._handoff=true;musNext();}
  if(c._on&&c.paused&&!MUSIC.pendingPlay&&c.readyState>2&&!c.ended){const p=c.play();if(p&&p.catch)p.catch(()=>{MUSIC.pendingPlay=true;});}
  if(c._on&&c.ended){c._handoff=false;musNext();}}
 for(const c of MUSIC.ch)if(!c._on)c._handoff=false;
},50);
/* 브라우저 자동재생 제한: 첫 터치/키 입력 때 다시 재생 */
const musKick=()=>{if(!MUSIC.pendingPlay)return;MUSIC.pendingPlay=false;for(const c of MUSIC.ch)if(c._on){const p=c.play();if(p&&p.catch)p.catch(()=>{MUSIC.pendingPlay=true;});}};
['pointerdown','keydown','touchstart'].forEach(e=>addEventListener(e,musKick,true));
document.addEventListener('visibilitychange',()=>{for(const c of MUSIC.ch)if(c._on){if(document.hidden)c.pause();else{const p=c.play();if(p&&p.catch)p.catch(()=>{MUSIC.pendingPlay=true;});}}});
/* 기존 음악 모드 → 분류 */
{const _mm=musMode;musMode=function(m,i){_mm(m,i);const cat=m==='title'?'title':m==='boss'||m==='mid'?'boss':'play';musSwitch(cat);};}
{const _ai=auInit;auInit=function(){_ai.apply(this,arguments);if(MUSIC.silence)musSilenceSynth(true);};}
/* 설정 패널: 음악 음량 */
(function(){const r=document.getElementById('sVol');if(!r)return;const row=r.closest('.row');
 row.insertAdjacentHTML('afterend','<div class="row"><span>음악</span><input id="sMus" type="range" min="0" max="100" step="5"><span id="sMusN"></span></div>');
 const s=document.getElementById('sMus'),n=document.getElementById('sMusN');
 const sync=()=>{const v=save.musVol??70;s.value=v;n.textContent=v+'%';};
 s.addEventListener('input',e=>{save.musVol=+e.target.value;sync();});s.addEventListener('change',()=>persist());
 const _ss=syncSet;syncSet=function(){_ss.apply(this,arguments);sync();};sync();})();
window.MUSIC=MUSIC;
