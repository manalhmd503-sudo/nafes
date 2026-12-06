// نافس: إرسال رسائل تأكيد الحجز عبر واتساب ويب (غير رسمي، على مسؤوليتك)
// يقرأ الحجوزات «بانتظار الإرسال» من الشيت ويرسل لكل عميل رسالة واحدة بعد حجزه.
const fs = require('fs');
const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

// ===== الإعدادات =====
const POLL_SECONDS = 45;          // كل كم ثانية يفحص الشيت
const MY_NUMBER = '966540440268'; // رقم المؤسسة: ينبّه البرنامج إذا الرقم المربوط غيره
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
const BROWSERS = [process.env.CHROME_PATH, 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', 'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe', process.env.LOCALAPPDATA + '\\Google\\Chrome\\Application\\chrome.exe', 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', 'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe'];
const exe = BROWSERS.find(x => x && fs.existsSync(x));
if (!exe) { console.error('ما لقيت Chrome أو Edge على الجهاز'); process.exit(1); }
console.log('المتصفح:', exe);
const client = new Client({ authStrategy: new LocalAuth(), puppeteer: { headless: true, executablePath: exe, args: ['--no-sandbox'] } });
client.on('qr', q => { console.log('امسح الرمز من واتساب > الأجهزة المرتبطة:'); qrcode.generate(q, { small: true }); });
client.on('disconnected', r => { console.log('انقطع الاتصال:', r); process.exit(1); });

let busy = false;
async function cycle() {
  if (busy) return; busy = true;
  try {
    for (const b of await pending()) {
      try {
        const id = await client.getNumberId(normPhone(b.phone));
        if (!id) { await mark(b.ref, 'الرقم ليس على واتساب'); continue; }
        await client.sendMessage(id._serialized, MESSAGE(b));
        await mark(b.ref, 'أُرسلت'); console.log('أُرسلت', b.ref);
      } catch (e) { console.log('فشل', b.ref, e.message); await mark(b.ref, 'فشل: ' + String(e.message).slice(0, 60)); }
    }
  } catch (e) { console.log('خطأ:', e.message); } finally { busy = false; }
}
client.on('ready', () => { const me = client.info && client.info.wid && client.info.wid.user; if (me !== MY_NUMBER) console.log('تنبيه: الرقم المربوط (' + me + ') ليس رقم المؤسسة ' + MY_NUMBER); console.log('جاهز. يفحص الحجوزات كل', POLL_SECONDS, 'ثانية'); cycle(); setInterval(cycle, POLL_SECONDS * 1000); });
client.initialize();
