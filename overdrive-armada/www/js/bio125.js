/* v27.1 — 생체 성운을 살아 있는 성운처럼
   · 양옆 촉수 군락: 꿈틀거리며 휘고(그래픽 카드에서 정점 이동), 심장 박동처럼 빛이 앞쪽으로 번져 옴
   · 배경 「살아 있는 막」: 혈관 무늬가 천천히 흐르고 두 번 뛰는 박동(쿵-쿵)에 맞춰 밝아짐
     (처음 생체 성운에 들어갈 때 작은 무늬 그림을 한 번만 만들어 두고, 매 프레임은 그림 두 번 읽기만 함)
   · 해파리: 박동에 맞춰 몸통 빛이 숨 쉬듯 밝아짐
   · 성능: 프레임마다 CPU가 하는 일은 시간 값 하나 넘기는 것뿐. 저사양 단계에서는 막 효과를 약하게. */
'use strict';
const BIO5={U:{uT:{value:0},uHB:{value:0}},on:false,mem:null,tex:null};
function bio5HB(t){const a=t*1.05%1;return Math.pow(Math.max(0,1-a*5.5),2)+.6*Math.pow(Math.max(0,1-Math.abs(a-.24)*7),2);}
function bio5Mat(src){const m=src.clone();m.customProgramCacheKey=()=>'bio5';
 m.onBeforeCompile=sh=>{sh.uniforms.uT=BIO5.U.uT;sh.uniforms.uHB=BIO5.U.uHB;
  sh.vertexShader='uniform float uT;\nvarying float vBz;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   vec4 bwp=modelMatrix*vec4(transformed,1.0);float ba=.18+abs(transformed.y)*.055;
   transformed.x+=sin(bwp.y*.42+uT*1.55+bwp.z*.085)*ba;transformed.z+=cos(bwp.y*.36+uT*1.2+bwp.x*.07)*ba*.8;
   transformed.y+=sin(bwp.x*.2+uT*.9)*ba*.25;vBz=bwp.z;`);
  sh.fragmentShader='uniform float uT;uniform float uHB;\nvarying float vBz;\n'+sh.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
   float bw=pow(.5+.5*sin(uT*2.6-vBz*.055),4.);totalEmissiveRadiance*=.62+.9*bw+.55*uHB;`);};
 return m;}
/* 촉수 군락에 전용 재질 입히기 */
try{const map=new Map();for(const m of bioMods)m.traverse(o=>{if(!o.isMesh||!o.material||Array.isArray(o.material))return;let c=map.get(o.material);if(!c){c=bio5Mat(o.material);map.set(o.material,c);}o.material=c;});}catch(e){}
/* 해파리 몸통도 박동에 맞춰 */
try{for(const j of jellies){const b=j.children[0];if(b&&b.material)b.userData.op0=b.material.opacity;}}catch(e){}
/* ---------- 살아 있는 막 ---------- */
function bio5Tex(){const N=256,c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d'),img=g.createImageData(N,N),D=img.data;
 const P=new Uint8Array(512);for(let i=0;i<256;i++)P[i]=i;for(let i=255;i>0;i--){const j=(Math.random()*(i+1))|0;[P[i],P[j]]=[P[j],P[i]];}for(let i=0;i<256;i++)P[i+256]=P[i];
 const G=new Float32Array(512);for(let i=0;i<512;i++)G[i]=Math.random();
 const vn=(x,y,per)=>{const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);const h=(a,b)=>G[P[(P[((a%per)+per)%per]+((b%per)+per)%per)&255]];
  const a=h(xi,yi),b=h(xi+1,yi),c2=h(xi,yi+1),d=h(xi+1,yi+1);return a+(b-a)*u+(c2-a)*v+(a-b-c2+d)*u*v;};
 const fbm=(x,y,o)=>{let s=0,a=.5,f=1;for(let k=0;k<o;k++){s+=a*vn(x*f,y*f,8*f);a*=.5;f*=2;}return s;};
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const u=x/N*8,v=y/N*8;const wx=fbm(u+3.1,v+1.7,3)*2.2,wy=fbm(u-2.3,v+4.9,3)*2.2;const n=fbm(u+wx,v+wy,4);
  const vein=Math.max(0,1-Math.abs(n-.5)*14),cell=fbm(u*1.6+wy,v*1.6+wx,3);const i=(y*N+x)*4;
  D[i]=Math.min(255,vein*255);D[i+1]=Math.min(255,Math.pow(cell,1.6)*255);D[i+2]=Math.min(255,Math.pow(Math.max(0,1-Math.abs(n-.5)*5),2)*255);D[i+3]=255;}
 g.putImageData(img,0,0);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.minFilter=THREE.LinearMipmapLinearFilter;t.anisotropy=1;return t;}
function bio5Mem(){if(BIO5.mem)return BIO5.mem;BIO5.tex=bio5Tex();
 const mat=new THREE.ShaderMaterial({uniforms:{tV:{value:BIO5.tex},uT:BIO5.U.uT,uHB:BIO5.U.uHB,uRes:{value:new THREE.Vector2(1,1)},uOff:{value:new THREE.Vector2()},uI:{value:1}},
  vertexShader:'varying vec2 vS;void main(){vS=position.xy;gl_Position=vec4(position.xy,.9999,1.);}',
  fragmentShader:`uniform sampler2D tV;uniform float uT,uHB,uI;uniform vec2 uRes,uOff;varying vec2 vS;
   void main(){vec2 p=vec2(vS.x*uRes.x/uRes.y,vS.y)*.55+uOff;
    vec4 a=texture2D(tV,p+vec2(uT*.006,uT*.0035));vec4 b=texture2D(tV,p*1.6+a.rb*.12-vec2(uT*.004,-uT*.002));
    float vein=pow(max(a.r*.8,b.r*.6),2.4),flow=pow(.5+.5*sin(uT*1.7-a.b*9.+p.y*3.),3.);
    float edge=smoothstep(.3,1.25,length(vS*vec2(.72,1.)));
    vec3 c=vec3(.15,.95,.75)*vein*(.3+.7*flow)+vec3(.85,.22,.7)*pow(b.g,3.)*.16+vec3(.35,.5,1.)*pow(a.b,2.)*.06;
    c*=(.5+1.1*uHB)*uI*(.12+.88*edge)*.38;gl_FragColor=vec4(c,1.);}`,
  transparent:true,depthWrite:false,depthTest:true,blending:THREE.AdditiveBlending,fog:false});
 const m=new THREE.Mesh(new THREE.PlaneGeometry(2,2),mat);m.frustumCulled=false;m.renderOrder=-20;m.visible=false;scene.add(m);return BIO5.mem=m;}
{const _as=applySector;applySector=function(sc){const r=_as.apply(this,arguments);try{const on=bioG.visible;BIO5.on=on;if(on)bio5Mem();if(BIO5.mem)BIO5.mem.visible=on;}catch(e){}return r;};}
{const _e=envUpdate;envUpdate=function(d,spd,play){_e.apply(this,arguments);if(!BIO5.on||!bioG.visible){if(BIO5.mem&&BIO5.mem.visible&&!bioG.visible)BIO5.mem.visible=false;return;}
  const t=clock;BIO5.U.uT.value=t;const hb=bio5HB(t);BIO5.U.uHB.value=hb;
  const M=BIO5.mem;if(M){M.visible=true;const u=M.material.uniforms;R.getSize(u.uRes.value);u.uOff.value.set(cam.rotation.y*-.35+cam.position.x*.002,cam.rotation.x*.35+cam.position.y*.002);u.uI.value=(typeof PF80!=='undefined'&&PF80.lv>=3)?.55:1;}
  for(const j of jellies){const b=j.children[0];if(b&&b.userData.op0!=null)b.material.opacity=b.userData.op0*(.75+.9*hb);}};}
window.__armada&&(window.__armada.bio5=BIO5);
