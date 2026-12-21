/* v21.0 — 보스 시그니처 공격 + 개성 강화
   보스마다 그 보스만 쓰는 '시그니처 공격'을 하나씩 부여한다. 발동 시 보스 색 시그니처 카드 + 화면 테두리 발광 + 전용 효과음.
   · 첫 발동: 패턴 3개 뒤 / 2단계 진입 직후 강제 발동 / 이후 1단계 4패턴, 2단계 3패턴마다
   · 공용 탄막(꽃·나선·비·커튼 등)은 보스당 2개까지만 남겨 보스 고유 패턴 비중을 높임
   헬리오스 태양 십자포 · 발키리 칼날 질주 · 네메시스 군단 강하 · 카론 스틱스 회랑 · 스펙터 유령 기뢰밭 · 오메가 처형 조준
   리바이어던 해일 포격 · 아스트레아 초신성 · 우로보로스 영겁의 고리 · 키메라 삼두 합창 · 스킬라 포식의 우리 · 아르고스 전 함대 일제 사격
   헤르메스 웜홀 측면 사격 · 타나토스 지평선 붕괴 · 보레아스 번개 격자 · 모나크 궤도 폭격 · 크리살리스 만화경 · 크로노스 시간 역행
   베헤모스 함체 충각 · 티아맷 부화의 비 · 판옵티콘 전방위 감시망 · 앵글러 암흑의 턱 */
'use strict';
const SG={list:[],tmp:[],rec:[]};
const sgDN=()=>Math.min(1.35,bulletDens()),sgDF=()=>Math.min(1.3,diff());
function sgB(x,y,z,vx,vy,vz,k='e',life=0,o){const b=fireEB(x,y,z,vx,vy,vz,k,o||{});if(b&&life)SG.list.push([b,life]);return b;}
function sgAt(b,t,f){if(b.ct>=t&&!b.sq[t]){b.sq[t]=1;f();}}
function sgTmp(o,life){scene.add(o);SG.tmp.push([o,life]);return o;}
function sgRingMesh(r,col,op=.8,w=.08){return new THREE.Mesh(new THREE.RingGeometry(r-w,r,64),basicAdd(col,op));}
function sgLineMesh(col,op=.7){const m=new THREE.Mesh(lineGeo,basicAdd(col,op));scene.add(m);return m;}
function sgClean(){for(const[o]of SG.tmp)scene.remove(o);SG.tmp.length=0;for(const[b]of SG.list)if(b.on){b.on=false;b.s.visible=false;}SG.list.length=0;if(SG.frozen){SG.frozen=null;}sgDarkOff();}
function sgDarkOff(){const e=document.getElementById('sgDark');if(e)e.style.opacity=0;}
function sgDark(v){let e=document.getElementById('sgDark');if(!e){e=document.createElement('div');e.id='sgDark';e.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:4;background:radial-gradient(circle at 50% 62%,rgba(0,0,0,0) 0,rgba(0,4,10,.6) 22%,rgba(0,2,6,.94) 55%);opacity:0;transition:opacity .5s';document.body.appendChild(e);}e.style.opacity=v;}
/* ---------- 시그니처 카드 ---------- */
(function(){const st=document.createElement('style');st.textContent=`
#sgCard{position:fixed;left:50%;top:27%;transform:translate(-50%,-50%) scale(.9);z-index:30;pointer-events:none;text-align:center;opacity:0;transition:opacity .25s,transform .35s cubic-bezier(.2,1.4,.4,1);font-family:"Chakra Petch",sans-serif}
#sgCard.on{opacity:1;transform:translate(-50%,-50%) scale(1)}
#sgCard .k{font-size:13px;letter-spacing:.42em;font-weight:700;opacity:.9;margin-bottom:4px}
#sgCard .n{font-size:clamp(30px,5.4vw,54px);font-weight:800;letter-spacing:.04em;line-height:1.05;text-shadow:0 0 18px var(--c),0 0 42px var(--c)}
#sgCard .d{margin-top:8px;font-size:clamp(13px,1.8vw,17px);color:#eef4ff;background:rgba(4,8,16,.62);display:inline-block;padding:5px 14px;border-radius:999px;border:1px solid var(--c)}
#sgCard .bar{height:2px;margin:8px auto 0;width:0;background:var(--c);box-shadow:0 0 12px var(--c);transition:width .6s ease-out}
#sgCard.on .bar{width:72%}
#sgEdge{position:fixed;inset:0;pointer-events:none;z-index:5;opacity:0;transition:opacity .4s;box-shadow:inset 0 0 90px 18px var(--c)}`;document.head.appendChild(st);
 const c=document.createElement('div');c.id='sgCard';c.innerHTML='<div class="k"></div><div class="n"></div><div class="bar"></div><div class="d"></div>';document.body.appendChild(c);
 const e=document.createElement('div');e.id='sgEdge';document.body.appendChild(e);})();
function sgCard(def){const c=document.getElementById('sgCard'),e=document.getElementById('sgEdge');c.style.setProperty('--c',def.css);e.style.setProperty('--c',def.css);
 c.querySelector('.k').textContent=tr('SIGNATURE ATTACK');c.querySelector('.k').style.color=def.css;c.querySelector('.n').textContent=tr(def.name);c.querySelector('.n').style.color='#fff';c.querySelector('.d').textContent=tr(def.tell);
 c.classList.remove('on');void c.offsetWidth;c.classList.add('on');e.style.opacity=1;clearTimeout(sgCard.t);sgCard.t=setTimeout(()=>{c.classList.remove('on');e.style.opacity=0;},2300);
 SFX.braam&&SFX.braam();SFX.riser&&SFX.riser();shake(.5);if(boss&&boss.core){const w=boss.core.wp;ring(w.x,w.y,w.z,9,def.col,.8,true);for(let i=0;i<30;i++){const c3=new THREE.Color(def.col);sparks.spawn(w.x,w.y,w.z,rnd(-16,16),rnd(-12,12),rnd(-4,10),c3.r,c3.g,c3.b,.6,1.4,1.4);}}}
/* ---------- 시그니처 정의 ---------- */
const SIG={
 helios:{name:'태양 십자포',tell:'가로 · 세로 · X자 — 거대 광선이 기체를 겨눈다',col:0xffb040,css:'#ffb848',
  run(b,d,ph){const w=b.core.wp,W=ph?1.9:1.55;
   if(b.n===0){b.n=1;b.orb=sgTmp(glow(0xffc060,2,1,true),6);b.orb.position.copy(w);}
   if(b.orb){b.orb.position.copy(w);b.orb.scale.setScalar(4+Math.min(b.ct,1)*10+Math.sin(clock*30));}
   sgAt(b,.7,()=>{beamLine(w,0,clamp(P.y,BYL+.5,BYH-.5),0,{tele:1.1/sgDF(),fire:.8,w:W,color:0xffb040,dmg:26,len:30});});
   sgAt(b,2.1,()=>{beamLine(w,clamp(P.x,-9,9),1,PI/2,{tele:1/sgDF(),fire:.8,w:W,color:0xffb040,dmg:26,len:16});});
   sgAt(b,3.5,()=>{const x=clamp(P.x,-8,8),y=clamp(P.y,-2.5,5);beamLine(w,x,y,PI/4,{tele:1/sgDF(),fire:.8,w:W*.8,color:0xffd060,dmg:26,len:22});beamLine(w,x,y,-PI/4,{tele:1/sgDF(),fire:.8,w:W*.8,color:0xffd060,dmg:26,len:22});});
   for(const t of[1.9,3.2,4.6])sgAt(b,t,()=>{const n=Math.round((ph?18:12)*sgDN());for(let i=0;i<n;i++){const a=i/n*TAU;fireEB(w.x,w.y,w.z,Math.cos(a)*6,Math.sin(a)*4.4,17,'f');}});
   return b.ct>5.6;}},
 valkyrie:{name:'칼날 질주',tell:'번개 같은 돌격선 — 선이 그어지면 즉시 비켜라',col:0x7fe0ff,css:'#8fe8ff',
  run(b,d,ph){const N=ph?9:6,gap=.5/sgDF();if(b.n===0){b.n=1;b.k=0;}
   if(b.k<N&&b.ct>.5+b.k*gap){const k=b.k++,last=k>=N-2;const x=clamp(P.x+rnd(-1.2,1.2),-9,9),y=clamp(P.y+rnd(-1,1),BYL+.5,BYH-.5),a=last?(k%2?.75:-.75):rnd(-1.2,1.2);
    const bl=beamLine(b.core.wp,x,y,a,{tele:.55/sgDF(),fire:.22,w:.35,color:0x9fe8ff,dmg:22,len:30});SFX.whoosh&&SFX.whoosh();
    setTimeout(()=>{if(boss!==b)return;for(let q=-3;q<=3;q++){const s=q*3.2;sgB(x+Math.cos(a)*s,y+Math.sin(a)*s,0,-Math.sin(a)*rnd(.6,1.6),Math.cos(a)*rnd(.6,1.6),0,'v',2.6);}},(.55/sgDF()+.2)*1000);}
   return b.ct>.5+N*gap+1.4;}},
 nemesis:{name:'군단 강하',tell:'함대와 강하 포드가 쏟아진다 — 붉은 원을 피하라',col:0xff7a40,css:'#ff8a50',
  run(b,d,ph){if(b.n===0){b.n=1;for(const s of[-1,1])for(let q=0;q<5;q++)addEnemy(ph&&q%2?'interceptor':'dart',s*(3+q*1.4),2.6-Math.abs(q-2)*.8,-210-q*5,{hold:rnd(-60,-48)});}
   const rows=ph?3:2;for(let r=0;r<rows;r++)sgAt(b,.9+r*1.4,()=>{const y=clamp(P.y+rnd(-1.5,1.5),BYL+1,BYH-1),off=rnd(0,2.6);for(let i=0;i<8;i++){const x=-10+off+i*2.9;if(x>10.5)continue;
     teleCircle(x,y+Math.sin(i*1.7)*1.2,1.5,1.1/sgDF(),t=>{impactAt(t.x,t.y,1.5,20);for(let q=0;q<6;q++){const a=q/6*TAU+rnd(0,1);sgB(t.x,t.y,0,Math.cos(a)*4,Math.sin(a)*4,0,'e',2.2);}},null,0xff6a30);}SFX.alarm&&SFX.alarm();});
   return b.ct>1.2+rows*1.4+1.4;}},
 charon:{name:'스틱스 회랑',tell:'탄막 벽 속 움직이는 통로를 따라가라',col:0x9a7aff,css:'#a88aff',
  run(b,d,ph){const T=ph?6.4:5;if(b.n===0){b.n=1;b.tt=0;b.hx=clamp(P.x,-6,6);b.hy=1;b.ph0=rnd(0,6);}
   const t=b.ct;b.hx=Math.sin(t*.8+b.ph0)*6.2;b.hy=1.1+Math.cos(t*1.15+b.ph0)*2.3;b.tt+=d;
   if(t>.6&&t<T&&b.tt>.42/Math.min(1.15,sgDN())){b.tt=0;const tx=b.hx+Math.sin(.8)*.0,R=ph?2.5:2.8;/* 2초 뒤 도착할 위치의 구멍 */const fx=Math.sin((t+2)*.8+b.ph0)*6.2,fy=1.1+Math.cos((t+2)*1.15+b.ph0)*2.3;
    for(let x=-11;x<=11;x+=2.2)for(let y=-3.8;y<=6.2;y+=2.05){if((x-fx)**2+(y-fy)**2<R*R)continue;sgB(x+rnd(-.2,.2),y,-34,0,0,17,(x+y)%2?'v':'e',3);}
    const g=sgTmp(sgRingMesh(R,0xc0a0ff,.5,.06),2);g.position.set(fx,fy,-34);g.userData.v=17;}
   for(const[o]of SG.tmp)if(o.userData.v)o.position.z+=o.userData.v*d;
   return t>T+2.4;}},
 specter:{name:'유령 기뢰밭',tell:'기뢰 위치를 기억하라 — 곧 보이지 않게 된다',col:0xc0a0ff,css:'#c8b0ff',
  run(b,d,ph){const N=ph?14:10;if(b.n===0){b.n=1;b.k=0;b.mines=[];let g=0;while(b.mines.length<N&&g++<200){const x=rnd(-10,10),y=rnd(BYL+.6,BYH-.4);if(Math.hypot(x-P.x,y-P.y)<2.2||b.mines.some(m=>Math.hypot(m.x-x,m.y-y)<2.6))continue;b.mines.push({x,y});}
    for(const m of b.mines)teleCircle(m.x,m.y,1.6,1.5,null,null,0xc0a0ff);b.mines.sort(()=>Math.random()-.5);SFX.lockon&&SFX.lockon(1.5);}
   const t0=2.4,gp=(ph?.26:.34)/sgDF();if(b.ct>t0&&b.k<b.mines.length&&b.ct>t0+b.k*gp){const m=b.mines[b.k++];teleCircle(m.x,m.y,1.6,.5/sgDF(),t=>{impactAt(t.x,t.y,1.6,22);ring(t.x,t.y,0,2.6,0xc0a0ff,.4,true);},null,0xe0c0ff);}
   return b.ct>t0+N*gp+1;}},
 omega:{name:'처형 조준',tell:'레이저 조준선이 따라온다 — 고정되는 순간 벗어나라',col:0xff3050,css:'#ff5068',
  run(b,d,ph){const w=b.core.wp,N=ph?4:3,cyc=1.6/sgDF();if(b.n===0){b.n=1;b.k=-1;b.ln=sgLineMesh(0xff3050,.8);SG.tmp.push([b.ln,99]);}
   const k=Math.floor(b.ct/cyc),u=b.ct-k*cyc;if(k<N){const lock=u>cyc*.7;if(!lock){b.lx=P.x;b.ly=P.y;}_v.set(b.lx,b.ly,0);placeLine(b.ln,w,_v,lock?.09:.035);b.ln.material.opacity=lock?(Math.sin(clock*50)>0?1:.3):.6;b.ln.visible=true;
    if(k!==b.k&&u>cyc*.7){b.k=k;SFX.lockon&&SFX.lockon(.3);}
    if(u>cyc*.95&&!b.sq['f'+k]){b.sq['f'+k]=1;impactAt(b.lx,b.ly,1.25,26);ring(b.lx,b.ly,0,3,0xff3050,.35,true);for(let q=0;q<5;q++)sgB(b.lx,b.ly,0,rnd(-3,3),rnd(-3,3),0,'v',1.4);}}
   else{b.ln.visible=false;sgAt(b,N*cyc+.1,()=>{const x=clamp(P.x,-9,9),y=clamp(P.y,BYL+.5,BYH-.5);beamLine(w,0,y,0,{tele:.9/sgDF(),fire:.6,w:.6,color:0xff3050,dmg:24,len:30});beamLine(w,x,1,PI/2,{tele:.9/sgDF(),fire:.6,w:.6,color:0xff3050,dmg:24,len:16});});}
   return b.ct>N*cyc+2;}},
 leviathan:{name:'해일 포격',tell:'위아래로 갈라진 광선 해일 — 반대쪽 절반으로 넘어가라',col:0x40a0ff,css:'#58b0ff',
  run(b,d,ph){const w=b.core.wp;const pass=(dir,t)=>sgAt(b,t,()=>{beamLine(w,-12*dir,3.8,PI/2,{tele:1.1/sgDF(),fire:3.4,w:.8,color:0x40a0ff,dmg:24,len:5.2,vx:7.2*dir,stopX:13*dir});beamLine(w,12*dir,-2.1,PI/2,{tele:1.1/sgDF(),fire:3.4,w:.8,color:0x40c0ff,dmg:24,len:4.6,vx:-7.2*dir,stopX:-13*dir});SFX.alarm&&SFX.alarm();});
   if(b.n===0){b.n=1;b.d0=Math.random()<.5?1:-1;}pass(b.d0,.3);if(ph)pass(-b.d0,3.4);
   for(const t of[1.8,2.6])sgAt(b,t,()=>{for(let i=0;i<10;i++)fireEB(w.x,w.y,w.z,rnd(-6,6),rnd(-3,4),16,'b');});
   return b.ct>(ph?8:5);}},
 astrea:{name:'초신성',tell:'별이 폭발한다 — 고리의 빈틈으로 파고들어라',col:0xffe070,css:'#ffe680',
  run(b,d,ph){const w=b.core.wp;if(b.n===0){b.n=1;b.star=sgTmp(glow(0xfff0b0,2,1,true),7);b.g0=rnd(0,TAU);}
   if(b.star){b.star.position.copy(w);const k=Math.min(1,b.ct/2);b.star.scale.setScalar(3+k*22+Math.sin(clock*40)*k*2);if(b.ct<2&&Math.random()<.6){const a=rnd(0,TAU);sparks.spawn(w.x+Math.cos(a)*14,w.y+Math.sin(a)*10,w.z,-Math.cos(a)*20,-Math.sin(a)*14,0,1,.9,.5,.5,.7,1);}}
   const W=ph?5:3;for(let k=0;k<W;k++)sgAt(b,2+k*.6,()=>{if(k===0){shake(1);SFX.megaBoom&&SFX.megaBoom();if(b.star)b.star.visible=false;}const n=Math.round(40*sgDN()),g=b.g0+k*1.05,gw=.62;
     for(let i=0;i<n;i++){const a=i/n*TAU;const da=Math.atan2(Math.sin(a-g),Math.cos(a-g));if(Math.abs(da)<gw)continue;fireEB(w.x,w.y,w.z,Math.cos(a)*6.4,Math.sin(a)*4.8,18+k,k%2?'v':'f');}});
   return b.ct>2+W*.6+1.6;}},
 ouroboros:{name:'영겁의 고리',tell:'탄환 고리가 조여 온다 — 끊긴 틈으로 탈출',col:0x60e0ff,css:'#70e8ff',
  run(b,d,ph){const R=ph?3:2;for(let r=0;r<R;r++)sgAt(b,.4+r*2.3,()=>{const cx=P.x,cy=P.y,n=Math.round(30*Math.min(1.2,sgDN())),g=rnd(0,TAU),rot=ph&&r%2?(Math.random()<.5?.22:-.22):0;
    ring(cx,cy,0,9,0x60e0ff,.6,true);for(let i=0;i<n;i++){const a=i/n*TAU;const da=Math.atan2(Math.sin(a-g),Math.cos(a-g));if(Math.abs(da)<.55)continue;const R0=9.5,sp=3.3;
     sgB(cx+Math.cos(a)*R0,cy+Math.sin(a)*R0*.85,0,-Math.cos(a)*sp-Math.sin(a)*rot*R0,-Math.sin(a)*sp*.85+Math.cos(a)*rot*R0*.85,0,i%2?'v':'e',(R0-2.3)/sp);}SFX.charge&&SFX.charge(1,0,.05);});
   return b.ct>.4+R*2.3+2.4;}},
 chimera:{name:'삼두 합창',tell:'세 머리가 동시에 — 왼쪽 조준탄 · 가운데 광선 · 오른쪽 폭격',col:0xff60a0,css:'#ff78b0',
  run(b,d,ph){const w=b.core.wp;if(b.n===0){b.n=1;b.tt=0;b.t2=0;beamLine(w,0,1,PI/2,{tele:1/sgDF(),fire:3.2,w:.9,color:0xff60a0,dmg:24,len:16,vx:ph?(Math.random()<.5?1.2:-1.2):0,stopX:ph?5:0});}
   b.tt+=d;b.t2+=d;if(b.ct<4.6){if(b.tt>.32/sgDN()){b.tt=0;const s=V3(w.x-10,w.y,w.z);aimAt(s,P.x<0?P.x:-5,P.y,22,'v',ph?3:2,1.8,{});}
    if(b.t2>.55/sgDF()){b.t2=0;const x=rnd(2.5,10.5),y=rnd(BYL+.6,BYH-.4);teleCircle(x,y,1.5,.8/sgDF(),t=>impactAt(t.x,t.y,1.5,20),null,0xff9040);}}
   return b.ct>5.4;}},
 scylla:{name:'포식의 우리',tell:'산성비가 쏟아진다 — 비가 비는 자리는 하나뿐',col:0x80ff60,css:'#90ff70',
  run(b,d,ph){if(b.n===0){b.n=1;b.cx=clamp(P.x,-7,7);b.cy=clamp(P.y,BYL+2.2,BYH-2.2);b.R=3.2;b.tt=0;b.rg=sgTmp(sgRingMesh(1,0x80ff60,.9,.05),7);b.dk=sgTmp(new THREE.Mesh(new THREE.CircleGeometry(1,48),basicAdd(0x80ff60,.08)),7);toast(tr('산성비 — 비가 비는 자리를 찾아라!'),true);}
   if(ph&&b.ct>1.4){b.R=Math.max(2.3,b.R-d*.18);b.cx+=Math.sin(b.ct*.9)*d*1.6;}
   for(const o of[b.rg,b.dk]){o.position.set(b.cx,b.cy,0);o.scale.setScalar(b.R);}b.rg.material.opacity=.6+.4*Math.sin(clock*10);
   b.tt+=d;if(b.ct>1.3&&b.ct<5.2&&b.tt>.07){b.tt=0;for(let q=0;q<Math.round(4*sgDN());q++){const x=rnd(-11,11),y=rnd(BYL,BYH);if(Math.hypot(x-b.cx,y-b.cy)<b.R+.25)continue;sgB(x,y,-16,0,0,16,'v',1.6);}}
   if(b.ct>5.6){b.rg.visible=b.dk.visible=false;}return b.ct>6;}},
 argos:{name:'전 함대 일제 사격',tell:'한 줄만 비어 있다 — 안전한 항로로 갈아타라',col:0xffa060,css:'#ffb070',
  run(b,d,ph){const L=[-3.2,-1.2,.8,2.8,4.8],N=ph?6:4,gp=1.45/sgDF();if(b.n===0){b.n=1;b.safe=Math.floor(Math.random()*5);}
   for(let s=0;s<N;s++)sgAt(b,.4+s*gp,()=>{if(s>0){let ns;do{ns=clamp(b.safe+pick([-2,-1,1,2]),0,4);}while(ns===b.safe);b.safe=ns;}
     L.forEach((y,i)=>{if(i===b.safe){const m=sgTmp(new THREE.Mesh(new THREE.PlaneGeometry(26,.5),basicAdd(0x60ff90,.18)),1.1/sgDF());m.position.set(0,y,-.1);return;}beamLine(b.core.wp,0,y,0,{tele:.95/sgDF(),fire:.4,w:.62,color:0xffa060,dmg:22,len:30});});});
   return b.ct>.4+N*gp+1;}},
 hermes:{name:'웜홀 측면 사격',tell:'양옆 웜홀에서 탄환이 튀어나온다',col:0x40ffd0,css:'#50ffd8',
  run(b,d,ph){const N=ph?6:4;for(let k=0;k<N;k++)sgAt(b,.3+k*(ph?.75:.95),()=>{const sides=ph&&k%2?[-1,1]:[k%2?1:-1];for(const s of sides){const y=clamp(P.y+rnd(-2,2),BYL+.8,BYH-.8),x=s*11.6;
     const pr=sgTmp(sgRingMesh(1.3,0x40ffd0,.9,.25),1.6);pr.position.set(x,y,0);pr.rotation.y=s*.9;
     for(let q=0;q<5;q++)setTimeout(()=>{if(boss!==b)return;const dx=P.x-x,dy=P.y-y,L=Math.hypot(dx,dy)||1,sp=11*Math.min(1.2,sgDF());sgB(x,y,0,dx/L*sp+rnd(-.6,.6),dy/L*sp+rnd(-.6,.6),0,'v',3.5);},500+q*120);}SFX.whoosh&&SFX.whoosh();});
   return b.ct>.3+N*(ph?.75:.95)+1.8;}},
 thanatos:{name:'지평선 붕괴',tell:'블랙홀이 끌어당긴다 — 나선 탄막을 피하며 버텨라',col:0xb060ff,css:'#c070ff',
  run(b,d,ph){const C={x:0,y:1};if(b.n===0){b.n=1;b.tt=0;b.a=0;const h=sgTmp(new THREE.Mesh(new THREE.CircleGeometry(1.4,40),new THREE.MeshBasicMaterial({color:0x000000})),7);h.position.set(C.x,C.y,-1);const r=sgTmp(sgRingMesh(2.2,0xb060ff,.9,.5),7);r.position.set(C.x,C.y,-.9);b.bh=[h,r];}
   b.bh[1].rotation.z+=d*3;b.bh[1].scale.setScalar(1+.08*Math.sin(clock*8));const on=b.ct>.5&&b.ct<5.3;
   if(on&&P.alive){const dx=C.x-P.x,dy=C.y-P.y,L=Math.hypot(dx,dy)||1;const f=(ph?3.6:2.9)*d;P.x+=dx/L*f;P.y+=dy/L*f*.8;if(L<1.6&&!b.sq['h'+Math.floor(b.ct*2)]){b.sq['h'+Math.floor(b.ct*2)]=1;hurt(12);}}
   b.tt+=d;if(on&&b.tt>.09){b.tt=0;b.a+=.31;const arms=ph?3:2;for(let i=0;i<arms;i++){const a=b.a+i*TAU/arms;sgB(C.x+Math.cos(a)*1.6,C.y+Math.sin(a)*1.6,0,Math.cos(a)*5,Math.sin(a)*5,0,'v',3.2);}}
   sgAt(b,5.4,()=>{for(const o of b.bh)o.visible=false;const n=Math.round(28*sgDN());for(let i=0;i<n;i++){const a=i/n*TAU;sgB(C.x,C.y,0,Math.cos(a)*7,Math.sin(a)*7,0,'f',2.5);}ring(C.x,C.y,0,6,0xb060ff,.6,true);shake(1);SFX.megaBoom&&SFX.megaBoom();});
   return b.ct>6.4;}},
 boreas:{name:'번개 격자',tell:'번개가 떨어질 줄이 깜빡인다 — 번갈아 비는 줄로',col:0xa0e8ff,css:'#b0f0ff',
  run(b,d,ph){const N=ph?5:4,gp=1.25/sgDF();for(let s=0;s<N;s++)sgAt(b,.3+s*gp,()=>{const mode=s%2,vert=!(ph&&s===N-1);
    if(vert){for(let i=0;i<9;i++){if(i%2!==mode)continue;const x=-9.6+i*2.4;beamLine(b.core.wp,x,1,PI/2,{tele:.9/sgDF(),fire:.28,w:.48,color:0xb0f0ff,dmg:22,len:16});}}
    else{for(let i=0;i<5;i++){const y=BYL+.4+i*2.3;if(i%2)continue;beamLine(b.core.wp,0,y,0,{tele:.85/sgDF(),fire:.28,w:.6,color:0xb0f0ff,dmg:22,len:30});}}
    setTimeout(()=>{if(boss===b){SFX.thunder&&SFX.thunder(0);shake(.4);}},850/sgDF());});
   return b.ct>.3+N*gp+.9;}},
 monarch:{name:'궤도 폭격',tell:'거대 조준경이 쫓아온다 — 고정되면 원 밖으로',col:0xff4040,css:'#ff5858',
  run(b,d,ph){const n=ph?2:1;if(b.n===0){b.n=1;b.rt=[];for(let i=0;i<n;i++){const g=new THREE.Group();g.add(sgRingMesh(3.2,0xff4040,.9,.12),sgRingMesh(1.2,0xff4040,.6,.06));for(let q=0;q<4;q++){const l=new THREE.Mesh(new THREE.PlaneGeometry(.08,1.6),basicAdd(0xff4040,.9));l.rotation.z=q*PI/2;l.position.set(Math.cos(q*PI/2+PI/2)*-2.6,Math.sin(q*PI/2+PI/2)*-2.6,0);g.add(l);}
     sgTmp(g,6);g.position.set(P.x+(i?6:-6),P.y,0);b.rt.push(g);}SFX.alarm&&SFX.alarm();}
   const lock=b.ct>2.4/sgDF();b.rt.forEach((g,i)=>{if(!lock){const tx=P.x+(n>1?(i?2.2:-2.2):0);g.position.x+=(tx-g.position.x)*Math.min(1,d*(2.6+i*.4));g.position.y+=(P.y-g.position.y)*Math.min(1,d*2.6);g.rotation.z+=d*1.5;}
    else{g.rotation.z+=d*8;g.children.forEach(c=>c.material.opacity=Math.sin(clock*40)>0?1:.3);}});
   sgAt(b,2.4/sgDF()+.55,()=>{for(const g of b.rt){const x=g.position.x,y=g.position.y;g.visible=false;impactAt(x,y,3.2,34);ring(x,y,0,9,0xff4040,.7,true);shake(1.4);SFX.megaBoom&&SFX.megaBoom();
     for(let q=0;q<8;q++){const a=q/8*TAU;teleCircle(clamp(x+Math.cos(a)*5.2,-10.5,10.5),clamp(y+Math.sin(a)*4,BYL,BYH),1.4,.6+q*.09,t=>impactAt(t.x,t.y,1.4,18),null,0xff6040);}}});
   return b.ct>2.4/sgDF()+2.4;}},
 crysalis:{name:'만화경',tell:'세 갈래 결정 광선이 회전한다 — 빈틈을 따라 돌아라',col:0xd0a0ff,css:'#d8b0ff',
  run(b,d,ph){const w=b.core.wp;if(b.n===0){b.n=1;b.tt=0;const r0=rnd(0,TAU),rot=(Math.random()<.5?1:-1)*(ph?.75:.55);for(let i=0;i<3;i++){const a=r0+i*TAU/3;beamLine(w,Math.cos(a)*4.6,1+Math.sin(a)*3,a+PI/2,{tele:1.2/sgDF(),fire:4.2,w:.55,color:0xd0a0ff,dmg:22,len:8.5,rot,rotTele:true});}}
   b.tt+=d;if(b.ct>1.4&&b.ct<5.4&&b.tt>.34/sgDN()){b.tt=0;const x=rnd(1,10),y=rnd(BYL,BYH);for(const s of[-1,1])fireEB(w.x+s*4,w.y,w.z,(s*x-w.x)/4,(y-w.y)/4,19,'v');}
   return b.ct>6;}},
 kronos:{name:'시간 역행',tell:'지나온 궤적이 되감겨 폭발한다 — 같은 길로 돌아가지 마라',col:0xffd070,css:'#ffd880',
  run(b,d,ph){if(b.n===0){b.n=1;b.rec=[];b.tt=0;b.k=0;}const R=3,sp=ph?.07:.1;b.tt+=d;
   if(b.ct<R){if(b.tt>.1){b.tt=0;b.rec.push([P.x,P.y]);const m=sgTmp(new THREE.Mesh(new THREE.CircleGeometry(.35,16),basicAdd(0xffd070,.5)),R+3);m.position.set(P.x,P.y,0);}}
   else if(b.k<b.rec.length){if(b.tt>sp){b.tt=0;const[x,y]=b.rec[b.k++];teleCircle(x,y,1.2,.55,t=>impactAt(t.x,t.y,1.2,18),null,0xffd070);if(b.k===1){banner(tr('되감기'),'','#ffd880');SFX.charge&&SFX.charge(1.2,0,.06);}}}
   else sgAt(b,R+b.rec.length*sp+.9,()=>{SG.frozen=[];for(const e of ebs)if(e.on){SG.frozen.push([e,e.v.clone()]);e.v.set(0,0,0);}banner(tr('시간 정지'),'','#ffd880');setTimeout(()=>{if(SG.frozen){for(const[e,v]of SG.frozen)if(e.on)e.v.copy(v);SG.frozen=null;}},1100);});
   return b.ct>R+b.rec.length*sp+2.3;}},
 bridge:{name:'함체 충각',tell:'거함이 한쪽을 들이받는다 — 반대편 절반으로',col:0xff8a50,css:'#ff9a60',
  run(b,d,ph){const N=ph?3:2,cyc=2.6/sgDF();const p=b.g.position;if(b.n===0){b.n=1;b.z0=p.z;b.side=P.x<0?-1:1;}
   const k=Math.floor(b.ct/cyc),u=b.ct-k*cyc;if(k<N){if(!b.sq['t'+k]){b.sq['t'+k]=1;if(k>0)b.side=-b.side;const s=b.side,center=ph&&k===2;
     for(let i=0;i<4;i++)for(let j=0;j<3;j++){const x=center?(-4.5+i*3):s*(1.6+i*2.9),y=BYL+1.4+j*3.4;teleCircle(x,y,1.9,1.5/sgDF(),t=>impactAt(t.x,t.y,1.9,26),null,0xff6030);}SFX.alarm&&SFX.alarm();}
    const e=u<1.5/sgDF()?u/(1.5/sgDF()):Math.max(0,1-(u-1.5/sgDF())/.9);p.z=b.z0+24*e*e;p.x=(b.side*4)*e;if(u>1.5/sgDF()&&u<1.6/sgDF())shake(1.2);}
   else{p.z+=(b.z0-p.z)*Math.min(1,d*4);p.x*=.9;}
   if(b.ct>N*cyc+.6){p.z=b.z0;p.x=0;return true;}return false;}},
 tiamat:{name:'부화의 비',tell:'알이 깨지면 유충탄이 쫓아온다 — 알부터 멀어져라',col:0xff50c0,css:'#ff68d0',
  run(b,d,ph){const N=ph?18:12;if(b.n===0){b.n=1;b.eggs=[];for(let i=0;i<N;i++){const x=rnd(-10,10),y=rnd(BYL+.5,BYH-.5);const e=sgTmp(new THREE.Mesh(GEO.sph,new THREE.MeshStandardMaterial({color:0x3a1030,emissive:0xff50c0,emissiveIntensity:.6,roughness:.4})),6);e.scale.set(.55,.75,.55);e.position.set(x,y,-22-i*.8);e.userData={x,y,t:.3+i*.08};b.eggs.push(e);}}
   for(const e of b.eggs){const u=e.userData;if(e.visible){e.position.z+=(0-e.position.z)*Math.min(1,d*3);e.position.x=u.x;e.position.y=u.y;const h=b.ct-u.t;e.material.emissiveIntensity=.6+Math.max(0,h-1.2)*4*(.5+.5*Math.sin(clock*30));e.scale.set(.55,.75+Math.max(0,h-1.2)*.3,.55);
     if(h>2.2){e.visible=false;ring(u.x,u.y,0,1.4,0xff50c0,.35,true);SFX.pop&&SFX.pop();for(let q=0;q<3;q++){const a=rnd(0,TAU);sgB(u.x,u.y,0,Math.cos(a)*2.5,Math.sin(a)*2.5,0,'v',3.6,{home:1.1});}}}}
   return b.ct>.3+N*.08+2.2+2;}},
 panopticon:{name:'전방위 감시망',tell:'탐조등에 오래 잡히면 발각 — 빛을 피해 다녀라',col:0x40e0ff,css:'#50e8ff',
  run(b,d,ph){const n=ph?2:1;if(b.n===0){b.n=1;b.det=0;b.sp=[];for(let i=0;i<n;i++){const g=new THREE.Group();const disc=new THREE.Mesh(new THREE.CircleGeometry(2.4,40),basicAdd(0x40e0ff,.12));g.add(disc,sgRingMesh(2.4,0x40e0ff,.9,.1));const m=sgRingMesh(1,0xff3060,.9,.12);g.add(m);g.userData.m=m;sgTmp(g,7);g.position.set(i?9:-9,5,0);b.sp.push(g);}}
   const on=b.ct<6;let hit=false;b.sp.forEach((g,i)=>{const tx=P.x+(n>1?(i?1.5:-1.5):0),ty=P.y,s=(ph?4.6:3.8)*d;const dx=tx-g.position.x,dy=ty-g.position.y,L=Math.hypot(dx,dy);if(L>.01&&on){g.position.x+=dx/L*Math.min(L,s);g.position.y+=dy/L*Math.min(L,s);}if(Math.hypot(P.x-g.position.x,P.y-g.position.y)<2.4)hit=true;});
   if(on){b.det=Math.max(0,b.det+(hit?d:-d*.6));for(const g of b.sp){g.userData.m.scale.setScalar(.1+Math.min(1,b.det/.9)*2.3);}
    if(b.det>=.9){b.det=0;banner(tr('발각!'),'','#ff5070');SFX.alarm&&SFX.alarm();const x=P.x,y=P.y;beamLine(b.core.wp,x,y,.6,{tele:.55,fire:.4,w:.5,color:0xff3060,dmg:22,len:24});beamLine(b.core.wp,x,y,-.6,{tele:.55,fire:.4,w:.5,color:0xff3060,dmg:22,len:24});aimAt(b.core.wp,x,y,28,'v',3,1.6,{});}}
   else for(const g of b.sp)g.visible=false;return b.ct>6.5;}},
 angler:{name:'암흑의 턱',tell:'어둠 속 빛나는 눈 — 그 자리를 덮친다',col:0x60ffe0,css:'#70ffe8',
  run(b,d,ph){const N=ph?7:5,gp=1.05/sgDF();if(b.n===0){b.n=1;sgDark(1);}
   for(let k=0;k<N;k++)sgAt(b,.6+k*gp,()=>{const x=clamp(P.x+rnd(-.8,.8),-10,10),y=clamp(P.y+rnd(-.6,.6),BYL+.5,BYH-.5);for(const s of[-1,1]){const e=sgTmp(glow(0x80ffe8,1.6,1,true),.95/sgDF());e.position.set(x+s*.9,y+1.1,-.5);}
     teleCircle(x,y,2.3,.9/sgDF(),t=>{impactAt(t.x,t.y,2.3,26);for(const s of[-1,1])for(let q=0;q<5;q++){const c=sgTmp(new THREE.Mesh(GEO.cone,basicAdd(0xe8fff8,.9)),.35);c.scale.set(.25,.8,.25);c.position.set(t.x-2+q,t.y+s*1.2,0);c.rotation.z=s>0?PI:0;}shake(.7);SFX.roar&&SFX.roar();},null,0x40ffd0);});
   if(b.ct>.6+N*gp+.8&&!b.sq.e){b.sq.e=1;sgDark(0);}return b.ct>.6+N*gp+1.4;}},
};
/* PAT 등록 */
for(const[k,s]of Object.entries(SIG)){PAT['sig_'+k]=function(b,d,ph){if(b.n===0)b.sq={};b.ct+=d;const r=s.run(b,d,ph);return r;};WNAME['sig_'+k]=s.name;}
/* 패턴 진행에 시그니처 끼우기 */
{const _rp=runPattern;runPattern=function(bb,d,ph,key){const S=SIG[key];if(!S||bb!==boss)return _rp.apply(this,arguments);
  const s=bb.sig||(bb.sig={cnt:0,next:3,ph:false});if(ph&&!s.ph){s.ph=true;s.force=true;}
  if(!bb.cur&&bb.atk-d<=0&&(s.force||s.cnt>=s.next)&&!(typeof TURN!=='undefined'&&TURN)){s.cnt=0;s.next=ph?3:4;s.force=false;bb.cur='sig_'+key;bb.ct=0;bb.n=0;bb.tt=0;sgCard(S);return;}
  const was=bb.cur;_rp.apply(this,arguments);if(was&&!bb.cur){if(String(was).startsWith('sig_')){sgCleanSoft();}else s.cnt++;}};}
function sgCleanSoft(){for(const[o]of SG.tmp)scene.remove(o);SG.tmp.length=0;sgDarkOff();}
/* 시그니처 중에는 상시 탄막 멈춤 */
if(typeof bossAmbient2==='function'){const _ba=bossAmbient2;bossAmbient2=function(d){if(boss&&String(boss.cur).startsWith('sig_'))return;return _ba.apply(this,arguments);};}
/* 공용 탄막 비중 줄이기: 보스당 공용 패턴 2개까지 */
const SG_GEN=['flower','spiral2','rain','petalStorm','curtainWave','streamAim','broadFan','mineDelay','crossRain'];
function sgPrune(k){const L=PATLIST[k];if(!Array.isArray(L))return;let c=0;const out=L.filter(p=>{if(!SG_GEN.includes(p))return true;return ++c<=2;});if(out.length>=3){L.length=0;L.push(...out);}}
{const _sb=spawnBoss;spawnBoss=function(f){const r=_sb.apply(this,arguments);try{if(boss&&SIG[boss.def.key]){sgPrune(boss.def.key);boss.sig={cnt:1,next:3,ph:false};}}catch(e){}return r;};}
/* 보스 카드 부제에 시그니처 표기 */
for(const def of[...BOSSES,...Object.values(SPECIAL_BOSSES)]){const s=SIG[def.key];if(s&&!def.sub.includes(s.name))def.sub='★ '+s.name+' · '+def.sub;}
/* 수명 관리 · 정리 */
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);
  for(let i=SG.list.length-1;i>=0;i--){const it=SG.list[i];it[1]-=d;if(!it[0].on){SG.list.splice(i,1);continue;}if(it[1]<=0){it[0].on=false;it[0].s.visible=false;SG.list.splice(i,1);}}
  for(let i=SG.tmp.length-1;i>=0;i--){const it=SG.tmp[i];it[1]-=d;if(it[1]<=0){scene.remove(it[0]);SG.tmp.splice(i,1);}}
  if(SG.frozen&&!boss){for(const[e,v]of SG.frozen)if(e.on)e.v.copy(v);SG.frozen=null;}
  if(!boss&&SG.tmp.length){sgCleanSoft();}};}
{const _cw=clearWorld;clearWorld=function(){sgClean();return _cw.apply(this,arguments);};}
{const _ss=startStage;startStage=function(){sgClean();return _ss.apply(this,arguments);};}
window.__armada.sig={SIG,SG};
/* ================= 중간 보스: 특성 + 시그니처 + 외형 강조 ================= */
const MSIG={
 cruiser:{name:'포열 전개',trait:'측면 포열',tell:'양옆 포열이 가로로 쓸어 온다 — 빈 높이로',col:0xff9040,css:'#ffa050',
  run(b,d,ph){const N=ph?4:3;for(let k=0;k<N;k++)sgAt(b,.4+k*1.2,()=>{const s=k%2?1:-1,gy=clamp(P.y+rnd(-1.5,1.5),BYL+1,BYH-1);for(let y=BYL;y<=BYH;y+=.85){if(Math.abs(y-gy)<1.3)continue;for(let q=0;q<2;q++)sgB(s*12+s*q*1.4,y,0,-s*9*Math.min(1.2,sgDF()),0,0,'e',3.6);}
    const m=sgTmp(new THREE.Mesh(new THREE.PlaneGeometry(24,2.4),basicAdd(0x60ff90,.12)),1.2);m.position.set(0,gy,-.1);SFX.charge&&SFX.charge(1,0,.04);});return b.ct>.4+N*1.2+2;}},
 ace:{name:'배럴 롤 강습',trait:'호위 편대',tell:'회전하며 돌진선을 긋는다 — 선 밖으로',col:0x7fd0ff,css:'#8fd8ff',
  run(b,d,ph){const N=ph?5:3;for(let k=0;k<N;k++)sgAt(b,.3+k*.8,()=>{const a=rnd(-.9,.9),x=clamp(P.x,-9,9),y=clamp(P.y,BYL+.5,BYH-.5);beamLine(b.core.wp,x,y,a,{tele:.6/sgDF(),fire:.2,w:.4,color:0x8fd8ff,dmg:20,len:30});
    setTimeout(()=>{if(mid!==b)return;for(let q=0;q<10;q++){const t=q/10*TAU;sgB(x,y,0,Math.cos(t)*4,Math.sin(t)*4,0,'v',2);}},(.6/sgDF()+.2)*1000);});return b.ct>.3+N*.8+1.2;}},
 beamer:{name:'격자 감옥',trait:'광선 특화',tell:'광선 격자 — 폭격이 비는 칸은 하나뿐',col:0xff5aa0,css:'#ff70b0',
  run(b,d,ph){const R=ph?2:1,cyc=1.9/sgDF();for(let r=0;r<R;r++)sgAt(b,.3+r*cyc,()=>{const xs=[-7,-2.3,2.3,7],ys=[-2.2,1,4.2];const sx=Math.floor(Math.random()*3),sy=Math.floor(Math.random()*2);
    xs.forEach((x,i)=>{beamLine(b.core.wp,x,1,PI/2,{tele:1.1/sgDF(),fire:.45,w:.5,color:0xff5aa0,dmg:22,len:16});});ys.forEach((y,i)=>{beamLine(b.core.wp,0,y,0,{tele:1.1/sgDF(),fire:.45,w:.5,color:0xff5aa0,dmg:22,len:30});});
    /* 격자선 사이 칸 중 하나 외에 폭격 */for(let i=0;i<3;i++)for(let j=0;j<2;j++){const cx=(xs[i]+xs[i+1])/2,cy=(ys[j]+ys[j+1])/2;if(i===sx&&j===sy){const m=sgTmp(new THREE.Mesh(new THREE.PlaneGeometry(3.2,2),basicAdd(0x60ff90,.22)),1.6/sgDF());m.position.set(cx,cy,-.1);continue;}teleCircle(cx,cy,1.4,1.1/sgDF(),t=>impactAt(t.x,t.y,1.4,20),null,0xff5aa0);}});
   return b.ct>.3+R*cyc+.9;}},
 gemini:{name:'교차 사격',trait:'쌍포',tell:'좌우 포대가 교차 조준 — 계속 움직여라',col:0xffd060,css:'#ffd870',
  run(b,d,ph){if(b.n===0){b.n=1;b.tt=0;}b.tt+=d;if(b.ct>.4&&b.ct<4.2&&b.tt>(ph?.16:.22)/sgDN()){b.tt=0;const side=Math.floor(b.ct*1.4)%2?1:-1;const x=side*10,y=BYH-.5;const dx=P.x-x,dy=P.y-y,L=Math.hypot(dx,dy)||1,sp=12;sgB(x,y,0,dx/L*sp,dy/L*sp,0,side>0?'v':'e',3);}
   return b.ct>4.8;}},
 arachne:{name:'거미줄 덫',trait:'기뢰 부설',tell:'거미줄이 펼쳐진 뒤 매듭이 터진다',col:0xc070ff,css:'#c880ff',
  run(b,d,ph){const cx=b.wx??(b.wx=clamp(P.x,-6,6)),cy=b.wy??(b.wy=clamp(P.y,BYL+2,BYH-2));const n=ph?8:6;
   sgAt(b,.3,()=>{for(let i=0;i<n;i++){const a=i/n*PI;beamLine(b.core.wp,cx,cy,a,{tele:1.2/sgDF(),fire:.3,w:.22,color:0xc070ff,dmg:18,len:22});}});
   sgAt(b,1.9,()=>{for(const r of[2.6,5.2])for(let i=0;i<n*2;i++){const a=i/(n*2)*TAU;teleCircle(clamp(cx+Math.cos(a)*r,-10.5,10.5),clamp(cy+Math.sin(a)*r*.75,BYL,BYH),1,.7+r*.08,t=>impactAt(t.x,t.y,1,16),null,0xd090ff);}});
   const r=b.ct>3.4;if(r){b.wx=b.wy=undefined;}return r;}},
 hive:{name:'벌떼 출격',trait:'드론 생산',tell:'유도 벌떼 — 크게 원을 그리며 따돌려라',col:0xffcc40,css:'#ffd050',
  run(b,d,ph){const N=ph?4:3,w=b.core.wp;for(let k=0;k<N;k++)sgAt(b,.3+k*.7,()=>{for(let q=0;q<Math.round(8*sgDN());q++){const a=q/8*TAU;sgB(w.x+Math.cos(a)*3,w.y+Math.sin(a)*2,w.z,Math.cos(a)*7,Math.sin(a)*5,12,'v',6,{home:1.5});}SFX.whoosh&&SFX.whoosh();});return b.ct>.3+N*.7+2.4;}},
 bastion:{name:'요새 방벽',trait:'중장갑',tell:'탄막 벽이 밀려온다 — 빈 구멍을 찾아라',col:0x80a0ff,css:'#90b0ff',
  run(b,d,ph){const N=ph?4:3;for(let k=0;k<N;k++)sgAt(b,.3+k*1.05,()=>{const hx=rnd(-8,8),hy=rnd(BYL+1.5,BYH-1.5);for(let x=-11;x<=11;x+=1.25)for(let y=BYL;y<=BYH;y+=1.3){if(Math.abs(x-hx)<1.9&&Math.abs(y-hy)<1.5)continue;sgB(x,y,-30,0,0,15,'b',3);}
    const m=sgTmp(sgRingMesh(1.8,0x60ff90,.7,.08),2.1);m.position.set(hx,hy,-30);m.userData.v=15;});for(const[o]of SG.tmp)if(o.userData.v)o.position.z+=o.userData.v*d;return b.ct>.3+N*1.05+2.3;}},
 prism:{name:'굴절 분광',trait:'굴절',tell:'광선이 꺾여 세 갈래로 갈라진다',col:0xa0f0ff,css:'#b0f4ff',
  run(b,d,ph){const R=ph?3:2;for(let r=0;r<R;r++){sgAt(b,.3+r*1.6,()=>{b.px=clamp(P.x+rnd(-3,3),-8,8);b.py=clamp(P.y,BYL+1,BYH-1);beamLine(b.core.wp,b.px,b.py,rnd(-.4,.4),{tele:.8/sgDF(),fire:.3,w:.5,color:0xa0f0ff,dmg:20,len:9});});
    sgAt(b,.3+r*1.6+.75,()=>{const c=[0xff6080,0x60ff90,0x6080ff];for(let i=0;i<3;i++){const a=PI/2+(i-1)*.7;beamLine(b.core.wp,b.px+Math.cos(a)*5,b.py+Math.sin(a)*3,a,{tele:.6/sgDF(),fire:.3,w:.4,color:c[i],dmg:20,len:12});}});}return b.ct>.3+R*1.6+1.4;}},
 glacier:{name:'빙결 감옥',trait:'냉기',tell:'얼음 기둥이 우리처럼 둘러싼다 — 닫히기 전에 탈출',col:0xa0e0ff,css:'#b0e8ff',
  run(b,d,ph){const R=ph?2:1;for(let r=0;r<R;r++)sgAt(b,.3+r*2.2,()=>{const cx=P.x,cy=P.y,n=ph?9:7,g=Math.floor(Math.random()*n);for(let i=0;i<n;i++){if(i===g)continue;const a=i/n*TAU;teleCircle(clamp(cx+Math.cos(a)*3,-10.5,10.5),clamp(cy+Math.sin(a)*2.6,BYL,BYH),1.25,1.2/sgDF(),t=>{impactAt(t.x,t.y,1.25,18);for(let q=0;q<4;q++){const u=rnd(0,TAU);sgB(t.x,t.y,0,Math.cos(u)*5,Math.sin(u)*5,0,'v',1.6);}},null,0xb0e8ff);}
    teleCircle(cx,cy,1.4,1.9/sgDF(),t=>impactAt(t.x,t.y,1.4,22),null,0x80c0ff);});return b.ct>.3+R*2.2+1.2;}},
 twin:{name:'쌍둥이 소용돌이',trait:'분리 기동',tell:'좌우에서 반대로 도는 나선 — 교차 지점을 피하라',col:0xff7070,css:'#ff8080',
  run(b,d,ph){if(b.n===0){b.n=1;b.tt=0;b.a=0;}b.tt+=d;if(b.ct>.3&&b.ct<4.3&&b.tt>.11){b.tt=0;b.a+=.33;for(const s of[-1,1]){const x=s*7,y=1.2;for(let i=0;i<(ph?3:2);i++){const a=s*b.a+i*TAU/(ph?3:2);sgB(x,y,0,Math.cos(a)*4.2,Math.sin(a)*4.2,0,s>0?'e':'v',3);}}}return b.ct>4.8;}},
 legend:{name:'불사조 분신',trait:'전설',tell:'불꽃 분신들이 사방에서 동시에 돌진한다',col:0xff4030,css:'#ff6048',
  run(b,d,ph){const N=ph?6:4;sgAt(b,.3,()=>{const x=clamp(P.x,-8,8),y=clamp(P.y,BYL+.5,BYH-.5);for(let i=0;i<N;i++){const a=i/N*PI+rnd(-.15,.15);const g=sgTmp(glow(0xff6040,3,1,true),1.4);g.position.set(x+Math.cos(a)*11,y+Math.sin(a)*6,-.5);
     setTimeout(()=>{if(mid!==b)return;beamLine(b.core.wp,x,y,a,{tele:.7/sgDF(),fire:.25,w:.42,color:0xff5030,dmg:24,len:30});},i*140);}SFX.roar&&SFX.roar();});return b.ct>.3+N*.14+1.6;}},
 driller:{name:'지각 붕괴',trait:'굴착',tell:'바닥이 연달아 터져 오른다 — 균열이 지나간 쪽으로',col:0xe0a060,css:'#e8b070',
  run(b,d,ph){const N=ph?12:9;if(b.n===0){b.n=1;b.dir=P.x<0?1:-1;b.k=0;}if(b.k<N&&b.ct>.3+b.k*.18){const i=b.k++;const x=-b.dir*10.5+b.dir*i*(21/N);for(let j=0;j<3;j++)teleCircle(x,BYL+.8+j*2.4+(i%2)*1.1,1.25,.6/sgDF(),t=>{impactAt(t.x,t.y,1.25,18);sgB(t.x,t.y,0,rnd(-1,1),rnd(2,5),0,'b',1.4);},null,0xe0a060);}
   return b.ct>.3+N*.18+1.2;}},
};
for(const[k,s]of Object.entries(MSIG)){PAT['msig_'+k]=function(b,d,ph){if(b.n===0)b.sq={};b.ct+=d;return s.run(b,d,ph);};WNAME['msig_'+k]=s.name;}
{const _rp=runPattern;runPattern=function(bb,d,ph,key){const S=MSIG[key];if(!S||bb!==mid||!mid)return _rp.apply(this,arguments);
  const s=bb.msig||(bb.msig={cnt:1,next:2,ph:false});if(ph&&!s.ph){s.ph=true;s.force=true;}
  if(!bb.cur&&bb.atk-d<=0&&(s.force||s.cnt>=s.next)){s.cnt=0;s.next=ph?2:3;s.force=false;bb.cur='msig_'+key;bb.ct=0;bb.n=0;bb.tt=0;sgCard(Object.assign({},S,{mid:1}));return;}
  const was=bb.cur;_rp.apply(this,arguments);if(was&&!bb.cur){if(String(was).startsWith('msig_'))sgCleanSoft();else s.cnt++;}};}
/* 시그니처 카드: 중간 보스 표기 */
{const _c=sgCard;sgCard=function(def){_c(def);if(def.mid){const c=document.getElementById('sgCard');c.querySelector('.k').textContent=tr('MID-BOSS SIGNATURE');const m=mid&&mid.core;if(m){const w=m.wp;ring(w.x,w.y,w.z,7,def.col,.7,true);}}};}
/* 외형 강조: 테마색 후광 고리 · 궤도 발광체 · 특성 표기 · 패시브 */
function msDecor(b,S){const g=new THREE.Group();const c=S.col;const t1=new THREE.Mesh(new THREE.TorusGeometry(4.2,.06,6,96),basicAdd(c,.75)),t2=new THREE.Mesh(new THREE.TorusGeometry(3.5,.035,6,96),basicAdd(0xffffff,.45));
 const t3=new THREE.Mesh(new THREE.TorusGeometry(4.8,.18,4,48,PI*.45),basicAdd(c,.5));g.add(t1,t2,t3);const orbs=[];for(let i=0;i<6;i++){const o=glow(c,1.1,1,true);g.add(o);orbs.push(o);}
 for(let i=0;i<12;i++){const tk=new THREE.Mesh(new THREE.BoxGeometry(.08,.5,.08),basicAdd(c,.8));const a=i/12*TAU;tk.position.set(Math.cos(a)*4.2,Math.sin(a)*4.2,0);tk.rotation.z=a+PI/2;t1.add(tk);}
 g.position.z=-1.2;g.userData={t1,t2,t3,orbs};b.g.add(g);b.msd=g;}
{const _sm=spawnMid;spawnMid=function(k){const r=_sm.apply(this,arguments);try{const b=mid,S=b&&MSIG[b.key];if(S){msDecor(b,S);b.msig={cnt:1,next:2,ph:false};const sub=document.getElementById('bosssub');if(sub)sub.textContent=tr('중간 보스')+' · '+tr('특성')+': '+tr(S.trait)+' · ★ '+tr(S.name);b.passT=4;}}catch(e){console.warn(e);}return r;};}
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);const b=mid;if(!b||!b.msd)return;const u=b.msd.userData,t=clock;u.t1.rotation.z+=d*.6;u.t2.rotation.z-=d*1.1;u.t3.rotation.z+=d*2.2;u.orbs.forEach((o,i)=>{const a=t*1.3+i*TAU/6;o.position.set(Math.cos(a)*4.2,Math.sin(a)*4.2,0);o.material.opacity=.6+.4*Math.sin(t*6+i);});
  const hurtPh=b.hp<b.max*.5;u.t1.material.opacity=hurtPh?.5+.5*Math.sin(t*12):.75;
  if(!play||b.st!=='fight')return;b.passT-=d;if(b.passT>0)return;const w=b.core.wp;
  if(b.key==='hive'){b.passT=9;for(let q=0;q<2;q++)addEnemy('dart',w.x+rnd(-3,3),w.y+rnd(-2,2),w.z-4,{hold:rnd(-40,-30)});}
  else if(b.key==='arachne'){b.passT=7;const x=rnd(-9,9),y=rnd(BYL+.5,BYH-.5);teleCircle(x,y,1.2,2.4,t=>impactAt(t.x,t.y,1.2,16),null,0xc070ff);}
  else if(b.key==='glacier'){b.passT=3;for(let q=0;q<6;q++){const a=q/6*TAU+t;fireEB(w.x,w.y,w.z,Math.cos(a)*3,Math.sin(a)*2.4,13,'v');}}
  else if(b.key==='bastion'){b.passT=6;b.hp=Math.min(b.max,b.hp+b.max*.015);pop(w.x,w.y+3,w.z,tr('장갑 수복'),'#90b0ff');}
  else b.passT=99;};}
