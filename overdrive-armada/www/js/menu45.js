/* 오버드라이브 아마다 v18.9 — 메뉴 재구성 · 격납고 쇼룸 · 무기 일러스트 · 영구 강화 +5단계
   · 타이틀: 아이콘 타일 3×2 + 한 줄 기록 → 스크롤 없이 한 화면
   · 격납고: 큰 미리보기(실제 3D 렌더) + 정보 패널 + 가로 썸네일 스트립 — 아래로 길게 내려가지 않음
   · 영구 강화: 크레딧/크리스탈 분리 타일 그리드 · 각 강화 +5단계 (가격은 단계마다 2배) */
'use strict';
/* ================= 영구 강화 +5단계 ================= */
const UP_EXT_SKIP=new Set(['revive','wingMis','wingInt','wingRegen']);
UPG.forEach(u=>{if(UP_EXT_SKIP.has(u.k)||u.ext5)return;u.ext5=true;const m0=u.max,d0=u.d;u.max=m0+5;
 if(u.k==='power')u.d=l=>l<=m0?d0(l):`${d0(m0)} · 화력 +${(l-m0)*5}%`;
 else if(u.k==='wingCap')u.d=l=>`최대 호위기 ${20+Math.min(l,m0)*2+Math.max(0,l-m0)}기`;});
const POW0=5;
{const _nr=newRun;newRun=function(){const p=save.up.power;save.up.power=Math.min(p,POW0);try{_nr.apply(this,arguments);}finally{save.up.power=p;}};}
{const _dt=damageTarget;damageTarget=function(t,dmg){const x=(save.up.power||0)-POW0;if(x>0&&state==='play')arguments[1]=dmg*(1+.05*x);return _dt.apply(this,arguments);};}

/* ================= 무기 일러스트 (일반·크리스탈 공용) ================= */
function weaponArtHD(k){const key='wpHD:'+k;if(THUMB.cache[key])return THUMB.cache[key];const W=480,H=300,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
 const w=WEAPONS[k]||{},col=w.col||'#7ff6ff',prem=!!w.prem;const rnd2=(()=>{let s=0;for(const ch of k)s=(s*31+ch.charCodeAt(0))>>>0;return()=>(s=(s*1664525+1013904223)>>>0)/4294967296;})();
 const bg=g.createLinearGradient(0,0,W,H);bg.addColorStop(0,prem?'#1a1238':'#0b1830');bg.addColorStop(1,prem?'#07040f':'#03070f');g.fillStyle=bg;g.fillRect(0,0,W,H);
 const rg=g.createRadialGradient(W*.58,H*.5,10,W*.58,H*.5,W*.55);rg.addColorStop(0,col+'55');rg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=rg;g.fillRect(0,0,W,H);
 g.strokeStyle='rgba(140,200,255,.07)';g.lineWidth=1;const hs=22;for(let y=0;y<H+hs;y+=hs*.86)for(let x=((y/(hs*.86))%2?hs/2:0);x<W+hs;x+=hs){g.beginPath();for(let i=0;i<6;i++){const a=i/6*TAU+PI/6;g.lineTo(x+Math.cos(a)*hs*.5,y+Math.sin(a)*hs*.5);}g.closePath();g.stroke();}
 for(let i=0;i<40;i++){g.fillStyle=`rgba(255,255,255,${rnd2()*.5})`;g.fillRect(rnd2()*W,rnd2()*H,1.2,1.2);}
 g.save();g.globalCompositeOperation='lighter';g.lineCap='round';g.lineJoin='round';
 const neon=(draw,cc,wd)=>{for(const[bl,lw,a]of[[28,wd*3.2,.35],[12,wd*1.7,.7],[0,wd*.55,1]]){g.shadowColor=cc;g.shadowBlur=bl;g.globalAlpha=a;g.strokeStyle=a===1?'#ffffff':cc;g.fillStyle=a===1?'#ffffff':cc;g.lineWidth=lw;draw();}g.globalAlpha=1;g.shadowBlur=0;};
 const orb=(x,y,r,cc)=>{const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'#ffffff');gr.addColorStop(.25,cc);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,TAU);g.fill();};
 const L=(x0,y0,x1,y1)=>{g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();};const ox=70,oy=H/2;
 switch(k){
  case'blaster':for(let i=0;i<7;i++){const a=(i-3)*.13;for(let j=0;j<4;j++){const d=70+j*92,x=ox+Math.cos(a)*d,y=oy+Math.sin(a)*d;neon(()=>L(x,y,x+Math.cos(a)*40,y+Math.sin(a)*40),col,4);}}orb(ox,oy,46,col);break;
  case'laser':neon(()=>L(ox,oy,W+10,oy),col,14);for(const dy of[-46,46])neon(()=>L(ox+30,oy+dy,W+10,oy+dy),col,4);orb(ox,oy,60,col);for(let i=0;i<20;i++){const x=ox+rnd2()*(W-ox);orb(x,oy+(rnd2()-.5)*30,5,col);}break;
  case'plasma':for(const[x,y,r]of[[150,oy,46],[300,oy-40,30],[390,oy+50,22]]){orb(x,y,r*2.2,col);neon(()=>{g.beginPath();g.arc(x,y,r*1.1,0,TAU);g.stroke();},col,3);}break;
  case'rail':for(const dy of[-28,28])neon(()=>L(0,oy+dy,W,oy+dy),'#6aa8ff',3);neon(()=>L(ox,oy,W+20,oy),col,7);for(let i=0;i<9;i++){const x=ox+40+i*44;neon(()=>{g.beginPath();g.ellipse(x,oy,8,34,0,0,TAU);g.stroke();},col,2);}orb(ox,oy,50,col);break;
  case'arc':for(let b=0;b<4;b++){const pts=[[ox,oy]];let x=ox,y=oy;while(x<W-20){x+=26+rnd2()*30;y=oy+(rnd2()-.5)*(b?150:70);pts.push([x,y]);}neon(()=>{g.beginPath();pts.forEach(([a,c2],i)=>i?g.lineTo(a,c2):g.moveTo(a,c2));g.stroke();},col,b?2:4);}orb(ox,oy,44,col);break;
  case'wave':for(let i=0;i<5;i++)neon(()=>{g.beginPath();g.arc(ox-60+i*80,oy,120,-.62,.62);g.stroke();},col,9-i*1.4);break;
  case'inferno':for(let i=0;i<90;i++){const t=rnd2(),x=ox+t*(W-ox-20),y=oy+(rnd2()-.5)*t*190,r=(8+rnd2()*24)*(1-t*.5);orb(x,y,r,i%3?col:'#ffdd70');}break;
  case'graviton':{const cx=W*.56;for(let i=0;i<5;i++)neon(()=>{g.beginPath();g.ellipse(cx,oy,70+i*26,18+i*7,-.25,0,TAU);g.stroke();},col,2.2-i*.3);
   for(let i=0;i<60;i++){const a=rnd2()*TAU,d=60+rnd2()*170;orb(cx+Math.cos(a)*d,oy+Math.sin(a)*d*.45,2+rnd2()*3,col);}g.restore();g.save();g.fillStyle='#000';g.shadowColor=col;g.shadowBlur=40;g.beginPath();g.arc(cx,oy,46,0,TAU);g.fill();g.globalCompositeOperation='lighter';break;}
  case'prism':{const RC=['#ff5a7a','#ffa040','#fff060','#60ff9a','#50c8ff','#b070ff'];neon(()=>L(0,oy,210,oy),'#ffffff',5);
   RC.forEach((cc,i)=>neon(()=>L(230,oy,W+10,oy-125+i*50),cc,4));g.restore();g.save();g.shadowColor='#bff6ff';g.shadowBlur=30;const pg=g.createLinearGradient(190,oy-70,270,oy+70);pg.addColorStop(0,'rgba(230,255,255,.95)');pg.addColorStop(1,'rgba(150,170,255,.55)');g.fillStyle=pg;
   g.beginPath();g.moveTo(230,oy-78);g.lineTo(282,oy+48);g.lineTo(178,oy+48);g.closePath();g.fill();g.strokeStyle='#fff';g.lineWidth=2;g.stroke();g.globalCompositeOperation='lighter';break;}
  case'stellar':neon(()=>{g.beginPath();g.moveTo(ox,oy-5);g.lineTo(W-30,oy-2);g.lineTo(W-6,oy);g.lineTo(W-30,oy+2);g.lineTo(ox,oy+5);g.closePath();g.fill();},col,3);
   for(let i=0;i<46;i++){const x=ox+rnd2()*(W-ox),y=30+rnd2()*(H-60),r=1+rnd2()*3;orb(x,y,r*3,'#ffe6a0');}for(const dy of[-72,72])neon(()=>L(200,oy+dy,330,oy+dy),'#ffd870',3);break;
  default:neon(()=>L(ox,oy,W,oy),col,8);orb(ox,oy,46,col);}
 g.restore();
 const vg=g.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,W*.62);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.6)');g.fillStyle=vg;g.fillRect(0,0,W,H);
 g.strokeStyle=prem?'rgba(220,190,255,.8)':'rgba(140,220,255,.6)';g.lineWidth=3;const cb=(x,y,dx,dy)=>{g.beginPath();g.moveTo(x+dx*26,y);g.lineTo(x,y);g.lineTo(x,y+dy*26);g.stroke();};cb(10,10,1,1);cb(W-10,10,-1,1);cb(10,H-10,1,-1);cb(W-10,H-10,-1,-1);
 g.font='700 15px "Chakra Petch",monospace';g.fillStyle=prem?'rgba(230,210,255,.85)':'rgba(170,220,255,.75)';g.textAlign='right';g.fillText((prem?'◆ CRYSTAL · ':'')+k.toUpperCase(),W-22,H-20);
 return THUMB.cache[key]=c.toDataURL('image/png');}
wArt=weaponArtHD;if(typeof PREMIUM!=='undefined')PREMIUM.weaponArt=weaponArtHD;
function shipShot(k){return THUMB.get('frHD:'+k,()=>buildShip(k,4),{w:480,h:300,dir:[1,.45,-1.2]});}

/* ================= 타이틀 메뉴 ================= */
const TICON={btnHangar:'<path d="M3 20V9l9-5 9 5v11"/><path d="M7 20v-6h10v6"/><path d="M9 11h6"/>',btnMissions:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/>',
 btnHelp:'<rect x="2" y="7" width="20" height="10" rx="5"/><path d="M7 10v4M5 12h4"/><circle cx="16" cy="11" r="1"/><circle cx="18" cy="13" r="1"/>',btnAdBox:'<path d="M3 9h18v11H3z"/><path d="M2 6h20v3H2zM12 6v14"/><path d="M12 6c-2-4-6-3-5 0M12 6c2-4 6-3 5 0"/>',
 btnCodex:'<path d="M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z"/><path d="M20 4h-4a3 3 0 0 0-2 1"/><path d="M20 4v14h-6"/>',btnShop:'<path d="M12 2 20 8 12 22 4 8z"/><path d="M4 8h16M9 8l3 14 3-14"/>'};
{const st=document.createElement('style');st.textContent=`
#title .t-item .ic{width:26px;height:26px;stroke:currentColor;fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;color:#7fd8ff;filter:drop-shadow(0 0 6px rgba(100,210,255,.45))}
#title .t-item.ad .ic{color:#ffd27a}#title .t-item.shop .ic{color:#d4b8ff}
@media (max-width:760px){
 #title .t-mid{grid-template-columns:repeat(3,1fr)!important;gap:7px!important}
 #title .t-start{grid-column:1/4!important;height:56px!important}
 #title .t-item{grid-template-columns:1fr!important;justify-items:center;text-align:center;row-gap:5px;padding:11px 4px 10px!important;border-left-width:1px!important;border-top:2px solid rgba(111,216,255,.4)!important;border-radius:4px;background:linear-gradient(180deg,rgba(14,30,56,.82),rgba(4,10,24,.72))!important}
 #title .t-item em{display:none}#title .t-item .l{font-size:14px!important;letter-spacing:.02em}
 #title .t-item.shop{border-top-color:rgba(200,160,255,.75)!important}#title .t-item.ad{border-top-color:rgba(255,210,120,.6)!important}
 #title .t-item .dot{right:6px;top:5px}
 #title .t-rec{grid-template-columns:repeat(4,1fr)!important;padding:7px 10px!important}#title .t-rec span{font-size:8.5px!important;letter-spacing:.14em!important}#title .t-rec b{font-size:14px!important}
 #title .t-bot{gap:6px!important;padding-bottom:calc(2vh + 4px)!important}
 #title .t-util button{padding:7px 12px!important;font-size:12.5px!important}
 #title .t-ar{font-size:clamp(50px,15vw,78px)!important}#title .t-top{padding-top:calc(2vh + 34px)!important}#title .t-ko{margin-top:8px!important}#title .t-rule{margin-top:8px!important}
}
@media (max-width:760px) and (max-height:860px){#title .t-kicker{display:none!important}#title .t-top{padding-top:calc(1vh + 46px)!important}}
@media (max-width:760px) and (max-height:700px){#title .t-kicker,#title .t-rule{display:none!important}#title .t-ar{font-size:52px!important}#title .t-item .ic{width:22px;height:22px}#title .t-item{padding:8px 4px!important}}
/* ===== 격납고 쇼룸 ===== */
#hangar .panel{width:min(980px,96vw)!important;max-width:none!important;height:min(94vh,900px);display:flex;flex-direction:column;padding:16px 18px 14px!important;box-sizing:border-box}
#hangar .row{flex-wrap:nowrap!important;gap:10px}#hangar h2.t{margin:0!important;font-size:24px!important}
#hangar .wallet{display:flex;gap:6px;flex-wrap:nowrap;margin-left:auto!important}#hangar .wallet .chip{padding:5px 10px!important;font-size:13px!important;white-space:nowrap}
#hangar .tabs{margin:10px 0 8px!important}#hangar .tab{padding:9px 0!important}
#hgBody{flex:1;min-height:0;overflow:hidden!important;display:flex;flex-direction:column;gap:10px;padding:0!important;margin:0!important;max-height:none!important}
#hangar .foot{margin-top:10px!important}
.hgShow{flex:1;min-height:0;display:grid;grid-template-columns:1.25fr 1fr;gap:14px}
.hgPic{position:relative;border-radius:14px;overflow:hidden;background:radial-gradient(ellipse at 50% 62%,rgba(70,150,230,.38),rgba(3,8,20,.95) 70%);border:1px solid rgba(110,180,240,.28);min-height:0}
.hgPic.prem{background:radial-gradient(ellipse at 50% 62%,rgba(160,110,255,.42),rgba(8,4,20,.96) 70%)}
.hgPic img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;transition:opacity .25s}
.hgPic .fl{position:absolute;left:0;right:0;bottom:0;height:28%;background:repeating-linear-gradient(90deg,rgba(120,200,255,.08) 0 1px,transparent 1px 34px),linear-gradient(0deg,rgba(80,170,255,.18),transparent);transform:perspective(300px) rotateX(55deg);transform-origin:bottom;pointer-events:none}
.hgPic .tg{position:absolute;top:10px;left:10px;font:700 10px "Chakra Petch",monospace;letter-spacing:.2em;padding:3px 9px;border-radius:10px;background:rgba(0,0,0,.5);border:1px solid rgba(120,220,255,.4);color:#9fe8ff}
.hgPic.prem .tg{border-color:rgba(200,170,255,.6);color:#e2d2ff}
.hgPic.lock img{filter:brightness(.55) saturate(.6)}.hgPic .lk{position:absolute;right:12px;top:10px;font:700 12px "Noto Sans KR";color:#ffd27a;background:rgba(0,0,0,.55);padding:3px 9px;border-radius:10px}
.hgInfo{display:flex;flex-direction:column;min-height:0;overflow:auto;padding-right:2px}
.hgInfo h3{margin:0;font:800 22px "Noto Sans KR",sans-serif;color:#f2f8ff}.hgInfo .rl{margin:3px 0 8px;font:600 12px "Noto Sans KR";color:#8fb4d8}
.hgInfo.prem h3{background:linear-gradient(90deg,#e8fdff,#cdb6ff,#ffe2a0);-webkit-background-clip:text;background-clip:text;color:transparent}
.hgInfo p{margin:0 0 8px;font-size:13px;line-height:1.5;color:#c4d4e6}
.hgInfo .ab{font-size:12.5px;color:#ffe2a0;margin:0 0 8px;line-height:1.45}
.hgSt{display:grid;gap:5px;margin:2px 0 10px}.hgSt div{display:grid;grid-template-columns:52px 1fr 34px;align-items:center;gap:8px;font-size:12px;color:#9ab2c8}
.hgSt i{height:6px;border-radius:3px;background:rgba(255,255,255,.08);overflow:hidden}.hgSt i b{display:block;height:100%;border-radius:3px;background:linear-gradient(90deg,#46e6ff,#8a7cff)}
.hgSt span{text-align:right;font:700 12px "Chakra Petch",monospace;color:#e2f0ff}
.hgAct{margin-top:auto;display:flex;gap:8px}.hgAct button{flex:1;padding:12px;border-radius:10px;border:0;font:800 15px "Noto Sans KR",sans-serif;cursor:pointer;background:linear-gradient(90deg,#46d8ff,#3a8cff);color:#04101e}
.hgAct button:disabled{background:#1a2840;color:#7d93ad;cursor:default}.hgAct button.cry{background:linear-gradient(90deg,#7fe4ff,#b48cff,#ffd27a);color:#0a0820}.hgAct button.buy{background:linear-gradient(90deg,#ffd27a,#ff9a50);color:#1a1006}
.hgStrip{display:flex;gap:8px;overflow-x:auto;overflow-y:hidden;padding:2px 2px 6px;scroll-snap-type:x proximity;flex:none}
.hgStrip::-webkit-scrollbar{height:4px}.hgStrip::-webkit-scrollbar-thumb{background:rgba(120,180,240,.35);border-radius:2px}
.hgTh{all:unset;box-sizing:border-box;cursor:pointer;flex:none;width:108px;scroll-snap-align:start;position:relative;isolation:isolate;border-radius:10px;padding:4px 4px 6px;background:rgba(8,16,32,.85);border:1px solid rgba(110,160,210,.22);text-align:center;transition:transform .12s,border-color .12s}
.hgTh:hover{transform:translateY(-2px)}.hgTh.on{border-color:#6fd8ff;box-shadow:0 0 0 1px #6fd8ff,0 4px 18px rgba(60,180,255,.25)}
.hgTh img{display:block;width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:7px;background:radial-gradient(circle at 50% 60%,rgba(70,140,220,.3),rgba(0,0,0,.4))}
.hgTh.lock img{filter:brightness(.45) saturate(.4)}
.hgTh b{display:block;margin-top:4px;font:700 11.5px "Noto Sans KR",sans-serif;color:#dfeefa;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hgTh small{display:block;font:700 10px "Chakra Petch",monospace;color:#7fa0c0;letter-spacing:.06em}.hgTh small.eq{color:#6fe8ff}.hgTh small.pr{color:#ffd27a}.hgTh small.cr{color:#d2b6ff}
.hgTh.prem::before{content:"";position:absolute;inset:-1px;border-radius:11px;padding:1px;background:conic-gradient(from var(--pa,0deg),#7fe4ff,#b48cff,#ffd27a,#ff7ab8,#7fe4ff);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;animation:paRot 4s linear infinite;z-index:-1;pointer-events:none}
.hgUp{flex:1;min-height:0;display:flex;flex-direction:column;gap:8px}
.hgSeg{display:flex;gap:6px}.hgSeg button{all:unset;cursor:pointer;flex:1;text-align:center;padding:7px;border-radius:16px;border:1px solid rgba(110,160,210,.25);font:700 13px "Noto Sans KR";color:#9fb6d0}
.hgSeg button.on{background:rgba(70,200,255,.16);border-color:rgba(120,220,255,.7);color:#fff}.hgSeg button.c.on{background:linear-gradient(90deg,rgba(127,228,255,.18),rgba(180,140,255,.24));border-color:rgba(200,170,255,.7)}
.hgGrid{flex:1;min-height:0;overflow:auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:7px;align-content:start;padding-right:2px}
.hgU{display:grid;grid-template-columns:1fr auto;align-items:center;gap:3px 10px;padding:6px 9px;border-radius:10px;background:linear-gradient(160deg,rgba(16,30,54,.9),rgba(6,10,22,.92));border:1px solid rgba(100,150,200,.2)}
.hgU.c{background:linear-gradient(160deg,rgba(44,26,84,.9),rgba(8,8,22,.94));border-color:rgba(180,150,255,.35)}
.hgU b{font:700 13.5px "Noto Sans KR";color:#eaf4ff}.hgU b small{font:700 11px "Chakra Petch",monospace;color:#7fa8cc;margin-left:5px}
.hgU .bar{grid-column:1;height:4px;border-radius:2px;background:rgba(255,255,255,.08);overflow:hidden}.hgU .bar i{display:block;height:100%;background:linear-gradient(90deg,#46e6ff,#8a7cff)}.hgU.c .bar i{background:linear-gradient(90deg,#7fe4ff,#b48cff,#ffd27a)}
.hgU .bar.x i{background:linear-gradient(90deg,#ffd27a,#ff7a50)}
.hgU span{grid-column:1;font-size:11.5px;color:#93a9c2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hgU button{grid-row:1/4;grid-column:2;min-width:84px;padding:7px 8px;border-radius:8px;border:0;font:800 12.5px "Chakra Petch","Noto Sans KR",sans-serif;cursor:pointer;background:linear-gradient(90deg,#46d8ff,#3a8cff);color:#04101e}
.hgU button:disabled{background:#1a2840;color:#6d839d;cursor:default}.hgU.c button{background:linear-gradient(90deg,#46d8ff,#9a7cff)}
@media (max-width:760px){#hangar{padding:0!important;align-items:flex-start!important;justify-content:center!important}#hangar .panel{width:calc(100vw - 14px)!important;height:calc(100vh - 58px);margin:48px auto 0!important;padding:12px 12px 10px!important;left:auto!important;transform:none!important}.hgShow{grid-template-columns:1fr;grid-template-rows:minmax(150px,38%) 1fr;gap:8px}
 .hgInfo h3{font-size:19px}.hgInfo p{font-size:12.5px;margin-bottom:6px}.hgSt{margin-bottom:6px}.hgTh{width:92px}.hgGrid{grid-template-columns:1fr}.hgU button{min-width:78px}
 #hangar h2.t{font-size:20px!important}#hangar .wallet .chip{padding:4px 8px!important;font-size:12px!important}}`;document.head.appendChild(st);}
{const nums={btnHangar:'격납고',btnMissions:'작전 임무',btnHelp:'조작법',btnAdBox:'보급 상자',btnCodex:'전투 도감',btnShop:'상점'};
 for(const id in TICON){const b=$(id);if(!b||b.querySelector('.ic'))continue;const em=b.querySelector('em');const ic=document.createElementNS('http://www.w3.org/2000/svg','svg');ic.setAttribute('viewBox','0 0 24 24');ic.setAttribute('class','ic');ic.innerHTML=TICON[id];
  if(em)em.after(ic);else b.prepend(ic);}}

/* ================= 격납고 쇼룸 ================= */
const HGS={frames:null,weapons:null,ut:'cr'};
const frStats=k=>{const f=FRAMES[k];return[['실드',f.shield,140,f.shield],['기동',f.spd,19,f.spd]];};
function hgOwned(tab,k){return tab==='frames'?!!save.frames[k]:!!save.weapons[k];}
function hgImg(tab,k,img){if(tab==='weapons'){img.src=weaponArtHD(k);return;}const u=THUMB.cache['frHD:'+k];if(u){img.src=u;return;}img.style.opacity=.15;shipShot(k).then(s=>{if(s&&img.isConnected){img.src=s;img.style.opacity='';}});}
function renderShowroom(tab){const el=$('hgBody'),keys=Object.keys(tab==='frames'?FRAMES:WEAPONS);const cur=tab==='frames'?save.frame:save.weapon;
 let k=HGS[tab];if(!k||!keys.includes(k))k=HGS[tab]=cur;const D=tab==='frames'?FRAMES[k]:WEAPONS[k],prem=!!D.prem,own=hgOwned(tab,k),eq=cur===k;
 let info='',act='';
 if(tab==='frames'){const ab=FRAMES[k].ability||(typeof frameFT!=='undefined'&&frameFT[k]?frameFT[k][0]:'');
  info=`<h3>${esc(D.name)}</h3><div class="rl">${esc(D.role)}${prem?' · ◆ 크리스탈 전용':''}</div><p>${esc(D.desc)}</p>${ab?`<div class="ab">✦ ${esc(ab)}</div>`:''}<div class="hgSt">${frStats(k).map(([n,v,m,t])=>`<div>${n}<i><b style="width:${Math.min(100,v/m*100)}%"></b></i><span>${t}</span></div>`).join('')}</div>`;
  act=own?`<button type="button" data-act="frame" data-k="${k}" ${eq?'disabled':''}>${eq?'✓ 기함으로 사용 중':'기함으로 지정'}</button>`:prem?`<button type="button" class="cry" data-act="cbuy" data-ty="frame" data-k="${k}">◆ 크리스탈 ${FRAMES[k].cost.toLocaleString()}</button>`
   :`<button type="button" class="buy" data-act="bframe" data-k="${k}" ${save.cores<FRAME_COST[k]?'disabled':''}>코어 ${FRAME_COST[k]}개로 획득${save.cores<FRAME_COST[k]?` (보유 ${save.cores})`:''}</button>`;}
 else{const wd=WD[k]||{st:[3,3,3,3]};
  info=`<h3>${esc(D.name)}</h3><div class="rl">${esc(wd.tag||'')}</div><p>${esc(D.desc)}</p><div class="hgSt">${[['피해',0],['연사',1],['사거리',2],['범위',3]].map(([n,i])=>`<div>${n}<i><b style="width:${wd.st[i]/5*100}%"></b></i><span>${wd.st[i]}/5</span></div>`).join('')}</div>${wd.leg?`<div class="ab">★ 전설 각성: ${esc(wd.leg)} — ${esc(wd.legSp||'')}</div>`:''}`;
  act=own?`<button type="button" data-act="weapon" data-k="${k}" ${eq?'disabled':''}>${eq?'✓ 장착 중':'주무기로 장착'}</button>`:prem?`<button type="button" class="cry" data-act="cbuy" data-ty="weapon" data-k="${k}">◆ 크리스탈 ${D.crys.toLocaleString()}</button>`
   :`<button type="button" class="buy" data-act="bweapon" data-k="${k}" ${save.credits<D.cost?'disabled':''}>${D.cost.toLocaleString()} CR로 획득</button>`;}
 const strip=keys.map(x=>{const d=tab==='frames'?FRAMES[x]:WEAPONS[x],o=hgOwned(tab,x),e=cur===x;const tag=e?'<small class="eq">사용 중</small>':o?'<small>보유</small>':d.prem?`<small class="cr">◆ ${(tab==='frames'?d.cost:d.crys).toLocaleString()}</small>`:`<small class="pr">${tab==='frames'?'코어 '+FRAME_COST[x]:d.cost.toLocaleString()+' CR'}</small>`;
  return`<button type="button" class="hgTh${x===k?' on':''}${d.prem?' prem':''}${o?'':' lock'}" data-hsel="${x}"><img alt=""><b>${esc(d.name)}</b>${tag}</button>`;}).join('');
 el.innerHTML=`<div class="hgShow"><div class="hgPic${prem?' prem':''}${own?'':' lock'}"><div class="fl"></div><img alt="${esc(D.name)}"><span class="tg">${tab==='frames'?'FRAME':'PRIMARY'} · ${k.toUpperCase()}</span>${own?'':'<span class="lk">🔒 미보유</span>'}</div><div class="hgInfo${prem?' prem':''}">${info}<div class="hgAct">${act}</div></div></div><div class="hgStrip">${strip}</div>`;
 hgImg(tab,k,el.querySelector('.hgPic img'));el.querySelectorAll('.hgTh').forEach(b=>hgImg(tab,b.dataset.hsel,b.querySelector('img')));
 const on=el.querySelector('.hgTh.on');if(on)on.scrollIntoView({inline:'nearest',block:'nearest'});}
function renderUpg(){const el=$('hgBody'),cr=HGS.ut==='cr';let tiles;
 if(cr)tiles=UPG.map(u=>{const l=save.up[u.k]||0,mx=l>=u.max,c=u.c(l),base=u.max-(u.ext5?5:0);const pct=Math.min(l,base)/u.max*100,xp=Math.max(0,l-base)/u.max*100;
   return`<div class="hgU"><b>${esc(u.n)}<small>Lv ${l}/${u.max}</small></b><div class="bar" style="display:flex"><i style="width:${pct}%"></i><i style="width:${xp}%;background:linear-gradient(90deg,#ffd27a,#ff7a50)"></i></div><span>${mx?esc(u.d(l)):'다음: '+esc(u.d(l+1))}</span><button type="button" data-act="up" data-k="${u.k}" ${mx||save.credits<c?'disabled':''}>${mx?'최대':fmtCr(c)}</button></div>`;}).join('');
 else tiles=CUPG.map(u=>{const l=save.cup[u.k]||0,mx=l>=u.max,c=u.c(l);return`<div class="hgU c"><b>${esc(u.n)}<small>Lv ${l}/${u.max}</small></b><div class="bar"><i style="width:${l/u.max*100}%"></i></div><span>${mx?esc(u.d(l)):'다음: '+esc(u.d(l+1))}</span><button type="button" data-act="cup" data-k="${u.k}" ${mx?'disabled':''}>${mx?'최대':'◆ '+c.toLocaleString()}</button></div>`;}).join('');
 el.innerHTML=`<div class="hgUp"><div class="hgSeg"><button type="button" data-ut="cr" class="${cr?'on':''}">크레딧 강화</button><button type="button" data-ut="cry" class="c${cr?'':' on'}">◆ 크리스탈 강화</button></div><div class="hgGrid">${tiles}</div></div>`;}
const fmtCr=c=>c>=1e6?(c/1e6).toFixed(c>=1e7?0:1)+'M CR':c>=1e4?Math.round(c/1e3)+'K CR':c.toLocaleString()+' CR';
renderHangar=function(){const sc=$('hgBody')&&$('hgBody').querySelector('.hgGrid');const top=sc?sc.scrollTop:0;
 if(hgTab==='upg'){renderUpg();const g=$('hgBody').querySelector('.hgGrid');if(g)g.scrollTop=top;}else renderShowroom(hgTab);
 document.querySelectorAll('#hangar .tab').forEach(t=>t.classList.toggle('on',t.dataset.tab===hgTab));
 if(state==='hangar'||state==='title'){P.frame=save.frame;if(!P.model||P.model.userData.frame!==save.frame)setTier(4);}};
$('hangar').addEventListener('click',e=>{const s=e.target.closest('[data-hsel],[data-ut]');if(!s)return;SFX.click&&SFX.click();
 if(s.dataset.hsel){HGS[hgTab]=s.dataset.hsel;renderShowroom(hgTab);}else{HGS.ut=s.dataset.ut;renderUpg();}},true);
{const _ss=showScreen;showScreen=function(id){if(id==='hangar'){HGS.frames=save.frame;HGS.weapons=save.weapon;}return _ss.apply(this,arguments);};}
setTimeout(()=>{Object.keys(FRAMES).forEach(k=>shipShot(k));},2500);
window.__armada.menu={weaponArtHD,shipShot,renderShowroom,HGS};
