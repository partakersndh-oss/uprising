/* v23.4 — 호위 임무 재설계 (수송선 호위 · SOS 민간선 구조)
   · 보호 함선이 플레이어 바로 옆(앞쪽 측면)에서 함께 비행
   · 돌격기가 편대로 들어와 → 기체를 뒤로 당기며 회전(돌진 준비 동작) → 불꼬리를 끌며 함선에 들이받음. 들이받기 전에 격추해야 함
   · 사격기는 함선을 조준 사격. 막지 않으면 내구가 빠르게 떨어져 임무 실패
   · 마지막 9초: 총공격(돌격기 5기 동시)
   · 함선 피해 연출: 70% 미만 연기, 40% 미만 불꽃, 피격 시 흔들림
   · 성공: 함선이 플레이어 곁으로 다가와 날개를 흔들어 인사 → 엔진 점화 → 가속 이탈(작별 통신)
   · 실패: 연쇄 폭발 후 침몰
   · 새 함선 모델: 수송선 「민들레」(화물 컨테이너선) · 여객선 「아우로라」(회전 거주 고리가 달린 여객선) */
'use strict';
const ES={out:[],kills:0,v:new THREE.Vector3()};
const ESM={white:hullMat(0xb4bfd0,TX_CAP,{m:.55,r:.38}),dark:hullMat(0x2a323e,TX_CAP,{m:.72,r:.4}),navy:new THREE.MeshStandardMaterial({color:0x2040a8,emissive:0x102a80,emissiveIntensity:.6,metalness:.4,roughness:.5}),yel:new THREE.MeshStandardMaterial({color:0xe09a10,emissive:0xb06a00,emissiveIntensity:.55,metalness:.3,roughness:.6}),grn:new THREE.MeshStandardMaterial({color:0x1f8a50,emissive:0x0c5a30,emissiveIntensity:.6,metalness:.3,roughness:.6}),
 glass:glowM(0x48c8f0,.9),win:glowM(0xffd890,1.2),teal:glowM(0x20d8b8,1.3),vio:glowM(0x9060f0,1.3),amber:glowM(0xffc020,1.1),noz:glowM(0x70d0ff,1.6)};
function esEngine(g,x,y,z,r,sz){g.add(Cz(r*1.05,r*.85,r*2.6,ESM.dark,x,y,z+r*1.3,12));g.add(Cz(r*.8,r*.8,.12,ESM.noz,x,y,z-.05,12));const e=glow(0x6fc8ff,sz*.7,.6,true);e.position.set(x,y,z-.5);g.add(e);(g.userData.eng=g.userData.eng||[]).push(e);e.userData.s=sz*.7;}
function esLights(g,L){g.userData.bl=[];for(const[c,x,y,z,s]of L){const b=glow(c,(s||.8)*.7,1,true);b.position.set(x,y,z);g.add(b);g.userData.bl.push(b);}}
/* 수송선 「민들레」 — 조종 포드 + 척추 트러스 + 컨테이너 6개 + 쌍발 엔진 */
function esTransport(){const g=new THREE.Group(),i=new THREE.Group();g.add(i);g.userData.in=i;
 i.add(mesh(GEO.sph,ESM.white,0,.35,4.7,0,0,0,[1.05,.82,1.55]));i.add(mesh(GEO.sph,ESM.glass,0,.66,5.25,0,0,0,[.66,.42,.95]));i.add(B(2.5,.12,.5,ESM.dark,0,.1,4.3));
 i.add(Cz(.75,.6,1.5,ESM.dark,0,.25,3.2,10));i.add(B(.75,.55,6.6,ESM.dark,0,.25,-.2));
 for(const s of[-1,1])for(let k=0;k<3;k++){const z=1.75-k*1.95,m=k===1?ESM.grn:ESM.yel;i.add(B(1.5,1.28,1.72,m,s*1.16,.05,z));i.add(B(1.54,.1,1.76,ESM.dark,s*1.16,.48,z));i.add(B(1.54,.1,1.76,ESM.dark,s*1.16,-.38,z));i.add(B(.05,.34,.7,ESM.amber,s*1.93,.06,z));}
 for(let k=0;k<3;k++)i.add(B(4,.13,.26,ESM.dark,0,.76,1.75-k*1.95));
 for(const s of[-1,1]){esEngine(i,s*1.25,.15,-5.4,.58,1.5);i.add(B(.1,1.25,1.5,ESM.white,s*1.25,1.0,-4.3,0,0,s*-.22));i.add(B(1.3,.1,1.2,ESM.white,s*2.1,.15,-4.4));}
 i.add(Cy(.05,.05,.9,ESM.dark,.5,1.2,3.3,6));i.add(mesh(GEO.sph,ESM.white,.5,1.7,3.3,0,0,0,[.34,.12,.34]));
 esLights(i,[[0x5aff8a,-2.05,.1,1.8,.8],[0xff4050,2.05,.1,1.8,.8],[0xffffff,0,-.75,0,.9],[0xffd23a,0,1.0,-4.2,.7]]);
 g.rotation.y=PI;g.scale.setScalar(.86);g.userData.len=5.6;return g;}
/* 여객선 「아우로라」 — 유선형 선체 + 창문 두 줄 + 오로라 띠 + 회전 거주 고리 + 3발 엔진 */
function esLiner(){const g=new THREE.Group(),i=new THREE.Group();g.add(i);g.userData.in=i;
 i.add(Cz(1.15,1.02,9,ESM.white,0,0,0,18));i.add(Cz(1.02,.12,3.6,ESM.white,0,0,6.3,18));i.add(Cz(.72,1.15,2.2,ESM.white,0,0,-5.6,18));
 i.add(mesh(GEO.sph,ESM.glass,0,.72,5.3,0,0,0,[.66,.36,1.5]));i.add(B(1.25,.34,3.8,ESM.white,0,1.02,.8));i.add(B(1.05,.1,3.4,ESM.glass,0,1.22,.8));
 for(const s of[-1,1]){for(let k=0;k<14;k++){i.add(B(.05,.15,.32,ESM.win,s*1.13,.38,-3.7+k*.6));if(k%2)i.add(B(.05,.12,.3,ESM.win,s*1.1,-.52,-3.7+k*.6));}
  i.add(B(.05,.1,8.8,ESM.teal,s*1.16,.05,0));i.add(B(.05,.07,8.8,ESM.vio,s*1.15,-.16,0));
  i.add(mesh(planG([[0,1.3],[3.1,-1.1],[3.1,-1.9],[0,-2.1]].map(p=>[p[0]*s,p[1]]),.1),ESM.navy,0,-.35,-3.2,PI/2,0,0));i.add(B(.08,.5,1.1,ESM.teal,s*3.05,-.3,-4.7));
  esEngine(i,s*1.55,-.3,-6.6,.42,1.1);}
 esEngine(i,0,0,-7.6,.62,1.5);i.add(B(.1,1.5,1.9,ESM.navy,0,1.3,-5.2,.2,0,0));
 const ring=new THREE.Group();ring.position.z=-1.3;ring.add(new THREE.Mesh(new THREE.TorusGeometry(2.35,.2,10,44),ESM.white));ring.add(new THREE.Mesh(new THREE.TorusGeometry(2.35,.06,6,44),ESM.teal).translateZ(.2));
 for(let k=0;k<4;k++){const a=k/4*TAU+.4;ring.add(B(.12,2.4,.12,ESM.dark,Math.cos(a)*1.2,Math.sin(a)*1.2,0,0,0,a-PI/2));const w=B(.5,.14,.05,ESM.win,Math.cos(a+.6)*2.35,Math.sin(a+.6)*2.35,.22,0,0,a+.6+PI/2);ring.add(w);}
 i.add(ring);g.userData.ring=ring;
 esLights(i,[[0x5aff8a,-3.1,-.3,-4.7,.8],[0xff4050,3.1,-.3,-4.7,.8],[0xffffff,0,-1.2,0,.9],[0xff3040,0,1.55,.8,.8]]);
 g.rotation.y=PI;g.scale.setScalar(.66);g.userData.len=5.6;return g;}
/* ---------- 돌격기 ---------- */
ENEMY.raider={r:1.35,hp:5,score:260,xp:4,build(){const g=ENEMY.interceptor.build();const e=glow(0xff5030,1.2,.8,true);e.position.set(0,0,-1.6);g.add(e);g.userData.ef=e;return g;}};
ENEMY.raider.upd=(e,d)=>{const p=e.pos,m=run&&run.msn,sh=m&&!m.done&&m.ship?m.ship.position:null,ef=e.m.userData.ef;
 if(e.st===0){p.z+=105*d;p.x+=(e.x0-p.x)*Math.min(1,d*2);if(p.z>=e.hold){e.st=1;e.t=0;}if(ef){ef.scale.setScalar(1.2);}return;}
 if(!sh||e.st===3){p.z+=70*d;p.y+=6*d;e.m.rotation.z+=d*3;return;}
 if(e.st===1){/* 돌진 준비: 뒤로 당기며 회전, 엔진이 달아오름 */const k=Math.min(1,e.t/.85);p.z-=14*d*(1-k);e.m.rotation.z+=d*(4+k*14);p.x+=Math.sin(e.t*30)*.02;if(ef){ef.scale.setScalar(1.2+k*2.4);ef.material.opacity=.6+.4*k;}
  if(Math.random()<.5)sparks.spawn(p.x,p.y,p.z-1.5,rnd(-2,2),rnd(-2,2),-14,1.6,.5,.2,.3,.35,1);if(e.t>=.85){e.st=2;e.t=0;try{SFX.nearPass&&SFX.nearPass(p.x);}catch(x){}}return;}
 /* 돌진 */const dx=sh.x-p.x,dy=sh.y-p.y,dz=sh.z-p.z,L=Math.hypot(dx,dy,dz)||1,sp=62+Math.min(1,e.t/.6)*58;p.x+=dx/L*sp*d;p.y+=dy/L*sp*d;p.z+=dz/L*sp*d;e.m.rotation.z+=d*18;
 fire.spawn(p.x,p.y,p.z-1,rnd(-1,1),rnd(-1,1),-8,1,.45,.2,.4,.5,0);if(Math.random()<.6)sparks.spawn(p.x,p.y,p.z-1,rnd(-3,3),rnd(-3,3),-10,1.8,.6,.2,.3,.4,1);
 if(L<2.6){const q={x:p.x,y:p.y,z:p.z};killEnemy(e,false);try{esHit(m,8,q,true);}catch(x){m.hp-=0;}}};
function esHit(m,dmg,p,ram){m.hp-=dmg;const E=m.es;if(E){E.fl=1;E.hitN++;}if(ram){explode(p.x,p.y,p.z,1.8,[1,.5,.25],0xff7040);shake(.3);ring(p.x,p.y,p.z,2.6,0xff6a40,.4);try{SFX.hit&&SFX.hit();}catch(x){}
  pop(p.x,p.y+1.6,p.z,(cmKo()?'함선 피격! ':'Ship hit! ')+'-'+dmg+'%','#ff7a6a',true);}else{sparks.spawn(p.x,p.y,p.z,0,3,0,1.6,.8,.4,.3,.6,1);}}
{const _ke=killEnemy;killEnemy=function(e,reward){const was=e&&e.alive;const r=_ke.apply(this,arguments);try{if(was&&reward&&e.type==='raider'){ES.kills++;pop(e.pos.x,e.pos.y+1.2,e.pos.z,cmKo()?'요격!':'Intercepted!','#7fffc0');
   const m=run&&run.msn;if(m&&m.es&&!m.done){m.es.icp++;if(m.es.icp%5===0&&m.es.icp<=15){const D=MS93[m.type];cmSay('es_cheer_'+m.es.icp,D.guest,pick(ES_CHEER[D.guest]),{pri:3,dur:2.8,ex:'joy',cat:'mission',cd:1});}}}}catch(x){}return r;};}
const ES_CHEER={daniel:[['방금 그거 봤어요? 우와, 영화 같았어요!','Did you see that? Wow — like a movie!'],['좋아요, 좋아요! 그대로만 해 줘요!','Yes, yes! Keep it just like that!'],['제 배에 흠집 하나 안 났어요. 진짜예요, 거의요!','Not a scratch on my ship. Really! Well, almost!']],
 elena:[['막아 주셨군요… 승객들이 박수를 치고 있어요.','You stopped them... the passengers are applauding.'],['고마워요. 아이들한테는 불꽃놀이라고 말해 뒀어요.','Thank you. I told the children it was fireworks.'],['덕분에 버티고 있어요. 조금만 더 부탁해요.','We\'re holding on thanks to you. Just a little longer.']]};
const ES_BYE={daniel:[['그럼 먼저 갈게요! 다음 항구에서 봐요, 밥은 제가 삽니다!','I\'m off, then! See you at the next port — dinner\'s on me!'],['민들레, 이탈합니다! 편대장님, 다음에 또 봐요!','Dandelion, breaking off! See you again, flight leader!']],
 elena:[['아우로라, 항로로 복귀할게요. 다음에 꼭 다시 만나요, 조종사님.','Aurora is returning to her lane. Let\'s meet again, pilot. Please.'],['승객들이 창가에서 손을 흔들고 있어요. 안녕, 또 봐요!','The passengers are waving from the windows. Goodbye — until next time!']]};
/* ---------- 임무 진행 ---------- */
function esInit(m){const side=P.x>0?-1:1,old=m.ship;if(old)scene.remove(old);const g=m.type==='sos'?esLiner():esTransport();g.position.set(side*7.5,-2,old&&m.type==='sos'?old.position.z:26);scene.add(g);m.ship=g;
 m.es={side,fl:0,hitN:0,icp:0,wave:0,spT:2.4,fin:false,smT:0,bz:g.scale.x};m.hp=100;m.t=0;m.lim=m.type==='sos'?40:36;
 const tg=$('m68tag');if(tg){tg.style.setProperty('--c',m.type==='sos'?'#ff8a96':'#5aff8a');tg.querySelector('span').textContent='';}}
function esWave(m,n,fin){const sp=m.ship.position,dps=(window.__armada.sc65&&window.__armada.sc65.dps)||0,dir=m.es.wave%2?1:-1;
 for(let k=0;k<n;k++){const e=addEnemy('raider',clamp(sp.x+dir*rnd(3,11)+rnd(-2,2),-12,12),rnd(-1.5,5),-215-k*9,{hold:rnd(-66,-48),scale:1.25});if(e){e.hp=e.max=Math.max(e.max,dps*.42);e.raid=2;}}
 if(!fin&&m.es.wave%2===0){const e=addEnemy(Math.random()<.4?'missileer':'fighter',clamp(sp.x+rnd(-5,8),-11,11),rnd(0,5),-225,{hold:rnd(-64,-50)});if(e)e.raid=1;}
 try{SFX.alarm&&SFX.alarm();}catch(x){}feed((cmKo()?`돌격기 ${n}기 — 함선으로 돌진한다! 들이받기 전에 격추하라`:`${n} rammers diving on the ship! Shoot them down before impact`),'#ff8aa0');}
function esTick(m,d){if(!m.es)esInit(m);const E=m.es,g=m.ship,sp=g.position;m.t+=d;
 /* 스테이지 시계 감속 + 보스 보류(기존 규칙과 동일) */const nx=run.plan[run.pi];run.st-=d*.45;if(nx&&nx.ev==='boss'&&run.st>nx.t-1.5)run.st=nx.t-1.5;
 /* 플레이어 옆 앞쪽에서 나란히 비행 */const tx=clamp(E.side*6.2+Math.sin(m.t*.45)*1.5,-10.5,10.5),ty=-1.5+Math.sin(m.t*.7)*.8;const px=sp.x;sp.x+=(tx-sp.x)*Math.min(1,d*1.4);sp.y+=(ty-sp.y)*Math.min(1,d*1.6);sp.z+=(-8-sp.z)*Math.min(1,d*1.3);
 E.fl=Math.max(0,E.fl-d*2.2);g.rotation.z=(sp.x-px)/Math.max(d,.001)*-.03+Math.sin(clock*46)*.07*E.fl;g.rotation.x=Math.sin(clock*38)*.03*E.fl;
 const ud=g.userData;if(ud.ring)ud.ring.rotation.z+=d*.7;if(ud.bl)ud.bl.forEach((b,i)=>b.material.opacity=Math.sin(clock*(m.hp<40?14:6)+i*2)>.3?1:.12);if(ud.eng)for(const e of ud.eng){e.scale.setScalar(e.userData.s*(1+.12*Math.sin(clock*30+e.userData.s)));}
 /* 적탄 피격 */for(const b of ebs){if(!b.on)continue;const q=b.s.position;if(Math.abs(q.z-sp.z)<ud.len&&Math.abs(q.x-sp.x)<2.2&&Math.abs(q.y-sp.y)<1.6){b.on=false;b.s.visible=false;esHit(m,2.2,q,false);}}
 /* 사격기의 조준 사격 */if(Math.random()<d*1.3){const L=enemies.filter(x=>x.alive&&x.raid===1&&x.pos.z<-30&&x.pos.z>-95);if(L.length)aimAt(pick(L).pos,sp.x,sp.y+.2,19,'e');}
 /* 공격 파도 */const left=m.lim-m.t;E.spT-=d;
 if(!E.fin&&left<=9){E.fin=true;E.wave++;esWave(m,5,true);E.spT=99;toast(cmKo()?'총공격 — 돌격기 5기! 한 대도 보내지 마라!':'All-out assault — 5 rammers! Let none through!',true);cmSay('es_fin_'+Math.round(clock),'raven',['마지막 돌격이 온다. 한 대도 통과시키지 마라, 조종사!','The final charge is coming. Not one gets through, pilot!'],{pri:6,dur:3.2,ex:'command',cat:'mission',cd:1});}
 else if(E.spT<=0&&left>10.5){E.wave++;const n=Math.min(4,2+Math.floor(E.wave/2)+((stage||1)>=4?1:0));esWave(m,n,false);E.spT=rnd(4.4,5.3);
  if(E.wave===1)cmSay('es_w1_'+Math.round(clock),'aria',['돌격기가 함선으로 향합니다! 기체를 뒤로 당기며 회전하는 순간이 돌진 직전입니다. 그 전에 격추하세요!','Rammers are heading for the ship! The moment one pulls back and spins, it is about to dive. Kill it before that!'],{pri:5,dur:4.6,ex:'alert',cat:'mission',cd:1});}
 /* 피해 연출 */E.smT-=d;if(E.smT<=0){E.smT=m.hp<40?.08:.16;if(m.hp<70)smoke.spawn(sp.x+rnd(-.8,.8),sp.y+.4,sp.z+rnd(-2,2),rnd(-1,1),rnd(1,3),rnd(8,14),.3,.3,.32,1,.5,.5,2,.4);if(m.hp<40){fire.spawn(sp.x+rnd(-.8,.8),sp.y+.3,sp.z+rnd(-2,1),rnd(-1,1),rnd(1,3),10,1,.5,.2,.5,.5,0);if(Math.random()<.3)sparks.spawn(sp.x,sp.y,sp.z,rnd(-6,6),rnd(-2,6),rnd(-4,8),1.8,.8,.3,.3,.5,1);}}
 if(m.hp<=0){m.hp=0;m.ship=null;ES.out.push({g,mode:'die',t:0});esFlee();msnEnd(false);return;}
 if(m.t>=m.lim){m.n=1;m.ship=null;ES.out.push({g,mode:'bye',t:0,side:E.side,type:m.type});esFlee();msnEnd(true);return;}
 msnHud();}
function esFlee(){for(const e of enemies)if(e.alive&&e.type==='raider')e.st=3;$('m68tag').style.display='none';}
{const _mt=msnTick;msnTick=function(d){const m=run&&run.msn;if(m&&(m.type==='escort'||m.type==='sos')&&!m.done&&m.phase!=='call'&&state==='play'&&!boss){try{esTick(m,d);}catch(e){console.warn('es',e);(SF87.err.esTick=(SF87.err.esTick||0)+1);}return;}return _mt.apply(this,arguments);};}
/* ---------- 마무리 연출 · 보호 표식 ---------- */
function esOut(d){for(let i=ES.out.length-1;i>=0;i--){const o=ES.out[i],g=o.g,p=g.position,ud=g.userData;o.t+=d;
  if(o.mode==='die'){p.y-=d*(1.2+o.t*2.5);p.z-=d*3;g.rotation.z+=d*.9;g.rotation.x+=d*.4;if(Math.random()<d*9)explode(p.x+rnd(-1.5,1.5),p.y+rnd(-.8,.8),p.z+rnd(-2.5,2.5),rnd(.9,1.8),[1,.5,.25],0xff7040);smoke.spawn(p.x,p.y,p.z,rnd(-1,1),rnd(1,3),8,.3,.3,.32,1.2,.6,.5,2.4,.4);
   if(o.t>1.7){explode(p.x,p.y,p.z,4.2,[1,.55,.3],0xff6a40);shake(.5);flare(p.x,p.y,p.z,30,0xffb080,.5);scene.remove(g);ES.out.splice(i,1);}continue;}
  /* 작별: 곁으로 다가와 날개 흔들기 → 엔진 점화 → 가속 이탈 */
  if(o.t<3.3){const tx=clamp(P.x+o.side*4.4,-10.5,10.5);p.x+=(tx-p.x)*Math.min(1,d*2);p.y+=(P.y+.4-p.y)*Math.min(1,d*2);p.z+=(-5.5-p.z)*Math.min(1,d*1.6);
   g.rotation.z=o.t>.7&&o.t<2.6?Math.sin((o.t-.7)*6.6)*.42:g.rotation.z*.9;if(ud.bl)ud.bl.forEach((b,k)=>b.material.opacity=Math.sin(clock*18+k)>0?1:.15);
   if(!o.said&&o.t>1.5){o.said=1;const w=o.type==='sos'?'elena':'daniel';cmSay('es_bye_'+Math.round(clock),w,pick(ES_BYE[w]),{pri:5,dur:3.6,ex:'joy',cat:'mission',cd:1});}
   if(o.t>2.6&&ud.eng)for(const e of ud.eng){e.scale.setScalar(e.userData.s*(1+(o.t-2.6)*3.4));e.material.opacity=1;}}
  else{if(!o.go){o.go=1;o.v=6;try{SFX.nearPass&&SFX.nearPass(p.x);}catch(x){}ring(p.x,p.y,p.z+3,3.2,0x9fe8ff,.5);}o.v+=d*190;p.z-=o.v*d;g.rotation.z*=.9;g.scale.z=ud0(g)*(1+Math.min(2.2,(o.t-3.3)*2.4));
   for(let k=0;k<2;k++)sparks.spawn(p.x+rnd(-.5,.5),p.y+rnd(-.3,.3),p.z+3,rnd(-1,1),rnd(-1,1),30,.6,.9,1.8,.35,.5,1);
   if(p.z<-250){flare(p.x,p.y,p.z,46,0x9fe8ff,.6);scene.remove(g);ES.out.splice(i,1);}}}}
function ud0(g){return g.userData.z0||(g.userData.z0=g.scale.x);}
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);if(ES.out.length){if(state!=='play'&&state!=='pause'){for(const o of ES.out)scene.remove(o.g);ES.out.length=0;}else if(play)esOut(d);}
  if(!play)return;const m=run&&run.msn,tg=$('m68tag');if(!tg||!m||m.done||!m.es||!m.ship)return;const v=ES.v.copy(m.ship.position);v.y+=2.4;v.project(cam);if(v.z>1){tg.style.display='none';return;}
  tg.style.display='block';tg.style.left=((v.x*.5+.5)*innerWidth)+'px';tg.style.top=((-v.y*.5+.5)*innerHeight)+'px';tg.querySelector('b').style.width=Math.max(0,m.hp)+'%';tg.style.setProperty('--c',m.hp<40?'#ff5a48':m.type==='sos'?'#ff8a96':'#5aff8a');};}
{const _cw=clearWorld;clearWorld=function(){for(const o of ES.out)scene.remove(o.g);ES.out.length=0;return _cw.apply(this,arguments);};}
/* 임무 통신 문구 보강: 이유와 방법을 새 규칙에 맞춤 */
try{MS93.escort.x=['수송선이 바로 옆에서 함께 난다. 돌격기가 들이받기 전에 격추하라. 저 배에는 전선 병원으로 가는 의약품이 실려 있다. 내구가 0이 되면 임무 실패다.','The transport flies right beside you. Shoot the rammers down before they hit. She carries medicine for the front-line hospital. If her hull reaches zero, the mission fails.'];
 MS93.sos.x=['여객선이 바로 옆에서 함께 난다. 승객 312명이 타고 있다. 돌격하는 해적기를 들이받기 전에 격추하라. 내구가 0이 되면 임무 실패다.','The liner flies right beside you with 312 passengers aboard. Shoot the diving pirates down before impact. If her hull reaches zero, the mission fails.'];
 MS93.escort.ok=['살았다…! 편대장님 덕분이에요. 약속한 짐, 꼭 배달할게요!','We made it...! All thanks to you. This cargo gets delivered, I promise!'];
 MS93.sos.ok=['해적이 물러갔어요. 승객 312명 모두 무사해요. 정말 고맙습니다, 조종사님.','The pirates are pulling back. All 312 passengers are safe. Thank you, pilot. Truly.'];
 MS93.escort.ng=['민들레의 신호가 끊겼다. …다니엘, 수고했다. 임무를 계속한다.','Dandelion\'s signal is gone. ...Well done, Daniel. We continue the mission.'];}catch(e){}
window.__armada.es=ES;
