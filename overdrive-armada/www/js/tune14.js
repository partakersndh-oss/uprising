/* 오버드라이브 아마다 — v10 밸런스·가독성 조정
   · 보스: 공격 템포 상승(패턴 간격 단축·연사 가속·탄속 증가), 체력 상향, 스테이지마다 더 빨라지고 단단해짐
   · 운석: 큰 운석은 단단한 물체 — 부딪히면 튕겨 나가고 통과 불가 (작은 운석만 부서짐)
   · 밝기: 섹터별 자동 노출/빛 번짐 보정, 보스전 빛 번짐 감쇠, 기체 고리·실드 구체·흡수 섬광 감광, 거함 갑판 톤 다운
   · 속도감: 근접 고속 입자선, 별빛 줄무늬 연장, 순항 중 미세 진동
   · 설정 패널: 밝기 · 빛 번짐 · 화면 흔들림 · 음량 · 음소거 · 그래픽 */
'use strict';
/* ================= 난이도 곡선 ================= */
diff=function(){return clamp(.65+.24*(stage-1)+.45*loop,.65,2.4);};
bossProg=function(){return 1.25*(1+.3*(stage-1)+.6*loop);};
bulletDens=function(){return clamp(1+.17*(stage-1)+.38*loop,1,2.8);};
const atkSpd=()=>Math.min(1.75,1.25+.07*(stage-1)+.18*loop);      /* 보스 공격 템포 */
const bSpd=()=>Math.min(1.35,1.1+.035*(stage-1)+.08*loop);        /* 보스 탄속 */
const eSpd=()=>Math.min(1.25,1+.035*(stage-1)+.08*loop);          /* 일반 적 탄속 */
const _rpT=runPattern;runPattern=function(bb,d,ph,key){let k=1;if(boss&&bb===boss&&boss.st==='fight')k=atkSpd();else if(mid&&bb===mid)k=Math.min(1.5,1.15+.05*(stage-1));_rpT(bb,d*k,ph,key);
 if(k>1&&!bb.cur&&bb.atk>0)bb.atk-=d*(k-1)*1.4;};                       /* 패턴 사이 휴지기 추가 단축 */
const _pgT=passiveGuns;passiveGuns=function(bb,d,rate){_pgT(bb,d*(boss&&bb===boss?atkSpd():1),rate);};
const _feT=fireEB;fireEB=function(x,y,z,vx,vy,vz,kind,o){const k=boss&&boss.st==='fight'?bSpd():eSpd();return _feT(x,y,z,vx*k,vy*k,vz*k,kind,o);};
const _spawnMidT=spawnMid;spawnMid=function(k){_spawnMidT(k);const f=1.2+.06*(stage-1);if(mid&&mid.core){mid.core.hp*=f;mid.core.max*=f;}if(mid&&mid.hp){mid.hp*=f;mid.max=(mid.max||mid.hp)*f;}};
const _addEnemyT=addEnemy;addEnemy=function(type,x,y,z,o){const e=_addEnemyT(type,x,y,z,o);if(e&&type!=='rock'){const f=1+.1*(stage-1)+.2*loop;e.hp*=f;e.max=e.hp;}return e;};

/* ================= 운석 = 단단한 물체 ================= */
SFX.thud=function(power=1,x=0){if(!AU.ctx)return;nz(.35,.2*power,900,90,'lowpass',{pan:clamp(x/10,-1,1),must:true});vo('sine',70,30,.4,.25*power,{must:true});vo('triangle',180,60,.2,.08*power);};
function rockSolid(e){if(!(e.type==='rock'||e.type==='rockgun'||e.type==='wreck'))return false;if(e.r<2.1)return false; /* 작은 돌은 부서짐 */
 const p=e.pos;let nx=P.x-p.x,ny=P.y-p.y;let L=Math.hypot(nx,ny);if(L<.05){nx=P.x>=0?1:-1;ny=.3;L=Math.hypot(nx,ny);}nx/=L;ny/=L;
 const R=e.r*.7+.62;P.x=clamp(p.x+nx*R,-BX,BX);P.y=clamp(p.y+ny*R,BYL,BYH);   /* 표면 밖으로 밀어냄 — 통과 불가 */
 if(Math.abs(P.x)>=BX-.01&&Math.hypot(P.x-p.x,P.y-p.y)<R){P.y=clamp(p.y+(ny>=0?1:-1)*R,BYL,BYH);}
 const pw=clamp(10+e.r*3,12,26);KV.set(nx*pw,ny*pw*.85,0);P.vx=nx*4;P.vy=ny*4;
 if((e.hitCD||0)>0)return true;e.hitCD=.7;
 const cx=p.x+nx*e.r*.7,cy=p.y+ny*e.r*.7;
 if(P.inv<=0){const dmg=Math.round(18+e.r*4);hurt(dmg);KV.set(nx*pw,ny*pw*.85,0);}else{shake(1);SFX.thud(1,cx);}
 SFX.thud(1.3,cx);for(let i=0;i<46;i++){rndDir(_v);sparks.spawn(cx,cy,p.z+1,_v.x*12+nx*8,_v.y*12+ny*8,_v.z*8+6,1.4,1,.75,.45,.5,1.6);}
 spawnDebris(cx,cy,p.z,5,1.4);ring(cx,cy,p.z+1,1.6,0xffc890,.35);
 e.amp=(e.amp||0)-nx*5;p.y-=ny*.6;e.m.rotation.z+=.6; /* 운석도 반동 */
 e.hp-=e.max*.45;if(e.hp<=0)killEnemy(e,true);
 return true;}
{const _ueT=updateEnemies;updateEnemies=function(d){for(const e of enemies)if(e.hitCD>0)e.hitCD-=d;return _ueT.apply(this,arguments);};}

/* ================= 밝기 / 가독성 ================= */
if(save.bright==null)save.bright=100;if(save.bloom==null)save.bloom=100;if(save.shakeK==null)save.shakeK=100;
bloom.threshold=.9;
const SECT_K={dread:[.78,.5],asteroid:[.86,.62],nebula:[.9,.7],fleet:[.88,.68],warfront:[.88,.66],solar:[.84,.58],orbit:[.86,.64],storm:[.9,.68],canyon:[.9,.7],hyper:[.92,.72],void:[.96,.8]};
let sectKey='nebula',sectRef=null,curE=1,curB=.7;
function brightUpdate(rd){if(sector!==sectRef){sectRef=sector;sectKey=Object.keys(SECTORS).find(k=>SECTORS[k]===sector)||'nebula';}
 const k=SECT_K[sectKey]||[.9,.7];const bossK=(boss&&boss.st!=='dying')||mid?.78:1;
 const tE=1.05*k[0]*(save.bright/100),tB=.95*k[1]*bossK*(save.bloom/100);const f=Math.min(1,rd*3);curE+=(tE-curE)*f;curB+=(tB-curB)*f;FX.uExpo.value=curE;bloom.strength=curB;}
/* 기체 고리·띠 발광 낮춤 */
const _smatT=smat;smat=function(f,w){const r=_smatT(f,w);if(!r._t14){r._t14=1;r.T.emissiveIntensity=w?1.2:1.5;}return r;};
Object.keys(shipMats).forEach(k=>{const r=shipMats[k];if(r&&!r._t14){r._t14=1;r.T.emissiveIntensity=k.endsWith('w')?1.2:1.5;}});
/* 함급 외관(4단계 후광·고리·띠)은 매 프레임 재설정되므로 그 뒤에 감광 */
const _usfT=updateShipFx;updateShipFx=function(d){_usfT(d);const m=P.model;if(!m||!m.userData.fx)return;const fx=m.userData.fx;const T=smat(P.frame).T;T.emissiveIntensity*=.42;
 if(fx.halo){fx.halo.material.opacity=.26;fx.halo.scale.multiplyScalar(.85);}if(fx.aura)fx.aura.material.opacity*=.5;fx.blades.forEach(b=>b.material.opacity*=.6);
 const rg=m.userData.ring;if(rg){if(!rg.userData.own){rg.material=rg.material.clone();rg.material.transparent=true;rg.material.opacity=.6;rg.userData.own=1;}rg.material.color.copy(T.color).multiplyScalar(.5);rg.material.emissive.copy(T.emissive);rg.material.emissiveIntensity=.7;}};
/* 보스 코어 실드 구체를 반투명 격자로 */
function dimShell(b){if(!b||!b.shell)return;const [w,s]=b.shell.children;if(w&&w.material){w.material.opacity=.18;}if(s&&s.material){s.material=s.material.clone();s.material.opacity=.03;}}
const _spawnBossT=spawnBoss;spawnBoss=function(f){const r=_spawnBossT(f);dimShell(boss);return r;};
const _reShieldT=reShield;reShield=function(b){_reShieldT(b);dimShell(b);};
/* 아이템 흡수 섬광: 화면 전체를 덮지 않게 */
updAbsorb=function(rd){if(auraT>0){auraT-=rd;const k=1-auraT/.55;auraS.scale.setScalar(1.6+k*4.5);auraS.material.opacity=Math.max(0,1-k)*.38;}else auraS.material.opacity=0;
 for(const r of auraR){if(r.t>=.6){r.m.visible=false;continue;}r.t+=rd;if(r.t<0)continue;const k=r.t/.6;r.m.position.copy(P.grp.position);r.m.scale.setScalar(1+k*5);r.m.material.opacity=(1-k)*(1-k)*.4;r.m.rotation.set(0,0,k*2);if(r.t>=.6)r.m.visible=false;}};
/* 거함 갑판 톤 다운 */
{const seen=new Set();deckG.traverse(o=>{if(!o.isMesh)return;const ms=Array.isArray(o.material)?o.material:[o.material];for(const m of ms){if(seen.has(m))continue;seen.add(m);if(m.color)m.color.multiplyScalar(.7);if(m.emissiveIntensity!==undefined)m.emissiveIntensity*=.75;m.envMapIntensity=.22;if(m.roughness!==undefined)m.roughness=Math.max(m.roughness,.62);if(m.metalness!==undefined)m.metalness=Math.min(m.metalness,.45);m.needsUpdate=true;}});}
/* 호위기 엔진 섬광 축소 (20기 편대 시 화면 백화 방지) */
const _addWingT=addWing;addWing=function(){const r=_addWingT.apply(this,arguments);const w=wing[wing.length-1];if(w&&w.m&&!w.m.userData.t14){w.m.userData.t14=1;w.m.traverse(o=>{if(o.isSprite){o.scale.multiplyScalar(.6);if(o.userData.base)o.userData.base*=.6;}});}return r;};
/* 화면 흔들림 배율 */
const _shakeT=shake;shake=function(a){_shakeT(a*(save.shakeK/100));};

/* ================= 속도감 ================= */
const DUSTN=150,dustPos=new Float32Array(DUSTN*6),dustCol=new Float32Array(DUSTN*6),dust=[];
for(let i=0;i<DUSTN;i++){const a=Math.random()*TAU,r=rnd(4,26);dust.push({x:Math.cos(a)*r,y:Math.sin(a)*r*.75+1,z:rnd(-170,14),b:rnd(.35,1)});}
const dustGeo=new THREE.BufferGeometry();dustGeo.setAttribute('position',new THREE.BufferAttribute(dustPos,3));dustGeo.setAttribute('color',new THREE.BufferAttribute(dustCol,3));
const dustL=new THREE.LineSegments(dustGeo,new THREE.LineBasicMaterial({vertexColors:true,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false,opacity:.75}));dustL.frustumCulled=false;scene.add(dustL);
const DUST_C={hyper:[.45,.9,1],dread:[1,.75,.5],asteroid:[1,.8,.6],solar:[1,.7,.45],canyon:[.75,.9,1]};
let swayT=0;
function speedUpdate(d,spd,play){const hyper=sector===SECTORS.hyper&&!boss;const c=DUST_C[sectKey]||[.7,.82,1];const len=1.8+spd*.085;
 for(let i=0;i<DUSTN;i++){const s=dust[i];s.z+=spd*2.9*d;if(s.z>16){s.z=rnd(-180,-120);const a=Math.random()*TAU,r=rnd(4,26);s.x=Math.cos(a)*r;s.y=Math.sin(a)*r*.75+1;}
  const k=i*6,fade=clamp((s.z+180)/60,0,1)*s.b;dustPos[k]=s.x;dustPos[k+1]=s.y;dustPos[k+2]=s.z;dustPos[k+3]=s.x;dustPos[k+4]=s.y;dustPos[k+5]=s.z-len;
  dustCol[k]=c[0]*fade;dustCol[k+1]=c[1]*fade;dustCol[k+2]=c[2]*fade;dustCol[k+3]=dustCol[k+4]=dustCol[k+5]=0;}
 dustGeo.attributes.position.needsUpdate=true;dustGeo.attributes.color.needsUpdate=true;dustL.visible=state==='play'||state==='pause';
 dustL.material.opacity=boss?.45:hyper?.95:.75;
 if(play&&!boss&&P.alive){swayT+=d;if(Math.random()<d*(hyper?6:1.5))shake(hyper?.08:.04);}}

const _extUpdateT=extUpdate;extUpdate=function(d,spd,play){_extUpdateT(d,spd,play);const rd=Math.min(.1,d/Math.max(.05,timeScale));brightUpdate(rd);speedUpdate(Math.min(d,.05),spd,play);};

/* ================= 설정 패널 ================= */
{const st=document.createElement('style');st.textContent=`#setP{position:fixed;inset:0;z-index:60;display:none;align-items:center;justify-content:center;background:rgba(0,2,10,.55);backdrop-filter:blur(3px)}
#setP.on{display:flex}#setP .sp{width:min(380px,90vw);padding:22px 22px 18px;border-radius:18px;border:1px solid rgba(70,230,255,.35);background:linear-gradient(180deg,rgba(10,20,46,.97),rgba(4,8,24,.97));color:#dff4ff;font:600 14px system-ui,sans-serif;box-shadow:0 10px 40px rgba(0,0,0,.6)}
#setP h3{margin:0 0 14px;font-size:20px;color:#7ff6ff;letter-spacing:.04em}
#setP .row{display:grid;grid-template-columns:86px 1fr 46px;align-items:center;gap:10px;margin:12px 0}#setP .row span:last-child{text-align:right;color:#9fdcff;font-variant-numeric:tabular-nums}
#setP input[type=range]{width:100%;accent-color:#46e6ff}#setP .chk{display:flex;gap:18px;margin:14px 0 4px;flex-wrap:wrap}#setP label.c{display:flex;align-items:center;gap:7px;cursor:pointer}
#setP .hint{font:500 12px system-ui,sans-serif;color:#8fb0c8;margin-top:6px}#setP .bt{display:flex;gap:10px;margin-top:16px}#setP .bt button{flex:1;padding:11px;border-radius:12px;border:1px solid rgba(70,230,255,.4);background:rgba(20,60,90,.6);color:#bff8ff;font:700 14px system-ui,sans-serif;cursor:pointer}
#setP .bt button.sub{background:transparent;color:#8fb0c8}
body.title-on #sysCtl{top:max(3px,env(safe-area-inset-top));left:max(10px,env(safe-area-inset-left));right:auto;flex-direction:row;gap:6px}body.title-on #sysCtl button{width:31px;height:31px;font-size:13px}body.title-on #volBox{position:absolute;top:38px;left:0}`;document.head.appendChild(st);
 const p=document.createElement('div');p.id='setP';p.innerHTML=`<div class="sp" role="dialog" aria-label="설정"><h3>⚙ 설정</h3>
 <div class="row"><span>밝기</span><input id="sBright" type="range" min="50" max="150" step="5"><span id="sBrightN"></span></div>
 <div class="row"><span>빛 번짐</span><input id="sBloom" type="range" min="0" max="150" step="5"><span id="sBloomN"></span></div>
 <div class="row"><span>화면 흔들림</span><input id="sShake" type="range" min="0" max="150" step="10"><span id="sShakeN"></span></div>
 <div class="row"><span>음량</span><input id="sVol" type="range" min="0" max="100" step="5"><span id="sVolN"></span></div>
 <div class="chk"><label class="c"><input id="sMute" type="checkbox">음소거</label><label class="c"><input id="sLow" type="checkbox">절전 그래픽</label></div>
 <div class="hint">화면이 너무 밝으면 '밝기'나 '빛 번짐'을 낮추세요. 설정은 자동 저장됩니다.</div>
 <div class="bt"><button class="sub" id="sReset" type="button">기본값</button><button id="sClose" type="button">닫기</button></div></div>`;document.body.appendChild(p);
 const b=document.createElement('button');b.id='setBtn';b.type='button';b.title='설정';b.textContent='⚙';const sc=$('sysCtl');sc.insertBefore(b,sc.firstChild);}
function syncSet(){$('sBright').value=save.bright;$('sBrightN').textContent=save.bright+'%';$('sBloom').value=save.bloom;$('sBloomN').textContent=save.bloom+'%';$('sShake').value=save.shakeK;$('sShakeN').textContent=save.shakeK+'%';
 $('sVol').value=Math.round(AU.vol*100);$('sVolN').textContent=Math.round(AU.vol*100)+'%';$('sMute').checked=!!AU.muted;$('sLow').checked=!!lowQ;}
let setPaused=false;
function openSet(){if(state==='play'){togglePause();setPaused=true;}else setPaused=false;syncSet();$('setP').classList.add('on');SFX.click&&SFX.click();}
function closeSet(){$('setP').classList.remove('on');persist();if(setPaused&&state==='pause')togglePause();setPaused=false;}
$('setBtn').addEventListener('click',openSet);$('sClose').addEventListener('click',closeSet);$('setP').addEventListener('click',e=>{if(e.target.id==='setP')closeSet();});
$('sBright').addEventListener('input',e=>{save.bright=+e.target.value;syncSet();brightUpdate(1);});
$('sBloom').addEventListener('input',e=>{save.bloom=+e.target.value;syncSet();brightUpdate(1);});
$('sShake').addEventListener('input',e=>{save.shakeK=+e.target.value;syncSet();});
$('sVol').addEventListener('input',e=>{auInit&&auInit();setVol(+e.target.value/100);syncSet();});
$('sMute').addEventListener('change',e=>{auInit&&auInit();auMute(e.target.checked);save.muted=AU.muted;persist();syncAudioUI&&syncAudioUI();});
$('sLow').addEventListener('change',e=>{setLowQuality(e.target.checked);const q=$('btnQuality');if(q)q.textContent=lowQ?'그래픽: 절전':'그래픽: 고품질';});
$('sReset').addEventListener('click',()=>{save.bright=100;save.bloom=100;save.shakeK=100;syncSet();brightUpdate(1);persist();});
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('setP').classList.contains('on')){e.stopPropagation();closeSet();}},true);
$('btnResume').insertAdjacentHTML('afterend','<button class="btn2" id="btnSetP" type="button">설정 (밝기·소리)</button>');
$('btnSetP').addEventListener('click',()=>{syncSet();setPaused=false;$('setP').classList.add('on');});
{const q=$('btnQuality');if(q)q.insertAdjacentHTML('afterend','<button class="btn2" id="btnSetT" type="button">⚙ 설정</button>');const t=$('btnSetT');if(t)t.addEventListener('click',openSet);}
/* 조작법 카드에 설정 안내 한 줄 */
{const _hT=helpHTML;helpHTML=function(m){const s=_hT(m);if(m==='mini')return s;return s.replace('<div class="tip"','<div class="row"><div class="k"><kbd>⚙</kbd></div><div class="d">설정<small>밝기 · 빛 번짐 · 화면 흔들림 · 음량 조절</small></div></div><div class="tip"');};}
setInterval(()=>document.body.classList.toggle('title-on',state!=='play'&&state!=='pause'),250);
brightUpdate(1);
