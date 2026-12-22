# Auxy — Kişisel Portfolyo

Ali Kağan Yıldırım'ın siber güvenlik & yazılım geliştirme portfolyosu. Framework yok: saf HTML, CSS ve JavaScript.

## Öne çıkanlar

- **Canlı GitHub projeleri:** Projeler GitHub API'den çekilir (yıldız, dil, son güncelleme). API'ye ulaşılamazsa `projects.js`'teki bilgiler gösterilir. Sonuçlar 1 saat tarayıcıda önbelleğe alınır.
- **Etkileşimli terminal:** Ana sayfadaki terminale tıkla ve `help` yaz. İçinde küçük bir CTF bayrağı saklı.
- **Komut paleti:** `Ctrl K` / `⌘K` (ya da `/`) ile bölümlere, projelere ve eylemlere hızlı erişim.
- **Açık / koyu tema**, okuma ilerleme çubuğu, `prefers-reduced-motion` desteği, klavye ile tam gezinme.
- **Güvenlik:** `.htaccess` ile CSP, HSTS ve diğer güvenlik başlıkları; `/.well-known/security.txt`; dışarıdan gelen hiçbir metin `innerHTML` ile basılmaz.

## Dosyalar

| Dosya | Ne işe yarar |
|---|---|
| `index.html` | Sayfa iskeleti ve sabit içerik (hakkımda, sertifikalar, zaman çizelgesi) |
| `projects.js` | **Proje listesi ve site ayarları — çoğu güncelleme için sadece burayı düzenle** |
| `script.js` | Tüm etkileşimler (GitHub, filtreler, terminal, palet, form) |
| `style.css` | Stil sistemi (token'lar en üstte) |
| `theme-init.js` | Kayıtlı temayı sayfa çizilmeden önce uygular |
| `DESIGN.md` | Görsel dil: renkler, tipografi, bileşen kuralları |
| `.htaccess` | HTTPS yönlendirme, güvenlik başlıkları, önbellek, 404 |
| `tur/` | Etkileşimli 3B tur (three.js). Metinler `tur/tur.js` başındaki `ST` listesinde; `vendor/` içindeki three.js 0.160.0 elle değiştirilmez |
| `404.html`, `robots.txt`, `sitemap.xml`, `favicon.svg` | Yardımcı dosyalar |

## Yeni proje eklemek

`projects.js` içindeki `PROJECTS` listesine bir nesne ekle:

```js
{
  repo: 'RepoAdi',            // GitHub'daki adıyla birebir; kodu henüz yoksa null
  category: 'security',       // security | vision | web | other
  featured: true,             // isteğe bağlı: en üstte göster
  title: 'Görünen Ad',
  type: 'Güvenlik Aracı',
  desc: 'Kısa açıklama.',
  tags: ['Python', 'Nmap'],
}
```

Listede olmayan public repolar otomatik olarak "Diğer" kategorisinde görünür. Görünmesini istemediklerini `SITE_CONFIG.exclude` listesine ekle.

## Yayınlama (Türkticaret / cPanel)

Tüm dosyaları `public_html` içine yükle. **`.htaccess` ve `.well-known/` klasörü gizli dosyalardır;** dosya yöneticisinde "gizli dosyaları göster" seçeneğini açmayı unutma.
