import React, { useState, useEffect } from "react";
import "./CurrencySection.css";
import CustomButton from "../common/CustomButton";
import {
  getCurrencyList,
  convertCurrency,
  getMajorRates,
} from "../../services/currencyService";
import { FONTS } from "../../constants/fonts";

const CurrencySection = () => {
  // --- STATE'LER ---
  const [rates, setRates] = useState({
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
  });
  const [currencies, setCurrencies] = useState({});

  // Çevirici State'leri
  const [amount, setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("TRY");
  const [conversionResult, setConversionResult] = useState(null);
  const [loading, setLoading] = useState(false);

  // --- BAŞLANGIÇ VERİLERİNİ ÇEK ---
  useEffect(() => {
    // 1. Ticker Verileri
    const fetchRates = () => {
      getMajorRates().then((data) => setRates(data));
    };

    fetchRates();

    // 2. Dropdown Listesi
    getCurrencyList().then((data) => setCurrencies(data));

    // 3. Her 10 saniyede bir gerçek verileri güncelle
    const interval = setInterval(() => {
      fetchRates();
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  // --- ÇEVİRİ İŞLEMİ ---
  const handleConvert = async () => {
    if (!amount || !fromCurrency || !toCurrency) return;

    setLoading(true);
    const result = await convertCurrency(amount, fromCurrency, toCurrency);
    setConversionResult(result);
    setLoading(false);
  };

  // Kurlar Yüklenene Kadar Bekle
  const renderTickerItem = (label, value, icon) => (
    <div className="ticker-item">
      <span className="ticker-icon">{icon}</span>
      <span className="ticker-label">{label}</span>
      <span className="ticker-value" style={{ fontFamily: FONTS.mono }}>
        {value?.toFixed(4)} ₺
      </span>
    </div>
  );

  return (
    <div id="currency" className="currency-section-wrapper">
      {/* 1. TICKER (KAYAN BANT) */}
      <div className="ticker-container">
        <div className="ticker-track">
          {/* Bantın akıcı dönmesi için içeriği üç kez kopyala */}
          <div className="ticker-content">
            {renderTickerItem("USD/TRY", rates.USD, "$")}
            {renderTickerItem("EUR/TRY", rates.EUR, "€")}
            {renderTickerItem("GBP/TRY", rates.GBP, "£")}
            {renderTickerItem("CHF/TRY", rates.CHF, "CHF")}
            {renderTickerItem("CAD/TRY", rates.CAD, "C$")}
            {renderTickerItem("AUD/TRY", rates.AUD, "A$")}
            {renderTickerItem("JPY/TRY", rates.JPY, "¥")}
            {renderTickerItem("RUB/TRY", rates.RUB, "₽")}
            {renderTickerItem("SAR/TRY", rates.SAR, "SAR")}
            {renderTickerItem("AED/TRY", rates.AED, "AED")}
            {/* Tekrar (Gap olmaması için) */}
            {renderTickerItem("USD/TRY", rates.USD, "$")}
            {renderTickerItem("EUR/TRY", rates.EUR, "€")}
            {renderTickerItem("GBP/TRY", rates.GBP, "£")}
            {renderTickerItem("CHF/TRY", rates.CHF, "CHF")}
            {renderTickerItem("CAD/TRY", rates.CAD, "C$")}
            {renderTickerItem("AUD/TRY", rates.AUD, "A$")}
            {renderTickerItem("JPY/TRY", rates.JPY, "¥")}
            {renderTickerItem("RUB/TRY", rates.RUB, "₽")}
            {renderTickerItem("SAR/TRY", rates.SAR, "SAR")}
            {renderTickerItem("AED/TRY", rates.AED, "AED")}
            {/* Bir kez daha (Sürekli akış için) */}
            {renderTickerItem("USD/TRY", rates.USD, "$")}
            {renderTickerItem("EUR/TRY", rates.EUR, "€")}
            {renderTickerItem("GBP/TRY", rates.GBP, "£")}
            {renderTickerItem("CHF/TRY", rates.CHF, "CHF")}
            {renderTickerItem("CAD/TRY", rates.CAD, "C$")}
            {renderTickerItem("AUD/TRY", rates.AUD, "A$")}
            {renderTickerItem("JPY/TRY", rates.JPY, "¥")}
            {renderTickerItem("RUB/TRY", rates.RUB, "₽")}
            {renderTickerItem("SAR/TRY", rates.SAR, "SAR")}
            {renderTickerItem("AED/TRY", rates.AED, "AED")}
          </div>
        </div>
      </div>

      {/* 2. DÖVİZ ÇEVİRİCİ KART */}
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className="converter-card">
              <div className="text-center mb-4">
                <h3 className="text-white fw-bold">Canlı Kur Çevirici</h3>
                <p className="text-muted small">
                  Dünya kurları parmaklarınızın ucunda
                </p>
              </div>

              {/* Form Alanı */}
              <div className="converter-form">
                {/* Miktar */}
                <div className="mb-3">
                  <label className="form-label text-muted">Miktar</label>
                  <input
                    type="number"
                    className="form-control custom-input"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                  />
                </div>

                {/* Para Birimleri Seçimi */}
                <div className="row g-2 mb-4">
                  <div className="col-5">
                    <label className="form-label text-muted">Çevrilen</label>
                    <select
                      className="form-select form-select-dark"
                      value={fromCurrency}
                      onChange={(e) => setFromCurrency(e.target.value)}
                    >
                      {Object.keys(currencies).map((code) => (
                        <option key={code} value={code}>
                          {code}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Ortadaki Değişim İkonu */}
                  <div className="col-2 d-flex align-items-end justify-content-center pb-2">
                    <button
                      className="btn btn-link text-primary p-0"
                      onClick={() => {
                        const temp = fromCurrency;
                        setFromCurrency(toCurrency);
                        setToCurrency(temp);
                      }}
                    >
                      ⇄
                    </button>
                  </div>

                  <div className="col-5">
                    <label className="form-label text-muted">Hedef</label>
                    <select
                      className="form-select form-select-dark"
                      value={toCurrency}
                      onChange={(e) => setToCurrency(e.target.value)}
                    >
                      {Object.keys(currencies).map((code) => (
                        <option key={code} value={code}>
                          {code} - {currencies[code]}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Buton */}
                <CustomButton
                  text={loading ? "Hesaplanıyor..." : "DÖNÜŞTÜR"}
                  onClick={handleConvert}
                />

                {/* Sonuç Alanı */}
                {conversionResult !== null && (
                  <div className="result-area mt-4 text-center fade-in">
                    <span className="text-white d-block mb-1">
                      Dönüşüm Sonucu
                    </span>
                    <h2
                      className="text-success fw-bold mb-0"
                      style={{ fontFamily: FONTS.mono }}
                    >
                      {conversionResult.toFixed(2)} {toCurrency}
                    </h2>
                    <small className="text-white">
                      1 {fromCurrency} ={" "}
                      {(conversionResult / amount).toFixed(4)} {toCurrency}
                    </small>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrencySection;
