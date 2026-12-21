/* 오버드라이브 아마다 v18.6 — 메뉴 번호 정리 · 크리스탈(유료 재화) · 상점 · 광고 제거
   · 메뉴: START / 01 격납고 / 02 작전 임무 / 03 조작법 / 04 보급 상자 / 05 전투 도감 / 06 상점
   · 결제는 PAY.request() 한 곳으로 모음 — 지금은 개발용 테스트 결제(실제 청구 없음), 스팀 출시 시 Steamworks 결제로 교체 */
'use strict';
save.crystals=save.crystals||0;save.cup=save.cup||{};save.adFree=!!save.adFree;save.buys=save.buys||{};
if(!save.cryWelcome){save.cryWelcome=1;save.crystals+=100;persist();}
let cryN=0;const CRY_SVG=(s=14)=>{const id="cyg"+(++cryN);return`<svg class="cryI" width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9fdff"/><stop offset=".45" stop-color="#7fe4ff"/><stop offset="1" stop-color="#b48cff"/></linearGradient></defs><path d="M12 1.5 21 8.6 12 22.5 3 8.6Z" fill="url(#${id})"/><path d="M3 8.6h18M12 1.5 8 8.6l4 13.9 4-13.9z" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width=".9"/></svg>`;};
const fmtW=n=>'₩'+n.toLocaleString();
function addCrystals(n,why){save.crystals=Math.max(0,(save.crystals||0)+n);persist();updCry();if(n>0&&why)toast(`크리스탈 +${n.toLocaleString()} · ${why}`);}
function updCry(){document.querySelectorAll('.cryN').forEach(e=>e.textContent=(save.crystals||0).toLocaleString());}

/* ================= 결제 연결 지점 ================= */
const PAY={mode:'test',
 /* 스팀 출시 시: ISteamMicroTxn(InitTxn → 오버레이 승인 → FinalizeTxn) 결과로 cb(true) 호출 */
 request(item,cb){shopConfirm(item,cb);}};

/* ================= 상품 ================= */
const SHOP_PACKS=[
 {id:'cry120',kind:'cry',n:120,b:0,price:1200,name:'크리스탈 한 줌'},
 {id:'cry650',kind:'cry',n:600,b:50,price:5900,name:'크리스탈 주머니'},
 {id:'cry1400',kind:'cry',n:1200,b:200,price:11000,name:'크리스탈 상자',tag:'인기'},
 {id:'cry3000',kind:'cry',n:2400,b:600,price:22000,name:'크리스탈 금고'},
 {id:'cry8000',kind:'cry',n:6000,b:2000,price:55000,name:'크리스탈 보물고',tag:'최고 가치'},
];
const SHOP_SPECIAL=[
 {id:'adfree',kind:'adfree',price:4400,name:'광고 제거',desc:'스테이지 사이 전면 광고 완전 제거\n부활 · 크레딧 2배 · 보급 상자 보상은 광고 없이 즉시',bonus:'보너스 크리스탈 200',once:true},
 {id:'starter',kind:'starter',price:6600,name:'지휘관 스타터 팩',desc:'크리스탈 800 · 크레딧 20,000 · 코어 3',bonus:'1회 한정 · 약 260% 가치',once:true},
];
const SHOP_EXCH=[
 {id:'ex_cr',cost:60,name:'크레딧 5,000',f:()=>{save.credits+=5000*2;}},   /* economy33의 획득량 ½ 보정 상쇄 */
 {id:'ex_co',cost:150,name:'코어 1',f:()=>{save.cores+=1;}},
];
function grant(item){
 if(item.kind==='cry')addCrystals(item.n+item.b,item.name);
 else if(item.kind==='adfree'){save.adFree=true;save.crystals+=200;}
 else if(item.kind==='starter'){save.crystals+=800;save.credits+=40000;save.cores+=3;}
 if(item.once)save.buys[item.id]=1;persist();updCry();refreshMeta();}

/* ================= 스타일 ================= */
{const st=document.createElement('style');st.textContent=`
.cryI{display:inline-block;vertical-align:-2px;filter:drop-shadow(0 0 4px rgba(120,220,255,.6))}
#tCry{position:absolute;top:14px;right:14px;z-index:5;display:flex;align-items:center;gap:6px;padding:6px 8px 6px 10px;border:1px solid rgba(140,220,255,.35);background:linear-gradient(90deg,rgba(20,40,70,.75),rgba(40,20,70,.7));border-radius:20px;color:#eafcff;font:700 14px "Chakra Petch",sans-serif;cursor:pointer;box-shadow:0 0 16px rgba(120,160,255,.25)}
#tCry .pl{width:18px;height:18px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,#7fe4ff,#b48cff);color:#071225;font:900 14px system-ui;line-height:1}
.t-item.shop .l{background:linear-gradient(90deg,#bff6ff,#d2b6ff,#ffe2a0);-webkit-background-clip:text;background-clip:text;color:transparent}
.t-item.shop{border-left-color:rgba(190,150,255,.7)!important;background:linear-gradient(90deg,rgba(60,30,110,.35),rgba(4,10,24,.55))!important;overflow:hidden}
.t-item.shop::after{content:"";position:absolute;inset:0;background:linear-gradient(105deg,transparent 35%,rgba(255,255,255,.14) 50%,transparent 65%);transform:translateX(-120%);animation:shSh 3.6s ease-in-out infinite}
@keyframes shSh{0%,60%{transform:translateX(-120%)}100%{transform:translateX(120%)}}
#shopP{position:fixed;inset:0;z-index:62;display:none;background:radial-gradient(ellipse at 50% 0%,rgba(80,40,140,.5),rgba(4,4,14,0) 60%),#04050f;color:#e6f2ff;font-family:"Noto Sans KR",system-ui,sans-serif;overflow:auto}
#shopP.on{display:block}
#shopP .wrap{max-width:720px;margin:0 auto;padding:18px 16px 40px}
#shopP .hd{display:flex;align-items:center;justify-content:space-between;gap:10px;position:sticky;top:0;padding:10px 0 12px;background:linear-gradient(180deg,rgba(6,6,18,.96),rgba(6,6,18,.8));z-index:2;backdrop-filter:blur(6px)}
#shopP h2{margin:0;font:800 24px "Noto Sans KR",sans-serif;letter-spacing:.06em}#shopP h2 small{display:block;font:600 10px "Chakra Petch",monospace;letter-spacing:.32em;color:#9a8cc8}
#shopP .bal{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end}
#shopP .bal span{padding:6px 10px;border:1px solid rgba(140,200,255,.25);background:rgba(10,20,40,.7);font:700 13px "Chakra Petch",sans-serif;border-radius:16px}
#shopP .bal .c{border-color:rgba(180,140,255,.5);background:linear-gradient(90deg,rgba(30,50,90,.8),rgba(50,25,90,.8))}
#shopP h4{margin:22px 0 10px;font:700 12px "Chakra Petch",monospace;letter-spacing:.28em;color:#a8b8ff;display:flex;align-items:center;gap:10px}#shopP h4::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,rgba(160,140,255,.4),transparent)}
#shopP .sp{display:grid;grid-template-columns:1fr 1fr;gap:10px}
#shopP .card{position:relative;padding:16px 14px 14px;border:1px solid rgba(160,140,255,.35);background:linear-gradient(160deg,rgba(40,25,80,.75),rgba(8,12,30,.9));border-radius:12px;overflow:hidden;cursor:pointer;transition:transform .15s,border-color .15s}
#shopP .card:hover{transform:translateY(-2px);border-color:rgba(200,180,255,.8)}
#shopP .card.ad{background:linear-gradient(160deg,rgba(80,60,20,.7),rgba(20,14,8,.92));border-color:rgba(255,210,120,.45)}
#shopP .card b{display:block;font:800 17px "Noto Sans KR",sans-serif}#shopP .card p{margin:6px 0 8px;white-space:pre-line;font-size:12px;color:#b9c4e0;line-height:1.45}
#shopP .card .bn{font-size:11px;color:#ffd27a;font-weight:700}#shopP .card.done{opacity:.55;cursor:default}
#shopP .pr{margin-top:10px;display:block;text-align:center;padding:9px;border-radius:8px;background:linear-gradient(90deg,#46d8ff,#9a7cff);color:#060a18;font:800 14px "Chakra Petch","Noto Sans KR",sans-serif}
#shopP .card.ad .pr{background:linear-gradient(90deg,#ffd27a,#ff9a50)}
#shopP .tag{position:absolute;top:10px;right:-28px;transform:rotate(35deg);background:#ff4a7a;color:#fff;font:800 10px system-ui;padding:3px 32px;letter-spacing:.06em}
#shopP .cg{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px}
#shopP .ck{position:relative;padding:14px 10px 10px;text-align:center;border:1px solid rgba(130,200,255,.28);background:radial-gradient(circle at 50% 30%,rgba(120,200,255,.18),rgba(8,12,30,.92) 70%);border-radius:12px;cursor:pointer;overflow:hidden;transition:transform .15s}
#shopP .ck:hover{transform:translateY(-2px)}
#shopP .ck .gem{height:62px;display:grid;place-items:center}#shopP .ck .gem .cryI{filter:drop-shadow(0 0 12px rgba(140,200,255,.8))}
#shopP .ck .n{font:800 20px "Chakra Petch",sans-serif}#shopP .ck .bb{font-size:11px;color:#ffd27a;min-height:15px}#shopP .ck .nm{font-size:11px;color:#8ea2c8}
#shopP .ck .pr{margin-top:8px;padding:7px;font-size:13px}
#shopP .gear{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}
#shopP .gr{position:relative;padding:8px;border-radius:12px;background:linear-gradient(160deg,rgba(30,20,60,.9),rgba(6,8,20,.95));cursor:pointer;isolation:isolate}
#shopP .gr::before,.prem-b::before{content:"";position:absolute;inset:0;border-radius:inherit;padding:1px;background:conic-gradient(from var(--pa,0deg),#7fe4ff,#b48cff,#ffd27a,#ff7ab8,#7fe4ff);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;animation:paRot 4s linear infinite;z-index:-1}
@property --pa{syntax:'<angle>';inherits:false;initial-value:0deg}@keyframes paRot{to{--pa:360deg}}
#shopP .gr img,#shopP .gr .wv{width:100%;aspect-ratio:4/3;display:block;border-radius:8px;background:radial-gradient(circle at 50% 55%,rgba(120,100,255,.25),rgba(0,0,0,.4));object-fit:cover}
#shopP .gr b{display:block;margin-top:6px;font:800 14px "Noto Sans KR",sans-serif}#shopP .gr span{display:block;font-size:11px;color:#a9b4d6;min-height:30px;line-height:1.35}
#shopP .gr .pr{padding:6px;font-size:12px;margin-top:6px;color:#060a18;min-height:0}#shopP .gr.own .pr{background:#24304a;color:#8fa4c8}
#shopP .ex{display:grid;grid-template-columns:1fr 1fr;gap:10px}#shopP .ex .ck{padding:12px}
#shopP .note{margin-top:22px;font-size:11px;color:#6f7ea0;line-height:1.6;text-align:center}
#shopP .x{all:unset;cursor:pointer;width:38px;height:38px;border-radius:50%;display:grid;place-items:center;border:1px solid rgba(160,180,255,.35);font:700 18px system-ui;color:#cfe}
#shopM{position:fixed;inset:0;z-index:70;display:none;align-items:center;justify-content:center;background:rgba(0,0,8,.7)}#shopM.on{display:flex}
#shopM .bx{width:min(380px,90vw);padding:22px 20px 18px;border-radius:14px;border:1px solid rgba(170,150,255,.5);background:linear-gradient(170deg,#1a1236,#070a18);color:#e8f0ff;text-align:center;box-shadow:0 0 60px rgba(120,90,255,.35)}
#shopM h3{margin:0 0 6px;font:800 19px "Noto Sans KR",sans-serif}#shopM .ds{font-size:13px;color:#b5c0de;white-space:pre-line;margin-bottom:14px}
#shopM .pp{font:800 26px "Chakra Petch",sans-serif;margin:6px 0 4px}#shopM .tn{font-size:11px;color:#8e9ac0;margin-bottom:16px;line-height:1.5}
#shopM .bt{display:flex;gap:8px}#shopM button{flex:1;padding:12px;border-radius:9px;border:0;font:800 14px "Noto Sans KR",sans-serif;cursor:pointer}
#shopM .ok{background:linear-gradient(90deg,#46d8ff,#9a7cff);color:#060a18}#shopM .no{background:#1c2540;color:#c8d4f0}
#shopM .ok:disabled{opacity:.4;cursor:default}
#shopM.win .bx{animation:winP .5s cubic-bezier(.2,1.6,.4,1)}@keyframes winP{0%{transform:scale(.7);opacity:0}100%{transform:none;opacity:1}}
#shopM .burst{height:90px;display:grid;place-items:center}#shopM .burst .cryI{animation:gemSp 1.4s ease-out}@keyframes gemSp{0%{transform:scale(.2) rotate(-200deg);opacity:0}60%{transform:scale(1.25) rotate(10deg);opacity:1}100%{transform:none}}
@media (max-width:420px){#shopP .sp{grid-template-columns:1fr}#shopP .cg{grid-template-columns:1fr 1fr}#shopP .gear{grid-template-columns:1fr 1fr}}`;document.head.appendChild(st);}

/* ================= 메뉴 번호 · 상점 버튼 · 크리스탈 표시 ================= */
{const nums={btnHangar:'01',btnMissions:'02',btnHelp:'03',btnAdBox:'04',btnCodex:'05'};for(const id in nums){const b=$(id),em=b&&b.querySelector('em');if(em)em.textContent=nums[id];}
 const menu=$('tMenu');const b=document.createElement('button');b.type='button';b.className='t-item rv shop';b.id='btnShop';b.style.animationDelay='1.4s';
 b.innerHTML='<em>06</em><span class="l">상점</span><span class="e">STORE</span><small>크리스탈 · 광고 제거 · 전용 장비</small>';menu.appendChild(b);
 b.addEventListener('click',()=>{SFX.click&&SFX.click();openShop();});
 const T=$('title');const p=document.createElement('div');p.id='tCry';p.innerHTML=`${CRY_SVG(16)}<b class="cryN">0</b><span class="pl">+</span>`;T.appendChild(p);p.addEventListener('click',()=>{SFX.click&&SFX.click();openShop();});
 const w=document.querySelector('#hangar .wallet');if(w)w.insertAdjacentHTML('beforeend',`<span class="chip" style="border-color:rgba(180,140,255,.5)">${CRY_SVG(12)} <b class="cryN">0</b></span>`);}
{const _rm=refreshMeta;refreshMeta=function(){_rm.apply(this,arguments);updCry();if(save.adFree){const t=$('adBoxTxt');if(t&&!$('btnAdBox').disabled)t.textContent='광고 없이 즉시 크레딧 지급';}};}

/* ================= 광고 제거 ================= */
{const _sa=showAd;showAd=function(cb,label){if(save.adFree){if(cb)cb();return;}return _sa.apply(this,arguments);};}
{const _ss=showScreen;showScreen=function(id){const r=_ss.apply(this,arguments);if(save.adFree){if(id==='revive')$('btnReviveAd').textContent='즉시 부활 (광고 제거)';if(id==='over'&&!(run&&run.doubled))$('btnDouble').textContent='크레딧 2배 받기 (광고 제거)';}return r;};}

/* ================= 상점 화면 ================= */
{const p=document.createElement('div');p.id='shopP';document.body.appendChild(p);
 const m=document.createElement('div');m.id='shopM';m.innerHTML='<div class="bx"></div>';document.body.appendChild(m);
 p.addEventListener('click',onShopClick);m.addEventListener('click',e=>{if(e.target===m)closeM();});}
let shopPrevState='title';
function openShop(){shopPrevState=state;renderShop();$('shopP').classList.add('on');$('shopP').scrollTop=0;}
function closeShop(){$('shopP').classList.remove('on');refreshMeta();}
function renderShop(){const S=save;
 const sp=SHOP_SPECIAL.map(it=>{const done=it.once&&S.buys[it.id]||(it.kind==='adfree'&&S.adFree);return`<div class="card${it.kind==='adfree'?' ad':''}${done?' done':''}" data-buy="${it.id}">${it.kind==='starter'?'<span class="tag">한정</span>':''}<b>${it.kind==='adfree'?'🚫 ':'⭐ '}${it.name}</b><p>${it.desc}</p><div class="bn">${it.bonus}</div><span class="pr">${done?'구매 완료':fmtW(it.price)}</span></div>`;}).join('');
 const cg=SHOP_PACKS.map((it,i)=>`<div class="ck" data-buy="${it.id}">${it.tag?`<span class="tag">${it.tag}</span>`:''}<div class="gem">${CRY_SVG(30+i*7)}</div><div class="n">${(it.n+it.b).toLocaleString()}</div><div class="bb">${it.b?`보너스 +${it.b.toLocaleString()}`:''}</div><div class="nm">${it.name}</div><span class="pr">${fmtW(it.price)}</span></div>`).join('');
 const gear=(typeof PREMIUM!=='undefined'?PREMIUM.list():[]).map(g=>`<div class="gr${g.own?' own':''}" data-gear="${g.type}:${g.key}">${g.img?`<img src="${g.img}" alt="">`:`<div class="wv" style="background:${g.bg||''}"></div>`}<b>${g.name}</b><span>${g.short}</span><span class="pr">${g.own?'보유 중':CRY_SVG(12)+' '+g.cost.toLocaleString()}</span></div>`).join('');
 const ex=SHOP_EXCH.map(it=>`<div class="ck" data-ex="${it.id}"><div class="n" style="font-size:16px">${it.name}</div><span class="pr">${CRY_SVG(12)} ${it.cost}</span></div>`).join('');
 $('shopP').innerHTML=`<div class="wrap"><div class="hd"><h2>상점<small>ARMADA STORE</small></h2><div class="bal"><span class="c">${CRY_SVG(14)} <b class="cryN">${S.crystals.toLocaleString()}</b></span><span style="color:#ffd27a">CR ${S.credits.toLocaleString()}</span><button class="x" data-close type="button" aria-label="닫기">✕</button></div></div>
 <h4>특별 상품</h4><div class="sp">${sp}</div>
 <h4>크리스탈 충전</h4><div class="cg">${cg}</div>
 ${gear?`<h4>크리스탈 전용 장비</h4><div class="gear">${gear}</div>`:''}
 <h4>교환소</h4><div class="ex">${ex}</div>
 <div class="note">현재 개발 버전의 결제는 실제 청구가 없는 <b>테스트 결제</b>입니다.<br>스팀 출시 버전에서는 Steam 지갑 결제로 연결됩니다.<br>크리스탈은 첫 보스 격파 등 일부 업적으로도 소량 얻을 수 있어요.</div></div>`;
 if(typeof PREMIUM!=='undefined')PREMIUM.fillThumbs($('shopP'));}
function onShopClick(e){const t=e.target.closest('[data-close],[data-buy],[data-ex],[data-gear]');if(!t)return;SFX.click&&SFX.click();
 if(t.dataset.close!==undefined)return closeShop();
 if(t.dataset.buy){const it=[...SHOP_PACKS,...SHOP_SPECIAL].find(x=>x.id===t.dataset.buy);if(!it)return;if(it.once&&save.buys[it.id]||(it.kind==='adfree'&&save.adFree))return;
  PAY.request(it,ok=>{if(!ok)return;grant(it);SFX.good&&SFX.good();showWin(it);renderShop();});}
 else if(t.dataset.ex){const it=SHOP_EXCH.find(x=>x.id===t.dataset.ex);if(save.crystals<it.cost){toast('크리스탈이 부족해요',true);return;}
  openM(`<h3>${it.name}</h3><div class="ds">크리스탈 ${it.cost}개를 사용해 교환할까요?</div><div class="bt"><button class="no" type="button">취소</button><button class="ok" type="button">교환</button></div>`,()=>{save.crystals-=it.cost;it.f();persist();updCry();refreshMeta();SFX.pickup&&SFX.pickup();toast(`${it.name} 교환 완료`);renderShop();});}
 else if(t.dataset.gear&&typeof PREMIUM!=='undefined'){const[ty,k]=t.dataset.gear.split(':');PREMIUM.buyDialog(ty,k,()=>renderShop());}}
function openM(html,ok){const m=$('shopM');m.className='on';m.querySelector('.bx').innerHTML=html;const o=m.querySelector('.ok'),n=m.querySelector('.no');if(n)n.onclick=()=>{SFX.click&&SFX.click();closeM();};if(o)o.onclick=()=>{closeM();ok&&ok();};}
function closeM(){$('shopM').className='';}
function shopConfirm(it,cb){const what=it.kind==='cry'?`크리스탈 ${(it.n+it.b).toLocaleString()}개${it.b?`\n(기본 ${it.n.toLocaleString()} + 보너스 ${it.b.toLocaleString()})`:''}`:it.desc;
 openM(`<h3>${it.name}</h3><div class="ds">${what}</div><div class="pp">${fmtW(it.price)}</div><div class="tn">테스트 결제 · 실제로 청구되지 않습니다</div><div class="bt"><button class="no" type="button">취소</button><button class="ok" type="button">구매</button></div>`,()=>cb(true));}
function showWin(it){const m=$('shopM');m.className='on win';const amt=it.kind==='cry'?`크리스탈 ${(it.n+it.b).toLocaleString()}개`:it.kind==='adfree'?'광고 제거 완료 · 크리스탈 200개':'스타터 팩 지급 완료';
 m.querySelector('.bx').innerHTML=`<div class="burst">${CRY_SVG(64)}</div><h3>구매 완료</h3><div class="ds">${amt}</div><div class="bt"><button class="ok" type="button">확인</button></div>`;m.querySelector('.ok').onclick=()=>{SFX.click&&SFX.click();closeM();};}
addEventListener('keydown',e=>{if(e.code==='Escape'){if($('shopM').classList.contains('on'))closeM();else if($('shopP').classList.contains('on'))closeShop();}});
updCry();
window.__armada.shop={openShop,closeShop,addCrystals,grant,PAY,SHOP_PACKS,SHOP_SPECIAL};
