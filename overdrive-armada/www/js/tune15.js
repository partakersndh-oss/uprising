/* 오버드라이브 아마다 — v11 보스 병기 체계 · 보상 화면 리디자인
   · 보스 조준: 플레이어 이동 속도를 읽어 예측 지점(리드)으로 사격
   · 보스 신규 병기 3종 (패턴과 별개로 상시 운용)
     - 레일 니들: 조준선 표시 후 초고속 관통탄 3연사 (빠름)
     - 중포탄: 충전 후 느리고 거대한 고폭탄, 피해 큼
     - 유도 미사일: 측면으로 퍼졌다가 추적 — 가만히 있으면 직격, 마지막 순간에 움직이면 회피 가능
       정지 상태가 길어지면 보스가 미사일을 더 자주 발사
   · 보스 체력 +30%, 호위기 공격력 −20%
   · 배경 바위는 비행 통로에 들어오지 않음 (통로에는 충돌 운석만)
   · 보상 카드 화면: 전술 장비 선택 UI 스타일로 재디자인 */
'use strict';
/* ================= 수치 ================= */
{const _bp=bossProg;bossProg=function(){return _bp()*1.3;};}
{const _fpb=firePB;firePB=function(type,x,y,z,vx,vy,dmg,pierce,vz){return _fpb(type,x,y,z,vx,vy,type==='wg'?dmg*.8:dmg,pierce,vz);};}

/* ================= 플레이어 이동 추적 ================= */
const PV={x:0,y:0,lx:0,ly:0,still:0};
function trackPlayer(rd){if(rd<=0)return;const vx=(P.x-PV.lx)/rd,vy=(P.y-PV.ly)/rd;PV.lx=P.x;PV.ly=P.y;const f=Math.min(1,rd*8);PV.x+=(clamp(vx,-40,40)-PV.x)*f;PV.y+=(clamp(vy,-40,40)-PV.y)*f;
 if(Math.hypot(PV.x,PV.y)<2.2)PV.still+=rd;else PV.still=Math.max(0,PV.still-rd*3);}
function leadPoint(from,speed,k=.9){const dist=Math.hypot(P.x-from.x,P.y-from.y,from.z);const t=dist/Math.max(8,speed);return{x:clamp(P.x+PV.x*t*k,-BX,BX),y:clamp(P.y+PV.y*t*k,BYL,BYH)};}
/* 보스 조준탄은 예측 사격 (일부는 현재 위치 — 회피 방향을 섞어야 함) */
{const _aim=aimAt;aimAt=function(from,tx,ty,speed,kind,count,spacing,o){if(boss&&boss.st==='fight'&&Math.abs(tx-P.x)<.01&&Math.abs(ty-P.y)<.01&&Math.random()<.75){const L=leadPoint(from,speed||20);tx=L.x;ty=L.y;}return _aim(from,tx,ty,speed,kind,count,spacing,o);};}

/* ================= 보스 신규 병기 ================= */
const HV=[];   /* {type,g,v,life,dmg,r,...} */
const HV_M={needle:basicAdd(0xbff6ff,1),needleC:basicAdd(0x40c8ff,.6),mis:new THREE.MeshStandardMaterial({color:0x40444c,metalness:.7,roughness:.4}),misN:glowM(0xff3030,3),shellR:basicAdd(0xffa040,.8)};
const HV_G={needle:new THREE.BoxGeometry(.09,.09,3.2),needleC:new THREE.BoxGeometry(.26,.26,2.2),mis:new THREE.CylinderGeometry(.13,.16,1.1,8).rotateX(PI/2),misN:new THREE.ConeGeometry(.13,.35,8).rotateX(-PI/2),fin:new THREE.BoxGeometry(.55,.04,.22)};
SFX.rail=function(x=0){if(!AU.ctx)return;vo('sawtooth',1800,300,.18,.06,{pan:clamp(x/10,-1,1),lp:5000});nz(.12,.06,6000,1200,'highpass');};
SFX.heavy=function(x=0){if(!AU.ctx)return;vo('sine',90,40,.6,.25,{must:true});nz(.5,.14,800,90,'lowpass',{pan:clamp(x/10,-1,1)});};
SFX.misLaunch=function(x=0){if(!AU.ctx)return;nz(.6,.08,2400,300,'bandpass',{pan:clamp(x/10,-1,1)});vo('square',220,520,.35,.03,{lp:1600});};
SFX.misLock=function(){if(!AU.ctx)return;const t=AU.ctx.currentTime;for(let k=0;k<3;k++)vo('square',1320,1320,.06,.035,{at:t+k*.09,lp:3000});};
function hvAdd(o){HV.push(o);scene.add(o.g);return o;}
function mkNeedle(p,v){const g=new THREE.Group();g.add(new THREE.Mesh(HV_G.needle,HV_M.needle),new THREE.Mesh(HV_G.needleC,HV_M.needleC));g.position.copy(p);g.lookAt(p.x+v.x,p.y+v.y,p.z+v.z);return hvAdd({type:'needle',g,v:v.clone(),life:4,dmg:15,r:.75});}
function mkShell(p,v){const g=new THREE.Group();const s1=glow(0xff6a20,2.4,1,true),s2=glow(0xfff0c0,.9,1,true);const rg=new THREE.Mesh(GEO.tor,HV_M.shellR);rg.scale.setScalar(.9);g.add(s1,s2,rg);g.position.copy(p);return hvAdd({type:'shell',g,v:v.clone(),life:7,dmg:32,r:1.35,rg,s1});}
function mkMissile(p,side,k){const g=new THREE.Group();g.add(new THREE.Mesh(HV_G.mis,HV_M.mis));const n=new THREE.Mesh(HV_G.misN,HV_M.misN);n.position.z=.7;g.add(n);const f1=new THREE.Mesh(HV_G.fin,HV_M.mis);f1.position.z=-.45;g.add(f1);const f2=f1.clone();f2.rotation.z=PI/2;g.add(f2);
 const fl=glow(0xffa040,1.4,1,true);fl.position.z=-.7;g.add(fl);const bl=glow(0xff2030,.9,1,true);bl.position.z=.55;g.add(bl);g.position.copy(p);
 const v=V3(side*rnd(9,14),rnd(3,8)*(k%2?-1:1),rnd(4,9));   /* 측면으로 퍼짐 → 선회 추적 */
 return hvAdd({type:'mis',g,v,life:7.5,dmg:24,r:1.05,age:0,spd:18+stage*.6+loop*2,turn:2.4+stage*.12,bl,fl});}
function hvKill(h){scene.remove(h.g);if(h.s1){h.s1.material.dispose();h.g.children[1].material.dispose();}if(h.fl){h.fl.material.dispose();h.bl.material.dispose();}}
function hvClear(sparkle){for(const h of HV){if(sparkle){const p=h.g.position;explode(p.x,p.y,p.z,.6,[1,.6,.3],0xffa040);}hvKill(h);}HV.length=0;}
{const _ce=clearEB;clearEB=function(s){_ce(s);hvClear(s);};}
function hvHit(h){const p=h.g.position;let nx=P.x-p.x,ny=P.y-p.y;const L=Math.hypot(nx,ny)||1;nx/=L;ny/=L;
 if(P.inv<=0){hurt(h.dmg);const pw=h.type==='shell'?24:h.type==='mis'?18:12;KV.set(nx*pw+h.v.x*.15,ny*pw*.85+h.v.y*.15,0);}
 if(h.type!=='needle'){explode(p.x,p.y,p.z,h.type==='shell'?2.4:1.5,[1,.55,.25],0xff7030);ring(p.x,p.y,p.z,h.type==='shell'?2.5:1.4,0xffa040,.4);}}
let misWarnT=0;
function hvUpdate(d,play){if(!play){return;}let near=0;
 for(let i=HV.length-1;i>=0;i--){const h=HV[i],g=h.g,p=g.position;h.life-=d;
  if(h.type==='mis'){h.age+=d;const tz=Math.max(p.z,-80);
   if(h.age>.45&&p.z<-5){_v.set(P.x-p.x,P.y-p.y,-p.z).normalize().multiplyScalar(h.spd);const cur=h.v.length()||1;const a=Math.min(1,d*h.turn);h.v.lerp(_v,a);h.v.setLength(cur+(h.spd-cur)*Math.min(1,d*1.5));}
   else if(h.age<=.45)h.v.multiplyScalar(1-d*.8);
   g.lookAt(p.x+h.v.x,p.y+h.v.y,p.z+h.v.z);fire.spawn(p.x-h.v.x*.04,p.y-h.v.y*.04,p.z-h.v.z*.04,0,0,0,.9,.55,.2,.28,.6,0);if(Math.random()<.5)smoke.spawn(p.x,p.y,p.z,0,0,0,.5,.5,.55,.7,.5,.4,1.4,.3);
   h.bl.material.opacity=Math.sin(clock*30)>0?1:.25;if(p.z>-38&&p.z<2)near++;}
  else if(h.type==='shell'){h.rg.rotation.z+=d*6;h.rg.rotation.x+=d*3;h.s1.material.opacity=.75+.25*Math.sin(clock*20);if(Math.random()<.6)sparks.spawn(p.x,p.y,p.z,rnd(-2,2),rnd(-2,2),-4,1.4,.6,.25,.4,.7,0);}
  p.addScaledVector(h.v,d);
  if(h.life<=0||p.z>14||Math.abs(p.x)>50||Math.abs(p.y)>38){hvKill(h);HV.splice(i,1);continue;}
  if(P.alive&&Math.abs(p.z)<h.r+(h.type==='needle'?1.6:.3)&&(p.x-P.x)**2+(p.y-P.y)**2<h.r*h.r){hvHit(h);hvKill(h);HV.splice(i,1);continue;}
  let wh=false;for(let w=wing.length-1;w>=0;w--){const m=wing[w].m.position;if((m.x-p.x)**2+(m.y-p.y)**2+(m.z-p.z)**2<h.r*h.r*.6){removeWing(w);wh=h.type!=='needle';break;}}
  if(wh){explode(p.x,p.y,p.z,1,[1,.6,.3],0xff8040);hvKill(h);HV.splice(i,1);}}
 const el=$('misWarn');if(near>0){misWarnT+=d;if(el.hidden){el.hidden=false;SFX.misLock();}el.style.opacity=Math.sin(misWarnT*14)>0?1:.35;}else if(!el.hidden)el.hidden=true;}

/* ---- 보스 병기 운용 ---- */
const ARS={t:4,seen:{}};
function arsReady(b){return b&&b.st==='fight'&&!b.tf&&!b.cloak&&b.core&&b.core.wp&&(typeof bossCineOn==='undefined'||!bossCineOn);}
function firstNote(k,txt){if(ARS.seen[k])return;ARS.seen[k]=1;toast(txt,true);}
function muzzle(b){const m=(typeof bossMuzzle==='function'&&bossMuzzle(b))||b.core.wp;return m.clone();}
function wRail(b){const m=muzzle(b);const L=leadPoint(m,56,1);const to=V3(L.x,L.y,0);teleLine(m,to,.5,0x60e0ff,.05);SFX.lockon&&SFX.lockon(.5);firstNote('rail','레일 니들 — 푸른 조준선이 보이면 즉시 옆으로!');
 for(let k=0;k<3;k++)sched(.5+k*.12,()=>{if(!arsReady(boss))return;const L2=k===0?L:leadPoint(m,56,1);_v.set(L2.x-m.x+rnd(-.3,.3),L2.y-m.y+rnd(-.3,.3),-m.z).normalize().multiplyScalar(56);mkNeedle(m,_v);muzzleFlash&&muzzleFlash(m,0x9ff0ff,2.6);SFX.rail(m.x);});}
function wHeavy(b){const m=muzzle(b);flare(m.x,m.y,m.z,9,0xff8030,.7);SFX.charge&&SFX.charge(.7,m.x,.07);firstNote('heavy','중포탄 — 느리지만 피해가 큽니다. 크게 피하세요!');
 const n=1+(stage>=4?1:0)+(loop>0?1:0);
 for(let k=0;k<n;k++)sched(.7+k*.5,()=>{if(!arsReady(boss))return;const sp=21+stage*.6;const L=leadPoint(m,sp,.8);_v.set(L.x-m.x,L.y-m.y,-m.z).normalize().multiplyScalar(sp);mkShell(m,_v);muzzleFlash&&muzzleFlash(m,0xffa040,4.5);SFX.heavy(m.x);shake(.25);});}
function wMissile(b,camp){const n=Math.min(8,2+Math.floor(stage/2)+loop*2+(camp?2:0));firstNote('mis','유도 미사일 — 가만히 있으면 직격! 계속 움직여 따돌리세요');
 for(let k=0;k<n;k++)sched(k*.14,()=>{if(!arsReady(boss))return;const m=muzzle(boss);mkMissile(m,k%2?1:-1,k);muzzleFlash&&muzzleFlash(m,0xff6040,2.4);if(k%2===0)SFX.misLaunch(m.x);});}
function arsenal(d){const b=boss;if(!arsReady(b)){return;}const k=typeof atkSpd==='function'?atkSpd():1;const camp=PV.still>1.3;
 ARS.t-=d*k*(camp?1.8:1);if(ARS.t>0)return;
 const r=Math.random();if(typeof ARS_OVR!=='undefined'&&ARS_OVR[b.def.key])ARS_OVR[b.def.key](b,camp,r);else if(camp||r<.36)wMissile(b,camp);else if(r<.7)wRail(b);else wHeavy(b);
 ARS.t=Math.max(2.2,5.4-stage*.28-loop*.6)+rnd(0,1.4);if(camp)PV.still=.4;}
{const _sb=spawnBoss;spawnBoss=function(f){const r=_sb(f);ARS.t=5;return r;};}

/* ================= 배경 바위는 비행 통로 밖에만 ================= */
const CORR_X=24,CORR_Y=17;
function sceneryGuard(){const hide=sector===SECTORS.hyper||(typeof SCN_HIDE!=='undefined'&&!!SCN_HIDE[sectKey]);for(const m of scenery){const p=m.position;const inside=Math.abs(p.x)<CORR_X+m.scale.x&&Math.abs(p.y)<CORR_Y+m.scale.y;
 if(inside&&p.z<-260){p.x=(p.x<0?-1:1)*rnd(CORR_X+8,95);if(Math.abs(p.x)<CORR_X+m.scale.x)p.x=CORR_X+10;m.userData.t15h=0;m.visible=!hide;continue;}
 if(inside){if(m.visible){m.visible=false;m.userData.t15h=1;}}else if(m.userData.t15h){m.userData.t15h=0;m.visible=!hide;}}}

/* ================= 프레임 훅 ================= */
const _extUpdateU=extUpdate;extUpdate=function(d,spd,play){_extUpdateU(d,spd,play);const rd=Math.min(.1,d/Math.max(.05,timeScale));if(play){trackPlayer(rd);arsenal(d);}hvUpdate(d,play);sceneryGuard();};
{const _cw=clearWorld;clearWorld=function(){hvClear(false);const el=$('misWarn');if(el)el.hidden=true;return _cw.apply(this,arguments);};}
{const _nr=newRun;newRun=function(){ARS.seen={};return _nr.apply(this,arguments);};}

/* ================= 경고 표시 ================= */
{const w=document.createElement('div');w.id='misWarn';w.hidden=true;w.innerHTML='<span>MISSILE</span> 유도 미사일 접근 — 움직이세요';document.body.appendChild(w);}

/* ================= 보상 카드 화면 리디자인 ================= */
{const st=document.createElement('style');st.textContent=`
#misWarn{position:fixed;left:50%;bottom:clamp(150px,24vh,230px);transform:translateX(-50%);z-index:30;pointer-events:none;padding:6px 14px 6px 10px;border:1px solid #ff3a3a;background:rgba(40,0,0,.55);color:#ffd0d0;font:700 13px "Noto Sans KR",system-ui,sans-serif;letter-spacing:.02em;white-space:nowrap}
#misWarn span{display:inline-block;margin-right:8px;padding:1px 6px;background:#ff3a3a;color:#1a0000;font:800 11px "Chakra Petch",monospace;letter-spacing:.14em}
#cards{background:rgba(2,4,10,.62)}
#cards .panel{background:#070b13;border:1px solid #1d2a3d;border-radius:4px;box-shadow:0 24px 60px rgba(0,0,0,.55);padding:22px 22px 18px;backdrop-filter:none;position:relative}
#cards .panel::before{content:"";position:absolute;left:0;top:0;width:44px;height:2px;background:var(--cy)}
#cards .t{font:800 clamp(22px,4.6vw,30px)/1.15 "Noto Sans KR",system-ui,sans-serif;color:#f2f6fb;text-shadow:none;letter-spacing:-.01em;margin:4px 0 2px;text-align:left;background:none;-webkit-text-fill-color:currentColor}
#cards .lbl{text-align:left;color:#7d8ea8;font:500 13px "Noto Sans KR",system-ui,sans-serif;margin-bottom:16px}
#cards .ovl{display:flex;justify-content:space-between;font:600 11px "Chakra Petch",monospace;letter-spacing:.18em;color:#5f7391;text-transform:uppercase}
#cards .ovl b{color:var(--cy);font-weight:600}
#cards .cards{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
#cards .card{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;gap:12px;padding:14px 16px 12px 18px;min-height:170px;background:#0c1320;border:1px solid #1f2c40;position:relative;clip-path:polygon(0 0,calc(100% - 14px) 0,100% 14px,100% 100%,0 100%);transition:background .15s,border-color .15s,transform .15s;opacity:0;animation:cIn .32s cubic-bezier(.2,.7,.2,1) forwards}
#cards .card::before{content:"";position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--rc)}
#cards .card:hover,#cards .card:focus-visible{background:#111b2c;border-color:var(--rc);transform:translateY(-2px);outline:none}
#cards .card:active{transform:translateY(0)}
#cards .card.k0{--rc:#6f8aa8}#cards .card.k1{--rc:#9b7bff}#cards .card.k2{--rc:#f2b544}
#cards .card.k2{border-color:#4a3a1c}
#cards .card.k2::after{content:"";position:absolute;right:0;top:0;width:20px;height:20px;background:linear-gradient(225deg,#f2b544 0 50%,transparent 50%)}
#cards .c-top{display:flex;align-items:center;gap:10px;font:600 11px "Chakra Petch",monospace;letter-spacing:.12em;color:#5f7391}
#cards .c-no{color:#c9d6e6}#cards .c-cat{padding:2px 7px;border:1px solid #26354c;color:#9fb2cc;letter-spacing:.06em;font-family:"Noto Sans KR",system-ui,sans-serif;font-weight:600}
#cards .c-rar{margin-left:auto;color:var(--rc);letter-spacing:.06em;font-family:"Noto Sans KR",system-ui,sans-serif;font-weight:700;display:flex;align-items:center;gap:6px}
#cards .pp{display:inline-flex;gap:2px}#cards .pp s{width:5px;height:5px;background:#26354c;display:block}#cards .pp s:nth-child(1),#cards .k1 .pp s:nth-child(2),#cards .k2 .pp s{background:var(--rc)}
#cards .c-body{display:flex;gap:12px;align-items:flex-start}
#cards .c-ic{flex:none;width:38px;height:38px;display:grid;place-items:center;border:1px solid #24334a;color:var(--rc)}
#cards .c-ic svg{width:20px;height:20px}
#cards .c-tx b{display:block;font:700 18px/1.3 "Noto Sans KR",system-ui,sans-serif;color:#eef3f9;letter-spacing:-.01em}
#cards .c-tx span{display:block;margin-top:4px;font:500 13px/1.45 "Noto Sans KR",system-ui,sans-serif;color:#8597b0}
#cards .c-key{margin-top:auto;display:flex;align-items:center;gap:8px;font:600 11px "Noto Sans KR",system-ui,sans-serif;color:#4f6280}
#cards .c-key kbd{font:700 11px "Chakra Petch",monospace;padding:1px 6px;border:1px solid #2a3a52;color:#9fb2cc;background:#0a101b}
#cards .card:hover .c-key,#cards .card:focus-visible .c-key{color:#c9d6e6}
@keyframes cIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@media(max-width:640px){#cards .panel{padding:18px 16px 14px}#cards .cards{grid-template-columns:1fr;gap:8px}#cards .card{min-height:0;gap:10px;padding:12px 14px 11px 16px}#cards .c-key{display:none}#cards .c-tx b{font-size:17px}}
@media(hover:none){#cards .c-key{display:none}}`;document.head.appendChild(st);
 const pn=$('cardTitle');pn.insertAdjacentHTML('beforebegin','<div class="ovl"><span id="cOvl">SECTOR CLEAR</span><span>SELECT <b>1</b> OF 3</span></div>');}
const C_ICON={
 fire:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="7"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/></svg>',
 fleet:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l3 6h-6z"/><path d="M5 12l2.5 5h-5z"/><path d="M19 12l2.5 5h-5z"/></svg>',
 def:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/></svg>',
 sub:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 19l9-9"/><path d="M14 10l2-6 4 4-6 2"/><path d="M5 19l-1 1M7 14l3 3"/></svg>',
 wpn:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 12h13l5-3v6l-5-3"/><path d="M6 12v4M10 12v3"/></svg>'};
function cardCat(c){const s=(c.n||'')+' '+(c.d||'');
 if(/호위기|편대|윙맨/.test(s))return['fleet','편대'];if(/실드|수리|장갑|회복|방어|내구|재건/.test(s))return['def','방어'];
 if(/폭탄/.test(s))return['sub','보급'];if(/미사일|칼날|노바|요격|보조|궤도/.test(s))return['sub','보조 무기'];if(/교체|레이저|플라즈마|레일건|블래스터|캐논|무기/.test(s)&&!/화력|공격력/.test(s))return['wpn','주무기'];return['fire','화력'];}
openCards=function(title,cb){state='cards';cardCb=cb||null;$('cardTitle').textContent=title;
 $('cOvl').textContent=/중간/.test(title)?'ELITE DOWN · FIELD UPGRADE':/보스/.test(title)?`STAGE ${String(stage).padStart(2,'0')} · SECTOR CLEAR`:'FIELD UPGRADE';
 const pool=cardPool().sort(()=>Math.random()-.5);cardOpts=pool.slice(0,3);
 $('cardList').innerHTML=cardOpts.map((c,i)=>{const[ci,cn]=cardCat(c);const r=c.r|0;return`<button class="card k${r}" data-i="${i}" style="animation-delay:${i*.06}s" type="button">
  <div class="c-top"><span class="c-no">0${i+1}</span><span class="c-cat">${cn}</span><span class="c-rar">${['일반','희귀','특급'][r]}<i class="pp"><s></s><s></s><s></s></i></span></div>
  <div class="c-body"><div class="c-ic">${C_ICON[ci]}</div><div class="c-tx"><b>${esc(c.n)}</b><span>${esc(c.d)}</span></div></div>
  <div class="c-key"><kbd>${i+1}</kbd>눌러서 선택</div></button>`;}).join('');
 showScreen('cards');SFX.select();};
addEventListener('keydown',e=>{if(state!=='cards')return;const n=+e.key;if(n>=1&&n<=3){const b=document.querySelector(`#cardList [data-i="${n-1}"]`);if(b){e.preventDefault();b.click();}}});
