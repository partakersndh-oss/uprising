/* 오버드라이브 아마다 — 사운드 엔진: 컴프레서 + 리버브 + 스테레오 + 절차적 음악 */
'use strict';
const AU={ctx:null,muted:false,vol:.8,voices:0,mode:'title',intensity:0,step:0,next:0,laserOn:false,engineK:1};
function auInit(){
 if(AU.ctx){if(AU.ctx.state==='suspended')AU.ctx.resume();return;}
 const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
 let c;try{c=new AC();}catch(e){return;}AU.ctx=c;
 const comp=c.createDynamicsCompressor();comp.threshold.value=-16;comp.knee.value=8;comp.ratio.value=4;comp.attack.value=.003;comp.release.value=.22;comp.connect(c.destination);
 AU.master=c.createGain();AU.master.gain.value=AU.muted?0:AU.vol;AU.master.connect(comp);
 const len=c.sampleRate*2.6,ir=c.createBuffer(2,len,c.sampleRate);for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3.2);}
 const conv=c.createConvolver();conv.buffer=ir;AU.rev=c.createGain();AU.rev.gain.value=1;AU.rev.connect(conv);const ro=c.createGain();ro.gain.value=.32;conv.connect(ro);ro.connect(AU.master);
 AU.sfx=c.createGain();AU.sfx.gain.value=.75;AU.sfx.connect(AU.master);
 AU.mus=c.createGain();AU.mus.gain.value=.36;AU.mus.connect(AU.master);const mr=c.createGain();mr.gain.value=.22;AU.mus.connect(mr);mr.connect(AU.rev);
 AU.pad=c.createGain();AU.pad.gain.value=1;AU.pad.connect(AU.mus);
 AU.noise=c.createBuffer(1,c.sampleRate*2,c.sampleRate);{const d=AU.noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;}
 /* 엔진 험 */
 {const n=c.createBufferSource();n.buffer=AU.noise;n.loop=true;const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=260;const g=c.createGain();g.gain.value=.05;n.connect(f);f.connect(g);g.connect(AU.sfx);n.start();
  const o=c.createOscillator();o.type='sawtooth';o.frequency.value=48;const of=c.createBiquadFilter();of.type='lowpass';of.frequency.value=180;const og=c.createGain();og.gain.value=.025;o.connect(of);of.connect(og);og.connect(AU.sfx);o.start();AU.eng={f,g,o,og};}
 /* 레이저 지속음 */
 {const o1=c.createOscillator(),o2=c.createOscillator();o1.type='sawtooth';o2.type='sawtooth';o1.frequency.value=220;o2.frequency.value=331;const f=c.createBiquadFilter();f.type='bandpass';f.frequency.value=1400;f.Q.value=3;
  const lfo=c.createOscillator();lfo.frequency.value=13;const lg=c.createGain();lg.gain.value=500;lfo.connect(lg);lg.connect(f.frequency);const g=c.createGain();g.gain.value=0;o1.connect(f);o2.connect(f);f.connect(g);g.connect(AU.sfx);o1.start();o2.start();lfo.start();AU.las={g,o1,o2};}
 AU.next=c.currentTime+.1;setInterval(musTick,25);}
function auMute(m){AU.muted=m;if(AU.master)AU.master.gain.value=m?0:AU.vol;}
function dest(pan,rev){const c=AU.ctx;let d=AU.sfx;if(pan){const p=c.createStereoPanner();p.pan.value=clamp(pan,-1,1);p.connect(AU.sfx);d=p;}if(rev){const g=c.createGain();g.gain.value=rev;g.connect(AU.rev);return[d,g];}return[d];}
function vo(type,f0,f1,dur,vol,o={}){const c=AU.ctx;if(!c||AU.voices>70&&!o.must)return;const t=o.at??c.currentTime;const osc=c.createOscillator(),g=c.createGain();osc.type=type;osc.frequency.setValueAtTime(f0,t);if(f1!==f0)osc.frequency.exponentialRampToValueAtTime(Math.max(18,f1),t+dur*(o.sweep||1));if(o.det)osc.detune.value=o.det;
 const a=o.atk||.004;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+dur);let n=osc;if(o.lp){const f=c.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(o.lp,t);if(o.lp1)f.frequency.exponentialRampToValueAtTime(o.lp1,t+dur);f.Q.value=o.q||1;osc.connect(f);n=f;}
 n.connect(g);for(const d of(o.bus?[o.bus]:dest(o.pan,o.rev)))g.connect(d);osc.start(t);osc.stop(t+dur+.05);AU.voices++;osc.onended=()=>AU.voices--;}
function nz(dur,vol,f0,f1,type='lowpass',o={}){const c=AU.ctx;if(!c||AU.voices>70&&!o.must)return;const t=o.at??c.currentTime;const s=c.createBufferSource();s.buffer=AU.noise;s.playbackRate.value=o.rate||1;const f=c.createBiquadFilter();f.type=type;f.Q.value=o.q||.8;f.frequency.setValueAtTime(f0,t);if(f1!==f0)f.frequency.exponentialRampToValueAtTime(Math.max(30,f1),t+dur);
 const g=c.createGain(),a=o.atk||.003;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(f);f.connect(g);for(const d of(o.bus?[o.bus]:dest(o.pan,o.rev)))g.connect(d);s.start(t,Math.random()*1.2);s.stop(t+dur+.05);AU.voices++;s.onended=()=>AU.voices--;}
const thr={};const throttle=(k,ms)=>{const n=performance.now();if(thr[k]&&n-thr[k]<ms)return false;thr[k]=n;return true;};
const panX=x=>clamp(x/14,-.9,.9);
const SFX={
 blaster(x){if(!throttle('bl',70))return;vo('square',1900,380,.06,.03,{pan:panX(x)});nz(.04,.025,7000,3000,'highpass',{pan:panX(x)});},
 rail(x){if(!throttle('rl',90))return;vo('sawtooth',2600,180,.1,.04,{pan:panX(x)});nz(.08,.05,6000,2000,'bandpass',{q:2,pan:panX(x)});},
 plasma(x){vo('sine',320,70,.3,.14,{pan:panX(x)});nz(.22,.08,1200,200,'lowpass',{pan:panX(x)});vo('triangle',640,160,.18,.05,{pan:panX(x)});},
 laser(on){if(!AU.las||AU.laserOn===on)return;AU.laserOn=on;const t=AU.ctx.currentTime;AU.las.g.gain.setTargetAtTime(on?.045:0,t,.04);},
 missile(x){if(!throttle('ms',60))return;nz(.35,.05,3500,900,'bandpass',{q:2,pan:panX(x)});},
 hit(){if(!throttle('ht',45))return;vo('triangle',2900,1700,.03,.022);},
 boom(size,x=0){const k=Math.min(size,6),p=panX(x),rv=Math.min(.9,.15+k*.12);
  vo('sine',110,26,.35+.18*k,Math.min(.6,.16+.09*k),{pan:p,must:k>2});nz(.25+.22*k,Math.min(.5,.16+.08*k),2600+k*500,160,'lowpass',{pan:p,rev:rv,must:k>2});
  const n=Math.min(10,3+k*2);for(let i=0;i<n;i++)nz(.05,.08,rnd(2000,6000),800,'bandpass',{q:3,pan:p+rnd(-.2,.2),at:AU.ctx&&AU.ctx.currentTime+rnd(0,.25+k*.08)});
  if(k>=3)nz(1.8+k*.3,.18,500,60,'lowpass',{rev:.8,must:true});},
 shield(){vo('sawtooth',420,70,.35,.2,{lp:2400,lp1:300});nz(.3,.25,1600,300,'bandpass',{q:1.5});vo('square',880,440,.12,.06);},
 pickup(){if(!AU.ctx)return;const t=AU.ctx.currentTime;[0,4,7,12,16].forEach((n,i)=>vo('triangle',784*2**(n/12),784*2**(n/12),.18,.08,{at:t+i*.045,rev:.3}));},
 good(){if(!AU.ctx)return;const t=AU.ctx.currentTime;[0,7,12,19].forEach((n,i)=>vo('sawtooth',392*2**(n/12),392*2**(n/12),.4,.045,{at:t+i*.05,lp:3000,rev:.4}));nz(.6,.08,800,8000,'bandpass',{q:2});},
 bad(){vo('sawtooth',330,90,.55,.12,{lp:1500,det:-30});vo('sawtooth',335,85,.55,.1,{lp:1500,det:30});},
 tierUp(){if(!AU.ctx)return;const t=AU.ctx.currentTime;nz(1.4,.2,200,9000,'bandpass',{q:1.5,rev:.6,must:true});[0,7,12,16,19,24].forEach((n,i)=>vo('sawtooth',196*2**(n/12),196*2**(n/12),.9,.06,{at:t+.15+i*.06,lp:4000,rev:.6,must:true}));vo('sine',60,40,1.2,.4,{at:t+.15,must:true});},
 alarm(){if(!AU.ctx)return;const t=AU.ctx.currentTime;for(let i=0;i<6;i++){vo('square',880,880,.22,.06,{at:t+i*.42,lp:2500,rev:.4,must:true});vo('square',660,660,.2,.06,{at:t+i*.42+.21,lp:2500,rev:.4,must:true});}},
 roar(){if(!AU.ctx)return;[55,55.6,82.5,110.3].forEach(f=>vo('sawtooth',f,f*.7,3,.12,{atk:.6,lp:200,lp1:1400,rev:.8,must:true}));nz(3,.15,300,1500,'lowpass',{atk:.8,rev:.8,must:true});},
 charge(d=1,x=0,loud=.06){if(!throttle('ch',120))return;vo('sine',180,1400,d,loud,{pan:panX(x),atk:d*.6});nz(d,loud*.8,400,5000,'bandpass',{q:4,atk:d*.7,pan:panX(x)});},
 beam(d=1.5,x=0){vo('sawtooth',90,40,d,.18,{lp:1800,pan:panX(x),must:true});vo('sawtooth',91,41,d,.12,{lp:1200,det:20,pan:panX(x)});nz(d,.16,4000,1500,'bandpass',{q:1.2,rev:.4,pan:panX(x),must:true});},
 eshot(x){if(!throttle('es',60))return;vo('square',700,240,.09,.025,{pan:panX(x)});},
 bomb(){if(!AU.ctx)return;nz(.6,.25,300,9000,'bandpass',{q:1,must:true});setTimeout(()=>SFX.boom(7,0),350);},
 click(){vo('triangle',1200,1600,.06,.06);},
 select(){vo('triangle',880,1320,.12,.08,{rev:.3});vo('sine',440,660,.15,.06);},
 warp(){nz(2.5,.22,150,6000,'bandpass',{q:1.4,atk:1.2,rev:.5,must:true});vo('sawtooth',60,240,2.4,.08,{atk:1.5,lp:400,lp1:3000,must:true});},
 nova(){vo('sine',900,60,.6,.14);nz(.5,.2,6000,300,'bandpass',{q:1,rev:.4});},
};
function engineSet(k,boost){if(!AU.eng)return;const t=AU.ctx.currentTime;AU.eng.f.frequency.setTargetAtTime(220*k+(boost?600:0),t,.3);AU.eng.g.gain.setTargetAtTime(.035+(boost?.06:0),t,.3);AU.eng.o.frequency.setTargetAtTime(44*k,t,.4);}

/* ---------- 음악 ---------- */
const SONGS={
 title:{bpm:96,ch:[[57,0],[53,1],[48,1],[55,1]],kick:[0,8],snare:[],hat:2,arp:0,lead:0},
 stage:{bpm:128,ch:[[57,0],[53,1],[48,1],[55,1]],kick:[0,4,8,12],snare:[4,12],hat:1,arp:1,lead:0},
 speed:{bpm:150,ch:[[52,0],[48,1],[50,1],[47,1]],kick:[0,4,8,10,12],snare:[4,12],hat:1,arp:2,lead:0},
 mid:{bpm:138,ch:[[50,0],[46,1],[53,1],[52,1]],kick:[0,3,6,8,11,14],snare:[4,12],hat:1,arp:1,lead:1},
 boss:{bpm:140,ch:[[50,0],[46,1],[43,0],[45,1]],kick:[0,3,6,8,10,11,14],snare:[4,12],hat:1,arp:2,lead:2},
};
const mtof=m=>440*2**((m-69)/12);
function musTick(){const c=AU.ctx;if(!c||AU.muted||AU.paused)return;if(AU.next<c.currentTime-.2)AU.next=c.currentTime+.05;
 const S=SONGS[AU.mode]||SONGS.stage,sd=60/S.bpm/4;
 while(AU.next<c.currentTime+.15){const t=AU.next,s=AU.step%16,bar=Math.floor(AU.step/16)%4,ch=S.ch[bar],root=ch[0],third=root+(ch[1]?4:3),I=AU.intensity;
  if(S.kick.includes(s)&&(AU.mode!=='title'||I>0)){vo('sine',160,38,.22,.55,{bus:AU.mus,at:t,must:true});vo('triangle',90,40,.08,.2,{bus:AU.mus,at:t});AU.pad.gain.setValueAtTime(.35,t);AU.pad.gain.linearRampToValueAtTime(1,t+.22);}
  if(S.snare.includes(s)){nz(.16,.22,3000,1200,'bandpass',{bus:AU.mus,at:t,q:.7});vo('triangle',220,140,.09,.12,{bus:AU.mus,at:t});}
  if(S.hat&&(s%2===0||S.hat===1&&I>=2))nz(.035,s%4===2?.07:.03,9000,7000,'highpass',{bus:AU.mus,at:t});
  if(AU.mode!=='title'&&s%2===0){const bn=root-12+(s%8===6?12:0)+(s===14?7:0);vo('sawtooth',mtof(bn),mtof(bn),sd*1.8,.12,{bus:AU.mus,at:t,lp:AU.mode==='boss'?1400:900,lp1:180,q:5,must:true});vo('square',mtof(bn-12),mtof(bn-12),sd*1.6,.05,{bus:AU.mus,at:t,lp:400});}
  if(s===0){for(const n of[root,third,root+7,root+12])for(const d of[-9,9])vo('sawtooth',mtof(n),mtof(n),sd*16,.016,{bus:AU.pad,at:t,atk:.35,lp:AU.mode==='title'?900:1500,det:d,must:true});}
  if(S.arp&&I>=1){const notes=[root+12,third+12,root+19,root+24,third+24,root+19];if(S.arp===2||s%2===0){const n=notes[(AU.step>>(S.arp===2?0:1))%notes.length];vo('square',mtof(n),mtof(n),sd*.9,.02,{bus:AU.mus,at:t,lp:3200});}}
  if(S.lead&&I>=1&&(s===0||s===6||s===10||s===12&&bar%2)){const mel=[root+24,root+27,root+31,root+29,third+24];const n=mel[(AU.step/2|0)%mel.length];vo('sawtooth',mtof(n),mtof(n),sd*(s===0?5:3),.04,{bus:AU.mus,at:t,lp:2600,det:7});vo('sawtooth',mtof(n),mtof(n),sd*(s===0?5:3),.03,{bus:AU.mus,at:t,lp:2600,det:-7});}
  AU.next+=sd;AU.step++;}}
function musMode(m,intensity=1){if(AU.mode!==m){AU.mode=m;AU.step=0;}AU.intensity=intensity;}

/* ===== 사운드 확장: 거리 감쇠 폭발, 금속 타격, 락온, 빔 험, 통과음, 섹터 앰비언스, 보스 레이어 ===== */
const _boom=SFX.boom;
SFX.boom=function(size,x=0,z=0){if(!AU.ctx)return;const far=clamp(-z/220,0,1),k=Math.min(size,6),p=panX(x),vol=1-far*.7,lp=6000-far*4800;
 vo('sine',120,26,.4+.18*k,Math.min(.6,.16+.09*k)*vol,{pan:p,must:k>2});
 nz(.28+.22*k,Math.min(.5,.17+.08*k)*vol,lp*(.5+k*.1),150,'lowpass',{pan:p,rev:Math.min(.95,.2+k*.1+far*.5),must:k>2});
 nz(.08,.12*vol,7000,2500,'highpass',{pan:p});
 const n=Math.min(12,3+k*2);for(let i=0;i<n;i++)nz(.04+Math.random()*.05,.07*vol,rnd(1500,6500),700,'bandpass',{q:4,pan:p+rnd(-.25,.25),at:AU.ctx.currentTime+rnd(.02,.3+k*.08)});
 if(k>=2.5){vo('sawtooth',rnd(70,110),rnd(30,50),1+k*.15,.05*vol,{lp:600,lp1:120,rev:.5,pan:p,at:AU.ctx.currentTime+.08});for(let i=0;i<3;i++)vo('triangle',rnd(180,420),rnd(90,200),.35,.03*vol,{pan:p,rev:.4,at:AU.ctx.currentTime+.15+i*.12});}
 if(k>=3)nz(2+k*.35,.2*vol,520,50,'lowpass',{rev:.9,must:true,atk:.05});};
SFX.clank=function(x){if(!throttle('clk',70))return;vo('square',rnd(900,1300),rnd(500,700),.05,.03,{pan:panX(x),lp:4000});vo('triangle',rnd(2200,2800),1800,.09,.02,{pan:panX(x),rev:.2});};
SFX.lockon=function(dur=1){if(!AU.ctx)return;const t=AU.ctx.currentTime;let at=0,step=.22;while(at<dur){vo('square',1760,1760,.05,.035,{at:t+at,lp:5000});at+=step;step=Math.max(.06,step*.8);}vo('square',2200,2200,.25,.04,{at:t+dur,lp:5000});};
SFX.zap=function(x){if(!throttle('zap',120))return;vo('sawtooth',1800,120,.25,.07,{pan:panX(x),lp:5000,lp1:600});nz(.3,.1,8000,1500,'bandpass',{q:2,pan:panX(x),rev:.3});};
SFX.whoosh=function(x){nz(.45,.14,400,4000,'bandpass',{q:1.6,pan:panX(x),atk:.12});vo('sine',300,90,.4,.05,{atk:.1});};
SFX.mineBeep=function(x){if(!throttle('mb',160))return;vo('square',1320,1320,.04,.02,{pan:panX(x)});};
SFX.thunder=function(x){nz(.12,.35,9000,3000,'highpass',{pan:panX(x)});nz(2.4,.3,900,60,'lowpass',{rev:.9,must:true,pan:panX(x)*.5,atk:.03});vo('sine',70,30,1.4,.3,{must:true});};
SFX.teleport=function(x){vo('sine',1400,200,.4,.06,{pan:panX(x),rev:.5});nz(.4,.08,6000,800,'bandpass',{q:3,pan:panX(x),rev:.5});};
SFX.hit=function(){if(!throttle('ht',40))return;vo('triangle',rnd(2600,3200),1700,.03,.02);};
SFX.fanfare=function(){if(!AU.ctx)return;const t=AU.ctx.currentTime;[[0,.0],[4,.12],[7,.24],[12,.36],[16,.6]].forEach(([n,a])=>{for(const d of[-8,8])vo('sawtooth',392*2**(n/12),392*2**(n/12),.9,.04,{at:t+a,lp:3500,det:d,rev:.6,must:true});vo('triangle',196*2**(n/12),196*2**(n/12),.6,.05,{at:t+a,rev:.5});});vo('sine',98,98,1.6,.25,{at:t+.6,rev:.6,must:true});};
/* 섹터 앰비언스: 지속 필터 노이즈 + 저음 드론 */
AU.ambSet=function(key){const c=AU.ctx;if(!c)return;if(!AU.amb){const n=c.createBufferSource();n.buffer=AU.noise;n.loop=true;const f=c.createBiquadFilter();f.type='bandpass';f.Q.value=.8;const g=c.createGain();g.gain.value=0;n.connect(f);f.connect(g);g.connect(AU.master);const gr=c.createGain();gr.gain.value=.3;g.connect(gr);gr.connect(AU.rev);n.start();
  const o=c.createOscillator(),o2=c.createOscillator();o.type='sine';o2.type='sine';const og=c.createGain();og.gain.value=0;o.connect(og);o2.connect(og);og.connect(AU.master);o.start();o2.start();AU.amb={f,g,o,o2,og};}
 const A={nebula:[500,.025,55,.03],asteroid:[300,.04,49,.03],hyper:[1600,.09,73,.035],fleet:[220,.05,41,.04],void:[140,.05,36.7,.06],orbit:[900,.04,61,.025],storm:[2400,.05,46,.04],wreck:[350,.04,43,.04],title:[600,.015,55,.02]}[key]||[500,.02,55,.02];
 const t=c.currentTime,a=AU.amb;a.f.frequency.setTargetAtTime(A[0],t,.8);a.g.gain.setTargetAtTime(A[1],t,.8);a.o.frequency.setTargetAtTime(A[2],t,.8);a.o2.frequency.setTargetAtTime(A[2]*1.501,t,.8);a.og.gain.setTargetAtTime(A[3],t,.8);};
/* 보스 음악 레이어: 팀파니 + 합창 패드 */
const _musTick=musTick;
setInterval(()=>{const c=AU.ctx;if(!c||AU.muted||AU.paused||AU.mode!=='boss')return;const S=SONGS.boss,sd=60/S.bpm/4,s=AU.step%16;if(AU.lastBossStep===AU.step)return;AU.lastBossStep=AU.step;const t=AU.next-sd;
 if(s===0||s===8){vo('sine',82,55,.5,.3,{bus:AU.mus,at:t});nz(.3,.12,300,90,'lowpass',{bus:AU.mus,at:t});}
 if(s===0&&(AU.step/16|0)%2===0){const bar=Math.floor(AU.step/16)%4,root=S.ch[bar][0];for(const n of[root+12,root+15,root+19])for(const d of[-12,0,12]){const o=c.createOscillator(),f=c.createBiquadFilter(),g=c.createGain();o.type='sawtooth';o.frequency.value=mtof(n);o.detune.value=d;f.type='bandpass';f.frequency.value=800;f.Q.value=4;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.012,t+.6);g.gain.exponentialRampToValueAtTime(.0001,t+sd*30);o.connect(f);f.connect(g);g.connect(AU.pad);o.start(t);o.stop(t+sd*31);}}},30);
