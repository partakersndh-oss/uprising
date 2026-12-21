/* v20.3 — 무기 타격감·특징 강화
   [아크 캐스터] 1픽셀 선 → 카메라를 향하는 굵은 번개 리본(백열 코어 + 청색 후광) · 가지 번개 · 연쇄 지점 섬광
     · 기수 전극이 상시 방전 · 표적이 없어도 전방으로 번개를 뿜음 · 발사음 강화 · 연쇄 +1, 연쇄 탐색 거리 14 → 16
   [블래스터 · 다수 상대] 빛나는 예광탄 · 좌우 교대 포구 섬광 · 6번째 사격마다 넓은 부채꼴 산탄 버스트
   [레이저 · 관통 지속] 후광 + 흐르는 에너지 펄스 + 포구 구체 · 관통 지점마다 용융 불꽃 · 같은 적을 계속 지지면 과열(최대 +30%)
   [플라즈마 · 폭발] 꼬리 달린 맥동 구체 · 폭발 반경 구(球) + 이중 충격파로 범위가 보임 · 폭발 반경 +15%
   [레일건 · 단일 강타] 긴 창 모양 탄 + 즉발 궤적선 · 6번째 사격은 과충전탄(피해 ×2.5, 관통 +3, 굵은 백색 궤적)
   [파동포 · 방어] 발사 섬광 · 지운 적 탄 1발당 실드 +0.08
   [인페르노 · 근접] 노즐 불꽃 + 백열 코어 · 가까울수록 피해 증가(최대 +30%)
   [그래비톤] 투사 순간 내파 섬광 */
'use strict';
const WX={ctx:null,s:null,oc:false,pl:[],uid:0,dt:.016,arcT:-9,nozT:-9,nozLeg:false,elT:0};
/* ================= 번개 리본 ================= */
const WX_SEG=10,WX_BOLTS=[];let wxBI=0;
{const VS='varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
 const FS='uniform vec3 uC;uniform float uA;varying vec2 vU;void main(){float e=1.-abs(vU.y*2.-1.);float core=smoothstep(.62,.95,e);float tip=smoothstep(0.,.06,vU.x)*smoothstep(1.,.94,vU.x);gl_FragColor=vec4((uC*pow(e,1.5)*1.7+vec3(core*1.7))*uA*tip,1.);}';
 const n=WX_SEG+1,uv=new Float32Array(n*4),idx=[];for(let i=0;i<n;i++){uv[i*4]=uv[i*4+2]=i/WX_SEG;uv[i*4+1]=0;uv[i*4+3]=1;}
 for(let i=0;i<WX_SEG;i++){const a=i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2);}
 for(let b=0;b<32;b++){const g=new THREE.BufferGeometry(),pos=new Float32Array(n*6);g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('uv',new THREE.BufferAttribute(uv,2));g.setIndex(idx);
  const mat=new THREE.ShaderMaterial({vertexShader:VS,fragmentShader:FS,uniforms:{uC:{value:new THREE.Color(0x8fd0ff)},uA:{value:1}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,fog:false});
  const m=new THREE.Mesh(g,mat);m.frustumCulled=false;m.visible=false;m.renderOrder=6;scene.add(m);WX_BOLTS.push({m,pos,pt:new Float32Array(n*3),off:new Float32Array(n*3),t:0,life:.1,w:.2,jag:1,rj:0,ax:0,ay:0,az:0,bx:0,by:0,bz:0});}}
function wxJit(o){const f=o.off,n=WX_SEG;for(let i=0;i<=n;i++){const e=i&&i<n?Math.sin(PI*i/n)*.75+.25:0,j=o.jag*e;f[i*3]=rnd(-j,j);f[i*3+1]=rnd(-j,j);f[i*3+2]=rnd(-j,j);}}
function wxBuild(o,wk){const n=WX_SEG,pt=o.pt,f=o.off,pos=o.pos,c=cam.position;
 for(let i=0;i<=n;i++){const k=i/n,j=i*3;pt[j]=o.ax+(o.bx-o.ax)*k+f[j];pt[j+1]=o.ay+(o.by-o.ay)*k+f[j+1];pt[j+2]=o.az+(o.bz-o.az)*k+f[j+2];}
 for(let i=0;i<=n;i++){const j=i*3,a=Math.max(0,i-1)*3,b=Math.min(n,i+1)*3;const tx=pt[b]-pt[a],ty=pt[b+1]-pt[a+1],tz=pt[b+2]-pt[a+2],vx=c.x-pt[j],vy=c.y-pt[j+1],vz=c.z-pt[j+2];
  let sx=ty*vz-tz*vy,sy=tz*vx-tx*vz,sz=tx*vy-ty*vx;const sl=Math.hypot(sx,sy,sz)||1,dist=Math.hypot(vx,vy,vz);const w=o.w*wk*(.5+.5*Math.sin(PI*i/n))*(1+dist*.016)/sl;sx*=w;sy*=w;sz*=w;
  const q=i*6;pos[q]=pt[j]-sx;pos[q+1]=pt[j+1]-sy;pos[q+2]=pt[j+2]-sz;pos[q+3]=pt[j]+sx;pos[q+4]=pt[j+1]+sy;pos[q+5]=pt[j+2]+sz;}
 o.m.geometry.attributes.position.needsUpdate=true;}
function wxBolt(ax,ay,az,bx,by,bz,w=.22,jag=.8,col=0x8fd0ff,life=.14){const o=WX_BOLTS[wxBI++%WX_BOLTS.length];o.ax=ax;o.ay=ay;o.az=az;o.bx=bx;o.by=by;o.bz=bz;o.w=w;o.jag=jag;o.t=0;o.life=life;o.rj=.04;
 o.m.material.uniforms.uC.value.setHex(col);o.m.material.uniforms.uA.value=1;wxJit(o);wxBuild(o,1);o.m.visible=true;return o;}
function wxFork(ax,ay,az,bx,by,bz){const k=rnd(.25,.7),sx=lerp(ax,bx,k),sy=lerp(ay,by,k),sz=lerp(az,bz,k),L=clamp(Math.hypot(bx-ax,by-ay,bz-az)*rnd(.14,.3),1.4,6);
 wxBolt(sx,sy,sz,sx+rnd(-1,1)*L,sy+rnd(-1,1)*L*.7,sz+rnd(-.7,.2)*L,.17,.4,0x5fa8ff,.11);}
function wxUpdBolts(d){for(const o of WX_BOLTS){if(!o.m.visible)continue;o.t+=d;const k=o.t/o.life;if(k>=1){o.m.visible=false;continue;}o.rj-=d;if(o.rj<=0){o.rj=.04;wxJit(o);}
  wxBuild(o,1-.45*k);o.m.material.uniforms.uA.value=Math.pow(1-k,.6)*(Math.random()<.3?.6:1);}}
/* ================= 섬광 · 궤적선 · 폭발 반경 구 ================= */
const WX_FL=[];let wxFI=0;for(let i=0;i<44;i++){const s=glow(0xffffff,1,0,true);s.visible=false;s.renderOrder=6;scene.add(s);WX_FL.push({s,t:0,l:.1,z:1});}
function wxFlash(x,y,z,col,size,life=.12){const f=WX_FL[wxFI++%WX_FL.length];f.s.position.set(x,y,z);f.s.material.color.setHex(col);f.s.material.opacity=1;f.s.scale.set(size*.6,size*.6,1);f.s.visible=true;f.t=0;f.l=life;f.z=size;}
const WX_ST=[];let wxSI=0;for(let i=0;i<12;i++){const m=mesh(GEO.box,basicAdd(0xffffff,1));m.visible=false;scene.add(m);WX_ST.push({m,t:0,l:.1,w:.1});}
function wxStreak(x,y,z0,z1,col,w,life=.1){const o=WX_ST[wxSI++%WX_ST.length];o.m.position.set(x,y,(z0+z1)/2);o.m.scale.set(w,w,Math.abs(z1-z0));o.m.material.color.setHex(col);o.m.material.opacity=1;o.m.visible=true;o.t=0;o.l=life;o.w=w;}
const WX_BL=[];let wxLI=0;{const g=new THREE.SphereGeometry(1,24,16);
 for(let i=0;i<8;i++){const mat=new THREE.ShaderMaterial({transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.BackSide,fog:false,uniforms:{c:{value:new THREE.Color(0x60ffc0)},k:{value:1}},
   vertexShader:'varying float f;void main(){vec3 n=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);f=pow(1.-abs(dot(n,normalize(-mv.xyz))),2.2);gl_Position=projectionMatrix*mv;}',
   fragmentShader:'uniform vec3 c;uniform float k;varying float f;void main(){gl_FragColor=vec4((c*(f*1.5+.1)+vec3(f*f*.6))*k,1.);}'});
  const m=new THREE.Mesh(g,mat);m.visible=false;scene.add(m);WX_BL.push({m,t:0,l:.4,R:3});}}
function wxBlast(x,y,z,R,col=0x60ffc0){const o=WX_BL[wxLI++%WX_BL.length];o.m.position.set(x,y,z);o.m.material.uniforms.c.value.setHex(col);o.m.visible=true;o.t=0;o.l=.42;o.R=R;o.m.scale.setScalar(R*.3);
 wxFlash(x,y,z,col,R*2.6,.2);ring(x,y,z,R/5,col,.42);ring(x,y,z,R/8,0xffffff,.28);
 const n=lowQ?8:16,c=new THREE.Color(col);for(let i=0;i<n;i++){const a=i/n*TAU+rnd(0,.3),sp=R*rnd(2.4,3.4);sparks.spawn(x,y,z,Math.cos(a)*sp,Math.sin(a)*sp,rnd(-3,3),c.r*1.8+.2,c.g*1.8+.2,c.b*1.8+.2,rnd(.3,.5),.7,1.6);}
 for(let i=0;i<(lowQ?3:6);i++){const a=rnd(0,TAU),r=R*rnd(.2,.8);fire.spawn(x+Math.cos(a)*r,y+Math.sin(a)*r,z,rnd(-1,1),rnd(.5,2),rnd(-1,1),c.r*1.2,c.g*1.2,c.b*1.2,rnd(.5,.9),rnd(1.2,2),1.5,.3,.7);}}
function wxUpdFx(d){for(const f of WX_FL){if(!f.s.visible)continue;f.t+=d;const k=f.t/f.l;if(k>=1){f.s.visible=false;continue;}const s=f.z*(.6+.55*k);f.s.scale.set(s,s,1);f.s.material.opacity=Math.pow(1-k,1.5);}
 for(const o of WX_ST){if(!o.m.visible)continue;o.t+=d;const k=o.t/o.l;if(k>=1){o.m.visible=false;continue;}const w=o.w*(1-k*.7);o.m.scale.x=w;o.m.scale.y=w;o.m.material.opacity=1-k;}
 for(const o of WX_BL){if(!o.m.visible)continue;o.t+=d;const k=o.t/o.l;if(k>=1){o.m.visible=false;continue;}const e=1-(1-k)*(1-k);o.m.scale.setScalar(o.R*(.3+.7*e));o.m.material.uniforms.k.value=Math.pow(1-k,1.3)*1.3;}}
/* ================= 예광탄 (빛나는 탄환) ================= */
{const tex=canvasTex(128,128,g=>{const h=g.createLinearGradient(0,0,64,0);h.addColorStop(0,'rgba(255,255,255,0)');h.addColorStop(.32,'rgba(255,255,255,.35)');h.addColorStop(.5,'rgba(255,255,255,1)');h.addColorStop(.68,'rgba(255,255,255,.35)');h.addColorStop(1,'rgba(255,255,255,0)');
   for(let y=0;y<128;y++){g.globalAlpha=Math.pow(1-y/128,1.4)*.95+.05;g.fillStyle=h;g.fillRect(0,y,64,1);}g.globalAlpha=1;
   const r=g.createRadialGradient(96,64,0,96,64,32);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.25,'rgba(255,255,255,.8)');r.addColorStop(.6,'rgba(255,255,255,.2)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(64,32,64,64);},false);
 const tg=(w,len,hd)=>{const a=w/2,l=len/2,zf=-l*.55;const p=[-a,0,-l,a,0,-l,a,0,l,-a,0,l, 0,-a,-l,0,a,-l,0,a,l,0,-a,l, -hd,-hd,zf,hd,-hd,zf,hd,hd,zf,-hd,hd,zf];
   const u=[0,1,.5,1,.5,0,0,0, 0,1,.5,1,.5,0,0,0, .5,.25,1,.25,1,.75,.5,.75];const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(p),3));g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(u),2));g.setIndex([0,1,2,0,2,3,4,5,6,4,6,7,8,9,10,8,10,11]);return g;};
 const tm=c=>new THREE.MeshBasicMaterial({map:tex,color:c,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false,side:THREE.DoubleSide});
 PBG.bl=tg(.3,3.8,.2);PBM.bl=tm(0x9ff8ff);PBG.lg=tg(.44,4.6,.3);PBM.lg=tm(0xffe070);PBG.rl=tg(.42,10,.26);PBM.rl=tm(0xdcb8ff);PBG.wg=tg(.24,2.6,.15);PBM.wg=tm(0xffd27a);PBG.st=tg(.34,7,.24);PBM.st=tm(0xfff4c0);}
/* ================= 탄환 발사 훅 ================= */
function wxRailHit(t,hx,hy,hz){const oc=this&&this.oc;flare(hx,hy,hz,oc?16:6,0xe0c0ff,oc?.18:.1);wxFlash(hx,hy,hz,0xffffff,oc?3.4:1.3,.1);
 if(oc){ring(hx,hy,hz,.8,0xe0c0ff,.3);for(let i=0;i<(lowQ?5:10);i++)sparks.spawn(hx,hy,hz,rnd(-3,3),rnd(-3,3),-rnd(30,70),1.6,1.2,2,.3,.6,1.2);shake(.18);}}
{const _fp=firePB;firePB=function(type,x,y,z,vx,vy,dmg,pierce,vz){let oc=false;if(type==='rl'&&WX.oc){WX.oc=false;oc=true;dmg*=2.5;pierce=(pierce||0)+3;}
  const b=_fp(type,x,y,z,vx,vy,dmg,pierce,vz);if(!b)return b;b.oc=oc;b.m.scale.set(1,1,1);
  if(type==='rl'&&WX.ctx==='rail'){b.onHit=wxRailHit;
   if(oc){b.m.scale.set(2.6,2.6,1.4);wxStreak(x,y,z,z-210,0xffffff,.34,.22);wxFlash(x,y,z,0xe8d0ff,4.5,.16);ring(x,y,z,.4,0xd0a0ff,.25);flare(x,y,z,5,0xd0a0ff,.16);shake(.14);fovKick=Math.max(fovKick,1.6);
    if(AU.ctx){vo('sine',170,48,.26,.13,{pan:panX(x)});nz(.12,.1,7000,1400,'highpass',{pan:panX(x)});}}
   else if(vx===0){wxStreak(x,y,z,z-120,0xe0c8ff,.24,.13);wxFlash(x,y,z,0xd0a0ff,2.1,.08);}}
  else if(type==='pl'){b.uid=++WX.uid;b.m.scale.setScalar(1.25);WX.pl.push({b,uid:b.uid,x,y,z});if(WX.ctx==='plasma'){b.R0=(2.6+P.wlv*.2)*1.15;if(vx===0){wxFlash(x,y,z,0x7affc8,2.8,.14);ring(x,y,z,.3,0x7affc8,.2);}}}
  return b;};}
function wxUpdPlasma(d,play){for(let i=WX.pl.length-1;i>=0;i--){const e=WX.pl[i],b=e.b;
  if(b.on&&b.uid===e.uid&&b.type==='pl'){const m=b.m.position;e.x=m.x;e.y=m.y;e.z=m.z;b.m.scale.setScalar(1.25+Math.sin(clock*34+e.uid)*.14);
   if(play&&Math.random()<(lowQ?.4:.8))fire.spawn(m.x+rnd(-.25,.25),m.y+rnd(-.25,.25),m.z+.6,rnd(-.6,.6),rnd(-.6,.6),18,.35,1.5,.95,.3,1.3,1,.2);continue;}
  WX.pl.splice(i,1);if(play&&e.z-120*WX.dt>-238&&Math.abs(e.x)<58)wxBlast(e.x,e.y,e.z,(b.uid===e.uid&&b.R0)||2.6+P.wlv*.2);}}
/* ================= 아크 캐스터 ================= */
SFX.arc=x=>{if(!throttle('arc',70))return;const p=panX(x);nz(.07,.1,6500,2200,'bandpass',{q:4,pan:p});vo('sawtooth',rnd(1500,2300),170,.075,.04,{pan:p});vo('square',96,58,.09,.035,{pan:p,lp:900});};
arcBolt=function(a,b,j=.7){wxBolt(a.x,a.y,a.z,b.x,b.y,b.z,j>1?.45:.3,j,0x6fb8ff,.13);};
{const _bl=boltLine;boltLine=function(x0,y0,z0,x1,y1,z1,jag=1.6){wxBolt(x0,y0,z0,x1,y1,z1,.5,jag,0xa8c8ff,.3);wxFlash(x1,y1,z1,0xc0d8ff,4,.2);return _bl(x0,y0,z0,x1,y1,z1,jag);};}
FIRE.arc=function(s,d,m){s.t-=d;
 if(s.leg){s.dt=(s.dt||1.2)-d;if(s.dt<=0){s.dt=1.2;const ts=targetsList().filter(t=>tpos(t).z<0).sort(()=>Math.random()-.5).slice(0,4);for(const t of ts){const p=tpos(t);boltLine(p.x+rnd(-2,2),p.y+22,p.z-10,p.x,p.y,p.z,2);damageTarget(t,32*m*TB(),p.x,p.y,p.z);ring(p.x,p.y,p.z,.6,0xa0e0ff,.3);}if(ts.length)SFX.thunder(P.x);}}
 if(s.t>0)return;const L=LV(s),x=P.x,y=P.y,nzZ=-1.9*P.model.scale.x;s.t=Math.max(.085,.17-L*.008);const all=targetsList();let best=null,bd=1e9;
 for(const t of all){const p=tpos(t);if(p.z>0)continue;const lat=Math.hypot(p.x-x,p.y-y),bo=!!t.kind;if(!bo&&(p.z<-95||lat>6+Math.abs(p.z)*.12))continue;const dd=lat*3+Math.abs(p.z)*.4;if(dd<bd){bd=dd;best=t;}}
 WX.arcT=clock;wxFlash(x,y-.05,nzZ,0xa8dcff,2.3+Math.random()*1,.09);flashL.position.set(x,y+.6,1);flashL.color.setHex(0x80c8ff);flashL.intensity=Math.max(flashL.intensity,2.6);
 if(!best){const tx=x+rnd(-3.2,3.2),ty=y+rnd(-2,2.2),tz=-rnd(24,38);wxBolt(x,y,nzZ,tx,ty,tz,.36,1.1,0x6fb8ff,.14);wxFork(x,y,nzZ,tx,ty,tz);wxFlash(tx,ty,tz,0x8fd0ff,1.3,.1);SFX.arc(x);return;}
 const n=(s.leg?8:2+Math.floor(L/3))+1,hit=[best],base=(2.6+L*.5)*TB()*LM(s)*m;let cur=best,ax=x,ay=y,az=nzZ;
 for(let i=0;i<=n&&cur;i++){const p=tpos(cur),px=p.x,py=p.y,pz=p.z,fall=Math.pow(s.leg?.9:.8,i)*(cur.kind&&pz<-95?.6:1);
  wxBolt(ax,ay,az,px,py,pz,i?.3:.5,i?.6:1,i?0x6fb8ff:0x8fd4ff,.16);if(!i||Math.random()<.4)wxFork(ax,ay,az,px,py,pz);wxFlash(px,py,pz,0xa8e4ff,(cur.r||1)*1.5+.9,.13);
  damageTarget(cur,base*fall,px,py,pz);for(let k=0;k<(lowQ?2:4);k++)sparks.spawn(px,py,pz,rnd(-8,8),rnd(-8,8),rnd(-6,8),.7,1.2,1.8,.28,.65,2);
  ax=px;ay=py;az=pz;let nx=null,nd=256;for(const t of all){if(!t.alive||hit.includes(t))continue;const q=tpos(t),dd=(q.x-px)**2+(q.y-py)**2+(q.z-pz)**2;if(dd<nd){nd=dd;nx=t;}}if(nx)hit.push(nx);cur=nx;}
 SFX.arc(x);};
/* 기수 전극 */
WX.el=glow(0xa8e4ff,1.4,.9,true);WX.el.visible=false;WX.el.renderOrder=6;scene.add(WX.el);
const wxHasArc=()=>P.ws&&P.ws.some(s=>s&&((s.k==='arc'&&!s.myth)||s.myth==='zeus'||s.a==='arc'||s.b==='arc'));
function wxUpdElectrode(d,play){const on=play&&P.alive&&P.grp.visible&&wxHasArc();WX.el.visible=on;if(!on)return;const sc=P.model.scale.x,x=P.x,y=P.y-.05,z=-1.9*sc,hot=clock-WX.arcT<.12;
 WX.el.position.set(x,y,z);const s=(hot?2.6:1.6)+Math.random()*.8;WX.el.scale.set(s,s,1);WX.el.material.opacity=.65+Math.random()*.35;
 WX.elT-=d;if(WX.elT<=0){WX.elT=rnd(.05,.09);wxBolt(x,y,z,x+rnd(-1.2,1.2),y+rnd(-.8,.9),z-rnd(.1,1.5),.1,.28,0x7fc4ff,.07);}}
/* ================= 레이저: 후광 · 펄스 · 포구 구체 ================= */
for(const g of laserBeams){const halo=mesh(GEO.box,basicAdd(0x50c8ff,.16),0,0,0,0,0,0,[2.6,2.6,1]);g.add(halo);const pulses=[];for(let i=0;i<3;i++){const p=glow(0xffffff,5.5,.9,true);g.add(p);pulses.push(p);}
 const mz=glow(0xa8ecff,8,1,true);mz.position.z=.4955;g.add(mz);g.userData.wx={halo,pulses,mz};}
function wxUpdLaser(){for(let k=0;k<3;k++){const g=laserBeams[k];if(!g.visible)continue;const u=g.userData.wx,c=g.children[0].material.color,sx=Math.max(.05,g.scale.x),big=sx>.7;
  u.halo.material.color.copy(c);u.halo.material.opacity=(.13+.07*Math.sin(clock*48+k))*(big?.5:1);u.halo.scale.x=u.halo.scale.y=big?1.7:2.6;const ps=Math.min(5.5,2.6/sx);
  u.pulses.forEach((p,i)=>{const f=(clock*1.7+i/3+k*.21)%1;p.position.z=.5-f;p.scale.set(ps,ps,1);p.material.opacity=.95*(1-f*.5);p.material.color.copy(c).lerp(_wxW,.6);});
  const s=(clamp(1.6+sx*2.4,1.8,3.2)+Math.sin(clock*70+k)*.5)/sx;u.mz.scale.set(s,s,1);u.mz.material.color.copy(c).lerp(_wxW,.4);}}
const _wxW=new THREE.Color(0xffffff);
/* ================= 인페르노 노즐 ================= */
WX.noz=glow(0xffc070,2.6,1,true);WX.noz.visible=false;scene.add(WX.noz);
/* ================= 무기별 발사 래퍼 ================= */
{const _b=FIRE.blaster;FIRE.blaster=function(s,d,m){const fire=s.t-d<=0;_b.call(this,s,d,m);if(!fire)return;const x=P.x,y=P.y,col=s.leg?0xffe070:0x9ff8ff;s.vn=(s.vn||0)+1;const sd=s.vn%2?-1:1;
  wxFlash(x+sd*.4,y,-2.1,col,1.3,.07);wxFlash(x-sd*.4,y,-2.1,col,.7,.06);
  if(s.vn%6===0){const L=LV(s),dmg=(1+L*.28)*LM(s)*m,T=s.leg?'lg':'bl';for(const vx of[-27,-19,-11,11,19,27])firePB(T,x+vx*.03,y,-1.5,vx,(Math.abs(vx)%3-1)*2.2,dmg);
   wxFlash(x,y,-2.2,col,3,.12);ring(x,y,-2,.28,col,.18);if(AU.ctx&&throttle('blB',120)){nz(.09,.06,5200,1500,'bandpass',{q:1.5,pan:panX(x)});vo('square',1300,260,.09,.035,{pan:panX(x)});}}};}
{const _r=FIRE.rail;FIRE.rail=function(s,d,m){if(s.t-d<=0){s.oc6=(s.oc6||0)+1;WX.oc=s.oc6%6===0;}try{return _r.call(this,s,d,m);}finally{WX.oc=false;}};}
{const _i=FIRE.inferno;FIRE.inferno=function(s,d,m){_i.call(this,s,d,m);WX.nozT=clock;WX.nozLeg=!!s.leg;const x=P.x,y=P.y-.1,R0=s.leg?75:50,c=s.leg?[1.4,2,2.6]:[2.6,2.2,1.3];
  for(let k=0;k<(lowQ?1:2);k++)fire.spawn(x+rnd(-.12,.12),y+rnd(-.1,.1),-1.9,rnd(-2,2),rnd(-2,2),-R0*rnd(1.5,2),c[0],c[1],c[2],rnd(.14,.2),rnd(.5,.8),.4,1.6,.9);};}
{const _fw=fireWave;fireWave=function(x,y,dmg){_fw(x,y,dmg);if(throttle('wvF',90)){flare(x,y,-2,5,0xb080ff,.18);wxFlash(x,y,-2,0xc8a0ff,3.2,.16);ring(x,y,-2,.5,0xc890ff,.25);}};}
{const _uw=updateWaves;updateWaves=function(d){let any=false;for(const o of wavePoolM)if(o.on){any=true;break;}if(!any)return _uw(d);let a=0;for(const b of ebs)if(b.on)a++;_uw(d);let c=0;for(const b of ebs)if(b.on)c++;const n=a-c;
  if(n>0&&P.alive){P.shield=Math.min(P.maxShield,P.shield+n*.08);if(throttle('wvS',160)){wxFlash(P.x,P.y,0,0xc8a0ff,2.4+Math.min(3,n*.4),.2);}}};}
{const _sw=spawnWell;spawnWell=function(x,y,o){const col=(o&&o.col)||0xb880ff;wxFlash(x,y,-2,col,4.2,.2);wxFlash(x,y,-2,0xffffff,1.6,.1);ring(x,y,-2,.3,col,.25);return _sw.apply(this,arguments);};}
/* 발사 중인 무기 표시 → 피해 계산에서 무기별 특성 적용 */
for(const k of Object.keys(FIRE)){const f=FIRE[k];FIRE[k]=function(s,d,m){const pc=WX.ctx,ps=WX.s;WX.ctx=k;WX.s=s;try{return f.call(this,s,d,m);}finally{WX.ctx=pc;WX.s=ps;}};}
{const _dt=damageTarget;damageTarget=function(t,dmg,x,y,z,q){const c=WX.ctx;
  if(t&&q&&c==='laser'){const h=t._wxT;if(h!==undefined&&clock-h<.25){if(clock!==h)t._wxH=Math.min(2,(t._wxH||0)+(clock-h));}else t._wxH=0;t._wxT=clock;const hk=t._wxH/2;dmg*=1+.3*hk;
   if(clock-(t._wxF||0)>.07){t._wxF=clock;const r=t.r||1;for(let i=0;i<(lowQ?2:3);i++)sparks.spawn(x+rnd(-.3,.3),y+rnd(-.3,.3),z,rnd(-7,7),rnd(-2,9),rnd(6,20),2,1.1+hk*.5,.5,.3,.6,2);
    sparks.spawn(x,y,z-r,rnd(-2,2),rnd(-2,2),-rnd(20,40),1,1.6,2,.2,.5,1);wxFlash(x,y,z,hk>.5?0xffc080:0x9fe0ff,r*(.9+hk*1.2)+.6,.11);}}
  else if(t&&q&&c==='inferno'&&z>-22)dmg*=1+.3*(1+z/22);
  return _dt.call(this,t,dmg,x,y,z,q);};}
/* ================= 갱신 · 정리 ================= */
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);WX.dt=d;wxUpdBolts(d);wxUpdFx(d);wxUpdPlasma(d,play);wxUpdElectrode(d,play);wxUpdLaser();
  const nz=play&&P.alive&&clock-WX.nozT<.06;WX.noz.visible=nz;if(nz){const s=2.2+Math.random()*1.2;WX.noz.position.set(P.x,P.y-.1,-1.9*P.model.scale.x);WX.noz.scale.set(s,s,1);WX.noz.material.color.setHex(WX.nozLeg?0x80d0ff:0xffc070);}};}
{const _cw=clearWorld;clearWorld=function(){WX.pl.length=0;WX_BOLTS.forEach(o=>o.m.visible=false);WX_FL.forEach(f=>f.s.visible=false);WX_ST.forEach(o=>o.m.visible=false);WX_BL.forEach(o=>o.m.visible=false);WX.el.visible=false;WX.noz.visible=false;return _cw.apply(this,arguments);};}
window.__armada.WX=WX;
