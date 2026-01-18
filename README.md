# FinApp

FinApp, yatırımcılar için modern ve kullanıcı dostu bir finansal analiz platformudur. Gerçek zamanlı piyasa verileri, yatırım ve halka arz hesaplama araçları, portföy grafik analizleri ve canlı döviz kurları ile finansal özgürlüğe ulaşmanıza yardımcı olur.

## FinApp Teknik Özeti

FinApp, React ve Vite tabanlı modern bir finans uygulamasıdır. Gerçek zamanlı döviz ve altın verileri, yatırım ve halka arz hesaplama araçları, portföy grafik analizleri sunar. Grafikler için Chart.js/react-chartjs-2, canlı veriler için ExchangeRate-API ve GoldAPI kullanılır. Tüm bölümler responsive ve kullanıcı dostu olarak tasarlanmıştır.

## Özellikler

- **Navbar:** Kolay erişim için sabit üst menü.
- **HomeHero:** Etkileyici açılış bölümü ve dinamik tanıtım metinleri.
- **Halka Arz (IPO) Hesaplama:** Lot, tavan ve arz analiz araçları.
- **Yatırım Hesaplama:** Yatırım getirisi ve senaryo simülasyonları.
- **Portföy Grafik Analizi:** Zaman içinde portföyünüzün gelişimini interaktif grafiklerle takip edin. Son 1 yılın geçmişini tablo olarak görüntüleyin.
- **Canlı Döviz Kurları:** Gerçek zamanlı döviz ve altın fiyatları, döviz çevirici.
- **Footer:** Hakkında, hızlı linkler, destek ve bülten aboneliği.

## Kullanılan Teknolojiler

- **React** (Vite ile hızlı geliştirme)
- **Chart.js & react-chartjs-2** (Grafik ve veri görselleştirme)
- **ExchangeRate-API** (Gerçek döviz kurları)
- **GoldAPI** (Gerçek altın fiyatı - opsiyonel)
- **Bootstrap** (Responsive grid ve temel stiller)

## Klasör Yapısı

```
public/
  assets/img/           # Logo ve görseller
src/
  components/
    navbar/             # Navbar bileşeni
    homeHero/           # Açılış bölümü
    ipoCalculator/      # Halka arz araçları
    investmentCalculator/ # Yatırım hesaplama
    portfolioChart/     # Portföy grafik ve geçmiş
    currencySection/    # Döviz ve altın kurları
    footer/             # Alt bilgi
  constants/            # Tema, font ve veri sabitleri
  services/             # API servisleri
  App.jsx               # Ana uygulama
  main.jsx              # Giriş noktası
  index.css             # Global stiller
```

## Kurulum

1. **Bağımlılıkları yükleyin:**
   ```bash
   npm install
   ```
2. **Geliştirme sunucusunu başlatın:**
   ```bash
   npm run dev
   ```
3. **Tarayıcıda açın:**
   - [http://localhost:5173](http://localhost:5173)

## API Anahtarları

- Döviz kurları için ExchangeRate-API ücretsizdir.
- Altın fiyatı için GoldAPI demo anahtarı kullanılmıştır. Gerçek anahtar almak için [goldapi.io](https://www.goldapi.io/) adresini ziyaret edin.

## Özelleştirme

- Renkler, fontlar ve tema `src/constants/theme.js` ve `fonts.js` dosyalarında ayarlanabilir.
- Yeni bileşenler eklemek için `src/components/` klasörünü kullanın.

## Katkı Sağlama

Pull request ve önerilere açıktır. Lütfen kodunuzu açıklayıcı ve temiz tutun.

## Lisans

MIT

---

FinApp ile yatırımlarınızı profesyonel araçlarla yönetin. Gerçek zamanlı veriler, detaylı analizler ve gelecek simülasyonları ile finansal özgürlüğünüze ulaşın!
