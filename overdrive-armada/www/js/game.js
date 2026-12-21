/* 오버드라이브 아마다 — 게임플레이 */
'use strict';
/* ================= 섹터 / 배경 ================= */
const SECTORS={
 nebula:{name:'성운 항로',desc:'균형 잡힌 일반 전투 구역',risk:1,reward:'표준 보상',spd:1,music:'stage',fog:0x0a0620,bg:0x020108,neb:[0x5a2dff,0xff2d8a,0x1fb7ff],pl:[0x2b4cc8,0x9fd0ff],dens:.0052},
 asteroid:{name:'소행성대',desc:'부서지는 암석과 포탑 암석이 떠다니는 구역',risk:2,reward:'보급품 ×2',spd:.9,music:'stage',fog:0x140c08,bg:0x050302,neb:[0xff7a2d,0xb0502d,0xffc070],pl:[0x8a5a3a,0xffd0a0],dens:.006},
 hyper:{name:'하이퍼 회랑',desc:'초고속 터널 돌파 · 레이저 차단벽 회피',risk:2,reward:'점수 ×2',spd:3.2,music:'speed',fog:0x021018,bg:0x010509,neb:[0x1fd0ff,0x2d5bff,0x30ffd0],pl:[0x1f6aa0,0xc8fff4],dens:.0045},
 fleet:{name:'함대 결전',desc:'주력함 포격전 한가운데 · 적 대량 출현',risk:3,reward:'경험치·크레딧 ×1.5',spd:1,music:'stage',fog:0x1a0510,bg:0x080104,neb:[0xff3b2d,0xff9a2d,0x8a1fff],pl:[0xb8401f,0xffd09f],dens:.005},
 orbit:{name:'행성 궤도 강하',desc:'거대 행성 대기권 위 저궤도 · 구름 바다 위 전투',risk:2,reward:'크레딧 ×1.3',spd:1.25,music:'stage',fog:0x0a1428,bg:0x02060f,neb:[0x2d6aff,0x60c0ff,0x9ad0ff],pl:[0x2a5ab0,0xd0f0ff],dens:.0042},
 storm:{name:'이온 폭풍',desc:'번개가 내리치는 전하 폭풍 · 낙뢰 지점을 피하라',risk:3,reward:'경험치 ×1.3',spd:1,music:'mid',fog:0x0a0a26,bg:0x030312,neb:[0x6a4aff,0x30a0ff,0xd060ff],pl:[0x3a3a90,0xc0c8ff],dens:.0058},
 wreck:{name:'함선 묘지',desc:'격침된 주력함 잔해 사이 · 떠다니는 파편을 부숴라',risk:2,reward:'보급품 ×1.5',spd:.95,music:'stage',fog:0x0e0c10,bg:0x040305,neb:[0x8a6a5a,0x4a5a7a,0xff8a50],pl:[0x4a4038,0xd8c0a0],dens:.0058},
 void:{name:'공허 균열',desc:'어둠 속 매복 · 엘리트 적 다수',risk:3,reward:'코어 획득 확률 ↑',spd:1.1,music:'mid',fog:0x0b0414,bg:0x030106,neb:[0xb02dff,0x2d2dff,0xff2dd4],pl:[0x5a2c98,0xf0d0ff],dens:.0065},
};
const bgG=new THREE.Group();scene.add(bgG);
const nebs=[];for(let i=0;i<10;i++){const m=new THREE.SpriteMaterial({map:cloudTex,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,opacity:rnd(.08,.16),fog:false});const s=new THREE.Sprite(m);const sc=rnd(320,640);s.scale.set(sc,sc*rnd(.55,1),1);s.position.set((i%2?1:-1)*rnd(200,520),rnd(-220,260),rnd(-1000,-760));bgG.add(s);nebs.push(s);}
const plMat=new THREE.MeshStandardMaterial({roughness:.85,metalness:0,fog:false});
const planet=new THREE.Mesh(new THREE.SphereGeometry(80,64,40),plMat);planet.position.set(-210,70,-860);bgG.add(planet);
const atm=glow(0x6aa8ff,260,.5,true);atm.position.copy(planet.position);atm.position.z+=12;bgG.add(atm);
const pRing=new THREE.Mesh(new THREE.RingGeometry(108,160,128),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.16,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));pRing.position.copy(planet.position);pRing.rotation.set(1.25,.3,.2);bgG.add(pRing);
function planetTex(c1,c2){return canvasTex(1024,512,(g,w,h)=>{g.fillStyle=rgba(c1,1);g.fillRect(0,0,w,h);for(let i=0;i<90;i++){g.fillStyle=rgba(i%3?c2:0,rnd(.04,.28));g.fillRect(0,rnd(0,h),w,rnd(2,26));}
 for(let i=0;i<14;i++){g.fillStyle=rgba(c2,.22);g.beginPath();g.ellipse(rnd(0,w),rnd(40,h-40),rnd(14,60),rnd(5,16),0,0,TAU);g.fill();}});}
const STARN=3000,starPos=new Float32Array(STARN*3);for(let i=0;i<STARN;i++){starPos[i*3]=rnd(-280,280);starPos[i*3+1]=rnd(-170,170);starPos[i*3+2]=rnd(-1000,40);}
const starGeo=new THREE.BufferGeometry();starGeo.setAttribute('position',new THREE.BufferAttribute(starPos,3));
const stars=new THREE.Points(starGeo,new THREE.PointsMaterial({size:1.2,map:glowTex,color:0xd8e6ff,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true}));stars.frustumCulled=false;scene.add(stars);
const STRN=260,strPos=new Float32Array(STRN*6),strCol=new Float32Array(STRN*6),strData=[];
for(let i=0;i<STRN;i++){const a=Math.random()*TAU,r=rnd(10,70);strData.push({x:Math.cos(a)*r,y:Math.sin(a)*r*.7,z:rnd(-420,20)});strCol.set([.35,.55,.85,0,0,0],i*6);}
const strGeo=new THREE.BufferGeometry();strGeo.setAttribute('position',new THREE.BufferAttribute(strPos,3));strGeo.setAttribute('color',new THREE.BufferAttribute(strCol,3));
const streaks=new THREE.LineSegments(strGeo,new THREE.LineBasicMaterial({vertexColors:true,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false}));streaks.frustumCulled=false;scene.add(streaks);
const scenery=[];for(let i=0;i<40;i++){const m=new THREE.Mesh(GEO.rock,M.rock);const s=rnd(.8,5);m.scale.set(s,s*rnd(.6,1),s*rnd(.7,1.2));m.position.set((Math.random()<.5?-1:1)*rnd(28,95),rnd(-50,50),rnd(-720,20));m.userData.sp=V3(rnd(-1,1),rnd(-1,1),rnd(-1,1));scene.add(m);scenery.push(m);}
/* 하이퍼 회랑 터널 */
const tunnel=new THREE.Group();scene.add(tunnel);tunnel.visible=false;const tunRings=[];
{const tm=hullMat(0x3a4658,TX_CAP,{em:0x40d8ff,ei:.9});const lm=glowM(0x40d8ff,2.2);for(let k=0;k<26;k++){const r=new THREE.Group();for(let s=0;s<8;s++){const a=s*TAU/8+PI/8;r.add(B(9.6,1.2,2.2,tm,Math.cos(a)*15.5,Math.sin(a)*12+1,0,0,0,a+PI/2,4));r.add(B(9,.18,.25,lm,Math.cos(a)*14.8,Math.sin(a)*11.3+1,1.2,0,0,a+PI/2));}r.position.z=-k*14;tunnel.add(r);tunRings.push(r);}}
/* 함대 결전 배경 */
const fleetG=new THREE.Group();scene.add(fleetG);fleetG.visible=false;const fleetShips=[];
for(let k=0;k<6;k++){const ally=k%2===0;const s=capShip(ally?0x6a7890:0x5a3a44,ally?0x60c0ff:0xff4050,rnd(26,40));const side=ally?-1:1;s.position.set(side*rnd(55,95),rnd(-25,30),-rnd(140,420));s.rotation.y=ally?PI*.06:-PI*.06+PI;s.userData.ally=ally;s.userData.ph=rnd(0,9);fleetG.add(s);fleetShips.push(s);}
const fBeams=[];for(let i=0;i<10;i++){const b=mesh(GEO.box,basicAdd(0xffffff),0,0,0);b.visible=false;scene.add(b);fBeams.push({m:b,t:0});}
function fleetBeam(a,b,color){const f=fBeams.find(x=>!x.m.visible);if(!f)return;const len=a.distanceTo(b);f.m.position.copy(a).lerp(b,.5);f.m.lookAt(b);f.m.scale.set(.5,.5,len);f.m.material.color.setHex(color);f.m.visible=true;f.t=.35;}
let sector=SECTORS.nebula;
function applySector(sc){sector=sc;planet.visible=false;atm.visible=false;pRing.visible=false;if(typeof skyApply==='function')skyApply(Object.keys(SECTORS).find(k=>SECTORS[k]===sc));scene.fog.color.setHex(sc.fog);scene.fog.density=sc.dens;scene.background.setHex(sc.bg);nebs.forEach((s,k)=>s.material.color.setHex(sc.neb[k%3]));if(plMat.map)plMat.map.dispose();plMat.map=planetTex(sc.pl[0],sc.pl[1]);plMat.needsUpdate=true;atm.material.color.setHex(sc.pl[1]);pRing.material.color.setHex(sc.pl[1]);
 tunnel.visible=sc===SECTORS.hyper;fleetG.visible=sc===SECTORS.fleet;hemi.intensity=sc===SECTORS.void?.3:.55;scenery.forEach(m=>m.visible=sc!==SECTORS.hyper);}

/* ================= 세이브 / 메타 ================= */
const UPG=[
 {k:'shield',n:'실드 강화',d:l=>`최대 실드 +${l*10}`,max:10,c:l=>150+l*110},
 {k:'power',n:'기본 화력',d:l=>`시작 화력 레벨 +${l}`,max:5,c:l=>400+l*300},
 {k:'fleet',n:'시작 편대',d:l=>`시작 호위기 ${2+l}기`,max:6,c:l=>250+l*180},
 {k:'bomb',n:'폭탄 탑재',d:l=>`시작 폭탄 ${3+l}개`,max:3,c:l=>500+l*400},
 {k:'magnet',n:'수집 자석',d:l=>`아이템 흡수 범위 +${l*20}%`,max:5,c:l=>200+l*150},
 {k:'xp',n:'전투 데이터',d:l=>`경험치 +${l*10}%`,max:5,c:l=>350+l*250},
 {k:'credit',n:'전리품 분석',d:l=>`크레딧 획득 +${l*10}%`,max:10,c:l=>300+l*200},
 {k:'revive',n:'비상 재건 장치',d:l=>l?'매 출격 무료 부활 1회':'무료 부활 1회 (광고 없이)',max:1,c:l=>3000},
];
const WEAPONS={blaster:{name:'펄스 블래스터',desc:'확산형 · 레벨이 오를수록 탄이 넓게 퍼짐',cost:0,col:'#7ff6ff'},laser:{name:'이온 레이저',desc:'관통 지속 빔 · 일직선 위 모든 적을 녹임',cost:900,col:'#6fd0ff'},
 plasma:{name:'플라즈마 캐논',desc:'느리지만 강력한 광역 폭발탄',cost:1300,col:'#7affc8'},rail:{name:'레일건',desc:'초고속 관통탄 · 보스 부위 파괴에 강함',cost:1800,col:'#d0a0ff'}};
const FRAME_COST={falcon:0,lancer:2,titan:4};
const SUBS={missile:{name:'유도 미사일',d:l=>`${l===3?4:2}발 · ${[0,1,.75,.55][l]}초 간격`},orbit:{name:'궤도 칼날',d:l=>`${l+1}개 칼날이 회전하며 적과 탄을 벰`},nova:{name:'충격파 노바',d:l=>`${[0,7,5.5,4][l]}초마다 주변 탄 제거 + 피해`}};
const MS_POOL=[{k:'kills',n:'적기 {n}기 격추',v:[150,300,500],r:[200,350,600]},{k:'bosses',n:'보스 {n}기 격파',v:[1,2],r:[400,800],core:1},{k:'mids',n:'중간 보스 {n}기 격파',v:[2,4],r:[250,500]},{k:'fleet',n:'편대 {n}기 동시 운용',v:[10,15,18],r:[200,300,450]},
 {k:'stage',n:'스테이지 {n} 도달',v:[3,4,6],r:[300,500,900]},{k:'gates',n:'좋은 게이트 {n}회 통과',v:[8,15],r:[200,350]},{k:'tier',n:'함급 {n} 달성',v:[3,4],r:[250,450]},{k:'hyper',n:'하이퍼 회랑 {n}회 돌파',v:[1,2],r:[350,700]}];
let save={credits:0,cores:0,best:0,bestStage:0,up:{},frames:{falcon:1},weapons:{blaster:1},frame:'falcon',weapon:'blaster',ms:[],day:'',adBox:0,runs:0,total:{kills:0,bosses:0}};
try{const s=JSON.parse(localStorage.getItem('armada_v2')||'null');if(s)save=Object.assign(save,s);}catch(e){}
UPG.forEach(u=>save.up[u.k]=save.up[u.k]||0);
function persist(){try{localStorage.setItem('armada_v2',JSON.stringify(save));}catch(e){}}
function today(){const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
function rollMissions(){if(save.day===today()&&save.ms.length)return;save.day=today();const pool=MS_POOL.slice().sort(()=>Math.random()-.5).slice(0,3);save.ms=pool.map(p=>{const i=rint(p.v.length);return{k:p.k,n:p.n.replace('{n}',p.v[i]),goal:p.v[i],prog:0,rew:p.r[i],core:p.core||0,done:false,claimed:false};});persist();}
rollMissions();
function msProgress(k,val,abs=false){let ch=false;for(const m of save.ms){if(m.k!==k||m.done)continue;m.prog=abs?Math.max(m.prog,val):m.prog+val;if(m.prog>=m.goal){m.prog=m.goal;m.done=true;ch=true;toast(`임무 완료 · ${m.n}`);}}if(ch)persist();}

/* ================= 플레이어 ================= */
const P={x:0,y:0,vx:0,vy:0,shield:100,maxShield:100,inv:0,tier:1,xp:0,wlv:1,weapon:'blaster',frame:'falcon',spd:15,subs:{missile:0,orbit:0,nova:0},wingLv:1,bombs:3,magnet:1,xpMul:1,fireT:0,misT:1,novaT:5,megaT:3,alive:true,grp:new THREE.Group(),model:null};
scene.add(P.grp);
const hitDot=glow(0xffffff,.6);hitDot.position.set(0,.15,0);P.grp.add(hitDot);
const shieldBub=new THREE.Mesh(new THREE.IcosahedronGeometry(1,2),new THREE.MeshBasicMaterial({color:0x46e6ff,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,wireframe:true,fog:false}));P.grp.add(shieldBub);
const TIER_XP=[0,80,280,700];const BX=10.5,BYL=-4,BYH=6.2;
const pTrails=[];
function setTier(t){if(P.model)P.grp.remove(P.model);P.tier=t;const fk=FRAMES[P.frame]?P.frame:'falcon';P.model=buildShip(fk,t);P.grp.add(P.model);pTrails.forEach(tr=>tr.dispose());pTrails.length=0;
 const acc=FRAMES[fk].accent;P.model.userData.tr.slice(0,6).forEach(()=>pTrails.push(new Trail(8,t>=3?.12:.09,acc,.55)));}
const wing=[];let MAXW=20;
function slot(i){const r1=i>=6,r2=i>=14,idx=r2?i-14:r1?i-6:i,n=r2?6:r1?8:6,r=r2?5.2:r1?3.8:2.4,a=idx/n*TAU+(r2?clock*.25:r1?-clock*.35:clock*.5);return[Math.cos(a)*r,Math.sin(a)*r*.7,1.3+(r1?1.3:0)+(r2?1.2:0)];}
function addWing(n){for(let i=0;i<n&&wing.length<MAXW;i++){const m=buildShip(P.frame,1,true);m.scale.setScalar(P.frame==='atlas'?.26:.38);const s=slot(wing.length);m.position.set(P.x+s[0],P.y+s[1],s[2]+10);scene.add(m);wing.push({m,ft:Math.random()*.3,tr:new Trail(6,.045,0xffb43a,.4)});
 for(let k=0;k<14;k++){rndDir(_v);sparks.spawn(m.position.x,m.position.y,m.position.z,_v.x*7,_v.y*7,_v.z*7,1.6,1.1,.3,.5,.5,2);}ring(m.position.x,m.position.y,m.position.z,.45,0xffc847,.4);}if(run)msProgress('fleet',wing.length,true);}
function removeWing(i){const w=wing[i];explode(w.m.position.x,w.m.position.y,w.m.position.z,.7,[1,.7,.2],0xffc847);scene.remove(w.m);w.tr.dispose();wing.splice(i,1);}
function setFleet(n){n=clamp(Math.round(n),0,MAXW);while(wing.length>n)removeWing(wing.length-1);if(n>wing.length)addWing(n-wing.length);}

/* ================= 탄환 ================= */
const PBG={bl:new THREE.BoxGeometry(.14,.14,2.6),rl:new THREE.BoxGeometry(.08,.08,5),wg:new THREE.BoxGeometry(.1,.1,1.8),pl:new THREE.SphereGeometry(.5,14,10)};
const PBM={bl:basicAdd(0x9ff8ff),rl:basicAdd(0xd8b0ff),wg:basicAdd(0xffd27a),pl:basicAdd(0x8affd0)};
const pbs=[];for(let i=0;i<520;i++){const m=new THREE.Mesh(PBG.bl,PBM.bl);m.visible=false;scene.add(m);pbs.push({m,on:false,type:'bl',vx:0,vy:0,vz:0,dmg:1,pierce:0,hits:[],pz:0});}
const plGlow=[];for(let i=0;i<40;i++){const s=glow(0x5affc0,3.2,1,true);s.visible=false;scene.add(s);plGlow.push(s);}
let pbI=0;
function firePB(type,x,y,z,vx,vy,dmg,pierce=0,vz=-150){for(let n=0;n<pbs.length;n++){const b=pbs[pbI++%pbs.length];if(b.on)continue;b.on=true;b.type=type;b.m.geometry=PBG[type];b.m.material=PBM[type];b.m.visible=true;b.m.position.set(x,y,z);b.vx=vx;b.vy=vy;b.vz=vz;b.dmg=dmg;b.pierce=pierce;b.hits.length=0;b.pz=z;b.cluster=false;b.R0=0;b.ap=0;b.onHit=null;b.m.rotation.set(-vy/Math.abs(vz),vx/Math.abs(vz),0);
 if(type==='pl'){const g=plGlow.find(s=>!s.visible);if(g){g.visible=true;b.gl=g;}}else b.gl=null;return b;}}
function killPB(b){b.on=false;b.m.visible=false;if(b.gl){b.gl.visible=false;b.gl=null;}}
const ebTex={e:orbTex(0xff2f74),b:orbTex(0xff8a20),v:orbTex(0xb04aff),f:orbTex(0xffd040)};
const ebMat={};for(const k in ebTex)ebMat[k]=new THREE.SpriteMaterial({map:ebTex[k],blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,fog:false});
const ebs=[];for(let i=0;i<700;i++){const s=new THREE.Sprite(ebMat.e);s.visible=false;scene.add(s);ebs.push({s,on:false,v:V3(),kind:'e',home:0,burst:0,life:0});}
let ebI=0;
function fireEB(x,y,z,vx,vy,vz,kind='e',o={}){for(let n=0;n<ebs.length;n++){const b=ebs[ebI++%ebs.length];if(b.on)continue;b.on=true;b.s.visible=true;b.kind=kind;b.s.material=ebMat[kind];const sc=kind==='b'?1.9:kind==='f'?2.6:1.55;b.s.scale.set(sc,sc,1);b.s.position.set(x,y,z);b.v.set(vx,vy,vz);b.home=o.home||0;b.burst=o.burst||0;b.life=0;return b;}}
function aimAt(from,tx,ty,speed,kind='e',count=1,spacing=2.4,o){for(let i=0;i<count;i++){const off=(i-(count-1)/2)*spacing;_v.set(tx+off-from.x,ty-from.y,-from.z).normalize().multiplyScalar(speed);fireEB(from.x,from.y,from.z,_v.x,_v.y,_v.z,kind,o);}SFX.eshot(from.x);}
function clearEB(sparkle){for(const b of ebs)if(b.on){if(sparkle)sparks.spawn(b.s.position.x,b.s.position.y,b.s.position.z,0,0,0,1.6,.8,1.1,.45,1.2,0);b.on=false;b.s.visible=false;}}

/* ================= 공격 예고 (텔레그래프) ================= */
const teles=[];const lineGeo=new THREE.CylinderGeometry(1,1,1,6);const UP=V3(0,1,0);
function placeLine(m,a,b,w){_v.subVectors(b,a);const len=_v.length();m.position.copy(a).addScaledVector(_v,.5);m.quaternion.setFromUnitVectors(UP,_v.normalize());m.scale.set(w,len,w);}
function teleLine(a,b,dur,color=0xff3060,w=.05,onDone,track){const m=new THREE.Mesh(lineGeo,basicAdd(color,.6));scene.add(m);const t={type:'line',m,a:a.clone(),b:b.clone(),w,t:0,dur,onDone,track};placeLine(m,t.a,t.b,w);teles.push(t);return t;}
function teleZone(x,y,w,h,dur,onDone,color=0xff2050){const g=new THREE.Group();g.position.set(x,y,0);const fill=mesh(planeG(w,h),basicAdd(color,.1));const inner=mesh(planeG(w,h),basicAdd(color,.16));inner.scale.set(1,.01,1);
 const edge=new THREE.LineSegments(edgeG(w,h),new THREE.LineBasicMaterial({color,blending:THREE.AdditiveBlending,transparent:true,fog:false}));g.add(fill,inner,edge);scene.add(g);const t={type:'zone',m:g,inner,fill,x,y,w,h,t:0,dur,onDone};teles.push(t);return t;}
function teleCircle(x,y,r,dur,onDone,track,color=0xff2050){if(r>1.5)SFX.lockon(Math.min(dur,2));const g=new THREE.Group();g.position.set(x,y,0);const a=mesh(cachedG('tcA',()=>new THREE.RingGeometry(.9,1,48)),basicAdd(color,.8));a.scale.setScalar(r);const b=mesh(cachedG('tcB',()=>new THREE.RingGeometry(.94,1,48)),basicAdd(color,.8));const c=mesh(cachedG('tcC',()=>new THREE.CircleGeometry(1,32)),basicAdd(color,.12));c.scale.setScalar(r);
 const cross=new THREE.Group();for(const rz of[0,PI/2])cross.add(mesh(GEO.box,basicAdd(color,.7),0,0,0,0,0,rz,[r*.5,.06,.02]));g.add(a,b,c,cross);scene.add(g);const t={type:'circle',m:g,ring:b,r,x,y,t:0,dur,onDone,track};teles.push(t);return t;}
function updateTeles(d){for(let i=teles.length-1;i>=0;i--){const t=teles[i];t.t+=d;const k=Math.min(1,t.t/t.dur),pulse=.55+.45*Math.sin(t.t*(18+k*30));
  if(t.type==='line'){if(t.track&&!t.lock)t.track(t);placeLine(t.m,t.a,t.b,t.w*(1+k*1.5));t.m.material.opacity=(.25+.6*k)*pulse;}
  else if(t.type==='zone'){t.inner.scale.y=Math.max(.01,k);t.fill.material.opacity=.05+.07*pulse;}
  else{if(t.track)t.track(t);t.m.position.set(t.x,t.y,0);t.ring.scale.setScalar(t.r*(2.2-1.2*k));t.ring.material.opacity=.5+.5*pulse;t.m.rotation.z+=d*2;}
  if(t.t>=t.dur){scene.remove(t.m);t.m.traverse(o=>{if(o.material)o.material.dispose();});teles.splice(i,1);if(t.onDone)t.onDone(t);}}}
function clearTeles(){teles.forEach(t=>{scene.remove(t.m);t.m.traverse(o=>{if(o.material)o.material.dispose();});});teles.length=0;}
/* 레이저 벽 */
const walls=[];
function makeWallMesh(vert,color){const g=new THREE.Group();const s=vert?[1,18,1]:[30,1,1];g.add(mesh(GEO.box,basicAdd(color,.6),0,0,0,0,0,0,[vert?.9:30,vert?18:.9,1]));g.add(mesh(GEO.box,basicAdd(0xffffff,.55),0,0,0,0,0,0,[vert?.3:30,vert?18:.3,1]));scene.add(g);return g;}
function laserWall(src,vert,o={}){const tele=new THREE.Mesh(GEO.box,basicAdd(0xff3060,.35));tele.scale.set(vert?.08:30,vert?18:.08,1);scene.add(tele);
 const w={src,vert,pos:vert?P.x:P.y,st:0,t:0,tt:o.tele||1.3,ft:o.fire||2,spd:o.spd||5.5,tele,beam:null,color:o.color||0xff2f74};walls.push(w);SFX.charge(w.tt,src.x,.06);return w;}
function updateWalls(d){for(let i=walls.length-1;i>=0;i--){const w=walls[i];w.t+=d;const bz=w.src.z,len=2.5-bz,cz=(bz+2.5)/2,tgt=w.vert?P.x:P.y;
  if(w.st===0){w.pos+=(tgt-w.pos)*Math.min(1,d*3);w.tele.position.set(w.vert?w.pos:0,w.vert?1:w.pos,cz);w.tele.scale.z=len;w.tele.material.opacity=.2+.3*Math.abs(Math.sin(w.t*24));if(w.t>=w.tt){w.st=1;w.t=0;scene.remove(w.tele);w.beam=makeWallMesh(w.vert,w.color);SFX.beam(w.ft,w.src.x);shake(.5);}}
  else{w.pos+=clamp(tgt-w.pos,-w.spd*d,w.spd*d);w.beam.position.set(w.vert?w.pos:0,w.vert?1:w.pos,cz);w.beam.scale.set(1+Math.sin(w.t*40)*.12,1+Math.sin(w.t*37)*.12,len);
   for(let k=0;k<3;k++)sparks.spawn(w.vert?w.pos+rnd(-.5,.5):rnd(-14,14),w.vert?rnd(-6,9):w.pos+rnd(-.4,.4),rnd(-12,8),rnd(-6,6),rnd(-6,6),rnd(5,15),1.6,.5,.9,.3,.7,2);
   if(P.alive&&(w.vert?Math.abs(P.x-w.pos)<1.05:Math.abs(P.y-w.pos)<.95))hurt(25);
   for(let j=wing.length-1;j>=0;j--){const m=wing[j].m.position;if(w.vert?Math.abs(m.x-w.pos)<.9:Math.abs(m.y-w.pos)<.8)removeWing(j);}
   if(w.t>=w.ft){scene.remove(w.beam);walls.splice(i,1);}}}}
function clearWalls(){walls.forEach(w=>{scene.remove(w.tele);if(w.beam)scene.remove(w.beam);});walls.length=0;if(typeof clearBeams==='function')clearBeams();}
/* 거대 빔 (보스 주포) */
const bigBeams=[];
function bigBeam(from,x,y,r,dur,color){const g=new THREE.Group();const len=3-from.z;g.position.set(x,y,(from.z+3)/2);g.add(mesh(cylG(1,1,1,24),basicAdd(color,.85),0,0,0,PI/2,0,0,[r,len,r]));g.add(mesh(cylG(1,1,1,16),basicAdd(0xffffff,.95),0,0,0,PI/2,0,0,[r*.4,len,r*.4]));scene.add(g);
 bigBeams.push({g,x,y,r,t:0,dur});SFX.beam(dur+.3,x);shake(1.2);flash(.25);caKick=.02;}
function updateBigBeams(d){for(let i=bigBeams.length-1;i>=0;i--){const b=bigBeams[i];b.t+=d;const k=b.t/b.dur;b.g.scale.set(1+Math.sin(b.t*50)*.08,1+Math.sin(b.t*50)*.08,1);b.g.children.forEach(c=>c.material.opacity=Math.min(.95,(1-k)*2));
  for(let s=0;s<6;s++){rndDir(_v);sparks.spawn(b.x+_v.x*b.r,b.y+_v.y*b.r,rnd(-30,10),_v.x*12,_v.y*12,20,1.6,1.2,.8,.4,1,2);}
  if(P.alive&&Math.hypot(P.x-b.x,P.y-b.y)<b.r+.4)hurt(28);for(let j=wing.length-1;j>=0;j--){const m=wing[j].m.position;if(Math.hypot(m.x-b.x,m.y-b.y)<b.r)removeWing(j);}
  if(b.t>=b.dur){scene.remove(b.g);bigBeams.splice(i,1);}}}

/* ================= 적 ================= */
const enemies=[],pickups=[],gates=[],obstacles=[],missiles=[];
let stage=1,loop=0;
const hpMul=()=>(1+.32*(stage-1))*(1+loop*.8);
function addEnemy(type,x,y,z,o={}){const d=ENEMY[type];const m=d.build();m.scale.setScalar(o.scale||1.35);m.position.set(x,y,z);scene.add(m);const hp=d.hp*hpMul()*(o.elite?2.2:1);
 const e={nopop:o.nopop,type,def:d,m,pos:m.position,r:d.r*(o.scale||1.35)/1.35*1.25,hp,max:hp,t:0,st:0,x0:x,y0:y,ph:o.ph??rnd(0,6),amp:o.amp||0,hold:o.hold??rnd(-72,-50),fire:o.fire??rnd(1,2.4),alive:true,wind:0,vz:o.vz||0,elite:o.elite,from:o.from};
 const holder=m.userData.inner||m;const mz=(m.userData.mz&&m.userData.mz[0])||V3(0,0,1);e.holder=holder;e.mz=mz.clone();
 const chg=glow(type==='sniper'?0xff2050:0xff4a7a,1,0,true);chg.position.copy(mz);holder.add(chg);e.chg=chg;
 if(o.elite){const a=glow(0xffc040,e.r*2.6,.5,true);m.add(a);}
 if(o.warp){ring(x,y,z,1.2,0xb04aff,.5);flare(x,y,z,10,0xc080ff);for(let k=0;k<20;k++){rndDir(_v);sparks.spawn(x,y,z,_v.x*10,_v.y*10,_v.z*10,1.2,.6,1.6,.4,.6,2);}}
 enemies.push(e);return e;}
function muzzleW(e,out=_v3){return e.holder.localToWorld(out.copy(e.mz));}
function windup(e,dur,fn,line=true){e.wind=dur;e.windMax=dur;e.onFire=fn;const a=muzzleW(e,V3());e.lockX=P.x;e.lockY=P.y;if(line)e.tl=teleLine(a,V3(P.x,P.y,0),dur,0xff3060,.04);}
function killEnemy(e,reward){if(!e.alive)return;e.alive=false;const big=e.type==='gunship'||e.type==='frigate'||e.type==='bomber';const sz=big?2.8:e.type==='rock'||e.type==='rockgun'||e.type==='wreck'?2.2:e.type==='fighter'||e.type==='sniper'?1.4:1.05;
 explode(e.pos.x,e.pos.y,e.pos.z,sz,e.type==='rock'?[1,.6,.3]:[1,.35,.5],big?0xff7a40:0xff4a8a);if(big)spawnDebris(e.pos.x,e.pos.y,e.pos.z,8,2);scene.remove(e.m);if(e.tl){e.tl.dur=0;}
 if(!reward)return;if(e.def.onKill)e.def.onKill(e);run.combo++;run.comboT=2.4;run.kills++;msProgress('kills',1);addScore(e.def.score*(e.elite?2:1));gainXP(e.def.xp*(e.elite?2:1));
 const supply=sector===SECTORS.asteroid?2:sector===SECTORS.wreck?1.5:1;
 if(big||e.elite)dropPickup(e.pos.x,e.pos.y,e.pos.z,pick(['P','F','F','S','C']));else if(Math.random()<.05*supply)dropPickup(e.pos.x,e.pos.y,e.pos.z,pick(['P','F','S','B','C','C']));
 if(Math.random()<.18*supply)dropPickup(e.pos.x+rnd(-1,1),e.pos.y,e.pos.z,'C');}

function updateEnemies(d){const fm=Math.min(2.2,1+(stage-1)*.15+loop*.4);
 for(let i=enemies.length-1;i>=0;i--){const e=enemies[i];if(!e.alive){enemies.splice(i,1);continue;}e.t+=d;const p=e.pos,ud=e.m.userData;
  if(ud.spin)ud.spin.forEach(s=>s.rotation.z+=d*(e.type==='rock'?.4:5));
  if(e.wind>0){e.wind-=d;const k=1-e.wind/e.windMax;e.chg.material.opacity=.4+.6*k;e.chg.scale.setScalar(.5+k*2.6*(e.type==='sniper'?1.4:1));if(e.tl&&e.type==='sniper'&&k<.8){e.tl.a.copy(muzzleW(e));e.lockX+=(P.x-e.lockX)*Math.min(1,d*4);e.lockY+=(P.y-e.lockY)*Math.min(1,d*4);e.tl.b.set(e.lockX,e.lockY,0);}
   if(e.wind<=0){e.chg.material.opacity=0;if(e.onFire)e.onFire();}}
  switch(e.type){
   case'drone':p.z+=(24+stage*2)*d;p.x=e.x0+Math.sin(e.t*2+e.ph)*e.amp;p.y=e.y0+Math.cos(e.t*1.6+e.ph)*e.amp*.4;e.m.rotation.z+=d*1.5;
    if(stage>=2&&e.wind<=0&&p.z<-35&&p.z>-110){e.fire-=d*fm*.3;if(e.fire<=0){e.fire=rnd(2.5,4.5);windup(e,.6,()=>aimAt(muzzleW(e),e.lockX,e.lockY,22));}}break;
   case'interceptor':if(e.st===0){p.z+=(e.from==='back'?-85:70)*d;if(e.from==='back'?p.z<=e.hold:p.z>=e.hold){e.st=1;e.t=0;}if(e.from==='back'&&Math.random()<.5)fire.spawn(p.x,p.y,p.z+1,0,0,10,1,.3,.6,.25,.7,0);}
    else if(e.st===1){p.x=e.x0+Math.sin(e.t*2.2+e.ph)*5;p.y=e.y0+Math.sin(e.t*3+e.ph)*1.4;if(e.wind<=0){e.fire-=d*fm;if(e.fire<=0){e.fire=rnd(1.8,2.8);windup(e,.5,()=>aimAt(muzzleW(e),e.lockX,e.lockY,28));}}if(e.t>6)e.st=2;}else p.z+=60*d;e.m.rotation.z=Math.cos(e.t*2.2+e.ph)*.7;break;
   case'fighter':if(e.st===0){p.z+=65*d;if(p.z>=e.hold){e.st=1;e.t=0;}}else if(e.st===1){p.x=e.x0+Math.sin(e.t*1.2+e.ph)*4;p.y=e.y0+Math.sin(e.t*2+e.ph)*1.2;if(e.wind<=0){e.fire-=d*fm;if(e.fire<=0){e.fire=rnd(1.4,2);windup(e,.55,()=>aimAt(muzzleW(e),e.lockX,e.lockY,27+stage*2,'e',stage>=3?3:1,1.6));}}if(e.t>8)e.st=2;}else p.z+=55*d;e.m.rotation.z=Math.cos(e.t*1.2+e.ph)*.5;break;
   case'bomber':if(e.st===0){p.z+=30*d;if(p.z>=e.hold){e.st=1;e.t=0;}}else if(e.st===1){p.x=e.x0+Math.sin(e.t*.5)*3;if(e.wind<=0){e.fire-=d*fm;if(e.fire<=0){e.fire=3.2;windup(e,.9,()=>{for(let k=-1;k<=1;k++){const mm=addEnemy('mine',p.x+k*2.5,p.y-.5,p.z+2,{scale:1.1});mm.vz=16;}},false);}}if(e.t>12)e.st=2;}else p.z+=35*d;break;
   case'sniper':if(e.st===0){p.z+=50*d;if(p.z>=-92){e.st=1;e.t=0;}}else if(e.st===1){p.x=e.x0+Math.sin(e.t*.4)*2;if(e.wind<=0){e.fire-=d*fm*.8;if(e.fire<=0){e.fire=3.4;windup(e,1.6,()=>sniperShot(e));SFX.charge(1.6,p.x,.05);}}if(e.t>14)e.st=2;}else p.z+=40*d;break;
   case'gunship':if(e.st===0){p.z+=35*d;if(p.z>=e.hold){e.st=1;e.t=0;}}else if(e.st===1){p.x=e.x0+Math.sin(e.t*.6)*3;if(e.wind<=0){e.fire-=d*fm;if(e.fire<=0){e.fire=2.5;windup(e,.75,()=>aimAt(muzzleW(e),e.lockX,e.lockY,23+stage*2,'e',5,2.2));}}if(e.t>13)e.st=2;}else p.z+=40*d;e.m.rotation.z=Math.sin(e.t)*.1;break;
   case'frigate':if(e.st===0){p.z+=26*d;if(p.z>=e.hold){e.st=1;e.t=0;}}else if(e.st===1){p.x=e.x0+Math.sin(e.t*.4)*4;for(const h of ud.tur){_v.set(P.x,P.y,0);h.parent.worldToLocal(_v);h.rotation.y=Math.atan2(_v.x,_v.z);}
     if(e.wind<=0){e.fire-=d*fm;if(e.fire<=0){e.fire=2.1;windup(e,.7,()=>{let n=0;const iv=setInterval(()=>{if(!e.alive||++n>3||state!=='play'){clearInterval(iv);return;}aimAt(muzzleW(e),P.x,P.y,25,'b',3,2);},140);});}}if(e.t>18)e.st=2;}else p.z+=30*d;break;
   case'kami':e.m.rotation.x+=d*4;e.m.rotation.y+=d*3;if(e.st===0){p.z+=55*d;if(p.z>=e.hold){e.st=1;e.t=0;windup(e,.85,()=>{e.st=2;e.dir=V3(e.lockX-p.x,e.lockY-p.y,0-p.z).normalize();},true);e.chg.material.color.setHex(0xffa020);}}
    else if(e.st===1)e.m.scale.setScalar(1.35*(1+Math.sin(e.t*30)*.12));else{p.addScaledVector(e.dir,52*d);if(Math.random()<.7)fire.spawn(p.x,p.y,p.z,0,0,0,1,.4,.1,.3,1,0);}break;
   case'mine':p.z+=(e.vz||14)*d+sector.spd*8*d;e.m.rotation.y+=d;const bl=ud.blink;if(bl){const near=p.z>-14;bl.material.opacity=(Math.sin(e.t*(near?30:8))>0)?1:.2;if(near)SFX.mineBeep(p.x);bl.scale.setScalar(near?2.4:1.6);}
    if(p.z>-6&&!e.popped&&!e.nopop){e.popped=true;for(let k=0;k<10;k++){const a=k/10*TAU;fireEB(p.x,p.y,p.z,Math.cos(a)*8,Math.sin(a)*8,14,'f');}killEnemy(e,false);}break;
   case'rock':case'rockgun':case'wreck':p.z+=sector.spd*42*.85*d*(typeof boostMul==='number'?boostMul:1);p.x+=(e.amp||0)*d;e.m.rotation.x+=d*.3;e.m.rotation.y+=d*.2;
    if(e.type==='rockgun'&&p.z<-25&&p.z>-120&&e.wind<=0){e.fire-=d*fm;if(e.fire<=0){e.fire=2.4;windup(e,.7,()=>aimAt(muzzleW(e),e.lockX,e.lockY,24,'b'));}}break;}
  if(e.alive&&e.def.upd)e.def.upd(e,d);
  if(!e.alive)continue;
  if(P.alive&&Math.abs(p.z)<e.r+.8&&(p.x-P.x)**2+(p.y-P.y)**2<(e.r*.7+.6)**2){if(typeof rockSolid==='function'&&rockSolid(e))continue;hurt(e.type==='frigate'||e.type==='rock'?35:20);killEnemy(e,true);continue;}
  for(let w=wing.length-1;w>=0;w--){const m=wing[w].m.position;if((m.x-p.x)**2+(m.y-p.y)**2+(m.z-p.z)**2<(e.r*.7+.4)**2){removeWing(w);if(e.type!=='rock'&&e.type!=='frigate')killEnemy(e,true);break;}}
  if(e.alive&&(p.z>22||Math.abs(p.x)>70||p.z<-400)){e.alive=false;scene.remove(e.m);}}}
function sniperShot(e){const a=muzzleW(e,V3()),b=V3(e.lockX,e.lockY,0);_v.subVectors(b,a).normalize();const end=a.clone().addScaledVector(_v,(2-a.z)/Math.max(.2,_v.z));
 const m=new THREE.Mesh(lineGeo,basicAdd(0xff4070,1));placeLine(m,a,end,.35);scene.add(m);const c=new THREE.Mesh(lineGeo,basicAdd(0xffffff,1));placeLine(c,a,end,.12);scene.add(c);
 let t=0;const fade=()=>{t+=.05;m.material.opacity=c.material.opacity=Math.max(0,1-t*3);if(t<.35)setTimeout(fade,50);else{scene.remove(m);scene.remove(c);}};fade();SFX.rail(a.x);
 if(P.alive&&Math.hypot(P.x-b.x,P.y-b.y)<1.1)hurt(30);for(let j=wing.length-1;j>=0;j--){const w=wing[j].m.position;if(Math.hypot(w.x-b.x,w.y-b.y)<.9)removeWing(j);}}

/* ================= 아이템 / 게이트 / 장애물 ================= */
const PICK={P:{c:0x30e0ff,t:'화력 +1'},F:{c:0xffc040,t:'호위기 +1'},S:{c:0xdff0ff,t:'실드 +25'},B:{c:0xff5a30,t:'폭탄 +1'},C:{c:0xffd760,t:'크레딧'}};
const pickMats={};for(const k in PICK)pickMats[k]=glowM(PICK[k].c,1.8);
function dropPickup(x,y,z,type){const g=new THREE.Group();g.add(type==='C'?mesh(cylG(.4,.4,.12,16),pickMats.C,0,0,0,PI/2,0,0):mesh(GEO.oct,pickMats[type],0,0,0,0,0,0,[.55,.8,.55]));g.add(glow(PICK[type].c,type==='C'?1.6:2.8));g.position.set(x,y,z);scene.add(g);pickups.push({g,type});}
function updatePickups(d,spd){const rad=8*P.magnet;for(let i=pickups.length-1;i>=0;i--){const k=pickups[i],p=k.g.position;k.g.children[0].rotation.y+=d*3;p.z+=spd*.35*d;
  const dx=P.x-p.x,dy=P.y-p.y,dz=-p.z,dd=dx*dx+dy*dy+dz*dz;if(dd<rad*rad&&P.alive){const f=Math.min(1,d*7);p.x+=dx*f;p.y+=dy*f;p.z+=dz*f;}
  if(dd<2.4&&P.alive){const t=k.type;if(t==='P')P.wlv=Math.min(10,P.wlv+1);else if(t==='F')setFleet(wing.length+1);else if(t==='S')P.shield=Math.min(P.maxShield,P.shield+25);else if(t==='B')P.bombs=Math.min(9,P.bombs+1);else run.coins+=Math.round(5*(1+loop*.5));
   if(t!=='C'){pop(p.x,p.y,p.z,PICK[t].t,'#'+PICK[t].c.toString(16).padStart(6,'0'));SFX.pickup();}else SFX.hit();ring(p.x,p.y,p.z,.6,PICK[t].c,.4);if(typeof pickFX==='function')pickFX(p.x,p.y,p.z,t);scene.remove(k.g);pickups.splice(i,1);continue;}
  if(p.z>18){scene.remove(k.g);pickups.splice(i,1);}}}
function gateLabel(s){const v=s.v;switch(s.t){case'add':return[(v>=0?'+':'')+v,'호위기'];case'mul':return['×'+v,'편대 증폭'];case'pow':return[(v>=0?'+':'')+v,'화력 레벨'];case'shd':return['+'+v,'실드 충전'];case'xp':return['+'+v,'경험치'];case'swap':return[WEAPONS[s.w].name.split(' ').pop(),'무기 교체'];case'sub':return[SUBS[s.w].name.split(' ').pop(),'보조 무기'];}}
let gateGood=s=>s.v>0||s.t==='mul'||s.t==='swap'||s.t==='sub';
const frameMat={good:glowM(0x6ff0ff,3),bad:glowM(0xff3a6a,3)};
function drawGate(s){const g=s.ctx,W=256,H=212;g.clearRect(0,0,W,H);const good=gateGood(s),c=good?0x28c8ff:0xff3250;const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,rgba(c,.5));gr.addColorStop(1,rgba(c,.08));g.fillStyle=gr;g.fillRect(0,0,W,H);
 g.fillStyle='rgba(255,255,255,.07)';for(let y=0;y<H;y+=6)g.fillRect(0,y,W,2);const[a,b]=gateLabel(s);g.textAlign='center';g.fillStyle='#fff';g.shadowColor=rgba(c,1);g.shadowBlur=20;
 g.font=`700 ${a.length>3?58:96}px "Chakra Petch","Noto Sans KR",sans-serif`;g.fillText(a,W/2,a.length>3?110:122);g.shadowBlur=8;g.font='700 28px "Noto Sans KR",sans-serif';g.fillText(b,W/2,176);s.tex.needsUpdate=true;s.frame.forEach(f=>f.material=good?frameMat.good:frameMat.bad);}
function makePanel(spec,x){const c=mkCanvas(256,212);const tex=new THREE.CanvasTexture(c);tex.encoding=THREE.sRGBEncoding;const grp=new THREE.Group();grp.position.set(x,1,0);
 const plane=mesh(planeG(9.4,7.8),new THREE.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,side:THREE.DoubleSide,fog:false}));grp.add(plane);
 const fr=[B(9.6,.2,.2,frameMat.good,0,3.95,0),B(9.6,.2,.2,frameMat.good,0,-3.95,0),B(.2,8,.2,frameMat.good,4.75,0,0),B(.2,8,.2,frameMat.good,-4.75,0,0)];fr.forEach(f=>grp.add(f));
 const s={...spec,ctx:c.getContext('2d'),tex,grp,plane,frame:fr,x,hits:0};drawGate(s);return s;}
function gateSpec(good){if(good){const r=Math.random();if(r<.3)return{t:'add',v:1+rint(3)+Math.floor(stage/2)};if(r<.45)return{t:'mul',v:2};if(r<.6)return{t:'pow',v:1};if(r<.7)return{t:'shd',v:30};if(r<.8)return{t:'xp',v:40};
  if(r<.9){const ws=Object.keys(save.weapons).filter(w=>w!==P.weapon);if(ws.length)return{t:'swap',w:pick(ws),v:1};}return{t:'sub',w:pick(Object.keys(SUBS)),v:1};}
 return pick([{t:'add',v:-(1+rint(3))},{t:'pow',v:-1},{t:'add',v:-(2+rint(4))}]);}
function spawnGate(){let a=gateSpec(true),b=gateSpec(Math.random()<.45);if(Math.random()<.5)[a,b]=[b,a];const g=new THREE.Group();g.position.z=-200;const L=makePanel(a,-5.1),Rr=makePanel(b,5.1);g.add(L.grp,Rr.grp);scene.add(g);gates.push({g,sides:[L,Rr],used:false,fade:0});}
function gateHit(s){s.hits++;let ch=false;if(s.t==='add'&&s.hits%4===0&&s.v<14){s.v++;ch=true;}else if(s.t==='pow'&&s.hits%12===0&&s.v<3){s.v++;ch=true;}else if((s.t==='shd'||s.t==='xp')&&s.hits%4===0&&s.v<90){s.v+=5;ch=true;}if(ch)drawGate(s);}
function applyGate(s){const[a,b]=gateLabel(s);const good=gateGood(s);
 switch(s.t){case'add':setFleet(wing.length+s.v);break;case'mul':setFleet(Math.max(wing.length*s.v,wing.length+1));break;case'pow':P.wlv=clamp(P.wlv+s.v,1,10);break;case'shd':P.shield=Math.min(P.maxShield,P.shield+s.v);break;case'xp':gainXP(s.v);break;case'swap':P.weapon=s.w;break;case'sub':P.subs[s.w]=Math.min(3,P.subs[s.w]+1);break;}
 if(good){run.gates++;msProgress('gates',1);}pop(P.x,P.y,0,a+' '+b,good?'#7ff6ff':'#ff6a8a',true);good?SFX.good():SFX.bad();ring(P.x,P.y,0,good?1.6:1,good?0x46e6ff:0xff2f74,.6);if(good)fovKick=6;}
function updateGates(d,spd){for(let i=gates.length-1;i>=0;i--){const g=gates[i];g.g.position.z+=spd*.75*d;
  if(!g.used&&g.g.position.z>=-6&&!g.wh){g.wh=1;SFX.whoosh(P.x);}if(!g.used&&g.g.position.z>=0){g.used=true;const s=P.x<0?g.sides[0]:g.sides[1];if(P.alive)applyGate(s);g.chosen=s;}
  if(g.used){g.fade+=d;for(const s of g.sides){s.plane.material.opacity=Math.max(0,1-g.fade*(s===g.chosen?1.5:3));s.grp.scale.setScalar(1+(s===g.chosen?g.fade*.6:0));}}
  if(g.g.position.z>30){scene.remove(g.g);g.sides.forEach(s=>{s.tex.dispose();s.plane.material.dispose();});gates.splice(i,1);}}}
/* 하이퍼 회랑 차단벽 */
const obsMat=glowM(0xff2a50,3.5),obsFrame=hullMat(0x2a2e38,TX_CAP);
function spawnObstacle(){const g=new THREE.Group();g.position.z=-300;const kind=pick(['h','v','gap','h','v']);let ob={g,kind};
 if(kind==='h'){const y=pick([-2.5,1,4.5]);ob.y=y;g.add(B(32,1.1,.6,obsMat,0,y,0));g.add(B(32,.3,1.2,obsFrame,0,y+.75,0));g.add(B(32,.3,1.2,obsFrame,0,y-.75,0));}
 else if(kind==='v'){const x=pick([-6,-2,2,6]);ob.x=x;g.add(B(1.1,24,.6,obsMat,x,1,0));g.add(B(.3,24,1.2,obsFrame,x+.75,1,0));g.add(B(.3,24,1.2,obsFrame,x-.75,1,0));}
 else{const gx=rnd(-6,6),gy=rnd(-2,4);ob.gx=gx;ob.gy=gy;const w=3.6;for(const[x0,x1]of[[-20,gx-w],[gx+w,20]])g.add(B(x1-x0,24,.8,obsFrame,(x0+x1)/2,1,0));g.add(B(w*2,gy-w*.8+12,.8,obsFrame,gx,(gy-w*.8-11)/2+1-.5,0));g.add(B(w*2,13-(gy+w*.8),.8,obsFrame,gx,(gy+w*.8+13)/2,0));
  const f=new THREE.LineSegments(edgeG(w*2,w*1.6),new THREE.LineBasicMaterial({color:0x60ffd0,blending:THREE.AdditiveBlending,transparent:true}));f.position.set(gx,gy,.5);g.add(f);}
 const wl=glow(0xff2050,4,1,true);wl.position.set(ob.x??0,ob.y??(ob.gy??0)+6,1);g.add(wl);ob.wl=wl;scene.add(g);obstacles.push(ob);}
function updateObstacles(d,spd){for(let i=obstacles.length-1;i>=0;i--){const o=obstacles[i];const z0=o.g.position.z;o.g.position.z+=spd*d;const z=o.g.position.z;o.wl.material.opacity=z>-90?(Math.sin(clock*25)>0?1:.2):.6;
  if(z0<0&&z>=0&&P.alive){let hit=false;if(o.kind==='h')hit=Math.abs(P.y-o.y)<1.2;else if(o.kind==='v')hit=Math.abs(P.x-o.x)<1.2;else hit=Math.abs(P.x-o.gx)>3.3||Math.abs(P.y-o.gy)>2.6;
   if(hit){hurt(22);explode(P.x,P.y,0,1.5,[1,.3,.4],0xff2a50);}else{addScore(300);pop(P.x,P.y+1,0,'회피 +300','#60ffd0');}
   for(let j=wing.length-1;j>=0;j--){const m=wing[j].m.position;let h=false;if(o.kind==='h')h=Math.abs(m.y-o.y)<.9;else if(o.kind==='v')h=Math.abs(m.x-o.x)<.9;else h=Math.abs(m.x-o.gx)>3.4||Math.abs(m.y-o.gy)>2.7;if(h)removeWing(j);}}
  if(z>40){scene.remove(o.g);obstacles.splice(i,1);}}}

/* ================= 무기 ================= */
const laserBeams=[];for(let k=0;k<3;k++){const g=new THREE.Group();g.add(mesh(GEO.box,basicAdd(0x50c8ff,.8)));g.add(mesh(GEO.box,basicAdd(0xffffff,.95),0,0,0,0,0,0,[.35,.35,1]));g.visible=false;scene.add(g);laserBeams.push(g);}
const megaBeam=new THREE.Group();megaBeam.add(mesh(GEO.box,basicAdd(0x46c8ff,.9)));megaBeam.add(mesh(GEO.box,basicAdd(0xffffff,1),0,0,0,0,0,0,[.4,.4,1]));megaBeam.visible=false;scene.add(megaBeam);let megaVis=0;
const orbitBlades=[];for(let k=0;k<4;k++){const g=new THREE.Group();g.add(mesh(GEO.oct,glowM(0x8af0ff,3),0,0,0,0,0,0,[.25,.9,.25]));g.add(glow(0x60e0ff,2.4));g.visible=false;scene.add(g);orbitBlades.push(g);}
const misGeo=new THREE.ConeGeometry(.12,.7,6).rotateX(-PI/2),misMat=glowM(0xff8a40,2);
function fireMissile(x,y,z,side){const m=new THREE.Mesh(misGeo,misMat);m.position.set(x,y,z);scene.add(m);missiles.push({m,v:V3(side*14,rnd(4,9),-25),life:3,tgt:null});SFX.missile(x);}
function targetsList(){const t=enemies.filter(e=>e.alive);for(const bb of[boss,mid])if(bb&&bb.st==='fight')for(const p of bb.parts)if(p.alive)t.push(p);return t;}
const tpos=t=>t.kind?t.wp:t.pos;
function nearestTarget(x,y,z){let best=null,bd=1e9;for(const t of targetsList()){const p=tpos(t);if(p.z>z-2)continue;const dd=(p.x-x)**2+(p.y-y)**2+(p.z-z)**2*.12;if(dd<bd){bd=dd;best=t;}}return best;}
function playerFire(d){if(!P.alive)return;const lv=P.wlv,sc=P.model.scale.x,mz=P.model.userData.mz;P.fireT-=d;const x=P.x,y=P.y;
 if(P.weapon==='laser'){SFX.laser(true);const w=.22+lv*.035,dps=(16+lv*5.5)*(1+P.tier*.12),beams=lv>=5?3:1;
  for(let k=0;k<3;k++){const b=laserBeams[k];b.visible=k<beams;if(!b.visible)continue;const bx=x+(k===0?0:k===1?-1.3:1.3),by=y-.1,ww=k?w*.6:w;b.position.set(bx,by,-111);b.scale.set(ww*(1+Math.sin(clock*60+k)*.15),ww*(1+Math.sin(clock*55+k)*.15),220);
   for(const t of targetsList()){const p=tpos(t);if(p.z>0)continue;if(Math.abs(p.x-bx)<ww+t.r*.75&&Math.abs(p.y-by)<ww+t.r*.75){damageTarget(t,dps*(k?.5:1)*d,p.x,p.y,p.z+t.r*.5,true);}}
   for(const g of gates){if(g.used)continue;for(const s of g.sides)if(Math.abs(bx-s.x)<4.7&&g.g.position.z<0&&g.g.position.z>-200&&Math.random()<d*14)gateHit(s);}}
  if(Math.random()<.5)sparks.spawn(x,y-.1,-1.5,rnd(-3,3),rnd(-3,3),-10,.6,1.2,1.7,.12,.6,0);}
 else{laserBeams.forEach(b=>b.visible=false);SFX.laser(false);
  if(P.weapon==='arc'||P.weapon==='wave')extFire(d);else if(P.fireT<=0){const dmg=1+lv*.28;
   if(P.weapon==='blaster'){P.fireT=Math.max(.065,.15-lv*.01);firePB('bl',x-.4,y,-1.5,0,0,dmg);firePB('bl',x+.4,y,-1.5,0,0,dmg);if(P.tier>=2){firePB('bl',x-1.2,y-.05,-1,0,0,dmg);firePB('bl',x+1.2,y-.05,-1,0,0,dmg);}
    if(lv>=3){firePB('bl',x-.6,y,-1.5,-7,0,dmg);firePB('bl',x+.6,y,-1.5,7,0,dmg);}if(lv>=6){firePB('bl',x-.6,y+.2,-1.5,-14,1,dmg);firePB('bl',x+.6,y+.2,-1.5,14,1,dmg);}if(lv>=8){firePB('bl',x,y+.5,-1.5,0,4,dmg);firePB('bl',x,y-.5,-1.5,0,-4,dmg);}SFX.blaster(x);}
   else if(P.weapon==='rail'){P.fireT=Math.max(.09,.16-lv*.007);const pr=2+Math.floor(lv/3);firePB('rl',x,y,-2,0,0,dmg*1.9,pr,-280);if(lv>=4){firePB('rl',x-.9,y,-1.5,0,0,dmg*1.4,pr,-280);firePB('rl',x+.9,y,-1.5,0,0,dmg*1.4,pr,-280);}if(lv>=8&&P.tier>=2){firePB('rl',x-1.8,y,-1,-3,0,dmg,pr,-280);firePB('rl',x+1.8,y,-1,3,0,dmg,pr,-280);}SFX.rail(x);}
   else{P.fireT=Math.max(.32,.62-lv*.03);const pd=7+lv*2.2;firePB('pl',x,y,-2,0,0,pd,0,-80);if(lv>=5){firePB('pl',x-1.4,y,-1.5,-4,0,pd*.6,0,-80);firePB('pl',x+1.4,y,-1.5,4,0,pd*.6,0,-80);}SFX.plasma(x);}
   for(const m of mz.slice(0,2))sparks.spawn(x+m.x*sc,y+m.y*sc,m.z*sc,0,0,-20,.7,1.3,1.8,.07,1.1,0);}}
 const wd=(1+Math.floor(lv/4)+(P.wingLv-1))*(P.frame==='atlas'?1.5:1);
 for(const w of wing){w.ft-=d;if(w.ft<=0){w.ft=P.wingLv>=3?.24:.32;firePB('wg',w.m.position.x,w.m.position.y,w.m.position.z-1,0,0,wd);if(P.wingLv>=2)firePB('wg',w.m.position.x,w.m.position.y,w.m.position.z-1,rnd(-3,3),0,wd*.7);}}
 const ml=Math.max(P.subs.missile,P.tier>=3?1:0);
 if(ml){P.misT-=d;if(P.misT<=0){P.misT=[0,1,.75,.55][ml];const hp=P.model.userData.mis;const n=ml===3||P.tier>=4?Math.min(4,hp.length):2;for(let i=0;i<n;i++){const m=hp[i%hp.length];fireMissile(x+m[0]*sc,y+m[1]*sc,m[2]*sc,Math.sign(m[0])||1);}}}
 if(P.tier>=4){P.megaT-=d;if(P.megaT<=0){P.megaT=2.8;megaVis=.35;megaBeam.visible=true;SFX.beam(.4,x);shake(.35);fovKick=Math.max(fovKick,4);flare(x,y-.3,-4,14,0x80d8ff);
  const dm=30+lv*5;for(const t of targetsList()){const p=tpos(t);if(p.z<0&&Math.abs(p.x-x)<1.8+t.r*.5&&Math.abs(p.y-y)<1.8+t.r*.5)damageTarget(t,dm,p.x,p.y,p.z);}}}
 if(P.subs.nova){P.novaT-=d;if(P.novaT<=0){P.novaT=[0,7,5.5,4][P.subs.nova];const R0=7+P.subs.nova;ring(x,y,0,R0/4.2,0x60e0ff,.5);ring(x,y,-2,R0/5,0xffffff,.4);SFX.nova();
  for(const b of ebs)if(b.on&&Math.hypot(b.s.position.x-x,b.s.position.y-y,b.s.position.z)<R0){b.on=false;b.s.visible=false;sparks.spawn(b.s.position.x,b.s.position.y,b.s.position.z,0,0,0,.6,1.2,1.6,.3,1,0);}
  for(const t of targetsList()){const p=tpos(t);if(Math.hypot(p.x-x,p.y-y,p.z)<R0+t.r)damageTarget(t,18+P.subs.nova*8,p.x,p.y,p.z);}}}
 const ob=P.subs.orbit?P.subs.orbit+1:0;orbitBlades.forEach((g,k)=>{g.visible=k<ob;if(!g.visible)return;const a=clock*4+k*TAU/ob;g.position.set(x+Math.cos(a)*3,y+Math.sin(a)*2.4,-.5);g.rotation.z=a;
  for(const b of ebs)if(b.on&&g.position.distanceToSquared(b.s.position)<1.2){b.on=false;b.s.visible=false;sparks.spawn(b.s.position.x,b.s.position.y,b.s.position.z,0,0,0,.6,1.2,1.6,.25,.8,0);}
  for(const e of enemies)if(e.alive&&g.position.distanceToSquared(e.pos)<(e.r+.6)**2)damageTarget(e,24*d*P.subs.orbit,e.pos.x,e.pos.y,e.pos.z,true);});}

function updateBullets(d){const targets=targetsList();
 for(const b of pbs){if(!b.on)continue;const m=b.m.position;b.pz=m.z;m.x+=b.vx*d;m.y+=b.vy*d;m.z+=b.vz*d;if(b.gl){b.gl.position.copy(m);b.gl.scale.setScalar(3+Math.sin(clock*30)*.4);}
  if(m.z<-240||Math.abs(m.x)>60){killPB(b);continue;}let hit=false;
  for(const g of gates){if(g.used)continue;const gz=g.g.position.z;if(b.pz>=gz&&m.z<=gz+1){for(const s of g.sides)if(Math.abs(m.x-s.x)<4.7&&Math.abs(m.y-1)<3.9){gateHit(s);sparks.spawn(m.x,m.y,gz,0,0,8,.8,1.2,1.6,.2,.7,2);hit=true;break;}}if(hit)break;}
  if(!hit)for(const t of targets){if(b.hits.includes(t))continue;const tp=tpos(t),r=t.r+(b.type==='pl'?.4:0);if(tp.z+r<m.z||tp.z-r>b.pz+1)continue;if((tp.x-m.x)**2+(tp.y-m.y)**2<r*r){
    if(b.type==='pl'){const R0=b.R0||2.6+P.wlv*.2;explode(m.x,m.y,tp.z+r*.5,.9,[.4,1,.8],0x60ffc0);for(const u of targets){const up=tpos(u);if(Math.hypot(up.x-m.x,up.y-m.y,up.z-tp.z)<R0+u.r)damageTarget(u,u===t?b.dmg:b.dmg*.5,up.x,up.y,up.z);}if(b.cluster&&typeof plasmaCluster==='function')plasmaCluster(m.x,m.y,tp.z,b.dmg);hit=true;}
    else{damageTarget(t,b.dmg*(t.kind&&b.ap?b.ap:1),m.x,m.y,tp.z+r*.5);if(b.onHit)b.onHit(t,m.x,m.y,tp.z);if(b.pierce>0){b.pierce--;b.hits.push(t);}else hit=true;}break;}}
  if(hit)killPB(b);}
 for(const b of ebs){if(!b.on)continue;const p=b.s.position;b.life+=d;
  if(b.home&&b.life<b.home){_v.set(P.x-p.x,P.y-p.y,-p.z).normalize().multiplyScalar(b.v.length());b.v.lerp(_v,Math.min(1,d*1.6));}
  if(b.burst&&b.life>=b.burst){b.burst=0;for(let k=0;k<8;k++){const a=k/8*TAU;fireEB(p.x,p.y,p.z,Math.cos(a)*7,Math.sin(a)*7,b.v.z*.8,'e');}ring(p.x,p.y,p.z,.5,0xffa040,.3);b.on=false;b.s.visible=false;continue;}
  if(b.burst)b.s.scale.setScalar(2.6+Math.sin(b.life*30)*.6);
  p.addScaledVector(b.v,d);if(p.z>14||Math.abs(p.x)>48||Math.abs(p.y)>36){b.on=false;b.s.visible=false;continue;}
  if(P.alive&&(p.x-P.x)**2+(p.y-P.y)**2+p.z*p.z<.5){hurt(b.kind==='b'||b.kind==='f'?14:11);b.on=false;b.s.visible=false;continue;}
  for(let w=wing.length-1;w>=0;w--){const m=wing[w].m.position;if((m.x-p.x)**2+(m.y-p.y)**2+(m.z-p.z)**2<.45){removeWing(w);b.on=false;b.s.visible=false;break;}}}
 for(let i=missiles.length-1;i>=0;i--){const ms=missiles[i],m=ms.m.position;ms.life-=d;if(!ms.tgt||!ms.tgt.alive)ms.tgt=nearestTarget(m.x,m.y,m.z);
  if(ms.tgt){const tp=tpos(ms.tgt);_v.set(tp.x-m.x,tp.y-m.y,tp.z-m.z);const dist=_v.length();_v.multiplyScalar(85/dist);ms.v.lerp(_v,Math.min(1,d*5));if(dist<ms.tgt.r+.6){damageTarget(ms.tgt,7+P.wlv,m.x,m.y,m.z);explode(m.x,m.y,m.z,.5,[1,.6,.2],0xffa040);ms.life=0;}}else ms.v.z-=60*d;
  m.addScaledVector(ms.v,d);ms.m.lookAt(m.x+ms.v.x,m.y+ms.v.y,m.z+ms.v.z);ms.m.rotateY(PI);fire.spawn(m.x,m.y,m.z,0,0,0,1,.5,.15,.25,.7,0);if(Math.random()<.3)smoke.spawn(m.x,m.y,m.z,0,0,0,.6,.6,.65,.8,.6,.5,1.6,.3);
  if(ms.life<=0||m.z<-240){scene.remove(ms.m);missiles.splice(i,1);}}}

/* ================= 피해 / 성장 ================= */
function damageTarget(t,dmg,x,y,z,quiet){
 if(t.kind){const bb=t.owner;if(!t.alive||!bb||bb.st!=='fight'||bb.cloak||(bb!==boss&&bb!==mid))return;
  if(bb===mid){mid.hp-=dmg*(t.kind==='core'?1:.3);if(t.kind!=='core'){t.hp-=dmg;if(t.hp<=0)partDown(t);}if(!quiet||Math.random()<.2)sparkHit(x,y,z,[1.5,.6,1]);if(mid.hp<=0)midDown();return;}
  if(t.kind==='core'&&bb.shieldUp)dmg*=.45;t.hp-=dmg;if(!quiet||Math.random()<.2)sparkHit(x,y,z,[1.5,.6,1]);SFX.clank(x);
  if(t.hp<=0){if(t.kind==='core')bossDown();else partDown(t);}return;}
 if(!t.alive)return;t.hp-=dmg;if(!quiet||Math.random()<.25)sparkHit(x,y,z);if(t.def.hp>=14)SFX.clank(x);else SFX.hit();if(t.hp<=0)killEnemy(t,true);}
function sparkHit(x,y,z,c=[.7,1.2,1.6]){for(let i=0;i<4;i++){rndDir(_v);sparks.spawn(x,y,z,_v.x*9,_v.y*9,Math.abs(_v.z)*10,c[0],c[1],c[2],.22,.55,3);}}
function partDown(t){t.alive=false;t.obj.visible=false;explode(t.wp.x,t.wp.y,t.wp.z,3,[1,.5,.2],0xff6a40);spawnDebris(t.wp.x,t.wp.y,t.wp.z,10,2.5);addScore(3000);pop(t.wp.x,t.wp.y,t.wp.z,'부위 파괴 +3000','#ffc847',true);}
function gainXP(n){P.xp+=n*P.xpMul*(sector===SECTORS.fleet?1.5:sector===SECTORS.storm?1.3:sector===SECTORS.solar?1.4:1);if(P.tier<4&&P.xp>=TIER_XP[P.tier])tierUp();}
function tierUp(){setTier(P.tier+1);const x=P.x,y=P.y;for(let i=0;i<5;i++)ring(x,y,0,1+i*.9,i%2?0xffffff:0x46e6ff,.5+i*.15);
 for(let i=0;i<180;i++){const a=i/180*PI*8,r=rnd(.5,2);sparks.spawn(x+Math.cos(a)*r,y+Math.sin(a)*r,0,Math.cos(a)*18,Math.sin(a)*18,rnd(-6,6),.6,1.2,1.7,rnd(.5,1),.8,1.6);}
 flare(x,y,0,30,0x80e0ff,.6);flash(.35);fovKick=14;slowmo(.3,.45);banner('함급 승격',`${TIER_NAME[P.tier-1]} · 새 무장 해금`,'#46e6ff');SFX.tierUp();P.shield=Math.min(P.maxShield,P.shield+30);P.inv=1.5;msProgress('tier',P.tier,true);}
function hurt(dmg){if(P.inv>0||!P.alive||state!=='play')return;P.lastHit=clock;P.shield-=dmg;P.inv=1.3;shake(.8);SFX.shield();hurtA=1;caKick=.015;run.combo=0;sparkHit(P.x,P.y,0,[1.6,.4,.6]);if(P.shield<=0){P.shield=0;playerDie();}}
let tsTarget=1,timeScale=1,slowT=0;function slowmo(s,dur){tsTarget=s;slowT=dur;}
function explode(x,y,z,size=1,col=[1,.5,.18],rc=0xffa060){const q=Math.sqrt(size),n=Math.floor(24*size)+10;
 for(let i=0;i<n;i++){rndDir(_v);const s=rnd(5,19)*q;sparks.spawn(x,y,z,_v.x*s,_v.y*s,_v.z*s,1.7,rnd(.9,1.3),.55,rnd(.35,.9),rnd(.35,.7),2.2);}
 const m=Math.floor(8*size)+4;for(let i=0;i<m;i++){rndDir(_v);const s=rnd(1,4.5)*q;fire.spawn(x+_v.x*.4*size,y+_v.y*.4*size,z+_v.z*.4*size,_v.x*s,_v.y*s,_v.z*s,col[0]*1.4,col[1]*1.4,col[2]*1.4,rnd(.45,.85)+.15*size,rnd(1.8,3)*q,2.6,.4);}
 fire.spawn(x,y,z,0,0,0,2,1.8,1.6,.16,5*q,0,1);if(size>=1.2)for(let i=0;i<Math.min(10,size*2);i++){rndDir(_v);smoke.spawn(x+_v.x*size*.3,y+_v.y*size*.3,z,_v.x*2,_v.y*2+.6,_v.z*2,.08,.07,.08,rnd(1.2,2.2),rnd(2,3.5)*q,1.2,rnd(4,6)*q,.65);}
 ring(x,y,z,size,rc);if(size>=1.3)flare(x,y,z,8*q,rc,.3);flashL.position.set(x,y,z+2);flashL.color.setHex(rc);flashL.intensity=Math.max(flashL.intensity,8*Math.min(size,4));
 shake(Math.min(1.4,.1*size)*(z<-120?.4:1));SFX.boom(size,x,z);}

/* ================= HUD 헬퍼 ================= */
const popsEl=$('pops');
function pop(x,y,z,text,color,big){_v2.set(x,y,z).project(cam);if(_v2.z>1)return;const d=document.createElement('div');d.className='pop'+(big?' big':'');d.textContent=text;d.style.color=color;d.style.left=((_v2.x*.5+.5)*innerWidth)+'px';d.style.top=((-_v2.y*.5+.5)*innerHeight)+'px';popsEl.appendChild(d);setTimeout(()=>d.remove(),1150);}
function banner(h,p,color='#46e6ff'){const b=$('banner');$('bh').textContent=h;$('bp').textContent=p||'';b.style.setProperty('--bc',color);b.classList.remove('go');void b.offsetWidth;b.classList.add('go');}
let toastT=null;function toast(t,warn){const el=$('toast');el.textContent=t;el.className='ov show'+(warn?' warn':'');clearTimeout(toastT);toastT=setTimeout(()=>el.className='ov',2200);}
function addScore(n){run.score+=Math.round(n*(1+Math.min(run.combo,60)*.1)*(sector===SECTORS.hyper?2:1));}

/* ================= 레이저 빔 v2 — 고정 궤적 + 바닥 위험 표시, 항상 안전 구역 존재 ================= */
const beams=[];
const BEAM_HIT=.45;
function diff(){return clamp(.55+.15*(stage-1)+.35*loop,.55,1.6);}
function beamLine(src,cx,cy,ang,o={}){const col=o.color||0xff2f74,g=new THREE.Group();
 const core=mesh(GEO.box,basicAdd(col,0)),hot=mesh(GEO.box,basicAdd(0xffffff,0)),strip=mesh(planeG(1,1),basicAdd(col,0)),edge1=mesh(GEO.box,basicAdd(col,0)),edge2=mesh(GEO.box,basicAdd(col,0));g.add(core,hot,strip,edge1,edge2);scene.add(g);const rays=[];for(let k=0;k<5;k++){const r=new THREE.Mesh(lineGeo,basicAdd(col,0));scene.add(r);rays.push(r);}
 const vert=Math.abs(Math.sin(ang))>.7;const b={rays,L:o.len||(o.rot?30:vert?14:26),g,core,hot,strip,edge1,edge2,src,cx,cy,ang,w:o.w||.45,tt:o.tele||1.4,ft:o.fire||1,rot:o.rot||0,rotTele:!!o.rotTele,vx:o.vx||0,stopX:o.stopX,t:0,st:0,dmg:o.dmg||18};beams.push(b);return b;}
function updateBeams(d){for(let i=beams.length-1;i>=0;i--){const b=beams[i];b.t+=d;const z0=b.src.z,len=Math.max(1,.6-z0),cz=(z0+.6)/2,fl=.5+.5*Math.sin(b.t*(b.st?60:22));
  if(b.rot&&(b.st===1||b.rotTele))b.ang+=b.rot*d;
  if(b.st===1&&b.vx){b.cx+=b.vx*d;if(b.stopX!==undefined&&(b.vx>0?b.cx>b.stopX:b.cx<b.stopX))b.cx=b.stopX;}
  b.g.position.set(b.cx,b.cy,0);b.g.rotation.z=b.ang;const W=b.w*2;
  b.core.position.z=b.hot.position.z=0;b.strip.position.z=-.05;const sn0=Math.sin(b.ang),cs0=Math.cos(b.ang);b.rays.forEach((r,k)=>{const s=(k/4-.5)*b.L*.9;_v2.set(b.cx+cs0*s,b.cy+sn0*s,0);placeLine(r,b.src,_v2,b.st?.05:.025);r.material.opacity=b.st?.35*(1-Math.max(0,(b.t-(b.ft-.15))/.15)):.12+.1*fl;});
  const ew=W+BEAM_HIT*2;b.edge1.position.set(0,ew/2,.06);b.edge2.position.set(0,-ew/2,.06);b.edge1.scale.set(b.L,.05,.05);b.edge2.scale.set(b.L,.05,.05);
  if(b.st===0){const k=b.t/b.tt;b.core.scale.set(b.L,.07,.3);b.core.material.opacity=.4+.4*fl;b.hot.material.opacity=0;b.strip.scale.set(b.L,ew*k,1);b.strip.material.opacity=.08+.08*fl;b.edge1.material.opacity=b.edge2.material.opacity=.5+.4*fl;
   if(b.t>=b.tt){b.st=1;b.t=0;if(!updateBeams.snd||clock-updateBeams.snd>.2){SFX.beam(b.ft,b.cx);SFX.zap(b.cx);updateBeams.snd=clock;}shake(.35);}}
  else{const k=Math.min(1,b.t/.08),out=Math.max(0,1-(b.t-(b.ft-.15))/.15);b.core.scale.set(b.L,W*.8*k*(1+.12*fl),.5);b.hot.scale.set(b.L,W*.25*k,.6);b.core.material.opacity=.6*out;b.hot.material.opacity=.95*out;b.strip.scale.set(b.L,ew,1);b.strip.material.opacity=.18*out;b.edge1.material.opacity=b.edge2.material.opacity=.2*out;
   if(Math.random()<.5){const s=rnd(-b.L/2,b.L/2);sparks.spawn(b.cx+Math.cos(b.ang)*s,b.cy+Math.sin(b.ang)*s,rnd(z0,1),rnd(-4,4),rnd(-4,4),rnd(6,16),1.6,.6,.9,.3,.7,2);}
   const sn=Math.sin(b.ang),cs=Math.cos(b.ang),dist=(x,y)=>Math.abs(-sn*(x-b.cx)+cs*(y-b.cy));
   if(P.alive&&dist(P.x,P.y)<b.w+BEAM_HIT)hurt(b.dmg);for(let j=wing.length-1;j>=0;j--){const m=wing[j].m.position;if(dist(m.x,m.y)<b.w+.3)removeWing(j);}
   if(b.t>=b.ft){scene.remove(b.g);b.rays.forEach(r=>{scene.remove(r);r.material.dispose();});b.g.traverse(o=>{if(o.material)o.material.dispose();});beams.splice(i,1);}}}}
function clearBeams(){beams.forEach(b=>{scene.remove(b.g);b.rays.forEach(r=>scene.remove(r));});beams.length=0;}

/* 함선 잔해 적 / 낙뢰 */
ENEMY.wreck={r:3,hp:30,score:300,xp:3,build(){const g=E0(),k=new THREE.Group(),mt=hullMat(0x4a4448,TX_CAP,{em:0xff6a20,ei:.6});
 k.add(B(rnd(3,5),rnd(1,1.8),rnd(2,3.5),mt,0,0,0,0,0,0,3));k.add(B(rnd(1.5,3),.4,rnd(1,2),M.eDark,rnd(-1,1),rnd(.6,1.2),rnd(-1,1),rnd(-.5,.5),rnd(0,3),rnd(-.5,.5)));k.add(Cz(.25,.25,rnd(2,3.5),M.metal,rnd(-1,1),rnd(-.5,.5),1.2,8));
 const s=glow(0xff7a30,1.6);s.position.set(rnd(-1,1),.5,1.4);k.add(s);k.rotation.set(rnd(0,3),rnd(0,3),rnd(0,3));g.add(k);g.userData.spin.push(k);return g;}};
const boltMat=new THREE.LineBasicMaterial({color:0xc8d8ff,blending:THREE.AdditiveBlending,transparent:true,fog:false});
function boltLine(x0,y0,z0,x1,y1,z1,jag=1.6){const pts=[];const n=14;for(let i=0;i<=n;i++){const k=i/n,j=i&&i<n?jag*(1-Math.abs(k-.5)):0;pts.push(V3(lerp(x0,x1,k)+rnd(-j,j),lerp(y0,y1,k)+rnd(-j,j)*.3,lerp(z0,z1,k)+rnd(-j,j)));}
 const l=new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),boltMat.clone());scene.add(l);let t=0;const f=()=>{t+=.05;l.material.opacity=Math.max(0,1-t*3)*(Math.random()<.5?1:.4);if(t<.35)setTimeout(f,50);else{scene.remove(l);l.geometry.dispose();l.material.dispose();}};f();return l;}
function lightning(x,y,r){SFX.thunder(x);for(let k=0;k<3;k++)boltLine(x+rnd(-2,2),y+26,rnd(-40,-10),x,y,0,2.4);flare(x,y,0,26,0x9ab8ff,.4);ring(x,y,0,r/3.5,0xb0c8ff,.4);flash(.12);shake(.4);SFX.boom(1.8,x);
 for(let i=0;i<30;i++){rndDir(_v);sparks.spawn(x,y,0,_v.x*14,_v.y*14,_v.z*14,.8,1,1.8,.4,.6,2);}
 if(P.alive&&Math.hypot(P.x-x,P.y-y)<r)hurt(22);for(let j=wing.length-1;j>=0;j--){const m=wing[j].m.position;if(Math.hypot(m.x-x,m.y-y)<r)removeWing(j);}}
