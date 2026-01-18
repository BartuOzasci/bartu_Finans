import React from "react";
import LotCalculator from "./LotCalculator";
import CeilingCalculator from "./CeilingCalculator";
import "./IpoCalculator.css";

const IpoContainer = () => {
  return (
    <section id="ipo" className="ipo-container-section py-5">
      <div className="container">
        <div className="row mb-5">
          <div className="col-12 text-center">
            <h2 className="display-6 fw-bold text-white">
              Halka Arz Hesaplama Araçları
            </h2>
            <p className="small mt-2 text-center" style={{ color: "#969696" }}>
              Halka arz stratejinizi verilerle belirleyin
            </p>
          </div>
        </div>

        <div className="row g-4">
          {/* Sol Taraf: Lot Hesabı */}
          <div className="col-lg-6">
            <LotCalculator />
          </div>

          {/* Sağ Taraf: Tavan Hesabı */}
          <div className="col-lg-6">
            <CeilingCalculator />
          </div>
        </div>
      </div>
    </section>
  );
};

export default IpoContainer;
