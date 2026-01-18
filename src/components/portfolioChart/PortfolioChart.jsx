import React, { useState, useEffect } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import CustomButton from "../common/CustomButton";
import "./PortfolioChart.css";
import { FONTS } from "../../constants/fonts";

// Chart.js Modüllerini Kaydet
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
);

const PortfolioChart = () => {
  // --- STATE ---
  const [dataPoints, setDataPoints] = useState([]);
  const [inputs, setInputs] = useState({ date: "", value: "" });
  const [showHistory, setShowHistory] = useState(false);

  // 1. Sayfa Yüklendiğinde LocalStorage'dan Veri Çek
  useEffect(() => {
    const savedData = localStorage.getItem("portfolioData");
    if (savedData) {
      // Tarihe göre sıralayarak yükle
      const parsedData = JSON.parse(savedData);
      const sortedData = parsedData.sort(
        (a, b) => new Date(a.date) - new Date(b.date),
      );
      setDataPoints(sortedData);
    }
  }, []);

  // 2. Input Değişimi
  const handleChange = (e) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
  };

  // 3. Grafiği Güncelle (Veri Ekleme)
  const addDataPoint = () => {
    if (!inputs.date || !inputs.value)
      return alert("Lütfen tarih ve değer giriniz.");

    const newPoint = {
      id: Date.now(), // Benzersiz ID
      date: inputs.date,
      value: parseFloat(inputs.value),
    };

    // Mevcut verilere ekle ve tarihe göre yeniden sırala
    const updatedData = [...dataPoints, newPoint].sort(
      (a, b) => new Date(a.date) - new Date(b.date),
    );

    setDataPoints(updatedData);
    localStorage.setItem("portfolioData", JSON.stringify(updatedData)); // Kaydet
    setInputs({ date: "", value: "" }); // Inputları temizle
  };

  // 4. Veriyi Silme (Opsiyonel ama gerekli)
  const deletePoint = (id) => {
    const filteredData = dataPoints.filter((item) => item.id !== id);
    setDataPoints(filteredData);
    localStorage.setItem("portfolioData", JSON.stringify(filteredData));
  };

  // --- HESAPLAMA MANTIĞI (YTD - Year to Date) ---
  const calculateChange = (currentPoint) => {
    const currentYear = new Date(currentPoint.date).getFullYear();

    // O yılın ilk verisini bul
    const firstDataOfYear = dataPoints.find(
      (d) => new Date(d.date).getFullYear() === currentYear,
    );

    if (!firstDataOfYear || firstDataOfYear.id === currentPoint.id) return 0;

    const startValue = firstDataOfYear.value;
    const currentValue = currentPoint.value;

    // Yüzde Değişim Formülü: ((Yeni - Eski) / Eski) * 100
    return ((currentValue - startValue) / startValue) * 100;
  };

  // --- GRAFİK AYARLARI ---
  const chartData = {
    labels: dataPoints.map((d) => d.date), // X Ekseni (Tarihler)
    datasets: [
      {
        label: "Portföy Değeri (TL)",
        data: dataPoints.map((d) => d.value), // Y Ekseni (Değerler)
        borderColor: "#0d6efd",
        backgroundColor: "rgba(13, 110, 253, 0.2)", // Çizgi altı dolgu rengi
        tension: 0.4, // Çizgiyi yumuşat (kıvrımlı yapar)
        pointBackgroundColor: "#fff",
        pointBorderColor: "#0d6efd",
        pointHoverRadius: 6,
        fill: true, // Alanı doldur
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { labels: { color: "#adb5bd", font: { family: "Inter" } } },
      tooltip: {
        backgroundColor: "rgba(15, 23, 42, 0.9)",
        titleColor: "#fff",
        bodyColor: "#fff",
        bodyFont: { family: "Roboto Mono" },
        callbacks: {
          label: function (context) {
            let label = context.dataset.label || "";
            if (label) {
              label += ": ";
            }
            if (context.parsed.y !== null) {
              label += new Intl.NumberFormat("tr-TR", {
                style: "currency",
                currency: "TRY",
              }).format(context.parsed.y);
            }
            return label;
          },
        },
      },
    },
    scales: {
      x: { grid: { color: "#334155" }, ticks: { color: "#94a3b8" } },
      y: {
        grid: { color: "#334155" },
        ticks: { color: "#94a3b8", callback: (value) => `₺${value}` },
      },
    },
  };

  // --- GEÇMİŞ TABLOSU FİLTRESİ ---
  const getHistoryData = () => {
    const oneYearAgo = new Date();
    oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);

    // Son 1 yıldaki verileri filtrele ve tersten sırala (En yeni en üstte)
    return [...dataPoints]
      .filter((d) => new Date(d.date) >= oneYearAgo)
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  };

  return (
    <div className="chart-wrapper container">
      <div className="row g-4">
        {/* SOL: Veri Giriş Alanı */}
        <div className="col-lg-4">
          <div className="chart-input-card">
            <h4 className="text-white mb-4">Veri Girişi</h4>

            <div className="mb-3">
              <label className="text-muted small">Tarih Seçin</label>
              <input
                type="date"
                name="date"
                className="form-control custom-input"
                value={inputs.date}
                onChange={handleChange}
              />
            </div>

            <div className="mb-4">
              <label className="text-muted small">Portföy Değeri (TL)</label>
              <input
                type="number"
                name="value"
                className="form-control custom-input"
                placeholder="Örn: 150000"
                value={inputs.value}
                onChange={handleChange}
              />
            </div>

            <CustomButton text="GRAFİĞİ GÜNCELLE" onClick={addDataPoint} />

            <div className="mt-4 pt-3 border-top border-secondary">
              <button
                className="btn btn-outline-light w-100"
                onClick={() => setShowHistory(!showHistory)}
              >
                {showHistory ? "Geçmişi Gizle" : "Son 1 Yıllık Geçmişi Gör"}
              </button>
            </div>
          </div>
        </div>

        {/* SAĞ: Grafik Alanı */}
        <div className="col-lg-8">
          <div className="chart-display-card">
            <h4 className="chart-title">Portföy Gelişimi</h4>
            <div className="chart-container-inner">
              {dataPoints.length > 0 ? (
                <Line data={chartData} options={chartOptions} />
              ) : (
                <div className="no-data-msg">
                  <p>
                    Henüz veri girmediniz. Sol taraftan ilk verinizi ekleyin.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ALT: Geçmiş Tablosu (Butona basınca açılır) */}
        {showHistory && (
          <div className="col-12 fade-in">
            <div className="history-card">
              <h5 className="text-white mb-3 border-bottom border-secondary pb-2">
                Son 1 Yıllık Hareketler ve Yıllık Getiri
              </h5>
              <div className="table-responsive">
                <table className="table table-dark table-hover align-middle mb-0">
                  <thead>
                    <tr>
                      <th>Tarih</th>
                      <th>Portföy Değeri</th>
                      <th>Yıllık Değişim (YTD)</th>
                      <th className="text-end">İşlem</th>
                    </tr>
                  </thead>
                  <tbody>
                    {getHistoryData().map((point) => {
                      const change = calculateChange(point);
                      const isProfit = change >= 0;

                      return (
                        <tr key={point.id}>
                          <td>{point.date}</td>
                          <td style={{ fontFamily: FONTS.mono }}>
                            ₺{point.value.toLocaleString("tr-TR")}
                          </td>
                          <td>
                            <span
                              className={`badge ${isProfit ? "bg-success" : "bg-danger"}`}
                            >
                              {new Date(point.date).getFullYear()} Yılı:{" "}
                              {isProfit ? "+" : ""}%{change.toFixed(2)}
                            </span>
                          </td>
                          <td className="text-end">
                            <button
                              className="btn btn-sm btn-outline-danger"
                              onClick={() => deletePoint(point.id)}
                            >
                              Sil
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PortfolioChart;
