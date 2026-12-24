// نافس: إرسال رسائل تأكيد الحجز عبر واتساب ويب (غير رسمي، على مسؤوليتك)
// يقرأ الحجوزات «بانتظار الإرسال» من الشيت ويرسل لكل عميل رسالة واحدة بعد حجزه.
const fs = require('fs');
const { Client, LocalAuth, MessageMedia } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

// ===== الإعدادات =====
const POLL_SECONDS = 45;          // كل كم ثانية يفحص الشيت
const MY_NUMBER = '966540440268'; // رقم المؤسسة: ينبّه البرنامج إذا الرقم المربوط غيره
const ADS_DIR = 'ads';            // مجلد صور الإعلانات (بجانب هذا الملف)
const AD_GAP = [6, 15];           // فاصل عشوائي بين رسائل الإعلان بالثواني (0,0 لإلغائه)
const PROGRAM_MSGS = true;        // رسائل أولياء أمور برنامج محدد (من لوحة الإدارة): مفتوحة
const ADS_ENABLED = false;        // الإعلان العام لكل العملاء: مقفول. لا يُفتح إلا بطلب صريح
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
const client = new Client({ authStrategy: new LocalAuth({ clientId: 'nafes2' }), puppeteer: { headless: true, executablePath: exe, args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'] } });
client.on('loading_screen', (p) => console.log('جاري تحميل واتساب', p + '%'));
client.on('authenticated', () => console.log('تم الدخول، ننتظر الجاهزية…'));
client.on('auth_failure', (m) => console.log('فشل الدخول:', m));
client.on('qr', q => { console.log('امسح الرمز من واتساب > الأجهزة المرتبطة:'); qrcode.generate(q, { small: true }); });
client.on('disconnected', r => { console.log('انقطع الاتصال:', r); process.exit(1); });

const getJson = async (action) => { const r = await fetch(HOOK + '?key=' + encodeURIComponent(KEY) + '&action=' + action, { redirect: 'follow' }); try { return JSON.parse(await r.text()); } catch (e) { return []; } };
const post = (o) => fetch(HOOK, { method: 'POST', redirect: 'follow', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ key: KEY, ...o }) }).catch(() => {});
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

async function handleBookings() {
  for (const b of await pending()) {
    try {
      const id = await client.getNumberId(normPhone(b.phone));
      if (!id) { await mark(b.ref, 'الرقم ليس على واتساب'); continue; }
      await client.sendMessage(id._serialized, MESSAGE(b));
      await mark(b.ref, 'أُرسلت'); console.log('أُرسلت', b.ref);
    } catch (e) { console.log('فشل', b.ref, e.message); await mark(b.ref, 'فشل: ' + String(e.message).slice(0, 60)); }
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
async function handleAuto() {
  const list = await getJson('auto');
  if (!Array.isArray(list)) return;
  for (const a of list) {
    if (!a || !a.row || !a.text || !a.phone) continue;   // السكربت القديم يرجّع قائمة ثانية: نتجاهلها
    try {
      const id = await client.getNumberId(normPhone(a.phone));
      if (!id) { await post({ action: 'automark', row: a.row, status: 'الرقم ليس على واتساب' }); continue; }
      let media = null; try { media = await loadMedia(a.image); } catch (e) { console.log('تعذّر تحميل الصورة', e.message); }
      if (media) await client.sendMessage(id._serialized, media, { caption: a.text }); else await client.sendMessage(id._serialized, a.text);
      await post({ action: 'automark', row: a.row, status: 'أُرسلت' }); console.log('رسالة تلقائية أُرسلت', a.row);
    } catch (e) { console.log('فشل', a.row, e.message); await post({ action: 'automark', row: a.row, status: 'فشل: ' + String(e.message).slice(0, 60) }); }
    await sleep(2000);
  }
}

// الإعلانات: أضف صفًا في تبويب «الإعلانات» واكتب في خانة الحالة «جاهز». يُرسل لكل «العملاء» الفعّالين
async function handleAds() {
  if (!ADS_ENABLED && !PROGRAM_MSGS) return;
  for (const ad of await getJson('ads')) {
    const targeted = Array.isArray(ad.phones) && ad.phones.length > 0;
    // بدون أرقام محددة = إعلان لكل العملاء. نعلّم الصف بدل تركه «جاهز» حتى لا ينطلق فجأة إذا انفتح القفل
    if (!targeted && !ADS_ENABLED) { await post({ action: 'adstatus', row: ad.row, status: 'لم يُرسل: الإعلان العام مقفول', progress: '' }); continue; }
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
    let ok = done.size, bad = 0;
    await post({ action: 'adstatus', row: ad.row, status: 'جارٍ الإرسال', progress: ok + ' من ' + all.length });
    for (const c of todo) {
      await handleAuto(); await handleBookings();
      try {
        const id = await client.getNumberId(c.phone);
        if (!id) { bad++; fs.appendFileSync(log, c.phone + '\n'); continue; }
        const text = ad.text.replace(/\{الاسم\}/g, c.name || '').trim() + (ad.phones && ad.phones.length ? '' : AD_FOOTER);   // رسائل البرامج بدون سطر الإيقاف
        if (media) await client.sendMessage(id._serialized, media, { caption: text }); else await client.sendMessage(id._serialized, text);
        ok++; fs.appendFileSync(log, c.phone + '\n');
      } catch (e) { bad++; console.log('فشل', c.phone, e.message); }
      if ((ok + bad) % 10 === 0) await post({ action: 'adstatus', row: ad.row, status: 'جارٍ الإرسال', progress: ok + ' من ' + all.length });
      await sleep((AD_GAP[0] + Math.random() * (AD_GAP[1] - AD_GAP[0])) * 1000);
    }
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
  if (busy) return; busy = true;
  try { await handleAuto(); await handleBookings(); await handleAds(); }
  catch (e) { console.log('خطأ:', e.message); } finally { busy = false; }
}
let started = false;   // إشارة الجاهزية قد تتكرر: نبدأ الفحص مرة واحدة فقط
client.on('ready', () => { if (started) return; started = true; const me = client.info && client.info.wid && client.info.wid.user; if (me !== MY_NUMBER) console.log('تنبيه: الرقم المربوط (' + me + ') ليس رقم المؤسسة ' + MY_NUMBER); fs.mkdirSync(ADS_DIR, { recursive: true }); console.log('جاهز. يفحص الحجوزات والإعلانات كل', POLL_SECONDS, 'ثانية'); importChats().then(() => { cycle(); setInterval(cycle, POLL_SECONDS * 1000); }); });
client.initialize();
