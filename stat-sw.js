/* منصة الإحصاء — Service Worker
   يتدخل فقط في فتح صفحة V1.html: يجيب أحدث نسخة من الشبكة دائمًا،
   ولو مفيش إنترنت يعرض صفحة "لا يوجد اتصال". لا يخزّن بيانات ولا يلمس طلبات Supabase. */
const OFFLINE_HTML = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>منصة الإحصاء</title>
<style>body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;
background:#0F2238;color:#fff;font-family:Tahoma,Arial,sans-serif;text-align:center}
.b{padding:24px}h1{font-size:22px;margin:0 0 10px}p{opacity:.85;margin:0 0 22px;line-height:1.7}
button{background:#3CC2A6;color:#0F2238;border:0;border-radius:10px;padding:12px 28px;font-size:16px;font-weight:bold}</style>
</head><body><div class="b"><div style="font-size:48px">📶</div><h1>لا يوجد اتصال بالإنترنت</h1>
<p>المنصة تحتاج اتصالًا لعرض البيانات.<br>تأكد من الشبكة ثم أعد المحاولة.</p>
<button onclick="location.reload()">إعادة المحاولة</button></div></body></html>`;

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.mode !== 'navigate') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || !/\/(V1|portal)(\.html)?$/.test(url.pathname)) return;
  event.respondWith(
    fetch(req).catch(() => new Response(OFFLINE_HTML, { headers: { 'Content-Type': 'text/html; charset=utf-8' } }))
  );
});
