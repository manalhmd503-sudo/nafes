// نافس: إرسال رسائل تأكيد الحجز عبر واتساب ويب (غير رسمي، على مسؤوليتك)
// يقرأ الحجوزات «بانتظار الإرسال» من الشيت ويرسل لكل عميل رسالة واحدة بعد حجزه.
const fs = require('fs');
const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

// ===== الإعدادات =====
const POLL_SECONDS = 45;          // كل كم ثانية يفحص الشيت
const MIN_GAP = 25, MAX_GAP = 70; // فاصل عشوائي بين الرسائل (ثواني)
const DAILY_LIMIT = 40;           // أقصى رسائل في اليوم
const HOURS = [8, 23];            // لا يرسل خارج هذا النطاق (توقيت الجهاز)
const MESSAGE = (b) =>
  `السلام عليكم ${b.name}،\nوصلنا حجزك رقم ${b.ref} في ${b.programs}.\nالإجمالي: ${b.total} ر.س\nنراجع الحجز ونرد عليك بالقبول قريبًا إن شاء الله.\n— نافس للترفيه`;
// =====================

const env = {};
if (fs.existsSync('.env')) fs.readFileSync('.env', 'utf8').split(/\r?\n/).forEach(l => { const m = l.match(/^\s*([A-Z_]+)\s*=\s*(.+?)\s*$/); if (m) env[m[1]] = m[2]; });
const HOOK = env.HOOK_URL, KEY = env.SENDER_KEY;
if (!HOOK || !KEY || HOOK.includes('رابط_') ) { console.error('عبّي HOOK_URL و SENDER_KEY في ملف .env'); process.exit(1); }

const COUNT_FILE = 'count.json';
const today = () => new Date().toISOString().slice(0, 10);
const getCount = () => { try { const c = JSON.parse(fs.readFileSync(COUNT_FILE, 'utf8')); return c.d === today() ? c.n : 0; } catch (e) { return 0; } };
const addCount = () => fs.writeFileSync(COUNT_FILE, JSON.stringify({ d: today(), n: getCount() + 1 }));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const rnd = (a, b) => (a + Math.random() * (b - a)) * 1000;

const pending = async () => { const r = await fetch(HOOK + '?key=' + encodeURIComponent(KEY), { redirect: 'follow' }); const t = await r.text(); try { return JSON.parse(t); } catch (e) { console.log('ردّ غير متوقع من السكربت'); return []; } };
const mark = (ref, status) => fetch(HOOK, { method: 'POST', redirect: 'follow', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action: 'mark', key: KEY, ref, status }) }).catch(() => {});

const client = new Client({ authStrategy: new LocalAuth(), puppeteer: { headless: true, args: ['--no-sandbox'] } });
client.on('qr', q => { console.log('امسح الرمز من واتساب > الأجهزة المرتبطة:'); qrcode.generate(q, { small: true }); });
client.on('disconnected', r => { console.log('انقطع الاتصال:', r); process.exit(1); });

let busy = false;
async function cycle() {
  if (busy) return; busy = true;
  try {
    const h = new Date().getHours();
    if (h < HOURS[0] || h >= HOURS[1]) return;
    for (const b of await pending()) {
      if (getCount() >= DAILY_LIMIT) { console.log('وصلنا الحد اليومي'); break; }
      try {
        const id = await client.getNumberId(b.phone);
        if (!id) { await mark(b.ref, 'الرقم ليس على واتساب'); continue; }
        await client.sendMessage(id._serialized, MESSAGE(b));
        addCount(); await mark(b.ref, 'أُرسلت'); console.log('أُرسلت', b.ref);
      } catch (e) { console.log('فشل', b.ref, e.message); await mark(b.ref, 'فشل: ' + String(e.message).slice(0, 60)); }
      await sleep(rnd(MIN_GAP, MAX_GAP));
    }
  } catch (e) { console.log('خطأ:', e.message); } finally { busy = false; }
}
client.on('ready', () => { console.log('جاهز. يفحص الحجوزات كل', POLL_SECONDS, 'ثانية'); cycle(); setInterval(cycle, POLL_SECONDS * 1000); });
client.initialize();
