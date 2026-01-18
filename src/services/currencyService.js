// ExchangeRate-API - Ücretsiz ve TRY destekli
const BASE_URL = "https://api.exchangerate-api.com/v4/latest";
const GOLD_API =
  "https://api.metals.dev/v1/latest?api_key=GOLDAPI-YOUR-KEY&currency=TRY&unit=g";

// 1. Tüm Para Birimi Listesini Çek
export const getCurrencyList = async () => {
  try {
    const response = await fetch(`${BASE_URL}/USD`);
    const data = await response.json();
    // rates objesini isim-değer formatına çevir
    const currencies = {};
    Object.keys(data.rates).forEach((code) => {
      currencies[code] = code; // API'den tam isim gelmediği için code kullanıyoruz
    });
    return currencies;
  } catch (error) {
    console.error("Para birimleri çekilemedi:", error);
    return {};
  }
};

// 2. Çeviri Yap (Miktar, Kaynak, Hedef)
export const convertCurrency = async (amount, from, to) => {
  if (from === to) return amount;
  try {
    const response = await fetch(`${BASE_URL}/${from}`);
    const data = await response.json();
    const rate = data.rates[to];
    return amount * rate;
  } catch (error) {
    console.error("Çeviri yapılamadı:", error);
    return null;
  }
};

// 3. Ticker İçin Ana Kurları Çek (Dövizler -> TRY)
export const getMajorRates = async () => {
  try {
    // TRY bazlı kurları al (1 TRY = X USD gibi)
    const response = await fetch(`${BASE_URL}/TRY`);
    const data = await response.json();

    // Ters çevir (USD/TRY, EUR/TRY formatına) - Daha fazla döviz ekle
    const rates = {
      USD: 1 / data.rates.USD,
      EUR: 1 / data.rates.EUR,
      GBP: 1 / data.rates.GBP,
      CHF: 1 / data.rates.CHF,
      CAD: 1 / data.rates.CAD,
      AUD: 1 / data.rates.AUD,
      JPY: 1 / data.rates.JPY,
      RUB: 1 / data.rates.RUB,
      SAR: 1 / data.rates.SAR,
      AED: 1 / data.rates.AED,
    };

    return rates;
  } catch (error) {
    console.error("Kurlar alınamadı:", error);
    return {
      USD: 0,
      EUR: 0,
      GBP: 0,
      CHF: 0,
      CAD: 0,
      AUD: 0,
      JPY: 0,
      RUB: 0,
      SAR: 0,
      AED: 0,
    };
  }
};
