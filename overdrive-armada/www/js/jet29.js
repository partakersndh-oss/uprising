/* 오버드라이브 아마다 — v17.8 신규 스테이지 ① '제트기류 회랑' + 보스 '폭풍 요격함 보레아스'
   · 가스 행성 대기권 속, 구름 협곡이 좌우·상하 곡선으로 끝없이 이어지는 초고속 스테이지 (처음부터 끝까지 속도 ×3.6)
   · 대기 연출: 하늘 돔 그라데이션(호박빛 상층 → 짙은 청록 하층), 짙은 대기 안개, 구름 벽(인스턴싱 1 드로우콜),
     근접 기류선, 기체 앞 증기 원뿔(음속 콘), 날개 끝 와류, 구름 속 번개(국부적으로만 — 화면 전체를 번쩍이지 않음)
   · 좌우 급선회 · S-커브가 촘촘히 배치, 부유 암석 지대(충돌 시 큰 피해)
   · 보스 보레아스: 거대 비익기(플라잉 윙). 협곡을 따라 누비며
     토네이도 기둥 · 측풍 돌풍(기체를 밀어냄) · 낙뢰 기둥 · 비행운 기뢰 · (2단계 '음속 돌파') 소닉 붐 고리 */
'use strict';
SECTORS.jet={name:'제트기류 회랑',desc:'가스 행성 대기권 · 구름 협곡 초고속 질주 · 급선회 연속 · 부유 암석 · 섹터 보스: 보레아스',risk:3,reward:'점수 ×1.8 · 코어 +1',spd:3.6,music:'speed',fog:0x3a4258,bg:0x1c2234,neb:[0xffb070,0x60c0ff,0xff70a0],pl:[0x6a5a40,0xffe0b0],dens:.0034,bossKey:'boreas'};
LAYOUT.jet={meteor:0,comet:0};if(typeof SECT_K!=='undefined')SECT_K.jet=[.7,.36];if(typeof DUST_C!=='undefined')DUST_C.jet=[1,.9,.8];if(typeof SCN_HIDE!=='undefined')SCN_HIDE.jet=1;
{const _mp=makePlan;makePlan=function(sc){if(sc===SECTORS.jet){return[{t:6,ev:'gate'},{t:12,ev:'swarm'},{t:22,ev:'boost'},{t:30,ev:'mid'},{t:38,ev:'gate'},{t:44,ev:'swarm'},{t:50,ev:'boost'},{t:62,ev:'boss'}].concat(
  [[8,'right'],[15,'scurve'],[25,'left'],[36,'scurve'],[42,'right'],[48,'left'],[55,'scurve']].map(([t,k])=>({t,ev:'turn_'+k}))).sort((a,b)=>a.t-b.t);}return _mp(sc);};}
if(typeof MV_PLAN!=='undefined')MV_PLAN.jet=[[8,'right'],[15,'scurve'],[25,'left'],[36,'scurve'],[42,'right'],[48,'left'],[55,'scurve']];
/* ---- 하늘 돔 ---- */
const J29={on:false,cx:0,cy:0,tx:0,ty:0,t:0,rockT:2,ltT:3};
const jSky=new THREE.Mesh(new THREE.SphereGeometry(800,32,24),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{uT:{value:0}},
 vertexShader:'varying vec3 vD;void main(){vD=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`uniform float uT;varying vec3 vD;void main(){float y=vD.y;vec3 top=vec3(.55,.38,.42),hor=vec3(.86,.62,.46),low=vec3(.06,.14,.2);
  vec3 c=y>0.?mix(hor,top,smoothstep(0.,.55,y)):mix(hor,low,smoothstep(0.,.35,-y));float sun=pow(max(dot(vD,normalize(vec3(-.35,.18,-1.))),0.),40.);c+=vec3(1.,.8,.55)*sun*.55;
  float bands=sin(y*40.+uT*.2)*.5+.5;c*=.92+.08*bands;gl_FragColor=vec4(c*.42,1.);}`}));
jSky.visible=false;jSky.renderOrder=-10;scene.add(jSky);
/* ---- 구름 협곡 (인스턴싱) ---- */
const jCloudTex=canvasTex(256,256,(g,w,h)=>{for(let i=0;i<34;i++){const x=w/2+rnd(-70,70),y=h/2+rnd(-50,50),r=rnd(30,70);const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(255,255,255,.34)');gr.addColorStop(.6,'rgba(235,235,245,.14)');gr.addColorStop(1,'rgba(220,225,240,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,TAU);g.fill();}});
const J_SEG=24,J_SP=17,J_PER=9;const jPuffs=[];
const jCM=new THREE.MeshBasicMaterial({map:jCloudTex,transparent:true,depthWrite:false,fog:true,color:0xffffff,opacity:.78});
const jClouds=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1),jCM,J_SEG*J_PER);jClouds.frustumCulled=false;jClouds.visible=false;scene.add(jClouds);
for(let s=0;s<J_SEG;s++)for(let k=0;k<J_PER;k++){let x,y,sz;if(k<3){x=-rnd(21,34);y=rnd(-8,14);sz=rnd(12,20);}else if(k<6){x=rnd(21,34);y=rnd(-8,14);sz=rnd(12,20);}else if(k<8){x=rnd(-26,26);y=-rnd(15,21);sz=rnd(16,24);}else{x=rnd(-30,30);y=rnd(22,30);sz=rnd(16,26);}
 const tint=k>=6&&k<8?[.32,.38,.48]:k===8?[.78,.62,.58]:[.62,.56,.58];jPuffs.push({s,x,y,sz,rot:rnd(0,TAU),z:20-s*J_SP-rnd(0,J_SP),tint,lt:0});}
jPuffs.forEach((p,i)=>jClouds.setColorAt(i,new THREE.Color(...p.tint)));
const _jm=new THREE.Matrix4(),_jq=new THREE.Quaternion(),_js=V3(),_jp=V3(),_je=new THREE.Euler(),_jc=new THREE.Color();
const jOff=(z,o)=>{const q=Math.max(0,-z)/200,q2=q*q;o.x=J29.cx*34*q2;o.y=J29.cy*14*q2;return o;};const _jo={x:0,y:0};
/* ---- 근접 기류선 ---- */
const J_WN=60,jWind=new THREE.LineSegments(new THREE.BufferGeometry(),new THREE.LineBasicMaterial({color:0xfff0e0,transparent:true,opacity:.22,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));
jWind.geometry.setAttribute('position',new THREE.BufferAttribute(new Float32Array(J_WN*6),3));jWind.frustumCulled=false;jWind.visible=false;scene.add(jWind);
const jWD=[];for(let i=0;i<J_WN;i++)jWD.push({x:rnd(-16,16),y:rnd(-7,11),z:rnd(-90,10),l:rnd(6,16)});
/* ---- 음속 콘 ---- */
const jCone=new THREE.Mesh(new THREE.ConeGeometry(2.2,3.2,24,1,true),new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,uniforms:{uT:{value:0},uA:{value:0}},
 vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform float uT;uniform float uA;varying vec2 vU;void main(){float r=sin(vU.y*40.-uT*30.)*.5+.5;float e=smoothstep(0.,.5,vU.y)*(1.-smoothstep(.75,1.,vU.y));gl_FragColor=vec4(vec3(.85,.92,1.)*(.25+.35*r)*e*uA,1.);}'}));
jCone.rotation.x=-PI/2;jCone.visible=false;scene.add(jCone);
/* ---- 섹터 적용 ---- */
{const _as=applySector;applySector=function(sc){_as(sc);const on=sc===SECTORS.jet;J29.on=on;jSky.visible=on;jClouds.visible=on;jWind.visible=on;jCone.visible=on;
  if(on){bgG.visible=false;stars.visible=false;scenery.forEach(m=>m.visible=false);J29.cx=J29.cy=J29.tx=J29.ty=0;J29.t=2.5;rimL.color.setHex(0xffb080);rimL.userData.t16=true;}
  else if(!(typeof C30!=='undefined'&&C30.on)){bgG.visible=true;stars.visible=true;}};}
/* ---- 갱신 ---- */
function jetUpdate(d,spd,play){if(!J29.on)return;const fast=42*SECTORS.jet.spd*(typeof boostMul==='number'?boostMul:1)*(boss&&boss.form===2?1.2:1);
 J29.t-=d;if(J29.t<=0){J29.t=rnd(2.2,3.6);const r=Math.random();if(r<.15){J29.tx=0;J29.ty=0;}else{J29.tx=rnd(.5,1)*(Math.random()<.5?-1:1);J29.ty=Math.random()<.5?rnd(.25,.7)*(Math.random()<.5?-1:1):0;}}
 const k=Math.min(1,d*1.1);J29.cx+=(J29.tx-J29.cx)*k;J29.cy+=(J29.ty-J29.cy)*k;
 jSky.position.copy(cam.position);jSky.material.uniforms.uT.value+=d;
 /* 구름 */
 for(let i=0;i<jPuffs.length;i++){const p=jPuffs[i];p.z+=fast*d;if(p.z>30)p.z-=J_SEG*J_SP;jOff(p.z,_jo);_jp.set(p.x+_jo.x,p.y+_jo.y,p.z);const s=p.sz*(1+Math.max(0,p.z+40)/160)*clamp((-p.z+4)/26,0,1);_js.set(s*1.6,s,1);_je.set(0,0,p.rot);_jq.setFromEuler(_je);_jm.compose(_jp,_jq,_js);jClouds.setMatrixAt(i,_jm);
  if(p.lt>0){p.lt-=d;const f=Math.max(0,p.lt)/.35;_jc.setRGB(p.tint[0]+f*.6,p.tint[1]+f*.65,p.tint[2]+f*.9);jClouds.setColorAt(i,_jc);jClouds.instanceColor.needsUpdate=true;}}
 jClouds.instanceMatrix.needsUpdate=true;
 /* 번개: 구름 몇 개만 잠깐 밝게 + 먼 천둥 */
 J29.ltT-=d;if(J29.ltT<=0){J29.ltT=rnd(2.5,5.5);const c=Math.floor(Math.random()*jPuffs.length);for(let j=0;j<jPuffs.length;j++){const p=jPuffs[j];if(Math.abs(p.z-jPuffs[c].z)<30&&Math.sign(p.x)===Math.sign(jPuffs[c].x)&&Math.random()<.6)p.lt=.35;}
  if(AU.ctx){const t=AU.ctx.currentTime+rnd(.2,.6);nz(1.6,.05,240,60,'lowpass',{at:t,atk:.05,rev:.6});}}
 /* 기류선 */
 const pos=jWind.geometry.attributes.position.array;for(let i=0;i<J_WN;i++){const w=jWD[i];w.z+=fast*1.4*d;if(w.z>12){w.z-=100;w.x=rnd(-16,16);w.y=rnd(-7,11);}jOff(w.z,_jo);const j=i*6;pos[j]=w.x+_jo.x;pos[j+1]=w.y+_jo.y;pos[j+2]=w.z;pos[j+3]=w.x+_jo.x;pos[j+4]=w.y+_jo.y;pos[j+5]=w.z-w.l;}
 jWind.geometry.attributes.position.needsUpdate=true;
 /* 음속 콘 · 와류 */
 jCone.position.set(P.x,P.y,P.grp.position.z-2.2);const ca=state==='play'?.55+.25*Math.sin(clock*13):0;jCone.material.uniforms.uA.value=ca*(typeof boostMul==='number'&&boostMul>1?1.4:1);jCone.material.uniforms.uT.value+=d;jCone.rotation.z+=d*3;
 if(state==='play'&&Math.random()<.9){for(const sx of[-1,1]){_jp.set(sx*2.3,0,.4);P.grp.localToWorld(_jp);sparks.spawn(_jp.x,_jp.y,_jp.z,0,0,16,.9,.95,1,.3,.35,.6);}}
 /* 카메라 뱅크 · 하늘 흐름 */
 if(!TURN){camRoll=-J29.cx*.28+Math.sin(clock*.8)*.025;heading+=J29.cx*d*.3;pitchH+=((-J29.cy*.15)-pitchH)*Math.min(1,d*1.5);SKY.rotation.set(pitchH,heading,0);}
 if(play)FX.uBlur.value=Math.max(FX.uBlur.value,.22+Math.abs(J29.cx)*.2);
 /* 부유 암석 지대 */
 if(play&&run&&!boss&&!mid&&state==='play'){J29.rockT-=d;if(J29.rockT<=0){J29.rockT=rnd(1.8,3.2);const n=Math.random()<.4?3:1;for(let i=0;i<n;i++){const e=addEnemy('rock',clamp(P.x+rnd(-6,6),-9,9),clamp(P.y+rnd(-3,3),-3,6),-220-i*14,{});if(e)e.jet=1;}}}
 for(const o of obstacles){if(!o.g)continue;jOff(o.g.position.z,_jo);o.g.position.x=_jo.x;o.g.position.y=_jo.y;}}
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);jetUpdate(d,spd,play);};}

/* ================= 보스: 폭풍 요격함 보레아스 ================= */
const BOREAS={key:'boreas',name:'폭풍 요격함 보레아스',sub:'대기권 비익 요격함 · 토네이도 기둥 · 측풍 돌풍 · 낙뢰',hp:1350,special:'jet',build(){
 const Mt=bossMat(0x6a7488,0x80d8ff),Mx=bossMat(0x2a2e38,0xffb060),g=new THREE.Group(),parts=[];const i=new THREE.Group();g.add(i);
 const wing=new THREE.Shape();wing.moveTo(0,8);wing.lineTo(15,-3.5);wing.lineTo(13.5,-5.2);wing.lineTo(6,-3.2);wing.lineTo(3,-5);wing.lineTo(0,-3.6);wing.lineTo(-3,-5);wing.lineTo(-6,-3.2);wing.lineTo(-13.5,-5.2);wing.lineTo(-15,-3.5);wing.lineTo(0,8);
 const wg=new THREE.ExtrudeGeometry(wing,{depth:1.1,bevelEnabled:true,bevelThickness:.35,bevelSize:.35,bevelSegments:2});wg.rotateX(-PI/2);wg.translate(0,.55,0);const wm=new THREE.Mesh(wg,Mt.H);i.add(wm);
 i.add(Cz(1.8,1.2,10,Mx.H,0,.8,1.5,12));const can=mesh(GEO.sph,glowM(0x90e8ff,1.4),0,1.6,4.5,0,0,0,[1.2,.7,2.4]);i.add(can);
 for(const s of[-1,1]){i.add(B(12,.1,.35,Mt.G,s*7.4,1.25,-.8,0,s*.62,0));i.add(B(.25,2.6,3,Mt.H,s*11.5,1.6,-3.6,0,0,s*.3));
  for(const e of[4.5,8.5]){const pod=new THREE.Group();pod.position.set(s*e,-.4,-3);pod.add(Cz(.9,1.1,4,Mx.H,0,0,0,12));const fl=glow(0xffb070,3,.8,true);fl.position.z=-2.4;pod.add(fl);const ch=glow(0x80d8ff,1.4,0,true);ch.position.z=2.2;pod.add(ch);pod.userData={ch,fl};i.add(pod);parts.push({kind:'gun',obj:pod,r:1.8,hp:110});}
  const tip=new THREE.Group();tip.position.set(s*14.2,.3,-3.8);tip.add(Cz(.35,.35,3,M.metal,0,0,1,8));const tc=glow(0xffd080,1.2,0,true);tip.add(tc);i.add(tip);parts.push({kind:'turret',obj:tip,r:1.3,hp:80});}
 const core=mesh(GEO.sph,glowM(0xffe0b0,3.2),0,.9,-4.2,0,0,0,1.4);i.add(core);const cg=glow(0xffc080,3,0,true);cg.position.z=-4.6;i.add(cg);parts.push({kind:'core',obj:core,r:2.4,hp:1});
 i.rotation.y=PI;g.userData={i,cg};return{g,parts,front:6};}};
SPECIAL_BOSSES.boreas=BOREAS;POSE.boreas={s:2.0,y:3,yaw:0,front:-40};ENG.boreas='BOREAS STORM INTERCEPTOR';
if(typeof AGILE!=='undefined')AGILE.boreas=1;if(typeof STYLE!=='undefined')STYLE.boreas={tag:'대기권 요격형',sig:[],amb:.8};if(typeof ULT_KIND!=='undefined')ULT_KIND.boreas='cleave';
if(!window.__nobake){const ob=BOREAS.build;BOREAS.build=function(){const r=ob.call(BOREAS);bakeTree(r.g,r.parts.map(p=>p.obj),'B29_boreas');return r;};}
const jDk=()=>1+.05*Math.max(0,stage-3)+(loop||0)*.15;
Object.assign(PAT,{
 tornado(b,d,ph){b.ct+=d;b.tt=(b.tt||0)+d;if(b.n===0){b.n=1;b.ct=0;b.tt=0;const n=ph?3:2;b.cols=[];for(let k=0;k<n;k++)b.cols.push({x:clamp(-8+k*(16/(n-1||1))+rnd(-2,2),-9,9),a:rnd(0,TAU),dir:k%2?1:-1});toast('토네이도 기둥 — 소용돌이 사이로!',true);}
  if(b.tt>.05/jDk()){b.tt=0;const z=b.core.wp.z+3;for(const c of b.cols){c.a+=.42*c.dir;for(let s=0;s<2;s++){const a=c.a+s*PI,r=2.2;fireEB(c.x+Math.cos(a)*r,1.5+Math.sin(b.ct*2.4+s)*4,z,0,0,26*jDk(),s?'e':'v');}}}
  return b.ct>(ph?3.2:2.6);},
 crosswind(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.ct=0;b.side=Math.random()<.5?-1:1;toast(b.side>0?'측풍 돌풍 →  왼쪽으로 버텨라!':'←  측풍 돌풍  오른쪽으로 버텨라!',true);SFX.whoosh&&SFX.whoosh(b.side*6);
   for(let k=0;k<8;k++)teleLine(V3(-b.side*14,rnd(-3,7),-6),V3(b.side*14,rnd(-3,7),-6),.6,0xffe0c0,.03);}
  if(b.ct>.6&&b.ct<2.4){KV.x+=b.side*28*d*(ph?1.3:1);if(Math.random()<d*14){const y=rnd(-3,7);fireEB(-b.side*16,y,0,b.side*(18+stage),0,0,'b');}}
  return b.ct>2.7;},
 lightning(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.ct=0;b.k=0;b.xs=[];const n=ph?6:5;for(let k=0;k<n;k++)b.xs.push(clamp(P.x+(k-(n-1)/2)*3.8+rnd(-.6,.6),-10,10));b.xs.sort(()=>Math.random()-.5);toast('낙뢰 기둥 — 번개 사이를 읽어라',true);}
  if(b.k<b.xs.length&&b.ct>b.k*.32/jDk()){const x=b.xs[b.k++];beamLine(b.core.wp,x,1,PI/2,{tele:.85/jDk(),fire:.35,w:.8,color:0xd0e0ff});}
  return b.k>=b.xs.length&&b.ct>b.xs.length*.32+1.4;},
 contrail(b,d,ph){b.ct+=d;b.tt=(b.tt||0)+d;if(b.n===0){b.n=1;b.ct=0;b.tt=0;b.zx=b.g.position.x;}if(b.tt>.09){b.tt=0;const w=b.core.wp;b.zx=clamp(b.zx+Math.sin(b.ct*6)*3,-10,10);fireEB(b.zx,w.y+rnd(-1,1),w.z+2,0,0,15+stage*.6,'v');if(ph)fireEB(-b.zx,w.y+rnd(-1,1),w.z+2,0,0,15+stage*.6,'v');}
  return b.ct>2.4;},
 sonicBoom(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.ct=0;b.k=0;toast('소닉 붐 — 충격파의 틈으로!',true);}
  if(b.k<3&&b.ct>b.k*.6/jDk()+.3){const w=b.core.wp,n=32,ga=Math.atan2(P.y-w.y,P.x-w.x)+rnd(-.8,.8);for(let i=0;i<n;i++){const a=i/n*TAU;let da=Math.abs(((a-ga)%TAU+TAU)%TAU);da=Math.min(da,TAU-da);if(da<.36)continue;fireEB(w.x,w.y,w.z,Math.cos(a)*11,Math.sin(a)*8,20*jDk(),'f');}ring(w.x,w.y,w.z+2,6,0xffe0c0,.6);shake(.4);SFX.boom&&SFX.boom(3,0,w.z);b.k++;}
  return b.k>=3&&b.ct>2.4;},
});
Object.assign(WNAME,{tornado:'토네이도 기둥',crosswind:'측풍 돌풍',lightning:'낙뢰 기둥',contrail:'비행운 기뢰',sonicBoom:'소닉 붐'});
const PL_B1=['contrail','tornado','crosswind','lightning','tornado','contrail','lightning'],PL_B2=['sonicBoom','tornado','crosswind','lightning','sonicBoom','contrail','tornado','lightning'];
PATLIST.boreas=PL_B1.slice();
{const _ubB=updateBoss;updateBoss=function(d){const b=boss;if(!b||b.def.key!=='boreas')return _ubB(d);if(b.jw){b.g.position.x-=b.jw.x;b.g.position.y-=b.jw.y;}_ubB(d);if(boss!==b||!b.g.parent)return;
  const jw=b.jw||(b.jw={x:0,y:0});const tx=J29.cx*7+Math.sin(b.t*.8)*5,ty=J29.cy*3+Math.sin(b.t*1.1)*1.5;const f=Math.min(1,d*1.8);jw.x+=(tx-jw.x)*f;jw.y+=(ty-jw.y)*f;
  b.g.position.x+=jw.x;b.g.position.y+=jw.y;b.g.rotation.z=-(tx-jw.x)*.07+(b.ev?b.ev.roll:0);updParts(b);
  const u=b.g.userData;u.cg.material.opacity=.6+.4*Math.sin(clock*10);if(b.st==='fight'&&Math.random()<.7){const w=b.core.wp;for(const s of[-1,1])sparks.spawn(w.x+s*rnd(10,15),w.y+.5,w.z-3,0,0,-30,1,.95,.9,.4,.6,.6);}
  if(b.st==='fight'&&!b.tf&&b.form===1&&b.core.hp<b.core.max*.5){bossCine(b,{title:'음속 돌파',sub:'보레아스가 소닉 붐을 일으키며 가속한다',dur:2.8,anim:k=>{},onMid:()=>{b.form=2;shake(1.2);ring(b.core.wp.x,b.core.wp.y,b.core.wp.z,14,0xffe0c0,.9);},done:()=>{PATLIST.boreas=PL_B2.slice();reShield(b);}});}};}
{const _sbJ=spawnBoss;spawnBoss=function(f){const r=_sbJ(f);if(boss&&boss.def.key==='boreas'){PATLIST.boreas=PL_B1.slice();boss.form=1;}return r;};}
window.__armada.J29=J29;
