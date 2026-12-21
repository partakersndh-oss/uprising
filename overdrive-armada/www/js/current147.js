/* v30.0
   ① 모든 보스: 초록 「안전 구역」 표시 제거 — 실제 우주전처럼 탄막·위험 예고만 보고 스스로 피함
      (틈 자체·판정은 그대로, 붉은 위험 예고·광선 예고선은 유지)
   ② 심해 행성 탈라사 「해류」 재설계 — 눈에 보이는 물살 띠
      · 화면 위쪽 또는 아래쪽에 물살 띠가 흐름(가로 방향)
      · 띠 안에서는 기체가 세게 떠밀림(거슬러 버틸 수 있음)
      · 적탄·적기·아이템도 같이 떠밀려 휘어짐 → 탄막이 짙을 때 해류 속으로 숨으면 정면 탄이 비껴 감
      · 흐름 방향으로 타면 「해류 가속」: 사격 속도 +40%, 이동이 빨라짐 */
'use strict';
/* ---------- ① 안전 구역 표시 숨김 ---------- */
{const _tz=teleZone;teleZone=function(x,y,w,h,dur,onDone,color){const t=_tz.apply(this,arguments);try{if(t&&(t.safe||(color!=null&&isSafeCol(color)))){t.m.visible=false;t.safe=false;t.hideSafe=true;}}catch(e){}return t;};}
{const _nl=nmLight;nmLight=function(x,y,w,h,col){const m=_nl.apply(this,arguments);try{if(col===0x60ffd0&&m){m.visible=false;}}catch(e){}return m;};}

/* ---------- ② 해류 ---------- */
const CUR={band:null,tex:null,ride:0,boost:0,said:0};
function curTex(){if(CUR.tex)return CUR.tex;const c=document.createElement('canvas');c.width=512;c.height=128;const g=c.getContext('2d');g.clearRect(0,0,512,128);
 for(let i=0;i<90;i++){const y=Math.random()*128,x=Math.random()*512,L=40+Math.random()*160,a=.15+Math.random()*.55;const gr=g.createLinearGradient(x,0,x+L,0);gr.addColorStop(0,'rgba(160,240,255,0)');gr.addColorStop(.7,`rgba(180,245,255,${a})`);gr.addColorStop(1,'rgba(255,255,255,0)');g.strokeStyle=gr;g.lineWidth=1+Math.random()*2.2;g.beginPath();g.moveTo(x,y);g.lineTo(x+L,y);g.stroke();
  if(x+L>512){g.beginPath();g.moveTo(x-512,y);g.lineTo(x+L-512,y);g.stroke();}}
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;CUR.tex=t;return t;}
function curMake(){const g=new THREE.Group();const T=curTex();
 const mk=(h,op,rep)=>{const tx=T.clone();tx.needsUpdate=true;tx.repeat.set(rep,1);const m=new THREE.Mesh(new THREE.PlaneGeometry(46,h),new THREE.MeshBasicMaterial({map:tx,color:0x9fefff,transparent:true,opacity:op,blending:THREE.AdditiveBlending,depthWrite:false,fog:false,side:THREE.DoubleSide}));g.add(m);return m;};
 const a=mk(1,.0,2),b=mk(1,.0,3.2),edge1=new THREE.Mesh(new THREE.PlaneGeometry(46,.08),new THREE.MeshBasicMaterial({color:0x7fe8ff,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,fog:false})),edge2=edge1.clone();edge2.material=edge1.material.clone();
 b.position.z=-.6;g.add(edge1,edge2);g.userData={a,b,edge1,edge2};scene.add(g);return g;}
dpCurrent=function(){const dir=Math.random()<.5?1:-1,up=Math.random()<.5;const h=4.2,cy=up?BYH-h/2+.6:BYL+h/2-.4;
 if(!CUR.band)CUR.band=curMake();const g=CUR.band,u=g.userData;g.visible=true;g.position.set(0,cy,-.8);[u.a,u.b].forEach(m=>{m.scale.y=h;});u.edge1.position.y=h/2;u.edge2.position.y=-h/2;
 DP.cur={dir,t:0,dur:7.5,cy,h,y0:cy-h/2,y1:cy+h/2};
 const ko=cmKo();banner(ko?(dir>0?'해류 →':'← 해류'):(dir>0?'CURRENT →':'← CURRENT'),ko?'물살 띠 안에서는 기체·적탄이 함께 떠밀린다 · 흐름을 타면 가속':'Inside the stream, you and enemy fire drift together · ride it to accelerate','#7ff6ff');
 try{SFX.whoosh&&SFX.whoosh(0);}catch(e){}
 if(!CUR.said){CUR.said=1;setTimeout(()=>{try{cmSay('cur_tip','aria',['조종사님, 해류 띠 안에서는 적탄도 물살에 휘어 흘러갑니다. 탄막이 짙으면 띠 속으로 피하시고, 흐름 방향으로 타시면 기체가 가속합니다.','Pilot, enemy fire bends with the current inside that stream. Duck into it when the barrage thickens, and ride it to accelerate.'],{pri:5,dur:5,ex:'focus',cd:90});}catch(e){}},700);}};
dpCurUpd=function(d){const c=DP.cur,g=CUR.band;if(CUR.boost>0)CUR.boost-=d;if(!c){if(g&&g.visible){const u=g.userData;u.a.material.opacity*=.9;u.b.material.opacity*=.9;u.edge1.material.opacity*=.9;u.edge2.material.opacity*=.9;if(u.a.material.opacity<.01)g.visible=false;}return;}
 c.t+=d;const k=c.t<.8?c.t/.8:c.t>c.dur-.8?Math.max(0,(c.dur-c.t)/.8):1;const u=g.userData;
 u.a.material.map.offset.x-=c.dir*d*1.6;u.b.material.map.offset.x-=c.dir*d*2.6;u.a.material.opacity=.42*k;u.b.material.opacity=.3*k;const pe=.35+.25*Math.sin(clock*6);u.edge1.material.opacity=pe*k;u.edge2.material.opacity=pe*k;
 const inside=y=>y>c.y0&&y<c.y1;
 /* 기체 */
 if(P.alive&&state==='play'){if(inside(P.y)){const push=10*k;P.x=clamp(P.x+c.dir*push*d,-BX,BX);
   const mv=(P.vx||0)*c.dir;CUR.ride=mv>.5?CUR.ride+d:Math.max(0,CUR.ride-d*2);if(CUR.ride>.35&&CUR.boost<=0){CUR.boost=4;try{pop(P.x,P.y+1.4,0,cmKo()?'해류 가속':'CURRENT BOOST','#7ff6ff',true);ring(P.x,P.y,0,1.6,0x7ff6ff,.4);}catch(e){}}
   if(Math.random()<d*30)sparks.spawn(P.x-c.dir*1.2,P.y+rnd(-.4,.4),0,c.dir*rnd(6,12),rnd(-.4,.4),rnd(2,4),.6,.95,1,.35,.4,1);}
  else CUR.ride=0;}
 /* 적탄·적기·아이템 */
 for(const b of ebs){if(!b.on)continue;const q=b.s.position;if(q.z>-60&&inside(q.y)){b.v.x+=c.dir*30*k*d;}}
 for(const e of enemies){if(e.alive&&e.pos&&inside(e.pos.y)&&e.pos.z>-90){e.pos.x=clamp(e.pos.x+c.dir*7*k*d,-16,16);}}
 try{for(const it of (typeof pickups!=='undefined'?pickups:[])){const p=it.m?it.m.position:it.g?it.g.position:it.pos;if(p&&inside(p.y))p.x=clamp(p.x+c.dir*8*k*d,-14,14);}}catch(e){}
 /* 물살 입자 */
 for(let i=0;i<5;i++)sparks.spawn(-c.dir*17,rnd(c.y0,c.y1),rnd(-50,3),c.dir*rnd(34,56),rnd(-.6,.6),rnd(3,8),.55,.9,1,.3,.6,1);
 if(c.t>=c.dur)DP.cur=null;};
/* 해류 가속: 사격 +40% · 이동 빠르게 */
{const _pf=playerFire;playerFire=function(d){if(CUR.boost>0&&DP.on)return _pf.call(this,d*1.4);return _pf.apply(this,arguments);};}
{const _ex=extUpdate;extUpdate=function(d,spd,play){const x0=P.x;_ex.apply(this,arguments);try{if(play&&CUR.boost>0&&DP.on&&DP.cur&&P.alive){const dx=P.x-x0;if(dx*DP.cur.dir>0)P.x=clamp(P.x+dx*.35,-BX,BX);}
  if(!DP.on&&CUR.band&&CUR.band.visible)CUR.band.visible=false;}catch(e){}};}
{const _cw=clearWorld;clearWorld=function(){CUR.boost=0;CUR.ride=0;if(CUR.band)CUR.band.visible=false;return _cw.apply(this,arguments);};}
window.__armada&&(window.__armada.cur=CUR);
