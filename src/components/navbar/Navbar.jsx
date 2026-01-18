import React, { useState, useEffect } from "react";
import "./Navbar.css";
// Font sabitlerimizi kullanalım
import { FONTS } from "../../constants/fonts";

const Navbar = () => {
  // Hangi bölümün aktif olduğunu tutan state
  const [activeTab, setActiveTab] = useState("home");
  // Menü aç/kapa durumu (Mobilde menü kapandıktan sonra otomatik kapanması için)
  const [isNavCollapsed, setIsNavCollapsed] = useState(true);

  // Menü elemanlarını bir dizi olarak tanımlıyoruz (Yönetimi kolaylaştırır)
  const navItems = [
    { id: "home", label: "Ana Sayfa" },
    { id: "ipo", label: "Halka Arz" },
    { id: "calculator", label: "Yatırım Hesapla" },
    { id: "charts", label: "Grafik" },
    { id: "currency", label: "Canlı Döviz" },
  ];

  // Tıklama ve Kaydırma Fonksiyonu
  const handleNavClick = (id) => {
    setActiveTab(id);
    setIsNavCollapsed(true); // Mobilde tıklandıktan sonra menüyü kapat

    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Scroll olayını dinleyip aktif sekmeyi otomatik güncellemek için (Opsiyonel ama şık)
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100; // Offset

      navItems.forEach((item) => {
        const section = document.getElementById(item.id);
        if (section) {
          const { offsetTop, offsetHeight } = section;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveTab(item.id);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="navbar navbar-expand-lg fixed-top custom-navbar">
      <div className="container">
        {/* Logo Bölümü */}
        <a
          className="navbar-brand d-flex align-items-center"
          href="#"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("home");
          }}
        >
          <img
            src="/assets/img/logo.png"
            alt="Yatırım Logo"
            className="navbar-logo"
          />
          <span style={{ fontFamily: FONTS.main, fontWeight: 700 }}>
            Bartu Finans
          </span>
        </a>

        {/* Mobil Toggle Butonu */}
        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setIsNavCollapsed(!isNavCollapsed)}
          aria-controls="navbarNav"
          aria-expanded={!isNavCollapsed}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Linkler */}
        <div
          className={`${isNavCollapsed ? "collapse" : ""} navbar-collapse`}
          id="navbarNav"
        >
          <ul className="navbar-nav ms-auto">
            {navItems.map((item) => (
              <li className="nav-item" key={item.id}>
                <button
                  className={`nav-link btn-link ${activeTab === item.id ? "active" : ""}`}
                  onClick={() => handleNavClick(item.id)}
                  style={{ fontFamily: FONTS.main }}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
