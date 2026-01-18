import React, { useState } from "react";
import CustomButton from "../common/CustomButton";
import { FONTS } from "../../constants/fonts";

const CeilingCalculator = () => {
  const [inputs, setInputs] = useState({
    lotAmount: "",
    price: "",
    days: "",
  });
  const [results, setResults] = useState([]);

  const handleChange = (e) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
  };

  const calculateCeiling = () => {
    const amount = parseFloat(inputs.lotAmount);
    const price = parseFloat(inputs.price);
    const days = parseInt(inputs.days);

    if (amount > 0 && price > 0 && days > 0) {
      let currentTotalValue = amount * price; // Başlangıçtaki toplam paramız
      let tempResults = [];

      for (let i = 1; i <= days; i++) {
        // Her gün %10 (1.1) artış
        currentTotalValue = currentTotalValue * 1.1;

        tempResults.push({
          day: i,
          totalValue: currentTotalValue.toFixed(2), // Virgülden sonra 2 hane
          profit: (currentTotalValue - amount * price).toFixed(2), // Sadece kâr
        });
      }
      setResults(tempResults);
    }
  };

  return (
    <div className="calculator-card h-100">
      <h3 className="calc-title">Halka Arz Tavan Hesabı</h3>
      <div className="row">
        <div className="col-6 mb-3">
          <label>Dağıtılan Lot</label>
          <input
            type="number"
            name="lotAmount"
            className="form-control custom-input"
            placeholder="Adet"
            onChange={handleChange}
          />
        </div>
        <div className="col-6 mb-3">
          <label>Lot Fiyatı</label>
          <input
            type="number"
            name="price"
            className="form-control custom-input"
            placeholder="TL"
            onChange={handleChange}
          />
        </div>
      </div>
      <div className="form-group mb-4">
        <label>Kaç Tavan Hesaplansın?</label>
        <input
          type="number"
          name="days"
          className="form-control custom-input"
          placeholder="Örn: 10"
          onChange={handleChange}
        />
      </div>

      <CustomButton text="KAZANCI HESAPLA" onClick={calculateCeiling} />

      {results.length > 0 && (
        <div className="ceiling-results mt-4 custom-scrollbar">
          <table className="table table-dark table-sm table-borderless mb-0">
            <thead>
              <tr style={{ color: "#adb5bd", fontSize: "0.85rem" }}>
                <th>Gün</th>
                <th className="text-end">Değer</th>
                <th className="text-end">Kâr</th>
              </tr>
            </thead>
            <tbody>
              {results.map((item) => (
                <tr key={item.day} className="ceiling-row">
                  <td>{item.day}. Tavan</td>
                  <td
                    className="text-end"
                    style={{ fontFamily: FONTS.mono, color: "#f8f9fa" }}
                  >
                    {item.totalValue} ₺
                  </td>
                  <td
                    className="text-end"
                    style={{ fontFamily: FONTS.mono, color: "#198754" }}
                  >
                    +{item.profit} ₺
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default CeilingCalculator;
