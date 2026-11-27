/* ═══════════════════════════════════════════════════════════════
   Proje verileri — siteyi düzenlemek için çoğunlukla sadece
   bu dosyayı değiştirmen yeterli.

   • repo:     GitHub'daki repo adı (birebir aynı yazılmalı).
               null ise kart "Repo yakında" olarak gösterilir.
   • featured: true olanlar "Öne Çıkan" sıralamasında en üstte durur.
   • category: security | vision | web | other

   Buradaki listede OLMAYAN public repolar GitHub'dan otomatik
   çekilip "Diğer" kategorisine eklenir (EXCLUDE hariç).
   ═══════════════════════════════════════════════════════════════ */

window.SITE_CONFIG = {
  githubUser: 'auxydev',
  // Otomatik listeye eklenmesini istemediğin repolar:
  exclude: [],
  // Bu sitenin kendi reposu (footer'daki "son güncelleme" için):
  siteRepo: 'KaganYildirimJuniorDev-Kaganyildirim.com-Site',
  // İletişim formu: canlı sitede kullandığın servisin adresini buraya yaz.
  // FormSubmit için ilk gönderimde e-postana gelen onay linkine tıklaman gerekir.
  formEndpoint: 'https://formsubmit.co/ajax/kaganyildirimdev@gmail.com',
  email: 'kaganyildirimdev@gmail.com',
};

window.CATEGORIES = {
  security: 'Siber Güvenlik',
  vision:   'Görüntü İşleme & YZ',
  web:      'Web & Uygulama',
  other:    'Diğer',
};

window.PROJECTS = [
  /* ── Öne çıkanlar ─────────────────────────────────────────── */
  {
    repo: 'OCR-Ceviri', featured: true, category: 'web',
    title: 'OCR ve Çoklu Dil Çeviri Eklentisi', type: 'Chrome Eklentisi',
    desc: 'Manifest V3 ile geliştirilmiş; web sayfaları, görseller, manga baloncukları ve canlı yayınlardaki metinleri OCR ile algılayıp hedef dile çeviren Chromium eklentisi.',
    tags: ['JavaScript', 'Manifest V3', 'OCR', 'Chrome API'],
  },
  {
    repo: 'Python-Serit-Takibi', featured: true, category: 'vision',
    title: 'Python-Serit-Takibi', type: 'Görüntü İşleme & YZ',
    desc: 'YOLO ile nesne tespiti ve OpenCV ile şerit analizi yapan; güvenli duruş mesafesini ve rotayı hesaplayan otonom sürüş simülasyon altyapısı.',
    tags: ['Python', 'YOLO', 'OpenCV', 'Otonom'],
  },
  {
    repo: 'Python-Sifre-Kirici', featured: true, category: 'security',
    title: 'Python-Sifre-Kirici', type: 'Güvenlik Aracı',
    desc: 'Kriptografik süreçleri anlamak için geliştirilmiş; temel brute-force mekanizmalarını ve kombinasyon denemelerini simüle eden eğitim amaçlı araç.',
    tags: ['Python', 'Brute-Force', 'Kripto'],
  },
  {
    repo: 'ProjeKontrolSistemi', featured: true, category: 'web',
    title: 'ProjeKontrolSistemi', type: 'Web Paneli',
    desc: 'Ekiplerin iş dağılımı, görev takibi ve yönetim süreçlerini tek çatı altında toplayan web yönetim paneli.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Dashboard'],
  },
  {
    repo: 'flutter_odev', featured: true, category: 'web',
    title: 'Fiş Takip', type: 'Mobil Uygulama',
    desc: 'Fişini kamerayla okut, harcamalarını günlük / haftalık / aylık takip et. Flutter ve Google ML Kit metin tanıma ile geliştirildi.',
    tags: ['Flutter', 'Dart', 'ML Kit', 'OCR'],
  },
  {
    repo: 'Arduino-Python-Goruntu-sleme-FaceID', featured: true, category: 'vision',
    title: 'Arduino-Python FaceID', type: 'Görüntü İşleme & Donanım',
    desc: "Python'da işlenen yüz tanıma verileriyle Arduino üzerindeki kilit mekanizmasını tetikleyen donanım-yazılım entegrasyonu.",
    tags: ['Python', 'Arduino', 'OpenCV', 'FaceID'],
  },

  /* ── Siber güvenlik ───────────────────────────────────────── */
  {
    repo: null, category: 'security',
    title: 'PyNetScanner', type: 'Güvenlik Aracı',
    desc: 'Çok iş parçacıklı ağ tarayıcısı. Port tarama, servis tespiti ve OS parmak izi alma yetenekleriyle CLI aracı.',
    tags: ['Python', 'Socket', 'Threading', 'CLI'],
  },
  {
    repo: null, category: 'security',
    title: 'AutoRecon-TR', type: 'Güvenlik Aracı',
    desc: 'Sızma testi öncesi otomatik keşif aracı. Subdomain enumeration, DNS analizi ve açık port raporlamasını birleştirir.',
    tags: ['Python', 'DNS', 'Recon', 'OSINT'],
  },
  {
    repo: null, category: 'security',
    title: 'WebFuzz Modülü', type: 'Web Güvenliği',
    desc: 'HTTP endpoint fuzzing için özelleştirilebilir Python modülü. Wordlist desteği, yanıt kodu filtreleme ve raporlama.',
    tags: ['Python', 'HTTP', 'Fuzzing'],
  },
  {
    repo: null, category: 'security',
    title: 'SQLi Güvenli Form Kütüphanesi', type: 'Web Güvenliği',
    desc: 'C# ile yazılmış güvenli form bileşeni. Parametreli sorgular, whitelist doğrulama ve XSS sanitizasyonu.',
    tags: ['C#', '.NET', 'OWASP', 'SQL'],
  },
  {
    repo: null, category: 'security',
    title: 'HTB — Active Çözüm Analizi', type: 'CTF Çözümü',
    desc: 'Kerberoasting, Group Policy Preferences şifre ele geçirme ve yetki yükseltme zincirinin adım adım analizi.',
    tags: ['Windows AD', 'Kerberoasting', 'GPP', 'HTB'],
  },
  {
    repo: null, category: 'security',
    title: 'THM — Buffer Overflow Analizi', type: 'CTF Çözümü',
    desc: 'Stack tabanlı buffer overflow istismar süreci: fuzzing, offset tespiti, bad char analizi ve shellcode.',
    tags: ['Buffer Overflow', 'x86 ASM', 'THM'],
  },

  /* ── Görüntü işleme & YZ ──────────────────────────────────── */
  {
    repo: 'Python_PlakaTanima', category: 'vision',
    title: 'Python_PlakaTanima', type: 'Görüntü İşleme & YZ',
    desc: 'Araç plakalarını tespit eden; karakter segmentasyonu ve OCR süreçlerini barındıran trafik/güvenlik sistemi.',
    tags: ['Python', 'OpenCV', 'OCR'],
  },
  {
    repo: 'VideodanHareletlereGoreGorevYaptirma', category: 'vision',
    title: 'Hareketlere Göre Görev Yaptırma', type: 'Görüntü İşleme & YZ',
    desc: 'MediaPipe ile gerçek zamanlı iskelet takibi yapan; tanımlanan hareketlere göre sistem görevleri tetikleyen HCI projesi.',
    tags: ['Python', 'MediaPipe', 'OpenCV', 'HCI'],
  },
  {
    repo: 'GoruntuIsleme-YolvoV8', category: 'vision',
    title: 'GoruntuIsleme-YOLOv8', type: 'Görüntü İşleme & YZ',
    desc: 'YOLOv8 ile canlı video akışlarında çoklu nesne tespiti ve sınıflandırma yapan derin öğrenme projesi.',
    tags: ['Python', 'YOLOv8', 'Ultralytics'],
  },
  {
    repo: 'ResimdenYaziOkuma', category: 'vision',
    title: 'ResimdenYaziOkuma', type: 'Görüntü İşleme & YZ',
    desc: 'EasyOCR ve OpenCV ile görsellerdeki metinleri tespit eden; gürültü azaltma ile doğruluğu artıran dijitalleştirme aracı.',
    tags: ['Python', 'EasyOCR', 'OpenCV'],
  },
  {
    repo: 'Python-ClickToCordinats', category: 'vision',
    title: 'Python-ClickToCoordinates', type: 'Görüntü İşleme & YZ',
    desc: 'Görsel üzerinde tıklanan noktaların piksel koordinatlarını ve ROI sınırlarını veren veri etiketleme yardımcısı.',
    tags: ['Python', 'OpenCV', 'ROI'],
  },
  {
    repo: 'HsvRenkBululcu', category: 'vision',
    title: 'HsvRenkBulucu', type: 'Görüntü İşleme & YZ',
    desc: 'Ortam ışığına göre en doğru HSV eşik değerlerini bulan; renk tabanlı maskeleme ve takip için kalibrasyon aracı.',
    tags: ['Python', 'OpenCV', 'HSV'],
  },
  {
    repo: 'BGR_RenkOlusturucu', category: 'vision',
    title: 'BGR_RenkOlusturucu', type: 'Görüntü İşleme & YZ',
    desc: 'RGB/BGR renk uzaylarını ve piksel manipülasyonunu kavramak için geliştirilen ilk görüntü işleme projesi.',
    tags: ['Python', 'OpenCV', 'NumPy'],
  },

  /* ── Web & uygulama ───────────────────────────────────────── */
  {
    repo: 'AsenaIHA', category: 'web',
    title: 'AsenaIHA', type: 'Web Arayüzü',
    desc: 'Sabit kanatlı İHA projesinin sistem arayüzlerini web üzerinde sunan modern UI/UX çalışması.',
    tags: ['HTML5', 'CSS3', 'UI/UX'],
  },
  {
    repo: 'Python-Sesli-Asistan', category: 'web',
    title: 'Python-Sesli-Asistan', type: 'Yazılım & Otomasyon',
    desc: 'Sesli komutları analiz ederek sistem görevleri yapan; yapay zekâ entegrasyonuna açık modüler asistan altyapısı.',
    tags: ['Python', 'Speech', 'NLP'],
  },
  {
    repo: 'KaganYildirimJuniorDev-Kaganyildirim.com-Site', category: 'web',
    title: 'Bu Portfolyo Sitesi', type: 'Web',
    desc: 'Şu an gezdiğin site. Framework kullanmadan HTML, CSS ve JavaScript ile yazıldı; projeler GitHub API üzerinden canlı çekiliyor.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'GitHub API'],
  },
  {
    repo: 'Motivasyon-Uygulamasi', category: 'web',
    title: 'Motivasyon Uygulaması', type: 'Müşteri Projesi',
    desc: 'Yüzlerce motivasyon cümlesini kullanıcının belirlediği saatlerde bildirim olarak gönderen uygulama.',
    tags: ['Bildirim', 'UI/UX'],
  },
];
