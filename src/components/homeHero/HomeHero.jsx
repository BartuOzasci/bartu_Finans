import React, { useState, useEffect } from "react";
import "./HomeHero.css";
import Typewriter from "../effects/TypeWriter";
import { HERO_SLIDES } from "../../constants/heroData";

const HomeHero = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // 5 Saniyede bir otomatik geçiş
  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === HERO_SLIDES.length - 1 ? 0 : prevIndex + 1,
      );
    }, 5000);

    // Component unmount olduğunda interval'i temizle (Performans için şart)
    return () => clearInterval(slideInterval);
  }, []);

  // Kutucuğa tıklanınca o slayta git
  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  return (
    // ID'yi 'home' veriyoruz ki Navbar buraya scroll edebilsin
    <div id="home" className="hero-container">
      {/* Görseller */}
      {HERO_SLIDES.map((slide, index) => (
        <div
          key={slide.id}
          className={`hero-slide ${index === currentIndex ? "active" : ""}`}
          style={{ backgroundImage: `url(${slide.image})` }}
        >
          {/* Karanlık Katman (Yazı okunsun diye) */}
          <div className="hero-overlay"></div>
        </div>
      ))}

      {/* Yazı Alanı - Ortada */}
      <div className="hero-content text-center">
        <h1 className="display-4 fw-bold text-white mb-3">
          {/* Key prop'u değiştiğinde Typewriter sıfırdan başlar */}
          <Typewriter
            key={currentIndex}
            text={HERO_SLIDES[currentIndex].text}
            speed={50}
          />
        </h1>
        <p className="lead text-white-50">Gelişmiş Finansal Takip Platformu</p>
      </div>

      {/* Gösterge Kutucukları (Indicators) */}
      <div className="hero-indicators">
        {HERO_SLIDES.map((_, index) => (
          <button
            key={index}
            className={`indicator-box ${index === currentIndex ? "active" : ""}`}
            onClick={() => goToSlide(index)}
            aria-label={`Slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default HomeHero;
