import React, { useState } from "react";
import CustomButton from "../common/CustomButton";
import { FONTS } from "../../constants/fonts";

const LotCalculator = () => {
  const [inputs, setInputs] = useState({
    participants: "",
    totalLots: "",
    price: "",
  });
  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
  };

  const calculateLot = () => {
    const participantCount = parseFloat(inputs.participants);
    const totalLotCount = parseFloat(inputs.totalLots);
    const lotPrice = parseFloat(inputs.price);

    if (participantCount > 0 && totalLotCount > 0 && lotPrice > 0) {
      const lotsPerPerson = Math.floor(totalLotCount / participantCount);
      const totalCost = Math.round(lotsPerPerson * lotPrice);

      setResult({
        count: lotsPerPerson,
        cost: totalCost,
      });
    }
  };

  return (
    <div className="calculator-card h-100">
      <h3 className="calc-title">Halka Arz Lot Hesabı</h3>
      <div className="form-group mb-3">
        <label>Katılacak Kişi Sayısı</label>
        <input
          type="number"
          name="participants"
          className="form-control custom-input"
          placeholder="Örn: 2000000"
          onChange={handleChange}
        />
      </div>
      <div className="form-group mb-3">
        <label>Toplam Lot Sayısı</label>
        <input
          type="number"
          name="totalLots"
          className="form-control custom-input"
          placeholder="Örn: 50000000"
          onChange={handleChange}
        />
      </div>
      <div className="form-group mb-4">
        <label>Lot Adet Fiyatı (TL)</label>
        <input
          type="number"
          name="price"
          className="form-control custom-input"
          placeholder="Örn: 10.50"
          onChange={handleChange}
        />
      </div>

      <CustomButton text="HESAPLA" onClick={calculateLot} />

      {result && (
        <div className="result-box mt-4 fade-in">
          <p className="mb-1">Tahmini Dağıtım:</p>
          <div className="d-flex justify-content-between align-items-center">
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: "1.2rem",
                color: "#0d6efd",
              }}
            >
              {result.count} Lot
            </span>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: "1.2rem",
                color: "#198754",
              }}
            >
              {result.cost} TL
            </span>
          </div>
          <p className="small mt-2 text-center" style={{ color: "#fff" }}>
            {inputs.participants} kişi katılırsa size düşecek miktar.
          </p>
        </div>
      )}
    </div>
  );
};

export default LotCalculator;
