/* v20.1 — 격벽 표면 텍스처(패널·경고띠·표기·유도등·경광등) + 베헤모스 방폭 격벽(선체 프레임, 구획 경계마다 1기)
   v20.0 — 통과 관문 다양화 (하이퍼 회랑·초광속 소용돌이 등 차단벽이 나오는 모든 스테이지)
   기존: 가로/세로 레이저 + 좁은 사각 구멍 3종 → 격벽 관문 9종 + 레이저 2종
   · 원형 포털(16각, 천천히 회전) · 육각 포털 · 회전 삼각 포털 · 조리개 문(열렸다 닫혔다 열림) · 나선 조리개(비틀리며 열림)
   · 좌우 슬라이딩 격벽 · 상하 슬라이딩 격벽 · 회전 슬릿(가로 띠가 천천히 회전) · 이동 셔터(틈이 위아래로 움직임)
   공정성: 열리고 닫히는 문은 반드시 도착 0.2초 전부터 완전히 열려 있음 · 판정은 표시된 테두리보다 0.45 안쪽까지 여유
   연출: 격벽 날 + 안쪽 발광 테두리(열림 청록 / 닫히는 중 주황), 통과 시 '통과 +300', 아슬아슬하게 지나면 '아슬아슬! +600' */
'use strict';
const PT={last:null,mOpen:glowM(0x40ffd0,3.2),mWarn:glowM(0xffa030,3.4),themes:{},bhType:null,bhTold:0};
/* 격벽 표면: 패널 이음매·리벳·경고 사선띠·구획 표기를 캔버스로 그려 map + emissiveMap 으로 사용 */
function ptTheme(key){if(PT.themes[key])return PT.themes[key];const bh=key==='bh',W=1024,H=512;
 const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c;};const cA=mk(),cE=mk(),a=cA.getContext('2d'),e=cE.getContext('2d');
 const base=bh?['#3a3d45','#2b2e36','#1c1e24']:['#2a3344','#1e2533','#131824'],acc=bh?'#ffb040':'#40e8ff',haz=bh?'#f2b21c':'#ff3a55';
 const gr=a.createLinearGradient(0,0,0,H);gr.addColorStop(0,base[2]);gr.addColorStop(.55,base[1]);gr.addColorStop(1,base[0]);a.fillStyle=gr;a.fillRect(0,0,W,H);e.fillStyle='#000';e.fillRect(0,0,W,H);
 let sd=bh?7:3;const rr=()=>{sd=(sd*16807)%2147483647;return sd/2147483647;};
 /* 패널 */
 for(let row=0,y=0;y<H-70;row++){const ph=60+Math.floor(rr()*3)*28;for(let x=-(row%2)*64;x<W;){const pw=96+Math.floor(rr()*4)*40;const v=rr();a.fillStyle=`rgba(${v>.5?255:0},${v>.5?255:0},${v>.5?255:0},${.03+rr()*.07})`;a.fillRect(x+2,y+2,pw-4,ph-4);
   a.strokeStyle='rgba(0,0,0,.6)';a.lineWidth=3;a.strokeRect(x+1.5,y+1.5,pw-3,ph-3);a.strokeStyle='rgba(255,255,255,.07)';a.lineWidth=1;a.strokeRect(x+4.5,y+4.5,pw-9,ph-9);
   a.fillStyle='rgba(0,0,0,.55)';for(const[rx,ry]of[[9,9],[pw-9,9],[9,ph-9],[pw-9,ph-9]]){a.beginPath();a.arc(x+rx,y+ry,2.2,0,TAU);a.fill();}
   if(rr()<.2){/* 정비창·환기구 */a.fillStyle='rgba(0,0,0,.5)';const vx=x+16,vy=y+18;for(let k=0;k<4;k++)a.fillRect(vx,vy+k*8,Math.min(60,pw-34),4);}
   if(rr()<.16){/* 상태등 */const lx=x+pw-24,ly=y+ph/2;e.fillStyle=acc;e.fillRect(lx,ly-3,12,6);a.fillStyle=acc;a.fillRect(lx,ly-3,12,6);}
   x+=pw;}y+=ph;}
 /* 구조 리브(세로) + 발광 라인 */
 for(let x=64;x<W;x+=128){a.fillStyle='rgba(0,0,0,.42)';a.fillRect(x-7,0,14,H-70);a.fillStyle='rgba(255,255,255,.08)';a.fillRect(x-7,0,2,H-70);e.fillStyle=acc;e.globalAlpha=.55;e.fillRect(x-1,40,2,H-150);e.globalAlpha=1;}
 /* 개구부 쪽(캔버스 아래) — 두꺼운 보강 프레임, 경고 사선띠, 표기 */
 a.fillStyle=base[2];a.fillRect(0,H-74,W,74);a.fillStyle='rgba(255,255,255,.1)';a.fillRect(0,H-74,W,2);
 const hy=H-52,hh=30;a.save();a.beginPath();a.rect(0,hy,W,hh);a.clip();a.fillStyle='#101114';a.fillRect(0,hy,W,hh);a.fillStyle=haz;for(let x=-40;x<W+40;x+=44){a.beginPath();a.moveTo(x,hy+hh);a.lineTo(x+22,hy+hh);a.lineTo(x+44,hy);a.lineTo(x+22,hy);a.closePath();a.fill();}a.restore();
 e.save();e.globalAlpha=.34;e.drawImage(cA,0,hy,W,hh,0,hy,W,hh);e.restore();
 a.font=e.font='700 22px ui-monospace,Menlo,Consolas,monospace';a.textBaseline=e.textBaseline='middle';
 for(let k=0;k<4;k++){const x=30+k*256,t=bh?`BLAST DOOR ${String.fromCharCode(65+k)}-${10+k*7}`:`GATE LOCK ${k+1}${k+4} //`;a.fillStyle='rgba(255,255,255,.5)';a.fillText(t,x,H-92);e.fillStyle=acc;e.globalAlpha=.75;e.fillText(t,x,H-92);e.globalAlpha=1;
  /* 화살표(개구부 방향) */e.fillStyle=acc;a.fillStyle=acc;for(const c of[e,a]){c.beginPath();c.moveTo(x+214,H-104);c.lineTo(x+234,H-104);c.lineTo(x+224,H-84);c.closePath();c.fill();}}
 e.fillStyle=haz;e.globalAlpha=.9;e.fillRect(0,H-16,W,3);e.globalAlpha=1;a.fillStyle='rgba(255,255,255,.14)';a.fillRect(0,H-12,W,12);
 e.save();e.globalCompositeOperation='lighter';e.globalAlpha=bh?.3:.36;e.drawImage(cA,0,0);e.restore();
 const tA=new THREE.CanvasTexture(cA);tA.encoding=THREE.sRGBEncoding;const tE=new THREE.CanvasTexture(cE);tE.encoding=THREE.sRGBEncoding;tA.anisotropy=tE.anisotropy=4;
 const wall=new THREE.MeshStandardMaterial({map:tA,emissiveMap:tE,emissive:0xffffff,emissiveIntensity:bh?1.25:1.5,metalness:.55,roughness:.6,fog:false});wall.envMapIntensity=.3;
 /* 개구부로 흐르는 유도등(가산 스크롤) */
 const cS=document.createElement('canvas');cS.width=64;cS.height=64;const g2=cS.getContext('2d');g2.fillStyle=acc;g2.beginPath();g2.moveTo(10,44);g2.lineTo(32,58);g2.lineTo(54,44);g2.lineTo(54,34);g2.lineTo(32,48);g2.lineTo(10,34);g2.closePath();g2.fill();
 const tS=new THREE.CanvasTexture(cS);tS.wrapS=tS.wrapT=THREE.RepeatWrapping;tS.repeat.set(14,2);
 const flow=new THREE.MeshBasicMaterial({map:tS,transparent:true,opacity:.5,blending:THREE.AdditiveBlending,depthWrite:false,fog:false,toneMapped:false});
 return PT.themes[key]={wall,flow,tS,frame:hullMat(bh?0x30333c:0x232a38,TX_CAP,{m:.8,r:.45}),lamp:bh?0xffa030:0xff3050,SW:bh?52:34,pgeo:new THREE.PlaneGeometry(bh?52:34,3.2),wgeo:new THREE.PlaneGeometry(bh?52:34,18),back:hullMat(bh?0x1a1c22:0x141a26,TX_CAP,{m:.7,r:.6})};}
const PT_KINDS={
 ring:{n:16,r:3.5,spin:.25,w:14},hex:{n:6,r:3.3,spin:0,w:10},tri:{n:3,r:2.5,spin:.55,w:8},
 iris:{n:8,r:3.7,rmin:.9,open:1,w:12},spiral:{n:10,r:3.7,rmin:.7,open:1,twist:2.6,shift:2.4,w:12},
 doorsH:{n:2,ang:[PI/2,-PI/2],r:3.5,rmin:.8,open:1,w:10},doorsV:{n:2,ang:[0,PI],r:2.9,rmin:.7,open:1,w:8},
 slit:{n:2,ang:[0,PI],r:2.5,spin:.38,w:8,center:1},shutter:{n:2,ang:[0,PI],r:2.5,moveY:1.6,w:8},
 h:{laser:1,w:9},v:{laser:1,w:9}};
/* 열림 곡선: 멀리선 닫힘 → 미리 한 번 열림 → 다시 닫힘(긴장) → 도착 전 완전 열림 */
function ptOpen(z){const s=(a,b)=>{const t=clamp((z-a)/(b-a),0,1);return t*t*(3-2*t);};if(z<-170)return .25+.75*s(-230,-170);if(z<-112)return 1-.72*s(-150,-112);return .28+.72*s(-112,-62);}
const PT_BH=['doorsH','doorsV','iris','spiral','shutter','hex','ring'];
spawnObstacle=function(){let keys=(typeof BH!=='undefined'&&BH.on)?PT_BH:Object.keys(PT_KINDS);if(run&&run.event&&run.event.kind==='rush')keys=keys.filter(k=>k!=='tri'&&k!=='shutter'&&k!=='slit');let kind,tot=0;for(const k of keys)if(k!==PT.last)tot+=PT_KINDS[k].w;let r=Math.random()*tot;for(const k of keys){if(k===PT.last)continue;r-=PT_KINDS[k].w;if(r<=0){kind=k;break;}}kind=kind||'ring';PT.last=kind;
 const K=PT_KINDS[kind],g=new THREE.Group();g.position.z=-300;const ob={g,kind,K,t:rnd(0,6)};
 if(K.laser){if(kind==='h'){const y=pick([-2.5,1,4.5]);ob.y=y;g.add(B(32,1.1,.6,obsMat,0,y,0));g.add(B(32,.3,1.2,obsFrame,0,y+.75,0));g.add(B(32,.3,1.2,obsFrame,0,y-.75,0));}
  else{const x=pick([-6,-2,2,6]);ob.x=x;g.add(B(1.1,24,.6,obsMat,x,1,0));g.add(B(.3,24,1.2,obsFrame,x+.75,1,0));g.add(B(.3,24,1.2,obsFrame,x-.75,1,0));}
  const wl=glow(0xff2050,4,1,true);wl.position.set(ob.x??0,ob.y??6,1);g.add(wl);ob.wl=wl;scene.add(g);obstacles.push(ob);return;}
 ob.gx=K.center?rnd(-2,2):rnd(-5,5);if(typeof BH!=='undefined'&&BH.on)ob.gx=clamp(ob.gx,-3,3);ob.gy=K.center?1.2:rnd(-.3,3.4);if(K.moveY)ob.gy=1.4;const rush=!!(run&&run.event&&run.event.kind==='rush');ob.rm=rush?1.32:1.08;if(rush){/* 연속 구간: 구멍을 키우고 앞 관문과 너무 멀지 않게 */if(PT.lastGx!==undefined&&clock-PT.lastT<3)ob.gx=clamp(ob.gx,PT.lastGx-3.5,PT.lastGx+3.5);ob.gy=clamp(ob.gy,.2,2.8);}PT.lastGx=ob.gx;PT.lastT=clock;ob.spin=rnd(0,TAU);ob.r=K.r*ob.rm;
 const bhS=typeof BH!=='undefined'&&BH.on,TH=ptTheme(bhS?'bh':'std');ob.TH=TH;ob.bc=[];const hub=new THREE.Group();hub.position.set(ob.gx,ob.gy,0);g.add(hub);ob.hub=hub;ob.bl=[];
 if(bhS){/* 전함 선체에 박힌 격벽 프레임 */for(const sx of[-1,1]){g.add(B(2.6,36,2.4,TH.frame,sx*25,5,-.2));g.add(B(.3,31,.3,BH_AMB,sx*23.6,5,1.1));const wl=glow(0xffa030,3,.9,true);wl.position.set(sx*23.6,21.5,1.2);g.add(wl);ob.bc.push(wl);}g.add(B(52.6,2.4,2.4,TH.frame,0,23,-.2));g.add(B(47,.3,.3,BH_AMB,0,21.7,1.1));}
 for(let i=0;i<K.n;i++){const a=K.ang?K.ang[i]:i/K.n*TAU;const piv=new THREE.Group();piv.rotation.z=a;piv.position.z=i*.06;hub.add(piv);
  const SW=TH.SW,slab=B(SW,18,.7,TH.back,0,9,0),face=new THREE.Mesh(TH.wgeo,TH.wall),rim=B(SW,.22,.9,PT.mOpen,0,0,0),lip=B(SW,.5,1.1,TH.frame,0,.55,0);face.position.set(0,9,.37);
  const fl=new THREE.Mesh(TH.pgeo,TH.flow);fl.position.set(0,3.1,.4);const sl=new THREE.Group();sl.add(slab,face,rim,lip,fl);
  if(K.n<=8){for(const bx of(K.n<=3?[-4.5,4.5]:[0])){const bc=glow(TH.lamp,1.5,1,true);bc.position.set(bx,1.55,.5);sl.add(bc);ob.bc.push(bc);}}
  piv.add(sl);ob.bl.push({a,piv,sl,rim,lip});}
 ob.eK=K.n>2?2*Math.tan(PI/K.n):0;
 /* 열림 표시등 */
 const lamp=glow(0x40ffd0,5,.9,true);lamp.position.set(0,0,.4);hub.add(lamp);ob.lamp=lamp;
 ptPose(ob,-300,0);scene.add(g);obstacles.push(ob);};
function ptPose(o,z,d){const K=o.K;o.t+=d;let op=1;if(K.open){op=ptOpen(z);o.r=(K.rmin+(K.r-K.rmin)*op)*o.rm;}
 if(K.spin)o.spin+=K.spin*d;if(K.twist)o.spin=(1-op)*K.twist;if(K.moveY){o.hub.position.y=o.gy+Math.sin(o.t*1.5)*K.moveY;}
 o.hub.rotation.z=K.ang&&!K.spin?0:o.spin;const warn=K.open&&op<.8;
 for(const b of o.bl){b.sl.position.y=o.r;b.sl.position.x=K.shift?(1-op)*K.shift:0;b.rim.material=warn?PT.mWarn:PT.mOpen;if(o.eK){const sx=Math.min(1,(o.r*o.eK+.5)/o.TH.SW);b.rim.scale.x=sx;b.lip.scale.x=sx;}}
 const bk=warn?(Math.sin(clock*20)>0?1:.15):(.35+.65*Math.max(0,Math.sin(clock*4+o.t)));for(const c of o.bc)c.material.opacity=bk;o.TH.tS.offset.y=(clock*1.1)%1;
 o.lamp.material.color.setHex(warn?0xffa030:0x40ffd0);o.lamp.material.opacity=warn?(.5+.5*Math.sin(clock*22)):.55+.2*Math.sin(clock*5);o.lamp.scale.setScalar(Math.max(2,o.r*2.2));}
/* 판정: 여유(m)를 뺀 열린 다각형 안에 있으면 통과. 반환 = 가장 가까운 날까지의 거리(음수면 충돌) */
function ptClear(o,x,y,m){const K=o.K;if(K.laser)return o.kind==='h'?Math.abs(y-o.y)-1.2+(.45-m):Math.abs(x-o.x)-1.2+(.45-m);
 const px=x-o.hub.position.x,py=y-o.hub.position.y,rot=o.hub.rotation.z;let best=1e9;for(const b of o.bl){const an=b.a+rot;const dd=-Math.sin(an)*px+Math.cos(an)*py;best=Math.min(best,o.r-m-dd);}return best;}
updateObstacles=function(d,spd){for(let i=obstacles.length-1;i>=0;i--){const o=obstacles[i];if(!o.K){/* 구버전 장애물 */scene.remove(o.g);obstacles.splice(i,1);continue;}
  const z0=o.g.position.z;o.g.position.z+=spd*d;const z=o.g.position.z;
  if(o.K.laser)o.wl.material.opacity=z>-90?(Math.sin(clock*25)>0?1:.2):.6;else ptPose(o,z,d);
  if(z0<0&&z>=0&&P.alive&&state==='play'){const c=ptClear(o,P.x,P.y,.45);
   if(c<0){const fast=(sector&&sector.spd||1)>=2.4,s0=P.shield;P.inv=0;hurt(Math.round(28*(fast?1.25:1)));explode(P.x,P.y,0,1.5,[1,.3,.4],0xff2a50);crashFX(P.x,P.y,s0-P.shield||28,0xff3050);}
   else if(!o.K.laser&&c<.9){addScore(600);pop(P.x,P.y+1.2,0,'아슬아슬! +600','#ffd760',true);SFX.good&&SFX.good();ring(P.x,P.y,0,1.4,0xffd760,.4);}
   else{addScore(300);pop(P.x,P.y+1,0,'통과 +300','#60ffd0');}
   for(let j=wing.length-1;j>=0;j--){const m=wing[j].m.position;if(ptClear(o,m.x,m.y,.15)<0)removeWing(j);}}
  if(z>40){scene.remove(o.g);obstacles.splice(i,1);}}};
/* 베헤모스: 구획(추진부→대공→격납고→중앙→함교→주포→함수)이 바뀔 때마다 방폭 격벽 1기 */
if(typeof behemothUpdate==='function'){const _bu=behemothUpdate;behemothUpdate=function(d,spd,play){_bu(d,spd,play);if(!BH.on){PT.bhType=null;PT.bhTold=0;return;}
  if(!(play&&state==='play'&&!boss&&!mid))return;const T=bhType(clamp(Math.floor(BH.pos+5.2*BH.dir),0,BH_N-1));if(PT.bhType===null){PT.bhType=T;return;}
  if(T!==PT.bhType){PT.bhType=T;if(!(run.event&&run.event.kind==='rush')&&!obstacles.some(o=>o.g.position.z<-150)){spawnObstacle();if(!PT.bhTold){PT.bhTold=1;toast('방폭 격벽 — 열린 틈으로 통과!',true);}SFX.alarm&&SFX.alarm();}}};}
window.__armada.portal={PT,PT_KINDS,ptClear};
