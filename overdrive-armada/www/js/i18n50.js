/* 오버드라이브 아마다 v19.0 — 13개 언어 지원
   · 번역 사전(i18n_data.js): 키 = 한국어 원문(숫자는 #), 값 = 각 언어 문장
   · 화면 글자(DOM)는 변경 감시로, 캔버스 글자(게이트 패널·팝업)는 fillText 단계에서 실시간 치환
   · 사전에 없는 긴 문장은 ' · ', ' — ' 등 구분자로 나눠 조각별로 번역
   · 언어 선택: 메인 화면 '🌐' 버튼 → 선택 즉시 저장 후 다시 불러옴 */
'use strict';
const LANGS=[['ko','한국어','Korean'],['en','English','English'],['ja','日本語','Japanese'],['zh-CN','简体中文','Chinese (Simplified)'],['zh-TW','繁體中文','Chinese (Traditional)'],
 ['es','Español','Spanish'],['pt-BR','Português (BR)','Portuguese (Brazil)'],['fr','Français','French'],['de','Deutsch','German'],['ru','Русский','Russian'],['it','Italiano','Italian'],['pl','Polski','Polish'],['tr','Türkçe','Turkish']];
window.__i18nMiss=new Set();const I18N={lang:'ko',map:null,cache:new Map(),tpl:new Map(),HG:/[가-힣]/,NUM:/\d[\d,]*(?:\.\d+)?/g};
(function(){let l=null;try{l=localStorage.getItem('oa_lang');}catch(e){}
 if(!l){const n=(navigator.language||'ko').toLowerCase();l=n.startsWith('ko')?'ko':n.startsWith('ja')?'ja':/^zh-(tw|hk|mo|hant)/.test(n)?'zh-TW':n.startsWith('zh')?'zh-CN':n.startsWith('es')?'es':n.startsWith('pt')?'pt-BR':n.startsWith('fr')?'fr':n.startsWith('de')?'de':n.startsWith('ru')?'ru':n.startsWith('it')?'it':n.startsWith('pl')?'pl':n.startsWith('tr')?'tr':'en';}
 if(!LANGS.some(x=>x[0]===l))l='en';if(l!=='ko'&&!(typeof I18N_DATA!=='undefined'&&I18N_DATA[l]))l=I18N_DATA&&I18N_DATA.en?'en':'ko';I18N.lang=l;
 if(l!=='ko'){const d=I18N_DATA[l],m=new Map();for(const i in d)if(d[i]!=null)m.set(I18N_KEYS[+i],d[i]);if(l!=='en'&&I18N_DATA.en){const e=I18N_DATA.en;for(const i in e){const k=I18N_KEYS[+i];if(e[i]!=null&&!m.has(k))m.set(k,e[i]);}}I18N.map=m;}
 document.documentElement.lang=l;})();
function trExact(s){const nums=[];const key=s.replace(I18N.NUM,m=>{nums.push(m);return'#';});const t=I18N.map.get(key);if(t===undefined)return null;let i=0;return t.replace(/#/g,()=>nums[i++]??'#');}
const SEPS=['\n','  |  ',' | ',' — ',' – ',' → ',' · ',': ',', ',' / '];
function trGreedy(p){const tk=p.split(' ');const out=[];let i=0;while(i<tk.length){if(!I18N.HG.test(tk[i])){out.push(tk[i]);i++;continue;}let hit=null,j;
 for(j=tk.length;j>i;j--){const w=tk.slice(i,j).join(' ');if(!I18N.HG.test(w))continue;const q=trExact(w)??trExact(w+':');if(q!==null){hit=q;break;}}
 if(hit!==null){out.push(w2(hit,tk.slice(i,j).join(' ')));i=j;}else{out.push(tk[i]);i++;}}return out.join(' ');}
const w2=(q,w)=>/:$/.test(q)&&!/:$/.test(w)?q.slice(0,-1):q;
function trPiece(p,lv){const t=p.trim();if(!t||!I18N.HG.test(t))return p;const lead=p.match(/^\s*/)[0],trail=p.match(/\s*$/)[0];
 let q=trExact(t);if(q===null){const m=t.match(/^([^가-힣]*)(.*?)([^가-힣]*)$/);if(m&&m[2]&&m[2]!==t){const q2=trExact(m[2]);if(q2!==null)q=m[1]+q2+m[3];}}
 if(q!==null)return lead+q+trail;
 for(let k=lv;k<SEPS.length;k++){if(t.includes(SEPS[k]))return lead+t.split(SEPS[k]).map(x=>trPiece(x,k+1)).join(SEPS[k])+trail;}
 return lead+trGreedy(t)+trail;}
/* v20.7: 숫자만 바뀌는 문장(점수·시간·개수)은 한 번만 번역해 두고 숫자만 다시 채움 → 캐시 폭증·반복 번역 방지 */
function tr(s){if(I18N.lang==='ko'||!s||!I18N.HG.test(s))return s;const c=I18N.cache.get(s);if(c!==undefined)return c;
 const nums=[];const norm=s.replace(I18N.NUM,m=>{nums.push(m);return'\u0001';});let tpl=I18N.tpl.get(norm);
 if(tpl===undefined){const probe=norm.replace(/\u0001/g,'#');const r0=trPiece(probe,0);tpl=(r0.split('#').length-1)===nums.length?r0:null;if(tpl===null)tpl=false;if(I18N.tpl.size>4000)I18N.tpl.clear();I18N.tpl.set(norm,tpl);}
 let r;if(tpl!==false){let i=0;r=tpl.replace(/#/g,()=>nums[i++]??'');}else r=trPiece(s,0);
 if(I18N.cache.size>3000)I18N.cache.clear();I18N.cache.set(s,r);if(I18N.HG.test(r)&&window.__i18nMiss.size<3000)window.__i18nMiss.add(s.trim());return r;}
window.tr=tr;
if(I18N.lang!=='ko'){
 const ATTR=['placeholder','title','aria-label'];
 const SKIP=/^(SCRIPT|STYLE|TEXTAREA|NOSCRIPT)$/;const doText=n=>{const pe=n.parentNode;if(pe&&SKIP.test(pe.nodeName))return;const v=n.nodeValue;if(v&&I18N.HG.test(v)){const t=tr(v);if(t!==v)n.nodeValue=t;}};
 const doEl=el=>{for(const a of ATTR){const v=el.getAttribute&&el.getAttribute(a);if(v&&I18N.HG.test(v)){const t=tr(v);if(t!==v)el.setAttribute(a,t);}}};
 const walk=root=>{if(root.nodeType===3){doText(root);return;}if(root.nodeType!==1)return;if(root.tagName==='SCRIPT'||root.tagName==='STYLE')return;doEl(root);
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT,{acceptNode:n=>n.nodeType===1&&(n.tagName==='SCRIPT'||n.tagName==='STYLE')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});let n;while(n=w.nextNode()){if(n.nodeType===3)doText(n);else doEl(n);}};
 walk(document.body);document.title=tr(document.title);
 new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')doText(m.target);else if(m.type==='attributes')doEl(m.target);else m.addedNodes.forEach(walk);}})
  .observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATTR});
 /* 캔버스 글자 */
 const C2=CanvasRenderingContext2D.prototype;for(const fn of['fillText','strokeText']){const o=C2[fn];C2[fn]=function(t,x,y,mw){if(typeof t==='string'&&I18N.HG.test(t)){const s2=tr(t);if(s2!==t){t=s2;if(mw===undefined){const W=this.canvas.width,al=this.textAlign;mw=(al==='center'?Math.min(x,W-x)*2:al==='right'||al==='end'?x:W-x)*.94;if(!(mw>8))mw=undefined;}}}return mw===undefined?o.call(this,t,x,y):o.call(this,t,x,y,mw);};}
 {const o=C2.measureText;C2.measureText=function(t){if(typeof t==='string'&&I18N.HG.test(t))t=tr(t);return o.call(this,t);};}
 /* alert/confirm 대비 */const _al=window.alert;window.alert=m=>_al(tr(String(m)));
 const st=document.createElement('style');st.textContent=`body{overflow-wrap:break-word}#toast,.callout .bx{white-space:normal!important;max-width:min(88vw,520px)!important;text-align:center}#title .t-item .l,#hangar .tab,.hgAct button,.hgU b{hyphens:auto}
.hgSt div{grid-template-columns:minmax(52px,auto) 1fr 34px!important}.hgSt div{white-space:nowrap}
#bombBtn,#blinkBtn{font-size:12px!important;white-space:nowrap;overflow:hidden;padding:0 3px;letter-spacing:-.02em}
#hud .bl .row{flex-wrap:nowrap}#hud .bl .row .lbl{white-space:nowrap;flex:none}
#tname{font-size:14px!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
#hud .bl{width:min(270px,40vw)!important}#hud .stats{gap:10px!important}#hud .stat .lbl{display:block;font-size:10px;max-width:70px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin:0 auto}`;document.head.appendChild(st);}
/* ================= 언어 선택 ================= */
{const st=document.createElement('style');st.textContent=`
@font-face{font-family:"Noto Sans KR";src:local("Noto Sans"),local("Roboto"),local("Segoe UI"),local("Helvetica Neue"),local("Arial"),local("DejaVu Sans"),local("Liberation Sans");unicode-range:U+0000-024F,U+0370-03FF,U+0400-052F,U+1E00-1EFF,U+2000-206F}
@font-face{font-family:"Black Han Sans";src:local("Arial Black"),local("Roboto Black"),local("Arial"),local("DejaVu Sans");font-weight:100 900;unicode-range:U+0000-024F,U+0400-052F}
#langBtn{all:unset;box-sizing:border-box;cursor:pointer;position:absolute;top:66px;right:14px;z-index:5;display:flex;align-items:center;gap:6px;padding:6px 11px;border:1px solid rgba(140,200,255,.35);background:rgba(8,18,36,.72);border-radius:18px;color:#dff2ff;font:700 13px "Noto Sans KR",system-ui,sans-serif}
#langBtn svg{width:16px;height:16px;stroke:#7fd8ff;fill:none;stroke-width:1.7}
#langBtn:hover{border-color:#7fd8ff}
#langM{position:fixed;inset:0;z-index:90;display:none;align-items:center;justify-content:center;background:rgba(0,2,10,.78);backdrop-filter:blur(4px)}#langM.on{display:flex}
#langM .bx{width:min(560px,92vw);max-height:88vh;overflow:auto;padding:20px 18px 16px;border-radius:16px;border:1px solid rgba(120,190,255,.35);background:linear-gradient(170deg,#0c1834,#050913);color:#e8f2ff;box-shadow:0 0 60px rgba(60,140,255,.25)}
#langM h3{margin:0 0 4px;font:800 19px system-ui,sans-serif;text-align:center;letter-spacing:.04em}#langM .sub{text-align:center;font:600 11px "Chakra Petch",monospace;letter-spacing:.3em;color:#6f93b8;margin-bottom:14px}
#langM .g{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}
#langM .g button{all:unset;box-sizing:border-box;cursor:pointer;padding:11px 12px;border-radius:10px;border:1px solid rgba(110,160,210,.25);background:rgba(10,22,44,.85);display:flex;flex-direction:column;gap:2px;transition:border-color .12s,transform .12s}
#langM .g button:hover{border-color:#7fd8ff;transform:translateY(-1px)}#langM .g button.on{border-color:#46e6ff;box-shadow:0 0 0 1px #46e6ff;background:rgba(40,120,180,.25)}
#langM .g b{font:700 15px system-ui,sans-serif}#langM .g span{font:600 10.5px "Chakra Petch",system-ui,monospace;letter-spacing:.06em;color:#7f9cbc}
#langM .cl{display:block;margin:14px auto 0;padding:9px 26px;border-radius:9px;border:0;background:#1c2540;color:#cfe;font:700 13px system-ui;cursor:pointer}
@media (max-width:760px){#langBtn{top:62px;right:12px;padding:5px 10px;font-size:12px}#langM .g{grid-template-columns:1fr 1fr}}`;document.head.appendChild(st);
 const cur=LANGS.find(x=>x[0]===I18N.lang)||LANGS[0];
 const b=document.createElement('button');b.id='langBtn';b.type='button';b.setAttribute('aria-label','Language');b.innerHTML=`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.8 3 2.8 15 0 18M12 3c-2.8 3-2.8 15 0 18"/></svg><span>${cur[1]}</span>`;document.getElementById('title').appendChild(b);
 const m=document.createElement('div');m.id='langM';m.innerHTML=`<div class="bx"><h3>🌐 Language · 언어</h3><div class="sub">SELECT LANGUAGE</div><div class="g">${LANGS.map(([c,n,e])=>`<button type="button" data-lang="${c}" class="${c===I18N.lang?'on':''}"><b>${n}</b><span>${e}</span></button>`).join('')}</div><button class="cl" type="button">✕</button></div>`;
 document.body.appendChild(m);
 b.addEventListener('click',()=>{typeof SFX!=='undefined'&&SFX.click&&SFX.click();m.classList.add('on');});
 m.addEventListener('click',e=>{if(e.target===m||e.target.closest('.cl')){m.classList.remove('on');return;}const t=e.target.closest('[data-lang]');if(!t)return;const l=t.dataset.lang;
  if(l===I18N.lang){m.classList.remove('on');return;}try{localStorage.setItem('oa_lang',l);if(typeof persist==='function')persist();}catch(err){}
  m.querySelector('.bx').innerHTML=`<h3 style="padding:30px 0">${LANGS.find(x=>x[0]===l)[1]} …</h3>`;setTimeout(()=>location.reload(),150);});
 addEventListener('keydown',e=>{if(e.code==='Escape'&&m.classList.contains('on'))m.classList.remove('on');});}
window.I18N=I18N;window.LANGS=LANGS;
