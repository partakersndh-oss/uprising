/* v31.5 — 격납고 강화 안내 · 윙맨 강화 잠금 · 크리스탈 설계 보강 · 아마다 패스 · 유료 기체 · 크리스탈 전용 무기
   1) 영구 강화의 네 갈래(크레딧 / 크리스탈 / 테오 / 마야)를 눈에 띄게 하고, 처음 들어오면 루나가 안내
   2) 테오 · 마야 강화는 그 윙맨과 한 번 출격한 뒤에 열림
   3) 크리스탈 강화: 시그니처 모듈 3종 · 공명 단계(누적 보상) · 오늘의 특가 · 추천 표시
   4) 아마다 패스(30일): 즉시 300 + 매일 40 · 강화 10% 할인 · 크레딧 +20% · 전면 광고 없음
   5) 유료 기체 「아르고스」(무인기 지휘형) · 크리스탈 전용 무기 「하이브 스웜」(자동 추적 요격탄) */
'use strict';
const U=s=>{try{return typeof tr==='function'?tr(s):s;}catch(e){return s;}};
save.px=save.px||{seen:{},guide:0};save.px.seen=save.px.seen||{};
const PX={dm:0,over:0,link:0,res:0};
const pxDay=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();};
const pxDayN=()=>{const d=new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*6e4)/864e5);};

/* ================= 아마다 패스 (기존 「함대 후원 패스」를 확장: save.passEnd 그대로 사용) ================= */
const PASS={days:30,now:300,daily:40};
const passOn=()=>(save.passEnd||0)>Date.now();
const passLeft=()=>passOn()?Math.max(1,Math.ceil((save.passEnd-Date.now())/864e5)):0;
{const _i=iadOK;iadOK=function(){if(passOn())return false;return _i.apply(this,arguments);};}
try{const it=SHOP_SPECIAL.find(x=>x.id==='pass30');if(it){PASS.price=it.price;it.name='아마다 패스 (30일)';
  it.desc='즉시 크리스탈 300 · 매일 크리스탈 40\n크리스탈 강화 10% 할인 · 크레딧 획득 +20%\n스테이지 사이 광고 없음';it.bonus='30일 동안 크리스탈 최대 1,500';
  SHOP_SPECIAL.splice(SHOP_SPECIAL.indexOf(it),1);SHOP_SPECIAL.unshift(it);}}catch(e){}

/* ================= 크리스탈 강화: 시그니처 모듈 ================= */
CUPG.push(
 {k:'cLink',n:'무인기 연계 코어',d:l=>`출격 시 호위 무인기 +${l}기 · 무인기 화력 +${l*15}%`,max:3,c:l=>320+l*220},
 {k:'cOver',n:'임계 과부하',d:l=>`실드가 가득 차 있는 동안 모든 피해 +${l*4}%`,max:3,c:l=>280+l*190},
 {k:'cFlux',n:'결정 환류',d:l=>`보스를 격파할 때마다 크리스탈 +${l}`,max:3,c:l=>400+l*250});
CUP_CAT.unshift({id:'sg',n:'시그니처 모듈',e:'SIGNATURE',col:'#7dffc8',ks:['cLink','cOver','cFlux']});
Object.assign(CUP_IC,{
 cLink:'<path d="M12 4l3 4-3 3-3-3z"/><path d="M5 15l2.2 3L5 20.5 2.8 18zM19 15l2.2 3-2.2 2.5-2.2-2.5z"/><path d="M10.5 10.5L6.5 15M13.5 10.5l4 4.5"/>',
 cOver:'<circle cx="12" cy="12" r="8.5"/><path d="M12 5.5v6.5l4 2.5"/><path d="M12 12l-3 5" opacity=".6"/>',
 cFlux:'<path d="M12 3l6 5.5L12 21 6 8.5z"/><path d="M18.5 15.5a7 7 0 01-13 0" opacity=".65"/><path d="M4.5 13l1 2.5 2.5-1"/>'});
/* 공명 단계: 크리스탈 강화 누적 단계에 따른 영구 보상 */
const RES=[[4,'모든 피해 +2%'],[10,'최대 실드 +5%'],[18,'크레딧 획득 +10%'],[28,'출격 시 폭탄 +1'],[40,'모든 피해 +3% · 최대 실드 +5%']];
const ROM=['0','Ⅰ','Ⅱ','Ⅲ','Ⅳ','Ⅴ'];
const cupTot=()=>CUPG.reduce((a,u)=>a+(save.cup[u.k]||0),0);
const resStage=()=>{const t=cupTot();let r=0;for(const x of RES)if(t>=x[0])r++;return r;};
/* 오늘의 특가 · 패스 할인 */
function dealKey(){const n=CUPG.length;let i=(pxDayN()*7+3)%n;for(let j=0;j<n;j++){const u=CUPG[(i+j)%n];if((save.cup[u.k]||0)<u.max)return u.k;}return null;}
const cupMult=k=>(k===dealKey()?.7:1)*(passOn()?.9:1);
for(const u of CUPG){const c0=u.c;u.c0=c0;u.c=l=>Math.max(1,Math.round(c0(l)*cupMult(u.k)));}

/* ---------- 효과 ---------- */
{const _a=applyCUP;applyCUP=function(){_a.apply(this,arguments);if(!run)return;const L=k=>save.cup[k]||0,r=resStage();PX.res=r;
  PX.dm=(r>=1?.02:0)+(r>=5?.03:0);PX.over=L('cOver')*.04;PX.link=L('cLink')*.15;
  const sh=(r>=2?.05:0)+(r>=5?.05:0);if(sh){P.maxShield=Math.round(P.maxShield*(1+sh));P.shield=P.maxShield;}
  if(r>=4)P.bombs=(P.bombs||0)+1;
  try{if(L('cLink')&&typeof addWing==='function')addWing(L('cLink'));}catch(e){}};}
{const _dt=damageTarget;damageTarget=function(t,dmg){if((PX.dm||PX.over)&&state==='play'){let m=1+PX.dm;if(PX.over&&P.shield>=P.maxShield-.01)m+=PX.over;arguments[1]=dmg*m;}return _dt.apply(this,arguments);};}
{const _fp=firePB;firePB=function(type){if(type==='wg'&&PX.link&&state==='play')arguments[6]=(arguments[6]||0)*(1+PX.link);return _fp.apply(this,arguments);};}
{const _er=endRun;endRun=function(){const add=(resStage()>=3?1:0);save.up.credit=(save.up.credit||0)+add;try{return _er.apply(this,arguments);}finally{save.up.credit-=add;}};}
{const _bd=bossDown;bossDown=function(){const ok=boss&&boss.st==='fight',l=save.cup.cFlux||0;const r=_bd.apply(this,arguments);
  try{if(ok&&l&&run&&!run.test)addCrystals(l,U('결정 환류'));}catch(e){}return r;};}

/* ================= 크리스탈 전용 무기: 하이브 스웜 ================= */
WEAPONS.hive={name:'하이브 스웜',desc:'초소형 무인 요격탄을 연속 사출 · 스스로 적을 추적 · 조준 불필요',cost:Infinity,col:'#7dffc8',prem:true,crys:1300};
WD.hive={tag:'무인 추적형 · 크리스탈',st:[3,5,5,3],sp:'자동 추적 요격탄 · 명중 시 소형 폭발',leg:'레기온 프로토콜',legSp:'2연 사출 + 폭발 범위 확대',c:0x7dffc8};
PREM_WP.push('hive');
PBG.vk=new THREE.OctahedronGeometry(.2);PBG.vk.scale(1,1,2.8);PBM.vk=basicAdd(0xa8ffe0);
Object.assign(WB,{hive:.8});Object.assign(LB,{hive:.62});
function hiveTarget(x,y,z){let best=null,bd=1e9;for(const t of targetsList()){const p=tpos(t);if(p.z>z+2||p.z<-170)continue;const d=Math.hypot(p.x-x,p.y-y)+Math.abs(p.z-z)*.12;if(d<bd){bd=d;best=t;}}return best;}
FIRE.hive=function(s,d,m){s.t-=d;if(s.t>0)return;const L=LV(s),x=P.x,y=P.y;s.t=Math.max(.085,.17-L*.006);s.sd=-(s.sd||1);
 const dmg=(2.2+L*.52)*TB()*LM(s)*m;
 const shot=sd=>{const b=firePB('vk',x+sd*1.3,y+.1,-1.2,sd*rnd(5,10),rnd(-2,3),dmg,0,-135);if(!b)return;b.tg=null;b.hv=1;
  b.onHit=(t,hx,hy,hz)=>{ring(hx,hy,hz,s.leg?.7:.45,0x7dffc8,.25);for(let i=0;i<(lowQ?3:6);i++)sparks.spawn(hx,hy,hz,rnd(-8,8),rnd(-8,8),rnd(-6,6),.5,2,1.4,.25,.5,1.5);
   const R=s.leg?3.6:2.3;for(const u of targetsList()){if(u===t)continue;const q=tpos(u);if(Math.hypot(q.x-hx,q.y-hy,q.z-hz)<R)damageTarget(u,dmg*.3,q.x,q.y,q.z,true);}};};
 shot(s.sd);if(s.leg||L>=7)shot(-s.sd);
 if(throttle('hvs',80))vo('triangle',1500,2300,.05,.02,{pan:panX(x)});};
function hiveTick(d){let n=0;for(const b of pbs){if(!b.on||b.type!=='vk'||!b.hv)continue;const p=b.m.position;
  if(!b.tg||!b.tg.alive)b.tg=hiveTarget(p.x,p.y,p.z);
  if(b.tg){const q=tpos(b.tg),k=Math.min(1,d*7);b.vx+=(Math.max(-55,Math.min(55,(q.x-p.x)*6))-b.vx)*k;b.vy+=(Math.max(-55,Math.min(55,(q.y-p.y)*6))-b.vy)*k;}
  if(++n<24&&Math.random()<.5)sparks.spawn(p.x,p.y,p.z+.8,rnd(-1,1),rnd(-1,1),rnd(6,12),.4,1.8,1.2,.14,.3,1);}}
{const _fp=firePB;firePB=function(type){const b=_fp.apply(this,arguments);if(b&&type!=='vk')b.hv=0;return b;};}
(function(){const mk=(W,H)=>{const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
  const bg=g.createRadialGradient(W*.5,H*.55,8,W*.5,H*.55,W*.7);bg.addColorStop(0,'#0f3a34');bg.addColorStop(1,'#03070c');g.fillStyle=bg;g.fillRect(0,0,W,H);g.globalCompositeOperation='lighter';
  let sd=7;const r=()=>(sd=(sd*1664525+1013904223)>>>0)/4294967296;
  for(let i=0;i<9;i++){const y0=H*.5,x0=W*.1,x1=W*(.62+r()*.33),y1=H*(.12+r()*.76),cx=W*(.3+r()*.2),cy=y0+(y1-y0)*(r()*1.6-.3);
   g.strokeStyle='rgba(125,255,200,.55)';g.shadowColor='#7dffc8';g.shadowBlur=W/30;g.lineWidth=W/200;g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo(cx,cy,x1,y1);g.stroke();
   g.fillStyle='#eafff6';g.beginPath();g.moveTo(x1+W*.03,y1);g.lineTo(x1,y1-H*.02);g.lineTo(x1-W*.012,y1);g.lineTo(x1,y1+H*.02);g.closePath();g.fill();}
  g.fillStyle='#ffffff';g.shadowBlur=W/14;g.beginPath();g.arc(W*.1,H*.5,W*.022,0,Math.PI*2);g.fill();return c.toDataURL('image/png');};
 try{THUMB.cache['wp:hive']=mk(320,240);THUMB.cache['wpHD:hive']=mk(480,300);}catch(e){}})();

/* ================= 유료 기체: 아르고스 ================= */
const ARGUS_PRICE=9900;
FRAMES.argus={name:'아르고스',role:'무인기 지휘형',desc:'전용 연계 무인기 2기가 자동 조준 사격 · 요격 펄스로 주변 탄 제거',spd:17.5,shield:120,hull:0xe6f4f2,dark:0x12323a,accent:0x7dffc8,prem:true,cash:ARGUS_PRICE,cost:Infinity,base:'phantom',
 tint:0xc8fff0,ability:'연계 편대: 전용 무인기 2기가 가장 가까운 적을 자동 사격 · 12초마다 요격 펄스가 주변 적 탄을 지움'};
FRAME_COST.argus=Infinity;
{let AM=null;const am=w=>{AM=AM||{};const k=w?'w':'m';return AM[k]||(AM[k]={H:iriMat(0xeef8f6,{em:0x60ffd0,ei:.9,tint:0xbffff0,ii:w?.5:.7,ip:3,m:.6,r:.26}),D:iriMat(0x10303a,{em:0x30c8b0,ei:1.5,tint:0x60fff0,ii:.45,m:.9,r:.3}),T:glowM(0x9dffe0,3.2),acc:0x7dffc8});};
 SHIP_EXT.argus=function(t,w){const base='phantom',k=base+(w?'w':''),old=shipMats[k];shipMats[k]=am(w);NODEC=true;let g;
  try{g=buildShip(base,t,w);}finally{NODEC=false;if(old)shipMats[k]=old;else delete shipMats[k];}g.userData.frame='argus';
  try{if(!w){const s=1/g.scale.x;for(const sd of[-1,1]){const o=new THREE.Mesh(new THREE.OctahedronGeometry(.34*s),basicAdd(0x9dffe0,1));o.scale.set(1,.6,2.2);o.position.set(sd*2.3*s,.35*s,.6*s);g.add(o);}}}catch(e){}return g;};}
const ARG={d:[],ft:0};
function argMk(){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.OctahedronGeometry(.42),hullMat(0xe6f4f2,TX_SHIP,{em:0x60ffd0,ei:1.2,m:.7,r:.3}));b.scale.set(1,.55,2.4);g.add(b);
 const w=new THREE.Mesh(new THREE.BoxGeometry(1.5,.05,.45),basicAdd(0x7dffc8,.9));w.position.z=.25;g.add(w);const gl=glow(0x7dffc8,1.6,.55,true);gl.position.z=.9;g.add(gl);g.visible=false;scene.add(g);return g;}
function argTick(d,play){const on=play&&run&&P.alive&&P.frame==='argus';
 if(!on){for(const g of ARG.d)g.visible=false;return;}
 while(ARG.d.length<2)ARG.d.push(argMk());
 ARG.d.forEach((g,i)=>{const sd=i?1:-1,tx=P.x+sd*3.3,ty=P.y+.7+Math.sin(clock*2.4+i*2)*.25;if(!g.visible){g.visible=true;g.position.set(tx,ty,1.4);}
  const k=Math.min(1,d*9);g.position.x+=(tx-g.position.x)*k;g.position.y+=(ty-g.position.y)*k;g.position.z=1.4;g.rotation.z=(tx-g.position.x)*-.25;});
 ARG.ft-=d;if(ARG.ft<=0){ARG.ft=.2;const dmg=(.85+(P.wlv||1)*.15)*TB();
  for(const g of ARG.d){const p=g.position,t=hiveTarget(p.x,p.y,p.z);let vx=0,vy=0;if(t){const q=tpos(t),tm=Math.max(.05,(p.z-q.z)/250);vx=Math.max(-70,Math.min(70,(q.x-p.x)/tm));vy=Math.max(-70,Math.min(70,(q.y-p.y)/tm));}
   firePB('sn',p.x,p.y,p.z-1.2,vx,vy,dmg,0,-250);}}
 P.argT=(P.argT===undefined?6:P.argT)-d;
 if(P.argT<=0){let near=false;for(const b of ebs){if(!b.on)continue;const q=b.s.position;if(Math.abs(q.z)<7&&Math.hypot(q.x-P.x,q.y-P.y)<5.5){near=true;break;}}
  if(near){P.argT=12;const R=8.5;for(const b of ebs)if(b.on&&Math.hypot(b.s.position.x-P.x,b.s.position.y-P.y,b.s.position.z)<R){b.on=false;b.s.visible=false;}
   for(let k=0;k<3;k++)ring(P.x,P.y,0,1.2+k*1.1,k%2?0xffffff:0x7dffc8,.4+k*.12);flare(P.x,P.y,0,18,0x7dffc8,.35);
   try{vo('sine',500,1500,.3,.05,{rev:.4});if(typeof pop==='function')pop(P.x,P.y+2.2,0,U('요격 펄스'),'#7dffc8');}catch(e){}}}}
{const _nr=newRun;newRun=function(){const r=_nr.apply(this,arguments);P.argT=6;ARG.ft=0;return r;};}
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex.apply(this,arguments);try{if(play&&d>0)hiveTick(d);argTick(d,play);}catch(e){}};}
for(const[id,k,src]of[['tFrame','argus',FRAMES],['tWeapon','hive',WEAPONS],['tWeapon2','hive',WEAPONS]]){const s=$(id);if(!s||s.querySelector(`option[value="${k}"]`))continue;const o=document.createElement('option');o.value=k;o.textContent='◆ '+src[k].name;s.appendChild(o);}

/* ================= 상점: 패스 · 유료 기체 ================= */
SHOP_SPECIAL.splice(1,0,
 {id:'ship_argus',kind:'ship',fr:'argus',price:ARGUS_PRICE,name:'아르고스 · 무인기 지휘형 기체',desc:'사관학교 수석에게만 배정되던 무인기 연계기의 지휘관 사양\n전용 무인기 2기 자동 사격 · 12초마다 요격 펄스',bonus:'영구 소장 · 보너스 크리스탈 200',once:true});
{const _g=grant;grant=function(item){
  if(item.kind==='ship'){save.frames[item.fr]=1;save.frame=item.fr;save.crystals=(save.crystals||0)+200;}
  return _g.apply(this,arguments);};}
{const _w=showWin;showWin=function(it){_w.apply(this,arguments);try{const d=$('shopM').querySelector('.ds');if(!d)return;
  if(it.kind==='ship')d.textContent=U('아르고스 획득')+' · '+U('기함으로 지정했어요');}catch(e){}};}
{const st=document.createElement('style');st.textContent=`
#shopP .card.pxPass{background:linear-gradient(150deg,rgba(20,70,90,.85),rgba(40,22,90,.9) 60%,rgba(90,60,20,.6));border-color:rgba(140,240,255,.7);box-shadow:0 0 22px rgba(120,200,255,.22)}
#shopP .card.pxPass .pxDay{display:flex;gap:6px;margin:8px 0 2px}#shopP .card.pxPass .pxDay span{flex:1;text-align:center;padding:6px 4px;border-radius:8px;background:rgba(255,255,255,.07);font:700 11px "Noto Sans KR",sans-serif;color:#cfe6ff}
#shopP .card.pxPass .pxDay span b{display:block;font:800 17px "Chakra Petch",sans-serif;color:#fff}
#shopP .card.pxPass.act{border-color:#ffd27a}#shopP .card.pxShip{background:linear-gradient(150deg,rgba(14,60,56,.9),rgba(8,14,30,.92));border-color:rgba(125,255,200,.6)}
#shopP .card.pxShip img{display:block;width:100%;aspect-ratio:16/8;object-fit:cover;border-radius:8px;margin-bottom:8px;background:radial-gradient(circle at 50% 55%,rgba(125,255,200,.3),rgba(0,0,0,.35))}`;document.head.appendChild(st);}
{const _rs=renderShop;renderShop=function(){_rs.apply(this,arguments);try{const sp=$('shopP');
  const pc=sp.querySelector('[data-buy="pass30"]');if(pc){pc.classList.add('pxPass');const b=pc.querySelector('b');if(b)b.textContent=U('아마다 패스 (30일)');
   const bn=pc.querySelector('.bn');if(bn)bn.insertAdjacentHTML('beforebegin',`<div class="pxDay"><span><b>${PASS.now}</b>${U('즉시')}</span><span><b>${PASS.daily}</b>${U('매일')}</span><span><b>-10%</b>${U('강화 할인')}</span><span><b>+20%</b>${U('크레딧')}</span></div>`);
   if(passOn()){pc.classList.add('act');const pr=pc.querySelector('.pr');if(pr)pr.textContent=U('이용 중')+' · '+U(passLeft()+'일 남음')+' · '+U('연장')+' '+fmtW(PASS.price);}}
  const sc=sp.querySelector('[data-buy="ship_argus"]');if(sc){sc.classList.add('pxShip');const b=sc.querySelector('b');if(b)b.textContent=U('아르고스 · 무인기 지휘형 기체');
   if(!sc.querySelector('img')){const im=document.createElement('img');im.alt='';sc.prepend(im);(typeof shipShot==='function'?shipShot('argus'):frameThumb('argus')).then(u=>{if(u)im.src=u;});}}
 }catch(e){console.warn('px shop',e);}};}

/* ================= 격납고: 기체 · 무기 쇼룸 ================= */
function argusBuy(cb){const it=SHOP_SPECIAL.find(x=>x.id==='ship_argus');if(!it||save.frames.argus)return;PAY.request(it,ok=>{if(!ok)return;grant(it);SFX.good&&SFX.good();showWin(it);refreshMeta();cb&&cb();});}
{const _sr=renderShowroom;renderShowroom=function(tab){_sr.apply(this,arguments);try{if(tab!=='frames')return;const el=$('hgBody');
  const th=el.querySelector('[data-hsel="argus"] small.cr');if(th)th.textContent=fmtW(ARGUS_PRICE);
  if(HGS.frames!=='argus')return;const rl=el.querySelector('.hgInfo .rl');if(rl)rl.textContent=U('무인기 지휘형')+' · ★ '+U('프리미엄 기체');
  if(!save.frames.argus){const act=el.querySelector('.hgAct');if(act)act.innerHTML=`<button type="button" class="cry" data-act="cashbuy">${fmtW(ARGUS_PRICE)} · ${U('구매')}</button>`;}
 }catch(e){console.warn('px showroom',e);}};}
$('hangar').addEventListener('click',e=>{const t=e.target.closest('[data-act="cashbuy"]');if(!t)return;e.stopPropagation();SFX.click&&SFX.click();argusBuy(()=>{try{renderHangar();}catch(x){}});},true);

/* ================= 격납고: 강화 분류 표시 · 잠금 · 안내 ================= */
{const st=document.createElement('style');st.textContent=`
#hgBody .hgUp .pxLbl{display:flex;align-items:center;gap:10px;margin:0 2px 6px;font:700 10px "Chakra Petch","Noto Sans KR",monospace;letter-spacing:.28em;color:#9fc4ee}
#hgBody .hgUp .pxLbl::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,rgba(140,200,255,.45),transparent)}
#hgBody .hgUp .pxLbl button{all:unset;cursor:pointer;order:3;padding:3px 11px;border-radius:12px;border:1px solid rgba(140,200,255,.45);font:700 11px "Noto Sans KR",sans-serif;letter-spacing:0;color:#dff1ff}
#hgBody .hgUp .pxLbl button:hover{background:rgba(120,200,255,.16)}
#hgBody .hgSeg{gap:8px;padding:5px;border-radius:14px;background:rgba(8,16,34,.72);border:1px solid rgba(120,170,230,.3);box-shadow:0 0 18px rgba(80,150,255,.12) inset}
#hgBody .hgSeg button{position:relative;padding:11px 8px 10px!important;border-radius:10px!important;font-size:14px!important;color:#d6e6f8!important;border:1px solid rgba(130,180,235,.4)!important;background:linear-gradient(180deg,rgba(40,70,120,.4),rgba(14,24,48,.55));transition:transform .15s,box-shadow .15s}
#hgBody .hgSeg button:hover{transform:translateY(-1px);box-shadow:0 4px 14px rgba(80,160,255,.25)}
#hgBody .hgSeg button::before{content:"";position:absolute;left:10px;right:10px;top:0;height:2px;border-radius:2px;background:var(--sc,#46d8ff);opacity:.85}
#hgBody .hgSeg button.c{--sc:#b48cff}#hgBody .hgSeg button.teo{--sc:#ffc21a}#hgBody .hgSeg button.maya{--sc:#ff4f9a}
#hgBody .hgSeg button.on{box-shadow:0 0 16px var(--sc,#46d8ff);border-color:var(--sc,#46d8ff)!important;color:#fff!important}
#hgBody .hgSeg button.pxNew::after{content:"";position:absolute;top:6px;right:8px;width:8px;height:8px;border-radius:50%;background:#ffd27a;box-shadow:0 0 0 0 rgba(255,210,122,.7);animation:pxDot 1.5s ease-out infinite}
@keyframes pxDot{to{box-shadow:0 0 0 9px rgba(255,210,122,0)}}
#hgBody .pxLock{grid-column:1/-1;display:flex;align-items:center;gap:14px;padding:14px 16px;border-radius:10px;border:1px dashed rgba(255,210,122,.55);background:rgba(60,44,12,.35)}
#hgBody .pxLock i{font-style:normal;font-size:24px}#hgBody .pxLock b{display:block;font:800 14.5px "Noto Sans KR",sans-serif;color:#ffe9bd}#hgBody .pxLock span{font:600 12px/1.5 "Noto Sans KR",sans-serif;color:#d9cba8}
#hgBody .hgGrid.pxLk .hgU{opacity:.42;filter:saturate(.4)}
#hgBody .hgGrid.cx{grid-auto-rows:max-content!important}#hgBody .hgGrid.cx .hgU.c.cx{height:auto!important;max-height:none!important;align-self:stretch}
#hgBody .pxBar{grid-column:1/-1;display:grid;grid-template-columns:1.25fr 1fr;gap:10px}
#hgBody .pxBox{padding:11px 14px;border-radius:10px;border:1px solid rgba(180,150,255,.3);background:linear-gradient(120deg,rgba(40,28,90,.5),rgba(8,14,32,.55))}
#hgBody .pxBox h5{margin:0 0 8px;display:flex;align-items:baseline;gap:8px;font:800 13px "Noto Sans KR",sans-serif;color:#f1f4ff}#hgBody .pxBox h5 em{font:700 10px "Chakra Petch",monospace;font-style:normal;letter-spacing:.22em;color:#b9a6ff;margin-left:auto}
#hgBody .pxRes{display:flex;align-items:center;gap:0;margin:2px 0 8px}#hgBody .pxRes i{flex:1;height:3px;background:rgba(255,255,255,.12)}#hgBody .pxRes i.on{background:linear-gradient(90deg,#7fe4ff,#b48cff)}
#hgBody .pxRes b{flex:none;width:26px;height:26px;display:grid;place-items:center;border-radius:50%;border:1px solid rgba(180,150,255,.45);font:800 12px "Chakra Petch",serif;color:#8f84b8;background:#0b1024}
#hgBody .pxRes b.on{color:#071225;background:linear-gradient(135deg,#7fe4ff,#b48cff);border-color:#fff;box-shadow:0 0 10px rgba(160,180,255,.7)}#hgBody .pxRes b.nx{border-color:#ffd27a;color:#ffd27a;animation:pxDot 1.8s ease-out infinite}
#hgBody .pxBox p{margin:0;font:600 11.5px/1.5 "Noto Sans KR",sans-serif;color:#b9c6e2}#hgBody .pxBox p b{color:#ffe2a0}
#hgBody .pxBox.deal{border-color:rgba(255,210,122,.5);background:linear-gradient(120deg,rgba(80,56,14,.5),rgba(8,14,32,.55));cursor:pointer}
#hgBody .pxBox.deal .nm{font:800 15px "Noto Sans KR",sans-serif;color:#fff}#hgBody .pxBox.deal .prc{margin-top:4px;font:800 16px "Chakra Petch",sans-serif;color:#ffe2a0}#hgBody .pxBox.deal .prc s{font-size:12px;color:#9a8f78;margin-right:6px}
#hgBody .pxBox.deal .off{display:inline-block;margin-left:8px;padding:1px 7px;border-radius:8px;font:800 11px "Chakra Petch",monospace;color:#1a1204;background:#ffd27a}
#hgBody .pxPassLn{grid-column:1/-1;display:flex;align-items:center;gap:10px;padding:7px 14px;border-radius:9px;font:700 12px "Noto Sans KR",sans-serif;color:#d8ecff;background:linear-gradient(90deg,rgba(30,90,110,.45),rgba(50,30,100,.35));border:1px solid rgba(140,230,255,.35)}
#hgBody .pxPassLn.act{border-color:rgba(255,210,122,.6);color:#ffe9bd}#hgBody .pxPassLn button{all:unset;cursor:pointer;margin-left:auto;padding:4px 12px;border-radius:12px;font:800 11.5px "Noto Sans KR",sans-serif;color:#071225;background:linear-gradient(90deg,#7fe4ff,#b48cff)}
#hgBody .hgU.pxDeal{border-color:#ffd27a!important;box-shadow:0 0 14px rgba(255,210,122,.25)}#hgBody .hgU .pxTag{margin-left:6px;padding:1px 6px;border-radius:7px;font:800 9px "Chakra Petch","Noto Sans KR",monospace;letter-spacing:.06em;color:#1a1204;background:#ffd27a;vertical-align:2px}
#hgBody .hgU .pxTag.rc{background:#7dffc8}#hgBody .hgU.pxHi{animation:pxHi 1.2s ease-out}@keyframes pxHi{0%{box-shadow:0 0 0 3px #ffd27a}100%{box-shadow:0 0 0 0 rgba(255,210,122,0)}}
@media (max-width:760px){#hgBody .pxBar{grid-template-columns:1fr}#hgBody .hgSeg{flex-wrap:wrap}#hgBody .hgSeg button{flex:1 1 45%;font-size:12.5px!important}}
#pxGuide{position:fixed;inset:0;z-index:90;display:none;align-items:center;justify-content:center;background:rgba(2,4,12,.78);backdrop-filter:blur(5px);font-family:"Noto Sans KR",system-ui,sans-serif}
#pxGuide.on{display:flex;animation:pxIn .25s ease-out}@keyframes pxIn{from{opacity:0}to{opacity:1}}
#pxGuide .bx{width:min(640px,calc(100vw - 24px));max-height:calc(100vh - 24px);overflow:auto;padding:20px 20px 16px;border-radius:16px;border:1px solid rgba(140,200,255,.45);background:linear-gradient(160deg,rgba(18,30,62,.97),rgba(8,10,26,.98));box-shadow:0 20px 60px rgba(0,0,0,.6),0 0 40px rgba(80,150,255,.18)}
#pxGuide .hd{display:flex;gap:14px;align-items:center;margin-bottom:14px}#pxGuide .hd img{width:62px;height:74px;object-fit:cover;border-radius:10px;border:1px solid rgba(255,170,90,.6)}
#pxGuide .hd small{display:block;font:700 10px "Chakra Petch",monospace;letter-spacing:.3em;color:#ffb070;margin-bottom:3px}#pxGuide .hd b{display:block;font:800 20px "Noto Sans KR",sans-serif;color:#fff;margin-bottom:4px}#pxGuide .hd span{font:500 13px/1.5 "Noto Sans KR",sans-serif;color:#c6d6ee}
#pxGuide .gc{all:unset;box-sizing:border-box;cursor:pointer;display:grid;grid-template-columns:34px 1fr auto;gap:4px 12px;align-items:center;width:100%;margin-top:8px;padding:12px 14px;border-radius:11px;border:1px solid rgba(140,180,230,.28);border-left:4px solid var(--gc);background:rgba(255,255,255,.035);transition:background .15s,transform .15s;opacity:0;animation:pxUp .4s ease-out forwards}
#pxGuide .gc:hover{background:rgba(255,255,255,.08);transform:translateX(3px)}@keyframes pxUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
#pxGuide .gc i{grid-row:1/3;width:34px;height:34px;display:grid;place-items:center;border-radius:9px;font:800 15px "Chakra Petch",sans-serif;font-style:normal;color:#06101e;background:var(--gc)}
#pxGuide .gc b{font:800 15px "Noto Sans KR",sans-serif;color:#fff}#pxGuide .gc span{grid-column:2;font:500 12.5px/1.5 "Noto Sans KR",sans-serif;color:#b7c8e2}
#pxGuide .gc em{grid-row:1/3;grid-column:3;font:700 11.5px "Noto Sans KR",sans-serif;font-style:normal;color:var(--gc);white-space:nowrap}
#pxGuide .ft{display:flex;align-items:center;gap:12px;margin-top:14px}#pxGuide .ft span{flex:1;font:500 11.5px/1.4 "Noto Sans KR",sans-serif;color:#8ea4c4}
#pxGuide .ft button{all:unset;cursor:pointer;padding:10px 26px;border-radius:10px;font:800 14px "Noto Sans KR",sans-serif;color:#04101e;background:linear-gradient(90deg,#46d8ff,#3a8cff)}`;document.head.appendChild(st);}
const wmFlown=id=>{try{return((id==='teo'?teoSv():mySv()).sorties||0)>=1;}catch(e){return true;}};
function pxGuide(){let g=$('pxGuide');if(!g){g=document.createElement('div');g.id='pxGuide';document.body.appendChild(g);
  g.addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(!b&&e.target!==g)return;SFX.click&&SFX.click();g.classList.remove('on');if(b&&b.dataset.g!=='x'){HGS.ut=b.dataset.g;try{renderUpg();}catch(x){}}});}
 const img=(window.CREW_IMG&&(CREW_IMG.luna_smile||CREW_IMG.luna_base))||(typeof cmPortrait==='function'?cmPortrait('luna','smile'):'');
 const C=[['cr','CR','#46d8ff','크레딧 강화','출격해서 번 크레딧으로 기체의 기본 성능을 올려요. 실드, 화력, 호위 무인기가 여기 있어요.',''],
  ['cry','◆','#b48cff','◆ 크리스탈 강화','크리스탈로만 다는 특수 모듈이에요. 치명타, 자동 부활, 무인기 연계처럼 싸우는 방식을 바꿔요.',''],
  ['teo','2','#ffc21a','블루 투 · 테오 (스피드)','윙맨 테오 소위의 기체를 강화해요. 테오와 한 번 출격한 뒤에 열려요.',wmFlown('teo')?'':'잠김'],
  ['maya','4','#ff4f9a','블루 포 · 마야 (파워)','윙맨 마야 준위의 기체를 강화해요. 마야와 한 번 출격한 뒤에 열려요.',wmFlown('maya')?'':'잠김']];
 g.innerHTML=`<div class="bx"><div class="hd">${img?`<img alt="" src="${img}">`:''}<div><small>LUNA · HANGAR GUIDE</small><b>${U('강화는 네 갈래예요')}</b><span>${U('위쪽 네 칸이 전부 다른 강화예요. 하나씩 짚어 드릴게요.')}</span></div></div>
  ${C.map((c,i)=>`<button type="button" class="gc" data-g="${c[0]}" style="--gc:${c[2]};animation-delay:${.08+i*.09}s"><i>${c[1]}</i><b>${U(c[3])}</b><span>${U(c[4])}</span><em>${c[5]?'🔒 '+U(c[5]):U('보러 가기')+' →'}</em></button>`).join('')}
  <div class="ft"><span>${U('이 안내는 강화 화면의 「안내」 버튼으로 다시 볼 수 있어요.')}</span><button type="button" data-g="x">${U('알겠어요')}</button></div></div>`;
 g.classList.add('on');save.px.guide=1;try{persist();}catch(e){}}
{const _ru=renderUpg;renderUpg=function(){_ru.apply(this,arguments);try{const el=$('hgBody'),seg=el&&el.querySelector('.hgSeg');if(!seg)return;const ut=HGS.ut;
  /* 분류 표시 */
  if(!el.querySelector('.pxLbl'))seg.insertAdjacentHTML('beforebegin',`<div class="pxLbl">${U('강화 분류')}<button type="button" data-pxguide="1">? ${U('안내')}</button></div>`);
  if(ut!=='cr'&&!save.px.seen[ut]){save.px.seen[ut]=1;try{persist();}catch(e){}}
  seg.querySelectorAll('button').forEach(b=>{const k=b.dataset.ut;b.classList.toggle('pxNew',k!=='cr'&&!save.px.seen[k]);
   if(k==='teo')b.textContent=U('블루 투 · 테오 (스피드)');else if(k==='maya')b.textContent=U('블루 포 · 마야 (파워)');
   if((k==='teo'||k==='maya')&&!wmFlown(k)&&!/^🔒/.test(b.textContent))b.textContent='🔒 '+b.textContent;});
  const grid=el.querySelector('.hgGrid');
  /* 윙맨 강화 잠금 */
  if((ut==='teo'||ut==='maya')&&grid){const lk=!wmFlown(ut);grid.classList.toggle('pxLk',lk);
   if(lk){grid.querySelectorAll('.hgU button').forEach(b=>{b.disabled=true;b.textContent='🔒';});const hd=grid.firstElementChild;
    const h=`<div class="pxLock"><i>🔒</i><div><b>${U(ut==='teo'?'테오 소위와 한 번 출격하면 강화가 열립니다.':'마야 준위와 한 번 출격하면 강화가 열립니다.')}</b><span>${U('스테이지 3부터 출격 전에 윙맨으로 고를 수 있습니다.')}</span></div></div>`;
    if(hd)hd.insertAdjacentHTML('afterend',h);else grid.insertAdjacentHTML('afterbegin',h);}}
  else if(grid)grid.classList.remove('pxLk');
  /* 크리스탈: 공명 · 특가 · 패스 */
  if(ut==='cry'&&grid){const sum=grid.querySelector('.cxSum');const tot=cupTot(),r=resStage(),nx=RES[r];
   let nodes='';RES.forEach((x,i)=>{nodes+=`<i class="${i<r?'on':''}"></i><b class="${i<r?'on':i===r?'nx':''}" title="${esc(U(x[1]))}">${ROM[i+1]}</b>`;});
   const resH=`<div class="pxBox"><h5>${U('공명 단계')}<em>${ROM[r]} / Ⅴ</em></h5><div class="pxRes">${nodes}</div><p>${nx?`${U('다음 공명까지 '+(nx[0]-tot)+'단계')} → <b>${U(nx[1])}</b>`:`<b>${U('공명 완성')}</b>`}</p></div>`;
   const dk=dealKey(),du=dk&&CUPG.find(u=>u.k===dk);let dealH='';
   if(du){const l=save.cup[dk]||0,o=Math.round(du.c0(l)*(passOn()?.9:1)),n=du.c(l);dealH=`<div class="pxBox deal" data-pxgo="${dk}"><h5>${U('오늘의 특가')}<em>${U('자정에 바뀝니다')}</em></h5><div class="nm">${esc(U(du.n))} <small style="font:600 11px Chakra Petch,monospace;color:#c9b98f">Lv ${l+1}</small><span class="off">-30%</span></div><div class="prc"><s>◆ ${o.toLocaleString()}</s>◆ ${n.toLocaleString()}</div></div>`;}
   const passH=`<div class="pxPassLn${passOn()?' act':''}">${passOn()?`★ ${U('아마다 패스 이용 중')} · ${U('강화 10% 할인 적용')} · ${U(passLeft()+'일 남음')}`:`★ ${U('아마다 패스')} · ${U('크리스탈 강화 10% 할인')} · ${U('매일 크리스탈 +'+PASS.daily)}`}${passOn()?'':`<button type="button" data-cxshop="1">${U('자세히')}</button>`}</div>`;
   const h=`<div class="pxBar">${resH}${dealH}</div>${passH}`;if(sum)sum.insertAdjacentHTML('afterend',h);else grid.insertAdjacentHTML('afterbegin',h);
   /* 특가 · 추천 표시 */
   let rec=null,rc=1e9;for(const u of CUPG){const l=save.cup[u.k]||0;if(l>=u.max||u.k===dk)continue;const c=u.c(l);if(c<=(save.crystals||0)&&c<rc&&l===0){rc=c;rec=u.k;}}
   grid.querySelectorAll('[data-act="cup"]').forEach(b=>{const t=b.closest('.hgU'),nm=t&&t.querySelector('b');if(!nm)return;
    if(b.dataset.k===dk){t.classList.add('pxDeal');nm.insertAdjacentHTML('beforeend','<span class="pxTag">-30%</span>');}
    else if(b.dataset.k===rec)nm.insertAdjacentHTML('beforeend',`<span class="pxTag rc">${U('추천')}</span>`);});}
  /* 첫 방문 안내 */
  if(!save.px.guide&&state==='hangar')setTimeout(()=>{if(!save.px.guide&&state==='hangar'&&hgTab==='upg')pxGuide();},350);
 }catch(e){console.warn('px upg',e);}};}
document.addEventListener('click',e=>{const t=e.target&&e.target.closest&&e.target.closest('[data-pxguide],[data-pxgo],[data-teo],[data-maya]');if(!t)return;
 if(t.dataset.pxguide){e.stopPropagation();SFX.click&&SFX.click();pxGuide();return;}
 if(t.dataset.pxgo){const b=document.querySelector(`#hgBody [data-act="cup"][data-k="${t.dataset.pxgo}"]`),u=b&&b.closest('.hgU');if(u){u.scrollIntoView({block:'center',behavior:'smooth'});u.classList.remove('pxHi');void u.offsetWidth;u.classList.add('pxHi');}return;}
 if((t.dataset.teo&&!wmFlown('teo'))||(t.dataset.maya&&!wmFlown('maya'))){e.stopPropagation();e.preventDefault();}},true);
/* 공명 단계가 오르면 알림 */
{let last=resStage();const _rm=refreshMeta;refreshMeta=function(){const r=_rm.apply(this,arguments);try{const n=resStage();if(n>last){toast(U('공명 단계 상승')+' · '+ROM[n]+' · '+U(RES[n-1][1]));SFX.fanfare&&SFX.fanfare();}last=n;}catch(e){}return r;};}
window.__armada.prem157={PASS,passOn,RES,resStage,dealKey,pxGuide,ARG,PX};
