// GörevApp service worker: uygulamanın internet yokken de açılmasını sağlar.
// Yeni sürüm yayınladığında eski önbelleğin silinmesi için bu sayıyı artır.
const CACHE = "gorevapp-v2";

// Her zaman önbelleğe alınacak sabit dosyalar (sw.js ile aynı klasöre göre)
const SABIT_DOSYALAR = ["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png", "favicon.ico"];

// 1) Kurulum: sabit dosyaları ve index.html içindeki JS dosyalarını önbelleğe al.
// JS dosya adları her derlemede değiştiği (hash) için onları index.html'den okuyoruz.
self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      await cache.addAll(SABIT_DOSYALAR);

      const html = await (await fetch("index.html", { cache: "no-store" })).text();
      const jsDosyalari = [...html.matchAll(/src="([^"]+\.js)"/g)].map((m) => m[1]);
      await cache.addAll(jsDosyalari);

      await self.skipWaiting();
    })()
  );
});

// 2) Etkinleştirme: eski sürümlerin önbelleklerini sil, açık sayfaların kontrolünü al.
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const adlar = await caches.keys();
      await Promise.all(adlar.filter((ad) => ad !== CACHE).map((ad) => caches.delete(ad)));
      await self.clients.claim();
    })()
  );
});

// Sayfa, ilk açılışta zaten indirdiği dosyaların listesini gönderir (ör. sonradan yüklenen
// _layout-....js ve index-....js). Bunları da önbelleğe alıyoruz.
self.addEventListener("message", (event) => {
  if (!event.data || event.data.tip !== "onbellege-al") return;
  const ayniSite = event.data.dosyalar.filter((url) => new URL(url).origin === self.location.origin);
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(ayniSite)).catch(() => {}));
});

// 3) İstekler:
//  - Sayfa açılışı (navigation): önce internet, yoksa önbellekteki index.html
//  - Diğer dosyalar (JS, ikon, resim): önce önbellek, yoksa internetten al ve sakla
self.addEventListener("fetch", (event) => {
  const istek = event.request;
  if (istek.method !== "GET" || new URL(istek.url).origin !== self.location.origin) return;

  if (istek.mode === "navigate") {
    event.respondWith(
      fetch(istek).catch(async () => (await caches.match("index.html")) || caches.match("./"))
    );
    return;
  }

  event.respondWith(
    caches.match(istek).then(
      (onbellekte) =>
        onbellekte ||
        fetch(istek).then((yanit) => {
          if (yanit.ok) {
            const kopya = yanit.clone();
            caches.open(CACHE).then((cache) => cache.put(istek, kopya));
          }
          return yanit;
        })
    )
  );
});
