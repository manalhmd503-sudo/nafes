// نافس: إرسال رسائل تأكيد الحجز عبر واتساب ويب (غير رسمي، على مسؤوليتك)
// يقرأ الحجوزات «بانتظار الإرسال» من الشيت ويرسل لكل عميل رسالة واحدة بعد حجزه.
const fs = require('fs');
const { Client, LocalAuth, MessageMedia } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

// ===== الإعدادات =====
const POLL_SECONDS = 45;          // كل كم ثانية يفحص الشيت
const MY_NUMBER = '966540440268'; // رقم المؤسسة: ينبّه البرنامج إذا الرقم المربوط غيره
const ADS_DIR = 'ads';            // مجلد صور الإعلانات (بجانب هذا الملف)
// سرعة الإرسال: رجعت مثل أول بطلب الإدارة (2026-12-25). كل ما زاد الفاصل قل خطر الحظر
const AUTO_GAP = [2, 2];          // ثواني بين الرسائل التلقائية
const AD_GAP = [6, 15];           // ثواني بين رسائل البرامج
// الإعلان العام: اللي كلّمنا قبل بالسرعة الطبيعية، واللي ما صارت بيننا محادثة بفاصل طويل (بطلب الإدارة)
const KNOWN_GAP = [6, 15];        // ثواني
const STRANGER_GAP = [180, 360];  // ثواني (3–6 دقائق)
const DAY_MAX = Infinity, HOUR_MAX = Infinity; // بدون حد يومي أو بالساعة
const MSG_HOURS = [0, 24];        // رسائل البرامج في أي وقت
const PROGRAM_MSGS = true;        // رسائل أولياء أمور برنامج محدد (من لوحة الإدارة): مفتوحة
const ADS_ENABLED = true;         // الإعلان العام لكل العملاء: مفتوح (بعد تجربة على رقم الإدارة)
const AD_FOOTER = '';              // نص يُضاف في آخر كل إعلان (فاضي حاليًا)
// يحذف عمر الطالب من الاسم (مثال: «تركي – 11» تصير «تركي»)
const cleanKids = (k) => String(k || '').split(/[،,\n]+/).map(s => s
  .replace(/[٠-٩۰-۹]/g, c => String(c.charCodeAt(0) - (c.charCodeAt(0) >= 0x6F0 ? 0x6F0 : 0x660)))
  .replace(/[\(\[]?\s*\d+\s*(سنة|سنوات|سنه|عام|أعوام|years?|yrs?)?\s*[\)\]]?/gi, ' ')
  .replace(/\s*[-–—:]+\s*$/g, '').replace(/\s+/g, ' ').trim()).filter(Boolean).join(' و ');
const MESSAGE = (b) =>
  `السلام عليكم ولي أمر الطالب ${cleanKids(b.kids) || b.name}\nتم تأكيد الحجز رقم ${b.ref} في ${b.programs}\nنسأل الله أن ينفع به ويبلغ ابنكم ما تتمنون.\n\nنافس للترفيه...نبني قيم ونصنع أثر`;
// =====================

const env = {};
const CFG = fs.existsSync('config.txt') ? 'config.txt' : '.env';
if (fs.existsSync(CFG)) fs.readFileSync(CFG, 'utf8').split(/\r?\n/).forEach(l => { const m = l.match(/^\s*([A-Z_]+)\s*=\s*(.+?)\s*$/); if (m) env[m[1]] = m[2]; });
const HOOK = env.HOOK_URL, KEY = env.SENDER_KEY;
if (!HOOK || !KEY || HOOK.includes('رابط_') ) { console.error('عبّي HOOK_URL و SENDER_KEY في ملف .env'); process.exit(1); }

const normPhone = (p) => {
  let d = String(p == null ? '' : p).replace(/[٠-٩]/g, c => c.charCodeAt(0) - 1632).replace(/[۰-۹]/g, c => c.charCodeAt(0) - 1776).replace(/\D/g, '');
  if (d.startsWith('00')) d = d.slice(2);
  if (d.startsWith('966')) d = d.slice(3).replace(/^0+/, '');
  else if (/^05\d{8}$/.test(d)) d = d.slice(1);
  return /^5\d{8}$/.test(d) ? '966' + d : d;
};

const pending = async () => { const r = await fetch(HOOK + '?key=' + encodeURIComponent(KEY), { redirect: 'follow' }); const t = await r.text(); try { return JSON.parse(t); } catch (e) { console.log('ردّ غير متوقع من السكربت'); return []; } };
const mark = (ref, status) => fetch(HOOK, { method: 'POST', redirect: 'follow', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action: 'mark', key: KEY, ref, status }) }).catch(() => {});

// نستخدم Chrome أو Edge المثبّت على الجهاز بدل تنزيل متصفح جديد
const BROWSERS = [env.CHROME_PATH, process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser', 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', 'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe', process.env.LOCALAPPDATA + '\\Google\\Chrome\\Application\\chrome.exe', 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', 'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe'];
const exe = BROWSERS.find(x => x && fs.existsSync(x));
if (!exe) { console.error('ما لقيت Chrome أو Edge على الجهاز'); process.exit(1); }
console.log('المتصفح:', exe);
// جلسة جديدة (nafes2): الجلسة القديمة علقت وما توصل لمرحلة «جاهز»، فيطلب مسح الباركود مرة وحدة
const client = new Client({ authStrategy: new LocalAuth({ clientId: 'nafes2' }), puppeteer: { headless: true, handleSIGTERM: false, executablePath: exe, args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'] } });

// ===== حالة الاتصال ووصول الرسائل: تظهر في لوحة الإدارة (الإعدادات > الاتصال) و(وصول الرسائل) =====
const wait = (ms) => new Promise(r => setTimeout(r, ms));
const within = (p, ms) => Promise.race([p, wait(ms).then(() => { throw new Error('timeout'); })]);
const MSGS = 'msgs.json', LASTCMD = 'last_cmd.txt';
let st = { state: 'starting', qr: '', qrn: 0, code: '', me: '', since: Date.now(), msg: '' };
let track = {}; try { track = JSON.parse(fs.readFileSync(MSGS, 'utf8')); } catch (e) {}
let lastCmd = ''; try { lastCmd = fs.readFileSync(LASTCMD, 'utf8').trim(); } catch (e) {}
let fast = Date.now() + 15 * 60e3;   // تحديث سريع وقت الربط فقط، حتى ما نستهلك حدود السكربت اليومية
let logQ = {}, early = {}, syncing = false, again = false;
const saveTrack = () => { const old = Date.now() - 7 * 864e5; for (const k in track) if (track[k].at < old) delete track[k]; try { fs.writeFileSync(MSGS, JSON.stringify(track)); } catch (e) {} };
const setState = (o) => { const ch = o.state && o.state !== st.state; st = { ...st, ...o, ...(ch ? { since: Date.now() } : {}) }; return sync(); };
const mid = (id) => String((id && (id.id || id._serialized)) || '').replace(/[^A-Za-z0-9]/g, '').slice(-60);
const put = (k, o) => { logQ[k] = { ...(logQ[k] || {}), ...o, id: k }; };
const setAck = (k, ack) => {
  const t = track[k]; if (!t) { if (Object.keys(early).length > 300) early = {}; early[k] = ack; return; }
  if (ack === -1 ? t.ack > 0 : ack <= t.ack) return;   // الحالة ما ترجع لورا
  t.ack = ack; const now = Date.now(), o = { ack };
  if (ack >= 2 && !t.d) { t.d = now; o.dAt = now; }
  if (ack >= 3 && !t.r) { t.r = now; o.rAt = now; }
  put(k, o);
};
// كل رسالة ينرسلها البرنامج تتسجل هنا، والرسالة اللي ما انرسلت تتسجل بسببها
const logSent = (m, info) => {
  const k = mid(m && m.id); if (!k) return;
  const at = Date.now(), ack = Math.max(0, Number(m.ack) || 0); track[k] = { s: m.id._serialized, ack, at };
  put(k, { ...info, text: String(info.text || '').slice(0, 160), at, ack });
  if (early[k] != null) { const a = early[k]; delete early[k]; setAck(k, a); }
  saveTrack();
};
const logFail = (info, err) => { const at = Date.now(); put('f' + at + Math.random().toString(36).slice(2, 7), { ...info, text: String(info.text || '').slice(0, 160), at, ack: -2, err: String(err).slice(0, 100) }); };

// ===== إيقاف الإرسال، وعدم التكرار، والحدود =====
const PAUSE = 'paused.txt', SENTLOG = 'sent_log.json';
// أول تشغيل لهذه النسخة يبدأ موقوف: ما ينرسل شي لين تضغط الإدارة «تشغيل الإرسال»
let paused = 'لحماية الرقم'; try { paused = fs.readFileSync(PAUSE, 'utf8').trim(); } catch (e) {}
const setPaused = (why) => { paused = why; try { fs.writeFileSync(PAUSE, why); } catch (e) {} console.log(why ? 'الإرسال موقوف: ' + why : 'الإرسال شغّال'); };
// إيقاف الإعلان العام لحاله: رسائل الحجز والبرامج تكمل عادي. يبدأ موقوف لين تشغّله الإدارة من خانة الاتصال
const ADPAUSE = 'ads_paused.txt';
let adPaused = true; try { adPaused = fs.readFileSync(ADPAUSE, 'utf8').trim() !== '0'; } catch (e) {}
const setAdPaused = (v) => { adPaused = v; try { fs.writeFileSync(ADPAUSE, v ? '1' : '0'); } catch (e) {} console.log(v ? 'الإعلان العام موقوف' : 'الإعلان العام شغّال'); };
let sentLog = []; try { sentLog = JSON.parse(fs.readFileSync(SENTLOG, 'utf8')); } catch (e) {}
const sentKey = (phone, text) => require('crypto').createHash('sha256').update(phone + '|' + text).digest('hex').slice(0, 20);
const noteSent = (k) => { sentLog = sentLog.filter(x => x.t > Date.now() - 48 * 36e5); sentLog.push({ t: Date.now(), k }); try { fs.writeFileSync(SENTLOG, JSON.stringify(sentLog)); } catch (e) {} };
const sentIn = (ms) => sentLog.filter(x => x.t > Date.now() - ms).length;
const wasSent = (phone, text) => { const k = sentKey(phone, text); return sentLog.some(x => x.k === k); };   // نفس النص لنفس الرقم خلال 48 ساعة
const canSend = () => !paused && !leaving && st.state === 'ready' && sentIn(864e5) < DAY_MAX && sentIn(36e5) < HOUR_MAX;
// حدود الإعلان العام لحاله (بطلب الإدارة): ما ينرسل لأحد بعد 10 بالليل، والعدد اليومي وبالساعة لمن ما بيننا وبينهم محادثة بس.
// اللي بيننا وبينهم محادثة سريع بدون حد. باقي الرسائل ما تتأثر
const GEN_DAY = 50, GEN_HOUR = 10, GEN_HOURS = [9, 22], GENLOG = 'general_log.json';
let genLog; try { genLog = JSON.parse(fs.readFileSync(GENLOG, 'utf8')); } catch (e) { genLog = sentLog.map(x => x.t); }   // أول مرة: نحسب كل اللي انرسل اليوم
const ksaDay = (t) => Math.floor((t + 3 * 36e5) / 864e5);
const noteGen = () => { genLog = genLog.filter(t => t > Date.now() - 48 * 36e5); genLog.push(Date.now()); try { fs.writeFileSync(GENLOG, JSON.stringify(genLog)); } catch (e) {} };
const onlyNew = {};   // صفوف ما بقى فيها إلا أشخاص بدون محادثة سابقة
const genWait = (known) => {   // فاضي = مسموح الإرسال الحين
  const now = Date.now(), h = new Date(now + 3 * 36e5).getUTCHours();
  if (h >= GEN_HOURS[1]) return 'يكمل بكرة 9 الصبح';
  if (known) return h < GEN_HOURS[0] ? 'يكمل 9 الصبح' : '';
  if (genLog.filter(t => ksaDay(t) === ksaDay(now)).length >= GEN_DAY) return 'يكمل بكرة 9 الصبح';
  if (h < GEN_HOURS[0]) return 'يكمل 9 الصبح';
  return genLog.filter(t => t > now - 36e5).length >= GEN_HOUR ? 'يكمل بعد شوي' : '';
};
const msgHour = () => { const h = (new Date().getUTCHours() + 3) % 24; return h >= MSG_HOURS[0] && h < MSG_HOURS[1]; };
const gap = (g) => sleep((g[0] + Math.random() * (g[1] - g[0])) * 1000);
let failRun = 0;
// نسخة احتياطية من قوائم «انرسل لهم» عشان الإعلان يكمل بعدين على الباقي فقط
try { fs.mkdirSync('sent_backup', { recursive: true }); for (const f of fs.readdirSync('.')) if (/^ad_sent_\d+\.txt$/.test(f)) { const d = 'sent_backup/' + f; if (!fs.existsSync(d) || fs.statSync(d).size < fs.statSync(f).size) fs.copyFileSync(f, d); } } catch (e) { console.log('نسخة احتياطية:', e.message); }
// كل إرسال يمر من هنا. يرجّع false إذا الرقم ليس على واتساب
async function deliver(info, media) {
  if (wasSent(info.phone, info.text)) { console.log('تجاهلنا رسالة مكررة'); return true; }
  try {
    const id = await client.getNumberId(info.phone);
    if (!id) { failRun = 0; logFail(info, 'الرقم ليس على واتساب'); return false; }
    noteSent(sentKey(info.phone, info.text));   // نسجلها قبل الإرسال: الأسلم تفوت رسالة ولا تتكرر
    logSent(media ? await client.sendMessage(id._serialized, media, { caption: info.text }) : await client.sendMessage(id._serialized, info.text), info);
    failRun = 0; return true;
  } catch (e) {
    logFail(info, e.message);
    if (++failRun >= 3) { setPaused('فشلت 3 رسائل ورا بعض'); sync(); }
    throw e;
  }
}

async function sync() {
  if (syncing) { again = true; return; } syncing = true;
  const batch = Object.values(logQ).slice(0, 60); batch.forEach(x => delete logQ[x.id]);
  let ok = false;
  try {
    const r = await within(fetch(HOOK, { method: 'POST', redirect: 'follow', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action: 'wasync', key: KEY, st: { ...st, msg: paused ? 'الإرسال موقوف: ' + paused : st.msg, last: lastCmd, bc: ADS_ENABLED && !adPaused, ver: VER }, log: batch }) }), 40000);
    const j = JSON.parse(await r.text()); ok = j && j.ok === 1;
    if (ok && j.cmd) runCmd(j.cmd).catch(e => console.log('أمر:', e.message));
  } catch (e) {}
  if (!ok) batch.forEach(x => { logQ[x.id] = { ...x, ...(logQ[x.id] || {}) }; });   // تنعاد المحاولة لاحقًا
  if (batch.length) saveTrack();
  syncing = false;
  if (again) { again = false; return sync(); }
}
const dropSession = () => { try { fs.rmSync('.wwebjs_auth/session-nafes2', { recursive: true, force: true }); } catch (e) {} };
const sha = (b) => require('crypto').createHash('sha256').update(b).digest('hex').slice(0, 16);
const VER = sha(fs.readFileSync(__filename));
const SRC = 'https://raw.githubusercontent.com/manalhmd503-sudo/nafes/main/wa-sender/send.js';
// ينزّل آخر نسخة من مستودع الموقع، ويتأكد إنها نفس اللي وافقت عليها الإدارة وإنها سليمة، ويحتفظ بالسابقة
let tried = ''; try { tried = fs.readFileSync('last_try.txt', 'utf8').trim(); } catch (e) {}
async function update(want) {
  const r = await within(fetch(SRC + '?t=' + Date.now(), { cache: 'no-store' }), 30000), b = Buffer.from(await r.arrayBuffer());
  if (!r.ok || b.length < 5000) throw new Error('تعذّر تنزيل التحديث');
  const v = sha(b); if (v === VER) return false;
  if (want === 'auto') { if (tried === v) return false; }   // نسخة جربناها وما اشتغلت ورجعنا عنها: ما نعيدها
  else if (!/^[0-9a-f]{16}$/.test(want || '') || v !== want) throw new Error('نسخة التحديث تغيّرت، حدّث الصفحة وحاول بعد 5 دقائق');
  fs.writeFileSync('send.new.js', b);
  const t = require('child_process').spawnSync(process.execPath, ['--check', 'send.new.js'], { timeout: 20000 });
  if (t.status !== 0) { fs.unlinkSync('send.new.js'); throw new Error('ملف التحديث فيه خطأ، ما تغيّر شي'); }
  tried = v; fs.writeFileSync('last_try.txt', v); fs.copyFileSync(__filename, 'send.prev.js'); staged = true; fs.writeFileSync('update.json', '{"tries":0}'); fs.renameSync('send.new.js', 'send.js');
  return true;
}
let staged = false;   // تحديث نزل وينتظر التشغيل: لا نمسح علامته
const updateOk = () => { if (staged) return; try { if (fs.existsSync('update.json')) fs.unlinkSync('update.json'); } catch (e) {} };
let leaving = false;
const bye = async (msg, state) => {
  if (leaving) return; leaving = true; console.log(msg);
  for (let i = 0; i < 60 && (syncing || busy); i++) await wait(500);   // نكمل الرسالة الحالية ونسجلها حتى ما تتكرر
  await within(setState({ state: state || 'starting', qr: '', code: '', msg }), 15000).catch(() => {});
  try { await within(client.destroy(), 6000); } catch (e) {}
  process.exit(1);
};
process.on('SIGTERM', () => bye('إيقاف من السيرفر'));
async function runCmd(c) {
  if (!c.id || c.id === lastCmd) return;
  lastCmd = String(c.id).slice(0, 40); try { fs.writeFileSync(LASTCMD, lastCmd); } catch (e) {}
  if (Date.now() - Number(c.at || 0) > 10 * 60e3) return;   // أمر قديم
  console.log('أمر من لوحة الإدارة:', String(c.act).slice(0, 12));
  fast = Date.now() + 15 * 60e3;
  if (c.act === 'wake') return;   // صفحة الاتصال مفتوحة: حدّث الباركود أول بأول
  if (/^push:[\w-]{50,1500}$/.test(c.act)) return addSub(c.act.slice(5));
  if (c.act === 'pause') { setPaused('من لوحة الإدارة'); return sync(); }
  if (c.act === 'resume') { failRun = 0; setPaused(''); return sync(); }
  if (c.act === 'adpause') { setAdPaused(true); return sync(); }
  if (c.act === 'adresume') { setAdPaused(false); return sync(); }
  if (c.act === 'update') {
    try { if (await update(c.ver)) return bye('تحديث البرنامج'); return setState({ msg: 'البرنامج على آخر نسخة' }); }
    catch (e) { return setState({ msg: String(e.message).slice(0, 120) }); }
  }
  if (c.act === 'restart') return bye('إعادة تشغيل من لوحة الإدارة');
  if (c.act === 'relink') {
    if (st.state === 'ready') await within(client.logout(), 20000).catch(() => {});
    try { await within(client.destroy(), 10000); } catch (e) {}
    dropSession(); return bye('ربط من جديد من لوحة الإدارة');
  }
  if (c.act === 'pair') {
    if (st.state !== 'qr' && st.state !== 'pair') return setState({ msg: 'الواتساب مربوط، ما يحتاج رمز' });
    try { const code = await within(client.requestPairingCode(MY_NUMBER), 60000); if (code) return setState({ state: 'pair', code: String(code), msg: '' }); throw new Error('empty'); }
    catch (e) { return setState({ msg: 'تعذّر إصدار الرمز، استخدم الباركود أو حاول بعد دقيقة' }); }
  }
  if (c.act === 'test') {
    setAdmin(c.phone);
    if (st.state !== 'ready') return setState({ msg: 'الواتساب غير متصل' });
    if (paused) return sync();
    if (!c.phone) return setState({ msg: 'رقم الإدارة غير مضبوط في السكربت' });
    const text = 'رسالة تجربة من موقع نافس ✓\nالاتصال شغّال.', info = { phone: normPhone(c.phone), text, type: 'تجربة' };
    try { const id = await client.getNumberId(info.phone); if (!id) throw new Error('الرقم ليس على واتساب'); logSent(await client.sendMessage(id._serialized, text), info); }
    catch (e) { logFail(info, e.message); }
    return sync();
  }
}
client.on('loading_screen', (p) => console.log('جاري تحميل واتساب', p + '%'));
let authAt = 0;
client.on('authenticated', () => { authAt = Date.now(); console.log('تم الدخول، ننتظر الجاهزية…'); setState({ state: 'starting', qr: '', code: '', msg: '' }); });
client.on('auth_failure', (m) => { console.log('فشل الدخول:', m); setState({ state: 'off', msg: 'فشل الدخول' }); });
client.on('code', (c) => setState({ state: 'pair', code: String(c), msg: '', since: Date.now() }));
client.on('qr', q => {
  console.log('باركود جديد: امسحه من لوحة الإدارة (الإعدادات > الاتصال) أو من هنا');
  if (process.stdout.isTTY) qrcode.generate(q, { small: true });
  if (st.state === 'pair' && Date.now() - st.since < 170e3) return;   // رمز الربط معروض، ما نغطيه
  const Q = require('qrcode-terminal/vendor/QRCode'), L = require('qrcode-terminal/vendor/QRCode/QRErrorCorrectLevel'), c = new Q(-1, L.L);
  c.addData(q); c.make();
  updateOk();
  const o = { state: 'qr', code: '', msg: '', qrn: c.getModuleCount(), qr: c.modules.map(r => r.map(x => x ? 1 : 0).join('')).join('') };
  if (Date.now() < fast || st.state !== 'qr') setState(o); else Object.assign(st, o);
});
client.on('disconnected', r => { if (String(r) === 'LOGOUT') dropSession(); setPaused('انفصل الواتساب، شغّله بعد ما تتأكد إن الرقم سليم'); bye('انقطع الاتصال: ' + r, 'off'); });
client.on('message_ack', (m, ack) => { if (m && m.fromMe) setAck(mid(m.id), Number(ack)); });

// رقيب: لو علّق البرنامج أو واتساب بدون ما ينقطع، يعيد تشغيل نفسه
let bad = 0;
setInterval(async () => {
  if (st.state === 'ready') {
    let s = ''; try { s = await within(client.getState(), 20000); } catch (e) {}
    bad = s === 'CONNECTED' ? 0 : bad + 1;
    if (bad >= 5) return bye('الواتساب ما يرد، نعيد التشغيل', 'off');
  } else if (st.state === 'starting' && authAt && Date.now() - authAt > 170e3) return bye('دخل وما اكتملت الجاهزية، نعيد التشغيل', 'off');
  else if (st.state !== 'qr' && st.state !== 'pair' && Date.now() - st.since > 6 * 60e3) return bye('طوّل وهو يحاول يتصل، نعيد التشغيل', 'off');
}, 60e3);
// أحيانًا الصفحة تتحدث وقت الدخول فتضيع إشارة الجاهزية: نطلقها من جديد
setInterval(() => {
  if (st.state !== 'starting' || !authAt || Date.now() - authAt < 30e3 || Date.now() - authAt > 160e3) return;
  within(client.pupPage.evaluate(() => { if (window.onAppStateHasSyncedEvent) window.onAppStateHasSyncedEvent(); }), 15000).catch(() => {});
}, 35e3);
// تحديث تلقائي: أي تعديل ينرفع لمستودع الموقع ياخذه البرنامج لحاله، بشرط ما يكون وسط إرسال
setInterval(async () => {
  if (busy || leaving || staged || (st.state !== 'ready' && Date.now() < fast)) return;
  try { if (await update('auto')) await bye('تحديث تلقائي للبرنامج'); } catch (e) { console.log('تحديث:', e.message); }
}, 10 * 60e3);
setInterval(() => sync(), 45e3);
setInterval(() => { if (((st.state === 'qr' || st.state === 'pair') && Date.now() < fast) || Object.keys(logQ).length) sync(); }, 12e3);   // أسرع وقت الربط أو إذا فيه تحديث
// بعد إعادة التشغيل: نراجع الرسائل اللي ما عرفنا وصولها
async function recheck() {
  for (const k of Object.keys(track).filter(k => track[k].ack < 3 && track[k].at > Date.now() - 3 * 864e5).slice(-60)) {
    try { const m = await within(client.getMessageById(track[k].s), 15000); if (m) setAck(k, Number(m.ack)); } catch (e) {}
  }
}

const getJson = async (action) => { const r = await fetch(HOOK + '?key=' + encodeURIComponent(KEY) + '&action=' + action, { redirect: 'follow' }); try { return JSON.parse(await r.text()); } catch (e) { return []; } };
const post = (o) => fetch(HOOK, { method: 'POST', redirect: 'follow', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ key: KEY, ...o }) }).catch(() => {});
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

async function handleBookings() {
  if (!canSend()) return;
  for (const b of await pending()) {
    if (!canSend()) return;
    const info = { phone: normPhone(b.phone), name: b.name || '', type: 'حجز', ref: b.ref, text: MESSAGE(b) };
    try { await mark(b.ref, await deliver(info) ? 'أُرسلت' : 'الرقم ليس على واتساب'); }
    catch (e) { console.log('فشل', b.ref, e.message); await mark(b.ref, 'فشل: ' + String(e.message).slice(0, 60)); }
    await gap(AUTO_GAP);
  }
}

// الرسائل التلقائية من الموقع (رسالة الحجز بالحساب والمبلغ، تنبيه التحويل، الإلغاء، التذكير، التقييم، الملخص اليومي)
// تشتغل دائمًا حتى لو الإعلانات مقفلة، لأنها رسائل خاصة بحجز العميل
const mediaCache = {};
async function loadMedia(image) {
  if (!image) return null;
  if (mediaCache[image]) return mediaCache[image];
  let m = null;
  if (/^url:https:\/\/nafes-sa\.web\.app\/[\w.-]+\.(jpe?g|png)$/.test(image)) {
    m = await MessageMedia.fromUrl(image.slice(4), { unsafeMime: true });
  } else if (/^fs:[a-z0-9]{10,40}$/.test(image)) {
    const r = await fetch('https://firestore.googleapis.com/v1/projects/nafes-980b6/databases/(default)/documents/msgimg/' + image.slice(3));
    const x = String(((await r.json()).fields || {}).img?.stringValue || '').match(/^data:(image\/(?:jpeg|png));base64,(.+)$/);
    if (x) m = new MessageMedia(x[1], x[2], 'nafes.jpg');
  }
  if (m) mediaCache[image] = m;
  return m;
}
// إشعار لجوال الإدارة عند كل حجز جديد (مرة وحدة لكل حجز). رقم الإدارة سري وما ينكتب هنا:
// نتعلمه من أمر «رسالة تجربة» أو من الملخص اليومي، ونحفظه على السيرفر بس
const ADMINF = 'admin_phone.txt', NOTIF = 'notified.json';
let adminPhone = ''; try { adminPhone = normPhone(fs.readFileSync(ADMINF, 'utf8').trim()); } catch (e) {}
const setAdmin = (p) => { p = normPhone(p || ''); if (!p || p === adminPhone) return; adminPhone = p; try { fs.writeFileSync(ADMINF, p, { mode: 0o600 }); } catch (e) {} };
let notified = []; try { notified = JSON.parse(fs.readFileSync(NOTIF, 'utf8')); } catch (e) {}
// إشعار التطبيق (Web Push): المفتاح الخاص ينولد على السيرفر ويبقى فيه، والموقع ياخذ العام بس
const C = require('crypto'), VAPF = 'vapid.json', SUBF = 'push_subs.json', PUSHF = 'pushed.json';
const b64 = (b) => Buffer.from(b).toString('base64url'), ub = (t) => Buffer.from(String(t), 'base64url');
let vapid; try { vapid = JSON.parse(fs.readFileSync(VAPF, 'utf8')); } catch (e) {}
if (!vapid || !vapid.d) { const k = C.generateKeyPairSync('ec', { namedCurve: 'prime256v1' }).privateKey.export({ format: 'jwk' }); vapid = { kty: k.kty, crv: k.crv, x: k.x, y: k.y, d: k.d }; fs.writeFileSync(VAPF, JSON.stringify(vapid), { mode: 0o600 }); }
const vapPub = b64(Buffer.concat([Buffer.from([4]), ub(vapid.x), ub(vapid.y)]));
let subs = []; try { subs = JSON.parse(fs.readFileSync(SUBF, 'utf8')); } catch (e) {}
const saveSubs = () => { try { fs.writeFileSync(SUBF, JSON.stringify(subs), { mode: 0o600 }); } catch (e) {} };
let pushed = []; try { pushed = JSON.parse(fs.readFileSync(PUSHF, 'utf8')); } catch (e) {}
const pushHost = (u) => { try { const x = new URL(u); return x.protocol === 'https:' && /^(web\.push\.apple\.com|fcm\.googleapis\.com|updates\.push\.services\.mozilla\.com|[\w-]+\.notify\.windows\.com)$/.test(x.hostname) ? x.origin : ''; } catch (e) { return ''; } };
// تشفير aes128gcm حسب RFC 8291
function pushEnc(plain, p256dh, auth, asPriv, salt) {
  const ua = ub(p256dh), dh = C.createECDH('prime256v1'); if (asPriv) dh.setPrivateKey(asPriv); else dh.generateKeys();
  const as = dh.getPublicKey(); salt = salt || C.randomBytes(16);
  const hk = (ikm, sl, info, n) => Buffer.from(C.hkdfSync('sha256', ikm, sl, info, n));
  const ikm = hk(dh.computeSecret(ua), ub(auth), Buffer.concat([Buffer.from('WebPush: info\0'), ua, as]), 32);
  const c = C.createCipheriv('aes-128-gcm', hk(ikm, salt, Buffer.from('Content-Encoding: aes128gcm\0'), 16), hk(ikm, salt, Buffer.from('Content-Encoding: nonce\0'), 12));
  const body = Buffer.concat([c.update(Buffer.concat([Buffer.from(plain), Buffer.from([2])])), c.final(), c.getAuthTag()]);
  return Buffer.concat([salt, Buffer.from([0, 0, 16, 0, as.length]), as, body]);
}
async function pushTo(sub, msg) {
  const h = b64(JSON.stringify({ typ: 'JWT', alg: 'ES256' })) + '.' + b64(JSON.stringify({ aud: pushHost(sub.e), exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: 'https://nafesfun.com' }));
  const sig = C.sign('sha256', Buffer.from(h), { key: C.createPrivateKey({ key: vapid, format: 'jwk' }), dsaEncoding: 'ieee-p1363' });
  const r = await within(fetch(sub.e, { method: 'POST', headers: { TTL: '86400', Urgency: 'high', 'Content-Type': 'application/octet-stream', 'Content-Encoding': 'aes128gcm', Authorization: 'vapid t=' + h + '.' + b64(sig) + ', k=' + vapPub }, body: pushEnc(JSON.stringify(msg), sub.p, sub.a) }), 20000);
  if (r.status === 404 || r.status === 410) { subs = subs.filter(x => x.e !== sub.e); saveSubs(); }   // الجهاز لغى الإشعارات
  if (!r.ok) console.log('إشعار التطبيق:', r.status, (await r.text().catch(() => '')).slice(0, 100));
  return r.ok;
}
async function pushAll(msg) { let n = 0; for (const x of [...subs]) { try { if (await pushTo(x, msg)) n++; } catch (e) { console.log('إشعار التطبيق:', e.message); } } return n; }
async function addSub(t) {
  let x; try { x = JSON.parse(ub(t).toString('utf8')); } catch (e) { return; }
  if (!x || !pushHost(x.e) || String(x.e).length > 700 || ub(x.p).length !== 65 || ub(x.a).length !== 16) return console.log('اشتراك إشعارات غير صالح');
  const old = subs.some(y => y.e === x.e); subs = subs.filter(y => y.e !== x.e).concat({ e: x.e, p: x.p, a: x.a }).slice(-5); saveSubs();
  if (!old || x.t) await pushTo(subs[subs.length - 1], { t: 'نافس', b: 'الإشعارات اشتغلت ✓ بيوصلك تنبيه مع كل حجز جديد.', k: 'test' });
}
const bookInfo = (i) => /^NF-\d+$/.test(i.ref || '') && /^(حجز|تأكيد الحجز)$/.test(i.type || '');
const pick = (t) => ({ stu: ((t.match(/الطالب\s+([^\n]{2,60})/) || [])[1] || '').trim(), prog: ((t.match(/NF-\d+\s+في\s+([^\n]{2,60})/) || [])[1] || '').trim() });
const pushing = {};
async function pushBook(info) {   // يرجع true إذا وصل إشعار التطبيق لجهاز واحد على الأقل
  if (!subs.length || !bookInfo(info)) return false;
  if (pushed.includes(info.ref)) return true;
  if (pushing[info.ref]) return pushing[info.ref];
  return pushing[info.ref] = (async () => {
    const x = pick(info.text), n = await pushAll({ t: '🔔 حجز جديد' + (x.prog ? ' في ' + x.prog : ''), b: [x.stu, info.type === 'حجز' ? 'ما وصل الإيصال للحين' : 'مدفوع أو وصل الإيصال', info.ref].filter(Boolean).join(' · '), k: info.ref });
    if (n) { pushed = pushed.concat(info.ref).slice(-500); try { fs.writeFileSync(PUSHF, JSON.stringify(pushed)); } catch (e) {} }
    delete pushing[info.ref]; return n > 0;
  })();
}
// إشعار التطبيق يشتغل حتى لو الواتساب مفصول أو الإرسال موقوف
setInterval(async () => { if (!subs.length || leaving || canSend()) return; try { const l = await getJson('auto'); if (Array.isArray(l)) for (const a of l) if (a && a.text) await pushBook({ ref: a.ref, type: a.type, text: String(a.text) }); } catch (e) {} }, 60e3);
setTimeout(() => { logQ.vapidpub01 = { id: 'vapidpub01', type: 'مفتاح الإشعارات', text: vapPub }; }, 5000);

async function notifyAdmin(info, reached) {
  if (await pushBook(info)) return;   // وصله إشعار التطبيق: ما نكررها بالواتساب
  if (!adminPhone || !bookInfo(info) || notified.includes(info.ref) || !canSend()) return;
  notified = notified.concat(info.ref).slice(-500); try { fs.writeFileSync(NOTIF, JSON.stringify(notified)); } catch (e) {}
  const { stu, prog } = pick(info.text);
  const text = ['🔔 حجز جديد في موقع نافس', '', stu ? 'الطالب: ' + stu : false, prog ? 'البرنامج: ' + prog : false, 'رقم الحجز: ' + info.ref, 'جوال ولي الأمر: 0' + info.phone.replace(/^966/, ''),
    'الدفع: ' + (info.type === 'حجز' ? 'ما وصل الإيصال للحين' : 'مدفوع أو وصل الإيصال'), !reached && 'تنبيه: رسالة الواتساب ما وصلت ولي الأمر، كلّمه.', '', 'افتح الحجوزات:', 'https://nafesfun.com/#admin-bookings'].filter(x => x !== undefined && x !== false).join('\n');
  try { await deliver({ phone: adminPhone, type: 'إشعار حجز', ref: info.ref, text }); } catch (e) { console.log('تعذّر إشعار الإدارة:', e.message); }
}
async function handleAuto() {
  if (!canSend()) return;
  const list = await getJson('auto');
  if (!Array.isArray(list)) return;
  for (const a of list) {
    if (!canSend()) return;
    if (!a || !a.row || !a.text || !a.phone) continue;   // السكربت القديم يرجّع قائمة ثانية: نتجاهلها
    const info = { phone: normPhone(a.phone), type: a.type || '', ref: a.ref || '', text: a.text };
    if (info.type === 'الملخص اليومي') setAdmin(info.phone);
    let reached = false;
    try {
      let media = null; try { media = await loadMedia(a.image); } catch (e) { console.log('تعذّر تحميل الصورة', e.message); }
      await post({ action: 'automark', row: a.row, status: (reached = await deliver(info, media)) ? 'أُرسلت' : 'الرقم ليس على واتساب' });
    } catch (e) { console.log('فشل', a.row, e.message); await post({ action: 'automark', row: a.row, status: 'فشل: ' + String(e.message).slice(0, 60) }); }
    await notifyAdmin(info, reached);
    await gap(AUTO_GAP);
  }
}

// الإعلانات: أضف صفًا في تبويب «الإعلانات» واكتب في خانة الحالة «جاهز». يُرسل لكل «العملاء» الفعّالين
// مين بيننا وبينه محادثة قبل؟ أي رسالة سابقة تكفي، منه أو منا (بطلب الإدارة). المهم ما يكون الإعلان أول رسالة بيننا.
// أي شك أو خطأ = نعتبره بدون محادثة، فياخذ الفاصل الطويل (الأسلم للرقم)
const TALKED = 'talked.json';
async function talkedSet(phones) {
  let known = new Set(); try { known = new Set(JSON.parse(fs.readFileSync(TALKED, 'utf8'))); } catch (e) {}
  const need = new Set(phones.filter(p => !known.has(p))); if (!need.size) return known;
  try {
    const chats = (await within(client.getChats(), 120000)).filter(c => !c.isGroup && c.id && /^(c\.us|lid)$/.test(c.id.server));
    let n = 0;
    for (const c of chats) {
      if (!canSend() || adPaused || !need.size) break;
      if (n++ % 10 === 9) await handleAuto();   // رسائل الحجز ما تنتظر الفحص
      try {
        let num = c.id.server === 'c.us' ? c.id.user : '';
        if (!num) { const k = await within(c.getContact(), 8000); num = String((k && k.number) || ''); }
        num = normPhone(num); if (!need.has(num)) continue;
        const inc = await within(c.fetchMessages({ limit: 1 }), 15000);
        if (inc && inc.length) { known.add(num); need.delete(num); }
      } catch (e) {}
    }
    fs.writeFileSync(TALKED, JSON.stringify([...known]));
  } catch (e) { console.log('تعذّر فحص المحادثات:', e.message); }
  return known;
}
// فاصل طويل بدون ما نعطّل غيره: رسائل الحجز والبرامج تطلع خلاله، والإيقاف ياخذ مفعوله على طول
async function longGap(g) {
  const end = Date.now() + (g[0] + Math.random() * (g[1] - g[0])) * 1000; let k = 0;
  while (Date.now() < end) {
    await sleep(Math.min(15000, Math.max(50, end - Date.now())));
    if (adPaused || !canSend()) return;
    await handleAuto(); await handleBookings(); if (k++ % 4 === 3) await handleAds(true);
  }
}
async function handleAds(onlyPrograms) {
  if ((!ADS_ENABLED && !PROGRAM_MSGS) || !canSend() || !msgHour()) return;
  const isProg = (a) => Array.isArray(a.phones) && a.phones.length > 0;
  let ads = await getJson('ads'); if (!Array.isArray(ads)) return;
  // رسائل البرامج أول، والإعلان العام البطيء بعدها
  ads = ads.filter(isProg).concat(onlyPrograms ? [] : ads.filter(a => !isProg(a)));
  for (const ad of ads) {
    const targeted = isProg(ad);
    // بدون أرقام محددة = إعلان لكل العملاء. نعلّم الصف بدل تركه «جاهز» حتى لا ينطلق فجأة إذا انفتح القفل
    if (!targeted && !ADS_ENABLED) { await post({ action: 'adstatus', row: ad.row, status: 'موقوف مؤقتًا', progress: 'المرسل لهم محفوظين، يكمل من حيث وقف' }); continue; }
    if (!targeted && (adPaused || genWait(!onlyNew[ad.row]))) continue;   // الصف يبقى «جاهز» ويكمل على الباقي إذا شغّلته الإدارة
    if (targeted && !PROGRAM_MSGS) continue;
    // صورة مرفوعة من لوحة الإدارة (fs:معرّف) أو اسم ملف داخل مجلد الإعلانات
    let media = null;
    if (/^fs:[a-z0-9]{10,40}$/.test(ad.image || '')) {
      try {
        const r = await fetch('https://firestore.googleapis.com/v1/projects/nafes-980b6/databases/(default)/documents/msgimg/' + ad.image.slice(3));
        const m = String(((await r.json()).fields || {}).img?.stringValue || '').match(/^data:(image\/(?:jpeg|png));base64,(.+)$/);
        if (m) media = new MessageMedia(m[1], m[2], 'nafes.jpg');
      } catch (e) {}
      if (!media) { await post({ action: 'adstatus', row: ad.row, status: 'تعذّر تحميل الصورة', progress: ad.image }); continue; }
    } else {
      const imgPath = ad.image ? require('path').join(ADS_DIR, ad.image) : null;
      if (imgPath && !fs.existsSync(imgPath)) { await post({ action: 'adstatus', row: ad.row, status: 'الصورة غير موجودة', progress: ad.image }); continue; }
      media = imgPath ? MessageMedia.fromFilePath(imgPath) : null;
    }
    const log = 'ad_sent_' + ad.row + '.txt';
    const done = new Set(fs.existsSync(log) ? fs.readFileSync(log, 'utf8').split(/\r?\n/).filter(Boolean) : []);
    // رسالة برنامج: أرقام أولياء أمور البرنامج فقط، وإلا كل العملاء
    const all = ad.phones && ad.phones.length ? ad.phones.map(phone => ({ phone, name: '' })) : await getJson('customers'), todo = all.filter(c => !done.has(c.phone));
    let talked = null;
    if (!targeted) {   // اللي كلّمونا أول، وبعدهم الباقين
      talked = await talkedSet(todo.map(c => c.phone));
      const yes = todo.filter(c => talked.has(c.phone)), no = todo.filter(c => !talked.has(c.phone));
      onlyNew[ad.row] = !yes.length; if (!yes.length && genWait()) continue;
      todo.splice(0, todo.length, ...yes, ...no); console.log('الإعلان العام: بيننا محادثة', yes.length, '| بدون محادثة', no.length);
    }
    let ok = done.size, bad = 0, turn = 0, stopped = false, held = false;
    await post({ action: 'adstatus', row: ad.row, status: targeted ? 'جارٍ الإرسال' : 'جاهز', progress: ok + ' من ' + all.length + (targeted ? '' : ' (جارٍ الإرسال)') });
    for (const c of todo) {
      await handleAuto(); await handleBookings();
      if (!targeted && turn++ % 3 === 2) await handleAds(true);   // رسالة برنامج جديدة ما تنتظر الإعلان العام لين يخلص
      if (!targeted && adPaused) { stopped = true; break; }
      const gw = targeted ? '' : genWait(talked.has(c.phone));
      if (gw) { await post({ action: 'adstatus', row: ad.row, status: 'جاهز', progress: ok + ' من ' + all.length + ' (' + gw + ')' }); console.log('الإعلان العام:', gw); held = true; if (!talked.has(c.phone)) onlyNew[ad.row] = true; break; }
      if (!canSend() || !msgHour()) { await post({ action: 'adstatus', row: ad.row, status: 'جاهز', progress: ok + ' من ' + all.length + ' (يكمل لاحقًا)' }); return; }   // إيقاف أو وصلنا الحد: الباقي يكمل بعدين
      const text = ad.text.replace(/\{الاسم\}/g, c.name || '').trim() + (targeted ? '' : AD_FOOTER);   // رسائل البرامج بدون سطر الإيقاف
      const info = { phone: c.phone, name: c.name || '', type: targeted ? 'رسالة برنامج' : 'إعلان', prog: ad.prog || '', text };
      try {
        if (await deliver(info, media)) { ok++; if (!targeted && !talked.has(c.phone)) noteGen(); } else bad++;
        fs.appendFileSync(log, c.phone + '\n');
      } catch (e) { bad++; console.log('فشل رسالة برنامج', e.message); }
      if ((ok + bad) % 10 === 0) await post({ action: 'adstatus', row: ad.row, status: targeted ? 'جارٍ الإرسال' : 'جاهز', progress: ok + ' من ' + all.length + (targeted ? '' : ' (جارٍ الإرسال)') });
      if (targeted) await gap(AD_GAP);
      else {   // الفاصل حسب المستلم الجاي
        const nx = todo[todo.indexOf(c) + 1];
        if (nx) { if (talked.has(nx.phone)) await gap(KNOWN_GAP); else await longGap(STRANGER_GAP); }
      }
    }
    if (held) continue;
    if (stopped) { await post({ action: 'adstatus', row: ad.row, status: 'جاهز', progress: ok + ' من ' + all.length + ' (موقوف، يكمل لاحقًا)' }); continue; }
    await post({ action: 'adstatus', row: ad.row, status: 'تم', progress: 'أُرسل ' + ok + ' | تعذّر ' + bad });
    console.log('انتهى الإعلان في الصف', ad.row, 'أُرسل', ok, 'تعذّر', bad);
  }
}

// أي عميل يرد بكلمة «إيقاف» نوقف عنه الإعلانات
client.on('message', async (m) => {
  try {
    if (m.fromMe || m.isGroupMsg || !/^\s*(إيقاف|ايقاف|توقف|stop|unsubscribe)\s*$/i.test(m.body || '')) return;
    let num = ''; try { num = (await m.getContact()).number; } catch (e) {}
    num = normPhone(num || String(m.from).split('@')[0]);
    await post({ action: 'optout', phone: num });
    await m.reply('تم إيقاف الرسائل الإعلانية عنكم. شكرًا لكم.');
    console.log('طلب إيقاف من', num);
  } catch (e) { console.log('خطأ في الإيقاف:', e.message); }
});

let busy = false;
// مرة واحدة: يحفظ أرقام كل من راسل رقم المؤسسة أو راسلته (محادثات فردية فقط) في ملف على الجهاز
// لا يضيفها لقائمة العملاء ولا يرسل لها شيئًا. لإعادة التشغيل احذف الملف chats_imported.txt
async function importChats() {
  const flag = 'chats_imported3.txt';
  if (env.IMPORT_CHATS !== '1' || fs.existsSync(flag)) return;   // معطّل افتراضيًا (خاصة على السيرفر)
  try {
    await sleep(60000);   // ننتظر دقيقة عشان تكتمل مزامنة المحادثات وجهات الاتصال بعد التشغيل
    const seen = new Set(), rows = [];
    const add = (id, name, src) => {
      if (!id || id.server !== 'c.us') return;
      const n = id.user; if (!n || n === MY_NUMBER || seen.has(n) || !/^\d{9,15}$/.test(n)) return; seen.add(n);
      rows.push(n + '\t' + String(name || '').replace(/[\t\r\n]/g, ' ').trim() + '\t' + src);
    };
    for (const c of await client.getChats()) if (!c.isGroup) add(c.id, c.name, 'محادثة');
    // جهات الاتصال المحفوظة في جوال المؤسسة ومن عندهم واتساب
    try { for (const c of await client.getContacts()) if (c.isUser && !c.isGroup && (c.isMyContact || c.isWAContact)) add(c.id, c.name || c.pushname, c.isMyContact ? 'جهة اتصال' : 'واتساب'); } catch (e) { console.log('تعذّر قراءة جهات الاتصال:', e.message); }
    fs.writeFileSync('chat_numbers3.txt', rows.join('\r\n'), 'utf8');
    fs.writeFileSync(flag, String(rows.length));
    console.log('تم حفظ', rows.length, 'رقم من محادثات وجهات اتصال الواتساب في الملف chat_numbers3.txt (لم تُضف للعملاء)');
  } catch (e) { console.log('تعذّر قراءة المحادثات:', e.message); }
}

async function cycle() {
  if (busy || leaving || st.state !== 'ready') return; busy = true;
  try { await handleAuto(); await handleBookings(); await handleAds(); }
  catch (e) { console.log('خطأ:', e.message); } finally { busy = false; }
}
let started = false;   // إشارة الجاهزية قد تتكرر: نبدأ الفحص مرة واحدة فقط
client.on('ready', () => { const n = client.info && client.info.wid && client.info.wid.user; setState({ state: 'ready', me: n || '', qr: '', code: '', msg: '' }); updateOk(); if (started) return; started = true; setTimeout(recheck, 30000); setInterval(recheck, 15 * 60e3); const me = client.info && client.info.wid && client.info.wid.user; if (me !== MY_NUMBER) console.log('تنبيه: الرقم المربوط (' + me + ') ليس رقم المؤسسة ' + MY_NUMBER); fs.mkdirSync(ADS_DIR, { recursive: true }); console.log('جاهز. يفحص الحجوزات والإعلانات كل', POLL_SECONDS, 'ثانية'); importChats().then(() => { cycle(); setInterval(cycle, POLL_SECONDS * 1000); }); });
client.initialize();
