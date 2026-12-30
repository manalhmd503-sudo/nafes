/* Nafes – Firebase bridge.
   Gives app.js the same window.claude.use(...) API it uses on claude.ai,
   backed by Firebase Auth + Firestore, so the site runs on GitHub Pages. */
(function () {
  var cfg = window.NAFES_FB || {};
  if (!cfg.config || !cfg.config.apiKey || !window.firebase) return; // not configured: app.js shows its "can't load" note
  var admins = (cfg.admins || []).map(function (e) { return String(e).trim().toLowerCase(); });
  firebase.initializeApp(cfg.config);
  var auth = firebase.auth(), fs = firebase.firestore();

  var ready = new Promise(function (resolve) {
    var done = false;
    auth.onAuthStateChanged(function (u) {
      if (u) { if (!done) { done = true; resolve(u); } return; }
      auth.signInAnonymously().catch(function () { if (!done) { done = true; resolve(null); } });
    });
  });
  var isAdmin = function (u) { return !!(u && u.email && admins.indexOf(u.email.toLowerCase()) >= 0); };

  /* ربط ولي الأمر بحسابه القديم: بصمة (اسم الطالب الثلاثي + الجوال) تشير لحسابه الأول */
  var curOwner = null;
  var owner = ready.then(function (u) {
    if (!u) return null;
    if (u.email) return (curOwner = u.uid);
    return fs.doc("links/" + u.uid).get().then(function (d) { return (curOwner = (d.exists && d.data().o) || u.uid); })
      .catch(function () { return (curOwner = u.uid); });
  });
  var HX = /^[0-9a-f]{64}$/;
  cfg.linkByHash = function (h) {
    if (!HX.test(h || "")) return Promise.resolve(null);
    return owner.then(function () {
      var u = auth.currentUser; if (!u || u.email) return null;
      return fs.doc("lk/" + h).get().then(function (d) {
        var o = d.exists && d.data().uid;
        if (!o || typeof o !== "string" || o === curOwner) return null;
        return fs.doc("links/" + u.uid).set({ o: o, h: h }).then(function () { curOwner = o; return o; });
      });
    }).catch(function () { return null; });
  };
  // صاحب البصمة بدون ما نغيّر الربط (نحتاجه لجمع رصيد طالبين مسجلين بحسابين بنفس الرقم)
  cfg.ownerOf = function (h) {
    if (!HX.test(h || "")) return Promise.resolve(null);
    return owner.then(function () { return fs.doc("lk/" + h).get(); }).then(function (d) { var o = d.exists && d.data().uid; return typeof o === "string" && o ? o : null; }).catch(function () { return null; });
  };
  cfg.saveHash = function (h, o) {
    if (!HX.test(h || "") || !o) return Promise.resolve();
    return fs.doc("lk/" + h).get().then(function (d) { if (!d.exists) return fs.doc("lk/" + h).set({ uid: o }); }).catch(function () {});
  };

  /* first admin sign-in on an empty project: copy programs + settings from data/*.json */
  var seed = function () {
    return fs.collection("programs").limit(1).get().then(function (s) {
      if (!s.empty) return;
      return Promise.all([fetch("data/programs.json").then(function (r) { return r.json(); }), fetch("data/settings.json").then(function (r) { return r.json(); })])
        .then(function (d) {
          var b = fs.batch();
          d[0].forEach(function (p) { var id = p.id; var o = Object.assign({}, p); delete o.id; b.set(fs.doc("programs/" + id), o); });
          b.set(fs.doc("settings/main"), d[1]);
          return b.commit();
        });
    }).catch(function () {});
  };

  /* invoices: shrink an image and keep it as a data URL inside the finance row (no paid Storage plan needed) */
  var shrink = function (file) {
    return new Promise(function (res, rej) {
      if (!/^image\//.test(file.type)) return rej({ msg: "يُقبل ملف صورة فقط (JPG أو PNG)" });
      var img = new Image(), url = URL.createObjectURL(file);
      img.onload = function () {
        var max = 1400, w = img.naturalWidth, h = img.naturalHeight, k = Math.min(1, max / Math.max(w, h));
        var c = document.createElement("canvas"); c.width = Math.round(w * k); c.height = Math.round(h * k);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
        var q = 0.72, d = c.toDataURL("image/jpeg", q);
        while (d.length > 700000 && q > 0.35) { q -= 0.1; d = c.toDataURL("image/jpeg", q); }
        res({ id: "", url: d, sizeBytes: d.length, contentType: "image/jpeg" });
      };
      img.onerror = function () { URL.revokeObjectURL(url); rej({ msg: "تعذّرت قراءة الصورة" }); };
      img.src = url;
    });
  };

  var api = {
    db: function () { return ready.then(function () { return fs; }); },
    user: function () {
      return ready.then(function (u) {
        return {
          id: function () { return owner; },
          canEdit: function () { var a = isAdmin(auth.currentUser); return (a ? seed() : Promise.resolve()).then(function () { return a; }); }
        };
      });
    },
    assets: function () { return ready.then(function (u) { return isAdmin(u) ? { upload: shrink } : null; }); },
    downloads: function () {
      return Promise.resolve({
        save: function (r) {
          var blob = r.data instanceof Blob ? r.data : new Blob([r.data]);
          var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = r.filename;
          document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
          return Promise.resolve({ status: "saved" });
        }
      });
    }
  };
  window.claude = { use: function (name) { return api[name] ? api[name]() : Promise.resolve(null); } };

  /* admin sign-in / sign-out used by the admin page */
  window.fbAuth = {
    login: function (email, pass) { return auth.signInWithEmailAndPassword(email, pass); },
    logout: function () { return auth.signOut(); },
    email: function () { return auth.currentUser && auth.currentUser.email || ""; }
  };
})();
