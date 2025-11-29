# Hosting Ortamına Yükleme Rehberi

Bu web sitesi hosting ortamlarında yayınlanmaya hazır haldedir. İşte adım adım yükleme talimatları:

## Hızlı Başlangıç

### 1. Vercel (Önerilen - En Kolay)

**A. GitHub üzerinden (Otomatik Deploy):**
1. Projeyi GitHub'a yükleyin
2. [vercel.com](https://vercel.com) adresine gidin
3. "Add New Project" tıklayın
4. GitHub repository'nizi seçin
5. "Deploy" butonuna tıklayın
6. ✅ Siteniz 2 dakika içinde yayında!

**B. Drag & Drop ile:**
1. Terminalden build alın: `npm install && npm run build`
2. [vercel.com](https://vercel.com) > "Add New Project"
3. "Import from Git" yerine "Deploy manually"
4. `dist` klasörünü sürükle bırak
5. ✅ Siteniz yayında!

### 2. Netlify

**A. GitHub üzerinden:**
1. [netlify.com](https://netlify.com) > "Add new site"
2. "Import from Git" > GitHub seçin
3. Repository'yi seçin
4. Build ayarları:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. "Deploy site" tıklayın
6. ✅ Siteniz yayında!

**B. Manuel Deploy:**
1. Build alın: `npm install && npm run build`
2. [netlify.com](https://netlify.com) > "Add new site" > "Deploy manually"
3. `dist` klasörünü sürükle bırak
4. ✅ Siteniz yayında!

### 3. GitHub Pages

```bash
# Build al
npm install
npm run build

# GitHub Pages için gh-pages kurulumu
npm install -g gh-pages

# Deploy et
gh-pages -d dist
```

### 4. Geleneksel Hosting (cPanel, Plesk, vb.)

1. **Build oluştur:**
```bash
npm install
npm run build
```

2. **Dosyaları yükle:**
   - `dist` klasöründeki TÜM dosyaları FTP ile `public_html` klasörüne yükleyin
   - `.htaccess` dosyası ekleyin (aşağıya bakın)

3. **`.htaccess` dosyası oluştur:**
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>

# Cache static assets
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/jpg "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType image/svg+xml "access plus 1 year"
  ExpiresByType text/css "access plus 1 year"
  ExpiresByType application/javascript "access plus 1 year"
</IfModule>
```

### 5. Cloudflare Pages

1. [pages.cloudflare.com](https://pages.cloudflare.com)
2. "Create a project" > GitHub bağla
3. Build ayarları:
   - Build command: `npm run build`
   - Build output directory: `dist`
4. "Save and Deploy"
5. ✅ Siteniz yayında!

## Önemli Notlar

### SEO İçin
- `index.html` içindeki meta bilgilerini kendi bilgilerinizle güncelleyin
- Google Analytics eklemek isterseniz `index.html` içine kodu ekleyin

### Özelleştirme Sonrası
Herhangi bir değişiklik yaptıktan sonra:
```bash
npm run build  # Yeni build oluştur
# Ardından dist klasörünü tekrar yükle
```

### Domain Bağlama
- Vercel: Settings > Domains > Add
- Netlify: Site settings > Domain management > Add custom domain
- Geleneksel hosting: DNS ayarlarından A kaydı veya CNAME ekle

### SSL (HTTPS)
- Vercel ve Netlify otomatik SSL sağlar
- Geleneksel hostingde Let's Encrypt veya cPanel AutoSSL kullanın

## Hata Giderme

### "Page not found" hatası
- Hosting sağlayıcınızda rewrites/redirects ayarlarını kontrol edin
- Tüm route'lar `index.html`'e yönlendirilmeli

### Görseller görünmüyor
- `dist` klasöründeki TÜM dosyaların yüklendiğinden emin olun
- Resim URL'lerini kontrol edin

### CSS yüklenmiyor
- Build'in doğru oluştuğunu kontrol edin: `npm run build`
- Browser cache'i temizleyin (Ctrl+Shift+Delete)

## Destek

Sorun yaşarsanız:
1. README.md dosyasını okuyun
2. Build loglarını kontrol edin
3. Hosting sağlayıcınızın dokümantasyonuna bakın

---

**Başarılar! Siteniz yayında! 🚀**
