import React from "react";
import "./Footer.css";
import { FONTS } from "../../constants/fonts";
import CustomButton from "../common/CustomButton";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-section">
      <div className="container">
        <div className="row gy-5">
          {/* 1. Sütun: Marka ve Hakkında */}
          <div className="col-lg-4 col-md-6">
            <div className="footer-brand mb-4">
              <img
                src="/assets/img/logo.png"
                alt="FinApp Logo"
                height="40"
                className="me-2"
              />
              <span
                className="fw-bold text-white fs-4"
                style={{ fontFamily: FONTS.main }}
              >
                Bartu Finans
              </span>
            </div>
            <p className="text-muted small">
              Yatırımlarınızı profesyonel araçlarla yönetin. Gerçek zamanlı
              veriler, detaylı analizler ve gelecek simülasyonları ile finansal
              özgürlüğünüze ulaşın.
            </p>
          </div>

          {/* 2. Sütun: Hızlı Linkler */}
          <div className="col-lg-2 col-md-3 col-6">
            <h5 className="text-white mb-3 fw-bold">Keşfet</h5>
            <ul className="list-unstyled footer-menu">
              <li>
                <a href="#home">Ana Sayfa</a>
              </li>
              <li>
                <a href="#ipo">Halka Arz</a>
              </li>
              <li>
                <a href="#calculator">Yatırım Hesapla</a>
              </li>
              <li>
                <a href="#charts">Grafikler</a>
              </li>
              <li>
                <a href="#currency">Canlı Piyasa</a>
              </li>
            </ul>
          </div>

          {/* 3. Sütun: Destek */}
          <div className="col-lg-2 col-md-3 col-6">
            <h5 className="text-white mb-3 fw-bold">Destek</h5>
            <ul className="list-unstyled footer-menu">
              <li>
                <a href="#">Yardım Merkezi</a>
              </li>
              <li>
                <a href="#">API Dokümantasyonu</a>
              </li>
              <li>
                <a href="#">Gizlilik Politikası</a>
              </li>
              <li>
                <a href="#">Çerez Tercihleri</a>
              </li>
            </ul>
          </div>

          {/* 4. Sütun: Bülten */}
          <div className="col-lg-4 col-md-12">
            <h5 className="text-white mb-3 fw-bold">Bültene Katılın</h5>
            <p className="text-muted small">
              Piyasa analizleri ve halka arz bildirimleri haftalık olarak
              e-postanızda.
            </p>
            <div className="newsletter-form mt-3">
              <input
                type="email"
                className="form-control custom-input mb-2"
                placeholder="E-posta adresiniz"
              />
              <CustomButton
                text="ABONE OL"
                onClick={() => alert("Abonelik başarılı!")}
              />
            </div>
          </div>
        </div>

        {/* Alt Çizgi ve Yasal Uyarı */}
        <div className="footer-bottom mt-5 pt-4 border-top border-secondary">
          <div className="row align-items-center">
            <div className="col-md-6 text-center text-md-start">
              <p className="text-muted small mb-0">
                &copy; {currentYear} Bartu Özaşçı Tüm hakları saklıdır.
              </p>
            </div>
            <div className="col-md-6 text-center text-md-end mt-3 mt-md-0">
              <p
                className="text-muted x-small mb-0"
                style={{ fontSize: "0.7rem" }}
              >
                YASAL UYARI: Burada yer alan yatırım bilgi, yorum ve tavsiyeleri
                yatırım danışmanlığı kapsamında değildir.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
