/* صفحة تحضير المشرفات: تفتح برابط سري من لوحة الإدارة. تقرأ قائمة البرنامج بس، وما توصل لأي حجز ثاني.
   تستخدم تسجيل دخول مستقل (اسمه sv) عشان ما يتأثر حساب المشرفة في الموقع */
(function () {
  var $ = function (s) { return document.querySelector(s); };
  var esc = function (v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var norm = function (t) { return String(t || "").replace(/[\u064B-\u065F\u0670\u0640]/g, "").replace(/[أإآٱ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/ؤ/g, "و").replace(/ئ/g, "ي").replace(/[٠-٩]/g, function (c) { return c.charCodeAt(0) - 1632; }).replace(/[۰-۹]/g, function (c) { return c.charCodeAt(0) - 1776; }).toLowerCase().replace(/\s+/g, " ").trim(); };
  var toast = function (t) { var e = $("#toast"); e.textContent = t; e.classList.add("on"); clearTimeout(e._t); e._t = setTimeout(function () { e.classList.remove("on"); }, 2500); };
  var say = function (b, p) { shell = false; $("#app").innerHTML = '<div class="msg"><b>' + b + "</b><p>" + (p || "") + "</p></div>"; };
  var ROLE = { v: "زائرة", s: "بائعة" }, shell = false, D = null, tab = "all", ref = null, TOK = (location.hash || "").slice(1);

  var day = function () {   // اليوم الحالي من أيام البرنامج. بعد نص الليل بساعات نعتبره نفس اليوم
    var s = String(D.sv.ds || ""), n = Math.max(1, +D.sv.nd || 1); if (!/^\d{8}$/.test(s)) return "1";
    var a = Date.UTC(+s.slice(0, 4), +s.slice(4, 6) - 1, +s.slice(6, 8)), k = Math.floor((Date.now() + 3 * 36e5 - 4 * 36e5 - a) / 864e5) + 1;
    return String(Math.min(n, Math.max(1, k)));
  };
  var here = function (x) { var a = (D.a || {})[day()] || {}; return a[x.k] === true; };
  var match = function (g, q) {
    if (!q) return true;
    var d = q.replace(/[\s+\-]/g, "");
    if (/^\d+$/.test(d)) { d = d.replace(/^00/, "").replace(/^966/, "").replace(/^0+/, ""); return !d || g.p.indexOf(d) >= 0; }
    return g.l.some(function (x) { var n = norm(x.n); return q.split(" ").every(function (w) { return n.indexOf(w) >= 0; }); });
  };
  var list = function () {
    var L = D.sv.list || [], q = norm($("#q").value), by = {}, gs = [];
    $("#cnt").textContent = "حضر " + L.filter(here).length + " من " + L.length + ((+D.sv.nd || 1) > 1 ? " · اليوم " + day() : "");
    L.forEach(function (x) { var k = x.p || x.k; if (!by[k]) gs.push(by[k] = { p: String(x.p || ""), l: [] }); by[k].l.push(x); });
    gs = gs.filter(function (g) { return match(g, q) && g.l.some(function (x) { return tab === "all" || (tab === "no" ? !here(x) : x.r === tab); }); });
    gs.sort(function (a, b) { return a.l[0].n.localeCompare(b.l[0].n, "ar"); });
    $("#list").innerHTML = gs.length ? gs.map(function (g) {
      var left = g.l.filter(function (x) { return !here(x); });
      return '<section class="g"><div class="gh"><span>جوال ينتهي بـ <span dir="ltr">' + esc(g.p.slice(-4)) + "</span>" + (g.l.length > 1 ? " · " + g.l.length + " مسجلات مع بعض" : "") + "</span>" + (g.l.length > 1 && left.length > 1 ? '<button class="all" type="button" data-all="' + esc(left.map(function (x) { return x.k; }).join("\n")) + '">تحضير الكل</button>' : "") + "</div>" +
        g.l.map(function (x) {
          var o = here(x), st = x.s === "h" ? "بانتظار موافقة الإدارة" : x.s === "w" ? "ما دفعت للحين" : "";
          return '<div class="p"><div><b>' + esc(x.n) + "</b><small>" + (x.x === "a" ? "بائعة مساعدة" : ROLE[x.r] || "") + "</small>" + (st ? '<small class="due">' + st + "</small>" : "") + '</div><button type="button" class="t' + (o ? " on" : "") + '" data-k="' + esc(x.k) + '" aria-pressed="' + o + '">' + (o ? "حاضرة ✓" : "تحضير") + "</button></div>";
        }).join("") + "</section>";
    }).join("") : '<div class="msg"><b>' + (L.length ? "ما لقينا أحد" : "ما فيه مسجلات للحين") + "</b><p>" + (q ? "جربي الاسم أو رقم الجوال بشكل ثاني" : "") + "</p></div>";
  };
  var draw = function () {
    $("#nm").textContent = D.sv.n || "تحضير المشرفات"; $("#sub").textContent = "تحضير المشرفات · نافس للترفيه";
    if (!D.sv.open) return say("🔒 تم إغلاق الرابط من قبل الإدارة", "إذا احتجتي تحضرين، تواصلي مع الإدارة.");
    if (!shell) {
      shell = true;
      $("#app").innerHTML = '<div class="bar"><input id="q" type="search" autocomplete="off" placeholder="ابحثي بالاسم أو رقم الجوال" aria-label="بحث بالاسم أو رقم الجوال"><div class="chips">' + [["all", "الكل"], ["v", "الزائرات"], ["s", "البائعات"], ["no", "ما حضرت"]].map(function (c) { return '<button type="button" data-tab="' + c[0] + '"' + (c[0] === tab ? ' class="on"' : "") + ">" + c[1] + "</button>"; }).join("") + '</div><div id="cnt"></div></div><div id="list"></div>';
      $("#q").addEventListener("input", list);
    }
    list();
  };
  var mark = function (ks, v) { var o = {}, d = {}; ks.forEach(function (k) { o[k] = v; }); d[day()] = o; ref.set({ a: d }, { merge: true }).catch(function () { toast("ما انحفظ التحضير، حاولي مرة ثانية"); }); };
  document.addEventListener("click", function (e) {
    var t = e.target.closest("button"); if (!t || !D) return;
    if (t.dataset.tab) { tab = t.dataset.tab; document.querySelectorAll("[data-tab]").forEach(function (b) { b.classList.toggle("on", b === t); }); list(); return; }
    if (t.dataset.all) { mark(t.dataset.all.split("\n"), true); return; }
    if (t.dataset.k) mark([t.dataset.k], !t.classList.contains("on"));
  });
  addEventListener("hashchange", function () { location.reload(); });

  var bad = function () { say("الرابط غير صحيح أو انلغى", "اطلبي الرابط الجديد من الإدارة."); };
  var C = window.NAFES_FB && NAFES_FB.config;
  if (!/^[a-z0-9]{24}$/.test(TOK) || !window.firebase || !C) { if (window.firebase && C) bad(); else say("تعذّر فتح الصفحة", "تأكدي من الإنترنت وحدّثي الصفحة."); return; }
  (async function () {
    try {
      var b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("sv|" + TOK)), h = Array.from(new Uint8Array(b), function (x) { return x.toString(16).padStart(2, "0"); }).join("");
      var app = firebase.initializeApp(C, "sv"), au = app.auth(), fs = app.firestore();
      var u = await new Promise(function (ok, no) { var un = au.onAuthStateChanged(function (x) { if (x) { un(); ok(x); } else au.signInAnonymously().catch(no); }); });
      var d = await fs.doc("lk/" + h).get(), o = d.exists && d.data().uid;
      if (!o || !/^sv[a-z0-9]{20}$/.test(o)) return bad();
      await fs.doc("links/" + u.uid).set({ o: o, h: h });
      ref = fs.doc("bookings/" + o);
      ref.onSnapshot(function (s) { if (!s.exists || !s.data().sv) { D = null; return bad(); } D = s.data(); draw(); }, bad);
    } catch (e) { console.warn(e); say("تعذّر فتح الصفحة", "تأكدي من الإنترنت وحدّثي الصفحة."); }
  })();
})();
