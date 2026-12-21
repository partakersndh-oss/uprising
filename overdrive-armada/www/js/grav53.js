/* v19.2 — 그래비톤 투사기 비주얼 강화
   · 사건의 지평선(검은 구 + 밝은 림) · 기울어진 강착 원반(그라데이션 텍스처, 고속 회전) · 나선 낙하 입자 48개
   · 흡인 범위 링(점선, 맥동) · 포획한 적까지 중력 끈(최대 6개) · 투사 중 보라 꼬리
   · 붕괴: 0.22초 내파(수축 + 백색 섬광) → 충격파 링 3겹 + 방사 스파크 + 화면 흔들림 + 색수차 킥 */
'use strict';
const G53={disk:null,rim:null,spk:null};
(function(){
 /* 강착 원반 텍스처 */
 const c=document.createElement('canvas');c.width=256;c.height=256;const g=c.getContext('2d');const gr=g.createRadialGradient(128,128,30,128,128,128);
 gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.22,'rgba(255,255,255,.95)');gr.addColorStop(.3,'rgba(220,170,255,.8)');gr.addColorStop(.55,'rgba(150,90,255,.35)');gr.addColorStop(.8,'rgba(90,40,200,.1)');gr.addColorStop(1,'rgba(0,0,0,0)');
 g.fillStyle=gr;g.fillRect(0,0,256,256);g.globalCompositeOperation='destination-out';g.fillStyle='rgba(0,0,0,1)';for(let i=0;i<14;i++){g.save();g.translate(128,128);g.rotate(i*TAU/14+Math.random()*.3);g.fillRect(40,-1.5-Math.random()*2,110,3+Math.random()*3);g.restore();}
 const tex=new THREE.CanvasTexture(c);tex.anisotropy=4;
 G53.disk=new THREE.MeshBasicMaterial({map:tex,color:0xc9a6ff,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false});
 G53.rim=new THREE.ShaderMaterial({transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.BackSide,uniforms:{c:{value:new THREE.Color(0xc090ff)},k:{value:1}},
  vertexShader:'varying float f;void main(){vec3 n=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);f=pow(1.-abs(dot(n,normalize(-mv.xyz))),2.5);gl_Position=projectionMatrix*mv;}',
  fragmentShader:'uniform vec3 c;uniform float k;varying float f;void main(){gl_FragColor=vec4(c*(f*1.6+.08)*k,f*1.3*k);}'});
 G53.ringGeo=new THREE.RingGeometry(.96,1,64,1);G53.diskGeo=new THREE.PlaneGeometry(2,2);
 G53.dash=new THREE.LineDashedMaterial({color:0xb080ff,dashSize:.6,gapSize:.4,transparent:true,opacity:.55,fog:false});
 {const pts=[];for(let i=0;i<=72;i++){const a=i/72*TAU;pts.push(new THREE.Vector3(Math.cos(a),Math.sin(a),0));}G53.circ=new THREE.BufferGeometry().setFromPoints(pts);}
 G53.tetherMat=new THREE.LineBasicMaterial({color:0xd0a0ff,transparent:true,opacity:.5,blending:THREE.AdditiveBlending,fog:false});
})();
const N53=48;
spawnWell=function(x,y,o){const col=o.col||0xb070ff;const g=new THREE.Group();
 const hole=mesh(GEO.sph,new THREE.MeshBasicMaterial({color:0x000000,fog:false}),0,0,0,0,0,0,.75);g.add(hole);
 const rim=mesh(GEO.sph,G53.rim.clone(),0,0,0,0,0,0,.95);rim.material.uniforms.c.value.setHex(col);g.add(rim);
 const disk=new THREE.Mesh(G53.diskGeo,G53.disk);disk.rotation.set(1.15,0,.4);disk.scale.setScalar(3.3);g.add(disk);
 const disk2=new THREE.Mesh(G53.diskGeo,G53.disk);disk2.rotation.set(1.15,0,.4);disk2.scale.setScalar(2.0);g.add(disk2);
 const rg=mesh(GEO.torT,basicAdd(col,.6),0,0,0,0,0,0,1.3);g.add(rg);
 /* 나선 낙하 입자 */
 const pg=new THREE.BufferGeometry(),pa=new Float32Array(N53*3),st=new Float32Array(N53*3);for(let i=0;i<N53;i++){st[i*3]=rnd(0,TAU);st[i*3+1]=rnd(.3,1);st[i*3+2]=rnd(-.4,.4);}
 pg.setAttribute('position',new THREE.BufferAttribute(pa,3));const pm=new THREE.PointsMaterial({map:glowTex,color:0xe0c8ff,size:.9,transparent:true,opacity:.95,blending:THREE.AdditiveBlending,depthWrite:false,sizeAttenuation:true,fog:false});
 const spk=new THREE.Points(pg,pm);g.add(spk);
 /* 흡인 범위 링 */
 const rr=new THREE.Line(G53.circ,G53.dash.clone());rr.computeLineDistances();rr.visible=false;g.add(rr);
 const gl=glow(col,5,.38,true);g.add(gl);g.position.set(x,y,-2);scene.add(g);
 const teth=[];for(let i=0;i<6;i++){const lg=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(),new THREE.Vector3()]);const ln=new THREE.Line(lg,G53.tetherMat);ln.visible=false;ln.frustumCulled=false;scene.add(ln);teth.push(ln);}
 wells.push({g,rg,rg2:disk,disk,disk2,rim,hole,spk,st,pa,rr,gl,teth,ph:0,t:0,R:o.R,dps:o.dps,boom:o.boom,sc:o.sc||1,heal:o.heal,col,stopZ:o.stopZ||-36,imp:0});SFX.grav(x);};
function g53free(w){scene.remove(w.g);w.teth.forEach(l=>{scene.remove(l);l.geometry.dispose();});w.spk.geometry.dispose();w.spk.material.dispose();w.rim.material.dispose();w.rr.material.dispose();w.rg.material.dispose();}
updateWells=function(d){for(let i=wells.length-1;i>=0;i--){const w=wells[i],p=w.g.position;if(!w.spk){/* 다른 모듈이 만든 구식 우물 */continue;}w.t+=d;
  w.disk.rotation.z+=d*7;w.disk2.rotation.z-=d*9;w.rg.rotation.z+=d*5;w.rg.rotation.x=Math.sin(w.t*2)*.5;
  /* 나선 낙하 입자 */
  {const R=w.R*(w.ph===1?1.6:.8),pa=w.pa,st=w.st;for(let k=0;k<N53;k++){let a=st[k*3],r=st[k*3+1];r-=d*(.35+(1-r)*1.2);a+=d*(2.5+(1-r)*9);if(r<.06){r=1;a=rnd(0,TAU);st[k*3+2]=rnd(-.4,.4);}st[k*3]=a;st[k*3+1]=r;
    pa[k*3]=Math.cos(a)*r*R;pa[k*3+1]=Math.sin(a)*r*R*.8;pa[k*3+2]=st[k*3+2]*r*R*.5;}w.spk.geometry.attributes.position.needsUpdate=true;}
  if(w.ph===0){p.z-=58*d;w.g.scale.setScalar(w.sc*(.6+w.t*.6));if(Math.random()<.7)sparks.spawn(p.x+rnd(-.4,.4),p.y+rnd(-.4,.4),p.z+1,rnd(-1,1),rnd(-1,1),14,.55,.4,1.3,.45,.9,0);
   if(p.z<=w.stopZ||w.t>1){w.ph=1;w.t=0;ring(p.x,p.y,p.z,w.R/4,w.col,.5);w.rr.visible=true;w.rr.scale.setScalar(w.R*1.7/(w.sc*1.4));SFX.gravOpen&&SFX.gravOpen(p.x);}}
  else if(w.ph===1){const k=Math.min(1,w.t/.3);w.g.scale.setScalar(w.sc*(1.4+k*.4+Math.sin(w.t*20)*.05));w.gl.scale.setScalar(w.R*1.35);w.gl.material.opacity=.3+Math.sin(w.t*14)*.1;
   w.rr.material.opacity=.35+Math.sin(w.t*9)*.2;w.rr.rotation.z+=d*.8;w.rim.material.uniforms.k.value=1+Math.sin(w.t*18)*.3;
   for(let s=0;s<3;s++){const a=rnd(0,TAU),r=w.R*rnd(.9,1.6);sparks.spawn(p.x+Math.cos(a)*r,p.y+Math.sin(a)*r,p.z+rnd(-1,1),-Math.cos(a)*r*2-Math.sin(a)*7,-Math.sin(a)*r*2+Math.cos(a)*7,0,.7,.45,1.6,.6,.8,0);}
   let ti=0;
   for(const e of enemies){if(!e.alive||e.type==='frigate')continue;const dx=p.x-e.pos.x,dy=p.y-e.pos.y,dz=p.z-e.pos.z,dd=Math.hypot(dx,dy,dz);if(dd<w.R*1.7&&dd>.5){const f=Math.min(1,d*2.2);e.pos.x+=dx*f;e.pos.y+=dy*f;e.pos.z+=dz*f*.6;e.x0=e.pos.x;e.y0=e.pos.y;
     if(ti<6){const ln=w.teth[ti++];ln.visible=true;const ar=ln.geometry.attributes.position.array;ar[0]=p.x;ar[1]=p.y;ar[2]=p.z;ar[3]=e.pos.x;ar[4]=e.pos.y;ar[5]=e.pos.z;ln.geometry.attributes.position.needsUpdate=true;}}}
   for(;ti<6;ti++)w.teth[ti].visible=false;
   for(const b of ebs){if(!b.on)continue;const q=b.s.position,dd=q.distanceTo(p);if(dd<w.R*1.4){q.lerp(p,Math.min(1,d*4));if(dd<1.4){b.on=false;b.s.visible=false;sparks.spawn(q.x,q.y,q.z,0,0,0,.3,.3,1.6,.8,1,0);if(w.heal&&P.alive)P.shield=Math.min(P.maxShield,P.shield+.6);}}}
   {const ins=targetsList().filter(t=>tpos(t).distanceTo(p)<w.R+t.r),f=1/Math.sqrt(Math.max(1,ins.length));for(const t of ins){const q=tpos(t);damageTarget(t,w.dps*d*f,q.x,q.y,q.z,true);}}
   if(w.t>2.2){w.ph=3;w.t=0;w.teth.forEach(l=>l.visible=false);w.rr.visible=false;SFX.gravImplode&&SFX.gravImplode(p.x);}}
  else if(w.ph===3){/* 내파 */const k=Math.min(1,w.t/.22);w.g.scale.setScalar(w.sc*1.8*(1-k*.9));w.gl.scale.setScalar(w.R*(2-k*1.6));w.rim.material.uniforms.k.value=1+k*4;w.hole.scale.setScalar(.75*(1+k*.6));
   for(let s=0;s<4;s++){const a=rnd(0,TAU),r=w.R*rnd(1.4,2.4);sparks.spawn(p.x+Math.cos(a)*r,p.y+Math.sin(a)*r,p.z,-Math.cos(a)*r*5,-Math.sin(a)*r*5,0,.25,.4,1.6,.7,.95,0);}
   if(k>=1){w.ph=2;explode(p.x,p.y,p.z,3.5+w.sc*1.5,[.75,.45,1.4],w.col);flare(p.x,p.y,p.z,46*w.sc,0xffffff,.35);flare(p.x,p.y,p.z,70*w.sc,w.col,.6);
    for(let k2=0;k2<3;k2++)ring(p.x,p.y,p.z,(w.R+2+k2*2.5)/5,k2%2?0xffffff:w.col,.5+k2*.15);ring(p.x,p.y,p.z,(w.R+3)/5,w.col,.7,true);
    for(let s=0;s<28;s++){const a=s/28*TAU;sparks.spawn(p.x,p.y,p.z,Math.cos(a)*22,Math.sin(a)*22,rnd(-4,4),.9,.5,1.5,.6,.9,0);}
    shake(.9*w.sc);caKick=Math.max(caKick,.012);flash(.25);
    {const ins=targetsList().filter(t=>tpos(t).distanceTo(p)<w.R+2+t.r),f=1/Math.sqrt(Math.max(1,ins.length));for(const t of ins){const q=tpos(t);damageTarget(t,w.boom*f,q.x,q.y,q.z);}}g53free(w);wells.splice(i,1);}}}};
/* 사운드: 전개·내파 */
Object.assign(SFX,{
 gravOpen(x){if(!AU.ctx)return;const t=AU.ctx.currentTime,p=panX(x);vo('sine',60,38,1.2,.14,{at:t,atk:.08,pan:p,must:true});nz(1,.05,200,1200,'bandpass',{at:t,q:2,atk:.5,pan:p,rev:.6,must:true});},
 gravImplode(x){if(!AU.ctx)return;const t=AU.ctx.currentTime,p=panX(x);nz(.24,.1,600,5000,'bandpass',{at:t,q:1.5,atk:.2,pan:p,must:true});vo('sine',200,900,.24,.05,{at:t,atk:.15,pan:p,must:true});
  vo('sine',120,24,.9,.4,{at:t+.22,atk:.012,pan:p,must:true});nz(.7,.22,2500,120,'lowpass',{at:t+.22,pan:p,rev:.9,must:true});nz(.3,.1,400,7000,'bandpass',{at:t+.3,q:1,atk:.03,rev:.7,must:true});},
});
Object.assign(SFX_PRI,{gravOpen:3,gravImplode:3});
for(const k of['gravOpen','gravImplode']){const f=SFX[k],pr=SFX_PRI[k];const w=function(){const p=A17.cur;A17.cur=pr;try{return f.apply(this,arguments);}finally{A17.cur=p;}};w.__p=1;SFX[k]=w;}
