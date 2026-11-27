# DESIGN.md — Auxy Portfolyo

Bu dosya sitenin görsel dilini anlatır: hangi token'ın ne için kullanıldığı ve **neden**.
Yeni bir bölüm ya da sayfa eklerken (veya bir yapay zekâ tasarım aracına verirken) referans olarak kullan.
Biçim, [awesome-claude-design](https://github.com/VoltAgent/awesome-claude-design) koleksiyonundaki `DESIGN.md` yapısını izler.

## 1. Görsel Tema & Atmosfer

**Terminal-native, sakin ve teknik.** Bir güvenlik araştırmacısının çalışma masası gibi: koyu zemin,
ince 1px çizgiler, monospace etiketler ve tek bir mavi vurgu. Gösteriş yok; yoğunluk orta, boşluk cömert.
Etkileşim (terminal, komut paleti) dekor değil, sitenin kendisini gezmenin bir yolu.

## 2. Renk Paleti & Roller

| Token | Koyu | Açık | Rol |
|---|---|---|---|
| `--bg-base` | `#0d0e12` | `#f6f7f9` | Sayfa zemini |
| `--bg-surface` | `#121318` | `#eef0f4` | Alternatif bölüm zemini (Hakkımda, Başarılar) |
| `--bg-card` | `#1a1c24` | `#ffffff` | Kart yüzeyi |
| `--bg-elevated` | `#181a22` | `#ffffff` | Input, palet, toast |
| `--border` | `#272932` | `#d9dce4` | Varsayılan 1px çizgi |
| `--text-primary` | `#e8eaf0` | `#14161c` | Başlık ve gövde vurgusu |
| `--text-secondary` | `#9a9eb5` | `#4a4f60` | Gövde metni |
| `--text-muted` | `#6f7489` | `#6a6f80` | Etiket, meta bilgi (≥ 4.5:1 kontrast hedefi) |
| `--accent` | `#1f8ee0` | `#0a6fc2` | Tek vurgu rengi: link, aktif durum, prompt |
| `--status-green` | `#3fb950` | `#1f883d` | Tamamlandı / aktif / başarı |
| `--status-yellow` | `#d29922` | `#9a6700` | Devam ediyor / hedef / yakında |
| `--danger` | `#e05263` | `#cf222e` | Hata |

**Kural:** Ekranda aynı anda tek vurgu rengi. Yeşil/sarı yalnızca *durum* bildirir, dekor değildir.
Terminal her iki temada da koyu kalır; çünkü terminal koyudur.

## 3. Tipografi

- **Space Grotesk** (600–700): başlıklar. Sıkı harf aralığı (`-0.03em` / `-0.04em`).
- **DM Sans** (400–500): gövde metni. Satır yüksekliği 1.7–1.8.
- **Fira Code** (400–500): etiketler, rozetler, terminal, sayılar. Genellikle BÜYÜK HARF + `0.06–0.12em` aralık.
- Ölçek: 11 / 12 / 14 / 16 / 18 / 22 / 28 / 36 / 48 / 60 px (`--fs-xs` … `--fs-5xl`).
- Space Grotesk 700'den kalın kullanılmaz (font o ağırlığı yüklemiyor).

## 4. Bileşenler

- **Butonlar:** `btn-outline` (birincil, vurgu çerçeveli) ve `btn-ghost` (ikincil). Dolgu rengi yok, hover'da hafif vurgu zemini.
- **Kartlar:** 1px `--border`, `--radius` (4px), hover'da çerçeve `--border-accent` olur. Gölge yok.
  Öne çıkan kartın üst kenarında 32px vurgu çizgisi; "yakında" kartları kesikli çerçeve.
- **Etiketler:** monospace, 10–11px, ince çerçeve, dolgu yok.
- **Bölüm başlığı:** `// 0N` monospace etiket + başlık + 48px vurgu çizgisi.
- **Terminal:** trafik ışığı noktaları, `kagan@root:~$` prompt'u vurgu renginde, çıktılar `--text-secondary`.
- **Komut paleti:** ortada modal, büyük monospace input, gruplanmış sonuçlar, aktif satırda sol 2px vurgu.

## 5. Yerleşim

- Maksimum genişlik 1200px; yan boşluk 32px (mobilde 20px).
- Bölüm dikey boşluğu 96px (mobilde 64px). Boşluk ölçeği 4px tabanlı (`--sp-1` … `--sp-24`).
- Izgara: projeler 3 → 2 → 1 sütun; yetkinlikler 3 → 2 → 1.

## 6. Derinlik

Neredeyse düz. Derinlik çizgiyle ve zemin tonuyla verilir, gölgeyle değil.
Gölge yalnızca üstte süzülen katmanlarda (`--shadow-lg`: komut paleti, toast).

## 7. Yapılacaklar / Yapılmayacaklar

✅ Yeni bilgi rengini değil, **durum rozetini** kullanarak göster.
✅ Her etkileşimli öğenin `:focus-visible` durumu görünür olsun.
✅ API'den ya da kullanıcıdan gelen metni her zaman `textContent` ile bas.
❌ Degrade dolgu, neon parıltı, büyük gölgeler.
❌ İkinci bir vurgu rengi.
❌ Gerçekte olmayan bir proje/sertifikayı "tamamlandı" gibi gösterme. Dürüstlük tasarımın parçası.

## 8. Duyarlı Davranış

- 1100px altı: hero tek sütun, terminal ortalanır.
- 960px altı: hakkımda, başarılar ve iletişim tek sütun; araç çubuğu alt alta.
- 720px altı: hamburger menü, `Ctrl K` ipucu gizlenir, grid arka planı kapanır.
- `prefers-reduced-motion`: tüm animasyonlar ve terminal demosu kapanır.

## 9. Ajan İçin Prompt Rehberi

> "Auxy portfolyosunun DESIGN.md'sine uyarak yeni bir bölüm ekle: `// 05` etiketi, Space Grotesk başlık,
> kart ızgarası 1px çerçeveli ve gölgesiz, tek vurgu rengi `--accent`. Hem koyu hem açık temada çalışsın."
