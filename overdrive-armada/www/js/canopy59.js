/* v19.6 — 조종석 캐노피 균열 (충돌 시 화면 유리 깨짐 연출 전면 교체)
   · 충돌 지점에서 균열이 0.16초 동안 바깥으로 '퍼져 나감' (방사 균열 14~20개 + 이를 잇는 거미줄 고리 균열 + 잔가지)
   · 균열선 = 어두운 그림자선 + 밝은 반사선 + 일부 청색 글린트 (두께는 끝으로 갈수록 가늘어짐) → 유리 두께감
   · 충돌점: 하얗게 으스러진 파쇄 영역 + (PC) 뒤 화면이 뿌옇게 굴절 · 균열 사이 조각마다 다른 각도의 옅은 반사면
   · 유리 조각 28개가 튀어 나와 중력으로 떨어짐 · 연속 충돌 시 균열이 누적됨
   · 2.2~4.5초 유지 후 서서히 사라짐(캐노피 자가 복구) · 유리 깨지는 소리(날카로운 균열 + 잔 유리 소리) */
'use strict';
const CN={c:null,g:null,cache:null,cg:null,jobs:[],chips:[],t0:0,hold:0,live:false,raf:0,frost:null,W:0,H:0,k:1};
(function(){const st=document.createElement('style');st.textContent=`#crash svg{display:none}
#canopy{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:4;opacity:0;transition:opacity .8s ease-out}
#canopy.on{opacity:1;transition:none}
#canopyFrost{position:fixed;width:30vmin;height:30vmin;border-radius:50%;pointer-events:none;z-index:4;opacity:0;transition:opacity .8s ease-out;-webkit-backdrop-filter:blur(3px) brightness(1.25);backdrop-filter:blur(3px) brightness(1.25);-webkit-mask-image:radial-gradient(circle,#000 0,#000 30%,transparent 70%);mask-image:radial-gradient(circle,#000 0,#000 30%,transparent 70%)}
#canopyFrost.on{opacity:1;transition:none}`;document.head.appendChild(st);
 const c=document.createElement('canvas');c.id='canopy';document.body.appendChild(c);CN.c=c;CN.g=c.getContext('2d');CN.cache=document.createElement('canvas');CN.cg=CN.cache.getContext('2d');
 if(!matchMedia('(pointer:coarse)').matches){const f=document.createElement('div');f.id='canopyFrost';document.body.appendChild(f);CN.frost=f;}})();
function cnSize(){const k=Math.min(devicePixelRatio||1,1.5),W=Math.round(innerWidth*k),H=Math.round(innerHeight*k);if(W!==CN.W||H!==CN.H){CN.W=W;CN.H=H;CN.k=k;CN.c.width=CN.cache.width=W;CN.c.height=CN.cache.height=H;}}
/* 균열 생성 */
function cnMake(cx,cy,power){const R=Math.max(CN.W,CN.H)*.8,u=Math.min(CN.W,CN.H)/620,N=14+Math.floor(Math.random()*7),rad=[];
 for(let i=0;i<N;i++){let a=i/N*TAU+rnd(-.16,.16);const L=R*(Math.random()<.3?rnd(.75,1):rnd(.22,.6))*clamp(power,.7,1.3);const pts=[[cx,cy,0]];let x=cx,y=cy,dd=0;
  while(dd<L){const st=(14+dd*.09)*u*rnd(.7,1.3);a+=rnd(-.13,.13);x+=Math.cos(a)*st;y+=Math.sin(a)*st;dd+=st;pts.push([x,y,dd]);}
  rad.push({pts,L:dd,w:rnd(1.1,2.2)*u,a});}
 const at=(r,dist)=>{const p=r.pts;for(let i=1;i<p.length;i++)if(p[i][2]>=dist){const q=p[i-1],t=(dist-q[2])/(p[i][2]-q[2]||1);return[q[0]+(p[i][0]-q[0])*t,q[1]+(p[i][1]-q[1])*t];}return null;};
 const rings=[],cells=[];const rr=[26,58,100,152,220,300].map(v=>v*u*rnd(.85,1.15)),pr=[.97,.9,.72,.5,.3,.16];
 for(let i=0;i<N;i++){const A=rad[i],B=rad[(i+1)%N];let prev=null;for(let k=0;k<rr.length;k++){const d1=rr[k]*rnd(.88,1.12),d2=rr[k]*rnd(.88,1.12);if(A.L<d1||B.L<d2){prev=null;continue;}const p=at(A,d1),q=at(B,d2);if(!p||!q){prev=null;continue;}
   if(Math.random()<pr[k]){const mx=(p[0]+q[0])/2+rnd(-4,4)*u,my=(p[1]+q[1])/2+rnd(-4,4)*u;rings.push({p,m:[mx,my],q,d:rr[k],w:rnd(.6,1.3)*u});
    if(prev&&Math.random()<.55)cells.push({poly:[prev.p,p,q,prev.q],d:rr[k],al:rnd(.015,.075),glint:Math.random()<.22});prev={p,q};}else prev=null;}}
 const twigs=[];for(const r of rad){for(let i=2;i<r.pts.length-1;i++)if(Math.random()<.16){const p=r.pts[i];let a=r.a+(Math.random()<.5?1:-1)*rnd(.5,1.1),x=p[0],y=p[1];const seg=[[x,y]];const n=2+Math.floor(Math.random()*3);for(let k=0;k<n;k++){const st=rnd(10,26)*u;a+=rnd(-.25,.25);x+=Math.cos(a)*st;y+=Math.sin(a)*st;seg.push([x,y]);}twigs.push({seg,d:p[2],w:rnd(.5,.9)*u});}}
 const crush=[];for(let i=0;i<46;i++){const a=rnd(0,TAU),d=rnd(0,24)*u,l=rnd(4,13)*u,b=rnd(0,TAU);const x=cx+Math.cos(a)*d,y=cy+Math.sin(a)*d;crush.push([x,y,x+Math.cos(b)*l,y+Math.sin(b)*l]);}
 return{cx,cy,R,u,rad,rings,cells,twigs,crush,t:0,done:false};}
function cnLine(g,a,b,w,sh){if(sh){g.strokeStyle='rgba(0,8,18,.55)';g.lineWidth=w+1.2*CN.k;g.beginPath();g.moveTo(a[0]+1.4*CN.k,a[1]+1.4*CN.k);g.lineTo(b[0]+1.4*CN.k,b[1]+1.4*CN.k);g.stroke();}
 g.strokeStyle='rgba(236,248,255,.92)';g.lineWidth=w;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();}
function cnDraw(g,J,p){const reach=p*J.R,u=J.u;g.lineCap='round';g.lineJoin='round';
 /* 조각 반사면 */
 for(const c of J.cells){if(c.d>reach)continue;g.beginPath();c.poly.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();if(c.glint){const a=c.poly[0],b=c.poly[2],gr=g.createLinearGradient(a[0],a[1],b[0],b[1]);gr.addColorStop(0,'rgba(200,235,255,.16)');gr.addColorStop(.5,'rgba(255,255,255,.03)');gr.addColorStop(1,'rgba(160,210,255,.1)');g.fillStyle=gr;}else g.fillStyle=`rgba(225,242,255,${c.al})`;g.fill();}
 /* 방사 균열 */
 for(const r of J.rad){const P_=r.pts;for(let i=1;i<P_.length;i++){if(P_[i-1][2]>reach)break;const k=1-P_[i][2]/r.L;cnLine(g,P_[i-1],P_[i],Math.max(.5*CN.k,r.w*CN.k*(.35+.9*k)),true);
   if(i%3===1&&k>.3){g.strokeStyle='rgba(120,220,255,.5)';g.lineWidth=.6*CN.k;g.beginPath();g.moveTo(P_[i-1][0]-1.2*CN.k,P_[i-1][1]-1.2*CN.k);g.lineTo(P_[i][0]-1.2*CN.k,P_[i][1]-1.2*CN.k);g.stroke();}}}
 for(const r of J.rings){if(r.d>reach)continue;cnLine(g,r.p,r.m,r.w*CN.k,true);cnLine(g,r.m,r.q,r.w*CN.k,true);}
 for(const t of J.twigs){if(t.d>reach)continue;for(let i=1;i<t.seg.length;i++)cnLine(g,t.seg[i-1],t.seg[i],t.w*CN.k*(1-i/t.seg.length*.6),false);}
 /* 파쇄 영역 */
 const gr=g.createRadialGradient(J.cx,J.cy,0,J.cx,J.cy,34*u);gr.addColorStop(0,'rgba(255,255,255,.85)');gr.addColorStop(.35,'rgba(235,246,255,.4)');gr.addColorStop(1,'rgba(220,240,255,0)');g.fillStyle=gr;g.beginPath();g.arc(J.cx,J.cy,34*u,0,TAU);g.fill();
 g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=.8*CN.k;g.beginPath();for(const c of J.crush){g.moveTo(c[0],c[1]);g.lineTo(c[2],c[3]);}g.stroke();}
function cnFrame(){CN.raf=0;if(!CN.live)return;const now=performance.now(),g=CN.g;g.clearRect(0,0,CN.W,CN.H);g.drawImage(CN.cache,0,0);let busy=false;
 for(const J of CN.jobs){if(J.done)continue;J.t=(now-J.t0)/160;if(J.t>=1){J.done=true;cnDraw(CN.cg,J,1);g.clearRect(0,0,CN.W,CN.H);g.drawImage(CN.cache,0,0);}else{cnDraw(g,J,J.t*J.t*(3-2*J.t)*.9+.1);busy=true;}}
 CN.jobs=CN.jobs.filter(J=>!J.done);
 /* 유리 조각 */
 const dt=Math.min(.12,(now-(CN.lt||now))/1000);CN.lt=now;for(let i=CN.chips.length-1;i>=0;i--){const c=CN.chips[i];c.l-=dt;if(c.l<=0){CN.chips.splice(i,1);continue;}c.vy+=1500*CN.k*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;c.r+=c.vr*dt;const a=Math.min(1,c.l/.35);
  g.save();g.translate(c.x,c.y);g.rotate(c.r);g.globalAlpha=a*.9;g.fillStyle=c.c;g.beginPath();g.moveTo(-c.s,-c.s*.6);g.lineTo(c.s,-c.s*.2);g.lineTo(-c.s*.2,c.s);g.closePath();g.fill();g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=.7*CN.k;g.stroke();g.restore();busy=true;}
 if(now>CN.t0+CN.hold*1000){CN.c.classList.remove('on');if(CN.frost)CN.frost.classList.remove('on');if(now>CN.t0+CN.hold*1000+900){CN.live=false;CN.cg.clearRect(0,0,CN.W,CN.H);g.clearRect(0,0,CN.W,CN.H);return;}}
 CN.raf=requestAnimationFrame(cnFrame);}
function canopyCrack(sxp,syp,dmg){cnSize();const now=performance.now();if(!CN.live||now>CN.t0+CN.hold*1000){CN.cg.clearRect(0,0,CN.W,CN.H);CN.jobs.length=0;}
 const cx=sxp*CN.W,cy=syp*CN.H,J=cnMake(cx,cy,.75+dmg/50);J.t0=now;CN.jobs.push(J);CN.live=true;CN.t0=now;CN.hold=clamp(1.1+dmg/60,1.1,2.25);CN.lt=now;
 for(let i=0;i<28;i++){const a=rnd(0,TAU),v=rnd(120,620)*CN.k;CN.chips.push({x:cx,y:cy,vx:Math.cos(a)*v,vy:Math.sin(a)*v-200*CN.k,r:rnd(0,TAU),vr:rnd(-12,12),s:rnd(2,6.5)*CN.k,l:rnd(.5,1.1),c:Math.random()<.5?'rgba(200,235,255,.55)':'rgba(255,255,255,.35)'});}
 CN.c.classList.add('on');if(CN.frost){CN.frost.style.left=`calc(${sxp*100}% - 15vmin)`;CN.frost.style.top=`calc(${syp*100}% - 15vmin)`;CN.frost.classList.add('on');}
 if(!CN.raf)CN.raf=requestAnimationFrame(cnFrame);
 /* 유리 소리 */
 if(AU.ctx){const t=AU.ctx.currentTime;nz(.05,.16,7000,3000,'highpass',{at:t,must:true});nz(.22,.07,5200,2600,'bandpass',{q:3,at:t+.02,must:true,rev:.3});
  for(let k=0;k<7;k++){const f=rnd(2600,6200);vo('sine',f,f*.96,rnd(.08,.2),rnd(.012,.03),{at:t+.06+k*rnd(.03,.07),pan:rnd(-.7,.7),rev:.5,must:true});}
  for(let k=0;k<4;k++)nz(.03,.035,rnd(5000,9000),4000,'bandpass',{q:8,at:t+.25+k*rnd(.08,.16),pan:rnd(-.6,.6),must:true});}}
{const _cf=crashFX;crashFX=function(x,y,dmg){_cf.apply(this,arguments);try{const sx=.5+clamp(P.x/BX,-1,1)*.2+rnd(-.05,.05),sy=.56-clamp(P.y/BYH,-1,1)*.12+rnd(-.05,.05);canopyCrack(sx,sy,dmg||20);}catch(e){}};}
{const _cw=clearWorld;clearWorld=function(){CN.hold=0;CN.chips.length=0;return _cw.apply(this,arguments);};}
window.__armada.canopy=canopyCrack;
/* ---------- v19.7: 아이템이 기체에 붙어 따라다니는 문제 ----------
   고속 섹터에서 아이템의 뒤로 밀림(spd×0.35)이 자석 흡인과 평형을 이뤄 획득 거리 밖에서 멈추던 것을 수정:
   자석 범위 안에서는 밀림을 상쇄하고, 흡인이 시작된 뒤 0.6초가 지나면 강제로 기체 위치로 끌어와 획득 */
{const _up=updatePickups;updatePickups=function(d,spd){if(P.alive){const rad=8*P.magnet,r2=rad*rad;for(const k of pickups){const p=k.g.position,dx=P.x-p.x,dy=P.y-p.y,dz=-p.z;if(dx*dx+dy*dy+dz*dz<r2){p.z-=spd*.35*d;k.pull=(k.pull||0)+d;if(k.pull>.6){p.x=P.x;p.y=P.y;p.z=0;}}else if(k.pull&&p.z>0){p.x=P.x;p.y=P.y;p.z=0;}}}return _up.apply(this,arguments);};}
