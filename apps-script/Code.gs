/**
 * نافس للترفيه: استقبال الحجز -> Google Sheet -> رسالة تأكيد واتساب (WhatsApp Cloud API)
 * الإعداد في ملف docs/ربط-الواتساب.md
 * المفاتيح لا تُكتب هنا أبدًا. تُحفظ في: Project Settings > Script properties
 *   WA_TOKEN      التوكن الدائم من Meta
 *   WA_PHONE_ID   Phone number ID
 *   WA_TEMPLATE   اسم القالب المعتمد (مثال: booking_received)
 *   WA_LANG       رمز اللغة (مثال: ar)
 *   DAILY_LIMIT   اختياري، أقصى عدد رسائل في اليوم (الافتراضي 150)
 */
const SHEET = 'الحجوزات';
const HEAD = ['رقم الحجز', 'الوقت', 'ولي الأمر', 'الجوال', 'البرامج', 'المشاركون', 'عدد', 'الإجمالي', 'ملاحظات', 'حالة واتساب'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const d = JSON.parse(e.postData.contents);
    if (!/^NF-\d{5}$/.test(d.ref || '') || !/^9665\d{8}$/.test(d.phone || '')) return out('bad');
    const sh = sheet_();
    const refs = sh.getRange(2, 1, Math.max(sh.getLastRow() - 1, 1), 1).getValues().flat();
    if (refs.indexOf(d.ref) >= 0) return out('dup');
    const row = sh.getLastRow() + 1;
    sh.getRange(row, 1, 1, HEAD.length).setValues([[
      d.ref, new Date(d.at || Date.now()), clip(d.name, 80), "'" + d.phone, clip(d.programs, 300),
      clip(d.kids, 500), Number(d.count) || 0, Number(d.total) || 0, clip((d.tr ? d.tr + ' ' : '') + (d.notes || ''), 400), 'جارٍ الإرسال'
    ]]);
    sh.getRange(row, HEAD.length).setValue(sendWa_(d));
    return out('ok');
  } catch (err) {
    return out('err');
  } finally {
    lock.releaseLock();
  }
}

function sendWa_(d) {
  const p = PropertiesService.getScriptProperties();
  const token = p.getProperty('WA_TOKEN'), id = p.getProperty('WA_PHONE_ID'), tpl = p.getProperty('WA_TEMPLATE');
  if (!token || !id || !tpl) return 'لم يُضبط واتساب';
  const day = Utilities.formatDate(new Date(), 'Asia/Riyadh', 'yyyyMMdd');
  const key = 'cnt_' + day, n = Number(p.getProperty(key) || 0);
  if (n >= Number(p.getProperty('DAILY_LIMIT') || 150)) return 'تجاوز الحد اليومي';
  const t = s => ({ type: 'text', text: clip(s, 120).replace(/[\n\t]+/g, ' ') || '-' });
  const body = {
    messaging_product: 'whatsapp', to: d.phone, type: 'template',
    template: { name: tpl, language: { code: p.getProperty('WA_LANG') || 'ar' },
      components: [{ type: 'body', parameters: [t(d.name), t(d.ref), t(d.programs), t(d.total + ' ر.س')] }] }
  };
  const r = UrlFetchApp.fetch('https://graph.facebook.com/v21.0/' + id + '/messages', {
    method: 'post', contentType: 'application/json', headers: { Authorization: 'Bearer ' + token },
    payload: JSON.stringify(body), muteHttpExceptions: true
  });
  if (r.getResponseCode() === 200) { p.setProperty(key, String(n + 1)); return 'أُرسلت'; }
  return 'فشل: ' + clip(r.getContentText(), 120);
}

/** يعيد محاولة الإرسال للصفوف الفاشلة (شغّلها يدويًا من القائمة، أو اربطها بمشغّل زمني) */
function retryFailed() {
  const sh = sheet_(), last = sh.getLastRow();
  for (let r = 2; r <= last; r++) {
    const st = String(sh.getRange(r, HEAD.length).getValue());
    if (st.indexOf('فشل') !== 0) continue;
    const v = sh.getRange(r, 1, 1, 8).getValues()[0];
    sh.getRange(r, HEAD.length).setValue(sendWa_({ ref: v[0], name: v[2], phone: String(v[3]).replace(/\D/g, ''), programs: v[4], total: v[7] }));
  }
}

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET);
  if (!sh) { sh = ss.insertSheet(SHEET); sh.getRange(1, 1, 1, HEAD.length).setValues([HEAD]).setFontWeight('bold'); sh.setFrozenRows(1); sh.setRightToLeft(true); }
  return sh;
}
const clip = (s, n) => String(s == null ? '' : s).slice(0, n);
const out = s => ContentService.createTextOutput(s);
