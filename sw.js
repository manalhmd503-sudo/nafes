// إشعارات تطبيق نافس (للإدارة). ما يخزّن صفحات ولا يغيّر التحميل
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("push",e=>{let d={};try{d=e.data.json()}catch(x){}
 e.waitUntil(self.registration.showNotification(String(d.t||"نافس للترفيه"),{body:String(d.b||""),icon:"/icon-192.png?v=3",badge:"/icon-192.png?v=3",lang:"ar",dir:"rtl",tag:String(d.k||"nafes"),renotify:true}))});
self.addEventListener("notificationclick",e=>{e.notification.close();const u="/#admin-bookings";
 e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(async cs=>{for(const c of cs){try{await c.focus();c.postMessage("nf-bookings");return}catch(x){}}return self.clients.openWindow(u)}))});
