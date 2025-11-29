# Derman Tesisat Web Sitesi

Modern ve profesyonel tesisat hizmetleri web sitesi.

## Özellikler

- ✅ Modern ve responsive tasarım
- ✅ Mobil uyumlu
- ✅ Hızlı yükleme süreleri
- ✅ SEO optimizasyonu
- ✅ İletişim formu
- ✅ 7/24 erişilebilir

## Kurulum

### Gereksinimler

- Node.js 18+ 
- npm veya yarn

### Yerel Geliştirme

```bash
# Bağımlılıkları yükle
npm install

# Geliştirme sunucusunu başlat
npm run dev

# Production build oluştur
npm run build

# Production build'i önizle
npm run preview
```

## Hosting'e Yükleme

### Vercel ile Deploy

1. [Vercel](https://vercel.com) hesabınıza giriş yapın
2. "New Project" tıklayın
3. GitHub repository'nizi bağlayın veya dosyaları yükleyin
4. Deploy'a tıklayın

### Netlify ile Deploy

1. [Netlify](https://netlify.com) hesabınıza giriş yapın
2. "Add new site" > "Deploy manually" seçin
3. `dist` klasörünü sürükleyip bırakın veya:
   - GitHub repository'nizi bağlayın
   - Build komutu: `npm run build`
   - Publish directory: `dist`

### Manuel Hosting

1. Build oluştur:
```bash
npm run build
```

2. `dist` klasöründeki dosyaları hosting sağlayıcınıza yükleyin

## Özelleştirme

### İletişim Bilgilerini Güncelleme

`/components/Header.tsx`, `/components/Contact.tsx` ve `/components/Footer.tsx` dosyalarındaki telefon ve e-posta bilgilerini güncelleyin.

### Renkleri Değiştirme

`/styles/globals.css` dosyasındaki CSS değişkenlerini düzenleyin.

### İçerik Güncelleme

Her bölüm ayrı bir component olarak `/components` klasöründe bulunmaktadır:
- `Header.tsx` - Üst menü
- `Hero.tsx` - Ana başlık bölümü
- `Services.tsx` - Hizmetler
- `Features.tsx` - Özellikler
- `About.tsx` - Hakkımızda
- `Contact.tsx` - İletişim formu
- `Footer.tsx` - Alt bilgi

## Teknolojiler

- React 18
- TypeScript
- Tailwind CSS 4
- Vite
- Lucide Icons
- Sonner (Toast bildirimleri)

## Lisans

© 2024 Derman Tesisat. Tüm hakları saklıdır.
