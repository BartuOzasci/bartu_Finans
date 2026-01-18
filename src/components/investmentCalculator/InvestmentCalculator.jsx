import React, { useState, useEffect, useRef } from "react";
import "./InvestmentCalculator.css";
import CustomButton from "../common/CustomButton";
import { FONTS } from "../../constants/fonts";

// Sayı Artırma Efekti (Alt Bileşen)
const CountUp = ({ end, duration = 2000 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    // Eğer sayı çok büyükse artış miktarını büyüt, değilse 1-1 artır
    const incrementTime = (duration / end) * 1000;

    // Performanslı animasyon için requestAnimationFrame mantığına benzer basit yaklaşım
    let startTime = null;
    let animationFrameId;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);

      // Easing function (Out Expo) - Yavaşça durma efekti
      const easeOut = 1 - Math.pow(1 - percentage, 3);

      const currentVal = Math.floor(easeOut * end);
      setCount(currentVal);

      if (progress < duration) {
        animationFrameId = window.requestAnimationFrame(animate);
      }
    };

    animationFrameId = window.requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrameId);
  }, [end, duration]);

  return <span>{count.toLocaleString("tr-TR")}</span>;
};

const InvestmentCalculator = () => {
  // --- STATE YÖNETİMİ ---
  const [formData, setFormData] = useState({
    initialSavings: "",
    frequency: "monthly", // weekly, monthly, yearly
    contribution: "",
    duration: "",
    returnRate: 20, // Default %20
  });

  const [result, setResult] = useState(null);
  const [showResult, setShowResult] = useState(false);

  // --- HANDLERS ---
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    // Input değişince sonucu gizle (Tekrar hesapla denmesi için)
    if (e.target.name !== "returnRate") setShowResult(false);
  };

  // Dinamik Etiketler
  const getLabels = () => {
    switch (formData.frequency) {
      case "weekly":
        return { contribution: "Haftalık Yatırım", duration: "Kaç Hafta?" };
      case "monthly":
        return { contribution: "Aylık Yatırım", duration: "Kaç Ay?" };
      case "yearly":
        return { contribution: "Yıllık Yatırım", duration: "Kaç Yıl?" };
      default:
        return { contribution: "Yatırım", duration: "Süre" };
    }
  };

  // --- HESAPLAMA MOTORU ---
  const calculateInvestment = () => {
    const P = parseFloat(formData.initialSavings) || 0; // Ana Para
    const C = parseFloat(formData.contribution) || 0; // Düzenli Katkı
    const t = parseFloat(formData.duration) || 0; // Süre (Periyot sayısı)
    const r = parseFloat(formData.returnRate) / 100; // Yıllık Faiz Oranı

    if (t === 0) return;

    // Basit olması adına: Seçilen periyoda göre faizi bölüyoruz
    // (Gerçek finansal formüllerde yıllık bileşik faiz daha karmaşıktır ama bu simülasyon için yeterli)
    let periodsPerYear = 1;
    if (formData.frequency === "weekly") periodsPerYear = 52;
    if (formData.frequency === "monthly") periodsPerYear = 12;

    // Periyot başına faiz oranı
    const ratePerPeriod = r / periodsPerYear;

    // Bileşik Faiz Formülü (Future Value of a Series)
    // FV = P * (1 + r)^n + [ C * ((1 + r)^n - 1) / r ]

    let futureValueInitial = P * Math.pow(1 + ratePerPeriod, t);
    let futureValueSeries = 0;

    if (ratePerPeriod > 0) {
      futureValueSeries =
        C * ((Math.pow(1 + ratePerPeriod, t) - 1) / ratePerPeriod);
    } else {
      futureValueSeries = C * t;
    }

    const totalAccumulated = futureValueInitial + futureValueSeries;
    const totalInvested = P + C * t;
    const totalProfit = totalAccumulated - totalInvested;

    setResult({
      total: Math.round(totalAccumulated),
      invested: Math.round(totalInvested),
      profit: Math.round(totalProfit),
      durationLabel: `${t} ${formData.frequency === "weekly" ? "Hafta" : formData.frequency === "monthly" ? "Ay" : "Yıl"}`,
    });

    setShowResult(true);
  };

  const labels = getLabels();

  return (
    <div className="inv-calculator-wrapper">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8 col-xl-7">
            <div className="inv-card">
              {/* Başlık ve İkon */}
              <div className="text-center mb-4">
                <div className="icon-wrapper mb-3">
                  {/* SVG İkon (Money Growth) */}
                  <svg
                    width="48"
                    height="48"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#0d6efd"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="12" y1="1" x2="12" y2="23"></line>
                    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                  </svg>
                </div>
                <h3 className="fw-bold text-white">Yatırım Hesaplama Aracı</h3>
                <p className="text-muted small">
                  Küçük birikimlerin gücünü keşfedin
                </p>
              </div>

              {/* Form Alanı */}
              <div className="row g-3">
                {/* 1. Başlangıç Birikimi */}
                <div className="col-md-6">
                  <label>Başlangıç Birikimi (TL)</label>
                  <input
                    type="number"
                    name="initialSavings"
                    className="form-control custom-input"
                    placeholder="0"
                    onChange={handleChange}
                  />
                </div>

                {/* 2. Periyot Seçimi */}
                <div className="col-md-6">
                  <label>Yatırım Sıklığı</label>
                  <select
                    name="frequency"
                    className="form-control custom-input form-select-dark"
                    value={formData.frequency}
                    onChange={handleChange}
                  >
                    <option value="weekly">Haftalık</option>
                    <option value="monthly">Aylık</option>
                    <option value="yearly">Yıllık</option>
                  </select>
                </div>

                {/* 3. Dinamik Yatırım Miktarı */}
                <div className="col-md-6">
                  <label>{labels.contribution} (TL)</label>
                  <input
                    type="number"
                    name="contribution"
                    className="form-control custom-input"
                    placeholder="Örn: 1000"
                    onChange={handleChange}
                  />
                </div>

                {/* 4. Dinamik Süre */}
                <div className="col-md-6">
                  <label>{labels.duration}</label>
                  <input
                    type="number"
                    name="duration"
                    className="form-control custom-input"
                    placeholder="Örn: 12"
                    onChange={handleChange}
                  />
                </div>

                {/* 5. Progress Bar (Range) - Kar Oranı */}
                <div className="col-12 mt-4">
                  <div className="d-flex justify-content-between mb-2">
                    <label>Yıllık Tahmini Kar Oranı</label>
                    <span className="fw-bold text-primary">
                      %{formData.returnRate}
                    </span>
                  </div>
                  <input
                    type="range"
                    name="returnRate"
                    min="0"
                    max="200"
                    className="form-range custom-range"
                    value={formData.returnRate}
                    onChange={handleChange}
                  />
                  <div className="d-flex justify-content-between text-muted x-small">
                    <span>%0</span>
                    <span>%100</span>
                    <span>%200</span>
                  </div>
                </div>

                {/* 6. Buton */}
                <div className="col-12 mt-4">
                  <CustomButton
                    text="HESAPLA VE GÖR"
                    onClick={calculateInvestment}
                  />
                </div>
              </div>

              {/* SONUÇ ALANI (Animasyonlu) */}
              {showResult && result && (
                <div className="result-display mt-5 text-center fade-in-up">
                  <h5 className="text-white-50 mb-3">
                    {result.durationLabel} Sonunda Toplam Birikiminiz
                  </h5>

                  {/* Ana Büyük Rakam (Sayaç Efektli) */}
                  <div
                    className="display-4 fw-bold text-success mb-4"
                    style={{ fontFamily: FONTS.mono }}
                  >
                    ₺<CountUp end={result.total} />
                  </div>

                  <div className="row justify-content-center g-2 g-md-3">
                    {/* Alt Detay: Yatırdığı Para */}
                    <div className="col-6 col-md-5">
                      <div className="p-2 p-md-3 detail-box">
                        <small className="d-block text-muted mb-1 detail-label">
                          Toplam Yatırdığınız
                        </small>
                        <span className="fw-bold text-white detail-value">
                          ₺{result.invested.toLocaleString("tr-TR")}
                        </span>
                      </div>
                    </div>

                    {/* Alt Detay: Kar */}
                    <div className="col-6 col-md-5">
                      <div className="p-2 p-md-3 detail-box">
                        <small className="d-block text-muted mb-1 detail-label">
                          Toplam Yatırım Getirisi
                        </small>
                        <span className="fw-bold text-success detail-value">
                          +₺{result.profit.toLocaleString("tr-TR")}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvestmentCalculator;
