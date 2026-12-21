/* 오버드라이브 아마다 v18.6 — 전투 도감 개편
   · 탭: 기체 / 무기 / 보스 / 섹터 / 기록 · 기체·보스는 실제 3D 모델 썸네일, 상세 화면은 회전 3D 미리보기
   · 미격파 보스는 실루엣 · 크리스탈 전용 장비는 무지개 테두리 · 보스 첫 격파 시 크리스탈 보상 */
'use strict';
{const st=document.createElement('style');st.textContent=`
#cdx{position:fixed;inset:0;z-index:61;display:none;background:radial-gradient(ellipse at 50% -10%,rgba(30,80,140,.5),rgba(2,5,14,0) 60%),#02050e;color:#e2eefa;font-family:"Noto Sans KR",system-ui,sans-serif;overflow:auto}
#cdx.on{display:block}#cdx .wrap{max-width:820px;margin:0 auto;padding:14px 14px 40px}
#cdx .hd{position:sticky;top:0;z-index:3;padding:10px 0 8px;background:linear-gradient(180deg,rgba(3,8,20,.97),rgba(3,8,20,.85));backdrop-filter:blur(6px)}
#cdx .tt{display:flex;justify-content:space-between;align-items:center;gap:10px}
#cdx h2{margin:0;font:800 23px "Noto Sans KR",sans-serif;letter-spacing:.05em}#cdx h2 small{display:block;font:600 10px "Chakra Petch",monospace;letter-spacing:.34em;color:#5f86ad}
#cdx .pc{font:700 12px "Chakra Petch",monospace;color:#7fd8ff;letter-spacing:.12em;text-align:right}#cdx .pc i{display:block;width:120px;height:4px;margin-top:4px;background:rgba(255,255,255,.08);border-radius:2px;overflow:hidden}#cdx .pc i b{display:block;height:100%;background:linear-gradient(90deg,#46e6ff,#9a7cff)}
#cdx .x{all:unset;cursor:pointer;width:38px;height:38px;border-radius:50%;display:grid;place-items:center;border:1px solid rgba(120,180,230,.35);font:700 18px system-ui;color:#cfe;margin-left:10px}
#cdx .tabs{display:flex;gap:6px;margin-top:10px;overflow:auto}#cdx .tabs button{all:unset;cursor:pointer;padding:8px 14px;border:1px solid rgba(110,160,210,.25);border-radius:18px;font:700 13px "Noto Sans KR",sans-serif;color:#9fb6d0;white-space:nowrap}
#cdx .tabs button.on{background:linear-gradient(90deg,rgba(70,230,255,.25),rgba(150,120,255,.25));border-color:rgba(120,220,255,.7);color:#fff}
#cdx .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:10px;margin-top:12px}
#cdx .cd{position:relative;isolation:isolate;cursor:pointer;border-radius:12px;padding:8px;background:linear-gradient(165deg,rgba(18,32,58,.9),rgba(5,9,20,.95));border:1px solid rgba(100,150,200,.2);transition:transform .15s,border-color .15s,box-shadow .15s}
#cdx .cd:hover{transform:translateY(-2px);border-color:rgba(120,210,255,.6);box-shadow:0 6px 24px rgba(40,140,255,.18)}
#cdx .cd .im{width:100%;aspect-ratio:4/3;border-radius:8px;display:block;object-fit:cover;background:radial-gradient(circle at 50% 58%,rgba(70,140,220,.28),rgba(0,0,0,.3) 70%)}
#cdx .cd b{display:block;margin-top:7px;font:800 14px "Noto Sans KR",sans-serif}#cdx .cd span{display:block;font:600 10px "Chakra Petch",monospace;letter-spacing:.16em;color:#6f8fb0;margin-top:2px}
#cdx .cd em{position:absolute;top:12px;left:12px;font:800 9px "Chakra Petch",monospace;font-style:normal;letter-spacing:.14em;padding:2px 7px;border-radius:9px;background:rgba(0,0,0,.55);color:#9fe8ff;border:1px solid rgba(120,220,255,.35)}
#cdx .cd em.lk{color:#8090a8;border-color:rgba(130,140,160,.3)}#cdx .cd em.kl{color:#ffd27a;border-color:rgba(255,210,120,.45)}
#cdx .cd.no b{color:#6a7c94}
#cdx .cd.pr{background:linear-gradient(165deg,rgba(50,30,95,.9),rgba(8,8,22,.96))}
#cdx .cd.pr::before{content:"";position:absolute;inset:-1px;border-radius:13px;padding:1px;background:conic-gradient(from var(--pa,0deg),#7fe4ff,#b48cff,#ffd27a,#ff7ab8,#7fe4ff);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;animation:paRot 4s linear infinite;z-index:-1;pointer-events:none}
#cdx .cd.pr b{background:linear-gradient(90deg,#e8fdff,#cdb6ff,#ffe2a0);-webkit-background-clip:text;background-clip:text;color:transparent}
#cdx .sec{height:100%;border-radius:8px}
#cdx .dt{position:fixed;inset:0;z-index:4;display:none;background:rgba(1,4,12,.88);backdrop-filter:blur(4px);overflow:auto}#cdx .dt.on{display:block}
#cdx .dtw{max-width:820px;margin:0 auto;padding:16px 14px 30px;display:grid;grid-template-columns:1.15fr 1fr;gap:18px;align-items:start}
#cdx .view{position:relative;border-radius:14px;overflow:hidden;background:radial-gradient(circle at 50% 60%,rgba(60,130,220,.32),rgba(2,6,16,.9) 70%);border:1px solid rgba(110,170,230,.25)}
#cdx .view.pv{background:radial-gradient(circle at 50% 60%,rgba(140,90,255,.35),rgba(6,4,18,.92) 70%)}
#cdx .view canvas,#cdx .view img{display:block;width:100%;aspect-ratio:7/5;object-fit:cover}
#cdx .view .grd{position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(0deg,rgba(120,200,255,.05) 0 1px,transparent 1px 28px),repeating-linear-gradient(90deg,rgba(120,200,255,.05) 0 1px,transparent 1px 28px)}
#cdx .view .cn{position:absolute;left:10px;bottom:8px;font:600 10px "Chakra Petch",monospace;letter-spacing:.22em;color:#7fc8f0}
#cdx .info h3{margin:0;font:800 24px "Noto Sans KR",sans-serif}#cdx .info .en{font:600 10.5px "Chakra Petch",monospace;letter-spacing:.24em;color:#6f9cc8;margin:3px 0 10px}
#cdx .info .rl{display:inline-block;padding:3px 10px;border-radius:12px;font-size:12px;font-weight:700;background:rgba(70,200,255,.14);border:1px solid rgba(70,200,255,.35);color:#aee9ff;margin-right:6px}
#cdx .info .rl.c{background:linear-gradient(90deg,rgba(127,228,255,.2),rgba(180,140,255,.25));border-color:rgba(190,160,255,.6);color:#e6dcff}
#cdx .info p{font-size:13px;line-height:1.6;color:#b9c9dc;margin:10px 0}
#cdx .st{margin:12px 0}#cdx .st div{display:grid;grid-template-columns:70px 1fr 44px;align-items:center;gap:8px;margin:6px 0;font-size:12px;color:#9ab}
#cdx .st i{height:6px;border-radius:3px;background:rgba(255,255,255,.08);overflow:hidden}#cdx .st i b{display:block;height:100%;background:linear-gradient(90deg,#46e6ff,#8a7cff);border-radius:3px}
#cdx .st span{text-align:right;font:700 12px "Chakra Petch",monospace;color:#dfeefa}
#cdx .ft{margin:10px 0;padding:0;list-style:none}#cdx .ft li{position:relative;padding:6px 0 6px 18px;font-size:12.5px;color:#cfdcec;border-top:1px solid rgba(255,255,255,.05)}#cdx .ft li::before{content:"◆";position:absolute;left:0;top:6px;font-size:9px;color:#6fd8ff}
#cdx .ft li.g::before{color:#ffd27a}#cdx .ft li.v::before{color:#c4a2ff}
#cdx .act{display:flex;gap:8px;margin-top:14px}#cdx .act button{flex:1;padding:11px;border-radius:9px;border:1px solid rgba(120,180,230,.35);background:#0e1a2e;color:#dfeefa;font:800 13px "Noto Sans KR",sans-serif;cursor:pointer}
#cdx .act .p{background:linear-gradient(90deg,#46d8ff,#9a7cff);color:#060a18;border:0}
#cdx .rec{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:10px;margin-top:12px}#cdx .rec div{padding:14px;border-radius:12px;background:linear-gradient(165deg,rgba(18,32,58,.9),rgba(5,9,20,.95));border:1px solid rgba(100,150,200,.2)}
#cdx .rec span{display:block;font:600 10px "Chakra Petch",monospace;letter-spacing:.2em;color:#6f8fb0}#cdx .rec b{display:block;margin-top:4px;font:800 22px "Chakra Petch",sans-serif}
@media (max-width:640px){#cdx .dtw{grid-template-columns:1fr}#cdx .grid{grid-template-columns:1fr 1fr}}`;document.head.appendChild(st);
 const p=document.createElement('div');p.id='cdx';p.innerHTML='<div class="wrap"><div class="hd"><div class="tt"><h2>전투 도감<small>ARMADA CODEX</small></h2><div style="display:flex;align-items:center"><div class="pc" id="cdxPc"></div><button class="x" data-close type="button" aria-label="닫기">✕</button></div></div><div class="tabs" id="cdxTabs"></div></div><div id="cdxB"></div></div><div class="dt" id="cdxD"><div class="dtw" id="cdxDW"></div></div>';document.body.appendChild(p);
 p.addEventListener('click',cdxClick);}
const CDX_TABS=[['frames','기체'],['weapons','무기'],['bosses','보스'],['sectors','섹터'],['rec','기록']];let cdxTab='frames';
const hex=c=>'#'+c.toString(16).padStart(6,'0');
const allBosses=()=>[...BOSSES,...Object.values(SPECIAL_BOSSES)];
const frameEN={falcon:'FALCON · MULTIROLE FIGHTER',lancer:'LANCER · INTERCEPTOR',titan:'TITAN · HEAVY BOMBER',phantom:'PHANTOM · STEALTH STRIKER',atlas:'ATLAS · CARRIER FLAGSHIP',seraph:'SERAPH · RADIANT GUARDIAN',nox:'NOX · VOID REAPER'};
const frameFT={falcon:['날개 미사일 기본 탑재','모든 무기와 궁합이 좋은 표준 기체'],lancer:['전진익 고속 요격기','회피 위주 플레이에 유리'],titan:['쌍동체 중폭격기','피격 시 장갑 충격파 연출','높은 실드로 실수를 만회'],
 phantom:['Shift·회피 버튼 순간이동 (무적 0.4초)','스텔스 전익 구조'],atlas:['호위기 +4로 시작 · 최대 26기','호위기 화력 1.5배'],
 seraph:['성광 방벽: 9초마다 피격 1회 완전 무효화','큰 공격은 피해 절반','빛의 날개 6장 · 회전하는 성광 후광','무지갯빛 간섭 장갑 · 황금 성광 궤적'],
 nox:['공허 흡수: 적 탄을 스치면 실드 +1','18회 스칠 때마다 공허 폭발 (탄 소거 + 광역 피해)','초승달 공허 칼날 · 블랙홀 코어','흑요석 간섭 장갑 · 보랏빛 공허 궤적']};
function codexPct(){const fr=Object.keys(FRAMES),ow=fr.filter(k=>save.frames[k]).length,wp=Object.keys(WEAPONS),wo=wp.filter(k=>save.weapons[k]).length,bs=allBosses(),bk=bs.filter(b=>CODEX.bossesKilled[b.key]).length,sc=Object.keys(SECTORS),sk=sc.filter(k=>CODEX.sectorsCleared[k]).length;
 return Math.round((ow+wo+bk+sk)/(fr.length+wp.length+bs.length+sc.length)*100);}
openCodex=function(){cdxTab=cdxTab||'frames';renderCdx();$('cdx').classList.add('on');$('cdx').scrollTop=0;};
function closeCdx(){closeDetail();$('cdx').classList.remove('on');}
function renderCdx(){const pc=codexPct();$('cdxPc').innerHTML=`수집률 ${pc}%<i><b style="width:${pc}%"></b></i>`;
 $('cdxTabs').innerHTML=CDX_TABS.map(([k,n])=>`<button type="button" data-tab="${k}" class="${k===cdxTab?'on':''}">${n}</button>`).join('');let h='';
 if(cdxTab==='frames')h=`<div class="grid">${Object.entries(FRAMES).map(([k,f])=>{const own=save.frames[k];return`<div class="cd${f.prem?' pr':''}" data-d="frame:${k}"><img class="im" data-th="fr:${k}" alt=""><em class="${own?'':'lk'}">${own?'보유':f.prem?'◆ 크리스탈':'미보유'}</em><b>${esc(f.name)} · ${esc(f.role)}</b><span>${frameEN[k]||k.toUpperCase()}</span></div>`;}).join('')}</div>`;
 else if(cdxTab==='weapons')h=`<div class="grid">${Object.entries(WEAPONS).map(([k,w])=>{const own=save.weapons[k];return`<div class="cd${w.prem?' pr':''}" data-d="weapon:${k}"><img class="im" src="${wArt(k)}" alt=""><em class="${own?'':'lk'}">${own?'보유':w.prem?'◆ 크리스탈':'미보유'}</em><b>${esc(w.name)}</b><span>${esc((WD[k]||{}).tag||'')}</span></div>`;}).join('')}</div>`;
 else if(cdxTab==='bosses')h=`<div class="grid">${allBosses().map(b=>{const n=CODEX.bossesKilled[b.key]||0;return`<div class="cd${n?'':' no'}" data-d="boss:${b.key}"><img class="im" data-th="bs:${b.key}${n?'':':L'}" alt=""><em class="${n?'kl':'lk'}">${n?'격파 '+n:'미확인'}</em><b>${n?esc(b.name):'??? 미확인 표적'}</b><span>${n?(ENG[b.key]||'CAPITAL SHIP'):'UNKNOWN SIGNATURE'}</span></div>`;}).join('')}</div>`;
 else if(cdxTab==='sectors')h=`<div class="grid">${Object.entries(SECTORS).map(([k,s])=>{const n=CODEX.sectorsCleared[k]||0,c=s.neb||[0x4060a0,0x203050,0x80a0ff];return`<div class="cd${n?'':' no'}" data-d="sector:${k}"><div class="im sec" style="background:radial-gradient(circle at 30% 40%,${hex(c[0])}aa,transparent 55%),radial-gradient(circle at 72% 62%,${hex(c[2]||c[0])}88,transparent 50%),linear-gradient(160deg,${hex(s.bg||0x02040a)},#02040a)${n?'':';filter:grayscale(.8) brightness(.5)'}"></div><em class="${n?'kl':'lk'}">${n?'클리어 '+n:'미개척'}</em><b>${n?esc(s.name):'??? 미개척 섹터'}</b><span>위험 ${'●'.repeat(Math.min(5,s.risk||1))}</span></div>`;}).join('')}</div>`;
 else{const parts=Object.values(CODEX.parts||{}).reduce((a,v)=>a+v,0),T=save.total||{};const R=[['총 출격',save.runs||0],['총 격추',(T.kills||0).toLocaleString()],['보스 격파',T.bosses||0],['최고 점수',(save.best||0).toLocaleString()],['최고 스테이지',save.bestStage||0],['최대 링 콤보','×'+(save.bestRing||0)],['최다 근접 회피',save.bestNear||0],['보스 부위 파괴',parts],['보유 기체',Object.keys(FRAMES).filter(k=>save.frames[k]).length+' / '+Object.keys(FRAMES).length],['보유 무기',Object.keys(WEAPONS).filter(k=>save.weapons[k]).length+' / '+Object.keys(WEAPONS).length]];
  h=`<div class="rec">${R.map(([a,b])=>`<div><span>${a}</span><b>${b}</b></div>`).join('')}</div>`;}
 $('cdxB').innerHTML=h;fillCdxThumbs();}
function thumbFor(key,w=320,h=240){const[ty,k,l]=key.split(':');if(ty==='fr')return THUMB.get('fr:'+k,()=>buildShip(k,3),{w,h,dir:[1,.5,-1.15]});
 const def=allBosses().find(b=>b.key===k);return THUMB.get('bs:'+k+(l?':L':''),()=>def.build().g,{w,h,dir:[1.1,.62,1.25],lock:!!l});}
function fillCdxThumbs(){$('cdxB').querySelectorAll('img[data-th]').forEach(im=>{const k=im.dataset.th;if(THUMB.cache[k]){im.src=THUMB.cache[k];return;}thumbFor(k).then(u=>{if(u&&im.isConnected)im.src=u;});});}
function wArt(k){const w=WEAPONS[k];if(w.prem&&PREMIUM)return PREMIUM.weaponArt(k);const key='wp:'+k;if(THUMB.cache[key])return THUMB.cache[key];
 const c=document.createElement('canvas');c.width=320;c.height=240;const g=c.getContext('2d'),col=w.col||'#7ff6ff';const bg=g.createRadialGradient(160,128,10,160,128,210);bg.addColorStop(0,'#13233e');bg.addColorStop(1,'#03060e');g.fillStyle=bg;g.fillRect(0,0,320,240);
 g.globalCompositeOperation='lighter';g.shadowColor=col;g.shadowBlur=18;g.strokeStyle=col;g.fillStyle=col;g.lineCap='round';
 const line=(x0,y0,x1,y1,wd)=>{g.lineWidth=wd;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();};
 if(k==='blaster'){for(let i=0;i<7;i++){const a=(i-3)*.12;for(let j=0;j<3;j++){const d=60+j*80;line(40+Math.cos(a)*d,120+Math.sin(a)*d,40+Math.cos(a)*(d+36),120+Math.sin(a)*(d+36),5);}}}
 else if(k==='laser'){line(20,120,310,120,14);g.strokeStyle='#fff';line(20,120,310,120,4);g.strokeStyle=col;line(20,80,310,80,5);line(20,160,310,160,5);}
 else if(k==='plasma'){for(const[x,y,r]of[[100,120,26],[210,100,18],[260,150,14]]){const gr=g.createRadialGradient(x,y,1,x,y,r*1.8);gr.addColorStop(0,'#fff');gr.addColorStop(.35,col);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r*1.8,0,TAU);g.fill();}}
 else if(k==='rail'){for(const y of[90,120,150])line(10,y,312,y,y===120?6:3);g.strokeStyle='#fff';line(10,120,312,120,2);}
 else if(k==='arc'){for(let b=0;b<3;b++){g.lineWidth=b?2:4;g.beginPath();let x=30,y=120;g.moveTo(x,y);while(x<300){x+=rnd(18,34);y=120+rnd(-40,40)*(b?1:.6);g.lineTo(x,y);}g.stroke();}}
 else if(k==='wave'){for(let i=0;i<4;i++){g.lineWidth=8-i*1.5;g.globalAlpha=1-i*.2;g.beginPath();g.arc(20+i*60,120,90,-.6,.6);g.stroke();}g.globalAlpha=1;}
 else if(k==='inferno'){for(let i=0;i<40;i++){const x=rnd(30,280),y=120+rnd(-1,1)*(x-20)*.25,r=rnd(6,18)*(1-x/400);const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'#fff2c0');gr.addColorStop(.4,col);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,TAU);g.fill();}}
 else if(k==='graviton'){g.shadowBlur=30;g.lineWidth=5;g.beginPath();g.arc(170,120,46,0,TAU);g.stroke();g.lineWidth=2;g.beginPath();g.ellipse(170,120,80,22,.3,0,TAU);g.stroke();g.globalCompositeOperation='source-over';g.shadowBlur=0;g.fillStyle='#000';g.beginPath();g.arc(170,120,36,0,TAU);g.fill();}
 else{line(20,120,300,120,8);}
 return THUMB.cache[key]=c.toDataURL('image/png');}
/* ---------- 상세 ---------- */
let LIVE=null;
function bars(rows){return`<div class="st">${rows.map(([n,v,mx,t])=>`<div>${n}<i><b style="width:${Math.min(100,v/mx*100)}%"></b></i><span>${t??v}</span></div>`).join('')}</div>`;}
function openDetail(ty,k){closeDetail();const D=$('cdxD'),W=$('cdxDW');let view='',info='',obj=null,dir=null,live=false;
 if(ty==='frame'){const f=FRAMES[k],own=save.frames[k];live=true;obj=()=>buildShip(k,4);dir=[1,.42,-1.2];
  const how=own?'보유 중':f.prem?`크리스탈 ${f.cost.toLocaleString()}개로 획득`:`코어 ${FRAME_COST[k]}개로 격납고에서 획득`;
  info=`<h3>${esc(f.name)}</h3><div class="en">${frameEN[k]||''}</div><span class="rl${f.prem?' c':''}">${esc(f.role)}</span>${f.prem?'<span class="rl c">◆ CRYSTAL</span>':''}
  <p>${esc(f.desc)}</p>${bars([['실드',f.shield,140],['기동',f.spd,19],['함급',4,4,'Ⅰ–Ⅳ']])}<ul class="ft">${(frameFT[k]||[]).map(t=>`<li class="${f.prem?'v':''}">${esc(t)}</li>`).join('')}<li class="g">${how}</li></ul>
  <div class="act">${own?`<button class="p" data-sel="frame:${k}" type="button">${save.frame===k?'기함으로 사용 중':'기함으로 지정'}</button>`:f.prem?`<button class="p" data-buy="frame:${k}" type="button">◆ 크리스탈로 획득</button>`:'<button data-go="hangar" type="button">격납고로 이동</button>'}<button data-back type="button">목록</button></div>`;}
 else if(ty==='weapon'){const w=WEAPONS[k],Dd=WD[k]||{st:[3,3,3,3]},own=save.weapons[k];view=`<img src="${wArt(k)}" alt="">`;
  info=`<h3>${esc(w.name)}</h3><div class="en">${k.toUpperCase()} · PRIMARY WEAPON</div><span class="rl${w.prem?' c':''}">${esc(Dd.tag||'')}</span>
  <p>${esc(w.desc)}</p>${bars([['피해',Dd.st[0],5],['연사',Dd.st[1],5],['사거리',Dd.st[2],5],['범위',Dd.st[3],5]])}
  <ul class="ft"><li>${esc(Dd.sp||'')}</li><li class="g">전설 각성 (Lv 10): ${esc(Dd.leg||'')} — ${esc(Dd.legSp||'')}</li><li class="${own?'':'g'}">${own?'보유 중':w.prem?`크리스탈 ${w.crys.toLocaleString()}개로 획득`:`${w.cost.toLocaleString()} 크레딧으로 획득`}</li></ul>
  <div class="act">${own?`<button class="p" data-sel="weapon:${k}" type="button">${save.weapon===k?'장착 중':'주무기로 장착'}</button>`:w.prem?`<button class="p" data-buy="weapon:${k}" type="button">◆ 크리스탈로 획득</button>`:'<button data-go="hangar" type="button">격납고로 이동</button>'}<button data-back type="button">목록</button></div>`;}
 else if(ty==='boss'){const b=allBosses().find(x=>x.key===k),n=CODEX.bossesKilled[k]||0;live=!!n;dir=[1.1,.55,1.25];
  if(n)obj=()=>b.build().g;else{view='<img alt="">';thumbFor('bs:'+k+':L',560,400).then(u=>{const im=W.querySelector('.view img');if(im)im.src=u;});}
  const pats=(PATLIST[k]||[]).filter((v,i,a)=>a.indexOf(v)===i).length,parts=(()=>{try{return 0;}catch(e){return 0;}})();
  info=n?`<h3>${esc(b.name)}</h3><div class="en">${ENG[k]||'CAPITAL SHIP'}</div><span class="rl">보스</span><span class="rl" style="color:#ffd27a;border-color:rgba(255,210,120,.4);background:rgba(255,210,120,.1)">격파 ${n}회</span>
  <p>${esc(b.sub||b.desc||'거대 함선 · 부위 파괴로 약점을 노출시키세요')}</p>${bars([['기본 HP',b.hp||1000,2400,(b.hp||'?').toLocaleString()],['공격 패턴',pats,10,pats+'종']])}
  <ul class="ft"><li>포대·부위를 먼저 부수면 코어 약점이 드러나요</li><li>스테이지가 오를수록, 실드가 넉넉할수록 더 강해져요</li><li class="g">격파 보상: 크레딧 · 코어 · 첫 격파 크리스탈 30</li></ul><div class="act"><button data-back type="button">목록</button></div>`
  :`<h3>??? 미확인 표적</h3><div class="en">UNKNOWN SIGNATURE</div><p>아직 교전 기록이 없는 거대 함선입니다. 격파하면 상세 정보와 3D 기록이 해금되고 크리스탈 30개를 받아요.</p><div class="act"><button data-back type="button">목록</button></div>`;}
 else if(ty==='sector'){const s=SECTORS[k],n=CODEX.sectorsCleared[k]||0,c=s.neb||[0x4060a0,0x203050,0x80a0ff];
  view=`<div style="aspect-ratio:7/5;background:radial-gradient(circle at 30% 40%,${hex(c[0])}cc,transparent 55%),radial-gradient(circle at 72% 62%,${hex(c[2]||c[0])}aa,transparent 50%),linear-gradient(160deg,${hex(s.bg||0x02040a)},#02040a)${n?'':';filter:grayscale(.8) brightness(.5)'}"></div>`;
  const boss=s.bossKey&&allBosses().find(b=>b.key===s.bossKey);
  info=n?`<h3>${esc(s.name)}</h3><div class="en">SECTOR · ${k.toUpperCase()}</div><span class="rl">위험 ${'●'.repeat(Math.min(5,s.risk||1))}</span><span class="rl" style="color:#ffd27a">클리어 ${n}회</span><p>${esc(s.desc||'')}</p><ul class="ft"><li class="g">${esc(s.reward||'')}</li>${boss?`<li>섹터 보스: ${esc(CODEX.bossesKilled[boss.key]?boss.name:'??? 미확인')}</li>`:''}</ul><div class="act"><button data-back type="button">목록</button></div>`
  :`<h3>??? 미개척 섹터</h3><div class="en">UNCHARTED</div><p>항로 선택에서 이 섹터를 고르고 클리어하면 기록이 해금돼요.</p><div class="act"><button data-back type="button">목록</button></div>`;}
 const pv=(ty==='frame'&&FRAMES[k].prem)||(ty==='weapon'&&WEAPONS[k].prem);
 W.innerHTML=`<div class="view${pv?' pv':''}">${live?'<canvas width="560" height="400"></canvas>':view}<div class="grd"></div><div class="cn">${live?'◉ LIVE HOLOGRAM · 드래그로 회전':'ARCHIVE'}</div></div><div class="info">${info}</div>`;D.classList.add('on');D.scrollTop=0;
 if(live&&obj){try{const n0=scene.children.length;const o=obj();for(let i=scene.children.length-1;i>=n0;i--)scene.remove(scene.children[i]);
   const box=meshBox(o),c=box.getCenter(new THREE.Vector3());o.position.sub(c);const piv=new THREE.Group();piv.add(o);
   const cv=W.querySelector('canvas');LIVE={piv,cv,o,ry:0,vy:.5,drag:null,first:true,dir,boss:ty==='boss'};
   cv.addEventListener('pointerdown',e=>{LIVE.drag=e.clientX;LIVE.vy=0;cv.setPointerCapture(e.pointerId);});cv.addEventListener('pointermove',e=>{if(LIVE&&LIVE.drag!=null){LIVE.ry+=(e.clientX-LIVE.drag)*.012;LIVE.drag=e.clientX;}});
   cv.addEventListener('pointerup',()=>{if(LIVE){LIVE.drag=null;LIVE.vy=.5;}});liveTick();}catch(e){console.warn('live',e);}}}
function liveTick(){if(!LIVE)return;const L=LIVE;requestAnimationFrame(liveTick);if(!L.cv.isConnected){closeDetail();return;}
 const now=performance.now(),dt=Math.min(.05,(now-(L.t0||now))/1000);L.t0=now;L.ry+=L.vy*dt;L.piv.rotation.y=L.ry;L.piv.rotation.x=Math.sin(now*.0006)*.06;
 if(L.boss&&L.o)L.o.traverse(x=>{if(x.userData&&x.userData.spin)x.rotation.z+=dt*x.userData.spin;});
 if(typeof animPrem==='function'&&!$('cdx').classList.contains('on'))return;
 try{THUMB.draw(L.piv,560,400,{out:L.cv,ss:1.5,keepCam:!L.first,dir:L.dir});L.first=false;}catch(e){console.warn(e);closeDetail();}}
function closeDetail(){if(LIVE){try{disposeThumb(LIVE.piv);}catch(e){}LIVE=null;}const D=$('cdxD');if(D)D.classList.remove('on');}
function cdxClick(e){const t=e.target.closest('[data-close],[data-tab],[data-d],[data-back],[data-sel],[data-buy],[data-go]');if(!t)return;SFX.click&&SFX.click();
 if(t.dataset.close!==undefined)return closeCdx();if(t.dataset.back!==undefined)return closeDetail();
 if(t.dataset.tab){cdxTab=t.dataset.tab;renderCdx();return;}
 if(t.dataset.d){const[ty,k]=t.dataset.d.split(':');openDetail(ty,k);return;}
 if(t.dataset.sel){const[ty,k]=t.dataset.sel.split(':');if(ty==='frame')save.frame=k;else save.weapon=k;persist();refreshMeta();SFX.good&&SFX.good();toast(ty==='frame'?`기함 지정 · ${FRAMES[k].name}`:`주무기 장착 · ${WEAPONS[k].name}`);openDetail(ty,k);return;}
 if(t.dataset.buy){const[ty,k]=t.dataset.buy.split(':');PREMIUM.buyDialog(ty,k,()=>{renderCdx();openDetail(ty,k);});return;}
 if(t.dataset.go==='hangar'){closeCdx();state='hangar';showScreen('hangar');}}
addEventListener('keydown',e=>{if(e.code!=='Escape'||!$('cdx').classList.contains('on')||$('shopM').classList.contains('on'))return;if($('cdxD').classList.contains('on'))closeDetail();else closeCdx();});
/* 보스 첫 격파 크리스탈 */
{const _ca=codexAdd;codexAdd=function(cat,key){const first=run&&!run.test&&cat==='bossesKilled'&&!(CODEX.bossesKilled&&CODEX.bossesKilled[key]);const r=_ca.apply(this,arguments);
 if(first){const b=allBosses().find(x=>x.key===key);setTimeout(()=>addCrystals(30,'첫 격파 · '+(b?b.name:'보스')),1200);}return r;};}
/* 프리미엄 썸네일 미리 굽기 (타이틀 대기 중) */
setTimeout(()=>{PREM_FR.forEach(k=>PREMIUM.frameThumb(k));},4000);
window.__armada.codex={openDetail,closeDetail,renderCdx,thumbFor};
