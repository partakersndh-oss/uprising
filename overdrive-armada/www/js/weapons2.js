/* 오버드라이브 아마다 — 무기 체계 v5: 8종 특징 무기, 2슬롯, 전설 각성, 신화 융합, 승격 시네마틱 */
'use strict';
R.localClippingEnabled=true;
/* ================= 무기 정의 ================= */
WEAPONS.inferno={name:'인페르노 방사기',desc:'근거리 화염 분사 · 화상 누적 지속 피해 · 사거리 짧음',cost:3000,col:'#ff8a30'};
WEAPONS.graviton={name:'그래비톤 투사기',desc:'중력정을 쏴 적과 탄을 빨아들인 뒤 붕괴 폭발',cost:3400,col:'#b880ff'};
const WD={
 blaster:{tag:'확산형',st:[2,4,4,4],sp:'레벨마다 탄 갈래 증가 · 잡몹 정리',leg:'노바 스톰',legSp:'황금 확산탄 + 추적 별탄',c:0x7ff6ff},
 laser:{tag:'관통 지속형',st:[3,5,5,2],sp:'직선 위 모든 적을 동시에 녹임',leg:'프리즘 랜스',legSp:'3중 광선 + 점화',c:0x50c8ff},
 plasma:{tag:'광역 폭발형',st:[4,1,4,5],sp:'착탄 지점 범위 폭발',leg:'플라즈마 메테오',legSp:'폭발이 3개 집속탄으로 분열',c:0x7affc8},
 rail:{tag:'장갑 관통 저격형',st:[5,2,5,1],sp:'보스 부위 피해 ×1.5 · 다중 관통',leg:'가우스 트라이던트',legSp:'3연 레일 + 착탄 충격파',c:0xd0a0ff},
 arc:{tag:'연쇄 자동조준형',st:[3,4,2,3],sp:'조준 불필요 · 적 사이를 튀는 번개',leg:'썬더 돔',legSp:'8연쇄 + 주기적 낙뢰',c:0xa0e0ff},
 wave:{tag:'탄 소거 방어형',st:[3,2,4,4],sp:'파동 경로의 적 탄을 지움',leg:'오로라 웨이브',legSp:'3중 파동 · 폭 확대',c:0xc890ff},
 inferno:{tag:'근접 화염형',st:[5,5,1,3],sp:'최고 근접 DPS · 화상 누적',leg:'블루 헬파이어',legSp:'청염 · 사거리 1.5배 · 화상 확산',c:0xff8a30},
 graviton:{tag:'중력 제어형',st:[4,1,3,5],sp:'적·탄을 끌어모은 뒤 붕괴',leg:'이벤트 호라이즌',legSp:'중력정 2개 · 흡수 탄으로 실드 회복',c:0xb880ff},
};
const MYTH={
 galaxia:{name:'갈락시아 개틀링',parts:['blaster','rail'],desc:'초고속 관통 별빛탄 난사 + 추적 미사일 폭풍',c:0xfff0a0,pw:'화력 약 ×3'},
 zeus:{name:'제우스의 심판',parts:['arc','laser'],desc:'거대 신뢰 광선 + 모든 적에게 뻗는 번개 가지',c:0xb0f0ff,pw:'화력 약 ×3.2'},
 singularity:{name:'특이점 붕괴포',parts:['graviton','plasma'],desc:'초거대 블랙홀 투사 · 붕괴 시 전장 소멸',c:0xd090ff,pw:'화력 약 ×3.5'},
 solarring:{name:'솔라 플레어 링',parts:['inferno','wave'],desc:'퍼져 나가는 태양 화염 고리 · 탄 소각 · 화상',c:0xffb050,pw:'화력 약 ×3'},
 armageddon:{name:'아마겟돈 일제포',parts:null,desc:'두 전설 무기 동시 최대 출력 + 미사일 비',c:0xff6080,pw:'화력 약 ×2.6'},
};
function mythOf(a,b){for(const k in MYTH){const p=MYTH[k].parts;if(p&&p.includes(a)&&p.includes(b))return k;}return'armageddon';}
const wNm=s=>!s?'':s.myth?MYTH[s.myth].name:s.leg?WD[s.k].leg:WEAPONS[s.k].name;
P.ws=[{k:'blaster',lv:1,leg:false,t:0},null];
function upTarget(){for(const s of P.ws)if(s&&!s.leg&&!s.myth)return s;return null;}
Object.defineProperty(P,'wlv',{configurable:true,get(){const t=upTarget();return t?t.lv:10;},set(v){const t=upTarget(),cur=t?t.lv:10,dl=Math.round(v-cur);if(dl>0)addLevels(dl);else if(dl<0&&t)t.lv=Math.max(1,t.lv+dl);}});
Object.defineProperty(P,'weapon',{configurable:true,get(){const A=P.ws&&P.ws[0];return!A?'blaster':A.myth?MYTH[A.myth].parts?MYTH[A.myth].parts[0]:A.a:A.k;},set(k){acquire(k);}});
function acquire(k){if(!WEAPONS[k]||!P.ws)return;const A=P.ws[0],B=P.ws[1];if(A&&!A.myth&&A.k===k)return;if(B&&B.k===k)return;
 const lv=Math.min(9,Math.max(3,(A&&!A.myth?A.lv:8)-3));P.ws[1]={k,lv,leg:false,t:0};if(state==='play'){toast(`2번 슬롯 장착 · ${WEAPONS[k].name} Lv${lv}`);ring(P.x,P.y,0,1,WD[k].c,.5);}}
function addLevels(n){for(let i=0;i<n;i++){const t=upTarget();if(!t){if(P.alive){P.shield=Math.min(P.maxShield,P.shield+6);run&&(run.score+=500);}continue;}
  const res=t===P.ws[1]&&P.ws[0]&&(P.ws[0].leg||P.ws[0].myth);t.lv=Math.min(10,t.lv+(res?2:1));if(t.lv>=10&&!t.leg)queueCine({type:'legend',s:t});}}
/* ================= 화상 / 중력정 ================= */
const burns=new Set();
function applyBurn(t,dps,dur){if(!t||!t.alive)return;t.burn=t.burn||{dps:0,t:0};t.burn.dps=Math.max(t.burn.dps,dps);t.burn.t=Math.max(t.burn.t,dur);burns.add(t);}
function updateBurns(d){for(const t of burns){if(!t.alive||!t.burn||t.burn.t<=0){if(t.burn)t.burn.dps=0;burns.delete(t);continue;}t.burn.t-=d;const p=tpos(t);damageTarget(t,t.burn.dps*d,p.x,p.y,p.z,true);
  if(Math.random()<.35)fire.spawn(p.x+rnd(-t.r,t.r)*.6,p.y+rnd(-t.r,t.r)*.6,p.z,rnd(-1,1),rnd(1,3),rnd(-1,1),1.4,.5,.12,.4,rnd(.8,1.6),1,.3,.6);}}
const wells=[];
function spawnWell(x,y,o){const g=new THREE.Group();g.add(mesh(GEO.sph,new THREE.MeshBasicMaterial({color:0x000000}),0,0,0,0,0,0,.8));const rg=mesh(GEO.torT,basicAdd(o.col||0xb070ff,.9),0,0,0,0,0,0,1.4);g.add(rg);const rg2=mesh(GEO.tor,basicAdd(0xffffff,.7),0,0,0,PI/2.5,0,0,1.8);g.add(rg2);
 const gl=glow(o.col||0xb070ff,5,.8,true);g.add(gl);g.position.set(x,y,-2);scene.add(g);wells.push({g,rg,rg2,gl,ph:0,t:0,R:o.R,dps:o.dps,boom:o.boom,sc:o.sc||1,heal:o.heal,col:o.col||0xb070ff,stopZ:o.stopZ||-36});SFX.grav(x);}
function updateWells(d){for(let i=wells.length-1;i>=0;i--){const w=wells[i],p=w.g.position;w.t+=d;w.rg.rotation.z+=d*6;w.rg2.rotation.z-=d*4;
  if(w.ph===0){p.z-=58*d;w.g.scale.setScalar(w.sc*(.6+w.t));if(p.z<=w.stopZ||w.t>1){w.ph=1;w.t=0;ring(p.x,p.y,p.z,w.R/4,w.col,.5);}}
  else if(w.ph===1){const k=Math.min(1,w.t/.3);w.g.scale.setScalar(w.sc*(1.4+k*.8+Math.sin(w.t*20)*.08));w.gl.scale.setScalar(w.R*1.8);
   for(let s=0;s<5;s++){const a=rnd(0,TAU),r=w.R*rnd(.6,1.2);sparks.spawn(p.x+Math.cos(a)*r,p.y+Math.sin(a)*r,p.z+rnd(-1,1),-Math.cos(a)*r*1.8-Math.sin(a)*6,-Math.sin(a)*r*1.8+Math.cos(a)*6,0,.8,.5,1.7,.5,.7,0);}
   for(const e of enemies){if(!e.alive||e.type==='frigate')continue;const dx=p.x-e.pos.x,dy=p.y-e.pos.y,dz=p.z-e.pos.z,dd=Math.hypot(dx,dy,dz);if(dd<w.R*1.7&&dd>.5){const f=Math.min(1,d*2.2);e.pos.x+=dx*f;e.pos.y+=dy*f;e.pos.z+=dz*f*.6;e.x0=e.pos.x;e.y0=e.pos.y;}}
   for(const b of ebs){if(!b.on)continue;const q=b.s.position,dd=q.distanceTo(p);if(dd<w.R*1.4){q.lerp(p,Math.min(1,d*4));if(dd<1.4){b.on=false;b.s.visible=false;if(w.heal&&P.alive)P.shield=Math.min(P.maxShield,P.shield+.6);}}}
   {const ins=targetsList().filter(t=>tpos(t).distanceTo(p)<w.R+t.r),f=1/Math.sqrt(Math.max(1,ins.length));for(const t of ins){const q=tpos(t);damageTarget(t,w.dps*d*f,q.x,q.y,q.z,true);}}
   if(w.t>2.4){w.ph=2;explode(p.x,p.y,p.z,3+w.sc*1.5,[.7,.4,1.4],w.col);flare(p.x,p.y,p.z,30*w.sc,w.col,.5);for(let k=0;k<3;k++)ring(p.x,p.y,p.z,(w.R+2+k*2)/5,k%2?0xffffff:w.col,.5+k*.15);
    {const ins=targetsList().filter(t=>tpos(t).distanceTo(p)<w.R+2+t.r),f=1/Math.sqrt(Math.max(1,ins.length));for(const t of ins){const q=tpos(t);damageTarget(t,w.boom*f,q.x,q.y,q.z);}}scene.remove(w.g);w.g.traverse(o=>o.material&&o.material.dispose());wells.splice(i,1);}}}}
/* 솔라 링 */
const srings=[];{const g=new THREE.TorusGeometry(1,.06,6,72);for(let i=0;i<10;i++){const m=new THREE.Group();m.add(new THREE.Mesh(g,basicAdd(0xffa040,.9)),new THREE.Mesh(new THREE.TorusGeometry(1,.02,4,72),basicAdd(0xffffff,.9)));m.visible=false;scene.add(m);srings.push({m,on:false,r:1,hits:[],dmg:0,pz:0});}}
function fireSRing(x,y,dmg){const o=srings.find(s=>!s.on);if(!o)return;o.on=true;o.m.visible=true;o.m.position.set(x,y,-2);o.r=1.5;o.hits.length=0;o.dmg=dmg;o.pz=-2;}
function updateSRings(d){for(const o of srings){if(!o.on)continue;const p=o.m.position;o.pz=p.z;p.z-=66*d;o.r=Math.min(16,o.r+d*16);o.m.scale.setScalar(o.r);
  for(const b of ebs){if(!b.on)continue;const q=b.s.position;if(Math.abs(q.z-p.z)<2.5&&Math.abs(Math.hypot(q.x-p.x,q.y-p.y)-o.r)<1.4){b.on=false;b.s.visible=false;fire.spawn(q.x,q.y,q.z,0,1,0,1.4,.6,.2,.3,1,0);}}
  for(const t of targetsList()){if(o.hits.includes(t))continue;const q=tpos(t);if(q.z+t.r<p.z||q.z-t.r>o.pz+1)continue;const rr=Math.hypot(q.x-p.x,q.y-p.y);if(rr<o.r+t.r){o.hits.push(t);damageTarget(t,o.dmg,q.x,q.y,q.z);applyBurn(t,o.dmg*.35,3);}}
  if(p.z<-230){o.on=false;o.m.visible=false;}}}
/* ================= 발사 함수 ================= */
PBG.lg=new THREE.BoxGeometry(.22,.22,3.2);PBM.lg=basicAdd(0xffe070);PBG.st=new THREE.BoxGeometry(.12,.12,5.5);PBM.st=basicAdd(0xfff4c0);
const LV=s=>s.leg?13:s.lv,LM=s=>s.leg?1.6:1,TB=()=>1+P.tier*.1;
const FIRE={
 blaster(s,d,m){s.t-=d;if(s.t>0)return;const L=LV(s),x=P.x,y=P.y,dmg=(1+L*.28)*LM(s)*m,T=s.leg?'lg':'bl';s.t=Math.max(.06,.15-L*.01);
  firePB(T,x-.4,y,-1.5,0,0,dmg);firePB(T,x+.4,y,-1.5,0,0,dmg);if(P.tier>=2){firePB(T,x-1.2,y-.05,-1,0,0,dmg);firePB(T,x+1.2,y-.05,-1,0,0,dmg);}
  if(L>=3){firePB(T,x-.6,y,-1.5,-7,0,dmg);firePB(T,x+.6,y,-1.5,7,0,dmg);}if(L>=6){firePB(T,x-.6,y+.2,-1.5,-14,1,dmg);firePB(T,x+.6,y+.2,-1.5,14,1,dmg);}if(L>=8){firePB(T,x,y+.5,-1.5,0,4,dmg);firePB(T,x,y-.5,-1.5,0,-4,dmg);}
  if(s.leg){firePB(T,x,y,-1.5,-21,2,dmg);firePB(T,x,y,-1.5,21,2,dmg);s.n=(s.n||0)+1;if(s.n%4===0)for(const sd of[-1,1])fireMissile(x+sd*1.2,y,-.5,sd);}SFX.blaster(x);},
 laser(s,d,m){const L=LV(s),x=P.x,y=P.y,w=(.22+L*.035)*(s.leg?1.3:1),dps=(16+L*5.5)*TB()*LM(s)*m,beams=s.leg||L>=5?3:1;SFX.laser(true);s.on=true;
  for(let k=0;k<3;k++){const b=laserBeams[k];b.visible=k<beams;if(!b.visible)continue;b.children[0].material.color.setHex(s.leg?0xffe0a0:0x50c8ff);const bx=x+(k===0?0:k===1?-1.3:1.3),by=y-.1,ww=k?w*(s.leg?.85:.6):w;b.position.set(bx,by,-111);b.scale.set(ww*(1+Math.sin(clock*60+k)*.15),ww*(1+Math.sin(clock*55+k)*.15),220);
   for(const t of targetsList()){const p=tpos(t);if(p.z>0)continue;if(Math.abs(p.x-bx)<ww+t.r*.75&&Math.abs(p.y-by)<ww+t.r*.75){damageTarget(t,dps*(k?(s.leg?.75:.5):1)*d,p.x,p.y,p.z+t.r*.5,true);if(s.leg)applyBurn(t,dps*.12,1.5);}}
   for(const g of gates){if(g.used)continue;for(const sd of g.sides)if(Math.abs(bx-sd.x)<4.7&&g.g.position.z<0&&g.g.position.z>-200&&Math.random()<d*14)gateHit(sd);}}},
 plasma(s,d,m){s.t-=d;if(s.t>0)return;const L=LV(s),x=P.x,y=P.y,pd=(7+L*2.2)*LM(s)*m;s.t=Math.max(.32,.62-L*.03);const set=b=>{if(b&&s.leg){b.cluster=true;b.R0=4.2;}};
  set(firePB('pl',x,y,-2,0,0,pd,0,-80));if(L>=5){set(firePB('pl',x-1.4,y,-1.5,-4,0,pd*.6,0,-80));set(firePB('pl',x+1.4,y,-1.5,4,0,pd*.6,0,-80));}SFX.plasma(x);},
 rail(s,d,m){s.t-=d;if(s.t>0)return;const L=LV(s),x=P.x,y=P.y,dmg=(1+L*.28)*1.9*LM(s)*m,pr=2+Math.floor(L/3);s.t=Math.max(.09,.16-L*.007);
  const sh=b=>{if(!b)return;b.ap=1.5;if(s.leg)b.onHit=(t,hx,hy,hz)=>{ring(hx,hy,hz,.5,0xd0a0ff,.3);for(const u of targetsList()){const q=tpos(u);if(u!==t&&q.distanceTo(_v.set(hx,hy,hz))<3.5)damageTarget(u,b.dmg*.35,q.x,q.y,q.z,true);}};};
  sh(firePB('rl',x,y,-2,0,0,dmg,pr,-280));if(L>=4||s.leg){sh(firePB('rl',x-.9,y,-1.5,0,0,dmg*.75,pr,-280));sh(firePB('rl',x+.9,y,-1.5,0,0,dmg*.75,pr,-280));}if(L>=8&&P.tier>=2){sh(firePB('rl',x-1.8,y,-1,-3,0,dmg*.5,pr,-280));sh(firePB('rl',x+1.8,y,-1,3,0,dmg*.5,pr,-280));}SFX.rail(x);},
 arc(s,d,m){s.t-=d;if(s.leg){s.dt=(s.dt||1.2)-d;if(s.dt<=0){s.dt=1.2;const ts=targetsList().filter(t=>tpos(t).z<0).sort(()=>Math.random()-.5).slice(0,4);for(const t of ts){const p=tpos(t);boltLine(p.x+rnd(-2,2),p.y+22,p.z-10,p.x,p.y,p.z,2);damageTarget(t,32*m*TB(),p.x,p.y,p.z);ring(p.x,p.y,p.z,.6,0xa0e0ff,.3);}if(ts.length)SFX.thunder(P.x);}}
  if(s.t>0)return;const L=LV(s),x=P.x,y=P.y;s.t=Math.max(.085,.17-L*.008);const from=V3(x,y,-1.5),all=targetsList();let best=null,bd=1e9;
  for(const t of all){const p=tpos(t);if(p.z>0)continue;const lat=Math.hypot(p.x-x,p.y-y),bo=!!t.kind;if(!bo&&(p.z<-95||lat>6+Math.abs(p.z)*.12))continue;const dd=lat*3+Math.abs(p.z)*.4;if(dd<bd){bd=dd;best=t;}}
  if(!best){arcBolt(from,V3(x+rnd(-1,1),y+rnd(-1,1),-14),.5);return;}const n=s.leg?8:2+Math.floor(L/3),hit=[best];let cur=best,a=from;const base=(2.6+L*.5)*TB()*LM(s)*m;
  for(let i=0;i<=n&&cur;i++){const p=tpos(cur);const fall=Math.pow(s.leg?.9:.8,i)*(cur.kind&&p.z<-95?.6:1);arcBolt(a,p,i?.5:.9);damageTarget(cur,base*fall,p.x,p.y,p.z);for(let k=0;k<3;k++)sparks.spawn(p.x,p.y,p.z,rnd(-6,6),rnd(-6,6),rnd(-6,6),.7,1.2,1.8,.25,.6,2);
   a=p.clone();let nx=null,nd=196;for(const t of all){if(hit.includes(t))continue;const q=tpos(t),dd=q.distanceToSquared(p);if(dd<nd){nd=dd;nx=t;}}if(nx)hit.push(nx);cur=nx;}SFX.arc(x);},
 wave(s,d,m){s.t-=d;if(s.t>0)return;const L=LV(s),x=P.x,y=P.y,dm=(9+L*2.4)*TB()*LM(s)*m;s.t=Math.max(.4,.74-L*.03);fireWave(x,y,dm);if(L>=5||s.leg){fireWave(x,y+1.7,dm*.6);fireWave(x,y-1.7,dm*.6);}
  if(s.leg){const o=wavePoolM.filter(w=>w.on&&w.g.position.z>-3);o.forEach(w=>{w.w=8;w.g.children[0].material.color.setHex(0x80ffd0);});}SFX.wave(x);},
 inferno(s,d,m){const L=LV(s),x=P.x,y=P.y,R0=(s.leg?75:50),dps=(22+L*6)*TB()*LM(s)*m,col=s.leg?[.5,1,2.2]:[2,.9,.25];s.on=true;
  for(let k=0;k<(lowQ?4:7);k++){const sp=rnd(1.3,1.8)*R0,sx=rnd(-.22,.22),sy=rnd(-.18,.18);fire.spawn(x+rnd(-.3,.3),y-.1,-1.6,sx*sp,sy*sp,-sp,col[0],col[1],col[2],rnd(.45,.6),rnd(.8,1.4),.6,rnd(3,5),.5);}
  if(Math.random()<.3)smoke.spawn(x,y,-R0*.6,rnd(-4,4),rnd(1,3),-R0*.6,.12,.08,.06,1.2,2,1,5,.35);
  for(const t of targetsList()){const p=tpos(t);if(p.z>1||p.z<-R0-t.r)continue;const lat=Math.hypot(p.x-x,p.y-y);if(lat<1.2+Math.abs(p.z)*.13+t.r*.5){damageTarget(t,dps*d,p.x,p.y,p.z,true);applyBurn(t,dps*.12,2.5);}}
  for(const b of ebs){if(b.on&&b.s.position.z>-R0*.5&&Math.hypot(b.s.position.x-x,b.s.position.y-y)<1.2+Math.abs(b.s.position.z)*.15&&Math.random()<d*6){b.on=false;b.s.visible=false;}}SFX.flame(x);},
 graviton(s,d,m){s.t-=d;if(s.t>0)return;const L=LV(s),x=P.x,y=P.y;s.t=Math.max(1.1,1.8-L*.06);const o={R:(6+L*.25)*(s.leg?1.3:1),dps:(14+L*3)*TB()*LM(s)*m,boom:(40+L*10)*TB()*LM(s)*m,heal:s.leg};
  if(s.leg){spawnWell(x-3,y,o);spawnWell(x+3,y,{...o,stopZ:-46});}else spawnWell(x,y,o);},
};
const MYTHF={
 galaxia(s,d,m){s.t-=d;s.mt=(s.mt||0)-d;const x=P.x,y=P.y,dmg=(9+P.tier*1.5)*m;if(s.t<=0){s.t=.045;s.ang=(s.ang||0)+.5;for(let k=0;k<3;k++){const a=s.ang+k*TAU/3,vx=Math.cos(a)*9,vy=Math.sin(a)*5;const b=firePB('st',x+Math.cos(a)*.8,y+Math.sin(a)*.5,-1.5,vx,vy,dmg,6,-300);if(b)b.ap=1.5;}SFX.rail(x);}
  if(s.mt<=0){s.mt=.35;for(const sd of[-1,1,-1,1])fireMissile(x+sd*rnd(.5,2),y+rnd(-.5,.5),-.5,sd);}},
 zeus(s,d,m){const x=P.x,y=P.y,dps=150*TB()*m;SFX.laser(true);s.on=true;
  for(let k=0;k<3;k++){const b=laserBeams[k];b.visible=true;b.children[0].material.color.setHex(k?0x90e0ff:0xffffff);const bx=x+(k===0?0:k===1?-1.6:1.6),ww=k?.5:1.1;b.position.set(bx,y-.1,-111);b.scale.set(ww*(1+Math.sin(clock*70+k)*.2),ww*(1+Math.sin(clock*64+k)*.2),220);
   for(const t of targetsList()){const p=tpos(t);if(p.z>0)continue;if(Math.abs(p.x-bx)<ww+t.r*.75&&Math.abs(p.y-y)<ww+t.r*.75){damageTarget(t,dps*(k?.4:1)*d,p.x,p.y,p.z,true);applyBurn(t,20*m,1.2);}}}
  s.t-=d;if(s.t<=0){s.t=.12;const ts=targetsList().filter(t=>{const p=tpos(t);return p.z<0&&Math.abs(p.x-x)<22;}).sort((a,b)=>tpos(b).z-tpos(a).z).slice(0,6);
   for(const t of ts){const p=tpos(t);arcBolt(V3(x,y,Math.max(p.z,-120)*.5),p,1.2);damageTarget(t,16*TB()*m,p.x,p.y,p.z);}if(ts.length)SFX.arc(x);}},
 singularity(s,d,m){s.t-=d;s.mt=(s.mt||.3)-d;const x=P.x,y=P.y;if(s.t<=0){s.t=1.6;spawnWell(x,y,{R:11,dps:70*TB()*m,boom:650*TB()*m,sc:2.2,col:0xd090ff,heal:true,stopZ:-44});}
  if(s.mt<=0){s.mt=.3;const b=firePB('pl',x+rnd(-1,1),y+rnd(-.5,.5),-2,rnd(-3,3),rnd(-1,1),34*TB()*m,0,-90);if(b){b.cluster=true;b.R0=4;}}},
 solarring(s,d,m){s.t-=d;if(s.t<=0){s.t=.42;fireSRing(P.x,P.y,30*TB()*m);SFX.wave(P.x);}FIRE.inferno({leg:true,lv:10},d,m*.6);},
 armageddon(s,d,m){s.sa=s.sa||{k:s.a,lv:10,leg:true,t:0};s.sb=s.sb||{k:s.b,lv:10,leg:true,t:0};FIRE[s.a](s.sa,d,m*WB[s.a]*LB[s.a]);FIRE[s.b](s.sb,d,m*WB[s.b]*LB[s.b]);s.mt=(s.mt||0)-d;if(s.mt<=0){s.mt=.5;for(let k=0;k<4;k++)fireMissile(P.x+rnd(-3,3),P.y+rnd(0,1),-.5,k%2?1:-1);}},
};
/* ================= 밸런스 계수 (실측 기반) ================= */
const WB={blaster:.71,laser:.75,plasma:.88,rail:1.16,arc:1.32,wave:.61,inferno:1.21,graviton:.57},LB={blaster:.56,laser:.87,plasma:.36,rail:.67,arc:.7,wave:1.23,inferno:1.13,graviton:.49},MB={galaxia:.62,zeus:1.3,singularity:.9,solarring:1.6,armageddon:1};
/* ================= 사격 루프 교체 ================= */
playerFire=function(d){if(!P.alive)return;const x=P.x,y=P.y,sc=P.model.scale.x;let las=false;
 P.ws.forEach((s,i)=>{if(!s)return;const mul=i?.75:1;s.on=false;if(s.myth)MYTHF[s.myth](s,d,mul*(MB[s.myth]||1));else FIRE[s.k](s,d,mul*(WB[s.k]||1)*(s.leg?(LB[s.k]||1):1));if(s.on&&(s.k==='laser'||s.myth==='zeus'))las=true;});
 if(!las){laserBeams.forEach(b=>b.visible=false);SFX.laser(false);}
 const A=P.ws[0],L=A?(A.myth?16:LV(A)):1;
 const wd=(1+Math.floor(L/4)+(P.wingLv-1))*(P.frame==='atlas'?1.5:1);
 for(const w of wing){w.ft-=d;if(w.ft<=0){w.ft=P.wingLv>=3?.24:.32;firePB('wg',w.m.position.x,w.m.position.y,w.m.position.z-1,0,0,wd);if(P.wingLv>=2)firePB('wg',w.m.position.x,w.m.position.y,w.m.position.z-1,rnd(-3,3),0,wd*.7);}}
 const ml=Math.max(P.subs.missile,P.tier>=3?1:0);
 if(ml){P.misT-=d;if(P.misT<=0){P.misT=[0,1,.75,.55][ml];const hp=P.model.userData.mis;const n=ml===3||P.tier>=4?Math.min(4,hp.length):2;for(let i=0;i<n;i++){const mm=hp[i%hp.length];fireMissile(x+mm[0]*sc,y+mm[1]*sc,mm[2]*sc,Math.sign(mm[0])||1);}}}
 if(P.tier>=4){P.megaT-=d;if(P.megaT<=0){P.megaT=2.8;megaVis=.35;megaBeam.visible=true;SFX.beam(.4,x);shake(.35);fovKick=Math.max(fovKick,4);flare(x,y-.3,-4,14,0x80d8ff);
  const dm=30+L*5;for(const t of targetsList()){const p=tpos(t);if(p.z<0&&Math.abs(p.x-x)<1.8+t.r*.5&&Math.abs(p.y-y)<1.8+t.r*.5)damageTarget(t,dm,p.x,p.y,p.z);}}}
 if(P.subs.nova){P.novaT-=d;if(P.novaT<=0){P.novaT=[0,7,5.5,4][P.subs.nova];const R0=7+P.subs.nova;ring(x,y,0,R0/4.2,0x60e0ff,.5);ring(x,y,-2,R0/5,0xffffff,.4);SFX.nova();
  for(const b of ebs)if(b.on&&Math.hypot(b.s.position.x-x,b.s.position.y-y,b.s.position.z)<R0){b.on=false;b.s.visible=false;}
  for(const t of targetsList()){const p=tpos(t);if(Math.hypot(p.x-x,p.y-y,p.z)<R0+t.r)damageTarget(t,18+P.subs.nova*8,p.x,p.y,p.z);}}}
 const ob=P.subs.orbit?P.subs.orbit+1:0;orbitBlades.forEach((g,k)=>{g.visible=k<ob;if(!g.visible)return;const a=clock*4+k*TAU/ob;g.position.set(x+Math.cos(a)*3,y+Math.sin(a)*2.4,-.5);g.rotation.z=a;
  for(const b of ebs)if(b.on&&g.position.distanceToSquared(b.s.position)<1.2){b.on=false;b.s.visible=false;}
  for(const e of enemies)if(e.alive&&g.position.distanceToSquared(e.pos)<(e.r+.6)**2)damageTarget(e,24*d*P.subs.orbit,e.pos.x,e.pos.y,e.pos.z,true);});};
function plasmaCluster(x,y,z,dmg){for(let k=0;k<3;k++){const a=k*TAU/3+rnd(0,1),px=x+Math.cos(a)*3,py=y+Math.sin(a)*2.2;setTimeout(()=>{if(state!=='play')return;explode(px,py,z,.8,[.4,1,.8],0x60ffc0);for(const t of targetsList()){const q=tpos(t);if(Math.hypot(q.x-px,q.y-py,q.z-z)<3+t.r)damageTarget(t,dmg*.45,q.x,q.y,q.z,true);}},120+k*90);}}
SFX.flame=x=>{if(!throttle('fl',90))return;nz(.14,.07,900,400,'lowpass',{pan:panX(x)});nz(.08,.03,3000,1500,'bandpass',{q:2,pan:panX(x)});};
SFX.grav=x=>{vo('sine',160,60,1,.12,{pan:panX(x),rev:.5});nz(1,.06,300,2000,'bandpass',{q:3,pan:panX(x),atk:.5});};
SFX.awaken=()=>{if(!AU.ctx)return;const t=AU.ctx.currentTime;nz(1.6,.22,200,9000,'bandpass',{q:1.2,rev:.7,must:true,atk:.9});[0,4,7,11,14,19].forEach((n,i)=>{for(const dd of[-10,10])vo('sawtooth',261.6*2**(n/12),261.6*2**(n/12),1.4,.035,{at:t+.9+i*.05,lp:4500,det:dd,rev:.7,must:true});});vo('sine',65,40,2,.4,{at:t+.9,must:true});};
SFX.fusion=()=>{if(!AU.ctx)return;const t=AU.ctx.currentTime;for(let i=0;i<14;i++)vo('square',300+i*90,300+i*90,.06,.03,{at:t+i*i*.008,lp:5000});nz(1.6,.25,100,7000,'bandpass',{q:1,atk:1.4,rev:.8,must:true});
 setTimeout(()=>{SFX.boom(7,0);SFX.fanfare();[0,7,12,16,19,24,28].forEach((n,i)=>{for(const dd of[-12,0,12])vo('sawtooth',196*2**(n/12),196*2**(n/12),2.2,.03,{at:AU.ctx.currentTime+i*.04,lp:5000,det:dd,rev:.8,must:true});});},1550);};
/* ================= 시네마틱 ================= */
const cineQ=[];let cine=null,cineLast=0;
function queueCine(c){cineQ.push(c);}
function startCine(c){cine=c;c.t=0;cineLast=performance.now();tsTarget=.25;$('lb').classList.add('on');P.inv=Math.max(P.inv,2);const el=$('cine');el.className='ov on';$('cineC').className='';
 if(c.type==='legend'){c.s.leg=true;c.dur=2.3;const W=WD[c.s.k];$('cineA').style.display=$('cineB').style.display='none';$('cineC').className='leg';$('cineC').querySelector('small').textContent='LEGENDARY · 전설 무기 각성';$('cineC').querySelector('b').textContent=W.leg;$('cineC').querySelector('p').textContent=`${WEAPONS[c.s.k].name} → ${W.legSp}`;$('cineC').querySelector('.pw').textContent='위력 ×1.6';SFX.awaken();}
 else if(c.type==='fusion'){const A=P.ws[0],B=P.ws[1];c.a=A.k;c.b=B.k;c.my=mythOf(A.k,B.k);c.dur=3.8;const ea=$('cineA'),eb=$('cineB');ea.style.display=eb.style.display='block';ea.textContent=WD[A.k].leg;eb.textContent=WD[B.k].leg;ea.style.setProperty('--c','#'+WD[A.k].c.toString(16).padStart(6,'0'));eb.style.setProperty('--c','#'+WD[B.k].c.toString(16).padStart(6,'0'));
  const my=MYTH[c.my];$('cineC').querySelector('small').textContent='MYTHIC FUSION · 신화 무기 융합';$('cineC').querySelector('b').textContent=my.name;$('cineC').querySelector('p').textContent=my.desc;$('cineC').querySelector('.pw').textContent=my.pw;
  c.orbs=[A.k,B.k].map(k=>{const g=glow(WD[k].c,4,1,true);scene.add(g);const g2=glow(0xffffff,1.6,1,true);g.add(g2);return g;});SFX.fusion();}
 else if(c.type==='tier'){c.dur=2.6;$('cineA').style.display=$('cineB').style.display='none';$('cineC').className='leg';$('cineC').querySelector('small').textContent=`${['','','FRIGATE','CRUISER','DREADNOUGHT'][P.tier]}-CLASS · 함급 승격`;$('cineC').querySelector('b').textContent=TIER_NAME[P.tier-1];$('cineC').querySelector('p').textContent=['','','측면 캐논 · 날개 확장 · 에너지 라인','유도 미사일 · 에너지 블레이드 · 광점 궤도','메가 캐논 · 궤도 드론 · 헤일로 링'][P.tier];$('cineC').querySelector('.pw').textContent='실드 +30';beginReveal();SFX.tierUp();}}
function endCine(){const c=cine;cine=null;tsTarget=1;$('lb').classList.remove('on');$('cine').className='ov';if(c.orbs)c.orbs.forEach(o=>scene.remove(o));if(c.type==='tier')endReveal();
 if(c.type==='legend'||c.type==='fusion'){const A=P.ws[0],B=P.ws[1];if(A&&B&&A.leg&&B.leg&&!A.myth&&!B.myth)queueCine({type:'fusion'});}}
function updateCine(){if(!cine){if(cineQ.length&&state==='play'&&P.alive&&!(boss&&boss.st==='dying'))startCine(cineQ.shift());return;}
 const now=performance.now(),rd=Math.min(.1,(now-cineLast)/1000);cineLast=now;const c=cine;c.t+=rd;P.inv=Math.max(P.inv,1);const x=P.x,y=P.y,k=c.t/c.dur;
 if(c.type==='legend'){const col=WD[c.s.k].c;for(let i=0;i<6;i++){const a=c.t*8+i*TAU/6,r=4*(1-Math.min(1,c.t/1.1))+.5;sparks.spawn(x+Math.cos(a)*r,y+Math.sin(a)*r,rnd(-1,1),-Math.cos(a)*3,-Math.sin(a)*3,0,1.8,1.4,.5,.4,.8,1);}
  if(c.t>.3&&!c.r1){c.r1=1;$('cineC').classList.add('show');}
  if(c.t>1.1&&!c.b1){c.b1=1;for(let i=0;i<4;i++)ring(x,y,0,1.5+i*1.2,i%2?0xffffff:0xffc847,.3+i*.08);flare(x,y,0,40,0xffd080,.3);flash(.5);shake(.7);caKick=.02;for(let i=0;i<120;i++){rndDir(_v);sparks.spawn(x,y,0,_v.x*20,_v.y*20,_v.z*20,1.8,1.4,.5,rnd(.5,1),.8,1.5);}ring(x,y,0,.8,col,.4);}}
 else if(c.type==='fusion'){if(c.t>.2&&!c.m0){c.m0=1;$('cine').classList.add('merge');}
  const kk=Math.min(1,c.t/1.6),R0=6*(1-kk*kk);c.orbs.forEach((o,i)=>{const a=c.t*(4+kk*10)+i*PI;o.position.set(x+Math.cos(a)*R0,y+Math.sin(a)*R0*.6,Math.sin(a)*R0*.4);o.scale.setScalar(4+kk*3);
   if(c.t<1.6){const col=new THREE.Color(WD[i?c.b:c.a].c);sparks.spawn(o.position.x,o.position.y,o.position.z,0,0,0,col.r*1.6,col.g*1.6,col.b*1.6,.35,.9,0);}});
  if(c.t<1.6&&Math.random()<.6)arcBolt(c.orbs[0].position,c.orbs[1].position,1.2);
  if(c.t>1.6&&!c.b1){c.b1=1;c.orbs.forEach(o=>o.visible=false);const cols=[0xff5f6d,0xffc371,0xfff59d,0x7ff6ff,0xb388ff,0xffffff];for(let i=0;i<6;i++)ring(x,y,-i*.5,1.2+i*1.6,cols[i],.35+i*.08);flare(x,y,0,45,0xfff0d0,.35);flash(.5);shake(1.6);caKick=.035;
   for(let i=0;i<150;i++){rndDir(_v);const cc=new THREE.Color().setHSL(Math.random(),1,.6);sparks.spawn(x,y,0,_v.x*30,_v.y*30,_v.z*30,cc.r*1.2,cc.g*1.2,cc.b*1.2,rnd(.6,1.3),.8,1.2);}
   clearEB(true);for(const t of targetsList()){const p=tpos(t);if(t.kind)damageTarget(t,120,p.x,p.y,p.z);else{t.hp=0;killEnemy(t,true);}}
   P.ws=[{k:'myth',myth:c.my,a:c.a,b:c.b,lv:10,leg:true,t:0},null];$('cineA').style.display=$('cineB').style.display='none';$('cine').classList.remove('merge');$('cine').classList.add('reveal');$('cineC').classList.add('show');}
  if(c.t>1.7&&c.t<3.4){for(let i=0;i<4;i++){const a=rnd(0,TAU),cc=new THREE.Color().setHSL((c.t*.5+i*.25)%1,1,.6);sparks.spawn(x+Math.cos(a)*3,y+Math.sin(a)*3,0,Math.cos(a)*-2,Math.sin(a)*-2+3,0,cc.r*1.6,cc.g*1.6,cc.b*1.6,.6,.7,.5);}}}
 else if(c.type==='tier')updateReveal(Math.min(1,c.t/1.5));
 if(c.t>=c.dur)endCine();}
function cineCamHook(rd){if(!cine)return;const x=P.x,y=P.y,c=cine,k=Math.min(1,c.t/c.dur),f=1-Math.exp(-rd*4);let a,dist,h;
 if(c.type==='fusion'){a=.9-k*1.8;dist=11-k*3;h=2.5;}else if(c.type==='tier'){a=-1.1+k*1.4;dist=9+P.tier;h=3;}else{a=.7-k*1.2;dist=9;h=2;}
 camPos.x+=(x+Math.sin(a)*dist-camPos.x)*f;camPos.y+=(y+h-camPos.y)*f;camPos.z+=(Math.cos(a)*dist-camPos.z)*f;lookT.set(x,y,0);}
/* 함급 승격: 홀로그램 스캔 조립 */
let rev=null;
function tierUpCine(){setTier(P.tier+1);P.shield=Math.min(P.maxShield,P.shield+30);P.inv=2;msProgress('tier',P.tier,true);queueCine({type:'tier'});}
tierUp=tierUpCine;
function beginReveal(){const m=P.model;if(!m)return;m.updateMatrixWorld(true);const box=new THREE.Box3().setFromObject(m);const plane=new THREE.Plane(V3(0,0,-1),box.min.z),plane2=new THREE.Plane(V3(0,0,1),-box.min.z);
 const swaps=[],holo=new THREE.Group();const hm=new THREE.MeshBasicMaterial({color:0x60f0ff,wireframe:true,transparent:true,opacity:.45,blending:THREE.AdditiveBlending,depthWrite:false,clippingPlanes:[plane2]});
 m.traverse(o=>{if(o.isMesh){const om=o.material,cm=om.clone();cm.clippingPlanes=[plane];o.material=cm;swaps.push([o,om,cm]);const h=new THREE.Mesh(o.geometry,hm);o.updateMatrixWorld();h.matrixAutoUpdate=false;h.matrix.copy(o.matrixWorld);holo.add(h);}else if(o.isSprite)o.visible=false;});
 holo.matrixAutoUpdate=false;holo.userData.base=m.matrixWorld.clone();scene.add(holo);
 const scan=mesh(GEO.tor,basicAdd(0x60e8ff,.55),0,0,0,0,0,0,1);scene.add(scan);const w=Math.max(box.max.x-box.min.x,box.max.y-box.min.y)*.6+.5;rev={m,plane,plane2,swaps,holo,hm,scan,box,w,ox:P.x,oy:P.y};}
function updateReveal(k){if(!rev)return;const zc=lerp(rev.box.min.z-.5,rev.box.max.z+.5,k*k*(3-2*k));rev.plane.constant=zc;rev.plane2.constant=-zc;const dx=P.x-rev.ox,dy=P.y-rev.oy;
 rev.holo.position.set(dx,dy,0);rev.holo.matrix.makeTranslation(dx,dy,0);rev.plane.constant=zc;rev.scan.position.set(P.x,P.y,zc);rev.scan.scale.setScalar(rev.w*.8*(1+Math.sin(k*40)*.04));rev.scan.material.opacity=k<1?.55:0;rev.hm.opacity=.45*(1-k*.6);
 if(Math.random()<.8){const a=rnd(0,TAU);sparks.spawn(P.x+Math.cos(a)*rev.w,P.y+Math.sin(a)*rev.w*.6,zc,0,0,0,.5,1.6,1.8,.3,.6,0);}
 if(k>=1&&!rev.done){rev.done=1;const m=rev.m,sc=m.scale.x;m.traverse(o=>{if(o.isSprite)o.visible=true;});for(const a of m.userData.tr)flare(P.x+a.x*sc,P.y+a.y*sc,a.z*sc+.5,16,FRAMES[P.frame].accent,.4);for(let i=0;i<4;i++)ring(P.x,P.y,0,1+i,i%2?0xffffff:FRAMES[P.frame].accent,.5+i*.15);flash(.35);shake(.6);$('cineC').classList.add('show');}}
function endReveal(){if(!rev)return;rev.swaps.forEach(([o,om,cm])=>{o.material=om;cm.dispose();});rev.m.traverse(o=>{if(o.isSprite)o.visible=true;});scene.remove(rev.holo);rev.hm.dispose();scene.remove(rev.scan);rev=null;}
/* ================= 함급별 외관 강화 ================= */
const _bsx=buildShip;buildShip=function(f,t,w){const g=_bsx(f,t,w);if(!w)decorate(g,t,f);return g;};
function decorate(g,t,f){const acc=FRAMES[f].accent,s=1/g.scale.x;g.updateMatrixWorld(true);const box=new THREE.Box3().setFromObject(g);const W=(box.max.x-box.min.x)*s/2,Lz=(box.max.z-box.min.z)*s,zc=(box.max.z+box.min.z)/2*s,top=box.max.y*s;
 const fx={motes:[],drones:[],blades:[],halo:null,aura:null};g.userData.fx=fx;const em=glowM(acc,4.5);
 if(t>=2){for(const sd of[-1,1])g.add(B(.05,.05,Lz*.62,em,sd*W*.18,top*.92,zc));g.userData.eng.forEach(e=>e.userData.base*=1.15);}
 if(t>=3){for(const sd of[-1,1]){const bl=mesh(planeG(.5,+(Lz*.55).toFixed(2)),basicAdd(acc,.35),sd*W*.95,0,zc+Lz*.12,-PI/2,0,0);g.add(bl);fx.blades.push(bl);}
  for(let i=0;i<6;i++){const m=glow(acc,.45,1,true);g.add(m);fx.motes.push(m);}}
 if(t>=4){const h=mesh(GEO.tor,basicAdd(acc,.7),0,top*.6,zc+Lz*.42,0,0,0,W*.55);g.add(h);fx.halo=h;
  for(let i=0;i<2;i++){const d=new THREE.Group();d.add(mesh(GEO.oct,M.metal,0,0,0,0,0,0,[.35,.35,.6]));d.add(mesh(GEO.box,em,0,0,-.5,0,0,0,[.08,.08,.5]));d.add(glow(acc,1.4));g.add(d);fx.drones.push(d);}
  const au=glow(acc,W*3.4,.12,true);au.position.z=zc;g.add(au);fx.aura=au;}
 fx.W=W;fx.zc=zc;fx.top=top;}
const ACC_GOLD=new THREE.Color(0xffc040),_tc=new THREE.Color();
function updateShipFx(d){const m=P.model;if(!m||!m.userData.fx)return;const fx=m.userData.fx,c=clock;
 fx.motes.forEach((o,i)=>{const a=c*2+i*TAU/6;o.position.set(Math.cos(a)*fx.W*1.1,Math.sin(a)*fx.W*.4,fx.zc+Math.sin(a*2)*.6);o.material.opacity=.6+.4*Math.sin(c*8+i);});
 fx.blades.forEach((b,i)=>{b.material.opacity=.22+.18*Math.sin(c*10+i*2);b.scale.x=1+Math.sin(c*14+i)*.15;});
 if(fx.halo){fx.halo.rotation.z+=d*2;fx.halo.scale.setScalar(fx.W*.55*(1+Math.sin(c*3)*.04));}
 fx.drones.forEach((o,i)=>{const a=c*1.4+i*PI;o.position.set(Math.cos(a)*fx.W*1.35,fx.top*.5+Math.sin(a*2)*.3,fx.zc+Math.sin(a)*1.2);o.rotation.y=-a;});
 if(fx.aura)fx.aura.material.opacity=.08+.05*Math.sin(c*2);
 const T=smat(P.frame).T,A=P.ws&&P.ws[0];const myth=P.ws&&P.ws.some(s=>s&&s.myth),leg=P.ws&&P.ws.some(s=>s&&s.leg);
 _tc.setHex(FRAMES[P.frame].accent);if(myth)_tc.setHSL((c*.15)%1,1,.6);else if(leg)_tc.lerp(ACC_GOLD,.6+.2*Math.sin(c*3));T.emissive.copy(_tc);T.color.copy(_tc);T.emissiveIntensity=3.2+(myth?1.5:leg?.8:0)+(P.tier-1)*.3;}
/* ================= 훅 연결 ================= */
const _extUpdate=extUpdate;extUpdate=function(d,spd,play){_extUpdate(d,spd,play);if(play){updateBurns(d);updateWells(d);updateSRings(d);}updateCine();updateShipFx(d);};
const _newRun2=newRun;newRun=function(){_newRun2();P.ws=[{k:save.weapon,lv:1+save.up.power,leg:false,t:0},null];burns.clear();wells.forEach(w=>scene.remove(w.g));wells.length=0;cineQ.length=0;if(cine)endCine();};
const _clearWorld=clearWorld;clearWorld=function(){_clearWorld();wells.forEach(w=>scene.remove(w.g));wells.length=0;srings.forEach(o=>{o.on=false;o.m.visible=false;});burns.clear();cineQ.length=0;if(cine){cine.t=cine.dur;endCine();}};
const _updateHUD2=updateHUD;updateHUD=function(){_updateHUD2();const el=$('wname');el.innerHTML=P.ws.map((s,i)=>{if(!s)return i?'<span class="wsl dim">2번 슬롯 비어 있음</span>':'';const cls=s.myth?'myth':s.leg?'leg':'';const pips=s.myth||s.leg?'':` <small>Lv${s.lv}</small>`;return`<span class="wsl ${cls}">${s.myth?'✦ ':s.leg?'★ ':''}${esc(wNm(s))}${pips}</span>`;}).join('');};
const _cardPool=cardPool;cardPool=function(){const c=_cardPool().map(x=>{if(/ 교체$/.test(x.n)){x.n=x.n.replace(/ 교체$/,' 장착');x.d='2번 슬롯에 장착 · 두 무기 동시 사격';}if(x.n==='주무기 강화')x.d='무기 레벨 +2 (레벨 10 → 전설 각성)';return x;});
 const B=P.ws[1];if(B&&!B.leg&&!B.myth)c.push({n:`${WEAPONS[B.k].name} 집중 강화`,d:'2번 슬롯 무기 레벨 +3',r:1,ok:true,f:()=>{B.lv=Math.min(10,B.lv+3);if(B.lv>=10)queueCine({type:'legend',s:B});}});return c;};
const _gateLabel=gateLabel;gateLabel=function(s){const r=_gateLabel(s);if(r&&r[1]==='무기 교체')r[1]='무기 장착';return r;};
/* 격납고 무기 탭 */
const _rh=renderHangar;renderHangar=function(){_rh();if(hgTab!=='weapons')return;const bars=v=>'<span class="bars">'+[1,2,3,4,5].map(i=>`<i class="${i<=v?'on':''}"></i>`).join('')+'</span>';
 $('hgBody').innerHTML=Object.entries(WEAPONS).map(([k,w])=>{const D=WD[k],own=save.weapons[k],sel=save.weapon===k;return`<div class="item${sel?' sel':''}"><div class="sw" style="--c:${w.col}"></div><div class="it"><b>${w.name} <small>${D.tag}</small></b><span>${D.sp}</span>
 <span class="st wstat">피해${bars(D.st[0])} 연사${bars(D.st[1])} 사거리${bars(D.st[2])} 범위${bars(D.st[3])}</span><span class="st">전설: <b class="lgt">${D.leg}</b> — ${D.legSp}</span></div>${own?`<button class="mini" data-act="weapon" data-k="${k}" ${sel?'disabled':''}>${sel?'장착됨':'장착'}</button>`:`<button class="mini buy" data-act="bweapon" data-k="${k}" ${save.credits<w.cost?'disabled':''}>${w.cost.toLocaleString()} CR</button>`}</div>`;}).join('')+
 `<div class="item"><div class="it"><b>신화 융합 레시피</b><span>두 슬롯이 모두 전설이 되면 자동으로 융합돼요.</span>${Object.values(MYTH).map(m=>`<span class="st"><b class="myt">${m.name}</b> = ${m.parts?m.parts.map(p=>WEAPONS[p].name).join(' + '):'그 외 모든 조합'}</span>`).join('')}</div></div>`;};
/* 테스트 룸 확장 */
initTestRoom();
const _testStart=testStart;testStart=function(mode){const m2={legend:'stage',fusion:'stage',tierup:'stage'}[mode]||mode;_testStart(m2);const w2=$('tWeapon2').value;
 if(mode==='tierup'){setTier(1);P.xp=0;setTimeout(()=>{if(state==='play')tierUp();},1500);setTimeout(()=>{if(state==='play')tierUp();},5200);}
 setTimeout(()=>{if(state!=='play')return;if(w2&&w2!==P.ws[0].k){acquire(w2);P.ws[1].lv=+$('tLv2').value;}
  if(mode==='legend'){P.ws[0].lv=9;P.ws[0].leg=false;setTimeout(()=>{P.wlv=10;},800);}
  if(mode==='fusion'){const A=P.ws[0];A.lv=10;A.leg=true;if(!P.ws[1])acquire(A.k==='arc'?'laser':'arc');P.ws[1].lv=9;setTimeout(()=>{P.wlv=10;},800);}},300);};
fillSel('tWeapon2',[['','없음'],...Object.entries(WEAPONS).map(([k,w])=>[k,w.name])]);
document.querySelectorAll('[data-test2]').forEach(b=>b.addEventListener('click',()=>{SFX.select();testStart(b.dataset.test2);}));
window.__armada.testStart=testStart;window.__armada.ws=()=>P.ws;window.__armada.MYTH=MYTH;
