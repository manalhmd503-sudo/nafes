/**
 * نافس للترفيه: استقبال الحجز -> Google Sheet -> رسالة تأكيد واتساب (WhatsApp Cloud API)
 * الإعداد في ملف docs/ربط-الواتساب.md
 * المفاتيح لا تُكتب هنا أبدًا. تُحفظ في: Project Settings > Script properties
 *   WA_TOKEN      التوكن الدائم من Meta
 *   WA_PHONE_ID   Phone number ID
 *   WA_TEMPLATE   اسم القالب المعتمد (مثال: booking_received)
 *   WA_LANG       رمز اللغة (مثال: ar)
 *   DAILY_LIMIT   اختياري، أقصى عدد رسائل في اليوم (الافتراضي: بلا حد)
 */
// اتركه فارغًا إذا السكربت مفتوح من داخل الشيت (Extensions > Apps Script)، أو ضع معرّف الشيت إذا السكربت مستقل
const SHEET_ID = '1CNXN0yJWfLSTuA20_H5N0yrr15o6qWgh54FlgJSBadk';
const SHEET = 'الحجوزات';
const PENDING = 'بانتظار الإرسال';
const CUST = 'العملاء', CHEAD = ['الجوال', 'الاسم', 'الحالة', 'المصدر', 'التاريخ'];   // الحالة: فعّال أو متوقف
const ADS = 'الإعلانات', AHEAD = ['التاريخ', 'النص', 'اسم الصورة', 'الحالة', 'التقدم', 'الجوالات'];   // الجوالات: فاضية = كل العملاء، أو أرقام محددة (رسالة برنامج)   // الحالة: اكتب «جاهز» ليبدأ الإرسال
const HEAD = ['رقم الحجز', 'الوقت', 'ولي الأمر', 'الجوال', 'البرامج', 'المشاركون', 'عدد', 'الإجمالي', 'ملاحظات', 'حالة واتساب'];


function markReady(){
  const sh=SpreadsheetApp.openById(SHEET_ID).getSheetByName(ADS);
  const hdr=sh.getRange(1,1,1,sh.getLastColumn()).getValues()[0];
  const c=hdr.indexOf('الحالة')+1;
  const r=sh.getLastRow();
  if(r>1 && sh.getRange(r,c).getValue()==='مسودة') sh.getRange(r,c).setValue('جاهز');
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.action === 'mark') return mark_(d);
    if (d.action === 'adstatus') return adStatus_(d);
    if (d.action === 'optout') return optOut_(d);
    if (d.action === 'import') return import_(d);
    if (d.action === 'pmsg') return progMsg_(d);
    d.phone = normPhone_(d.phone);
    if (!/^NF-\d{5}$/.test(d.ref || '') || !/^\d{10,15}$/.test(d.phone)) return out('bad');
    const sh = sheet_();
    const refs = sh.getRange(2, 1, Math.max(sh.getLastRow() - 1, 1), 1).getValues().flat();
    if (refs.indexOf(d.ref) >= 0) return out('dup');
    const row = sh.getLastRow() + 1;
    sh.getRange(row, 1, 1, HEAD.length).setValues([[
      d.ref, new Date(d.at || Date.now()), clip(d.name, 80), "'" + d.phone, clip(d.programs, 300),
      clip(d.kids, 500), Number(d.count) || 0, Number(d.total) || 0, clip((d.tr ? d.tr + ' ' : '') + (d.notes || ''), 400), 'جارٍ الإرسال'
    ]]);
    addCustomer_(d.phone, d.name, 'حجز');   // أي عميل حجز يُضاف لقائمة العملاء
    sh.getRange(row, HEAD.length).setValue(sendWa_(d));  // بدون مفاتيح Meta يبقى الصف «بانتظار الإرسال» ليرسله برنامج wa-sender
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
  if (!token || !id || !tpl) return PENDING;
  const day = Utilities.formatDate(new Date(), 'Asia/Riyadh', 'yyyyMMdd');
  const key = 'cnt_' + day, n = Number(p.getProperty(key) || 0);
  const lim = Number(p.getProperty('DAILY_LIMIT') || 0);
  if (lim && n >= lim) return 'تجاوز الحد اليومي';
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
    sh.getRange(r, HEAD.length).setValue(sendWa_({ ref: v[0], name: v[2], phone: normPhone_(v[3]), programs: v[4], total: v[7] }));
  }
}

function sheet_() {
  const ss = SHEET_ID ? SpreadsheetApp.openById(SHEET_ID) : SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET);
  if (!sh) { sh = ss.insertSheet(SHEET); sh.getRange(1, 1, 1, HEAD.length).setValues([HEAD]).setFontWeight('bold'); sh.setFrozenRows(1); sh.setRightToLeft(true); }
  return sh;
}
/** يوحّد أي صيغة رقم إلى الصيغة الدولية بدون + (مثال: 966540440268) */
function normPhone_(p) {
  let d = String(p == null ? '' : p).replace(/[٠-٩]/g, c => c.charCodeAt(0) - 1632).replace(/[۰-۹]/g, c => c.charCodeAt(0) - 1776).replace(/\D/g, '');
  if (d.indexOf('00') === 0) d = d.slice(2);
  if (d.indexOf('966') === 0) d = d.slice(3).replace(/^0+/, '');
  else if (/^05\d{8}$/.test(d)) d = d.slice(1);
  return /^5\d{8}$/.test(d) ? '966' + d : d;
}
const clip = (s, n) => String(s == null ? '' : s).slice(0, n);
const out = s => ContentService.createTextOutput(s);

/* ===== الإرسال المجاني عبر برنامج wa-sender (غير رسمي) =====
   Script property: SENDER_KEY = كلمة سر طويلة عشوائية (نفسها في ملف .env عند البرنامج) */
function keyOk_(k) { const s = PropertiesService.getScriptProperties().getProperty('SENDER_KEY'); return !!s && s.length >= 16 && k === s; }

function doGet(e) {
  if (!e || !e.parameter || !keyOk_(e.parameter.key)) return out('no');
  if (e.parameter.action === 'ads') return json_(pendingAds_());
  if (e.parameter.action === 'customers') return json_(customers_());
  const sh = sheet_(), last = sh.getLastRow(), list = [];
  if (last > 1) {
    const v = sh.getRange(2, 1, last - 1, HEAD.length).getValues();
    for (let i = 0; i < v.length && list.length < 20; i++) {
      if (v[i][HEAD.length - 1] === PENDING) list.push({ ref: v[i][0], name: v[i][2], phone: normPhone_(v[i][3]), programs: v[i][4], kids: v[i][5], total: v[i][7] });
    }
  }
  return ContentService.createTextOutput(JSON.stringify(list)).setMimeType(ContentService.MimeType.JSON);
}

function mark_(d) {
  if (!keyOk_(d.key)) return out('no');
  const sh = sheet_(), last = sh.getLastRow();
  if (last < 2) return out('none');
  const refs = sh.getRange(2, 1, last - 1, 1).getValues().flat(), i = refs.indexOf(d.ref);
  if (i < 0) return out('none');
  sh.getRange(i + 2, HEAD.length).setValue(clip(d.status, 100));
  return out('ok');
}

/* ===== العملاء والإعلانات ===== */
function tab_(name, head) {
  const ss = SHEET_ID ? SpreadsheetApp.openById(SHEET_ID) : SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(name);
  if (!sh) { sh = ss.insertSheet(name); sh.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight('bold'); sh.setFrozenRows(1); sh.setRightToLeft(true); }
  return sh;
}
const json_ = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);

/** العملاء الفعّالون: كل صف في تبويب «العملاء» حالته ليست «متوقف». الصق الأرقام بأي صيغة */
function customers_() {
  const sh = tab_(CUST, CHEAD), last = sh.getLastRow(), seen = {}, list = [];
  if (last < 2) return list;
  sh.getRange(2, 1, last - 1, CHEAD.length).getValues().forEach(r => {
    const ph = normPhone_(r[0]);
    if (!/^\d{10,15}$/.test(ph) || seen[ph]) return;
    seen[ph] = 1;
    if (String(r[2]).trim() === 'متوقف') return;
    list.push({ phone: ph, name: clip(r[1], 60) });
  });
  return list;
}

function addCustomer_(phone, name, src) {
  const sh = tab_(CUST, CHEAD), last = sh.getLastRow();
  const have = last > 1 ? sh.getRange(2, 1, last - 1, 1).getValues().flat().map(normPhone_) : [];
  if (have.indexOf(phone) >= 0) return;
  sh.getRange(last + 1, 1, 1, CHEAD.length).setValues([["'" + phone, clip(name, 60), 'فعّال', src, new Date()]]);
}

function pendingAds_() {
  const sh = tab_(ADS, AHEAD), last = sh.getLastRow(), list = [];
  if (last < 2) return list;
  sh.getRange(2, 1, last - 1, AHEAD.length).getValues().forEach((r, i) => {
    if (String(r[3]).trim() === 'جاهز' && String(r[1]).trim()) list.push({ row: i + 2, text: String(r[1]), image: String(r[2] || '').trim(),
      phones: String(r[5] || '').split(/[,\s]+/).map(normPhone_).filter(x => /^\d{10,15}$/.test(x)) });
  });
  return list.slice(0, 3);
}

/** رسالة لأولياء أمور برنامج واحد من لوحة الإدارة: تنضاف لتبويب «الإعلانات» بأرقامهم فقط */
// يتحقق إن المرسل هو مدير الموقع (مسجّل دخول في لوحة الإدارة) بدون أي مفتاح سري
const FB_API_KEY = 'AIzaSyBA9v9G9VSXovQOl21wF5kDc_6_mFm0Lkk';          // مفتاح Firebase العام للموقع (نفس اللي في firebase-config.js)
const ADMINS = ['manalhmd503@gmail.com'];
function adminOk_(idToken) {
  if (!idToken || String(idToken).length > 4000) return false;
  try {
    const r = UrlFetchApp.fetch('https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=' + FB_API_KEY,
      { method: 'post', contentType: 'application/json', payload: JSON.stringify({ idToken: String(idToken) }), muteHttpExceptions: true });
    if (r.getResponseCode() !== 200) return false;
    const u = (JSON.parse(r.getContentText()).users || [])[0];
    return !!(u && u.email && ADMINS.indexOf(String(u.email).toLowerCase()) >= 0);
  } catch (e) { return false; }
}

function progMsg_(d) {
  if (!adminOk_(d.idToken)) return out('no');
  const text = clip(d.text, 1500).trim(), seen = {};
  const phones = (Array.isArray(d.phones) ? d.phones : []).map(normPhone_).filter(x => /^\d{10,15}$/.test(x) && !seen[x] && (seen[x] = 1)).slice(0, 500);
  if (!text || (!phones.length && d.all !== true)) return out('bad');   // all = لجميع العملاء الفعّالين
  const sh = tab_(ADS, AHEAD);
  if (sh.getRange(1, AHEAD.length).getValue() !== AHEAD[AHEAD.length - 1]) sh.getRange(1, 1, 1, AHEAD.length).setValues([AHEAD]).setFontWeight('bold');
  const img = /^fs:[a-z0-9]{10,40}$/.test(String(d.image || '')) ? String(d.image) : '';
  sh.getRange(sh.getLastRow() + 1, 1, 1, AHEAD.length).setValues([[new Date(), text, img, 'جاهز', 'برنامج: ' + clip(d.program, 80), phones.join(',')]]);
  return out('ok');
}

function adStatus_(d) {
  if (!keyOk_(d.key)) return out('no');
  const sh = tab_(ADS, AHEAD), row = Number(d.row);
  if (!(row >= 2 && row <= sh.getLastRow())) return out('none');
  sh.getRange(row, 4).setValue(clip(d.status, 60));
  if (d.progress != null) sh.getRange(row, 5).setValue(clip(d.progress, 200));
  return out('ok');
}

/** رد العميل بكلمة «إيقاف» يوقف الإعلانات عنه (الصف يبقى لكن حالته «متوقف») */
function optOut_(d) {
  if (!keyOk_(d.key)) return out('no');
  const ph = normPhone_(d.phone);
  if (!/^\d{10,15}$/.test(ph)) return out('bad');
  const sh = tab_(CUST, CHEAD), last = sh.getLastRow();
  const phones = last > 1 ? sh.getRange(2, 1, last - 1, 1).getValues().flat().map(normPhone_) : [];
  const i = phones.indexOf(ph);
  if (i >= 0) sh.getRange(i + 2, 3).setValue('متوقف');
  else sh.getRange(last + 1, 1, 1, CHEAD.length).setValues([["'" + ph, '', 'متوقف', 'طلب الإيقاف', new Date()]]);
  return out('ok');
}

// استيراد أرقام محادثات الواتساب (من برنامج الإرسال) إلى قائمة العملاء
function import_(d) {
  if (!keyOk_(d.key)) return out('no');
  let n = 0;
  (d.phones || []).forEach(function (p) {
    const ph = normPhone_(p);
    if (/^\d{10,15}$/.test(ph)) { addCustomer_(ph, '', 'محادثة واتساب'); n++; }
  });
  return out('ok ' + n);
}
