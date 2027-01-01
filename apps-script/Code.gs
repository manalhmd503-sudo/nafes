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
  // حالة الواتساب ووصول الرسائل: ما تلمس الشيت، فما تحتاج قفل ولا تعطّل الحجوزات
  let w = null; try { w = JSON.parse(e.postData.contents); } catch (er) {}
  if (w && w.action === 'wasync') { try { return waSync_(w); } catch (er) { console.log('wasync: ' + er.message); return json_({ ok: 0 }); } }
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.action === 'mark') return mark_(d);
    if (d.action === 'adstatus') return adStatus_(d);
    if (d.action === 'optout') return optOut_(d);
    if (d.action === 'import') return import_(d);
    if (d.action === 'pmsg') return progMsg_(d);
    if (d.action === 'automark') return autoMark_(d);
    if (d.action === 'paid') { const o = paidPing_(d); try { svSync_(); } catch (er) {} return o; }
    if (d.action === 'tkreq') { const o = tkReq_(d); try { svSync_(); } catch (er) {} return o; }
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
    // الرسالة الجديدة (الحساب والمبلغ ورابط الإيصال) تنبني من بيانات الحجز في قاعدة البيانات، وإذا تعذّر نرجع للطريقة القديمة
    let st = null;
    try { if (bookingMsg_(d)) st = 'في الرسائل التلقائية'; } catch (er) { st = null; }
    sh.getRange(row, HEAD.length).setValue(st || sendWa_(d));  // بدون مفاتيح Meta يبقى الصف «بانتظار الإرسال» ليرسله برنامج wa-sender
    try { svSync_(); } catch (er) {}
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
  if (e.parameter.action === 'auto') return json_(pendingAuto_());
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
    if (String(r[3]).trim() === 'جاهز' && String(r[1]).trim()) list.push({ row: i + 2, text: String(r[1]), image: String(r[2] || '').trim(), prog: /^برنامج:/.test(String(r[4])) ? String(r[4]).replace(/^برنامج:\s*/, '') : '',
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

/* ===================================================================
   الرسائل والمهام التلقائية (تشتغل كل 15 دقيقة من مشغّل زمني)
   - رسالة الحجز: الحساب والآيبان وصورة الباركود والمبلغ ورابط إرفاق الإيصال
   - بعد 24 ساعة بدون إيصال: تنبيه، وبعد 48 ساعة (أو عند بداية البرنامج) يُلغى الحجز وترجع المقاعد
   - تذكير قبل البرنامج بيوم، وطلب التقييم بعد نهايته
   - ملخص يومي الساعة 10 مساءً لجوال الإدارة (Script property: ADMIN_PHONE)
   القراءة والكتابة في Firestore بصلاحية صاحب السكربت (مالك مشروع Firebase)، بدون أي مفتاح سري
   =================================================================== */
const PROJECT = 'nafes-980b6';
const FSB = 'https://firestore.googleapis.com/v1/projects/' + PROJECT + '/databases/(default)/documents';
const DOCS = 'projects/' + PROJECT + '/databases/(default)/documents/';
const SITE = 'https://nafesfun.com';
// رسائل مسار تكية (زائرة / بائعة)
const TKMSG = {
  req: 'السلام عليكم {الاسم}\nوصلنا طلب تسجيلك كبائعة رقم {الرقم} في {البرنامج}\nنرجو التواصل مع الإدارة لتأكيد الحجز والدفع. بعد الموافقة يوصلك رابط الدفع هنا.\n\nنافس للترفيه',
  book: 'السلام عليكم زائرتنا العزيزة {الاسم}\nوصلنا تسجيلك رقم {الرقم} في {البرنامج}\nالمبلغ المطلوب: {المبلغ}\n\n{البنك} · {المستفيد}\nرقم الحساب: {الحساب}\nالآيبان: {الآيبان}\n\nلتأكيد الحجز حوّلي الرسوم وأرفقي صورة الإيصال من هنا:\n{الرابط}\n\nإذا لم يتم التحويل {المهلة} سيتم إلغاء الحجز تلقائيًا.\n\nتنبيه: يُمنع دخول الأطفال.\n\nنافس للترفيه',
  bookS: 'السلام عليكم {الاسم}\nتمت الموافقة على تسجيلك كبائعة رقم {الرقم} في {البرنامج}\nالمبلغ المطلوب: {المبلغ}\n\n{البنك} · {المستفيد}\nرقم الحساب: {الحساب}\nالآيبان: {الآيبان}\n\nرابط الدفع لتأكيد الحجز (حوّلي الرسوم وأرفقي الإيصال):\n{الرابط}\n\nإذا لم يتم التحويل {المهلة} سيتم إلغاء الحجز تلقائيًا.\n\nتنبيه: يُمنع دخول الأطفال.\n\nنافس للترفيه',
  bookPaid: 'السلام عليكم زائرتنا العزيزة {الاسم}\nتم تأكيد حجزك رقم {الرقم} في {البرنامج} ✓\nنتشرف بحضورك.\n\nتنبيه: يُمنع دخول الأطفال.\n\nنافس للترفيه',
  bookPaidS: 'السلام عليكم {الاسم}\nتم تأكيد حجزك رقم {الرقم} في {البرنامج} ✓\nنتشرف بحضورك.\n\nتنبيه: يُمنع دخول الأطفال.\n\nنافس للترفيه',
  warn: 'تنبيه: لم يتم تحويل رسوم الحجز رقم {الرقم} في {البرنامج} (المبلغ {المبلغ}).\nإذا لم يتم التحويل وإرفاق الإيصال {المهلة} سيتم إلغاء الحجز تلقائيًا.\n\nأرفقي الإيصال من هنا:\n{الرابط}\n\nنافس للترفيه',
  cancel: 'تم إلغاء الحجز رقم {الرقم} في {البرنامج} لعدم تحويل الرسوم.\nإذا تبين تسجلين من جديد تقدرين من الموقع، أو تواصلي معنا.\n\nنافس للترفيه',
  remind: 'تذكير: {البرنامج} بكرة {الموعد} {الوقت}\nالموقع: {الموقع}\nننتظرك على خير 🌟\n\nتنبيه: يُمنع دخول الأطفال.\n\nنافس للترفيه',
  rate: 'شكرًا لحضورك {البرنامج} 🌟\nيهمنا رأيك، قيّمينا من هنا:\n{الرابط}\n\nنافس للترفيه'
};
// النصوص المعدّلة من لوحة الإدارة (البرامج > الرسائل) محفوظة في البرنامج نفسه: tm
const TKT = {};
function tkTexts_(it) {
  const pid = String((((it && it.lines) || [])[0] || {}).pid || ''); if (!/^[A-Za-z0-9_-]{1,60}$/.test(pid)) return {};
  if (!TKT[pid]) { const d = fsDoc_('/programs/' + pid), t = (d && d.data && d.data.tm) || {}; TKT[pid] = {}; Object.keys(TKMSG).forEach(k => { const v = String(t[k] || '').trim(); if (v) TKT[pid][k] = v; }); }
  return TKT[pid];
}
const QR_IMG = 'url:https://nafes-sa.web.app/qr-bank.jpg';   // برنامج الواتساب يقبل الصور من هذا الرابط فقط
const AUTO = 'رسائل تلقائية', AUHEAD = ['المفتاح', 'الوقت', 'الجوال', 'النص', 'الصورة', 'الحالة', 'النوع', 'رقم الحجز'];
const HR = 36e5, TZ = 'Asia/Riyadh';
const DEF_BANK = { name: 'مصرف الراجحي', holder: 'مؤسسة نافس الترفيه', acc: '296000010006085265989', iban: 'SA6780000296608015265989' };
// نفس النصوص الافتراضية في الموقع (app.js: DEF_MSG). تتعدّل من لوحة الإدارة > الإعدادات والرسائل
const DEF_MSG = {
  book: 'السلام عليكم ولي أمر الطالب {الطالب}\nتم تأكيد الحجز رقم {الرقم} في {البرنامج}\nالمبلغ المطلوب: {المبلغ}\n\n{البنك} · {المستفيد}\nرقم الحساب: {الحساب}\nالآيبان: {الآيبان}\n\nبعد التحويل أرفق صورة الإيصال من هنا:\n{الرابط}\n\nيرجى تحويل الرسوم {المهلة}، وإذا لم يتم التحويل سيتم إلغاء الحجز تلقائيًا.\n\nنافس للترفيه...نبني قيم ونصنع أثر',
  bookPaid: 'السلام عليكم ولي أمر الطالب {الطالب}\nتم تأكيد الحجز رقم {الرقم} في {البرنامج}\nاستلمنا إيصال التحويل وبنراجعه ونأكد لكم.\nنسأل الله أن ينفع به ويبلغ ابنكم ما تتمنون.\n\nنافس للترفيه...نبني قيم ونصنع أثر',
  warn: 'تنبيه: لم يتم تحويل رسوم الحجز رقم {الرقم} للطالب {الطالب} في {البرنامج} (المبلغ {المبلغ}).\nإذا لم يتم التحويل وإرفاق الإيصال {المهلة} سيتم إلغاء الحجز تلقائيًا.\n\nأرفق الإيصال من هنا:\n{الرابط}\n\nنافس للترفيه',
  cancel: 'تم إلغاء الحجز رقم {الرقم} للطالب {الطالب} في {البرنامج} لعدم تحويل الرسوم.\nإذا تبون تسجلون من جديد تقدرون من الموقع، أو تواصلوا معنا.\n\nنافس للترفيه',
  remind: 'تذكير: برنامج {البرنامج} يبدأ بكرة {الموعد} {الوقت}\nالموقع: {الموقع}\nننتظر {الطالب} على خير 🌟\n\nنافس للترفيه...نبني قيم ونصنع أثر',
  rate: 'شكرًا لمشاركة {الطالب} في {البرنامج} 🌟\nيهمنا رأيكم، قيّموا البرنامج من هنا:\n{الرابط}\n\nنافس للترفيه'
};

/* ---------- Firestore REST ---------- */
function fsFetch_(path, method, body) {
  const o = { method: method || 'get', muteHttpExceptions: true,
    headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken(), 'x-goog-user-project': PROJECT } };
  if (body) { o.contentType = 'application/json'; o.payload = JSON.stringify(body); }
  const r = UrlFetchApp.fetch(FSB + path, o), c = r.getResponseCode();
  if (c === 404) return null;
  if (c >= 300) throw new Error('firestore ' + c + ': ' + r.getContentText().slice(0, 300));
  return JSON.parse(r.getContentText() || '{}');
}
function fv_(v) {
  if (!v) return null;
  if ('stringValue' in v) return v.stringValue;
  if ('integerValue' in v) return Number(v.integerValue);
  if ('doubleValue' in v) return Number(v.doubleValue);
  if ('booleanValue' in v) return v.booleanValue;
  if ('timestampValue' in v) return v.timestampValue;
  if ('mapValue' in v) { const o = {}, f = v.mapValue.fields || {}; Object.keys(f).forEach(k => o[k] = fv_(f[k])); return o; }
  if ('arrayValue' in v) return (v.arrayValue.values || []).map(fv_);
  return null;
}
function tv_(x) {
  if (x === null || x === undefined) return { nullValue: null };
  if (Array.isArray(x)) return { arrayValue: x.length ? { values: x.map(tv_) } : {} };
  if (typeof x === 'boolean') return { booleanValue: x };
  if (typeof x === 'number') return Number.isInteger(x) ? { integerValue: String(x) } : { doubleValue: x };
  if (typeof x === 'object') { const f = {}; Object.keys(x).forEach(k => { if (x[k] !== undefined) f[k] = tv_(x[k]); }); return { mapValue: { fields: f } }; }
  return { stringValue: String(x) };
}
const docOf_ = d => ({ id: d.name.split('/').pop(), updateTime: d.updateTime, data: fv_({ mapValue: { fields: d.fields || {} } }) });
function fsDoc_(path) { const d = fsFetch_(path); return d ? docOf_(d) : null; }
function fsList_(col) {
  const out = []; let tok = '';
  for (let i = 0; i < 30; i++) {
    const r = fsFetch_('/' + col + '?pageSize=300' + (tok ? '&pageToken=' + encodeURIComponent(tok) : ''));
    ((r && r.documents) || []).forEach(d => out.push(docOf_(d)));
    tok = r && r.nextPageToken; if (!tok) break;
  }
  return out;
}

/* ---------- نصوص الرسائل ---------- */
function settings_() { const s = fsDoc_('/settings/main'); return (s && s.data) || {}; }
function tpl_(set, k, it) { if (it && it.role) { const kk = it.role === 's' && TKMSG[k + 'S'] ? k + 'S' : k; return tkTexts_(it)[kk] || TKMSG[kk]; } const m = set.msg || {}; return String(m[k] || '').trim() || DEF_MSG[k]; }
// صورة مرفوعة للرسالة من لوحة الإدارة، وإلا الصورة الافتراضية
function mimg_(set, k, def) { const v = String((set.mimg || {})[k] || ''); return /^fs:[a-z0-9]{10,40}$/.test(v) ? v : (def || ''); }
function fill_(t, v) { return String(t).replace(/\{([^{}]{1,20})\}/g, (a, k) => v[k] != null ? String(v[k]) : a).replace(/[ \t]+\n/g, '\n').trim(); }
const sar_ = n => (Math.round(Number(n || 0) * 100) / 100).toLocaleString('en-US') + ' ر.س';
const dayKey_ = ms => Utilities.formatDate(new Date(ms), TZ, 'yyyyMMdd');
function progStart_(p) {
  const s = String((p && p.ds) || ''); if (!/^\d{8}$/.test(s)) return 0;
  const m = /^(\d{1,2}):(\d{2})$/.exec(String(p.t1 || ''));
  return Date.UTC(+s.slice(0, 4), +s.slice(4, 6) - 1, +s.slice(6, 8), (m ? +m[1] : 8) - 3, m ? +m[2] : 0);
}
function progEndKey_(p) { return String((p && (p.de || p.ds)) || ''); }
function hm_(t) { const m = /^(\d{1,2}):(\d{2})$/.exec(String(t || '')); if (!m) return ''; let h = +m[1]; const pm = h >= 12; h = h % 12 || 12; return 'الساعة ' + h + ':' + m[2] + (pm ? ' مساءً' : ' صباحًا'); }
function stuNames_(it, pid) {
  let s = Array.isArray(it.students) ? it.students : [];
  if (pid != null && s.length && s[0] && s[0].pid !== undefined) s = s.filter(x => String(x.pid) === String(pid));
  let n = s.map(x => String(x.name || '').trim()).filter(Boolean);
  if (!n.length) n = String(it.kids || '').split(/\n|،/).map(x => x.split(/\s[–-]\s/)[0].trim()).filter(Boolean);
  return n.join(' و ') || String(it.name || '');
}
// بصمة الحجز (اسم الطالب + الجوال): نفس حساب الموقع تمامًا، تخلي رابط الرسالة يدخل ولي الأمر على حجزه مباشرة
const nAr=t=>String(t||"").replace(/[\u064B-\u065F\u0670\u0640]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/ؤ/g,"و").replace(/ئ/g,"ي").replace(/[«»"'()،,.\-–]/g," ").replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632).toLowerCase().replace(/\s+/g," ").trim();
const intlS_=ph=>{let d=String(ph||"").replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632).replace(/[۰-۹]/g,c=>c.charCodeAt(0)-1776).replace(/\D/g,"");if(d.startsWith("00"))d=d.slice(2);if(d.startsWith("966"))d=d.slice(3).replace(/^0+/,"");else if(d.startsWith("05")&&d.length===10)d=d.slice(1);if(/^5\d{8}$/.test(d))d="966"+d;return d};
function linkKey_(it) {
  try {
    const n = ((Array.isArray(it.students) ? it.students : []).map(x => String((x && x.name) || '').trim()).filter(Boolean))[0];
    if (!n || !it.phone) return '';
    const b = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, nAr(n).replace(/ /g, '') + '|' + intlS_(it.phone) + '|nafes-v1', Utilities.Charset.UTF_8);
    return '~' + b.map(x => ((x + 256) % 256).toString(16).padStart(2, '0')).join('');
  } catch (e) { return ''; }
}
function vars_(it, set, extra) {
  const B = (set.bank && (set.bank.iban || set.bank.acc)) ? set.bank : DEF_BANK;
  const v = { 'الطالب': stuNames_(it), 'الرقم': it.ref, 'البرنامج': (it.lines || []).map(l => l.n).join('، '), 'المبلغ': sar_(it.pay != null ? it.pay : it.total),
    'البنك': B.name || '', 'المستفيد': B.holder || '', 'الحساب': B.acc || '', 'الآيبان': B.iban || '',
    'الرابط': SITE + '/#pay-' + it.ref + linkKey_(it), 'المهلة': it.soon ? 'قبل بداية البرنامج' : 'خلال 24 ساعة' };
  Object.keys(extra || {}).forEach(k => v[k] = extra[k]);
  v['الاسم'] = v['الطالب'];
  return v;
}

/* ---------- طابور الرسائل التلقائية (يرسلها برنامج wa-sender) ---------- */
function autoKeys_(sh) { const l = sh.getLastRow(); return l > 1 ? sh.getRange(2, 1, l - 1, 1).getValues().flat().map(String) : []; }
function queue_(key, phone, text, img, type, ref, keys) {
  phone = normPhone_(phone);
  if (!/^\d{10,15}$/.test(phone) || !text) return false;
  const sh = tab_(AUTO, AUHEAD), have = keys || autoKeys_(sh);
  if (have.indexOf(key) >= 0) return false;
  sh.getRange(sh.getLastRow() + 1, 1, 1, AUHEAD.length).setValues([[key, new Date(), "'" + phone, clip(text, 3000), img || '', 'جاهز', type, ref || '']]);
  have.push(key);
  return true;
}
function pendingAuto_() {
  const sh = tab_(AUTO, AUHEAD), last = sh.getLastRow(), list = [];
  if (last < 2) return list;
  const v = sh.getRange(2, 1, last - 1, AUHEAD.length).getValues();
  for (let i = 0; i < v.length && list.length < 10; i++) {
    if (String(v[i][5]) !== 'جاهز') continue;
    const t = v[i][1] instanceof Date ? v[i][1].getTime() : 0;
    // رسالة تأخرت أكثر من 36 ساعة (الإرسال كان موقوف): وقتها راح، ما نرسلها
    if (t && String(v[i][6]) !== PAIDT && Date.now() - t > 36 * 36e5) { sh.getRange(i + 2, 6).setValue('فات وقتها، ما انرسلت'); continue; }
    list.push({ row: i + 2, phone: normPhone_(v[i][2]), text: String(v[i][3]), image: String(v[i][4] || ''), type: String(v[i][6] || ''), ref: String(v[i][7] || '') });
  }
  return list;
}
function autoMark_(d) {
  if (!keyOk_(d.key)) return out('no');
  const sh = tab_(AUTO, AUHEAD), row = Number(d.row);
  if (!(row >= 2 && row <= sh.getLastRow())) return out('none');
  sh.getRange(row, 6).setValue(clip(d.status, 100));
  return out('ok');
}

/* ---------- حالة الواتساب ووصول الرسائل (يقرأها مدير الموقع فقط من لوحة الإدارة) ---------- */
// wa/status: الحالة والباركود، wa/cmd: أمر من لوحة الإدارة، walog/{id}: كل رسالة وهل وصلت
function waSync_(d) {
  if (!keyOk_(d.key)) return json_({ ok: 0 });
  const now = Date.now(), s = d.st || {}, writes = [];
  const n = Number(s.qrn) || 0, qr = String(s.qr || '');
  const stat = { state: clip(s.state, 20), qrn: n, qr: n > 20 && n < 180 && qr.length === n * n && /^[01]+$/.test(qr) ? qr : '', code: clip(s.code, 20), me: clip(s.me, 20), msg: clip(s.msg, 160), since: Number(s.since) || 0, last: clip(s.last, 40), bc: s.bc === true, ver: clip(s.ver, 16), at: now };
  writes.push({ update: { name: DOCS + 'wa/status', fields: tv_(stat).mapValue.fields } });
  (Array.isArray(d.log) ? d.log : []).slice(0, 60).forEach(x => {
    const id = String((x && x.id) || ''); if (!/^[A-Za-z0-9]{6,60}$/.test(id)) return;
    const o = {};
    ['phone', 'name', 'type', 'ref', 'prog', 'text', 'err'].forEach(k => { if (x[k] != null) o[k] = clip(x[k], k === 'text' ? 200 : 100); });
    ['at', 'ack', 'dAt', 'rAt'].forEach(k => { if (Number.isFinite(x[k])) o[k] = x[k]; });
    if (Object.keys(o).length) writes.push({ update: { name: DOCS + 'walog/' + id, fields: tv_(o).mapValue.fields }, updateMask: { fieldPaths: Object.keys(o) } });
  });
  fsFetch_(':commit', 'post', { writes: writes });
  const c = fsDoc_('/wa/cmd'), cmd = c && c.data;
  if (!cmd || !cmd.id || String(cmd.id) === String(s.last || '')) return json_({ ok: 1 });
  const res = { id: String(cmd.id), act: String(cmd.act || ''), at: Number(cmd.at) || 0, ver: clip(cmd.ver, 16) };
  if (res.act === 'test') res.phone = PropertiesService.getScriptProperties().getProperty('ADMIN_PHONE') || '';
  return json_({ ok: 1, cmd: res });
}
/** يحذف سجل الرسائل الأقدم من 60 يوم (مرة باليوم) */
function waPrune_() {
  const r = fsFetch_(':runQuery', 'post', { structuredQuery: { from: [{ collectionId: 'walog' }], where: { fieldFilter: { field: { fieldPath: 'at' }, op: 'LESS_THAN', value: { integerValue: String(Date.now() - 60 * 24 * HR) } } }, limit: 400 } });
  const del = (Array.isArray(r) ? r : []).filter(x => x.document).map(x => ({ delete: x.document.name }));
  if (del.length) fsFetch_(':commit', 'post', { writes: del });
}

/** رسالة الحجز: تتأكد إن الحجز موجود فعلًا في قاعدة البيانات وتاخذ الجوال والمبلغ منه */
function bookingMsg_(d) {
  if (!/^[A-Za-z0-9]{10,40}$/.test(String(d.uid || ''))) return false;
  const doc = fsDoc_('/bookings/' + d.uid);
  const it = doc && (doc.data.items || []).filter(x => x && x.ref === d.ref)[0];
  if (!it) return false;
  if (it.hold === true) return true;   // بائعة تنتظر موافقة الإدارة: ما نطلب منها تحويل
  const set = settings_(), paid = it.receipt === true || it.paid === 'credit';
  return queue_(it.ref + '|book', it.phone, fill_(tpl_(set, paid ? 'bookPaid' : 'book', it), vars_(it, set)), paid ? mimg_(set, 'bookPaid') : mimg_(set, 'book', QR_IMG), paid ? PAIDT : 'حجز', it.ref) || true;
}
/** رابط المشرفات: يحدّث قائمة الأسماء لو فيه تسجيل جديد ولوحة الإدارة مقفلة (نفس منطق svList في الموقع) */
function svSync_(books) {
  const docs = books || fsList_('bookings');
  docs.forEach(s => {
    const sv = s.data && s.data.sv; if (!sv || sv.open !== true || !sv.pid) return;
    const list = [];
    docs.forEach(d => { if (d.id === 'demo') return; ((d.data && d.data.items) || []).forEach(it => {
      if (!it || it.status === 'rejected' || it.status === 'postponed' || !(it.lines || []).some(l => String(l.pid) === String(sv.pid))) return;
      (it.students || []).forEach(x => { const n = String((x && x.name) || '').trim(); if (!n || String(x.pid) !== String(sv.pid)) return;
        list.push({ k: it.ref + '|' + nAr(n).replace(/ /g, ''), n: n, p: intlS_(it.phone), r: it.role === 's' ? 's' : 'v', x: x.kind === 'a' ? 'a' : '', s: it.hold === true ? 'h' : it.status === 'accepted' || it.receipt === true || it.paid === 'credit' ? 'ok' : 'w' }); });
    }); });
    const sig = l => (l || []).map(x => [x.k, x.n, x.p, x.r, x.x, x.s].join('~')).sort().join('|');
    if (sig(list) === sig(sv.list)) return;
    // إذا انقفل الرابط بنفس اللحظة ما نكتب عليه
    try { fsFetch_(':commit', 'post', { writes: [{ update: { name: DOCS + 'bookings/' + s.id, fields: { sv: tv_({ list: list }) } }, updateMask: { fieldPaths: ['sv.list'] }, currentDocument: { updateTime: s.updateTime } }] }); } catch (e) { console.log('sv: ' + e.message); }
  });
}
/** تكية: طلب بائعة جديد ينتظر موافقة الإدارة. نقرأ الحجز من قاعدة البيانات */
function tkReq_(d) {
  if (!/^[A-Za-z0-9]{10,40}$/.test(String(d.uid || '')) || !/^NF-\d{5}$/.test(String(d.r || ''))) return out('bad');
  const doc = fsDoc_('/bookings/' + d.uid), it = doc && (doc.data.items || []).filter(x => x && x.ref === d.r)[0];
  if (!it || it.hold !== true || it.status === 'rejected') return out('none');
  return out(queue_(it.ref + '|req', it.phone, fill_(tpl_({}, 'req', it), vars_(it, settings_())), '', 'حجز', it.ref) ? 'ok' : 'none');
}
/* ---------- رسالة تأكيد الحجز: مرة وحدة، إذا وصل الإيصال بعد الحجز أو أكدت الإدارة ---------- */
const PAIDT = 'تأكيد الحجز';
const PAID_FROM = Date.UTC(2026, 11, 27, 3, 30);   // الحجوزات الأقدم ما توصلها رسالة تأكيد لحالها
function confirmMsg_(it, set, keys) {
  const st = it.status || 'new';
  if (st === 'rejected' || st === 'postponed' || it.sample || it.imported || it.hold === true || !it.ref) return false;
  if (!(it.receipt === true || it.paid === 'credit' || st === 'accepted')) return false;
  const sh = tab_(AUTO, AUHEAD), have = keys || autoKeys_(sh), i = have.indexOf(it.ref + '|book');
  if (have.indexOf(it.ref + '|paid') >= 0) return false;
  const text = fill_(tpl_(set, 'bookPaid', it), vars_(it, set)), img = mimg_(set, 'bookPaid') || '';
  if (i >= 0) {
    const row = i + 2, v = sh.getRange(row, 1, 1, AUHEAD.length).getValues()[0];
    if (String(v[0]) !== it.ref + '|book' || String(v[6]) === PAIDT) return false;   // وصلته رسالة التأكيد من أول
    // رسالة التحويل للحين ما طلعت: نبدّلها برسالة التأكيد بدل ما توصله الثنتين
    if (String(v[5]) === 'جاهز') { sh.getRange(row, 4, 1, 4).setValues([[clip(text, 3000), img, 'جاهز', PAIDT]]); return true; }
  }
  return queue_(it.ref + '|paid', it.phone, text, img, PAIDT, it.ref, have);
}
/** الموقع يبلغنا إن الإيصال وصل أو الحجز تأكد. ما نصدق الطلب نفسه، نقرأ الحجز من قاعدة البيانات */
function paidPing_(d) {
  if (!/^[A-Za-z0-9]{10,40}$/.test(String(d.uid || '')) || !/^NF-\d{5}$/.test(String(d.ref || ''))) return out('bad');
  const doc = fsDoc_('/bookings/' + d.uid), it = doc && (doc.data.items || []).filter(x => x && x.ref === d.ref)[0];
  return out(it && confirmMsg_(it, settings_()) ? 'ok' : 'none');
}

/** تشتغل كل 15 دقيقة */
function autoJobs() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return;
  try {
    const now = Date.now(), hour = Number(Utilities.formatDate(new Date(), TZ, 'H')), today = dayKey_(now), tomorrow = dayKey_(now + 24 * HR);
    const set = settings_(), progs = {}, rated = {};
    fsList_('programs').forEach(p => progs[p.id] = p.data);
    fsList_('ratings').forEach(r => rated[r.id] = (r.data && r.data.r) || {});
    const sh = tab_(AUTO, AUHEAD), keys = autoKeys_(sh), books = fsList_('bookings');
    try { svSync_(books); } catch (e) {}
    books.forEach(doc => {
      if (doc.id === 'demo') return;
      const items = doc.data.items || [], cancels = [], incs = {};
      items.forEach(it => {
        if (!it || it.sample || it.imported || !it.ref) return;   // المستوردين من كشوفات قديمة ما توصلهم رسائل
        const st = it.status || 'new';
        // 0) احتياط: لو ما وصلنا بلاغ الموقع، نرسل رسالة التأكيد من هنا
        if (Number(it.at) > PAID_FROM) confirmMsg_(it, set, keys);
        // 1) التحويل خلال 24 ساعة، وإلا تنبيه، ثم إلغاء تلقائي
        if (st === 'new' && Number(it.due) > 0 && it.receipt !== true && it.paid !== 'credit') {
          const due = Number(it.due), at = Number(it.okAt) || Number(it.at) || now;   // البائعة: المهلة من وقت موافقة الإدارة
          if (now >= due) {
            it.status = 'rejected'; it.unpaid = true; it.cancelAt = now; cancels.push(it);
            (it.lines || []).forEach(l => { if (progs[l.pid]) incs[l.pid] = (incs[l.pid] || 0) + (Number(l.count) || 0); });
          } else if (now >= at + 24 * HR) {
            const soon = due < at + 47 * HR;
            queue_(it.ref + '|warn', it.phone, fill_(tpl_(set, 'warn', it), vars_(it, set, { 'المهلة': soon ? 'قبل بداية البرنامج' : 'خلال 24 ساعة القادمة' })), mimg_(set, 'warn', QR_IMG), 'تنبيه التحويل', it.ref, keys);
          }
        }
        // 2) تذكير قبل البرنامج بيوم، وطلب التقييم بعد نهايته (للحجوزات المؤكدة)
        if (st === 'accepted') (it.lines || []).forEach(l => {
          const p = progs[l.pid]; if (!p) return;
          const one = Object.assign({}, it, { lines: [l] }), stu = stuNames_(it, l.pid);
          if (hour >= 16 && String(p.ds) === tomorrow)
            queue_(it.ref + '|' + l.pid + '|remind', it.phone, fill_(tpl_(set, 'remind', it), vars_(one, set, { 'الطالب': stu, 'الموعد': p.d || '', 'الوقت': hm_(p.t1), 'الموقع': p.loc || '' })), mimg_(set, 'remind'), 'تذكير البرنامج', it.ref, keys);
          const ek = progEndKey_(p), uidR = rated[doc.id] || {};
          if (hour >= 17 && /^\d{8}$/.test(ek) && today > ek && today <= dayKey_(Date.UTC(+ek.slice(0, 4), +ek.slice(4, 6) - 1, +ek.slice(6, 8), 9) + 3 * 24 * HR) && !uidR[l.pid])
            queue_(it.ref + '|' + l.pid + '|rate', it.phone, fill_(tpl_(set, 'rate', it), vars_(one, set, { 'الطالب': stu, 'الرابط': SITE + '/#rate-' + encodeURIComponent(l.pid) + linkKey_(it) })), mimg_(set, 'rate'), 'طلب التقييم', it.ref, keys);
        });
      });
      if (cancels.length) {
        const writes = [{ update: { name: DOCS + 'bookings/' + doc.id, fields: { items: tv_(items) } }, updateMask: { fieldPaths: ['items'] }, currentDocument: { updateTime: doc.updateTime } }];
        Object.keys(incs).forEach(pid => { if (incs[pid] > 0) writes.push({ transform: { document: DOCS + 'programs/' + pid, fieldTransforms: [{ fieldPath: 'left', increment: { integerValue: String(incs[pid]) } }] } }); });
        try {
          fsFetch_(':commit', 'post', { writes: writes });
          cancels.forEach(it => queue_(it.ref + '|cancel', it.phone, fill_(tpl_(set, 'cancel', it), vars_(it, set)), mimg_(set, 'cancel'), 'إلغاء لعدم السداد', it.ref, keys));
        } catch (e) { console.log('تعذّر إلغاء حجوزات ' + doc.id + ': ' + e.message); }   // غالبًا تعدّل الحجز بنفس اللحظة، تنعاد المحاولة بعد 15 دقيقة
      }
    });
    // 3) الملخص اليومي الساعة 10 مساءً
    const P = PropertiesService.getScriptProperties();
    if (hour >= 22 && P.getProperty('sum_day') !== today) { dailySummary_(books, progs, rated, keys); P.setProperty('sum_day', today); try { waPrune_(); } catch (e) {} }
  } finally { lock.releaseLock(); }
}

function dailySummary_(books, progs, rated, keys) {
  const to = PropertiesService.getScriptProperties().getProperty('ADMIN_PHONE');
  if (!to) return;
  const now = Date.now(), today = dayKey_(now), tomorrow = dayKey_(now + 24 * HR);
  let nNew = 0, sumNew = 0, pend = 0, pendR = 0, wait = 0, canc = 0, nRate = 0;
  const kids = {};
  books.forEach(doc => {
    if (doc.id === 'demo') return;
    (doc.data.items || []).forEach(it => {
      if (!it || it.sample) return;
      const st = it.status || 'new';
      if (dayKey_(Number(it.at) || 0) === today) { nNew++; sumNew += Number(it.total) || 0; }
      if (st === 'new') { pend++; if (it.receipt === true || it.paid === 'credit') pendR++; else if (Number(it.due) > 0) wait++; }
      if (it.unpaid && dayKey_(Number(it.cancelAt) || 0) === today) canc++;
      if (st !== 'rejected') (it.lines || []).forEach(l => { const p = progs[l.pid]; if (p && String(p.ds) === tomorrow) kids[l.pid] = (kids[l.pid] || 0) + (Number(l.count) || 0); });
    });
  });
  Object.keys(rated).forEach(u => Object.keys(rated[u] || {}).forEach(k => { const r = rated[u][k]; if (r && dayKey_(Number(r.at) || 0) === today) nRate++; }));
  let vis = { v: 0, u: 0 }; try { const s = fsDoc_('/stats/' + today); if (s) vis = s.data; } catch (e) {}
  const tm = Object.keys(kids).map(pid => '  - ' + (progs[pid].n || '') + ': ' + kids[pid] + ' طالب');
  const text = ['ملخص نافس اليوم ' + Utilities.formatDate(new Date(), TZ, 'd/M/yyyy'), '',
    '• حجوزات جديدة: ' + nNew + (nNew ? ' (' + sar_(sumNew) + ')' : ''),
    '• بانتظار تأكيدك: ' + pend + (pendR ? ' (منها ' + pendR + ' أرفقت الإيصال)' : ''),
    '• بانتظار التحويل: ' + wait,
    '• أُلغيت اليوم لعدم السداد: ' + canc,
    '• تقييمات جديدة: ' + nRate,
    '• زيارات الموقع: ' + (Number(vis.v) || 0) + ' (زوار: ' + (Number(vis.u) || 0) + ')',
    tm.length ? '• برامج تبدأ بكرة:\n' + tm.join('\n') : '• ما فيه برامج تبدأ بكرة',
    '', 'التفاصيل في لوحة الإدارة: ' + SITE + '/#admin'].join('\n');
  queue_('summary|' + today, to, text, '', 'الملخص اليومي', '', keys);
}

/** شغّلها مرة وحدة من المحرر: تسوي المشغّل الزمني كل 15 دقيقة */
function setupTriggers() {
  ScriptApp.getProjectTriggers().forEach(t => { if (t.getHandlerFunction() === 'autoJobs') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('autoJobs').timeBased().everyMinutes(15).create();
  autoJobs();
}
