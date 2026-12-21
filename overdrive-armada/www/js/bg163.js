/* v32.5 — 「잠든 별의 서고」 · 「달빛 수면」 배경 강화
   [서고] 하늘 돔(남보라 성운 + 금빛 먼지 + 희미한 좌표 격자) · 먼 기록 첨탑 실루엣(창 불빛) · 하늘로 솟는 데이터 광주(기둥)
          · 글자가 흐르는 홀로그램 패널 · 천구의를 향해 흘러가는 데이터 입자 흐름 · 바닥 육각 홀로 격자
   [수면] 밤하늘 돔(은하수 띠 + 별) · 고리 가스 행성의 호 · 바다에서 하늘로 이어진 궤도 엘리베이터(깜빡이는 등)
          · 물 위에 선 고대 기둥(빛나는 고리) · 수평선 안개 · 해파리 아래 번지는 물결 고리 · 가끔 떨어지는 유성 */
'use strict';
const B163={ar:null,mi:null,met:[]};
const V163='varying vec2 vUv;varying vec3 vP;void main(){vUv=uv;vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
const N163='float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fbm(vec2 p){float a=0.,w=.5;for(int i=0;i<5;i++){a+=w*n(p);p*=2.03;w*=.5;}return a;}';
const add163=(c,o)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false,fog:false});
function sky163(frag){const m=new THREE.Mesh(new THREE.SphereGeometry(1400,48,24),new THREE.ShaderMaterial({uniforms:{uT:{value:0}},vertexShader:V163,fragmentShader:frag,side:THREE.BackSide,depthWrite:false,fog:false}));m.renderOrder=-10;m.frustumCulled=false;return m;}
/* ================= 서고 ================= */
(function(){if(typeof S161==='undefined')return;const g=S161.ar.g;const A={};B163.ar=A;
 /* 하늘 */A.sky=sky163(`varying vec3 vP;uniform float uT;${N163}
void main(){vec3 d=normalize(vP);float el=d.y;vec2 q=vec2(atan(d.x,-d.z)*1.6,el*3.2);
 float neb=fbm(q*1.4+vec2(uT*.004,0.));float neb2=fbm(q*3.1-vec2(0.,uT*.006)+4.);
 vec3 c=mix(vec3(.02,.018,.06),vec3(.09,.05,.2),smoothstep(-.2,.6,el));
 c+=vec3(.35,.18,.6)*pow(neb,2.4)*.9+vec3(.9,.62,.25)*pow(neb2,4.)*1.1*smoothstep(-.1,.5,el);
 /* 금빛 먼지 띠 */float band=exp(-pow((el-.18+sin(q.x*.7)*.06)*7.,2.));c+=vec3(1.,.78,.4)*band*.22*(.5+neb);
 /* 별 */vec2 sp=q*60.;vec2 si=floor(sp);float st=step(.985,h(si))*smoothstep(.35,0.,length(fract(sp)-.5))*(.6+.4*sin(uT*2.+h(si+3.)*40.));c+=vec3(1.,.95,.85)*st;
 /* 좌표 격자 */vec2 gp=vec2(atan(d.x,-d.z)*12.,el*24.);vec2 gf=abs(fract(gp)-.5);float gr=smoothstep(.49,.5,max(gf.x,gf.y))*smoothstep(.0,.35,el)*.08;c+=vec3(.7,.6,1.)*gr;
 gl_FragColor=vec4(c,1.);}`);g.add(A.sky);
 /* 먼 기록 첨탑 */const tw=new THREE.Group();const twM=new THREE.ShaderMaterial({uniforms:{uT:{value:0}},vertexShader:V163,fragmentShader:`varying vec2 vUv;uniform float uT;${N163}
void main(){vec2 c=vec2(floor(vUv.x*6.),floor(vUv.y*60.));float w=step(.62,h(c))*(.55+.45*sin(uT*.7+h(c+1.)*30.));vec2 f=fract(vec2(vUv.x*6.,vUv.y*60.));w*=step(.18,f.x)*step(f.x,.82)*step(.25,f.y)*step(f.y,.75);
 float edge=smoothstep(.0,.04,vUv.x)*smoothstep(1.,.96,vUv.x);vec3 col=vec3(.03,.025,.07)+vec3(1.,.78,.4)*w*.9+vec3(.5,.4,1.)*(1.-edge)*.25;float top=smoothstep(.985,1.,vUv.y);col+=vec3(1.,.85,.5)*top*1.5;gl_FragColor=vec4(col,1.);}`,fog:false});
 A.twM=twM;for(let k=0;k<9;k++){const side=k%2?-1:1,h=rnd(260,520),w=rnd(22,46);const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,w*.7),twM);m.position.set(side*rnd(180,520),h/2-60,-rnd(700,1150));m.rotation.y=rnd(-.4,.4);tw.add(m);
  const tip=glow(0xffd88a,rnd(30,60),.8,true);tip.position.set(m.position.x,h-60+6,m.position.z);tw.add(tip);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(w*.9,1.2,6,40),add163(0xffd070,.55));ring.rotation.x=PI/2;ring.position.set(m.position.x,h*rnd(.45,.85)-60,m.position.z);ring.userData.sp=rnd(.2,.5);tw.add(ring);}
 g.add(tw);A.tw=tw;
 /* 하늘로 솟는 데이터 광주 */const bm=new THREE.ShaderMaterial({uniforms:{uT:{value:0},uC:{value:new THREE.Color(0xffd27a)}},vertexShader:V163,fragmentShader:`varying vec2 vUv;uniform float uT;uniform vec3 uC;
void main(){float x=abs(vUv.x-.5)*2.;float core=exp(-x*x*18.);float pulse=.55+.45*sin(vUv.y*40.-uT*6.);float fade=smoothstep(0.,.08,vUv.y)*smoothstep(1.,.55,vUv.y);float a=core*fade*(.35+.65*pulse);gl_FragColor=vec4(uC*a,a);}`,transparent:true,depthWrite:false,fog:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide});
 A.bm=bm;A.beams=[];for(let k=0;k<7;k++){const m=new THREE.Mesh(new THREE.PlaneGeometry(9,700),bm);const side=k%2?-1:1;m.position.set(side*rnd(60,260),290,-rnd(380,820));m.userData.z0=m.position.z;g.add(m);A.beams.push(m);}
 /* 글자가 흐르는 홀로 패널 */const pc=document.createElement('canvas');pc.width=256;pc.height=512;const x=pc.getContext('2d');x.fillStyle='rgba(0,0,0,0)';x.clearRect(0,0,256,512);x.strokeStyle='#fff';x.fillStyle='#fff';x.globalAlpha=.9;
 for(let r=0;r<34;r++){let px=12;const y=12+r*15;while(px<230){const w=3+Math.random()*12;x.globalAlpha=.4+Math.random()*.6;x.fillRect(px,y,w,2+Math.random()*2);px+=w+3+Math.random()*6;}}
 x.globalAlpha=1;x.lineWidth=2;x.strokeRect(3,3,250,506);const pt=new THREE.CanvasTexture(pc);pt.wrapT=THREE.RepeatWrapping;
 const pm=new THREE.ShaderMaterial({uniforms:{uT:{value:0},uM:{value:pt}},vertexShader:V163,fragmentShader:`varying vec2 vUv;uniform float uT;uniform sampler2D uM;
void main(){vec4 t=texture2D(uM,vec2(vUv.x,fract(vUv.y+uT*.05)));float fr=step(vUv.x,.015)+step(.985,vUv.x)+step(vUv.y,.01)+step(.99,vUv.y);float scan=.75+.25*sin(vUv.y*220.+uT*8.);
 vec3 c=vec3(.55,.8,1.)*t.r*scan*.75+vec3(1.,.8,.4)*fr*.9;float a=clamp(t.r*.55*scan+fr*.8+.06,0.,1.);gl_FragColor=vec4(c,a);}`,transparent:true,depthWrite:false,fog:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide});
 A.pm=pm;A.panels=[];for(let k=0;k<14;k++){const m=new THREE.Mesh(new THREE.PlaneGeometry(10,20),pm);const side=k%2?-1:1;m.position.set(side*rnd(22,60),rnd(2,26),-rnd(40,820));m.rotation.y=-side*rnd(.3,.8);m.userData.ph=Math.random()*TAU;g.add(m);A.panels.push(m);}
 /* 천구의를 향해 흐르는 데이터 입자 */const N=420,geo=new THREE.BufferGeometry(),pos=new Float32Array(N*3),col=new Float32Array(N*3);A.fl=[];
 for(let i=0;i<N;i++){A.fl.push({t:Math.random(),s:rnd(.04,.12),a:Math.random()*TAU,r:rnd(40,260),y:rnd(-20,120)});const c=Math.random()<.7?[1,.82,.45]:[.6,.7,1];col.set(c,i*3);}
 geo.setAttribute('position',new THREE.BufferAttribute(pos,3));geo.setAttribute('color',new THREE.BufferAttribute(col,3));
 const pts=new THREE.Points(geo,new THREE.PointsMaterial({size:2.6,vertexColors:true,transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false,fog:false,sizeAttenuation:true}));pts.frustumCulled=false;g.add(pts);A.pts=pts;
 /* 바닥 육각 홀로 격자 */const hx=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.ShaderMaterial({uniforms:{uT:{value:0},uS:{value:0}},vertexShader:V163,fragmentShader:`varying vec2 vUv;uniform float uT,uS;
vec2 hexd(vec2 p){p.x*=1.1547;p.y+=mod(floor(p.x),2.)*.5;p=abs(fract(p)-.5);return p;}
void main(){vec2 p=vec2(vUv.x*70.,vUv.y*240.+uS);vec2 q=hexd(p);float e=abs(max(q.x*1.5+q.y,q.y*2.)-1.);float line=smoothstep(.06,.0,e);
 float wave=.5+.5*sin(p.y*.08-uT*1.6+sin(p.x*.2));float fogk=smoothstep(.0,.45,vUv.y)*smoothstep(0.,.15,vUv.x)*smoothstep(1.,.85,vUv.x)*smoothstep(1.,.7,vUv.y);
 vec3 c=mix(vec3(.45,.35,1.),vec3(1.,.8,.4),wave)*line*(.25+.5*wave)*fogk;gl_FragColor=vec4(c,clamp(line*fogk,0.,1.));}`,transparent:true,depthWrite:false,fog:false,blending:THREE.AdditiveBlending}));
 hx.rotation.x=-PI/2;hx.scale.set(560,900,1);hx.position.set(0,-25.5,-380);g.add(hx);A.hx=hx;})();
function ar163(d){const A=B163.ar;if(!A||!S161.ar.on)return;const t=clock,f=42*(sector.spd||1)*(typeof boostMul==='number'?boostMul:1)*(boss?.35:1);
 A.sky.material.uniforms.uT.value=t;A.twM.uniforms.uT.value=t;A.bm.uniforms.uT.value=t;A.pm.uniforms.uT.value=t;A.hx.material.uniforms.uT.value=t;A.hx.material.uniforms.uS.value+=d*f*.27;
 for(const o of A.tw.children)if(o.userData.sp)o.rotation.z+=d*o.userData.sp;
 for(const m of A.beams){m.position.z+=f*d*.25;if(m.position.z>40){m.position.z=-rnd(780,860);m.position.x=(Math.random()<.5?-1:1)*rnd(60,260);}m.lookAt(cam.position.x,m.position.y,cam.position.z);}
 for(const m of A.panels){m.position.z+=f*d;if(m.position.z>30){m.position.z=-rnd(760,840);const s=Math.random()<.5?-1:1;m.position.x=s*rnd(22,60);m.rotation.y=-s*rnd(.3,.8);}m.position.y+=Math.sin(t*.8+m.userData.ph)*d*.6;}
 const c=S161.ar.ast?S161.ar.ast.position:null;const P2=A.pts.geometry.attributes.position.array;
 for(let i=0;i<A.fl.length;i++){const p=A.fl[i];p.t+=p.s*d;if(p.t>1){p.t=0;p.a=Math.random()*TAU;p.r=rnd(40,260);p.y=rnd(-20,120);}const k=p.t*p.t;
  const sx=Math.cos(p.a)*p.r,sz=-200-Math.sin(p.a)*p.r*.6,tx=c?c.x:-150,ty=c?c.y:170,tz=c?c.z:-900;P2[i*3]=sx+(tx-sx)*k+Math.sin(p.t*9+p.a)*6;P2[i*3+1]=p.y+(ty-p.y)*k;P2[i*3+2]=sz+(tz-sz)*k;}
 A.pts.geometry.attributes.position.needsUpdate=true;}
/* ================= 수면 ================= */
(function(){if(typeof S161==='undefined')return;const g=S161.mi.g;const M={};B163.mi=M;
 M.sky=sky163(`varying vec3 vP;uniform float uT;${N163}
void main(){vec3 d=normalize(vP);float el=d.y;float az=atan(d.x,-d.z);vec2 q=vec2(az*2.,el*4.);
 vec3 c=mix(vec3(.025,.045,.12),vec3(.004,.008,.03),smoothstep(0.,.7,el));c=mix(vec3(.07,.1,.22),c,smoothstep(-.05,.16,el));
 /* 은하수 띠 */float bx=el-.32-sin(az*.9+.6)*.18;float band=exp(-bx*bx*28.);float dust=fbm(q*2.6+vec2(3.,uT*.003));float lanes=smoothstep(.45,.75,fbm(q*5.+9.));
 c+=mix(vec3(.25,.3,.7),vec3(.75,.55,1.),dust)*band*pow(dust,1.6)*.55*(1.-lanes*.75);c+=vec3(.9,.85,1.)*band*pow(dust,6.)*.5;
 /* 별 */vec2 sp=vec2(az*90.,el*90.);vec2 si=floor(sp);float st=step(.982-band*.03,h(si))*smoothstep(.4,0.,length(fract(sp)-.5))*(.55+.45*sin(uT*1.7+h(si+5.)*50.));c+=vec3(.9,.95,1.)*st*1.4;
 gl_FragColor=vec4(c,1.);}`);g.add(M.sky);
 /* 고리 가스 행성 */const gp=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.ShaderMaterial({uniforms:{uT:{value:0}},vertexShader:V163,fragmentShader:`varying vec2 vUv;uniform float uT;${N163}
void main(){vec2 p=(vUv-.5)*2.;float r=length(p);vec3 col=vec3(0.);float a=0.;
 if(r<.42){float y=p.y/.42;float bands=fbm(vec2(y*6.+sin(p.x*3.)*.2,p.x*.8+uT*.01));col=mix(vec3(.25,.22,.42),vec3(.62,.5,.78),bands);float lim=sqrt(max(0.,1.-(r/.42)*(r/.42)));float lit=smoothstep(-.4,.6,p.x*.7+p.y*.5);col*=(.25+.75*lit)*(.5+.5*lim);a=1.;}
 vec2 rp=vec2(p.x,p.y/.22+p.x*.35);float rr=length(rp);float ring=smoothstep(.5,.52,rr)*smoothstep(.98,.9,rr)*(.55+.45*sin(rr*90.));float front=step(0.,p.y+p.x*.08)+step(.42,r);
 if(ring>0.&&front>0.){col+=vec3(.75,.7,.9)*ring*.6;a=max(a,ring*.8);}
 float halo=exp(-max(0.,r-.42)*9.)*(1.-step(r,.42))*.4;col+=vec3(.5,.5,1.)*halo;a=max(a,halo);gl_FragColor=vec4(col,a);}`,transparent:true,depthWrite:false,fog:false}));
 gp.scale.set(720,720,1);gp.position.set(-640,360,-1300);gp.rotation.z=.25;gp.renderOrder=-6;g.add(gp);M.gp=gp;
 /* 궤도 엘리베이터 */const el=new THREE.Group();el.position.set(260,-10,-760);const cab=new THREE.Mesh(new THREE.CylinderGeometry(1.6,2.4,1400,8,1,true),new THREE.MeshBasicMaterial({color:0x9fb8ff,transparent:true,opacity:.35,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));cab.position.y=690;el.add(cab);
 const core=new THREE.Mesh(new THREE.CylinderGeometry(.5,.5,1400,6,1,true),add163(0xffffff,.6));core.position.y=690;el.add(core);
 el.add(new THREE.Mesh(new THREE.CylinderGeometry(26,40,30,10),new THREE.MeshStandardMaterial({color:0x1a2234,emissive:0x2a3a70,emissiveIntensity:.6,metalness:.8,roughness:.4})));
 M.lt=[];for(let k=0;k<16;k++){const s=glow(k%3?0xff5a5a:0x9fd0ff,k%3?6:9,.9,true);s.position.y=40+k*85;el.add(s);M.lt.push(s);}
 const climber=glow(0xffe0a0,14,.9,true);el.add(climber);M.cl=climber;M.clY=0;
 for(let k=0;k<3;k++){const r=new THREE.Mesh(new THREE.TorusGeometry(46+k*10,.9,6,60),add163(0x9fc0ff,.45));r.rotation.x=PI/2;r.position.y=16+k*3;el.add(r);}g.add(el);M.el=el;
 /* 물 위의 고대 기둥 */const pil=new THREE.Group();const stone=new THREE.MeshStandardMaterial({color:0x0e1322,emissive:0x070c1c,emissiveIntensity:.6,roughness:.5,metalness:.6,flatShading:true});M.P=[];
 for(let k=0;k<16;k++){const side=k%2?-1:1;const h=rnd(26,70);const p=new THREE.Group();const b=new THREE.Mesh(new THREE.CylinderGeometry(rnd(2.5,4),rnd(4,6),h,6),stone);b.position.y=h/2-9.5;p.add(b);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(rnd(6,9),.45,6,36),add163(k%3?0x9fe0ff:0xc79bff,.8));ring.position.y=h*rnd(.5,.85)-9.5;ring.rotation.x=PI/2+rnd(-.3,.3);p.add(ring);
  const tip=glow(k%3?0x9fe0ff:0xc79bff,10,.9,true);tip.position.y=h-9.5+2;p.add(tip);
  const ref=new THREE.Mesh(new THREE.PlaneGeometry(4,h*.9),add163(k%3?0x5a90ff:0x8a60ff,.1));ref.position.y=-9.5-h*.45;p.add(ref);
  p.position.set(side*rnd(52,150),0,-rnd(60,860));p.userData={ring,ph:Math.random()*TAU};pil.add(p);M.P.push(p);}g.add(pil);
 /* 수평선 안개 */const fog=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.ShaderMaterial({uniforms:{uT:{value:0}},vertexShader:V163,fragmentShader:`varying vec2 vUv;uniform float uT;${N163}
void main(){float y=vUv.y;float m=fbm(vec2(vUv.x*6.+uT*.02,y*2.))*.7+.3;float a=smoothstep(0.,.35,y)*smoothstep(1.,.4,y)*m*.55;gl_FragColor=vec4(vec3(.45,.55,.85)*a,a);}`,transparent:true,depthWrite:false,fog:false,blending:THREE.AdditiveBlending}));
 fog.scale.set(2200,110,1);fog.position.set(0,20,-950);g.add(fog);M.fog=fog;
 /* 물결 고리 */M.R=[];for(let k=0;k<26;k++){const r=new THREE.Mesh(new THREE.RingGeometry(.92,1,48),add163(0xbfd8ff,0));r.rotation.x=-PI/2;r.position.y=-9.3;r.userData={t:9,x:0,z:0};g.add(r);M.R.push(r);}M.rt=0;
 /* 유성 */for(let k=0;k<3;k++){const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),add163(0xe8f0ff,0));m.userData={t:99};g.add(m);B163.met.push(m);}})();
function mi163(d){const M=B163.mi;if(!M||!S161.mi.on)return;const t=clock,f=42*(sector.spd||1)*(typeof boostMul==='number'?boostMul:1)*(boss?.35:1);
 M.sky.material.uniforms.uT.value=t;M.gp.material.uniforms.uT.value=t;M.fog.material.uniforms.uT.value=t;
 for(let k=0;k<M.lt.length;k++)M.lt[k].material.opacity=(Math.sin(t*3+k*.7)>.2?.95:.25);M.clY=(M.clY+d*60)%1300;M.cl.position.y=40+M.clY;
 for(const p of M.P){p.position.z+=f*d;if(p.position.z>40){p.position.z=-rnd(800,880);p.position.x=(Math.random()<.5?-1:1)*rnd(52,150);}p.userData.ring.rotation.z+=d*.6;p.userData.ring.position.y+=Math.sin(t+p.userData.ph)*d*.8;}
 /* 해파리 아래 물결 */M.rt-=d;if(M.rt<=0){M.rt=.12;const J=S161.mi.J;const j=J[(Math.random()*J.length)|0];if(j&&j.z>-500&&j.z<10){const r=M.R.find(x=>x.userData.t>=1.6);if(r){r.userData={t:0,x:j.x,z:j.z};}}}
 for(const r of M.R){const u=r.userData;if(u.t>=1.6){r.material.opacity=0;continue;}u.t+=d;u.z+=f*d;const k=u.t/1.6;r.position.set(u.x,-9.3,u.z);r.scale.setScalar(1+k*9);r.material.opacity=(1-k)*.35;}
 /* 유성 */for(const m of B163.met){const u=m.userData;if(u.t>u.d){if(Math.random()<d*.12){u.t=0;u.d=rnd(.6,1.1);u.x=rnd(-500,500);u.y=rnd(220,420);u.vx=rnd(-420,-220)*(Math.random()<.5?-1:1);u.vy=rnd(-160,-90);}else{m.material.opacity=0;continue;}}
  u.t+=d;const k=u.t/u.d;m.position.set(u.x+u.vx*u.t,u.y+u.vy*u.t,-1000);m.scale.set(90,1.6,1);m.rotation.z=Math.atan2(u.vy,u.vx);m.material.opacity=Math.sin(k*PI)*.9;}}
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex.apply(this,arguments);try{ar163(d);mi163(d);}catch(e){}};}
window.__armada&&(window.__armada.b163=B163);
