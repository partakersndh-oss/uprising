/* 오버드라이브 아마다 — 시네마틱 우주 배경: 은하수, 안드로메다, 블랙홀, 행성(대기 산란), 항성 플레어, 혜성, 유성우 */
'use strict';
const SKY=new THREE.Group();scene.add(SKY);
const addSpr=(tex,c=0xffffff,op=1)=>new THREE.Sprite(new THREE.SpriteMaterial({map:tex,color:c,transparent:true,opacity:op,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));
/* 은하수 띠 */
const milkyTex=canvasTex(1024,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(.5,'rgba(150,140,200,.35)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,w,h);
 for(let i=0;i<9000;i++){const y=h/2+(Math.random()+Math.random()+Math.random()-1.5)*h*.42,x=Math.random()*w,a=Math.random()*.8;g.fillStyle=`rgba(${200+rint(55)},${200+rint(55)},255,${a})`;g.fillRect(x,y,Math.random()<.04?2:1,Math.random()<.04?2:1);}
 for(let i=0;i<40;i++){const x=Math.random()*w,y=h/2+rnd(-30,30),r=rnd(20,70);const d=g.createRadialGradient(x,y,0,x,y,r);d.addColorStop(0,'rgba(10,5,20,.55)');d.addColorStop(1,'rgba(10,5,20,0)');g.globalCompositeOperation='source-over';g.fillStyle=d;g.fillRect(x-r,y-r,r*2,r*2);}});
const milky=new THREE.Mesh(new THREE.PlaneGeometry(3200,800),new THREE.MeshBasicMaterial({map:milkyTex,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false,opacity:.75}));milky.position.set(0,120,-1200);milky.rotation.z=-.32;SKY.add(milky);
/* 안드로메다 은하 */
const galTex=canvasTex(512,512,(g,w)=>{const c=w/2;const core=g.createRadialGradient(c,c,0,c,c,90);core.addColorStop(0,'rgba(255,240,210,1)');core.addColorStop(.25,'rgba(255,210,160,.6)');core.addColorStop(1,'rgba(255,200,160,0)');g.fillStyle=core;g.fillRect(0,0,w,w);
 for(let arm=0;arm<2;arm++)for(let i=0;i<5200;i++){const t=Math.random()*5.2,r=14*Math.exp(.32*t)+rnd(-10,10)*(1+t*.3),a=t+arm*PI+rnd(-.25,.25);const x=c+Math.cos(a)*r,y=c+Math.sin(a)*r;if(r>240)continue;const b=Math.random();
  g.fillStyle=b<.75?`rgba(170,200,255,${rnd(.15,.6)})`:b<.9?`rgba(255,190,220,${rnd(.2,.6)})`:`rgba(255,255,255,${rnd(.4,.9)})`;g.fillRect(x,y,Math.random()<.1?2:1,Math.random()<.1?2:1);}
 g.globalCompositeOperation='destination-out';for(let i=0;i<260;i++){const t=Math.random()*5,r=18*Math.exp(.32*t)+4,a=t+(i%2)*PI+.35;g.fillStyle='rgba(0,0,0,.08)';g.beginPath();g.arc(c+Math.cos(a)*r,c+Math.sin(a)*r,rnd(3,9),0,TAU);g.fill();}});
const andro=addSpr(galTex,0xffffff,.95);andro.scale.set(520,230,1);andro.material.rotation=.5;SKY.add(andro);
const androHalo=glow(0x9ab0ff,420,.18,true);SKY.add(androHalo);
/* 항성 + 렌즈 플레어 */
const sunCore=glow(0xffffff,90,1,true),sunGlow=glow(0xffd8a0,420,.55,true),sunFlare=addSpr(flareTex,0xffc8a0,.85);sunFlare.scale.set(1400,60,1);SKY.add(sunCore,sunGlow,sunFlare);
const ghosts=[];for(let i=0;i<4;i++){const s=glow([0x60a0ff,0xff80c0,0x80ffd0,0xffd080][i],[40,22,60,14][i],.16,true);SKY.add(s);ghosts.push(s);}
/* 행성 (대기 산란 림) */
const atmShader=c=>new THREE.ShaderMaterial({uniforms:{c:{value:new THREE.Color(c)},p:{value:3.2},s:{value:V3(.6,.5,.6).normalize()}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
 vertexShader:'varying vec3 vN;varying vec3 vV;varying vec3 vW;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);vN=normalize(normalMatrix*normal);vV=normalize(-mv.xyz);vW=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*mv;}',
 fragmentShader:'uniform vec3 c;uniform float p;uniform vec3 s;varying vec3 vN;varying vec3 vV;varying vec3 vW;void main(){float f=pow(1.-max(dot(vN,vV),0.),p);float lit=smoothstep(-.35,.6,dot(vW,s));gl_FragColor=vec4(c*f*2.4*(.15+lit),f);}'});
function makePlanet(R0,c1,c2,atm,rings){const g=new THREE.Group();const mat=new THREE.MeshStandardMaterial({map:planetTex(c1,c2),roughness:.9,metalness:0,fog:false});const s=new THREE.Mesh(new THREE.SphereGeometry(R0,64,40),mat);g.add(s);
 const a=new THREE.Mesh(new THREE.SphereGeometry(R0*1.06,48,32),atmShader(atm));g.add(a);
 if(rings){const rt=canvasTex(512,8,(x,w)=>{for(let i=0;i<w;i++){const v=Math.random();x.fillStyle=rgba(c2,(.15+.6*v)*(Math.sin(i*.07)*.3+.7)*(i<40||i>w-30?.2:1));x.fillRect(i,0,1,8);}});
  const rg=new THREE.RingGeometry(R0*1.35,R0*2.3,128,1);const pos=rg.attributes.position,uv=rg.attributes.uv;for(let i=0;i<pos.count;i++){_v.fromBufferAttribute(pos,i);const r=_v.length();uv.setXY(i,(r-R0*1.35)/(R0*.95),.5);}
  const rm=new THREE.Mesh(rg,new THREE.MeshStandardMaterial({map:rt,transparent:true,side:THREE.DoubleSide,roughness:1,metalness:0,depthWrite:false,fog:false}));rm.rotation.set(1.3,.2,.25);g.add(rm);}
 g.userData.body=s;SKY.add(g);return g;}
const giant=makePlanet(110,0x3a5ab8,0xbfe0ff,0x6aa8ff,true),moon=makePlanet(18,0x6a6670,0xc8c4cc,0xaab0c0,false),redP=makePlanet(140,0x7a2a1a,0xffb070,0xff7040,false),dusty=makePlanet(70,0x6a4a30,0xe8c090,0xffa860,false),iceP=makePlanet(60,0x2a7aa0,0xd8ffff,0x60e0ff,true);
/* 블랙홀 (가르강튀아풍 강착원반 + 렌즈링) */
const diskTex=canvasTex(512,512,(g,w)=>{const c=w/2;for(let i=0;i<1400;i++){const r=rnd(70,250),a=Math.random()*TAU,len=rnd(.2,1.2),hot=1-(r-70)/180;g.strokeStyle=`rgba(255,${Math.round(140+hot*110)},${Math.round(60+hot*150)},${rnd(.05,.35)*(.4+hot)})`;g.lineWidth=rnd(1,4);g.beginPath();g.arc(c,c,r,a,a+len);g.stroke();}
 const in0=g.createRadialGradient(c,c,60,c,c,110);in0.addColorStop(0,'rgba(255,255,240,.95)');in0.addColorStop(1,'rgba(255,200,120,0)');g.fillStyle=in0;g.fillRect(0,0,w,w);g.globalCompositeOperation='destination-out';g.beginPath();g.arc(c,c,62,0,TAU);g.fill();});
const bh=new THREE.Group();SKY.add(bh);
{const disk=new THREE.Mesh(new THREE.PlaneGeometry(520,520),new THREE.MeshBasicMaterial({map:diskTex,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false,color:0xffd0a0}));disk.rotation.x=-1.38;bh.add(disk);
 const lens=new THREE.Mesh(new THREE.PlaneGeometry(330,330),new THREE.MeshBasicMaterial({map:diskTex,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false,color:0xffb880,opacity:.8}));lens.position.z=-2;bh.add(lens);
 const hor=new THREE.Mesh(new THREE.SphereGeometry(62,48,32),new THREE.MeshBasicMaterial({color:0x000000,fog:false}));bh.add(hor);
 const ph=new THREE.Mesh(new THREE.RingGeometry(63,67,128),new THREE.MeshBasicMaterial({color:0xfff0d0,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false}));ph.position.z=1;bh.add(ph);
 const gl=glow(0xff9a50,900,.35,true);gl.position.z=-10;bh.add(gl);bh.userData={disk,lens};}
/* 혜성 */
const tailTex=canvasTex(512,64,(g,w,h)=>{const gr=g.createLinearGradient(0,0,w,0);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.08,'rgba(170,230,255,.8)');gr.addColorStop(1,'rgba(120,180,255,0)');g.fillStyle=gr;const v=g.createLinearGradient(0,0,0,h);
 g.beginPath();g.moveTo(0,h/2-3);g.lineTo(w,0);g.lineTo(w,h);g.lineTo(0,h/2+3);g.closePath();g.fill();},false);
const comets=[];for(let i=0;i<2;i++){const head=glow(0xe0f4ff,14,1,true),tail=addSpr(tailTex,0xa8dcff,.85),dust=addSpr(tailTex,0xffe0b0,.4);tail.center.set(0,.5);dust.center.set(0,.5);SKY.add(head,tail,dust);comets.push({head,tail,dust,on:false,p:V3(),v:V3(),t:0});}
function launchComet(){const c=comets.find(x=>!x.on);if(!c)return;c.on=true;c.t=0;const sx=Math.random()<.5?-1:1;c.p.set(sx*rnd(300,500),rnd(60,220),-rnd(600,900));c.v.set(-sx*rnd(14,26),rnd(-6,-2),rnd(-2,2));[c.head,c.tail,c.dust].forEach(s=>s.visible=true);}
/* 유성우 */
const meteors=[];{const mm=new THREE.MeshStandardMaterial({color:0x3a2a22,roughness:1,emissive:0xff5010,emissiveIntensity:.6,flatShading:true});for(let i=0;i<46;i++){const m=new THREE.Mesh(GEO.rock,mm);m.visible=false;scene.add(m);meteors.push({m,on:false,v:V3(),tr:new Trail(12,.6,0xff8a30,.9),hg:null});}}
meteors.forEach(o=>{o.hg=glow(0xffb060,4,1,true);o.hg.visible=false;scene.add(o.hg);o.tr.mesh.visible=false;});
function launchMeteor(near){const o=meteors.find(x=>!x.on);if(!o)return;o.on=true;const z=near?-rnd(30,90):-rnd(160,520),sx=Math.random()<.5?-1:1;const s=near?rnd(.6,1.6):rnd(1.5,5);
 o.m.scale.setScalar(s);o.m.position.set(sx*rnd(60,180)*(near?.4:1),rnd(40,120)*(near?.4:1),z);o.v.set(-sx*rnd(50,110),-rnd(30,70),rnd(-10,30));o.tr.w=s*.55;o.tr.reset();o.tr.mesh.visible=true;o.m.visible=true;o.hg.visible=true;o.hg.scale.setScalar(s*4);o.life=4;}
/* 섹터별 배치 */
let skyKey='nebula',cometT=8,meteorRate=0;
const LAYOUT={
 nebula:{giant:[-260,40,-900],moon:[-120,110,-780],andro:[320,170,-1100],sun:[420,260,-1300],sunC:0xffe0c0,meteor:.15,comet:30},
 asteroid:{dusty:[240,-40,-820],sun:[-380,200,-1300],sunC:0xffb070,meteor:7,comet:0,andro:null},
 hyper:{meteor:0,comet:0},
 fleet:{red:[-320,-60,-950],moon:[220,160,-820],andro:[300,200,-1150],sun:[-500,280,-1300],sunC:0xff9a70,meteor:.5,comet:20},
 void:{bh:[130,60,-950],andro:[-380,200,-1150],ice:[-260,-90,-760],meteor:.2,comet:24},
};
var skyApply=function(key){skyKey=key;const L=LAYOUT[key]||{};const put=(o,p)=>{o.visible=!!p;if(p)o.position.set(p[0],p[1],p[2]);};
 put(giant,L.giant);put(moon,L.moon);put(redP,L.red);put(dusty,L.dusty);put(iceP,L.ice);put(bh,L.bh);
 andro.visible=androHalo.visible=!!L.andro;if(L.andro){andro.position.set(...L.andro);androHalo.position.copy(andro.position);}
 const sv=!!L.sun;[sunCore,sunGlow,sunFlare,...ghosts].forEach(s=>s.visible=sv);if(sv){sunCore.position.set(...L.sun);sunGlow.position.copy(sunCore.position);sunFlare.position.copy(sunCore.position);sunGlow.material.color.setHex(L.sunC);sun.position.copy(sunCore.position).normalize().multiplyScalar(20);}
 milky.visible=key!=='hyper';meteorRate=L.meteor||0;cometT=L.comet?rnd(4,10):1e9;comets.forEach(c=>{c.on=false;[c.head,c.tail,c.dust].forEach(s=>s.visible=false);});
 const sdir=sv?sunCore.position.clone().normalize():V3(.6,.5,.6).normalize();[giant,moon,redP,dusty,iceP].forEach(p=>p.children[1].material.uniforms.s.value.copy(sdir));}
var skyUpdate=function(d,spd,camP){SKY.position.set(camP.x*.95,camP.y*.95,0);
 [giant,redP,dusty,iceP,moon].forEach(p=>{if(p.visible)p.userData.body.rotation.y+=d*.01;});
 if(bh.visible){bh.userData.disk.material.map.rotation+=d*.05;bh.userData.disk.material.map.center.set(.5,.5);bh.userData.lens.material.map=bh.userData.disk.material.map;bh.rotation.z=Math.sin(clock*.05)*.05;}
 if(sunCore.visible){_v.copy(sunCore.position).add(SKY.position).project(cam);const on=_v.z<1&&Math.abs(_v.x)<1.3&&Math.abs(_v.y)<1.3;sunFlare.material.opacity=on?.85:0;
  ghosts.forEach((g,i)=>{const k=[-.3,-.7,-1.1,-1.5][i];_v2.set(_v.x*k,_v.y*k,.999).unproject(cam);g.position.copy(_v2).sub(cam.position).normalize().multiplyScalar(60).add(cam.position).sub(SKY.position);g.material.opacity=on?.16:0;});}
 cometT-=d;if(cometT<=0){launchComet();cometT=(LAYOUT[skyKey].comet||30)*rnd(.8,1.3);}
 for(const c of comets){if(!c.on)continue;c.t+=d;c.p.addScaledVector(c.v,d);c.head.position.copy(c.p);c.tail.position.copy(c.p);c.dust.position.copy(c.p);
  _v.copy(c.p).add(SKY.position).project(cam);_v2.copy(c.p).add(c.v).add(SKY.position).project(cam);const ang=Math.atan2(_v.y-_v2.y,(_v.x-_v2.x)*cam.aspect);
  c.tail.material.rotation=ang;c.dust.material.rotation=ang+.18;c.tail.scale.set(260,26,1);c.dust.scale.set(200,40,1);if(c.t>40){c.on=false;[c.head,c.tail,c.dust].forEach(s=>s.visible=false);}}
 if(meteorRate&&Math.random()<meteorRate*d)launchMeteor(skyKey==='asteroid'&&Math.random()<.35);
 for(const o of meteors){if(!o.on)continue;o.life-=d;o.m.position.addScaledVector(o.v,d);o.m.position.z+=spd*.3*d;o.m.rotation.x+=d*3;o.m.rotation.y+=d*2;o.hg.position.copy(o.m.position);o.tr.update(o.m.position,0,d,1);
  if(Math.random()<.3)sparks.spawn(o.m.position.x,o.m.position.y,o.m.position.z,rnd(-3,3),rnd(-3,3),rnd(-3,3),1.6,.7,.3,.5,1.2,1);
  if(o.life<=0||o.m.position.y<-150){o.on=false;o.m.visible=false;o.hg.visible=false;o.tr.mesh.visible=false;}}}
/* 행성 궤도 / 이온 폭풍 / 함선 묘지 */
const orbitP=makePlanet(900,0x1c4a90,0xe0f4ff,0x5ab0ff,false);orbitP.visible=false;
const cloudM=new THREE.Mesh(new THREE.SphereGeometry(912,64,40),new THREE.MeshStandardMaterial({map:canvasTex(1024,512,(g,w,h)=>{for(let i=0;i<900;i++){g.fillStyle=`rgba(255,255,255,${rnd(.04,.22)})`;g.beginPath();g.ellipse(rnd(0,w),rnd(0,h),rnd(10,70),rnd(3,14),0,0,TAU);g.fill();}}),transparent:true,depthWrite:false,roughness:1,fog:false}));orbitP.add(cloudM);
const wrecks=new THREE.Group();SKY.add(wrecks);wrecks.visible=false;
for(let k=0;k<5;k++){const s=capShip(0x3a3634,0x000000,rnd(30,50));s.traverse(o=>{if(o.isSprite)o.visible=false;});s.position.set((k%2?1:-1)*rnd(70,170),rnd(-60,60),-rnd(260,620));s.rotation.set(rnd(-.6,.6),rnd(0,TAU),rnd(-.8,.8));
 for(let f=0;f<5;f++){const fl=glow(0xff7030,rnd(4,10),.8,true);fl.position.set(rnd(-3,3),rnd(-1,2),rnd(-15,15));s.add(fl);}wrecks.add(s);}
LAYOUT.orbit={orbit:[0,-1080,-420],sun:[-300,180,-1300],sunC:0xfff0d0,andro:[380,220,-1150],meteor:.3,comet:26};
LAYOUT.storm={giant:[260,-30,-900],meteor:0,comet:0,storm:true};
LAYOUT.wreck={red:[-340,40,-1000],wreck:true,meteor:.3,comet:0,andro:[320,200,-1150]};
const _skyApply=skyApply;skyApply=function(key){_skyApply(key);const L=LAYOUT[key]||{};orbitP.visible=!!L.orbit;if(L.orbit)orbitP.position.set(...L.orbit);wrecks.visible=!!L.wreck;
 orbitP.children[1].material.uniforms.s.value.copy(sunCore.visible?sunCore.position.clone().normalize():V3(.6,.5,.6).normalize());};
const _skyUpdate=skyUpdate;skyUpdate=function(d,spd,camP){_skyUpdate(d,spd,camP);if(orbitP.visible){orbitP.userData.body.rotation.x+=d*.004*(spd/42);cloudM.rotation.x+=d*.006*(spd/42);}
 if(wrecks.visible)wrecks.children.forEach((s,i)=>{s.rotation.y+=d*.01*(i%2?1:-1);s.position.z+=spd*.05*d;if(s.position.z>-200)s.position.z=-rnd(600,700);});
 if(skyKey==='storm'&&Math.random()<d*.7){const x=rnd(-300,300),y=rnd(40,200),z=-rnd(400,800);boltLine(x,y,z,x+rnd(-60,60),y-rnd(80,200),z,30);flash(.05);if(Math.random()<.5)nz(2,.08,500,60,'lowpass',{rev:.9});}};
