/* v32.6 네온 도시 한글 간판 강화
   - 서울 밤거리처럼: 세로 간판(네온관·라이트박스·전구 테두리), 층마다 다른 가게가 붙은 "간판 벽", 두 줄 옥상 간판
   - 미래 도시 상호(궤도치킨, 양자PC방, 중력노래방…)로 SF 분위기
   - 글꼴(Black Han Sans)이 늦게 오면 다시 그림 */
(function(){
if(typeof THREE==='undefined')return;
const F='"Black Han Sans","Noto Sans KR",sans-serif',FL='"Chakra Petch","Noto Sans KR",sans-serif';
const rr=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();};
const mix=(a,b,t)=>{const A=new THREE.Color(a),B=new THREE.Color(b);return '#'+A.lerp(B,t).getHexString();};
/* 한 글자씩 세로로, 영문/숫자 묶음은 한 칸으로 */
const cells=s=>{const o=[];let buf='';for(const ch of s){if(/[A-Za-z0-9+]/.test(ch)){buf+=ch;continue;}if(buf){o.push(buf);buf='';}if(ch!==' ')o.push(ch);}if(buf)o.push(buf);return o;};
/* 네온관 글씨: 색 번짐 두 겹 + 흰 심 */
function tube(g,t,x,y,col,size,maxW){g.font=`${size}px ${F}`;for(const [b,a] of [[size*.55,.9],[size*.22,1]]){g.shadowColor=col;g.shadowBlur=b;g.globalAlpha=a;g.fillStyle=col;g.fillText(t,x,y,maxW);}
 g.shadowBlur=size*.08;g.shadowColor='#fff';g.globalAlpha=.92;g.fillStyle=mix(col,'#ffffff',.72);g.fillText(t,x,y,maxW);g.globalAlpha=1;g.shadowBlur=0;}

/* ---------- 세로 간판 192×768 ---------- */
const VS=[
 ['궤도치킨','#ff5a40','box','ORBIT CHICKEN','24H'],['중력노래방','#ff3ad0','bulb','GRAVITY KARAOKE','B1'],['양자PC방','#30e8ff','tube','QUANTUM PC','3F'],
 ['우주포차','#ffd040','box','SPACE POCHA','1F'],['의체수리','#5aff8a','tube','CYBER CLINIC','5F'],['복제약국','#5aff8a','box','PHARMACY','+'],
 ['은하떡볶이','#ff5a40','bulb','GALAXY TTEOK','1F'],['기억전당포','#ffd040','tube','MEMORY PAWN','2F'],['성간호프','#ff8a30','box','STELLAR HOF','2F'],
 ['심야라멘','#ff5a40','tube','RAMEN 24','1F'],['클럽노바','#ff3ad0','bulb','CLUB NOVA','B2'],['호텔은하','#ffd040','box','HOTEL GALAXY','★'],
 ['무중력사우나','#30e8ff','box','ZERO-G SAUNA','7F'],['電脳街','#b070ff','tube','CYBER ST.',''],['宇宙港','#5aff8a','tube','SPACEPORT','']];
const VW=192,VH=768;
function drawV(c,[txt,col,sty,en,tag]){const g=c.getContext('2d');g.clearRect(0,0,VW,VH);g.textAlign='center';g.textBaseline='middle';
 const dark=mix(col,'#000000',.86),deep=mix(col,'#000000',.55);
 /* 판 */
 if(sty==='box'){const gr=g.createLinearGradient(0,0,0,VH);gr.addColorStop(0,mix(col,'#ffffff',.18));gr.addColorStop(.5,col);gr.addColorStop(1,deep);rr(g,10,10,VW-20,VH-20,14);g.fillStyle=gr;g.fill();
  g.globalAlpha=.25;g.fillStyle='#fff';rr(g,18,18,(VW-36)*.42,VH-36,10);g.fill();g.globalAlpha=1;
  g.lineWidth=5;g.strokeStyle='rgba(255,255,255,.85)';rr(g,22,22,VW-44,VH-44,10);g.stroke();}
 else{rr(g,10,10,VW-20,VH-20,14);g.fillStyle='rgba(6,4,16,.82)';g.fill();g.lineWidth=3;g.strokeStyle=mix(col,'#000000',.4);g.stroke();
  g.fillStyle=dark;for(let y=26;y<VH-26;y+=6){g.globalAlpha=.25;g.fillRect(16,y,VW-32,2);}g.globalAlpha=1;
  if(sty==='tube'){g.shadowColor=col;g.shadowBlur=18;g.strokeStyle=col;g.lineWidth=4;rr(g,22,22,VW-44,VH-44,12);g.stroke();g.lineWidth=1.6;g.strokeStyle='#fff';g.stroke();g.shadowBlur=0;}
  else{/* 전구 테두리 */const pts=[];for(let x=28;x<=VW-28;x+=20){pts.push([x,26],[x,VH-26]);}for(let y=46;y<VH-36;y+=20){pts.push([26,y],[VW-26,y]);}
   for(const [x,y] of pts){g.shadowColor=col;g.shadowBlur=10;g.fillStyle=col;g.beginPath();g.arc(x,y,5,0,7);g.fill();g.shadowBlur=0;g.fillStyle='#fff';g.beginPath();g.arc(x,y,2.2,0,7);g.fill();}}}
 /* 위쪽 층 표시 */
 let top=58;if(tag){g.font=`700 30px ${FL}`;if(sty==='box'){g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.arc(VW/2,top+4,26,0,7);g.fill();g.fillStyle='#fff';}else{g.fillStyle=col;g.shadowColor=col;g.shadowBlur=12;g.beginPath();g.arc(VW/2,top+4,26,0,7);g.lineWidth=3;g.strokeStyle=col;g.stroke();g.shadowBlur=0;g.fillStyle='#fff';}
  g.fillText(tag,VW/2,top+5);top+=44;}
 /* 글자 */
 const cs=cells(txt),bot=VH-92,avail=bot-top,fs=Math.min(120,avail/cs.length/1.08),y0=top+(avail-cs.length*fs*1.08)/2+fs*.56;
 cs.forEach((s,i)=>{const sz=/^[A-Za-z0-9+]+$/.test(s)?fs*(s.length>1?.78:.9):fs,y=y0+i*fs*1.08;
  if(sty==='box'){g.font=`${sz}px ${F}`;g.fillStyle='rgba(0,0,0,.35)';g.fillText(s,VW/2+4,y+5,VW-56);g.fillStyle='#fff';g.shadowColor='#fff';g.shadowBlur=8;g.fillText(s,VW/2,y,VW-56);g.shadowBlur=0;}
  else tube(g,s,VW/2,y,col,sz,VW-56);});
 /* 아래 영문 */
 g.font=`700 19px ${FL}`;if(sty==='box'){g.fillStyle='rgba(0,0,0,.4)';rr(g,26,bot+14,VW-52,40,8);g.fill();g.fillStyle='#fff';}else{g.fillStyle=mix(col,'#ffffff',.5);}
 g.fillText(en,VW/2,bot+35,VW-60);}

/* ---------- 간판 벽(층마다 가게) 256×640 ---------- */
const FLOORS=['양자 PC방','중력 노래방','의체 클리닉','반중력 필라테스','우주 포차','궤도 치킨','복제 약국','기억 전당포','24시 로봇수리','성간 호프','은하 떡볶이','심야 라멘','무중력 사우나','홀로 당구장','클론 미용실','외계어 학원','안드로이드 세탁소','별빛 만화방','광속 퀵서비스','합성 국밥','워프 여행사','위성 부동산','신경망 안과','반물질 주유소'];
const FCOL=['#ff3ad0','#30e8ff','#ffd040','#5aff8a','#ff5a40','#b070ff','#ff8a30','#ffffff'];
const SW=256,SH=640;
function drawW(c,seed){const g=c.getContext('2d');let s=seed*9301+49297;const R=()=>{s=(s*9301+49297)%233280;return s/233280;};
 g.clearRect(0,0,SW,SH);g.textBaseline='middle';const n=5+Math.floor(R()*2),bh=(SH-8)/n;
 for(let i=0;i<n;i++){const y=4+i*bh,col=FCOL[Math.floor(R()*FCOL.length)],name=FLOORS[Math.floor(R()*FLOORS.length)],fl=(n-i)+'F',lit=R();
  const sty=R()<.5?'box':'tube',h=bh-8;
  if(sty==='box'){const gr=g.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,mix(col,'#ffffff',.25));gr.addColorStop(1,mix(col,'#000000',.35));g.fillStyle=gr;rr(g,4,y+4,SW-8,h,6);g.fill();
   g.fillStyle='rgba(255,255,255,.18)';g.fillRect(8,y+8,SW-16,h*.32);
   g.fillStyle='rgba(0,0,0,.4)';g.fillRect(10,y+10,48,h-12);g.fillStyle='#fff';g.font=`700 24px ${FL}`;g.textAlign='center';g.fillText(fl,34,y+4+h/2);
   g.textAlign='left';g.font=`${Math.min(50,h*.58)}px ${F}`;g.fillStyle=col==='#ffffff'?'#202030':'#fff';g.fillText(name,68,y+4+h/2,SW-80);}
  else{g.fillStyle='rgba(6,4,16,.88)';rr(g,4,y+4,SW-8,h,6);g.fill();g.shadowColor=col;g.shadowBlur=10;g.strokeStyle=col;g.lineWidth=2.5;rr(g,9,y+9,SW-18,h-10,5);g.stroke();g.shadowBlur=0;
   g.textAlign='center';g.font=`700 22px ${FL}`;g.fillStyle=mix(col,'#ffffff',.4);g.fillText(fl,34,y+4+h/2);
   g.textAlign='left';tube(g,name,66,y+4+h/2,col,Math.min(46,h*.54),SW-80);}
  if(lit<.12){g.fillStyle='rgba(0,0,0,.62)';rr(g,4,y+4,SW-8,h,6);g.fill();} /* 불 꺼진 층 */}}

/* ---------- 옥상 두 줄 간판 512×192 ---------- */
const ROOF=[['오버드라이브','OVERDRIVE','#ff3ad0'],['네오서울','NEO//SEOUL','#30e8ff'],['아마다 함대','ARMADA FLEET','#ffd040'],['24시 영업','OPEN 24H','#ff5060'],['초광속','HYPER DRIVE','#30e8ff'],['하이퍼넷','HYPER-NET','#b070ff'],['무중력','ZERO G','#5aff8a'],['노바','NOVA','#ff8a30']];
function drawR(c,[ko,en,col]){const g=c.getContext('2d'),W=c.width,H=c.height;g.clearRect(0,0,W,H);g.textAlign='center';g.textBaseline='middle';
 rr(g,6,6,W-12,H-12,16);g.fillStyle='rgba(6,4,16,.8)';g.fill();g.shadowColor=col;g.shadowBlur=20;g.strokeStyle=col;g.lineWidth=5;g.stroke();g.lineWidth=1.5;g.strokeStyle='#fff';g.stroke();g.shadowBlur=0;
 tube(g,ko,W/2,H*.43,col,96,W-60);g.font=`700 30px ${FL}`;g.fillStyle=mix(col,'#ffffff',.55);g.fillText(en.split('').join(' '),W/2,H*.82,W-80);}

/* ---------- 광고판 512×288 ---------- */
const AD=[['노바 콜라','NOVA COLA · 상쾌함은 광속으로','#ff2a6a','#ffb030'],['하이퍼넷 9G','도시 전체가 연결된다','#1a4aff','#30e8ff'],['은하철도','3분마다 출발 · 다음 역 달','#6a2aff','#ff3ad0'],['조종사 모집','ARMADA · 함대가 당신을 부른다','#0a8a6a','#b0ff60'],['무중력 택시','어디든 90초 · ZERO-G TAXI','#ff7a1a','#ffe060'],['합성 라멘','24시 · SYNTH RAMEN','#c01a4a','#ff8a60']];
function drawA(c,[big,sub,c1,c2]){const g=c.getContext('2d'),W=c.width,H=c.height;const gr=g.createLinearGradient(0,0,W,H);gr.addColorStop(0,c1);gr.addColorStop(1,c2);g.fillStyle=gr;g.fillRect(0,0,W,H);
 g.globalAlpha=.18;g.fillStyle='#fff';for(let i=0;i<6;i++){g.beginPath();g.arc(W*.78,H*.3,30+i*34,0,7);g.lineWidth=2;g.strokeStyle='#fff';g.stroke();}g.globalAlpha=1;
 g.fillStyle='rgba(0,0,0,.25)';g.fillRect(0,H-70,W,70);
 g.textBaseline='middle';g.textAlign='left';g.font=`104px ${F}`;g.fillStyle='rgba(0,0,0,.3)';g.fillText(big,32,122,W-60);g.fillStyle='#fff';g.shadowColor='#fff';g.shadowBlur=16;g.fillText(big,26,116,W-60);g.shadowBlur=0;
 g.font=`32px ${F}`;g.globalAlpha=.95;g.fillText(sub,28,H-35,W-120);g.globalAlpha=1;
 g.fillStyle='rgba(255,255,255,.9)';rr(g,W-92,14,76,32,6);g.fill();g.fillStyle=c1;g.font=`700 20px ${FL}`;g.textAlign='center';g.fillText('광고 AD',W-54,31);
 g.globalAlpha=.1;g.fillStyle='#000';for(let y=0;y<H;y+=4)g.fillRect(0,y,W,1.5);g.globalAlpha=1;}

/* ---------- 텍스처·재질 ---------- */
const mk=(w,h,fn,arg)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c,arg);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return {c,t,fn,arg};};
const ALL=[];
const plate=(t)=>new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,side:THREE.DoubleSide,fog:false,toneMapped:false});
/* 세로 간판: 기존 재질 배열을 새 간판으로 교체 */
if(typeof CT_VS!=='undefined'){const nv=VS.map(v=>{const o=mk(VW,VH,drawV,v);ALL.push(o);return plate(o.t);});
 for(let i=0;i<CT_VS.length;i++){const m=CT_VS[i],n=nv[i%nv.length];m.map=n.map;m.blending=THREE.NormalBlending;m.color.set(0xffffff);m.toneMapped=false;m.needsUpdate=true;}
 for(let i=CT_VS.length;i<nv.length;i++)CT_VS.push(nv[i]);}
if(typeof CT_AD!=='undefined')CT_AD.forEach((m,i)=>{const o=mk(512,288,drawA,AD[i%AD.length]);ALL.push(o);m.map=o.t;m.needsUpdate=true;});
if(typeof NE_SIGN_M!=='undefined')NE_SIGN_M.forEach((m,i)=>{const o=mk(512,192,drawR,ROOF[i%ROOF.length]);ALL.push(o);m.map=o.t;m.blending=THREE.NormalBlending;m.color.set(0xffffff);m.toneMapped=false;m.needsUpdate=true;});
const SWM=[];for(let k=0;k<8;k++){const o=mk(SW,SH,drawW,k+1);ALL.push(o);SWM.push(plate(o.t));}
const swGeo=new THREE.PlaneGeometry(1,2.5);

/* 건물 앞면에 간판 벽 붙이기(낮은~중간 건물) */
if(typeof neTowerSet==='function'){const _ts=neTowerSet;neTowerSet=function(T,z){_ts.apply(this,arguments);try{
  if(typeof SECTORS==='undefined')return;if(!T.sw){T.sw=new THREE.Mesh(swGeo,SWM[0]);T.g.add(T.sw);}
  const w=T.body.scale.x,dd=T.body.scale.z,h=T.h||T.body.scale.y,on=h>10&&Math.random()<.78;T.sw.visible=on;if(!on)return;
  T.sw.material=SWM[Math.floor(Math.random()*SWM.length)];const sw=Math.min(dd*.62,7.5),sh=Math.min(sw*2.5,h*.8);T.sw.scale.set(sw,sh/2.5,1);
  const gy=T.g.position.y||0,cy=Math.min(Math.max(-4+Math.random()*14-gy,sh/2+.6),Math.max(sh/2+.6,h-sh/2-1));T.sw.position.set(-T.side*(w/2+.08),cy,(Math.random()<.5?-1:1)*Math.max(0,dd/2-sw/2-.4)*.6);T.sw.rotation.set(0,T.side<0?PI/2:-PI/2,0);
  if(T.vs&&T.vs.visible&&Math.abs(T.vs.position.z-T.sw.position.z)<sw*.5+2&&Math.abs(T.vs.position.y-cy)<sh/2+8)T.vs.position.y=cy+sh/2+9<T.h-6?cy+sh/2+9:Math.max(8,cy-sh/2-9);}catch(e){}};
 try{if(typeof NE!=='undefined'&&NE.towers)for(const T of NE.towers)neTowerSet(T,T.g.position.z);}catch(e){}}

/* 간판 벽 불빛 일렁임(한 장씩 번갈아) */
if(typeof extUpdate==='function'){const _eu=extUpdate;extUpdate=function(d){const r=_eu.apply(this,arguments);try{const t=performance.now()/1000;for(let i=0;i<SWM.length;i++){const f=Math.sin(t*19+i*3)>.7&&Math.sin(t*.9+i)>.96;SWM[i].opacity=f?.55:1;}}catch(e){}return r;};}

/* 글꼴이 늦게 도착하면 다시 그림 */
const redraw=()=>{for(const o of ALL){try{o.fn(o.c,o.arg);o.t.needsUpdate=true;}catch(e){}}};
try{if(document.fonts){Promise.all([document.fonts.load(`80px "Black Han Sans"`,'궤도치킨'),document.fonts.load(`700 30px "Chakra Petch"`,'3F')]).then(redraw).catch(()=>{});document.fonts.addEventListener&&document.fonts.addEventListener('loadingdone',redraw);}}catch(e){}
window.__neon165={VS,FLOORS,redraw};
})();
