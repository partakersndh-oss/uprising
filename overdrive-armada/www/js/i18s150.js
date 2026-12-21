/* v30.3 — 이야기 대사 다국어
   · 이야기·무전·컷신 대사는 [한국어, 영어] 짝으로 쓰여 있어, 한국어·영어 외 언어에서는 영어가 나오던 문제
   · i18n_story.js(영어 문장 → 11개 언어) 사전으로, 화면에 나가기 직전에 해당 언어로 바꿔 끼움
   · 연결 지점: 무전(cmSay) · 컷신(csPlay) · 인게임 자막(fsqRun) · 배너 · 알림 · 승무원 소개(CREW) · 화면 글자(정확히 일치할 때만) */
'use strict';
(function(){const L=(typeof I18N!=='undefined'&&I18N.lang)||'ko';if(L==='ko'||L==='en'||typeof I18S==='undefined'||!I18S[L]||typeof I18S_EN==='undefined')return;
 const TRS=I18S[L],MAP=new Map();for(let i=0;i<I18S_EN.length;i++){const t=TRS[i];if(t)MAP.set(I18S_EN[i],t);}
 const NUM=/\d[\d,]*(?:\.\d+)?/g,CACHE=new Map();
 /* 이름이 끼어드는 문장: 사전의 {1}{2}는 아무 글자, #은 숫자. 끼어든 말도 다시 번역 */
 /* 이름이 끼어드는 문장: 사전의 {1}{2}는 아무 말, #은 숫자. 그래도 안 맞으면 #을 아무 말로 보고 한 번 더. 끼어든 말도 다시 번역 */
 const TPL=[],TPW=[];const esc=p=>p.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/ /g,'\\s+');
 for(let i=0;i<I18S_EN.length;i++){const e=I18S_EN[i];const t=TRS[i];if(!t||e.indexOf('#')<0&&!/\{(?:\d|F)\}/.test(e))continue;const lit=e.replace(/\{\d\}|#|\{N\}/g,'').replace(/[^A-Za-z]/g,'');if(lit.length<(/\{(?:\d|F)\}/.test(e)?1:6)&&!/^#\. \{1\}$/.test(e))continue;
  if(/\{(?:\d|F)\}/.test(e)){const order=[];const src=e.split(/(\{(?:\d|F|N)\}|#)/).map(p=>{if(/^\{(?:\d|F|N)\}$/.test(p)){order.push(p);return'(.+?)';}if(p==='#'){order.push('#');return'([+\\-−]?\\d[\\d,]*(?:\\.\\d+)?)';}return esc(p);}).join('');try{TPL.push({re:new RegExp('^'+src+'$'),order,t,w:lit.length});}catch(x){}}
  else if(!e.includes('{N}')&&(t.split('#').length===e.split('#').length)){const n=e.split('#').length-1;const src=e.split('#').map(esc).join('(.+?)');try{TPW.push({re:new RegExp('^'+src+'$'),n,t,w:lit.length});}catch(x){}}}
 TPL.sort((a,b)=>b.w-a.w);TPW.sort((a,b)=>b.w-a.w);
 const sub=v=>{v=v.trim();if(/^[+\-−]?\d[\d,]*(?:\.\d+)?$/.test(v))return v;try{if(/[가-힣]/.test(v)&&typeof tr==='function')return tr(v);}catch(e){}return trS(v);};
 function tpl(s){for(const T of TPL){const m=T.re.exec(s);if(!m)continue;const sl={},nums=[];T.order.forEach((o,j)=>{const v=m[j+1];if(o==='#')nums.push(v);else sl[o]=v;});let i=0;return T.t.replace(/\{(?:\d|F|N)\}|#/g,x=>x==='#'?(nums[i++]??'#'):(sl[x]!==undefined?sub(sl[x]):x));}
  for(const T of TPW){const m=T.re.exec(s);if(!m)continue;if(m.slice(1).some(v=>v&&/ · | — | \| /.test(v)))continue;let i=1;return T.t.replace(/#/g,()=>sub(m[i++]??''));}return null;}
 const pname=()=>{try{return (typeof fsN==='function'&&fsN())||'';}catch(e){return '';}};
 const DEFN={ja:'パイロット','zh-CN':'飞行员','zh-TW':'飛行員',es:'Piloto','pt-BR':'Piloto',fr:'Pilote',de:'Pilot',ru:'Пилот',it:'Pilota',pl:'Pilot',tr:'Pilot'};
 const onm=()=>{try{const c=typeof pnGet==='function'&&pnGet();return c||DEFN[L]||pname();}catch(e){return pname();}};
 const Q=/^([\s"'“”「」『』(\[]*)([\s\S]*?)([\s"'“”「」『』)\].,!?…]*)$/;
 function one(raw){try{if(typeof HERO!=='undefined'&&HERO&&HERO.g==='f'&&typeof I18N_FEM!=='undefined'&&I18N_FEM[L]){const fo=I18N_FEM[L][raw];if(fo)return fo;}}catch(e){}
  const n0=[];const k0=raw.replace(NUM,m=>{n0.push(m);return'#';}).replace(/\s+/g,' ');const t0=MAP.get(k0);if(t0!==undefined){let i=0;let r0=t0.replace(/#/g,()=>n0[i++]??'#');if(r0.includes('{N}'))r0=r0.split('{N}').join(onm());return r0;}
  /* 이름 후보: 직접 정한 이름 · 기본 호칭(Pilot) · 이시르/리겔이 부르는 Relief */
  let cust='';try{cust=(typeof pnGet==='function'&&pnGet())||'';}catch(e){}
  for(const nm of [cust,pname(),'Relief']){if(!nm||nm.length<2||!raw.includes(nm))continue;
   const outN=nm===cust?cust:nm==='Relief'?(MAP.get('Relief')||'Relief'):onm();
   const nums=[];const k=raw.split(nm).join('{N}').replace(NUM,m=>{nums.push(m);return'#';}).replace(/\s+/g,' ');const t=MAP.get(k);
   if(t!==undefined){let i=0;return t.replace(/#/g,()=>nums[i++]??'#').split('{N}').join(outN);}
   const re=new RegExp(nm.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'|'+NUM.source,'g');const vals=[];const k2=raw.replace(re,m=>{vals.push(m===nm?outN:m);return'#';}).replace(/\s+/g,' ');const t2=MAP.get(k2);
   if(t2!==undefined){let j=0;return t2.replace(/#/g,()=>vals[j++]??'#');}}
  return null;}
 const NEG=new Set();
 function trS(s){if(typeof s!=='string'||s.length<2||!/[A-Za-z]/.test(s))return s;const c=CACHE.get(s);if(c!==undefined)return c;const kN=s.replace(NUM,'#');if(NEG.has(kN))return s;
  let r=null;const raw0=s.trim();const t0=one(raw0);if(t0!=null)r=s.replace(raw0,t0);
  if(r==null){const m=Q.exec(raw0);if(m&&m[2]&&(m[1]||m[3])){const t1=one(m[2])??one(m[2]+(m[3]||'').replace(/["'“”」』)\]]/g,''));if(t1!=null)r=s.replace(raw0,m[1]+t1+(one(m[2])!=null?m[3]:(m[3]||'').replace(/[.,!?…]/g,'')));}}
  if(r==null){const t3=tpl(raw0);if(t3!=null)r=s.replace(raw0,t3);}
  if(r==null&&/ · | — | \| /.test(raw0)){let hit=0;const parts=raw0.split(/( · | — | \| )/).map(x=>{if(/^( · | — | \| )$/.test(x)||!/[A-Za-z]{2}/.test(x))return x;const t=one(x.trim());if(t!=null){hit++;return x.replace(x.trim(),t);}return x;});if(hit)r=s.replace(raw0,parts.join(''));}
  if(r==null){r=s;if(NEG.size>3000)NEG.clear();NEG.add(kN);try{const M=window.__trsMiss||(window.__trsMiss=new Set());if(M.size<1500&&/[a-z]{2,}[^\n]*\s[a-z]{2,}/.test(s))M.add(s.trim().slice(0,160));}catch(e){}}if(CACHE.size>4000)CACHE.clear();CACHE.set(s,r);return r;}
 function trS_old(s){if(typeof s!=='string'||s.length<2||!/[A-Za-z]/.test(s))return s;const c=CACHE.get(s);if(c!==undefined)return c;
  const raw=s.trim(),lead=s.slice(0,s.indexOf(raw[0])),trail=s.slice(s.indexOf(raw[0])+raw.length);
  const nm=pname();let k=raw;if(nm&&nm.length>1&&k.includes(nm))k=k.split(nm).join('{N}');const nums=[];k=k.replace(NUM,m=>{nums.push(m);return'#';});k=k.replace(/\s+/g,' ');
  let t=MAP.get(k),r=s;if(t!==undefined){let i=0;t=t.replace(/#/g,()=>nums[i++]??'#');if(nm)t=t.split('{N}').join(nm);r=lead+t+trail;}
  if(CACHE.size>4000)CACHE.clear();CACHE.set(s,r);return r;}
 window.trS=trS;
 const pair=a=>{if(Array.isArray(a)&&a.length===2&&typeof a[0]==='string'&&typeof a[1]==='string'&&/[가-힣]/.test(a[0])&&!/[가-힣]/.test(a[1]))a[1]=trS(a[1]);return a;};
 const isP=a=>Array.isArray(a)&&a.length===2&&typeof a[0]==='string'&&typeof a[1]==='string'&&/[가-힣]/.test(a[0]);
 const deep=(o,d)=>{if(!o||d>6)return;if(Array.isArray(o)){if(isP(o)){pair(o);return;}for(const x of o)deep(x,d+1);return;}if(typeof o==='object')for(const k in o){const v=o[k];if(v&&typeof v==='object')deep(v,d+1);}};
 try{const _cm=cmSay;cmSay=function(id,who,text,o){try{if(Array.isArray(text))text=[text[0],trS(text[1])];else if(typeof text==='string')text=trS(text);}catch(e){}return _cm.call(this,id,who,text,o);};}catch(e){}
 try{const _cp=csPlay;csPlay=function(script,o){try{deep(script,0);}catch(e){}return _cp.apply(this,arguments);};}catch(e){}
 try{const _fr=fsqRun;fsqRun=function(steps,done){try{for(const s of steps||[]){if(s.say&&s.say.length>=4&&typeof s.say[3]==='string')s.say[3]=trS(s.say[3]);if(s.nar)pair(s.nar);}}catch(e){}return _fr.apply(this,arguments);};}catch(e){}
 try{const _bn=banner;banner=function(h,p,c){return _bn.call(this,trS(h),trS(p),c);};}catch(e){}
 try{const _to=toast;toast=function(t,w){return _to.call(this,trS(t),w);};}catch(e){}
 try{if(typeof pop==='function'){const _pp=pop;pop=function(x,y,z,t){const a=[...arguments];if(typeof a[3]==='string')a[3]=trS(a[3]);return _pp.apply(this,a);};}}catch(e){}
 try{for(const k in CREW){const c=CREW[k];for(const f of['role','quote','per','bg','title'])if(Array.isArray(c[f]))pair(c[f]);}}catch(e){}
 try{if(typeof CS_EPS!=='undefined')deep(CS_EPS,0);}catch(e){}
 /* 화면 글자: 영어 문장이 사전과 정확히 일치할 때만 바꿈 */
 const SK=/^(SCRIPT|STYLE|TEXTAREA|NOSCRIPT|INPUT)$/;
 const DONE=new Set();const doT=n=>{const pe=n.parentNode;if(!pe||SK.test(pe.nodeName))return;if(pe.dataset&&pe.dataset.nt)return;const v=n.nodeValue;if(!v||v.length<4||/[가-힣]/.test(v)||DONE.has(v))return;const t=trS(v);if(t!==v){if(DONE.size>6000)DONE.clear();DONE.add(t);n.nodeValue=t;}};
 const walk=r=>{if(r.nodeType===3){doT(r);return;}if(r.nodeType!==1||SK.test(r.nodeName))return;const w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())doT(n);};
 new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')doT(m.target);else m.addedNodes.forEach(walk);}}).observe(document.body,{subtree:true,childList:true,characterData:true});
 walk(document.body);})();
