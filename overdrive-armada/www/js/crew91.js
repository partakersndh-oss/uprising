/* v23.0 — 승무원 4인 · 통신 HUD · THE FORGOTTEN FLEET 스토리 플래그
   · ARIA(전술) / RAVEN(사령관) / LUNA(정비) / SERA(정보) — 표정 6종씩, 게임에 내장된 SVG 벡터 초상(외부 이미지 없음)
   · 통신: 실제 게임 상태에서만 발생(이벤트 연결 + 0.5초 간격 상태 확인), 우선순위 큐·쿨다운·중복 방지, 입력 차단·일시정지 없음
   · 통신 기록 저장, 승무원 도감, 스토리 플래그 7개(점진 공개) */
'use strict';
const CM={q:[],cur:null,cd:{},once:{},t:0,poll:0,wl:[],el:null};
const cmKo=()=>{try{return (I18N.lang||'ko')==='ko';}catch(e){return true;}};
const cmT=p=>{const s=Array.isArray(p)?(cmKo()?p[0]:p[1]):p;return typeof cmName==='function'&&typeof s==='string'?cmName(s):s;};
const CREW={
 aria:{name:'ARIA',role:['전술 담당 파일럿','TACTICAL OFFICER'],col:'#25BFFF',quote:['정확한 판단이 승리를 만듭니다.','Precise judgment wins battles.'],
  per:['말투는 딱딱하고 퉁명스러워 보이지만, 누구보다 동료를 걱정하는 상냥한 사람. 누구에게나 존댓말을 쓴다.','Stiff and curt on the surface, but kinder than anyone and always worried about her wingmates. Unfailingly polite.'],bg:['제7함대 최연소 전술 장교. 적 편대의 움직임을 읽어 조종사에게 회피 경로를 알려 준다.','The youngest tactical officer of the 7th Fleet. She reads enemy formations and calls out escape lanes.'],
  ex:['base','focus','alert','surprise','worry','smile']},
 raven:{name:'RAVEN',role:['함대 사령관','FLEET COMMANDER'],col:'#F5B942',quote:['전 함대, 전투 대형을 유지하라!','All ships, hold battle formation!'],
  per:['침착하고 권위 있지만 부하를 소중히 여긴다.','Calm and commanding, yet protective of his crew.'],bg:['아마다 함대를 이끄는 사령관. 오래전 사라진 함대에 대해 무언가 알고 있는 듯하다.','Commander of the Armada. He seems to know something about a fleet that vanished long ago.'],
  ex:['base','command','anger','alert','resolve','smile']},
 luna:{name:'LUNA',role:['정비 및 기술 담당','ENGINEER'],col:'#FF9D38',quote:['걱정 마요! 바로 수리할게요!','Don\'t worry! I\'ll fix it right away!'],
  per:['명랑하고 적극적이며 문제 해결을 즐긴다.','Cheerful, hands-on, and loves solving problems.'],bg:['격납고의 수석 정비사. 기체와 호위기를 손수 고치고, 낯선 장치를 보면 뜯어보고 싶어 한다.','Chief mechanic of the hangar. She patches up ships and escorts by hand and can\'t resist taking strange devices apart.'],
  ex:['base','focus','surprise','worry','joy','confident']},
 sera:{name:'SERA',role:['정보 분석 담당','INTELLIGENCE OFFICER'],col:'#A879FF',quote:['모든 단서는 이미 분석을 마쳤어요.','Every clue has already been analyzed.'],
  per:['논리적이고 신중하며 미스터리한 정보를 좋아한다.','Logical, careful, and drawn to mysteries.'],bg:['정보 분석관. 여러 섹터에서 반복되는 미확인 신호를 추적하고 있다.','Intelligence analyst tracking an unidentified signal that keeps repeating across sectors.'],
  ex:['base','focus','doubt','alert','surprise','smile']},
 daniel:{name:'DANIEL',role:['민간 수송선 조종사','CIVILIAN PILOT'],col:'#5FE08A',quote:['약속한 짐은 꼭 배달합니다!','A promised cargo always gets delivered!'],
  per:['넉살 좋고 겁이 없지만, 실린 짐 앞에서는 진지하다.','Easygoing and fearless, but serious about what he carries.'],bg:['수송선 「민들레」의 조종사. 무장 하나 없는 배로 전선 병원에 의약품을 나른다.','Pilot of the transport Dandelion. He hauls medicine to front-line hospitals in a ship without a single gun.'],
  ex:['base','alert','worry','smile','joy','focus'],guest:1},
 elena:{name:'ELENA',role:['의무관 · 여객선 아우로라','MEDICAL OFFICER'],col:'#8FD3FF',quote:['한 명도 두고 가지 않아요.','We leave no one behind.'],
  per:['부드럽지만 환자와 승객 일에는 물러서지 않는다.','Gentle, yet immovable when patients and passengers are at stake.'],bg:['여객선 「아우로라」의 의무관. 조난 신호와 탈출 포드 구조 요청은 대개 그녀의 목소리로 온다.','Medical officer of the liner Aurora. Distress calls and pod-rescue requests usually come in her voice.'],
  ex:['base','alert','worry','smile','joy','focus'],guest:1}};
/* ---------- 초상 SVG ---------- */
const CM_EX={base:{e:1,b:0,m:'flat'},focus:{e:.72,b:-.22,m:'flat'},alert:{e:1.12,b:-.5,m:'shout'},surprise:{e:1.3,b:.35,by:-2.5,m:'o'},worry:{e:1,b:.6,m:'frown',sw:1},smile:{e:.86,b:.1,m:'smile',bl:1},
 command:{e:.9,b:-.42,m:'open'},anger:{e:.74,b:-.85,m:'shout'},resolve:{e:.8,b:-.32,m:'flat'},joy:{e:0,b:.15,m:'grin',bl:1},confident:{e:.88,b:-.2,m:'smirk'},doubt:{e:.68,b:-.1,ba:1,m:'flat'}};
const CM_LOOK={
 aria:{skin:'#ffe3d2',sh:'#f2bfa8',hair:'#1a2350',hl:'#3f5cb4',eye:'#2a9cff',eye2:'#9be0ff',ew:9.6,eh:11.5,jaw:0},
 raven:{skin:'#f3c9a8',sh:'#d9a684',hair:'#14151c',hl:'#3a3f55',eye:'#b8862a',eye2:'#f5d27a',ew:8.8,eh:6.6,jaw:1},
 luna:{skin:'#ffe0c8',sh:'#f4b998',hair:'#ff8424',hl:'#ffc070',eye:'#e8881a',eye2:'#ffe08a',ew:10,eh:12.2,jaw:0},
 sera:{skin:'#fde4dc',sh:'#ecbfb8',hair:'#5a34b8',hl:'#a078f0',eye:'#8a4ae8',eye2:'#d8b8ff',ew:9.2,eh:10.4,jaw:0},
 daniel:{skin:'#f6d2b4',sh:'#dfae8c',hair:'#6a3c22',hl:'#a8683c',eye:'#b8741a',eye2:'#f0c070',ew:8.8,eh:8,jaw:1},
 elena:{skin:'#ffe6d8',sh:'#f0c2b0',hair:'#d8b888',hl:'#f6e2b8',eye:'#2a8ce8',eye2:'#a8dcff',ew:9.4,eh:11,jaw:0}};
function cmEye(cx,cy,L,ex,side){const o=ex.e,w=L.ew,h=L.eh*Math.max(.25,o);if(o===0)return `<path d="M${cx-w} ${cy+1} Q${cx} ${cy-6} ${cx+w} ${cy+1}" fill="none" stroke="#2a1c24" stroke-width="2.1" stroke-linecap="round"/>`;
 const id='c'+Math.random().toString(36).slice(2,7);return `<clipPath id="${id}"><path d="M${cx-w} ${cy} Q${cx-w*.4} ${cy-h} ${cx+w*.3} ${cy-h*.92} Q${cx+w} ${cy-h*.6} ${cx+w} ${cy} Q${cx+w*.5} ${cy+h*.72} ${cx} ${cy+h*.72} Q${cx-w*.7} ${cy+h*.6} ${cx-w} ${cy}Z"/></clipPath>
 <g clip-path="url(#${id})"><rect x="${cx-w-1}" y="${cy-h-1}" width="${w*2+2}" height="${h*2+2}" fill="#fff"/><ellipse cx="${cx}" cy="${cy-.4}" rx="${w*.7}" ry="${L.eh*.9}" fill="${L.eye}"/><ellipse cx="${cx}" cy="${cy+L.eh*.3}" rx="${w*.5}" ry="${L.eh*.5}" fill="${L.eye2}" opacity=".85"/>
 <ellipse cx="${cx}" cy="${cy-.6}" rx="${w*.26}" ry="${L.eh*.4}" fill="#0c0a18"/><rect x="${cx-w}" y="${cy-h-1}" width="${w*2}" height="${h*.5}" fill="#000" opacity=".28"/><circle cx="${cx-w*.3}" cy="${cy-L.eh*.36}" r="${w*.2}" fill="#fff"/><circle cx="${cx+w*.3}" cy="${cy+L.eh*.3}" r="${w*.1}" fill="#fff" opacity=".9"/></g>
 <path d="M${cx-w-1.2*side} ${cy+.6} Q${cx-w*.4} ${cy-h-1.2} ${cx+w*.3} ${cy-h*.92-1} Q${cx+w+.6} ${cy-h*.6} ${cx+w+1.4*side} ${cy-.6}" fill="none" stroke="#1c1220" stroke-width="1.7" stroke-linecap="round"/>
 <path d="M${cx-w*.5} ${cy+h*.74} Q${cx} ${cy+h*.86} ${cx+w*.6} ${cy+h*.66}" fill="none" stroke="#5a3a40" stroke-width=".7" opacity=".7"/>`;}
function cmBrow(cx,cy,L,ex,side,raven){const t=ex.b*(ex.ba&&side<0?-1.6:1),y=cy+(ex.by||0),w=L.ew+1.5;const inner=y-t*3.4,outer=y+t*1.6;/* t<0: 안쪽이 내려감(단호·분노), t>0: 안쪽이 올라감(걱정) */
 return `<path d="M${cx-side*w*.95} ${outer} Q${cx} ${Math.min(inner,outer)-1.6} ${cx+side*w*.95} ${inner}" fill="none" stroke="${raven?'#101016':'#2a2030'}" stroke-width="${raven?2.8:1.6}" stroke-linecap="round"/>`;}
function cmMouth(x,y,m){const s='#8a3040';switch(m){
 case'smile':return `<path d="M${x-6} ${y-1} Q${x} ${y+5} ${x+6} ${y-1}" fill="none" stroke="${s}" stroke-width="1.6" stroke-linecap="round"/>`;
 case'grin':return `<path d="M${x-7.5} ${y-2} Q${x} ${y+9} ${x+7.5} ${y-2}Z" fill="#7a2030"/><path d="M${x-6} ${y-1.4} Q${x} ${y+1} ${x+6} ${y-1.4}" fill="#fff"/><path d="M${x-7.5} ${y-2} Q${x} ${y+9} ${x+7.5} ${y-2}Z" fill="none" stroke="${s}" stroke-width="1.2"/>`;
 case'smirk':return `<path d="M${x-5} ${y+.5} Q${x+1} ${y+2.5} ${x+6.5} ${y-2.2}" fill="none" stroke="${s}" stroke-width="1.6" stroke-linecap="round"/>`;
 case'frown':return `<path d="M${x-5} ${y+2.2} Q${x} ${y-1.6} ${x+5} ${y+2.2}" fill="none" stroke="${s}" stroke-width="1.5" stroke-linecap="round"/>`;
 case'o':return `<ellipse cx="${x}" cy="${y+1.5}" rx="3.2" ry="4.2" fill="#6a1c2a" stroke="${s}" stroke-width="1"/>`;
 case'open':return `<path d="M${x-5} ${y-.5} Q${x} ${y+6} ${x+5} ${y-.5}Z" fill="#6a1c2a" stroke="${s}" stroke-width="1.1"/>`;
 case'shout':return `<path d="M${x-6} ${y-2} Q${x} ${y-3} ${x+6} ${y-2} Q${x+4.5} ${y+8} ${x} ${y+8} Q${x-4.5} ${y+8} ${x-6} ${y-2}Z" fill="#6a1c2a" stroke="${s}" stroke-width="1.1"/><path d="M${x-4.6} ${y-1.6} Q${x} ${y-.4} ${x+4.6} ${y-1.6}" fill="#fff"/><ellipse cx="${x}" cy="${y+6}" rx="2.6" ry="1.4" fill="#e07080"/>`;
 default:return `<path d="M${x-4.5} ${y+.6} Q${x} ${y+1.6} ${x+4.5} ${y+.6}" fill="none" stroke="${s}" stroke-width="1.5" stroke-linecap="round"/>`;}}
function cmSVG(id,exName){const L=CM_LOOK[id],C=CREW[id],ex=CM_EX[exName]||CM_EX.base;const H=L.hair,HL=L.hl,col=C.col;let back='',front='',body='',acc='';
 const face=L.jaw?`M38 62 Q36 38 60 36 Q84 38 82 62 Q82 80 72 92 Q66 100 60 101 Q54 100 48 92 Q38 80 38 62Z`:`M38 62 Q36 37 60 35 Q84 37 82 62 Q81 80 70 92 Q64 99 60 100 Q56 99 50 92 Q39 80 38 62Z`;
 if(id==='aria'||id==='elena'){back=`<path d="M26 60 Q22 24 60 20 Q98 24 94 60 L100 132 L84 140 L80 96 L40 96 L36 140 L20 132Z" fill="${H}"/><path d="M30 70 Q28 110 26 130 M92 72 Q94 108 96 128" stroke="${HL}" stroke-width="1.4" fill="none" opacity=".6"/>`;
  front=`<path d="M32 66 Q26 30 60 24 Q94 30 88 66 Q86 50 80 44 Q74 58 66 46 Q62 60 54 46 Q48 60 42 46 Q34 52 32 66Z" fill="${H}"/><path d="M44 34 Q56 28 70 32" stroke="${HL}" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".8"/><path d="M34 62 Q30 84 36 100 L40 78Z M86 62 Q90 84 84 100 L80 78Z" fill="${H}"/>`;
  body=`<path d="M18 140 Q20 112 46 106 L60 116 L74 106 Q100 112 102 140Z" fill="#eef4ff"/><path d="M46 106 L60 122 L74 106 L70 102 L60 112 L50 102Z" fill="#1c3a8a"/><path d="M22 128 Q30 114 44 110 M98 128 Q90 114 76 110" stroke="${col}" stroke-width="2.2" fill="none"/><circle cx="60" cy="128" r="3" fill="${col}"/>`;
  acc=`<rect x="29" y="60" width="7" height="13" rx="3" fill="#dfe8f8" stroke="${col}" stroke-width="1"/><path d="M32 73 Q34 90 46 92" stroke="#aab8d0" stroke-width="1.4" fill="none"/><circle cx="47" cy="92" r="1.8" fill="${col}"/><path d="M74 30 l8 -3 l-2 7z" fill="${col}"/>`;}
 else if(id==='raven'||id==='daniel'){back=`<path d="M32 58 Q28 22 60 20 Q92 22 88 58 L84 46 L36 46Z" fill="${H}"/>`;
  front=`<path d="M33 60 Q28 26 58 21 L52 30 L66 20 L62 30 L78 23 L72 33 L88 32 Q92 46 87 60 Q84 46 78 42 L72 50 L66 40 L58 50 L52 40 L44 50 L40 44 Q34 50 33 60Z" fill="${H}"/><path d="M46 30 Q58 24 72 28" stroke="${HL}" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7"/>`;
  body=`<path d="M12 140 Q14 110 44 104 L60 112 L76 104 Q106 110 108 140Z" fill="#16224a"/><path d="M44 104 L60 126 L76 104 L72 98 L60 108 L48 98Z" fill="#0c1430" stroke="${col}" stroke-width="1"/><path d="M60 112 L60 140" stroke="${col}" stroke-width="1.2"/><rect x="10" y="108" width="26" height="8" rx="3" fill="${col}" transform="rotate(-14 23 112)"/><rect x="84" y="108" width="26" height="8" rx="3" fill="${col}" transform="rotate(14 97 112)"/><circle cx="52" cy="124" r="1.6" fill="${col}"/><circle cx="52" cy="132" r="1.6" fill="${col}"/><path d="M70 120 l6 0 l-3 5z" fill="${col}"/>`;
  acc=`<path d="M46 84 Q60 88 74 84" stroke="#b08060" stroke-width=".6" fill="none" opacity=".5"/>`;}
 else if(id==='luna'){back=`<path d="M30 60 Q26 24 60 20 Q94 24 90 60 L90 84 L30 84Z" fill="${H}"/><path d="M26 50 Q4 44 6 78 Q8 100 22 104 Q16 84 30 70Z M94 50 Q116 44 114 78 Q112 100 98 104 Q104 84 90 70Z" fill="${H}"/><path d="M12 70 Q12 90 20 98 M108 70 Q108 90 100 98" stroke="${HL}" stroke-width="1.6" fill="none" opacity=".7"/><circle cx="27" cy="50" r="4" fill="#4a5262"/><circle cx="93" cy="50" r="4" fill="#4a5262"/>`;
  front=`<path d="M32 66 Q26 30 60 24 Q94 30 88 66 Q86 54 82 48 L76 60 L70 46 L62 60 L56 46 L48 60 L42 48 Q34 54 32 66Z" fill="${H}"/><path d="M42 36 Q56 28 74 34" stroke="${HL}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
  body=`<path d="M18 140 Q20 112 46 106 L60 114 L74 106 Q100 112 102 140Z" fill="#5a6272"/><path d="M18 140 Q20 118 36 110 L42 140Z M102 140 Q100 118 84 110 L78 140Z" fill="${col}"/><path d="M46 106 L60 120 L74 106" fill="none" stroke="#2a2e38" stroke-width="3"/><rect x="52" y="124" width="16" height="9" rx="2" fill="#2a2e38" stroke="${col}" stroke-width="1"/>`;
  acc=`<path d="M32 40 Q60 30 88 40 L88 46 Q60 36 32 46Z" fill="#3a3f4c"/><ellipse cx="47" cy="37" rx="10" ry="6.5" fill="#2a2e38" stroke="#c8ccd8" stroke-width="1.6"/><ellipse cx="73" cy="37" rx="10" ry="6.5" fill="#2a2e38" stroke="#c8ccd8" stroke-width="1.6"/><ellipse cx="47" cy="37" rx="7" ry="4.2" fill="#7fd8ff" opacity=".8"/><ellipse cx="73" cy="37" rx="7" ry="4.2" fill="#7fd8ff" opacity=".8"/><path d="M43 35 l4 -1 M69 35 l4 -1" stroke="#fff" stroke-width="1.2" stroke-linecap="round"/><circle cx="44" cy="80" r=".9" fill="#d08a6a"/><circle cx="47" cy="82" r=".9" fill="#d08a6a"/><circle cx="76" cy="80" r=".9" fill="#d08a6a"/><circle cx="73" cy="82" r=".9" fill="#d08a6a"/>`;}
 else{back=`<path d="M26 60 Q22 24 60 20 Q98 24 94 60 L98 136 L80 140 L78 96 L42 96 L40 140 L22 136Z" fill="${H}"/><path d="M92 40 Q112 46 108 84 Q106 110 96 120 Q100 90 90 64Z" fill="${H}"/><path d="M102 60 Q104 90 98 110" stroke="${HL}" stroke-width="1.6" fill="none" opacity=".7"/>`;
  front=`<path d="M32 66 Q26 30 60 24 Q94 30 88 66 Q88 52 82 44 Q70 40 60 60 Q56 44 40 44 Q34 52 32 66Z" fill="${H}"/><path d="M40 44 Q54 38 60 60 Q52 50 36 58Z" fill="${H}"/><path d="M46 32 Q60 26 76 32" stroke="${HL}" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M34 62 Q30 86 36 104 L40 78Z M86 62 Q90 86 84 104 L80 78Z" fill="${H}"/>`;
  body=`<path d="M18 140 Q20 112 46 106 L60 116 L74 106 Q100 112 102 140Z" fill="#e8e4f4"/><path d="M46 106 L60 124 L74 106 L70 101 L60 112 L50 101Z" fill="#3a2470"/><path d="M24 130 Q30 116 44 110 M96 130 Q90 116 76 110" stroke="${col}" stroke-width="2" fill="none"/><path d="M56 128 h8 v6 h-8z" fill="${col}"/>`;
  acc=`<rect x="38" y="58.5" width="21" height="17" rx="5" fill="rgba(200,220,255,.18)" stroke="#d8dcec" stroke-width="1.3"/><rect x="61" y="58.5" width="21" height="17" rx="5" fill="rgba(200,220,255,.18)" stroke="#d8dcec" stroke-width="1.3"/><path d="M59 66 h2 M38 64 l-4 -2 M82 64 l4 -2" stroke="#d8dcec" stroke-width="1.2"/><path d="M43 62 l5 -1.4" stroke="#fff" stroke-width="1" opacity=".8"/>`;}
 const ey=68,bx=0;const brY=ey-L.eh*Math.max(.5,Math.min(1,ex.e||.5))-4.2;
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="8 14 104 126"><defs><linearGradient id="bg${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity=".55"/><stop offset="1" stop-color="#060a16"/></linearGradient></defs>
 <rect x="8" y="14" width="104" height="126" fill="#0a1020"/><rect x="8" y="14" width="104" height="126" fill="url(#bg${id})"/><path d="M8 40 L112 26 M8 70 L112 56 M8 100 L112 86" stroke="${col}" stroke-width=".5" opacity=".25"/>
 ${back}<path d="M51 94 L51 110 Q60 116 69 110 L69 94Z" fill="${L.sh}"/>${body}<path d="${face}" fill="${L.skin}"/><path d="M40 70 Q42 84 52 94 Q44 88 40 70Z M80 70 Q78 84 68 94 Q76 88 80 70Z" fill="${L.sh}" opacity=".55"/>
 <ellipse cx="37.5" cy="68" rx="3" ry="5.5" fill="${L.skin}"/><ellipse cx="82.5" cy="68" rx="3" ry="5.5" fill="${L.skin}"/>
 ${ex.bl?`<ellipse cx="45" cy="78" rx="5.5" ry="2.6" fill="#ff8a90" opacity=".5"/><ellipse cx="75" cy="78" rx="5.5" ry="2.6" fill="#ff8a90" opacity=".5"/>`:''}
 ${cmEye(48.5,ey,L,ex,1)}${cmEye(71.5,ey,L,ex,-1)}${cmBrow(48.5,brY,L,ex,1,id==='raven')}${cmBrow(71.5,brY,L,ex,-1,id==='raven')}
 <path d="M60 76 l-1.6 5 l2.4 .6" fill="none" stroke="${L.sh}" stroke-width="1.1" stroke-linecap="round"/>${cmMouth(60,88.5,ex.m)}
 ${ex.sw?`<path d="M86 50 q3 5 0 8 q-3 -3 0 -8z" fill="#9fdcff" stroke="#5aa8e0" stroke-width=".6"/>`:''}${front}${acc}</svg>`;}
const CM_URL={};
/* ---------- 그림 교체 ----------
   우선순위: ① 도감에서 올린 그림(이 기기에 저장, 키 oa_crew_img) → ② 빌드에 넣은 그림(window.CREW_IMG) → ③ 내장 벡터 그림
   키 이름: aria_base · aria_focus … (인물_표정). 표정 그림이 없으면 그 인물의 base 그림을 사용 */
const CIMG={u:{}};try{CIMG.u=JSON.parse(localStorage.getItem('oa_crew_img')||'{}')||{};}catch(e){CIMG.u={};}
function cmImgSave(){try{localStorage.setItem('oa_crew_img',JSON.stringify(CIMG.u));return true;}catch(e){return false;}}
function cmPortrait(id,ex){const k=id+'_'+ex,b=id+'_base';const X=window.CREW_IMG||{};const hit=CIMG.u[k]||X[k]||CIMG.u[b]||X[b];if(hit)return hit;if(!CM_URL[k])CM_URL[k]='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(cmSVG(id,ex));return CM_URL[k];}
function cmImgHas(id,ex){const k=id+'_'+ex;return CIMG.u[k]?'u':(window.CREW_IMG||{})[k]?'b':'';}
/* 올린 그림을 초상 비율(104:126)로 가운데·위쪽 기준으로 잘라 312×378 JPEG로 저장 */
function cmImgPick(id,ex){const inp=document.createElement('input');inp.type='file';inp.accept='image/*';inp.onchange=()=>{const f=inp.files&&inp.files[0];if(!f)return;const url=URL.createObjectURL(f),im=new Image();im.onload=()=>{try{const W=312,H=378,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');const sc=Math.max(W/im.width,H/im.height),w=im.width*sc,h=im.height*sc;g.fillStyle='#0a1020';g.fillRect(0,0,W,H);g.drawImage(im,(W-w)/2,Math.min(0,(H-h)*.18),w,h);
    CIMG.u[id+'_'+ex]=c.toDataURL('image/jpeg',.86);if(!cmImgSave()){delete CIMG.u[id+'_'+ex];toast(cmKo()?'저장 공간이 부족해 그림을 저장하지 못했어요':'Not enough storage to save the image',true);}else toast(cmKo()?'그림을 교체했어요':'Portrait replaced',true);}catch(e){}URL.revokeObjectURL(url);cmOpenScr('crew');};im.src=url;};inp.click();}
function cmImgReset(id){for(const k of Object.keys(CIMG.u))if(k.startsWith(id+'_'))delete CIMG.u[k];cmImgSave();cmOpenScr('crew');}
/* ---------- 저장 ---------- */
function cmSave(){const c=save.crew=save.crew||{};c.log=Array.isArray(c.log)?c.log:[];c.flags=c.flags||{};c.seen=c.seen||{};c.st=c.st||{};c.st.bk=c.st.bk||0;c.st.grp=c.st.grp||{};return c;}
cmSave();
/* ---------- 통신 패널 ---------- */
(function(){const st=document.createElement('style');st.textContent=`
#cmP{--fs:clamp(13px,.62vw + .5vh + 3px,22px);font-size:var(--fs);position:fixed;left:max(14px,env(safe-area-inset-left));top:112px;width:min(30em,66vw);z-index:8;pointer-events:none;display:flex;gap:.8em;padding:.6em .9em .7em .6em;background:linear-gradient(105deg,rgba(5,11,26,.93),rgba(7,15,34,.8) 70%,rgba(7,15,34,.62));border:1px solid color-mix(in srgb,var(--c) 55%,transparent);border-left:.22em solid var(--c);clip-path:polygon(0 0,calc(100% - .9em) 0,100% .9em,100% 100%,.9em 100%,0 calc(100% - .9em));opacity:0;transform:translateX(-1.2em);transition:opacity .25s,transform .25s;font-family:"Chakra Petch",system-ui,sans-serif}
#cmP.on{opacity:1;transform:none}#cmP.urg{border-color:#ff5a48;border-left-color:#ff5a48;background:linear-gradient(105deg,rgba(34,6,8,.93),rgba(24,8,14,.8))}
#cmP .pf{position:relative;flex:none;width:5.6em;height:6.8em}#cmP img{width:100%;height:100%;border:1px solid var(--c);background:#0a1020;object-fit:cover;object-position:50% 18%;clip-path:polygon(0 0,100% 0,100% calc(100% - .7em),calc(100% - .7em) 100%,0 100%);display:block}
#cmP .pf:after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(255,255,255,.05) 0 1px,transparent 1px 3px);pointer-events:none}
#cmP .b{min-width:0;flex:1;display:flex;flex-direction:column}#cmP .h{display:flex;align-items:center;gap:.5em;font-size:.62em;font-weight:700;letter-spacing:.24em;color:var(--c);white-space:nowrap}
#cmP.urg .h{color:#ff7a68}#cmP .wv{display:flex;gap:2px;align-items:center;height:1em}#cmP .wv i{width:2px;background:currentColor;animation:cmW .5s ease-in-out infinite alternate}
#cmP .wv i:nth-child(2){animation-delay:.1s}#cmP .wv i:nth-child(3){animation-delay:.22s}#cmP .wv i:nth-child(4){animation-delay:.05s}#cmP .wv i:nth-child(5){animation-delay:.3s}
@keyframes cmW{from{height:15%}to{height:100%}}
#cmP .n{font-weight:800;font-size:1.12em;color:#fff;letter-spacing:.06em;margin-top:.1em;line-height:1.2}#cmP .n small{font-weight:700;font-size:.6em;color:var(--c);letter-spacing:.12em;margin-left:.7em;vertical-align:.12em}
#cmP .ob{display:none;margin:.3em 0 .1em;padding:.32em .6em;background:linear-gradient(90deg,rgba(255,208,64,.26),rgba(255,208,64,.05));border-left:.2em solid #ffd040;font:800 1.08em/1.3 "Noto Sans KR",system-ui,sans-serif;color:#ffe9a0;text-shadow:0 0 .7em rgba(255,200,60,.5);word-break:keep-all}
#cmP .ob small{display:block;font:700 .56em "Chakra Petch",sans-serif;letter-spacing:.26em;color:#ffd040;margin-bottom:.1em}
#cmP.msn{border-color:#ffd040;border-left-color:#ffd040;width:min(33em,72vw)}#cmP.msn .ob{display:block}#cmP.msn .h{color:#ffd040}
#cmP .t{font:600 .95em/1.42 "Noto Sans KR",system-ui,sans-serif;color:#eef4ff;margin-top:.25em;word-break:keep-all;overflow-wrap:anywhere}
#cmP .br{height:2px;background:var(--c);margin-top:auto;transform-origin:left;opacity:.7}#cmP .t+.br{margin-top:.5em}
#m68{zoom:var(--hz,1)}body.cm-on #m68.on{transform:translateY(calc((var(--cmh,0px) + 122px)/var(--hz,1) - 112px))}
@media(max-height:480px){body.cm-on #m68.on{opacity:0;transform:none}}
@media(max-width:720px),(max-height:480px){#cmP{top:92px;--fs:12px;width:min(27em,62vw)}#cmP.msn{width:min(29em,66vw)}#cmP .pf{width:4.4em;height:5.4em}}
#crewScr{position:fixed;inset:0;z-index:60;background:rgba(3,6,14,.93);display:none;overflow:auto;font-family:"Chakra Petch","Noto Sans KR",system-ui,sans-serif;color:#e8f0ff}
#crewScr.on{display:block}#crewScr .w{max-width:980px;margin:0 auto;padding:18px 14px 40px}
#crewScr h2{font-size:20px;letter-spacing:.12em;margin:0 0 10px}#crewScr .tabs{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px}
#crewScr button{font:700 13px "Chakra Petch","Noto Sans KR",sans-serif;color:#cfe4ff;background:rgba(20,40,80,.5);border:1px solid rgba(90,170,255,.45);border-radius:9px;padding:7px 13px;cursor:pointer}
#crewScr button.a{background:rgba(40,120,220,.55);color:#fff;border-color:#7fd0ff}
#crewScr .cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(215px,1fr));gap:12px}
#crewScr .cd{border:1px solid var(--c);border-radius:12px;padding:10px;background:linear-gradient(160deg,rgba(10,18,40,.9),rgba(6,10,22,.9))}
#crewScr .cd .p{width:100%;aspect-ratio:104/126;border-radius:8px;border:1px solid var(--c);display:block}
#crewScr .cd h3{margin:8px 0 0;font-size:18px;letter-spacing:.08em}#crewScr .cd h3 small{font-size:11px;color:var(--c);margin-left:8px;letter-spacing:.1em}
#crewScr .cd p{font:500 12.5px/1.5 "Noto Sans KR",sans-serif;margin:6px 0 0;color:#cdd8ee}#crewScr .cd q{display:block;font:600 12.5px "Noto Sans KR",sans-serif;color:var(--c);margin-top:7px}
#crewScr .exs{display:grid;grid-template-columns:repeat(6,1fr);gap:4px;margin-top:8px}#crewScr .exs img{width:100%;border-radius:4px;border:1px solid rgba(255,255,255,.18)}
#crewScr .exb{padding:2px;border-radius:6px;display:flex;flex-direction:column;align-items:center;gap:1px;font-size:9px;line-height:1.1}#crewScr .exb span{white-space:nowrap}#crewScr .cd .p,#crewScr .exs img,#cmP img{object-fit:cover;object-position:50% 18%}#crewScr .exs img{aspect-ratio:104/126}
#crewScr .lg{border-left:3px solid var(--c);background:rgba(12,20,44,.7);border-radius:6px;padding:7px 10px;margin-bottom:6px;font:500 13px/1.45 "Noto Sans KR",sans-serif}
#crewScr .lg b{color:var(--c);font-family:"Chakra Petch",sans-serif;letter-spacing:.08em;margin-right:8px}#crewScr .lg i{font-style:normal;font-size:10.5px;color:#8fa2c4;margin-left:8px}
#crewScr .fl{border:1px solid rgba(168,121,255,.5);border-radius:10px;padding:10px 12px;margin-bottom:8px;background:rgba(20,12,44,.6)}#crewScr .fl.lk{opacity:.45;border-style:dashed}
#crewScr .fl h4{margin:0 0 4px;font-size:14px;letter-spacing:.06em;color:#d8c4ff}#crewScr .fl p{margin:0;font:500 12.5px/1.5 "Noto Sans KR",sans-serif;color:#cdd8ee}`;document.head.appendChild(st);
 const p=document.createElement('div');p.id='cmP';p.innerHTML='<div class="pf"><img alt=""></div><div class="b"><div class="h"><span class="hh"></span><span class="wv"><i></i><i></i><i></i><i></i><i></i></span></div><div class="n"></div><div class="ob"><small></small><span></span></div><div class="t"></div><div class="br"></div></div>';document.body.appendChild(p);CM.el=p;const hz=()=>{const z=Math.min(1.7,innerWidth/1500);document.body.style.setProperty('--hz',z>1.12?z.toFixed(2):1);};hz();addEventListener('resize',hz);})();
function cmBlip(urg){if(!AU.ctx||AU.muted)return;const t=AU.ctx.currentTime;if(urg){for(let i=0;i<2;i++)vo('square',980,980,.07,.035,{at:t+i*.11,lp:2600,must:true});}else{vo('sine',1320,1320,.05,.03,{at:t,must:true});vo('sine',1760,1760,.07,.03,{at:t+.06,must:true});}nz(.12,.02,2400,2400,'bandpass',{at:t,q:3,must:true});}
/* 통신 요청: id=중복 방지 키, who, text=[ko,en] 또는 문자열, o={pri 1~7, dur, ex, cat, cd(초), once, story} */
function cmSay(id,who,text,o={}){try{const c=cmSave();if(!CREW[who])return;const now=performance.now()/1000;if(o.once&&CM.once[id])return;if(CM.cd[id]&&now<CM.cd[id])return;CM.cd[id]=now+(o.cd??25);if(o.once)CM.once[id]=1;
  const m={id,who,text,pri:o.pri||2,dur:o.dur||3,ex:o.ex||'base',cat:o.cat||'info',story:!!o.story,msn:o.mission||null,crit:!!o.crit,alive:o.alive||null};
  /* 기록 */c.seen[who]=1;c.log.push({w:who,k:(o.mission?'【'+o.mission[0]+'】 ':'')+(Array.isArray(text)?text[0]:text),e:(o.mission?'['+o.mission[1]+'] ':'')+(Array.isArray(text)?text[1]:text),c:m.cat,s:(typeof s79Key==='function'&&run)?s79Key():'',x:m.ex});if(c.log.length>140)c.log.splice(0,c.log.length-140);
  if(c.off)return;
  /* v24.1: 읽던 통신이 갑자기 사라지지 않게 — 위급(7 이상)만 끼어들고, 끊긴 통신은 뒤에 다시 보여 준다. 그 아래 우선 통신은 지금 통신을 최소 2.6초 보여 준 뒤 바로 다음 차례로 */
  if(CM.cur&&m.pri>=5&&m.pri>CM.cur.pri){const cur=CM.cur,shown=cur.dur-CM.t;
   if(m.crit||m.pri>=7||(m.msn&&!cur.msn)){if(cur.story||cur.msn||shown<cur.dur*.6){if(!cur.story&&!cur.msn)cur.dur=Math.max(2.4,CM.t+.8);CM.q.unshift(cur);}cmShow(m);return;}
   CM.q.unshift(m);const left=Math.min(CM.t,Math.max(1.1,2.6-shown));if(left<CM.t-.05&&!cur.story){CM.t=left;try{const br=CM.el.querySelector('.br');br.style.transition='transform '+left+'s linear';}catch(e){}}return;}
  CM.q.push(m);CM.q.sort((a,b)=>b.pri-a.pri);while(CM.q.length>6){let i=CM.q.length-1;while(i>0&&(CM.q[i].story||CM.q[i].msn))i--;CM.q.splice(i,1);}if(!CM.cur)cmNext();}catch(e){console.warn('cm',e);}}
function cmShow(m){CM.cur=m;CM.t=m.dur;const C=CREW[m.who],p=CM.el;p.style.setProperty('--c',C.col);p.classList.toggle('urg',m.pri>=6&&!m.msn);p.classList.toggle('msn',!!m.msn);p.classList.toggle('crit',!!m.crit);if(m.msn){p.querySelector('.ob small').textContent=cmKo()?'임무 목표 · OBJECTIVE':'OBJECTIVE';p.querySelector('.ob span').textContent='▶ '+cmT(m.msn);}p.querySelector('img').src=cmPortrait(m.who,m.ex);
 p.querySelector('.hh').textContent=m.crit?(cmKo()?'위험 · DANGER':'DANGER'):m.msn?'MISSION ORDER':m.pri>=6?'PRIORITY ALERT':m.story?'ENCRYPTED CHANNEL':'INCOMING TRANSMISSION';p.querySelector('.n').innerHTML=C.name+'<small>'+cmT(C.role)+'</small>';p.querySelector('.t').textContent=cmT(m.text);
 const br=p.querySelector('.br');br.style.transition='none';br.style.transform='scaleX(1)';void br.offsetWidth;br.style.transition='transform '+m.dur+'s linear';br.style.transform='scaleX(0)';p.classList.add('on');cmBlip(m.pri>=6);try{document.body.style.setProperty('--cmh',p.offsetHeight+'px');document.body.classList.add('cm-on');}catch(e){}}
function cmNext(){const m=CM.q.shift();if(m)cmShow(m);else{CM.cur=null;CM.el.classList.remove('on');document.body.classList.remove('cm-on');}}
function cmClear(){CM.q.length=0;CM.cur=null;CM.el.classList.remove('on');document.body.classList.remove('cm-on');}
/* ---------- 대사 ---------- */
const CM_GRP={nebula:'space',fleet:'space',warfront:'space',wreck:'wreck',asteroid:'rock',canyon:'rock',hyper:'speed',vortex:'speed',jet:'speed',orbit:'planet',storm:'planet',solar:'planet',void:'dark',abyss:'dark',chrono:'dark',dread:'fort',yard:'fort',colossus:'fort',behemoth:'fort',bio:'bio',xenos:'bio',prism:'prism',neon:'neon',deep:'deep'};
const CM_GL={space:['aria',['작전 구역에 진입했습니다. 적 편대가 정면에서 전개 중입니다. 무리하지 말고 제 안내를 따라 주세요.','Entering the operation zone. Enemy wings are deploying dead ahead.'],'focus'],
 wreck:['sera',['함선 잔해에서 오래된 식별 신호가 아직 살아 있어요. 기록해 둘게요.','An old ID beacon is still alive in this wreckage. I\'m logging it.'],'doubt'],
 rock:['aria',['암석 밀도가 높습니다. 충돌 경로는 제가 계속 갱신하겠습니다. 조종사님은 조종에만 집중하세요.','Rock density is high. I\'ll keep updating collision paths.'],'focus'],
 speed:['aria',['속도가 급격히 올라갑니다. 전방 장벽에 주의하세요! 제가 끝까지 보고 있겠습니다.','Speed is climbing fast. Watch for barriers ahead!'],'alert'],
 planet:['sera',['대기와 전하 상태가 불안정해요. 계측값을 계속 보내 드릴게요.','Atmosphere and charge levels are unstable. I\'ll keep feeding you readings.'],'focus'],
 dark:['sera',['계측기가 제대로 읽히지 않아요. 이 구역은 뭔가를 숨기고 있어요.','Instruments aren\'t reading right. This zone is hiding something.'],'doubt'],
 fort:['luna',['저건 평범한 구조물이 아니에요. 내부 동력이 아직 돌고 있어요!','That\'s no ordinary structure. Its internal power is still running!'],'surprise'],
 bio:['sera',['생체 신호가 너무 많아요. 행성 전체가 살아 있는 것처럼 보여요.','Too many bio-signals. The whole planet looks alive.'],'surprise'],
 prism:['luna',['결정이 엔진 진동에 공명하고 있어요. 가까이 스치면 위험해요!','The crystals resonate with our engines. Don\'t brush too close!'],'worry'],
 neon:['aria',['고층 구조물 사이로 적기가 이동 중입니다. 건물과 충돌하지 않도록 조심하세요. 부탁드립니다.','Hostiles are weaving between the towers. Mind the buildings.'],'focus'],
 deep:['sera',['수중 생명체 반응이 커요. 적인지 생명체인지 구분해서 알려 드릴게요.','Large aquatic life signs. I\'ll tell you which are hostile and which are just alive.'],'focus']};
const CM_OPS=[['새벽 창','DAWN SPEAR'],['은빛 파도','SILVER TIDE'],['긴 그림자','LONG SHADOW'],['철의 별','IRON STAR'],['고요한 폭풍','QUIET STORM'],['마지막 등불','LAST LANTERN'],['푸른 화살','BLUE ARROW']];
const CM_BOSS={helios:['태양포 전함입니다. 주포가 충전되면 십자 방향을 비우세요.','A solar-cannon battleship. When the main gun charges, clear the cross lanes.'],
 valkyrie:['고속 돌격함입니다. 돌진선이 그어지는 순간 옆으로 빠지세요.','A high-speed striker. Sidestep the moment a dash line is drawn.'],
 nemesis:['항공모함입니다. 함재기와 폭격기가 날아오는 방향을 보세요.','A carrier. Watch where its fighters and bombers come from.'],
 charon:['궤도 요새입니다. 회전 광선 사이의 틈을 따라 도세요.','An orbital fortress. Circle through the gaps between its rotating beams.'],
 specter:['광학 위장함입니다. 사라진 위치를 기억해 두세요.','A cloaked ship. Remember where things were before they vanish.'],
 omega:['처형 기함입니다. 조준선이 고정되는 순간이 회피 타이밍입니다.','The executioner flagship. Dodge the instant its sight locks.'],
 leviathan:['초대형 전함입니다. 광선 해일은 반대편 절반으로 넘어가세요.','A super-dreadnought. Cross to the other half when the beam tide comes.'],
 astrea:['항성 포대입니다. 폭발 고리의 빈틈을 찾으세요.','A stellar battery. Look for the gap in each blast ring.'],
 ouroboros:['고리형 기동체입니다. 조여 오는 고리의 끊긴 곳이 출구입니다.','A ring-shaped craft. The break in the closing ring is your exit.'],
 chimera:['세 개의 머리가 따로 공격합니다. 가운데 광선을 기준으로 움직이세요.','Three heads attack separately. Use the center beam as your reference.'],
 scylla:['촉수형 생체 병기입니다. 산성비가 비는 자리를 먼저 읽으세요.','A tentacled bio-weapon. Don\'t lose the green safe zone.'],
 argos:['건조 중인 전함입니다. 크레인을 부수면 보호막이 내려갑니다.','A battleship still being built. Destroy the cranes to drop its shield.'],
 hermes:['초고속 전령함입니다. 측면 웜홀에서 탄이 나옵니다.','An ultra-fast courier. Shots come out of wormholes on the flanks.'],
 thanatos:['중력 병기입니다. 끌려가는 방향의 반대로 버티세요.','A gravity weapon. Pull against the drag.'],
 boreas:['폭풍 요격함입니다. 번개가 떨어질 줄을 먼저 보세요.','A storm interceptor. Read the lightning lanes before they strike.'],
 monarch:['요새의 심장입니다. 조준경이 고정되면 원 밖으로 나가세요.','The heart of the fortress. Leave the circle once its reticle locks.'],
 crysalis:['결정 여왕입니다. 회전하는 광선의 틈을 따라 도세요.','The crystal queen. Follow the gaps in her rotating beams.'],
 kronos:['시간 병기입니다. 지나온 길로 되돌아가지 마세요.','A time weapon. Don\'t fly back along the path you came.'],
 bridge:['베헤모스의 함교입니다. 들이받는 쪽의 반대편으로 피하세요.','The Behemoth\'s bridge. Get to the side it isn\'t ramming.'],
 tiamat:['군체의 모신입니다. 알이 깨지기 전에 거리를 벌리세요.','The hive mother. Get distance before the eggs hatch.'],
 panopticon:['도시 관제 AI입니다. 눈이 보는 곳이 곧 공격 지점입니다.','The city\'s overseer AI. Where the eye looks is where it strikes.'],
 angler:['심해 포식자입니다. 어둠 속에서 빛나는 눈을 피하세요.','A deep-sea predator. Avoid the eyes glowing in the dark.']};
/* 스토리 플래그 */
const CM_FLAGS=[
 {k:'f1',t:['신호의 첫 포착','First Contact'],who:'sera',ex:'doubt',x:['조종사님, 방금 미확인 신호를 포착했어요. 아군 주파수도 적 주파수도 아니에요.','Pilot, I just picked up an unidentified signal. It\'s on neither our frequency nor theirs.']},
 {k:'f2',t:['반복되는 신호','The Signal Repeats'],who:'sera',ex:'focus',x:['같은 신호가 다른 섹터에서도 잡혔어요. 우연이라기엔 주기가 너무 정확해요.','The same signal showed up in another sector. The interval is too precise to be chance.']},
 {k:'f3',t:['통제받는 적','Puppet Strings'],who:'aria',ex:'focus',x:['적 편대 일부가 그 신호에 맞춰 움직입니다. 누군가 지휘하고 있습니다.','Part of the enemy fleet moves in time with that signal. Someone is directing them.']},
 {k:'f4',t:['보스의 반응','The Bosses Listen'],who:'sera',ex:'surprise',x:['방금 그 공격 직전에 신호가 강해졌어요. 대형 함선들이 신호에 반응하고 있어요!','The signal spiked right before that attack. The capital ships are responding to it!']},
 {k:'f5',t:['구조물 속의 기록','Records in the Hull'],who:'luna',ex:'surprise',x:['이 구조물 부품, 우리 함대 규격이랑 똑같아요! 그것도 수십 년 전 규격이요.','These parts match our fleet\'s spec exactly! A spec from decades ago.']},
 {k:'f6',t:['사령관의 침묵','The Commander\'s Silence'],who:'raven',ex:'resolve',x:['…그 기록은 내가 직접 확인하겠다. 지금은 임무에 집중하라.','...I will review that record myself. For now, focus on the mission.']},
 {k:'f7',t:['잊혀진 함대','The Forgotten Fleet'],who:'sera',ex:'alert',x:['신호의 발신원을 찾았어요. 오래전 사라진 우리 함대의 식별 부호예요. 그들이 아직 어딘가에 있어요.','I found the source. It carries the ID code of our own fleet, lost long ago. They are still out there.']}];
function cmFlag(k){const c=cmSave();if(c.flags[k])return false;const F=CM_FLAGS.find(f=>f.k===k);if(!F)return false;c.flags[k]=1;persist();cmSay('story_'+k,F.who,F.x,{pri:3,dur:5.2,ex:F.ex,cat:'story',story:true,cd:1});return true;}
function cmStory(ev){const c=cmSave(),f=c.flags,st=c.st;const n=Object.keys(st.grp).length;
 if(ev==='stage'){if(!f.f1)return void setTimeout(()=>state==='play'&&cmFlag('f1'),9000);if(!f.f2&&n>=3)return void setTimeout(()=>state==='play'&&cmFlag('f2'),9000);if(f.f3&&f.f5&&!f.f6)return void setTimeout(()=>state==='play'&&cmFlag('f6'),9000);}
 if(ev==='bosskill'){if(f.f2&&!f.f3&&st.bk>=3)return void cmFlag('f3');if(f.f6&&!f.f7&&st.bk>=10)return void cmFlag('f7');}
 if(ev==='sig'&&f.f3&&!f.f4)return void setTimeout(()=>cmFlag('f4'),4200);
 if(ev==='fortclear'&&f.f2&&!f.f5)return void cmFlag('f5');}
/* ---------- 이벤트 연결 ---------- */
{const _ss=startStage;startStage=function(sc){const r=_ss.apply(this,arguments);try{const key=Object.keys(SECTORS).find(k=>SECTORS[k]===sector)||'';const g=CM_GRP[key]||'space';const c=cmSave();c.st.grp[g]=1;CM.lowT=0;CM.ph={};
   if(!run||run.test){}else if((stage||1)===1&&!(loop>0)){const op=pick(CM_OPS);cmSay('brief','raven',[`작전명 「${op[0]}」. 목표는 ${tr(sector.name)} 돌파와 적 지휘함 무력화다. 전 함대, 출격!`,`Operation ${op[1]}. Break through ${tr(sector.name)} and disable the enemy command ship. All wings, launch!`],{pri:4,dur:4.6,ex:'command',cat:'brief',cd:5});}
   else cmSay('brief2','raven',[`다음 구역 ${tr(sector.name)}. 대형을 유지하고 계속 전진하라.`,`Next zone: ${tr(sector.name)}. Hold formation and press on.`],{pri:4,dur:3.4,ex:'base',cat:'brief',cd:5});
   const G=CM_GL[g];if(G)cmSay('grp_'+g,G[0],G[1],{pri:2,dur:3.6,ex:G[2],cat:'sector',cd:5});cmStory('stage');}catch(e){}return r;};}
{const _sb=spawnBoss;spawnBoss=function(){const r=_sb.apply(this,arguments);try{if(boss&&!(run&&run.test)){const k=boss.def.key;cmSay('boss_in','raven',[`대형 적 반응 — ${tr(boss.def.name)}. 전 함대 전투 대형 유지! 반드시 저지하라!`,`Major contact — ${tr(boss.def.name)}. All ships hold battle formation! Stop it here!`],{pri:5,dur:3.8,ex:'command',cat:'boss',cd:8});
   if(CM_BOSS[k])cmSay('boss_h_'+k,'aria',CM_BOSS[k],{pri:4,dur:4,ex:'focus',cat:'boss',cd:8});}}catch(e){}return r;};}
{const _sm=spawnMid;spawnMid=function(){const r=_sm.apply(this,arguments);try{if(mid&&!(run&&run.test)){const S=typeof MSIG!=='undefined'&&MSIG[mid.key];cmSay('mid_in','aria',[`중형 지휘기가 접근합니다. ${tr(mid.def.name)}입니다.`+(S?` 특성은 ${tr(S.trait)}입니다. 조심하세요.`:' 조심하세요.'),`Command craft inbound — ${tr(mid.def.name)}.`+(S?` Trait: ${tr(S.trait)}.`:'')],{pri:4,dur:3.4,ex:'alert',cat:'boss',cd:8});}}catch(e){}return r;};}
if(typeof sgCard==='function'){const _c=sgCard;sgCard=function(def){const r=_c.apply(this,arguments);try{cmSay('sig','aria',[`시그니처 공격 「${tr(def.name)}」입니다! 화면 위 안내를 보고 피할 자리를 먼저 잡으세요. 조종사님이라면 피할 수 있습니다.`,`Signature attack: ${tr(def.name)}! Read the card and take your dodge position first. You can do this, pilot.`],{pri:5,dur:3.4,ex:'alert',cat:'boss',cd:14});if(!def.mid)cmStory('sig');}catch(e){}return r;};}
{const _sc=stageCleared;stageCleared=function(){try{if(run&&!run.test){const c=cmSave();if(boss||run.bosses)c.st.bk++;const key=Object.keys(SECTORS).find(k=>SECTORS[k]===sector)||'';
   {const W=pick([['raven','smile',['작전 성공. 훌륭한 비행이었다, 조종사.','Mission accomplished. Fine flying, pilot.']],['raven','base',['적 지휘함 침묵 확인. 잘 해냈다. 숨을 고르고 다음을 준비하라.','Enemy command ship silenced. Well done. Catch your breath and prepare for the next.']],['aria','smile',['적 지휘함 침묵을 확인했습니다. 편대 전원 무사합니다. …수고 많으셨습니다, 조종사님.','Enemy command ship is silent and the whole wing is intact. ...You did well, pilot.']],['aria','smile',['작전 종료입니다. 피격 기록을 보니 걱정했던 것보다 훨씬 잘 피하셨습니다. 다행입니다.','Operation complete. Your hit record is far better than I feared. I am glad.']]]);cmSay('win',W[0],W[2],{pri:4,dur:3.8,ex:W[1],cat:'result',cd:6});}
   if(['fort','wreck'].includes(CM_GRP[key]))cmStory('fortclear');cmStory('bosskill');}}catch(e){}return _sc.apply(this,arguments);};}
{const _er=endRun;endRun=function(){const r=_er.apply(this,arguments);try{if(run&&!run.test){cmClear();cmSay('fail','raven',pick([['후퇴하라. 기체를 수리한 뒤 다시 출격한다. 여기까지 온 것만으로도 충분했다.','Fall back. We repair and launch again. You did enough to get this far.'],['전원 귀환하라. 이번 교전 기록은 다음 작전의 발판이 된다.','All units return. This engagement will be the footing for the next.']]),{pri:4,dur:4.5,ex:'resolve',cat:'result',cd:4});}}catch(e){}return r;};}
{const _rw=removeWing;removeWing=function(){const r=_rw.apply(this,arguments);try{if(state==='play'&&run&&!run.test){const n=performance.now()/1000;CM.wl.push(n);CM.wl=CM.wl.filter(t=>n-t<6);if(CM.wl.length>=3){CM.wl.length=0;cmSay('wing','raven',['편대 손실이 크다. 살아남은 기체는 대형을 좁혀라!','We\'re losing escorts. Survivors, tighten formation!'],{pri:5,dur:3,ex:'anger',cat:'alert',cd:40});}}}catch(e){}return r;};}
{const _sh=showScreen;let prev=null;showScreen=function(id){const r=_sh.apply(this,arguments);try{if(prev==='cards'&&id===null&&run&&!run.test)cmSay('mod','luna',pick([['모듈 장착 완료! 출력이 올라가는 게 느껴지죠?','Module installed! Feel that output climb?'],['새 부품 연결했어요. 무리하게 쓰면 제가 또 고쳐야 해요!','New part hooked up. Push it too hard and I\'m the one fixing it!']]),{pri:2,dur:2.8,ex:'joy',cat:'info',cd:70});
   if(id!==null&&id!=='over'&&id!=='revive'&&id!=='pause'&&id!=='cards')cmClear();}catch(e){}prev=id;return r;};}
try{const _fs=fkStart;fkStart=function(){const was=FK.on;const r=_fs.apply(this,arguments);try{if(!was&&FK.on&&FK.rt){const h=FK.rt.L.hidden||FK.rt.R.hidden;cmSay('fork','sera',h?['한쪽 항로의 정보가 가려져 있어요. 들어가 봐야 알 수 있겠어요.','One route is masked. We won\'t know until you\'re inside.']:['갈림길이에요. 표지판의 보상과 위험을 비교해 보세요.','A fork. Compare the rewards and risks on the signs.'],{pri:3,dur:3,ex:h?'doubt':'base',cat:'event',cd:20});}}catch(e){}return r;};}catch(e){}
try{const _sk=ctSkyline;ctSkyline=function(){const n=CT.obs.length;const r=_sk.apply(this,arguments);if(CT.obs.length>n)cmSay('sky','aria',['전방에 빌딩 밀집 구역입니다! 건물 사이 항로를 읽으세요. 서두르지 않아도 됩니다.','Dense towers ahead! Read the lane between the buildings.'],{pri:5,dur:2.8,ex:'alert',cat:'event',cd:12});return r;};}catch(e){}
try{const _ws=stWhaleStart;stWhaleStart=function(){const had=!!ST.big;const r=_ws.apply(this,arguments);if(!had&&ST.big)cmSay('whale','sera',['적이 아니에요, 거대 생명체예요! 부딪히지만 않으면 공격하지 않아요.','It isn\'t hostile, it\'s a giant creature! It won\'t attack — just don\'t hit it.'],{pri:5,dur:3.2,ex:'surprise',cat:'event',cd:15});return r;};}catch(e){}
try{const _pw=pfWave;pfWave=function(){const r=_pw.apply(this,arguments);cmSay('spire','sera',['지면에서 구조물이 솟아오르고 있어요! 진동이 오는 쪽을 피하세요.','Structures are erupting from the ground! Steer away from the tremors.'],{pri:4,dur:2.8,ex:'alert',cat:'event',cd:45});return r;};}catch(e){}
/* 상태 확인(0.5초 간격) — 실드 위험 · 보스 2단계 · 포대 전멸(코어 노출) */
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);if(CM.cur){CM.t-=d;if(CM.t<=0)cmNext();}if(!play||!run||run.test)return;CM.poll-=d;if(CM.poll>0)return;CM.poll=.5;
  const sr=P.shield/P.maxShield;if(P.alive&&sr<.28&&!CM.low){CM.low=true;cmSay('low','luna',['실드가 위험해요! 지금은 회피에 집중하세요, 금방 복구될 거예요!','Shield critical! Focus on dodging — it\'ll recharge soon!'],{pri:7,dur:3,ex:'worry',cat:'alert',cd:28});}else if(sr>.6)CM.low=false;
  const b=boss;if(b&&b.st==='fight'&&b.core){CM.ph=CM.ph||{};if(b.core.hp<b.core.max*.5&&!CM.ph.p2){CM.ph.p2=1;cmSay('ph2','aria',['적 함선 출력이 급상승합니다! 공격 패턴이 바뀝니다. 침착하게, 지금까지처럼만 하시면 됩니다.','Enemy output is spiking! Its attack pattern is changing.'],{pri:5,dur:3,ex:'alert',cat:'boss',cd:10});}
   if(!CM.ph.core){const guns=(b.parts||[]).filter(p=>p.kind!=='core');if(guns.length&&guns.every(p=>!p.alive)){CM.ph.core=1;cmSay('core','aria',['포대가 전부 침묵했습니다! 코어가 노출됐습니다. 지금 집중 공격하세요!','All turrets silenced! The core is exposed. Concentrate fire now!'],{pri:5,dur:3.2,ex:'command',cat:'boss',cd:10});}}}
  else if(!b)CM.ph={};};}
{const _cw=clearWorld;clearWorld=function(){cmClear();return _cw.apply(this,arguments);};}
/* ---------- 승무원 도감 · 통신 기록 화면 ---------- */
function cmOpenScr(tab){let s=document.getElementById('crewScr');if(!s){s=document.createElement('div');s.id='crewScr';document.body.appendChild(s);s.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;if(a==='x'){s.classList.remove('on');return;}if(a==='name'){pnOpen(()=>cmOpenScr(CM.tab));return;}if(a==='tog'){const c=cmSave();c.off=!c.off;persist();cmOpenScr(CM.tab);return;}if(a.startsWith('f:')){CM.fil=a.slice(2);cmOpenScr('log');return;}if(a.startsWith('img:')){const[,i,x]=a.split(':');cmImgPick(i,x);return;}if(a.startsWith('rst:')){cmImgReset(a.slice(4));return;}if(a==='edit'){CM.edit=!CM.edit;cmOpenScr('crew');return;}cmOpenScr(a);});}
 CM.tab=tab||'crew';const c=cmSave(),ko=cmKo();const T=(a,b)=>ko?a:b;let h=`<div class="w"><h2>${T('승무원 · 통신','CREW · COMMS')}</h2><div class="tabs"><button data-a="crew" class="${CM.tab==='crew'?'a':''}">${T('승무원 도감','Crew Files')}</button><button data-a="log" class="${CM.tab==='log'?'a':''}">${T('통신 기록','Comms Log')} (${c.log.length})</button><button data-a="story" class="${CM.tab==='story'?'a':''}">${T('스토리','Story')} ${Object.keys(c.flags).length}/${CM_FLAGS.length}</button><button data-a="tog">${T('전투 중 통신 표시','In-battle comms')}: ${c.off?'OFF':'ON'}</button><button data-a="name">${T('이름 변경','Change name')}</button><button data-a="x">${T('닫기','Close')}</button></div>`;
 if(CM.tab==='crew'){const EXN={base:['기본','Base'],focus:['집중','Focus'],alert:['경고','Alert'],surprise:['놀람','Surprise'],worry:['걱정','Worry'],smile:['미소','Smile'],command:['명령','Command'],anger:['분노','Anger'],resolve:['결의','Resolve'],joy:['기쁨','Joy'],confident:['자신감','Confident'],doubt:['의심','Doubt']};
  h+=`<p style="font:500 12.5px/1.5 'Noto Sans KR',sans-serif;color:#9fb2d4;margin:0 0 10px"><button data-a="edit" class="${CM.edit?'a':''}">${T('그림 교체','Replace portraits')}</button> ${CM.edit?T('표정 칸을 누르면 그 표정의 그림을 올릴 수 있어요. 기본 그림만 올려도 모든 표정에 쓰여요. 세로로 긴 얼굴 위주 그림(가로 104 : 세로 126 비율)이 가장 잘 맞아요.','Tap an expression slot to upload its image. Uploading only the base image applies it to every expression. Portrait images (104:126) fit best.'):''}</p>`;
  h+='<div class="cards">'+Object.entries(CREW).map(([id,C])=>`<div class="cd" style="--c:${C.col}"><img class="p" src="${cmPortrait(id,'base')}" alt=""><h3>${C.name}<small>${cmT(C.role)}</small></h3><p>${cmT(C.per)}</p><p>${cmT(C.bg)}</p><q>${cmT(C.quote)}</q><div class="exs">${C.ex.map(x=>CM.edit?`<button class="exb" data-a="img:${id}:${x}"><img src="${cmPortrait(id,x)}" alt=""><span>${cmT(EXN[x])}${cmImgHas(id,x)?' ●':''}</span></button>`:`<img src="${cmPortrait(id,x)}" alt="">`).join('')}</div>${CM.edit?`<p><button data-a="rst:${id}">${T('올린 그림 지우기','Remove uploaded images')}</button></p>`:''}<p style="font-size:11px;color:#8fa2c4">${T('수신한 통신','Transmissions')}: ${c.log.filter(l=>l.w===id).length}</p></div>`).join('')+'</div>';}
 else if(CM.tab==='log'){const cats=[['all',T('전체','All')],['brief',T('브리핑','Briefing')],['mission',T('임무','Mission')],['talk',T('대화','Chatter')],['alert',T('긴급','Alert')],['boss',T('보스','Boss')],['event',T('이벤트','Event')],['sector',T('섹터','Sector')],['story',T('스토리','Story')],['result',T('성패','Result')],...Object.keys(CREW).map(k=>[k,CREW[k].name])];const f=CM.fil||'all';
  h+='<div class="tabs">'+cats.map(([k,n])=>`<button data-a="f:${k}" class="${f===k?'a':''}">${n}</button>`).join('')+'</div>';const L=c.log.filter(l=>f==='all'||l.c===f||l.w===f).slice().reverse();
  h+=L.length?L.map(l=>`<div class="lg" style="--c:${CREW[l.w]?CREW[l.w].col:'#7fd0ff'}"><b>${CREW[l.w]?CREW[l.w].name:l.w}</b>${esc(cmT(ko?l.k:l.e))}<i>${l.c}${l.s&&SECTORS[l.s]?' · '+tr(SECTORS[l.s].name):''}</i></div>`).join(''):`<p>${T('아직 수신한 통신이 없습니다.','No transmissions yet.')}</p>`;}
 else{h+=(typeof cmStoryHTML==='function'?cmStoryHTML():'');}
 s.innerHTML=h+'</div>';s.classList.add('on');}
(function(){const menu=$('tMenu');if(!menu)return;const b=document.createElement('button');b.type='button';b.className='t-item rv';b.id='btnCrew';b.style.animationDelay='1.4s';b.innerHTML='<em>07</em><span class="l">승무원 · 통신</span><span class="s">CREW</span>';const ref=$('btnShop');menu.insertBefore(b,ref&&ref.parentNode===menu?ref:null);b.addEventListener('click',()=>{SFX.ui&&SFX.ui();cmOpenScr('crew');});})();
window.__armada.cm={CM,CREW,CIMG,cmSay,cmFlag,cmOpenScr,cmPortrait};
