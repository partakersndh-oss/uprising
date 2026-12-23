// 출시 전 자동 검사 — 빌드 로그 맨 앞에 결과를 찍고, 출시 빌드(RELEASE=true)에서 하나라도 틀리면 빌드를 멈춤.
// FIREFLY PATH에서 생긴 문제: 빌드 변수가 비어 테스트 광고 앱 ID로 빌드됨 / 게임 쪽은 테스트 광고 단위 / 분석 설정 파일 누락
import fs from 'node:fs';
const env = process.env, RELEASE = env.RELEASE === 'true' || env.RELEASE === '1';
const html = fs.readFileSync('www/index.html', 'utf8'), cap = JSON.parse(fs.readFileSync('capacitor.config.json', 'utf8'));
const TEST_PUB = 'ca-app-pub-3940256099942544', out = [], bad = [];
const ok = (cond, msg, hard = true) => { out.push((cond ? '  ✔ ' : (hard ? '  ✘ ' : '  ! ')) + msg); if (!cond && hard) bad.push(msg); };
const pick = re => { const m = re.exec(html); return m ? m[1] : null; };
const useRelease = pick(/ADS_CFG\s*=\s*\{\s*useRelease:\s*(true|false)/), relR = pick(/release:\s*\{\s*reward:\s*['"]([^'"]*)['"]/), relI = pick(/release:\s*\{\s*reward:\s*['"][^'"]*['"],\s*inter:\s*['"]([^'"]*)['"]/);
const appId = (env.ADMOB_APP_ID || '').trim(), pub = s => (s || '').split(/[~/]/)[0];
const iapTest = pick(/CFG\.iapTest\s*=\s*(true|false)/);
let gs = null; try { gs = JSON.parse(fs.readFileSync('android-config/google-services.json', 'utf8')); } catch (e) { }
const gsPkgs = gs ? (gs.client || []).map(c => c.client_info && c.client_info.android_client_info && c.client_info.android_client_info.package_name) : [];
console.log('[check-release] 출시 빌드: ' + (RELEASE ? '예' : '아니오(내부 테스트 — 테스트 광고)') + ' · 앱 ID(패키지): ' + cap.appId);
ok(!!appId && pub(appId) !== TEST_PUB, 'AdMob 앱 ID(빌드 변수 ADMOB_APP_ID): ' + (appId || '비어 있음 → 테스트 앱 ID로 빌드됨'));
ok(useRelease === 'true', '게임 HTML ADS_CFG.useRelease = ' + useRelease);
ok(!!relR && !!relI && pub(relR) !== TEST_PUB && pub(relI) !== TEST_PUB, '게임 HTML 실제 광고 단위 ID: 보상형 ' + (relR || '비어 있음') + ' · 전면 ' + (relI || '비어 있음'));
ok(!appId || !relR || pub(appId) === pub(relR), '앱 ID와 광고 단위 ID가 같은 AdMob 계정(' + pub(appId) + ' / ' + pub(relR) + ')');
ok(!!gs && gsPkgs.includes(cap.appId), 'Firebase google-services.json: ' + (gs ? '있음 · 패키지 ' + gsPkgs.join(',') : '없음 → 분석 이벤트 전송 안 됨'));
ok(iapTest === 'false', '결제 테스트 모드 CFG.iapTest = ' + iapTest + (iapTest === 'true' ? ' → 결제 화면이 가짜라 무료로 상품이 지급됨' : ''));
ok(!/fonts\.googleapis\.com\/css2[^"']*"\s+rel="stylesheet">/.test(html), '글꼴이 첫 화면을 막지 않음(앱 안 글꼴 파일)');
ok(html.length < 10 * 1048576, 'index.html 크기 ' + (html.length / 1048576).toFixed(1) + 'MB (10MB 미만)');
console.log(out.join('\n'));
if (RELEASE && bad.length) { console.error('::error::출시 빌드를 멈췄어요 — 위의 ✘ 항목을 고쳐 주세요'); process.exit(1); }
if (!RELEASE && bad.length) console.log('[check-release] 내부 테스트 빌드라 계속 진행(✘ 항목은 출시 전에 꼭 고치기)');
