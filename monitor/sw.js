// PharmaLogger Monitor — service worker สำหรับแจ้งเตือนบนมือถือ (Web Push) • 1.1.0
// ลงทะเบียนแยกต่อเครื่อง (scope ./s/<hash>/) จากหน้าโหลด index.html?api=<ลิงก์ /exec>
// push ไม่มีเนื้อหา → อ่านข้อความล่าสุดจากเว็บแอป ?mon=last แล้วแสดงการแจ้งเตือน
// PharmaLogger V6.0 พัฒนาโดย นายเฉลิมพล ศรีนวลแสง นวก.สธ.ชพ.
'use strict';
var RX = /^https:\/\/script\.google\.com\/(?:a\/macros\/[A-Za-z0-9.\-]+|macros)\/s\/[A-Za-z0-9_\-]{20,120}\/exec$/;
var API = new URL(self.location.href).searchParams.get('api') || '';
if (!RX.test(API)) API = '';
var CACHE = 'mon-sw-state';
var BASE = new URL('./', self.location.href).href;

self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });

function getLast() {
  return caches.open(CACHE).then(function (c) { return c.match('last-' + self.registration.scope); })
    .then(function (r) { return r ? r.text() : ''; }).then(function (t) { return t ? parseInt(t, 10) || 0 : -1; }, function () { return -1; });
}
function setLast(id) {
  return caches.open(CACHE).then(function (c) { return c.put('last-' + self.registration.scope, new Response(String(id))); }).catch(function () {});
}
function appUrl() { return BASE + '?api=' + encodeURIComponent(API); }
function show(m) {
  return self.registration.showNotification(m.title || 'PharmaLogger Monitor', {
    body: m.body || '', tag: m.tag || 'mon', renotify: true, requireInteraction: !!m.urgent,
    icon: BASE + 'icon-192.png', badge: BASE + 'badge-96.png', timestamp: m.t || Date.now(),
    vibrate: m.urgent ? [300, 120, 300, 120, 500] : [200], data: { url: appUrl(), id: m.id || 0 }
  });
}
function handlePush() {
  if (!API) return show({ title: 'PharmaLogger Monitor', body: 'มีการแจ้งเตือนใหม่ — แตะเพื่อเปิดดู' });
  return fetch(API + '?mon=last&_=' + Date.now(), { credentials: 'omit', cache: 'no-store', redirect: 'follow' })
    .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
    .then(function (j) {
      var list = (j && j.list) || [];
      if (!list.length) return show({ title: 'PharmaLogger Monitor', body: 'มีการแจ้งเตือนใหม่ — แตะเพื่อเปิดดู' });
      return getLast().then(function (last) {
        var fresh = last < 0 ? list.slice(-1) : list.filter(function (m) { return m.id > last; });
        if (!fresh.length) fresh = list.slice(-1);               // push ซ้ำ → แสดงข้อความล่าสุด (ต้องแสดงเสมอ)
        fresh = fresh.slice(-3);
        var maxId = list.reduce(function (a, m) { return Math.max(a, m.id || 0); }, 0);
        return Promise.all(fresh.map(show)).then(function () { return setLast(maxId); });
      });
    })
    .catch(function () { return show({ title: 'PharmaLogger Monitor', body: 'มีการแจ้งเตือนใหม่ — แตะเพื่อเปิดดูรายละเอียด' }); });
}
self.addEventListener('push', function (e) { e.waitUntil(handlePush()); });
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var url = (e.notification.data && e.notification.data.url) || appUrl();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) {
      if (list[i].url.split('#')[0] === url && 'focus' in list[i]) return list[i].focus();
    }
    return self.clients.openWindow ? self.clients.openWindow(url) : null;
  }));
});
